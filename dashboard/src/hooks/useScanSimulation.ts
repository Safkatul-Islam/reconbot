import { useState, useCallback, useRef } from 'react';
import type { PipelineStage } from '@/data/types';
import { pipelineSteps } from '@/data/demo-data';

export interface PipelineState {
  readonly stages: readonly PipelineStage[];
  readonly isRunning: boolean;
  readonly isComplete: boolean;
  readonly currentStep: number;
}

export function useScanSimulation(onComplete?: () => void) {
  const [stages, setStages] = useState<readonly PipelineStage[]>(
    pipelineSteps.map(() => 'idle' as PipelineStage)
  );
  const [isRunning, setIsRunning] = useState(false);
  const [isComplete, setIsComplete] = useState(false);
  const [currentStep, setCurrentStep] = useState(-1);
  const timeoutRef = useRef<number[]>([]);

  const startScan = useCallback(() => {
    if (isRunning) return;

    setIsRunning(true);
    setIsComplete(false);
    setStages(pipelineSteps.map(() => 'idle' as PipelineStage));
    setCurrentStep(0);

    for (const id of timeoutRef.current) clearTimeout(id);
    timeoutRef.current = [];

    pipelineSteps.forEach((_, i) => {
      const startId = window.setTimeout(() => {
        setStages(prev => prev.map((s, j) => (j === i ? 'running' : s)));
        setCurrentStep(i);
      }, i * 1500);

      const completeId = window.setTimeout(() => {
        setStages(prev => prev.map((s, j) => (j === i ? 'complete' : s)));

        if (i === pipelineSteps.length - 1) {
          setIsRunning(false);
          setIsComplete(true);
          setCurrentStep(pipelineSteps.length);
          onComplete?.();
        }
      }, i * 1500 + 1200);

      timeoutRef.current.push(startId, completeId);
    });
  }, [isRunning, onComplete]);

  return { stages, isRunning, isComplete, currentStep, startScan };
}
