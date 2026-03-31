import { useState, useEffect } from 'react'
import { Lead } from '@/types'
import { Button } from '@/components/ui/button'
import { Plus, Users, LayoutList, Kanban } from 'lucide-react'
import { LeadTable } from '@/components/LeadTable'
import { LeadCards } from '@/components/LeadCards'
import { LeadFormDialog } from '@/components/LeadFormDialog'
import { KanbanBoard } from '@/components/KanbanBoard'
import { LeadDetailModal } from '@/components/LeadDetailModal'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { useToast } from '@/hooks/use-toast'
import { getLeads, createLead, updateLead, deleteLead } from '@/services/leads'
import { getServicos, Servico } from '@/services/servicos'
import { useRealtime } from '@/hooks/use-realtime'
import { Dashboard } from '@/components/Dashboard'
import { getErrorMessage } from '@/lib/pocketbase/errors'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'

export default function Index() {
  const [leads, setLeads] = useState<Lead[]>([])
  const [servicos, setServicos] = useState<Servico[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [editingLead, setEditingLead] = useState<Lead | null>(null)
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null)
  const [leadToDelete, setLeadToDelete] = useState<Lead | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [viewMode, setViewMode] = useState<'kanban' | 'list'>('kanban')
  const { toast } = useToast()

  const loadData = async () => {
    try {
      const [leadsData, servicosData] = await Promise.all([getLeads(), getServicos()])
      setLeads(leadsData)
      setServicos(servicosData)
    } catch (err) {
      toast({ title: 'Erro', description: 'Falha ao carregar dados.', variant: 'destructive' })
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  useRealtime('leads', () => {
    loadData()
  })

  useRealtime('servicos', () => {
    loadData()
  })

  const openForm = (lead?: Lead) => {
    setEditingLead(lead || null)
    setIsModalOpen(true)
  }

  const openDetail = (lead: Lead) => {
    setSelectedLead(lead)
    setIsDetailModalOpen(true)
  }

  const handleSave = async (leadData: Lead) => {
    if (editingLead?.id) {
      await updateLead(editingLead.id, leadData)
      toast({ title: 'Lead atualizado', description: 'As informações foram salvas com sucesso.' })
    } else {
      await createLead(leadData)
      toast({ title: 'Lead criado', description: 'Novo lead adicionado com sucesso.' })
    }
  }

  const handleDelete = async () => {
    if (leadToDelete?.id) {
      try {
        await deleteLead(leadToDelete.id)
        toast({ title: 'Lead excluído', description: 'O lead foi removido permanentemente.' })
        setLeadToDelete(null)
      } catch (err) {
        toast({ title: 'Erro', description: getErrorMessage(err), variant: 'destructive' })
      }
    }
  }

  return (
    <div className="space-y-8 animate-fade-in-up">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-900">
            Gestão de Leads
          </h1>
          <p className="text-slate-500 mt-1 text-sm md:text-base">
            Acompanhe e gerencie as oportunidades de vendas.
          </p>
        </div>
        <Button
          onClick={() => openForm()}
          className="bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 w-full sm:w-auto"
        >
          <Plus className="mr-2 h-4 w-4" /> Novo Lead
        </Button>
      </div>

      {!isLoading && <Dashboard leads={leads} servicos={servicos} />}

      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600"></div>
        </div>
      ) : leads.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 px-4 text-center border-2 border-dashed border-slate-200 rounded-2xl bg-white/50">
          <div className="h-16 w-16 bg-indigo-50 rounded-full flex items-center justify-center mb-4 shadow-sm border border-indigo-100">
            <Users className="h-8 w-8 text-indigo-500" />
          </div>
          <h3 className="text-lg font-semibold text-slate-900 mb-2">Nenhum lead encontrado</h3>
          <p className="text-slate-500 max-w-sm mb-6 text-sm">
            Comece adicionando seu primeiro lead para acompanhar suas oportunidades de vendas
            automotivas.
          </p>
          <Button
            onClick={() => openForm()}
            className="bg-indigo-600 hover:bg-indigo-700 shadow-sm"
          >
            <Plus className="mr-2 h-4 w-4" /> Cadastrar Primeiro Lead
          </Button>
        </div>
      ) : (
        <Tabs
          value={viewMode}
          onValueChange={(v) => setViewMode(v as 'kanban' | 'list')}
          className="space-y-4"
        >
          <div className="flex justify-end">
            <TabsList className="bg-slate-100/80 p-1">
              <TabsTrigger
                value="kanban"
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm text-sm"
              >
                <Kanban className="h-4 w-4 mr-2" />
                Kanban
              </TabsTrigger>
              <TabsTrigger
                value="list"
                className="data-[state=active]:bg-white data-[state=active]:shadow-sm text-sm"
              >
                <LayoutList className="h-4 w-4 mr-2" />
                Lista
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="kanban" className="m-0 border-none p-0 outline-none">
            <KanbanBoard leads={leads} onLeadClick={openDetail} />
          </TabsContent>

          <TabsContent value="list" className="m-0 border-none p-0 outline-none space-y-4">
            <div className="hidden md:block">
              <LeadTable leads={leads} onEdit={openForm} onDelete={setLeadToDelete} />
            </div>
            <div className="block md:hidden">
              <LeadCards leads={leads} onEdit={openForm} onDelete={setLeadToDelete} />
            </div>
          </TabsContent>
        </Tabs>
      )}

      <LeadDetailModal
        lead={selectedLead}
        open={isDetailModalOpen}
        onOpenChange={setIsDetailModalOpen}
      />

      <LeadFormDialog
        open={isModalOpen}
        onOpenChange={setIsModalOpen}
        lead={editingLead}
        onSave={handleSave}
      />

      <AlertDialog open={!!leadToDelete} onOpenChange={(open) => !open && setLeadToDelete(null)}>
        <AlertDialogContent className="bg-white">
          <AlertDialogHeader>
            <AlertDialogTitle className="text-slate-900">
              Tem certeza que deseja excluir este lead?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-slate-500">
              Esta ação não pode ser desfeita. O lead <strong>{leadToDelete?.nome}</strong> será
              permanentemente removido do sistema.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="text-slate-600">Cancelar</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDelete}
              className="bg-red-600 hover:bg-red-700 text-white"
            >
              Excluir Lead
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}
