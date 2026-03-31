import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { Lead } from '@/types'
import { Servico, getServicosByLead } from '@/services/servicos'
import { useEffect, useState } from 'react'
import { format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { Car, MapPin, Mail, Phone, Calendar, Clock, DollarSign } from 'lucide-react'
import { StatusBadge } from './StatusBadge'

interface LeadDetailModalProps {
  lead: Lead | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function LeadDetailModal({ lead, open, onOpenChange }: LeadDetailModalProps) {
  const [servicos, setServicos] = useState<Servico[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (open && lead?.id) {
      setLoading(true)
      getServicosByLead(lead.id).then((data) => {
        setServicos(data)
        setLoading(false)
      })
    }
  }, [open, lead])

  if (!lead) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between pr-8">
            <DialogTitle className="text-xl font-bold">{lead.nome}</DialogTitle>
            <StatusBadge status={lead.status} />
          </div>
        </DialogHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
          <div className="space-y-4">
            <h3 className="font-semibold text-slate-800 border-b pb-2">Detalhes do Cliente</h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <Phone className="h-4 w-4 text-slate-400 mt-0.5 mr-2 shrink-0" />
                <span className="text-sm text-slate-600">{lead.telefone}</span>
              </div>
              <div className="flex items-start">
                <Mail className="h-4 w-4 text-slate-400 mt-0.5 mr-2 shrink-0" />
                <span className="text-sm text-slate-600 break-all">{lead.email}</span>
              </div>
              <div className="flex items-start">
                <MapPin className="h-4 w-4 text-slate-400 mt-0.5 mr-2 shrink-0" />
                <span className="text-sm text-slate-600">{lead.endereco}</span>
              </div>
              {lead.created && (
                <div className="flex items-start">
                  <Calendar className="h-4 w-4 text-slate-400 mt-0.5 mr-2 shrink-0" />
                  <span className="text-sm text-slate-600">
                    Criado em {format(new Date(lead.created), 'dd/MM/yyyy', { locale: ptBR })}
                  </span>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="font-semibold text-slate-800 border-b pb-2">Veículo</h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <Car className="h-4 w-4 text-slate-400 mt-0.5 mr-2 shrink-0" />
                <span className="text-sm text-slate-600">
                  {lead.modelo} ({lead.ano})
                </span>
              </div>
              <div className="flex items-start">
                <span className="text-xs font-mono bg-slate-100 border border-slate-200 px-2 py-0.5 rounded text-slate-700 ml-6">
                  {lead.placa}
                </span>
              </div>
              <div className="flex items-start">
                <Clock className="h-4 w-4 text-slate-400 mt-0.5 mr-2 shrink-0" />
                <span className="text-sm text-slate-600">{lead.km.toLocaleString('pt-BR')} km</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-6 space-y-4">
          <h3 className="font-semibold text-slate-800 border-b pb-2">Histórico de Serviços</h3>
          {loading ? (
            <div className="text-center py-4 text-slate-500 text-sm">Carregando serviços...</div>
          ) : servicos.length === 0 ? (
            <div className="text-center py-6 bg-slate-50 rounded-lg border border-slate-100">
              <p className="text-slate-500 text-sm">Nenhum serviço encontrado.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {servicos.map((s) => (
                <div
                  key={s.id}
                  className="flex justify-between items-center p-3 bg-slate-50 rounded-lg border border-slate-100"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-800">{s.descricao}</p>
                    <p className="text-xs text-slate-500 flex items-center mt-1">
                      <Calendar className="h-3 w-3 mr-1" />
                      {format(new Date(s.data_servico), "dd 'de' MMMM 'de' yyyy", { locale: ptBR })}
                    </p>
                  </div>
                  <div className="text-sm font-semibold text-indigo-700 flex items-center">
                    <DollarSign className="h-3.5 w-3.5 mr-0.5" />
                    {s.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
