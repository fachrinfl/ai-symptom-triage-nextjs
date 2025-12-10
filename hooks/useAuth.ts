'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { isAuthenticated, login as authLogin, logout as authLogout } from '@/lib/utils/auth';

export function useAuth() {
  const [authenticated, setAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    setAuthenticated(isAuthenticated());
    setLoading(false);
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    setLoading(true);
    try {
      const success = await authLogin(email, password);
      if (success) {
        setAuthenticated(true);
        router.push('/admin');
      }
      return success;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    authLogout();
    setAuthenticated(false);
    router.push('/admin/login');
  };

  return {
    authenticated,
    loading,
    login,
    logout,
  };
}

