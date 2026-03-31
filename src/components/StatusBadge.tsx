import { Badge } from '@/components/ui/badge'

interface StatusBadgeProps {
  status?: string
}

export function StatusBadge({ status }: StatusBadgeProps) {
  switch (status) {
    case 'Novo Lead':
      return (
        <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100 border-transparent shadow-none">
          Novo Lead
        </Badge>
      )
    case 'Em Contato':
      return (
        <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100 border-transparent shadow-none">
          Em Contato
        </Badge>
      )
    case 'Agendamento':
      return (
        <Badge className="bg-purple-100 text-purple-800 hover:bg-purple-100 border-transparent shadow-none">
          Agendamento
        </Badge>
      )
    case 'Negócio Fechado':
      return (
        <Badge className="bg-green-100 text-green-800 hover:bg-green-100 border-transparent shadow-none">
          Negócio Fechado
        </Badge>
      )
    case 'Negócio Perdido':
      return (
        <Badge className="bg-red-100 text-red-800 hover:bg-red-100 border-transparent shadow-none">
          Negócio Perdido
        </Badge>
      )
    default:
      return (
        <Badge variant="outline" className="shadow-none">
          {status}
        </Badge>
      )
  }
}
