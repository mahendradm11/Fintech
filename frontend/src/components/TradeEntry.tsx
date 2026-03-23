import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { motion } from 'framer-motion';

const TradeEntry: React.FC = () => {
    const [form, setForm] = useState({ codeId: '', quantity: 0, price: 0, side: 'B' });
    const [stocks, setStocks] = useState<any[]>([]); // To store our "Menu" from DB

    // Fetch the available stocks when the component loads
    useEffect(() => {
        const fetchStocks = async () => {
            try {
                // Assuming you have a basic GET /api/v1/pl-monitor/stocks endpoint
                // If not, you can use the report endpoint or create a new one in StockController
                const response = await axios.get('http://localhost:8080/api/v1/pl-monitor/report/2026-03-19');
                setStocks(response.data);
                if (response.data.length > 0) {
                    setForm(f => ({ ...f, codeId: response.data[0].code }));
                }
            } catch (err) {
                console.error("Could not load stocks", err);
            }
        };
        fetchStocks();
    }, []);

    const handleSave = async () => {
        try {
            const payload = {
                stock: { codeId: form.codeId },
                tradeDate: new Date().toISOString().split('T')[0],
                side: form.side,
                tradePrice: form.price,
                quantity: form.quantity
            };
            await axios.post('http://localhost:8080/api/v1/pl-monitor/trades', payload);
            alert("✅ Trade Captured Successfully!");
        } catch (error) {
            alert("❌ Error: Ensure the backend is running and data is valid.");
        }
    };

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="p-8 max-w-xl mx-auto">
            <div className="glass rounded-3xl p-8 space-y-6 bg-slate-900/40 backdrop-blur-xl border border-white/10">
                <h2 className="text-2xl font-bold">New Trade Entry</h2>
                
                {/* DROPDOWN INSTEAD OF INPUT */}
                <div>
                    <label className="block text-slate-400 text-sm mb-2 uppercase font-semibold">Select Stock</label>
                    <select 
                        value={form.codeId}
                        className="w-full bg-slate-800 border border-white/10 rounded-xl p-3 text-white outline-none focus:border-blue-500"
                        onChange={(e) => setForm({...form, codeId: e.target.value})}
                    >
                        <option value="">-- Choose a Stock --</option>
                        {stocks.map((s) => (
                            <option key={s.code} value={s.code}>
                                {s.code} - {s.name}
                            </option>
                        ))}
                    </select>
                </div>

                {/* Rest of your inputs (Side, Qty, Price) remain the same... */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-slate-400 text-sm mb-2">Side</label>
                        <select 
                            className="w-full bg-slate-800 border border-white/10 rounded-xl p-3 text-white outline-none"
                            onChange={(e) => setForm({...form, side: e.target.value})}
                        >
                            <option value="B">Buy</option>
                            <option value="S">Sell</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-slate-400 text-sm mb-2">Quantity</label>
                        <input 
                            type="number" 
                            className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white"
                            onChange={(e) => setForm({...form, quantity: parseInt(e.target.value) || 0})}
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-slate-400 text-sm mb-2">Trade Price</label>
                    <input 
                        type="number" 
                        step="0.01"
                        className="w-full bg-white/5 border border-white/10 rounded-xl p-3 text-white"
                        onChange={(e) => setForm({...form, price: parseFloat(e.target.value) || 0})}
                    />
                </div>

                <button 
                    onClick={handleSave}
                    className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 p-4 rounded-xl font-bold text-white hover:scale-[1.02] transition-transform"
                >
                    Save Trade Record
                </button>
            </div>
        </motion.div>
    );
};

export default TradeEntry;