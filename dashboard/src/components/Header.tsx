import { motion } from 'framer-motion';
import { Bot, Wifi } from 'lucide-react';
import { systemStatuses } from '@/data/demo-data';

interface HeaderProps {
  readonly onScan: () => void;
  readonly isRunning: boolean;
}

export function Header({ onScan, isRunning }: HeaderProps) {
  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="flex items-center justify-between px-6 py-4 glass-card mb-6"
    >
      <div className="flex items-center gap-3">
        <div className="relative">
          <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
            <Bot className="w-6 h-6 text-blue-400" />
          </div>
          <div className="absolute -top-0.5 -right-0.5 w-3 h-3 bg-emerald-400 rounded-full border-2 border-[#0a0f1e]" />
        </div>
        <div>
          <h1 className="text-lg font-semibold text-white tracking-tight">ReconBot</h1>
          <p className="text-xs text-muted-foreground">Data Reconciliation Agent</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {systemStatuses.map(s => (
          <div
            key={s.name}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20"
          >
            <Wifi className="w-3 h-3 text-emerald-400" />
            <span className="text-xs font-medium text-emerald-400">{s.name}</span>
            <span className="text-xs text-emerald-400/60">{s.recordCount}</span>
          </div>
        ))}
      </div>

      <button
        onClick={onScan}
        disabled={isRunning}
        className="relative px-6 py-2.5 rounded-lg font-semibold text-sm text-white overflow-hidden
                   bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400
                   disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300
                   shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40"
      >
        {isRunning && (
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
            animate={{ x: ['-100%', '100%'] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
          />
        )}
        <span className="relative z-10">
          {isRunning ? 'Scanning...' : 'Run Scan'}
        </span>
      </button>
    </motion.header>
  );
}
