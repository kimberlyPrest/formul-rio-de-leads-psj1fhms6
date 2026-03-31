import { Lead } from '@/types'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Button } from '@/components/ui/button'
import { Edit2, Trash2 } from 'lucide-react'
import { formatDate } from '@/lib/formatters'
import { StatusBadge } from './StatusBadge'

interface LeadTableProps {
  leads: Lead[]
  onEdit: (lead: Lead) => void
  onDelete: (lead: Lead) => void
}

export function LeadTable({ leads, onEdit, onDelete }: LeadTableProps) {
  return (
    <div className="rounded-lg border bg-white shadow-sm overflow-hidden">
      <Table>
        <TableHeader className="bg-slate-50">
          <TableRow>
            <TableHead className="font-semibold text-slate-600">Nome</TableHead>
            <TableHead className="font-semibold text-slate-600">Telefone</TableHead>
            <TableHead className="font-semibold text-slate-600">Veículo</TableHead>
            <TableHead className="font-semibold text-slate-600">Status</TableHead>
            <TableHead className="font-semibold text-slate-600">Data de Criação</TableHead>
            <TableHead className="font-semibold text-slate-600 text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {leads.map((lead) => (
            <TableRow key={lead.id} className="transition-colors hover:bg-slate-50 group">
              <TableCell className="font-medium text-slate-900">{lead.nome}</TableCell>
              <TableCell className="text-slate-600">{lead.telefone}</TableCell>
              <TableCell className="text-slate-600">
                {lead.modelo} <span className="text-slate-400 text-xs ml-1">({lead.placa})</span>
              </TableCell>
              <TableCell>
                <StatusBadge status={lead.status} />
              </TableCell>
              <TableCell className="text-slate-500">
                {lead.created ? formatDate(lead.created) : '-'}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onEdit(lead)}
                    className="h-8 w-8 text-slate-500 hover:text-indigo-600"
                  >
                    <Edit2 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => onDelete(lead)}
                    className="h-8 w-8 text-slate-500 hover:text-red-600 hover:bg-red-50"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}
