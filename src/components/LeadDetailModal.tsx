import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog'
import { Lead } from '@/types'
import { Servico, getServicosByLead, createServico } from '@/services/servicos'
import { useEffect, useState } from 'react'
import { format, parseISO } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import {
  Car,
  MapPin,
  Mail,
  Phone,
  Calendar,
  Clock,
  DollarSign,
  Plus,
  Edit2,
  Wrench,
} from 'lucide-react'
import { StatusBadge } from './StatusBadge'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useToast } from '@/hooks/use-toast'
import { updateLead } from '@/services/leads'

interface LeadDetailModalProps {
  lead: Lead | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onLeadUpdate?: (lead: Lead) => void
}

export function LeadDetailModal({ lead, open, onOpenChange, onLeadUpdate }: LeadDetailModalProps) {
  const { toast } = useToast()
  const [currentLead, setCurrentLead] = useState<Lead | null>(null)
  const [servicos, setServicos] = useState<Servico[]>([])
  const [loading, setLoading] = useState(false)

  const [isEditingLead, setIsEditingLead] = useState(false)
  const [editLeadData, setEditLeadData] = useState<Partial<Lead>>({})
  const [isSavingLead, setIsSavingLead] = useState(false)

  const [isAddingService, setIsAddingService] = useState(false)
  const [isSavingService, setIsSavingService] = useState(false)
  const [newService, setNewService] = useState({
    descricao: '',
    valor: '',
    data_servico: format(new Date(), 'yyyy-MM-dd'),
  })

  useEffect(() => {
    if (open && lead) {
      setCurrentLead(lead)
      loadServicos(lead.id!)
      setIsEditingLead(false)
      setIsAddingService(false)
      setNewService({ descricao: '', valor: '', data_servico: format(new Date(), 'yyyy-MM-dd') })
    }
  }, [open, lead])

  const loadServicos = async (leadId: string) => {
    setLoading(true)
    try {
      const data = await getServicosByLead(leadId)
      setServicos(data)
    } catch (error) {
      toast({
        title: 'Erro',
        description: 'Falha ao carregar histórico de serviços.',
        variant: 'destructive',
      })
    } finally {
      setLoading(false)
    }
  }

  const handleEditClick = () => {
    if (currentLead) {
      setEditLeadData({ ...currentLead })
      setIsEditingLead(true)
    }
  }

  const handleSaveLead = async () => {
    if (!currentLead?.id) return
    setIsSavingLead(true)
    try {
      const updated = await updateLead(currentLead.id, editLeadData)
      setCurrentLead(updated)
      toast({ title: 'Sucesso', description: 'Dados do lead atualizados.' })
      setIsEditingLead(false)
      if (onLeadUpdate) onLeadUpdate(updated)
    } catch (err) {
      toast({
        title: 'Erro',
        description: 'Falha ao atualizar dados do lead.',
        variant: 'destructive',
      })
    } finally {
      setIsSavingLead(false)
    }
  }

  const handleSaveService = async () => {
    if (!currentLead?.id) return
    if (!newService.descricao || !newService.valor || !newService.data_servico) {
      toast({
        title: 'Atenção',
        description: 'Preencha todos os campos do serviço.',
        variant: 'destructive',
      })
      return
    }
    setIsSavingService(true)
    try {
      const dateStr = `${newService.data_servico}T12:00:00Z`
      await createServico({
        lead_id: currentLead.id,
        descricao: newService.descricao,
        valor: Number(newService.valor),
        data_servico: dateStr,
      })
      toast({ title: 'Sucesso', description: 'Serviço adicionado com sucesso.' })
      setIsAddingService(false)
      setNewService({ descricao: '', valor: '', data_servico: format(new Date(), 'yyyy-MM-dd') })
      loadServicos(currentLead.id)
    } catch (err) {
      toast({ title: 'Erro', description: 'Falha ao adicionar serviço.', variant: 'destructive' })
    } finally {
      setIsSavingService(false)
    }
  }

  if (!currentLead) return null

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto custom-scrollbar">
        <DialogHeader>
          <div className="flex items-center justify-between pr-8">
            <DialogTitle className="text-xl font-bold">
              {isEditingLead ? 'Editar Lead' : currentLead.nome}
            </DialogTitle>
            {!isEditingLead && <StatusBadge status={currentLead.status} />}
          </div>
          <DialogDescription className="sr-only">Detalhes e histórico do lead</DialogDescription>
        </DialogHeader>

        {isEditingLead ? (
          <div className="space-y-4 py-4 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="nome">Nome Completo</Label>
                <Input
                  id="nome"
                  value={editLeadData.nome || ''}
                  onChange={(e) => setEditLeadData({ ...editLeadData, nome: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="telefone">Telefone</Label>
                <Input
                  id="telefone"
                  value={editLeadData.telefone || ''}
                  onChange={(e) => setEditLeadData({ ...editLeadData, telefone: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  value={editLeadData.email || ''}
                  onChange={(e) => setEditLeadData({ ...editLeadData, email: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="endereco">Endereço</Label>
                <Input
                  id="endereco"
                  value={editLeadData.endereco || ''}
                  onChange={(e) => setEditLeadData({ ...editLeadData, endereco: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="placa">Placa do Veículo</Label>
                <Input
                  id="placa"
                  value={editLeadData.placa || ''}
                  onChange={(e) => setEditLeadData({ ...editLeadData, placa: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="modelo">Modelo do Veículo</Label>
                <Input
                  id="modelo"
                  value={editLeadData.modelo || ''}
                  onChange={(e) => setEditLeadData({ ...editLeadData, modelo: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ano">Ano</Label>
                <Input
                  id="ano"
                  type="number"
                  value={editLeadData.ano || ''}
                  onChange={(e) =>
                    setEditLeadData({ ...editLeadData, ano: Number(e.target.value) })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="km">Quilometragem</Label>
                <Input
                  id="km"
                  type="number"
                  value={editLeadData.km || ''}
                  onChange={(e) => setEditLeadData({ ...editLeadData, km: Number(e.target.value) })}
                />
              </div>
            </div>
            <div className="flex justify-end gap-2 pt-4">
              <Button
                variant="outline"
                onClick={() => setIsEditingLead(false)}
                disabled={isSavingLead}
              >
                Cancelar
              </Button>
              <Button onClick={handleSaveLead} disabled={isSavingLead}>
                {isSavingLead ? 'Salvando...' : 'Salvar Alterações'}
              </Button>
            </div>
          </div>
        ) : (
          <div className="animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              <div className="space-y-4">
                <h3 className="font-semibold text-slate-800 border-b pb-2 flex justify-between items-center">
                  Detalhes do Cliente
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={handleEditClick}
                    className="h-8 px-2 text-slate-500 hover:text-indigo-600"
                  >
                    <Edit2 className="w-3.5 h-3.5 mr-1" /> Editar Dados
                  </Button>
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start group">
                    <Phone className="h-4 w-4 text-slate-400 mt-0.5 mr-2 shrink-0 group-hover:text-indigo-500 transition-colors" />
                    <span className="text-sm text-slate-600 font-medium">
                      {currentLead.telefone}
                    </span>
                  </div>
                  <div className="flex items-start group">
                    <Mail className="h-4 w-4 text-slate-400 mt-0.5 mr-2 shrink-0 group-hover:text-indigo-500 transition-colors" />
                    <span className="text-sm text-slate-600 break-all">{currentLead.email}</span>
                  </div>
                  <div className="flex items-start group">
                    <MapPin className="h-4 w-4 text-slate-400 mt-0.5 mr-2 shrink-0 group-hover:text-indigo-500 transition-colors" />
                    <span className="text-sm text-slate-600">{currentLead.endereco}</span>
                  </div>
                  {currentLead.created && (
                    <div className="flex items-start group">
                      <Calendar className="h-4 w-4 text-slate-400 mt-0.5 mr-2 shrink-0 group-hover:text-indigo-500 transition-colors" />
                      <span className="text-sm text-slate-500">
                        Cliente desde{' '}
                        {format(parseISO(currentLead.created), 'MMMM yyyy', { locale: ptBR })}
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <h3 className="font-semibold text-slate-800 border-b pb-2 mt-1.5 md:mt-0">
                  Veículo
                </h3>
                <div className="space-y-3">
                  <div className="flex items-start">
                    <Car className="h-4 w-4 text-slate-400 mt-0.5 mr-2 shrink-0" />
                    <span className="text-sm text-slate-700 font-medium">
                      {currentLead.modelo}{' '}
                      <span className="text-slate-500 font-normal">({currentLead.ano})</span>
                    </span>
                  </div>
                  <div className="flex items-start">
                    <span className="text-xs font-mono font-bold bg-slate-100 border border-slate-200 px-2 py-1 rounded text-slate-700 ml-6 tracking-wider">
                      {currentLead.placa}
                    </span>
                  </div>
                  <div className="flex items-start">
                    <Clock className="h-4 w-4 text-slate-400 mt-0.5 mr-2 shrink-0" />
                    <span className="text-sm text-slate-600">
                      {currentLead.km.toLocaleString('pt-BR')} km
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between border-b pb-2">
                <h3 className="font-semibold text-slate-800">Histórico de Serviços</h3>
                {!isAddingService && (
                  <Button size="sm" onClick={() => setIsAddingService(true)} className="h-8">
                    <Plus className="w-4 h-4 mr-1.5" /> Adicionar Serviço
                  </Button>
                )}
              </div>

              {isAddingService && (
                <div className="bg-indigo-50/50 p-4 rounded-lg border border-indigo-100 space-y-4 animate-fade-in-down">
                  <h4 className="font-medium text-sm text-indigo-900">Novo Serviço</h4>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="md:col-span-2 space-y-1.5">
                      <Label className="text-xs text-indigo-700">Descrição</Label>
                      <Input
                        value={newService.descricao}
                        onChange={(e) =>
                          setNewService({ ...newService, descricao: e.target.value })
                        }
                        className="bg-white border-indigo-200"
                        placeholder="Ex: Troca de óleo"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs text-indigo-700">Valor (R$)</Label>
                      <Input
                        type="number"
                        step="0.01"
                        value={newService.valor}
                        onChange={(e) => setNewService({ ...newService, valor: e.target.value })}
                        className="bg-white border-indigo-200"
                        placeholder="0.00"
                      />
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs text-indigo-700">Data</Label>
                      <Input
                        type="date"
                        value={newService.data_servico}
                        onChange={(e) =>
                          setNewService({ ...newService, data_servico: e.target.value })
                        }
                        className="bg-white border-indigo-200"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsAddingService(false)}
                      disabled={isSavingService}
                      className="text-indigo-600 hover:text-indigo-800 hover:bg-indigo-100"
                    >
                      Cancelar
                    </Button>
                    <Button
                      size="sm"
                      onClick={handleSaveService}
                      disabled={isSavingService}
                      className="bg-indigo-600 hover:bg-indigo-700"
                    >
                      {isSavingService ? 'Salvando...' : 'Salvar Serviço'}
                    </Button>
                  </div>
                </div>
              )}

              {loading ? (
                <div className="text-center py-6 text-slate-500 text-sm animate-pulse">
                  Carregando histórico...
                </div>
              ) : servicos.length === 0 ? (
                <div className="text-center py-8 bg-slate-50/50 rounded-lg border border-slate-100 border-dashed">
                  <Wrench className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                  <p className="text-slate-500 text-sm">
                    Nenhum serviço registrado para este veículo.
                  </p>
                </div>
              ) : (
                <div className="space-y-3 max-h-[240px] overflow-y-auto pr-2 custom-scrollbar">
                  {servicos.map((s) => (
                    <div
                      key={s.id}
                      className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-3.5 bg-white rounded-lg border border-slate-200 shadow-sm gap-3 hover:border-indigo-200 transition-colors group"
                    >
                      <div>
                        <p className="text-sm font-medium text-slate-800 flex items-center group-hover:text-indigo-700 transition-colors">
                          <Wrench className="h-3.5 w-3.5 mr-2 text-indigo-400 group-hover:text-indigo-600" />
                          {s.descricao}
                        </p>
                        <p className="text-xs text-slate-500 flex items-center mt-1.5 ml-6">
                          <Calendar className="h-3 w-3 mr-1 text-slate-400" />
                          {s.data_servico
                            ? format(parseISO(s.data_servico), "dd 'de' MMMM 'de' yyyy", {
                                locale: ptBR,
                              })
                            : '-'}
                        </p>
                      </div>
                      <div className="text-sm font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full flex items-center self-start sm:self-auto border border-emerald-100">
                        <DollarSign className="h-3.5 w-3.5 mr-0.5" />
                        {s.valor.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  )
}
