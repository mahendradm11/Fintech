import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { tradeService } from '../services/api';
import { type Trade } from '../types';

interface Props { codeId: string; onClose: () => void; }

const TradeModal: React.FC<Props> = ({ codeId, onClose }) => {
    const [trades, setTrades] = useState<Trade[]>([]);

    useEffect(() => {
        tradeService.getDetailsByCode(codeId).then(res => setTrades(res.data));
    }, [codeId]);

    return (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} className="glass-card w-full max-w-4xl max-h-[80vh] overflow-hidden flex flex-col">
                <div className="p-6 border-b border-white/10 flex justify-between items-center">
                    <h2 className="text-2xl font-bold">Trade Ledger: {codeId}</h2>
                    <button onClick={onClose} className="text-slate-400 hover:text-white text-3xl">&times;</button>
                </div>
                <div className="overflow-auto p-6">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="text-slate-500 text-sm">
                                <th className="pb-4">Date</th>
                                <th className="pb-4">Side</th>
                                <th className="pb-4">Price</th>
                                <th className="pb-4">Qty</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {trades.map(t => (
                                <tr key={t.tradeNo} className="text-slate-300">
                                    <td className="py-4">{t.tradeDate}</td>
                                    <td className={`py-4 font-bold ${t.side === 'B' ? 'text-blue-400' : 'text-orange-400'}`}>{t.side === 'B' ? 'BUY' : 'SELL'}</td>
                                    <td className="py-4">{t.tradePrice}</td>
                                    <td className="py-4">{t.quantity}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </motion.div>
    );
};

export default TradeModal;