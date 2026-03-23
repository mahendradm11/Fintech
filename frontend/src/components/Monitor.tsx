import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

interface MonitorReport {
    code: string;
    name: string;
    positionT: number;
    priceT: number;
    percentChange: number;
    totalPL: number;
}

const PortfolioMonitor: React.FC = () => {
    const [report, setReport] = useState<MonitorReport[]>([]);
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchReport();
    }, [selectedDate]);

    const fetchReport = async () => {
        setLoading(true);
        try {
            const response = await axios.get(`http://localhost:8080/api/v1/pl-monitor/report/${selectedDate}`);
            setReport(response.data);
        } catch (error) {
            console.error("Error fetching report:", error);
        } finally {
            setLoading(false);
        }
    };

    const totalPL = report.reduce((acc, stock) => acc + stock.totalPL, 0);
    const totalMarketValue = report.reduce((acc, stock) => acc + (stock.positionT * stock.priceT), 0);
    const activeStocks = report.filter(s => s.positionT !== 0).length;

    // Hard-coded Glass Style to fix the missing color/blur issue
    const cardStyle = {
        background: "rgba(30, 41, 59, 0.7)", // Deep slate blue with transparency
        backdropFilter: "blur(16px)",
        WebkitBackdropFilter: "blur(16px)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        padding: "24px",
        borderRadius: "24px",
        boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)"
    };

    return (
        <div style={{ backgroundColor: '#0f172a', minHeight: '100vh', color: 'white' }} className="p-8">
            
            {/* Header */}
            <div className="flex justify-between items-center mb-10 max-w-7xl mx-auto">
                <h1 className="text-4xl font-black">
                    PL Monitoring Tool <span className="text-sm text-slate-500 font-normal">v1.0</span>
                </h1>
                <input 
                    type="date" 
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    style={{ background: '#1e293b', border: '1px solid #334155' }}
                    className="rounded-xl p-3 text-white outline-none"
                />
            </div>

            {/* --- SUMMARY CARDS --- */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto mb-10">
                
                {/* Net P&L Card */}
                <div style={cardStyle}>
                    <p style={{ color: '#94a3b8' }} className="text-xs uppercase font-bold tracking-widest">Net Profit / Loss</p>
                    <h3 style={{ color: totalPL >= 0 ? '#4ade80' : '#f87171' }} className="text-4xl font-black mt-2">
                        ₹ {totalPL.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </h3>
                    <div className="mt-2">
                        <span style={{ backgroundColor: totalPL >= 0 ? 'rgba(74, 222, 128, 0.2)' : 'rgba(248, 113, 113, 0.2)', color: totalPL >= 0 ? '#4ade80' : '#f87171' }} className="text-[10px] px-2 py-1 rounded-md font-bold">
                            {totalPL >= 0 ? '▲ SURPLUS' : '▼ DEFICIT'}
                        </span>
                    </div>
                </div>

                {/* Market Value Card */}
                <div style={cardStyle}>
                    <p style={{ color: '#94a3b8' }} className="text-xs uppercase font-bold tracking-widest">Total Market Value</p>
                    <h3 className="text-4xl font-black mt-2 text-white">
                        ₹ {totalMarketValue.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </h3>
                    <p className="text-slate-500 text-[10px] mt-2 font-bold uppercase">NSE LIVE FEED</p>
                </div>

                {/* Status Card with Pulse Animation */}
                <div style={cardStyle}>
                    <p style={{ color: '#94a3b8' }} className="text-xs uppercase font-bold tracking-widest">System Status</p>
                    <div className="flex items-center mt-4 space-x-3">
                        {/* GREEN PULSE */}
                        <div style={{ position: 'relative', display: 'flex', height: '16px', width: '16px' }}>
                            <div className="animate-ping" style={{ position: 'absolute', height: '100%', width: '100%', borderRadius: '50%', backgroundColor: '#4ade80', opacity: 0.75 }}></div>
                            <div style={{ position: 'relative', borderRadius: '50%', height: '16px', width: '16px', backgroundColor: '#22c55e' }}></div>
                        </div>
                        <span className="text-xl font-bold">Backend Live</span>
                    </div>
                    <p className="text-slate-500 text-[10px] mt-2 font-bold uppercase">{activeStocks} ACTIVE POSITIONS</p>
                </div>
            </div>

            {/* --- DATA TABLE --- */}
            <div style={cardStyle} className="max-w-7xl mx-auto overflow-hidden !p-0">
                <table className="w-full text-left">
                    <thead style={{ backgroundColor: 'rgba(255, 255, 255, 0.05)' }}>
                        <tr className="text-slate-400 text-[11px] uppercase font-bold tracking-widest">
                            <th className="p-6">Stocks</th>
                            <th className="p-6">Pos(T)</th>
                            <th className="p-6">Price(T)</th>
                            <th className="p-6">% Chg</th>
                            <th className="p-6 text-right">Total PL</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        {loading ? (
                            <tr><td colSpan={5} className="p-10 text-center text-slate-500 animate-pulse">Fetching Real-Time Data...</td></tr>
                        ) : report.map((row) => (
                            <tr key={row.code} className="hover:bg-white/5 transition-all">
                                <td className="p-6 font-bold text-blue-400">{row.code}</td>
                                <td className="p-6 text-slate-300 font-medium">{row.positionT}</td>
                                <td className="p-6 text-white font-bold">₹{row.priceT.toFixed(2)}</td>
                                <td className="p-6 font-bold" style={{ color: row.percentChange >= 0 ? '#22c55e' : '#ef4444' }}>
                                    {row.percentChange >= 0 ? '▲' : '▼'} {Math.abs(row.percentChange).toFixed(2)}%
                                </td>
                                <td className="p-6 text-right font-black" style={{ color: row.totalPL >= 0 ? '#4ade80' : '#f87171' }}>
                                    {row.totalPL >= 0 ? '+' : ''}{row.totalPL.toFixed(2)}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default PortfolioMonitor;