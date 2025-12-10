import { Badge } from '@/components/ui/badge';
import { RiskLevel } from '@/lib/types/triage';
import { cn } from '@/lib/utils';

interface RiskBadgeProps {
  riskLevel: RiskLevel;
  className?: string;
}

export function RiskBadge({ riskLevel, className }: RiskBadgeProps) {
  const config: Record<RiskLevel, { label: string; colorClass: string }> = {
    low: { label: 'Low', colorClass: 'bg-green-500/10 text-green-700 border-green-500/20 dark:text-green-400 dark:bg-green-500/20' },
    medium: { label: 'Medium', colorClass: 'bg-yellow-500/10 text-yellow-700 border-yellow-500/20 dark:text-yellow-400 dark:bg-yellow-500/20' },
    high: { label: 'High', colorClass: 'bg-red-500/10 text-red-700 border-red-500/20 dark:text-red-400 dark:bg-red-500/20' },
  };

  const { label, colorClass } = config[riskLevel];

  return (
    <Badge variant="outline" className={cn(colorClass, className)}>
      {label}
    </Badge>
  );
}

