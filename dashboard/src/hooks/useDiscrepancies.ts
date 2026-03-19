import { useState, useCallback, useMemo } from 'react';
import type { Discrepancy, Severity, DiscrepancyStatus } from '@/data/types';
import { discrepancies as initialData } from '@/data/demo-data';

export function useDiscrepancies() {
  const [items, setItems] = useState<readonly Discrepancy[]>(initialData);
  const [filter, setFilter] = useState<Severity | 'all'>('all');

  const approve = useCallback((id: number) => {
    setItems(prev =>
      prev.map(d => (d.id === id ? { ...d, status: 'approved' as DiscrepancyStatus } : d))
    );
  }, []);

  const reject = useCallback((id: number) => {
    setItems(prev =>
      prev.map(d => (d.id === id ? { ...d, status: 'rejected' as DiscrepancyStatus } : d))
    );
  }, []);

  const filtered = useMemo(() => {
    if (filter === 'all') return items;
    return items.filter(d => d.severity === filter);
  }, [items, filter]);

  const counts = useMemo(() => {
    const pending = items.filter(d => d.status === 'pending');
    return {
      critical: pending.filter(d => d.severity === 'critical').length,
      high: pending.filter(d => d.severity === 'high').length,
      medium: pending.filter(d => d.severity === 'medium').length,
      low: pending.filter(d => d.severity === 'low').length,
      total: pending.length,
    };
  }, [items]);

  const typeCounts = useMemo(() => {
    const pending = items.filter(d => d.status === 'pending');
    const map: Record<string, number> = {};
    for (const d of pending) {
      map[d.type] = (map[d.type] ?? 0) + 1;
    }
    return map;
  }, [items]);

  return { items, filtered, filter, setFilter, approve, reject, counts, typeCounts };
}
