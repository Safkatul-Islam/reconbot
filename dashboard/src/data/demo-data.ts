import type { Discrepancy, AuditEntry, SystemStatus } from './types';

export const systemStatuses: readonly SystemStatus[] = [
  { name: 'CRM', connected: true, recordCount: 12 },
  { name: 'Billing', connected: true, recordCount: 12 },
  { name: 'JIRA', connected: true, recordCount: 11 },
];

const customerNames: Record<string, string> = {
  'C-101': 'Acme Corp',
  'C-102': 'Globex Industries',
  'C-103': 'Initech',
  'C-104': 'Umbrella Ltd',
  'C-105': 'Wayne Enterprises',
  'C-106': 'Stark Industries',
  'C-107': 'Cyberdyne Systems',
  'C-108': 'Soylent Corp',
  'C-109': 'Oscorp',
  'C-110': 'Massive Dynamic',
  'C-111': 'Weyland-Yutani',
  'C-112': 'Tyrell Corp',
  'C-113': 'Phoenix Group',
};

export const discrepancies: readonly Discrepancy[] = [
  {
    id: 1, type: 'name_mismatch', severity: 'low', customer: 'C-101',
    customerName: customerNames['C-101'], sources: ['CRM', 'Billing'],
    detail: "CRM has 'Acme Corp', Billing has 'Acme Corporation'",
    field: 'CustomerName', confidence: 92, status: 'pending',
  },
  {
    id: 2, type: 'email_mismatch', severity: 'medium', customer: 'C-102',
    customerName: customerNames['C-102'], sources: ['CRM', 'Billing'],
    detail: "CRM has 'mike@globex.com', Billing has 'mike@globex.net'",
    field: 'ContactEmail/BillingEmail', confidence: 95, status: 'pending',
  },
  {
    id: 3, type: 'amount_mismatch', severity: 'high', customer: 'C-103',
    customerName: customerNames['C-103'], sources: ['CRM', 'Billing'],
    detail: 'CRM ContractValue is $200,000, Billing Amount is $180,000 (difference of $20,000)',
    field: 'ContractValue/Amount', confidence: 99, status: 'pending',
  },
  {
    id: 4, type: 'status_conflict', severity: 'high', customer: 'C-103',
    customerName: customerNames['C-103'], sources: ['CRM', 'Billing'],
    detail: "CRM Status is 'Active', Billing PaymentStatus is 'Overdue'",
    field: 'Status/PaymentStatus', confidence: 98, status: 'pending',
  },
  {
    id: 5, type: 'name_mismatch', severity: 'low', customer: 'C-105',
    customerName: customerNames['C-105'], sources: ['CRM', 'Billing'],
    detail: "CRM has 'Wayne Enterprises', Billing has 'Wayne Enterprise' (missing 's')",
    field: 'CustomerName', confidence: 90, status: 'pending',
  },
  {
    id: 6, type: 'amount_mismatch', severity: 'critical', customer: 'C-106',
    customerName: customerNames['C-106'], sources: ['CRM', 'Billing'],
    detail: 'CRM ContractValue is $0 (Churned), Billing Amount is $45,000 — billing a churned customer',
    field: 'ContractValue/Amount', confidence: 100, status: 'pending',
  },
  {
    id: 7, type: 'status_conflict', severity: 'critical', customer: 'C-106',
    customerName: customerNames['C-106'], sources: ['CRM', 'Billing', 'JIRA'],
    detail: "CRM is 'Churned', Billing is 'Paid', JIRA is 'In Progress' — churned customer with active work",
    field: 'Status', confidence: 100, status: 'pending',
  },
  {
    id: 8, type: 'name_mismatch', severity: 'low', customer: 'C-108',
    customerName: customerNames['C-108'], sources: ['CRM', 'Billing'],
    detail: "CRM has 'Soylent Corp', Billing has 'Soylent Corporation'",
    field: 'CustomerName', confidence: 91, status: 'pending',
  },
  {
    id: 9, type: 'status_conflict', severity: 'medium', customer: 'C-109',
    customerName: customerNames['C-109'], sources: ['CRM', 'Billing'],
    detail: "CRM Status is 'Paused', Billing PaymentStatus is 'Paid'",
    field: 'Status/PaymentStatus', confidence: 88, status: 'pending',
  },
  {
    id: 10, type: 'email_mismatch', severity: 'medium', customer: 'C-110',
    customerName: customerNames['C-110'], sources: ['CRM', 'Billing'],
    detail: "CRM has 'walter@massive.com', Billing has 'walt@massive.com'",
    field: 'ContactEmail/BillingEmail', confidence: 94, status: 'pending',
  },
  {
    id: 11, type: 'missing_record', severity: 'high', customer: 'C-113',
    customerName: customerNames['C-113'], sources: ['Billing'],
    detail: 'Invoice INV-012 references C-113 (Phoenix Group) — not found in CRM',
    field: 'CustomerID', confidence: 100, status: 'pending',
  },
  {
    id: 12, type: 'assignee_mismatch', severity: 'medium', customer: 'C-102',
    customerName: customerNames['C-102'], sources: ['CRM', 'JIRA'],
    detail: "CRM rep is 'James Wilson', JIRA assignee is 'Maria Lopez' for NEXUS-2",
    field: 'AssignedRep/assignee', confidence: 97, status: 'pending',
  },
  {
    id: 13, type: 'assignee_mismatch', severity: 'medium', customer: 'C-107',
    customerName: customerNames['C-107'], sources: ['CRM', 'JIRA'],
    detail: "CRM rep is 'Sarah Chen', JIRA assignee is 'James Wilson' for NEXUS-7",
    field: 'AssignedRep/assignee', confidence: 97, status: 'pending',
  },
  {
    id: 14, type: 'missing_record', severity: 'medium', customer: 'C-109',
    customerName: customerNames['C-109'], sources: ['CRM'],
    detail: 'Customer C-109 (Oscorp) exists in CRM but has no JIRA issue',
    field: 'JIRA issue', confidence: 100, status: 'pending',
  },
];

