'use client';

import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { SessionDetail } from '@/components/admin/SessionDetail';
import { useSession } from '@/hooks/useSessions';
import { Skeleton } from '@/components/ui/skeleton';
import { Alert, AlertDescription } from '@/components/ui/alert';

export default function SessionDetailPage() {
  const params = useParams();
  const router = useRouter();
  const sessionId = params.id as string;

  const { data: session, isLoading, error } = useSession(sessionId);

  if (isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-12 w-full" />
        <Skeleton className="h-64 w-full" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <Alert variant="destructive">
          <AlertDescription>
            Error loading session: {error instanceof Error ? error.message : 'Unknown error'}
          </AlertDescription>
        </Alert>
        <Button onClick={() => router.push('/admin')}>Back to Dashboard</Button>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="space-y-4">
        <Alert>
          <AlertDescription>Session not found</AlertDescription>
        </Alert>
        <Button onClick={() => router.push('/admin')}>Back to Dashboard</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Session Details</h1>
          <p className="text-muted-foreground">View complete triage session information</p>
        </div>
        <Button onClick={() => router.push('/admin')} variant="outline">
          Back to Dashboard
        </Button>
      </div>
      <SessionDetail session={session} />
    </div>
  );
}

