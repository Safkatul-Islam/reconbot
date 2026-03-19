import { motion } from 'framer-motion';
import { AlertTriangle, AlertCircle, Info, ShieldAlert } from 'lucide-react';
import { severityColor } from '@/lib/utils';
import type { Severity } from '@/data/types';

interface SeverityCardsProps {
  readonly counts: Record<Severity | 'total', number>;
  readonly animate: boolean;
}

const cards: { severity: Severity; icon: typeof AlertTriangle; label: string }[] = [
  { severity: 'critical', icon: ShieldAlert, label: 'Critical' },
  { severity: 'high', icon: AlertTriangle, label: 'High' },
  { severity: 'medium', icon: AlertCircle, label: 'Medium' },
  { severity: 'low', icon: Info, label: 'Low' },
];

function AnimatedCounter({ value, animate }: { value: number; animate: boolean }) {
  return (
    <motion.span
      key={value}
      initial={animate ? { opacity: 0, y: 10 } : false}
      animate={{ opacity: 1, y: 0 }}
      className="text-3xl font-bold text-white"
    >
      {value}
    </motion.span>
  );
}

export function SeverityCards({ counts, animate }: SeverityCardsProps) {
  return (
    <div className="grid grid-cols-4 gap-3">
      {cards.map(({ severity, icon: Icon, label }, i) => {
        const color = severityColor(severity);
        return (
          <motion.div
            key={severity}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
            className="glass-card-glow p-4 relative overflow-hidden group hover:border-opacity-40 transition-all duration-300"
            style={{ borderColor: `${color}30` }}
          >
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              style={{ background: `radial-gradient(circle at 50% 0%, ${color}10, transparent 70%)` }}
            />

            <div className="relative z-10">
              <div className="flex items-center justify-between mb-3">
                <Icon className="w-4 h-4" style={{ color }} />
                <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: color }} />
              </div>
              <AnimatedCounter value={counts[severity]} animate={animate} />
              <p className="text-xs text-muted-foreground mt-1">{label}</p>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
