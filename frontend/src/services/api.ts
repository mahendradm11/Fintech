import axios from 'axios';
import { type Trade, type MonitorReport, type Stock } from '../types';

/**
 * Senior Architect Note: 
 * We use an Axios Instance to pre-configure the Base URL and Headers.
 * This ensures every request sent from React to your Eclipse backend
 * is consistent and includes necessary CORS/Content-Type configurations.
 */
const API = axios.create({
    baseURL: 'http://localhost:8080/api/v1/pl-monitor',
    headers: {
        'Content-Type': 'application/json'
    }
});

export const tradeService = {
    
    // --- TRADE ENTRY SCREEN LOGIC ---
    
    /**
     * Requirement 2: Save implementation
     * Sends the trade object to the Spring Boot Controller
     */
    saveTrade: (data: Trade) => {
        return API.post<Trade>('/trades', data);
    },

    /**
     * Requirement 2: Load implementation
     * Fetches the full history of trades for the grid
     */
    getAllTrades: () => {
        return API.get<Trade[]>('/trades');
    },


    // --- MONITOR SCREEN LOGIC ---

    /**
     * Requirement 3: Monitor screen creation with Load button
     * Fetches the calculated P&L report for a specific date
     */
    getMonitorReport: (date: string) => {
        return API.get<MonitorReport[]>(`/report/${date}`);
    },


    // --- POPUP WINDOW LOGIC ---

    /**
     * Requirement 4: Trades details popup window
     * Fetches specific transactions for a single stock code
     */
    getDetailsByCode: (code: string) => {
        return API.get<Trade[]>(`/trades/details/${code}`);
    },


    // --- MASTER DATA ---

    /**
     * Helper for the Dropdown list in Trade Entry
     * Loads the Nifty50 stocks currently in your StocksList table
     */
    getStocksMaster: () => {
        return API.get<Stock[]>('/stocks');
    }
};

export default tradeService;