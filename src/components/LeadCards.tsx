import { Lead } from '@/types'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Car, Edit2, Phone, Trash2, Calendar } from 'lucide-react'
import { formatDate } from '@/lib/formatters'
import { StatusBadge } from './StatusBadge'

interface LeadCardsProps {
  leads: Lead[]
  onEdit: (lead: Lead) => void
  onDelete: (lead: Lead) => void
}

export function LeadCards({ leads, onEdit, onDelete }: LeadCardsProps) {
  return (
    <div className="space-y-4">
      {leads.map((lead) => (
        <Card key={lead.id} className="border-slate-200 shadow-sm overflow-hidden">
          <div className="flex items-center justify-between p-4 border-b bg-slate-50/50">
            <div>
              <h3 className="font-semibold text-slate-900 text-base">{lead.nome}</h3>
              <div className="flex items-center text-xs text-slate-500 mt-1">
                <Calendar className="h-3 w-3 mr-1" />{' '}
                {lead.created ? formatDate(lead.created) : '-'}
              </div>
            </div>
            <StatusBadge status={lead.status} />
          </div>
          <CardContent className="p-4">
            <div className="space-y-3">
              <div className="flex items-center text-sm text-slate-600">
                <Phone className="h-4 w-4 mr-2 text-slate-400" />
                {lead.telefone}
              </div>
              <div className="flex items-center text-sm text-slate-600">
                <Car className="h-4 w-4 mr-2 text-slate-400" />
                {lead.modelo} <span className="text-slate-400 ml-1">({lead.placa})</span>
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 mt-4 pt-4 border-t border-slate-100">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onEdit(lead)}
                className="text-slate-600 hover:text-indigo-600 border-slate-200"
              >
                <Edit2 className="h-3.5 w-3.5 mr-1" /> Editar
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onDelete(lead)}
                className="text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
              >
                <Trash2 className="h-3.5 w-3.5 mr-1" /> Excluir
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
