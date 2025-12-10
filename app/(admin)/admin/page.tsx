'use client';

import { useSearchParams } from 'next/navigation';
import { SessionFilters } from '@/components/admin/SessionFilters';
import { SessionList } from '@/components/admin/SessionList';
import { StatsCards } from '@/components/admin/StatsCards';
import { useSessions } from '@/hooks/useSessions';
import { RiskLevel } from '@/lib/types/triage';
import { Button } from '@/components/ui/button';

export default function AdminDashboardPage() {
  const searchParams = useSearchParams();
  
  const riskLevel = (searchParams.get('riskLevel') as RiskLevel | 'all') || 'all';
  const fromDate = searchParams.get('fromDate') || undefined;
  const toDate = searchParams.get('toDate') || undefined;
  const search = searchParams.get('search') || undefined;
  const page = parseInt(searchParams.get('page') || '1', 10);

  const { data, isLoading, error } = useSessions({
    riskLevel: riskLevel === 'all' ? undefined : riskLevel,
    fromDate,
    toDate,
    search,
    page,
    limit: 10,
  });

  const { data: allSessionsData } = useSessions({
    riskLevel: riskLevel === 'all' ? undefined : riskLevel,
    fromDate,
    toDate,
    search,
  });

  const sessions = data?.sessions || [];
  const allSessions = allSessionsData?.sessions || [];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Triage Sessions Dashboard</h1>
        <p className="text-muted-foreground">
          View and manage all triage sessions
        </p>
      </div>

      {error && (
        <div className="p-4 border border-destructive rounded-md bg-destructive/10 text-destructive">
          Error loading sessions: {error instanceof Error ? error.message : 'Unknown error'}
        </div>
      )}

      <StatsCards sessions={allSessions} />

      <SessionFilters />

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">Sessions</h2>
          {data && (
            <p className="text-sm text-muted-foreground">
              Showing {sessions.length} of {data.total} sessions
            </p>
          )}
        </div>
        <SessionList sessions={sessions} isLoading={isLoading} />
        
        {data && data.total > data.limit && (
          <div className="flex items-center justify-center gap-2">
            <Button
              variant="outline"
              disabled={page === 1}
              onClick={() => {
                const params = new URLSearchParams(searchParams.toString());
                params.set('page', String(page - 1));
                window.location.href = `/admin?${params.toString()}`;
              }}
            >
              Previous
            </Button>
            <span className="text-sm text-muted-foreground">
              Page {page} of {Math.ceil(data.total / data.limit)}
            </span>
            <Button
              variant="outline"
              disabled={page >= Math.ceil(data.total / data.limit)}
              onClick={() => {
                const params = new URLSearchParams(searchParams.toString());
                params.set('page', String(page + 1));
                window.location.href = `/admin?${params.toString()}`;
              }}
            >
              Next
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

