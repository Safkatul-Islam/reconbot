import { motion } from 'framer-motion';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { typeLabels } from '@/data/demo-data';

interface TypeBreakdownChartProps {
  readonly typeCounts: Record<string, number>;
}

const COLORS = ['#8b5cf6', '#06b6d4', '#ef4444', '#f59e0b', '#14b8a6', '#f43f5e'];

export function TypeBreakdownChart({ typeCounts }: TypeBreakdownChartProps) {
  const data = Object.entries(typeCounts).map(([type, count]) => ({
    name: typeLabels[type] ?? type,
    value: count,
  }));

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.6 }}
      className="glass-card-glow p-5"
    >
      <h2 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">
        By Type
      </h2>

      <ResponsiveContainer width="100%" height={180}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={45}
            outerRadius={70}
            paddingAngle={3}
            dataKey="value"
            animationBegin={0}
            animationDuration={1000}
          >
            {data.map((_, i) => (
              <Cell key={i} fill={COLORS[i % COLORS.length]} opacity={0.85} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              background: 'rgba(15,23,42,0.9)',
              border: '1px solid rgba(59,130,246,0.2)',
              borderRadius: '8px',
              fontSize: '12px',
              color: '#f8fafc',
            }}
          />
        </PieChart>
      </ResponsiveContainer>

      <div className="grid grid-cols-2 gap-x-3 gap-y-1.5 mt-2">
        {data.map((d, i) => (
          <div key={d.name} className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
            <span className="text-[10px] text-muted-foreground truncate">{d.name}</span>
            <span className="text-[10px] text-white font-medium ml-auto">{d.value}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}
