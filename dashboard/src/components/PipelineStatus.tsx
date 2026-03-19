import { motion } from 'framer-motion';
import { Check, Loader2, Circle } from 'lucide-react';
import type { PipelineStage } from '@/data/types';
import { pipelineSteps } from '@/data/demo-data';

interface PipelineStatusProps {
  readonly stages: readonly PipelineStage[];
  readonly currentStep: number;
}

function StageIcon({ stage }: { stage: PipelineStage }) {
  if (stage === 'complete') {
    return (
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        className="w-8 h-8 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center"
      >
        <Check className="w-4 h-4 text-emerald-400" />
      </motion.div>
    );
  }
  if (stage === 'running') {
    return (
      <div className="w-8 h-8 rounded-full bg-blue-500/20 border border-blue-500/40 flex items-center justify-center">
        <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />
      </div>
    );
  }
  return (
    <div className="w-8 h-8 rounded-full bg-muted/50 border border-border flex items-center justify-center">
      <Circle className="w-3 h-3 text-muted-foreground" />
    </div>
  );
}

export function PipelineStatus({ stages, currentStep }: PipelineStatusProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="glass-card-glow p-5"
    >
      <h2 className="text-sm font-medium text-muted-foreground mb-5 uppercase tracking-wider">
        Pipeline Status
      </h2>

      <div className="space-y-0">
        {pipelineSteps.map((step, i) => (
          <div key={step.label} className="flex gap-3">
            <div className="flex flex-col items-center">
              <StageIcon stage={stages[i]} />
              {i < pipelineSteps.length - 1 && (
                <div className="w-px h-8 relative overflow-hidden">
                  <div className="absolute inset-0 bg-border" />
                  {stages[i] === 'complete' && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: '100%' }}
                      transition={{ duration: 0.3 }}
                      className="absolute inset-x-0 top-0 bg-emerald-500/50"
                    />
                  )}
                </div>
              )}
            </div>
            <div className="pb-4">
              <p className={`text-sm font-medium ${
                stages[i] === 'running' ? 'text-blue-400' :
                stages[i] === 'complete' ? 'text-emerald-400' :
                'text-muted-foreground'
              }`}>
                {step.label}
              </p>
              <p className="text-xs text-muted-foreground/70 mt-0.5">{step.description}</p>
            </div>
          </div>
        ))}
      </div>

      {currentStep >= pipelineSteps.length && (
        <motion.div
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-2 px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-center"
        >
          <span className="text-xs font-medium text-emerald-400">Scan Complete</span>
        </motion.div>
      )}
    </motion.div>
  );
}
