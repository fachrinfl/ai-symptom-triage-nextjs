'use client';

import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { TriageSession } from '@/lib/types/triage';
import { RiskBadge } from './RiskBadge';
import { formatDate } from '@/lib/utils/date';

interface SessionDetailProps {
  session: TriageSession;
}

export function SessionDetail({ session }: SessionDetailProps) {
  return (
    <div className="space-y-6">
      {/* Session Header */}
      <Card>
        <CardHeader>
          <CardTitle>Session Information</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Session ID</p>
              <p className="text-sm">{session.id}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Created At</p>
              <p className="text-sm">{formatDate(session.createdAt)}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Age</p>
              <p className="text-sm">{session.basicInfo.age} years</p>
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Gender</p>
              <p className="text-sm capitalize">{session.basicInfo.gender}</p>
            </div>
            <div className="md:col-span-2">
              <p className="text-sm font-medium text-muted-foreground">Main Symptom</p>
              <p className="text-sm">{session.basicInfo.mainSymptom}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Result Summary */}
      <Card>
        <CardHeader>
          <CardTitle>Triage Result</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Risk Level</p>
              <RiskBadge riskLevel={session.result.riskLevel} />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Confidence Score</p>
              <p className="text-2xl font-bold">{session.result.confidenceScore}%</p>
            </div>
          </div>
          <div>
            <p className="text-sm font-medium text-muted-foreground mb-2">Explanations</p>
            <div className="flex flex-wrap gap-2">
              {session.result.explanations.map((explanation, index) => (
                <Badge key={index} variant="secondary">
                  {explanation}
                </Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Question & Answer History */}
      <Card>
        <CardHeader>
          <CardTitle>Question & Answer History</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {session.answers.map((answer, index) => {
              const question = session.questions.find(q => q.id === answer.questionId);
              return (
                <div key={answer.questionId} className="border-l-2 border-primary pl-4 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-muted-foreground">
                      Question {index + 1}
                    </span>
                  </div>
                  <p className="font-medium">{answer.questionText}</p>
                  <div className="bg-muted p-3 rounded-md">
                    <p className="text-sm text-muted-foreground mb-1">Answer:</p>
                    <p>{answer.answer}</p>
                  </div>
                </div>
              );
            })}
            {session.answers.length === 0 && (
              <p className="text-sm text-muted-foreground">No questions answered</p>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

