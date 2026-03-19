export type Severity = 'critical' | 'high' | 'medium' | 'low';

export type DiscrepancyType =
  | 'name_mismatch'
  | 'email_mismatch'
  | 'amount_mismatch'
  | 'status_conflict'
  | 'assignee_mismatch'
  | 'missing_record';

export type DiscrepancyStatus = 'pending' | 'approved' | 'rejected';

export interface Discrepancy {
  readonly id: number;
  readonly type: DiscrepancyType;
  readonly severity: Severity;
  readonly customer: string;
  readonly customerName: string;
  readonly sources: readonly string[];
  readonly detail: string;
  readonly field: string;
  readonly confidence: number;
  readonly status: DiscrepancyStatus;
}

export type PipelineStage = 'idle' | 'running' | 'complete';

export interface PipelineStep {
  readonly label: string;
  readonly description: string;
  readonly stage: PipelineStage;
}

export interface AuditEntry {
  readonly id: string;
  readonly timestamp: string;
  readonly agent: string;
  readonly action: string;
  readonly detail: string;
}

export interface SystemStatus {
  readonly name: string;
  readonly connected: boolean;
  readonly recordCount: number;
}