export const auditEntries: readonly AuditEntry[] = [
  { id: 'a1', timestamp: '2026-03-18T14:00:00Z', agent: 'Ingestion Agent', action: 'Data Loaded', detail: 'Loaded 12 CRM records, 12 Billing invoices, 11 JIRA issues' },
  { id: 'a2', timestamp: '2026-03-18T14:00:02Z', agent: 'Normalization Agent', action: 'Fields Normalized', detail: 'Standardized customer names, dates, and currency fields' },
  { id: 'a3', timestamp: '2026-03-18T14:00:05Z', agent: 'Matching Agent', action: 'Records Matched', detail: 'Matched records across 3 systems using CustomerID as primary key' },
  { id: 'a4', timestamp: '2026-03-18T14:00:08Z', agent: 'Comparison Agent', action: 'Discrepancies Found', detail: 'Identified 14 discrepancies across 10 customers' },
  { id: 'a5', timestamp: '2026-03-18T14:00:10Z', agent: 'Scoring Agent', action: 'Risk Scored', detail: 'Assigned severity and confidence scores to all discrepancies' },
];

export const pipelineSteps = [
  { label: 'Ingest', description: 'Loading data from CRM, Billing, JIRA' },
  { label: 'Normalize', description: 'Standardizing fields and formats' },
  { label: 'Match', description: 'Cross-referencing records by CustomerID' },
  { label: 'Compare', description: 'Detecting field-level discrepancies' },
  { label: 'Score', description: 'Assigning severity and confidence' },
] as const;

export function computeHealthScore(items: readonly Discrepancy[]): number {
  const pending = items.filter(d => d.status === 'pending');
  if (pending.length === 0) return 100;

  const weights: Record<string, number> = { critical: 15, high: 10, medium: 5, low: 2 };
  const totalPenalty = pending.reduce((sum, d) => sum + (weights[d.severity] ?? 0), 0);
  const maxPossible = 100;
  return Math.max(0, Math.round(maxPossible - totalPenalty));
}

export const typeLabels: Record<string, string> = {
  name_mismatch: 'Name Mismatch',
  email_mismatch: 'Email Mismatch',
  amount_mismatch: 'Amount Mismatch',
  status_conflict: 'Status Conflict',
  assignee_mismatch: 'Assignee Mismatch',
  missing_record: 'Missing Record',
};

export const severityOrder = ['critical', 'high', 'medium', 'low'] as const;
