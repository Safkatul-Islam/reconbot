import { motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react';

export function AiriaChatWidget() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5, delay: 0.8 }}
      className="glass-card-glow p-5 flex flex-col"
    >
      <h2 className="text-sm font-medium text-muted-foreground mb-3 uppercase tracking-wider">
        Airia Chat
      </h2>

      <div className="flex-1 flex flex-col items-center justify-center py-6 text-center">
        <div className="w-12 h-12 rounded-xl bg-blue-500/15 flex items-center justify-center mb-3">
          <MessageSquare className="w-6 h-6 text-blue-400" />
        </div>
        <p className="text-xs text-muted-foreground max-w-[200px]">
          Airia Chat Widget will be embedded here for interactive queries
        </p>
        <div className="mt-3 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/20">
          <span className="text-[10px] text-blue-400 font-medium">Powered by Airia</span>
        </div>
      </div>
    </motion.div>
  );
}
