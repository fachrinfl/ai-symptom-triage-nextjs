'use client';

import { useQuery } from '@tanstack/react-query';
import { getSessions, getSession, GetSessionsParams } from '@/lib/api/client';
import { TriageSession } from '@/lib/types/triage';

export function useSessions(params: GetSessionsParams) {
  return useQuery({
    queryKey: ['sessions', params],
    queryFn: () => getSessions(params),
  });
}

export function useSession(id: string) {
  return useQuery({
    queryKey: ['session', id],
    queryFn: () => getSession(id),
    enabled: !!id,
  });
}

