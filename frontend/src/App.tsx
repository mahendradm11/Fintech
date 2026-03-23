import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Monitor from './components/Monitor';
import TradeEntry from './components/TradeEntry';

/**
 * Senior Architect Note: 
 * We use a union type for ViewState to ensure type-safety during navigation.
 */
type ViewState = 'monitor' | 'entry';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewState>('monitor');

  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-blue-500/30">
      {/* Glassmorphism Navigation Bar */}
      <nav className="sticky top-0 z-50 w-full p-6 flex justify-center">
        <motion.div 
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="glass px-2 py-2 rounded-full flex gap-2"
        >
          <button
            onClick={() => setActiveView('monitor')}
            className={`px-8 py-2 rounded-full font-bold transition-all duration-500 ${
              activeView === 'monitor' 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/40 translate-y-[-1px]' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Portfolio Monitor
          </button>
          
          <button
            onClick={() => setActiveView('entry')}
            className={`px-8 py-2 rounded-full font-bold transition-all duration-500 ${
              activeView === 'entry' 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/40 translate-y-[-1px]' 
                : 'text-slate-400 hover:text-white hover:bg-white/5'
            }`}
          >
            Trade Entry
          </button>
        </motion.div>
      </nav>

      {/* Main Content with View Transitions */}
      <main className="flex-grow container mx-auto px-4 pb-12">
        <AnimatePresence mode="wait">
          {activeView === 'monitor' ? (
            <motion.div
              key="monitor-view"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <Monitor />
            </motion.div>
          ) : (
            <motion.div
              key="entry-view"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              <TradeEntry />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Corporate Footer */}
      <footer className="w-full py-8 border-t border-white/5 text-center">
        <div className="text-slate-500 text-sm flex flex-col items-center gap-1">
          <p className="font-medium">NichIn-Soft PL Monitoring Tool v1.0</p>
          <p className="opacity-60 italic text-xs">
            Built by Computer Engineering Trainee • Standardized MVC Architecture
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;