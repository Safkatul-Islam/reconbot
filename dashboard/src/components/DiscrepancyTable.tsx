import { motion, AnimatePresence } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn, severityBg, typeBadgeColor } from '@/lib/utils';
import { typeLabels } from '@/data/demo-data';
import type { Discrepancy, Severity } from '@/data/types';

interface DiscrepancyTableProps {
  readonly items: readonly Discrepancy[];
  readonly filter: Severity | 'all';
  readonly onFilterChange: (filter: Severity | 'all') => void;
  readonly onApprove: (id: number) => void;
  readonly onReject: (id: number) => void;
  readonly isVisible: boolean;
}

export function DiscrepancyTable({
  items,
  filter,
  onFilterChange,
  onApprove,
  onReject,
  isVisible,
}: DiscrepancyTableProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.5 }}
      className="glass-card-glow p-5"
    >
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
          Discrepancies
        </h2>
        <Tabs value={filter} onValueChange={(v) => onFilterChange(v as Severity | 'all')}>
          <TabsList className="bg-secondary/50 h-8">
            <TabsTrigger value="all" className="text-xs h-6 px-3">All</TabsTrigger>
            <TabsTrigger value="critical" className="text-xs h-6 px-3">Critical</TabsTrigger>
            <TabsTrigger value="high" className="text-xs h-6 px-3">High</TabsTrigger>
            <TabsTrigger value="medium" className="text-xs h-6 px-3">Medium</TabsTrigger>
            <TabsTrigger value="low" className="text-xs h-6 px-3">Low</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {!isVisible ? (
        <div className="flex items-center justify-center py-16 text-muted-foreground">
          <p className="text-sm">Click <span className="text-blue-400 font-medium">Run Scan</span> to begin reconciliation</p>
        </div>
      ) : (
        <div className="overflow-x-auto max-h-[420px] overflow-y-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border text-muted-foreground text-xs uppercase tracking-wider">
                <th className="text-left py-2 px-2 font-medium">ID</th>
                <th className="text-left py-2 px-2 font-medium">Customer</th>
                <th className="text-left py-2 px-2 font-medium">Type</th>
                <th className="text-left py-2 px-2 font-medium">Severity</th>
                <th className="text-left py-2 px-2 font-medium">Detail</th>
                <th className="text-left py-2 px-2 font-medium">Confidence</th>
                <th className="text-left py-2 px-2 font-medium">Sources</th>
                <th className="text-right py-2 px-2 font-medium">Actions</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence>
                {items.map((d, i) => (
                  <motion.tr
                    key={d.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{
                      opacity: d.status === 'pending' ? 1 : 0.4,
                      x: 0,
                      backgroundColor: d.status === 'approved'
                        ? 'rgba(16,185,129,0.05)'
                        : d.status === 'rejected'
                        ? 'rgba(239,68,68,0.05)'
                        : 'transparent',
                    }}
                    exit={{ opacity: 0, x: 20, height: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    className="border-b border-border/50 hover:bg-white/[0.02] transition-colors"
                  >
                    <td className="py-2.5 px-2 text-muted-foreground font-mono text-xs">
                      #{d.id}
                    </td>
                    <td className="py-2.5 px-2">
                      <div>
                        <span className="text-white font-medium text-xs">{d.customerName}</span>
                        <span className="text-muted-foreground text-xs ml-1.5">{d.customer}</span>
                      </div>
                    </td>
                    <td className="py-2.5 px-2">
                      <Badge
                        variant="outline"
                        className={cn('text-[10px] font-medium border', typeBadgeColor(d.type))}
                      >
                        {typeLabels[d.type]}
                      </Badge>
                    </td>
                    <td className="py-2.5 px-2">
                      <Badge
                        variant="outline"
                        className={cn('text-[10px] font-medium border capitalize', severityBg(d.severity))}
                      >
                        {d.severity}
                      </Badge>
                    </td>
                    <td className="py-2.5 px-2 text-xs text-muted-foreground max-w-[240px] truncate">
                      {d.detail}
                    </td>
                    <td className="py-2.5 px-2 w-28">
                      <div className="flex items-center gap-2">
                        <Progress value={d.confidence} className="h-1.5 flex-1" />
                        <span className="text-[10px] text-muted-foreground w-7">{d.confidence}%</span>
                      </div>
                    </td>
                    <td className="py-2.5 px-2">
                      <div className="flex gap-1">
                        {d.sources.map(s => (
                          <span key={s} className="text-[10px] px-1.5 py-0.5 rounded bg-secondary/80 text-muted-foreground">
                            {s}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-2.5 px-2 text-right">
                      {d.status === 'pending' ? (
                        <div className="flex gap-1 justify-end">
                          <button
                            onClick={() => onApprove(d.id)}
                            className="p-1.5 rounded-md bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/20 transition-colors"
                          >
                            <Check className="w-3 h-3 text-emerald-400" />
                          </button>
                          <button
                            onClick={() => onReject(d.id)}
                            className="p-1.5 rounded-md bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 transition-colors"
                          >
                            <X className="w-3 h-3 text-red-400" />
                          </button>
                        </div>
                      ) : (
                        <span className={cn(
                          'text-[10px] font-medium capitalize',
                          d.status === 'approved' ? 'text-emerald-400' : 'text-red-400'
                        )}>
                          {d.status}
                        </span>
                      )}
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      )}
    </motion.div>
  );
}
