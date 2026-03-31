import { Badge } from '@/components/ui/badge'

export function StatusBadge({ status }: { status: string }) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Novo Lead':
        return 'bg-blue-100 text-blue-800 hover:bg-blue-100 border-blue-200'
      case 'Em Andamento':
        return 'bg-amber-100 text-amber-800 hover:bg-amber-100 border-amber-200'
      case 'Convertido':
        return 'bg-green-100 text-green-800 hover:bg-green-100 border-green-200'
      case 'Perdido':
        return 'bg-slate-100 text-slate-800 hover:bg-slate-100 border-slate-200'
      default:
        return 'bg-slate-100 text-slate-800 hover:bg-slate-100 border-slate-200'
    }
  }

  return (
    <Badge variant="outline" className={`${getStatusColor(status)} shadow-sm font-medium`}>
      {status}
    </Badge>
  )
}
