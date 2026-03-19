import { motion } from 'framer-motion';
import { Bot, Database, GitMerge, Search, BarChart3 } from 'lucide-react';
import { auditEntries } from '@/data/demo-data';

const agentIcons: Record<string, typeof Bot> = {
  'Ingestion Agent': Database,
  'Normalization Agent': GitMerge,
  'Matching Agent': Search,
  'Comparison Agent': BarChart3,
  'Scoring Agent': Bot,
};

interface AuditTrailProps {
  readonly isVisible: boolean;
}

export function AuditTrail({ isVisible }: AuditTrailProps) {
  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.8 }}
      className="glass-card-glow p-5 mt-4"
    >
      <h2 className="text-sm font-medium text-muted-foreground mb-4 uppercase tracking-wider">
        Audit Trail
      </h2>

      <div className="flex gap-4 overflow-x-auto pb-2">
        {auditEntries.map((entry, i) => {
          const Icon = agentIcons[entry.agent] ?? Bot;
          return (
            <motion.div
              key={entry.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9 + i * 0.1 }}
              className="flex-shrink-0 w-52 p-3 rounded-lg bg-secondary/30 border border-border/50"
            >
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded-md bg-blue-500/15 flex items-center justify-center">
                  <Icon className="w-3.5 h-3.5 text-blue-400" />
                </div>
                <span className="text-xs font-medium text-white">{entry.agent}</span>
              </div>
              <p className="text-[10px] text-blue-400 font-medium mb-1">{entry.action}</p>
              <p className="text-[10px] text-muted-foreground leading-relaxed">{entry.detail}</p>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}
