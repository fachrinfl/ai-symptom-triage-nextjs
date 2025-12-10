'use client';

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { TriageSession } from '@/lib/types/triage';
import { RiskBadge } from './RiskBadge';
import { formatDate, formatRelativeTime } from '@/lib/utils/date';
import { useRouter } from 'next/navigation';
import { Skeleton } from '@/components/ui/skeleton';

interface SessionListProps {
  sessions: TriageSession[];
  isLoading?: boolean;
}

export function SessionList({ sessions, isLoading }: SessionListProps) {
  const router = useRouter();

  if (isLoading) {
    return (
      <div className="space-y-2">
        {[...Array(5)].map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </div>
    );
  }

  if (sessions.length === 0) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        No sessions found
      </div>
    );
  }

  return (
    <div className="rounded-md border">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Date</TableHead>
            <TableHead>Age</TableHead>
            <TableHead>Gender</TableHead>
            <TableHead>Symptom</TableHead>
            <TableHead>Risk Level</TableHead>
            <TableHead>Confidence</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sessions.map((session) => (
            <TableRow key={session.id}>
              <TableCell>
                <div className="text-sm">{formatDate(session.createdAt)}</div>
                <div className="text-xs text-muted-foreground">
                  {formatRelativeTime(session.createdAt)}
                </div>
              </TableCell>
              <TableCell>{session.basicInfo.age}</TableCell>
              <TableCell className="capitalize">{session.basicInfo.gender}</TableCell>
              <TableCell className="max-w-[200px] truncate">
                {session.basicInfo.mainSymptom}
              </TableCell>
              <TableCell>
                <RiskBadge riskLevel={session.result.riskLevel} />
              </TableCell>
              <TableCell>{session.result.confidenceScore}%</TableCell>
              <TableCell className="text-right">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => router.push(`/admin/sessions/${session.id}`)}
                >
                  View
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

