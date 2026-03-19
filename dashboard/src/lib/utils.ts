import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import type { Severity, DiscrepancyType } from '@/data/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function severityColor(severity: Severity): string {
  const colors: Record<Severity, string> = {
    critical: '#ef4444',
    high: '#f59e0b',
    medium: '#eab308',
    low: '#3b82f6',
  };
  return colors[severity];
}

export function severityBg(severity: Severity): string {
  const colors: Record<Severity, string> = {
    critical: 'bg-red-500/20 text-red-400 border-red-500/30',
    high: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
    medium: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
    low: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  };
  return colors[severity];
}

export function typeBadgeColor(type: DiscrepancyType): string {
  const colors: Record<DiscrepancyType, string> = {
    name_mismatch: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    email_mismatch: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
    amount_mismatch: 'bg-red-500/20 text-red-400 border-red-500/30',
    status_conflict: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    assignee_mismatch: 'bg-teal-500/20 text-teal-400 border-teal-500/30',
    missing_record: 'bg-rose-500/20 text-rose-400 border-rose-500/30',
  };
  return colors[type];
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(value);
}
