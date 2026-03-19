import { useState, useCallback } from 'react';
import { Header } from '@/components/Header';
import { HealthScore } from '@/components/HealthScore';
import { SeverityCards } from '@/components/SeverityCards';
import { PipelineStatus } from '@/components/PipelineStatus';
import { DiscrepancyTable } from '@/components/DiscrepancyTable';
import { TypeBreakdownChart } from '@/components/TypeBreakdownChart';
import { SeverityChart } from '@/components/SeverityChart';
import { AuditTrail } from '@/components/AuditTrail';
import { AiriaChatWidget } from '@/components/AiriaChatWidget';
import { useDiscrepancies } from '@/hooks/useDiscrepancies';
import { useScanSimulation } from '@/hooks/useScanSimulation';
import { computeHealthScore } from '@/data/demo-data';

export default function App() {
  const [scanComplete, setScanComplete] = useState(false);
  const { items, filtered, filter, setFilter, approve, reject, counts, typeCounts } =
    useDiscrepancies();

  const onScanComplete = useCallback(() => {
    setScanComplete(true);
  }, []);

  const { stages, isRunning, isComplete, currentStep, startScan } =
    useScanSimulation(onScanComplete);

  const healthScore = computeHealthScore(items);

  return (
    <div className="min-h-screen p-4 lg:p-6 max-w-[1920px] mx-auto">
      <Header onScan={startScan} isRunning={isRunning} />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-4">
        {/* Left column */}
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-[240px_1fr] gap-4">
            <HealthScore score={healthScore} animate={isComplete || scanComplete} />
            <SeverityCards counts={counts} animate={isComplete || scanComplete} />
          </div>

          <DiscrepancyTable
            items={filtered}
            filter={filter}
            onFilterChange={setFilter}
            onApprove={approve}
            onReject={reject}
            isVisible={scanComplete}
          />
        </div>

        {/* Right column */}
        <div className="space-y-4">
          <PipelineStatus stages={stages} currentStep={currentStep} />

          {scanComplete && (
            <>
              <TypeBreakdownChart typeCounts={typeCounts} />
              <SeverityChart counts={counts} />
            </>
          )}

          <AiriaChatWidget />
        </div>
      </div>

      <AuditTrail isVisible={scanComplete} />
    </div>
  );
}
