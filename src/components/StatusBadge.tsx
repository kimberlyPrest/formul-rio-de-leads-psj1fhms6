import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

interface StatusBadgeProps {
  status: string
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const variants: Record<string, string> = {
    'Novo Lead': 'bg-blue-100 text-blue-700 hover:bg-blue-200',
    'Em Andamento': 'bg-amber-100 text-amber-700 hover:bg-amber-200',
    Convertido: 'bg-emerald-100 text-emerald-700 hover:bg-emerald-200',
    Perdido: 'bg-slate-100 text-slate-700 hover:bg-slate-200',
  }

  return (
    <Badge
      className={cn(
        'font-medium border-0 transition-colors shadow-none',
        variants[status] || variants['Novo Lead'],
      )}
    >
      {status}
    </Badge>
  )
}
