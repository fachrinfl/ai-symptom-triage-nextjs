'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { TriageSession, RiskLevel } from '@/lib/types/triage';
import { RiskBadge } from './RiskBadge';

interface StatsCardsProps {
  sessions: TriageSession[];
}

export function StatsCards({ sessions }: StatsCardsProps) {
  const total = sessions.length;
  const byRiskLevel = sessions.reduce(
    (acc, session) => {
      acc[session.result.riskLevel] = (acc[session.result.riskLevel] || 0) + 1;
      return acc;
    },
    {} as Record<RiskLevel, number>
  );
  
  const avgConfidence = sessions.length > 0
    ? Math.round(sessions.reduce((sum, s) => sum + s.result.confidenceScore, 0) / sessions.length)
    : 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const sessionsToday = sessions.filter(
    s => new Date(s.createdAt) >= today
  ).length;

  const thisWeek = new Date();
  thisWeek.setDate(thisWeek.getDate() - 7);
  const sessionsThisWeek = sessions.filter(
    s => new Date(s.createdAt) >= thisWeek
  ).length;

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Sessions</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{total}</div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Sessions Today</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{sessionsToday}</div>
          <p className="text-xs text-muted-foreground">
            {sessionsThisWeek} this week
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Avg Confidence</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{avgConfidence}%</div>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Risk Distribution</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm">High</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{byRiskLevel.high || 0}</span>
                <RiskBadge riskLevel="high" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Medium</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{byRiskLevel.medium || 0}</span>
                <RiskBadge riskLevel="medium" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Low</span>
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium">{byRiskLevel.low || 0}</span>
                <RiskBadge riskLevel="low" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

