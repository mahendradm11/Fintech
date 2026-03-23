export interface Stock {
    codeId: string;
    name?: string;
}

export interface Trade {
    tradeNo?: number;
    stock: Stock;
    tradeDate: string;
    side: 'B' | 'S';
    tradePrice: number;
    quantity: number;
}

export interface MonitorReport {
    code: string;
    name: string;
    positionT: number;
    positionTMinus1: number;
    cashflow: number;
    priceT: number;
    priceTMinus1: number;
    percentChange: number;
    pricePL: number;
    tradePL: number;
    totalPL: number;
}