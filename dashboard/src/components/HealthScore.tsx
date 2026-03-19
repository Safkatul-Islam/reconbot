import { motion, useSpring, useTransform } from 'framer-motion';
import { useEffect, useState } from 'react';
import { severityColor } from '@/lib/utils';
import type { Severity } from '@/data/types';

interface HealthScoreProps {
  readonly score: number;
  readonly animate: boolean;
}

function getScoreColor(score: number): string {
  if (score >= 80) return '#10b981';
  if (score >= 60) return '#3b82f6';
  if (score >= 40) return '#eab308';
  return '#ef4444';
}

function getScoreSeverity(score: number): Severity {
  if (score >= 80) return 'low';
  if (score >= 60) return 'medium';
  if (score >= 40) return 'high';
  return 'critical';
}

export function HealthScore({ score, animate }: HealthScoreProps) {
  const [displayed, setDisplayed] = useState(animate ? 100 : score);
  const springValue = useSpring(animate ? 100 : score, { stiffness: 40, damping: 20 });
  const circumference = 2 * Math.PI * 70;
  const dashOffset = useTransform(springValue, (v: number) => circumference - (v / 100) * circumference);

  useEffect(() => {
    if (animate) {
      springValue.set(score);
    }
  }, [score, animate, springValue]);

  useEffect(() => {
    const unsub = springValue.on('change', (v: number) => setDisplayed(Math.round(v)));
    return unsub;
  }, [springValue]);

  const color = getScoreColor(displayed);
  const severity = getScoreSeverity(displayed);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="glass-card-glow p-6 flex flex-col items-center"
    >
      <h2 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">
        Data Health Score
      </h2>

      <div className="relative w-44 h-44">
        <svg viewBox="0 0 160 160" className="w-full h-full -rotate-90">
          <circle
            cx="80" cy="80" r="70"
            fill="none"
            stroke="rgba(59,130,246,0.1)"
            strokeWidth="8"
          />
          <motion.circle
            cx="80" cy="80" r="70"
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            style={{ strokeDashoffset: dashOffset }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold" style={{ color }}>{displayed}</span>
          <span className="text-xs text-muted-foreground mt-1">/ 100</span>
        </div>
      </div>

      <div className="mt-3 flex items-center gap-2">
        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: severityColor(severity) }} />
        <span className="text-xs text-muted-foreground capitalize">
          {severity === 'low' ? 'Healthy' : severity === 'medium' ? 'Fair' : severity === 'high' ? 'At Risk' : 'Critical'}
        </span>
      </div>
    </motion.div>
  );
}
