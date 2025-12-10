'use client';

import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { useRouter } from 'next/navigation';

export function AdminNav() {
  const { logout } = useAuth();
  const router = useRouter();

  return (
    <nav className="border-b bg-background">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-bold">AI Symptom Triage - Admin</h1>
          <Button
            variant="ghost"
            onClick={() => router.push('/admin')}
          >
            Dashboard
          </Button>
          <Button
            variant="ghost"
            onClick={() => router.push('/admin/users')}
          >
            Users
          </Button>
        </div>
        <Button variant="outline" onClick={logout}>
          Logout
        </Button>
      </div>
    </nav>
  );
}

