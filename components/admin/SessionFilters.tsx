'use client';

import { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';

export function SessionFilters() {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const [riskLevel, setRiskLevel] = useState<string>(searchParams.get('riskLevel') || 'all');
  const [fromDate, setFromDate] = useState<string>(searchParams.get('fromDate') || '');
  const [toDate, setToDate] = useState<string>(searchParams.get('toDate') || '');
  const [search, setSearch] = useState<string>(searchParams.get('search') || '');

  // Sync with URL params when they change externally
  useEffect(() => {
    setRiskLevel(searchParams.get('riskLevel') || 'all');
    setFromDate(searchParams.get('fromDate') || '');
    setToDate(searchParams.get('toDate') || '');
    setSearch(searchParams.get('search') || '');
  }, [searchParams]);

  const updateFilters = () => {
    const params = new URLSearchParams();
    if (riskLevel && riskLevel !== 'all') params.set('riskLevel', riskLevel);
    if (fromDate) params.set('fromDate', fromDate);
    if (toDate) params.set('toDate', toDate);
    if (search) params.set('search', search);
    // Reset to page 1 when filters change
    params.set('page', '1');
    
    router.push(`/admin?${params.toString()}`);
  };

  const clearFilters = () => {
    setRiskLevel('all');
    setFromDate('');
    setToDate('');
    setSearch('');
    router.push('/admin?page=1');
  };

  return (
    <div className="space-y-4 p-4 border rounded-lg bg-card">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <label className="text-sm font-medium mb-2 block">Search Symptom</label>
          <Input
            placeholder="Search by symptom..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && updateFilters()}
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-2 block">Risk Level</label>
          <Select value={riskLevel} onValueChange={setRiskLevel}>
            <SelectTrigger>
              <SelectValue placeholder="All risk levels" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <label className="text-sm font-medium mb-2 block">From Date</label>
          <Input
            type="date"
            value={fromDate}
            onChange={(e) => setFromDate(e.target.value)}
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-2 block">To Date</label>
          <Input
            type="date"
            value={toDate}
            onChange={(e) => setToDate(e.target.value)}
          />
        </div>
      </div>
      <div className="flex gap-2">
        <Button onClick={updateFilters}>Apply Filters</Button>
        <Button variant="outline" onClick={clearFilters}>Clear</Button>
      </div>
    </div>
  );
}

