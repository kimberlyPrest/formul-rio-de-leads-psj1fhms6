import { Lead } from '@/types'
import { useState } from 'react'
import { updateLead } from '@/services/leads'
import { useToast } from '@/hooks/use-toast'
import { Phone, Car } from 'lucide-react'
import { cn } from '@/lib/utils'

interface KanbanBoardProps {
  leads: Lead[]
  onLeadClick: (lead: Lead) => void
}

const COLUMNS = [
  'Novo Lead',
  'Em Contato',
  'Agendamento',
  'Negócio Fechado',
  'Negócio Perdido',
] as const

export function KanbanBoard({ leads, onLeadClick }: KanbanBoardProps) {
  const { toast } = useToast()
  const [draggedLeadId, setDraggedLeadId] = useState<string | null>(null)
  const [isDraggingOver, setIsDraggingOver] = useState<string | null>(null)

  const handleDragStart = (e: React.DragEvent, id: string) => {
    setDraggedLeadId(id)
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', id)
  }

  const handleDragOver = (e: React.DragEvent, column: string) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    if (isDraggingOver !== column) {
      setIsDraggingOver(column)
    }
  }

  const handleDragLeave = () => {
    setIsDraggingOver(null)
  }

  const handleDrop = async (e: React.DragEvent, column: string) => {
    e.preventDefault()
    setIsDraggingOver(null)
    if (!draggedLeadId) return

    const lead = leads.find((l) => l.id === draggedLeadId)
    if (!lead || lead.status === column) {
      setDraggedLeadId(null)
      return
    }

    try {
      await updateLead(lead.id!, { status: column as any })
      toast({ title: 'Status atualizado', description: `O lead foi movido para ${column}.` })
    } catch (err) {
      toast({
        title: 'Erro',
        description: 'Não foi possível atualizar o status.',
        variant: 'destructive',
      })
    }
    setDraggedLeadId(null)
  }

  return (
    <div className="flex h-[calc(100vh-16rem)] min-h-[500px] gap-4 overflow-x-auto pb-4 custom-scrollbar">
      {COLUMNS.map((column) => {
        const columnLeads = leads.filter((l) => l.status === column)
        return (
          <div
            key={column}
            className={cn(
              'flex flex-col min-w-[280px] w-[280px] bg-slate-100/50 rounded-lg p-3 transition-colors',
              isDraggingOver === column
                ? 'bg-indigo-50/50 border-2 border-indigo-200 border-dashed'
                : 'border-2 border-transparent',
            )}
            onDragOver={(e) => handleDragOver(e, column)}
            onDragLeave={handleDragLeave}
            onDrop={(e) => handleDrop(e, column)}
          >
            <div className="flex items-center justify-between mb-3 px-1">
              <h3 className="font-medium text-slate-700 text-sm uppercase tracking-wider">
                {column}
              </h3>
              <span className="bg-slate-200 text-slate-600 text-xs font-medium px-2 py-0.5 rounded-full">
                {columnLeads.length}
              </span>
            </div>

            <div className="flex flex-col gap-2 overflow-y-auto flex-1 min-h-[100px] custom-scrollbar">
              {columnLeads.map((lead) => (
                <div
                  key={lead.id}
                  draggable
                  onDragStart={(e) => handleDragStart(e, lead.id!)}
                  onClick={() => onLeadClick(lead)}
                  className="bg-white border border-slate-200 rounded-md p-3 shadow-sm cursor-grab active:cursor-grabbing hover:border-indigo-300 hover:shadow-md transition-all group"
                >
                  <div className="font-medium text-slate-900 text-sm mb-1 group-hover:text-indigo-700 transition-colors">
                    {lead.nome}
                  </div>
                  <div className="flex items-center text-xs text-slate-500 mb-1">
                    <Phone className="h-3 w-3 mr-1" />
                    {lead.telefone}
                  </div>
                  <div className="flex items-center text-xs text-slate-500">
                    <Car className="h-3 w-3 mr-1" />
                    {lead.placa} <span className="mx-1 text-slate-300">/</span> {lead.modelo}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )
      })}
    </div>
  )
}
