import yfinance as yf
import mysql.connector
from mysql.connector import Error
import os
from dotenv import load_dotenv
from datetime import datetime
import pandas as pd

# Load database credentials from .env
load_dotenv()

def get_db_connection():
    return mysql.connector.connect(
        host=os.getenv('DB_HOST'),
        user=os.getenv('DB_USER'),
        password=os.getenv('DB_PASSWORD'),
        database=os.getenv('DB_NAME')
    )

def get_nifty50_tickers():
    """
    Fetches the latest Nifty 50 symbols.
    For a trainee project, we use a standard list, but in a 
    production environment, this would pull from a live CSV.
    """
    # Industry Standard Tickers for Nifty 50
    symbols = [
        'RELIANCE', 'TCS', 'HDFCBANK', 'ICICIBANK', 'INFY', 
        'HINDUNILVR', 'ITC', 'SBIN', 'BHARTIARTL', 'LICI'
    ]
    # yfinance requires .NS suffix for National Stock Exchange (India)
    return [f"{s}.NS" for s in symbols]

def update_market_data():
    tickers = get_nifty50_tickers()
    connection = None
    
    try:
        connection = get_db_connection()
        cursor = connection.cursor()

        print(f"Starting Price Sync at {datetime.now().strftime('%H:%M:%S')}")
        print("-" * 40)

        for ticker in tickers:
            stock = yf.Ticker(ticker)
            # Fetch last 2 days to ensure we have T and T-1 data
            df = stock.history(period='2d')
            
            if not df.empty:
                code_id = ticker.replace('.NS', '')
                
                for date_idx, row in df.iterrows():
                    price = round(float(row['Close']), 2)
                    formatted_date = date_idx.strftime('%Y-%m-%d')

                    # UPSERT Logic: Insert if new, update if date+code already exists
                    sql = """
                    INSERT INTO stocks_price_list (code_id, dt, price, update_source)
                    VALUES (%s, %s, %s, %s)
                    ON DUPLICATE KEY UPDATE 
                    price = VALUES(price), 
                    update_source = VALUES(update_source)
                    """
                    
                    cursor.execute(sql, (code_id, formatted_date, price, 'python_automated_sync'))
                
                print(f"Updated {code_id}: ₹{price}")

        connection.commit()
        print("-" * 40)
        print(" Database is now synchronized with NSE live prices.")

    except Error as e:
        print(f"Database Error: {e}")
    finally:
        if connection and connection.is_connected():
            cursor.close()
            connection.close()

if __name__ == "__main__":
    update_market_data()
