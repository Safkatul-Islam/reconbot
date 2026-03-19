import { motion } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, ResponsiveContainer, Cell, Tooltip } from 'recharts';
import { severityColor } from '@/lib/utils';
import type { Severity } from '@/data/types';

interface SeverityChartProps {
  readonly counts: Record<Severity | 'total', number>;
}

export function SeverityChart({ counts }: SeverityChartProps) {
  const data = [
    { name: 'Critical', value: counts.critical, severity: 'critical' as Severity },
    { name: 'High', value: counts.high, severity: 'high' as Severity },
    { name: 'Medium', value: counts.medium, severity: 'medium' as Severity },
    { name: 'Low', value: counts.low, severity: 'low' as Severity },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.7 }}
      className="glass-card-glow p-5"
    >
      <h2 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">
        By Severity
      </h2>

      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={data} layout="vertical" margin={{ left: 0, right: 10 }}>
          <XAxis type="number" hide />
          <YAxis
            type="category"
            dataKey="name"
            axisLine={false}
            tickLine={false}
            width={60}
            tick={{ fill: '#94a3b8', fontSize: 11 }}
          />
          <Tooltip
            contentStyle={{
              background: 'rgba(15,23,42,0.9)',
              border: '1px solid rgba(59,130,246,0.2)',
              borderRadius: '8px',
              fontSize: '12px',
              color: '#f8fafc',
            }}
          />
          <Bar
            dataKey="value"
            radius={[0, 4, 4, 0]}
            animationBegin={0}
            animationDuration={1000}
            barSize={18}
          >
            {data.map(d => (
              <Cell key={d.name} fill={severityColor(d.severity)} opacity={0.8} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
