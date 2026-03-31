import pb from '@/lib/pocketbase/client'

export interface Servico {
  id: string
  lead_id: string
  descricao: string
  valor: number
  data_servico: string
  created: string
  updated: string
}

export const getServicos = () =>
  pb.collection('servicos').getFullList<Servico>({ sort: '-data_servico' })

export const getServicosByLead = (leadId: string) =>
  pb.collection('servicos').getFullList<Servico>({
    filter: `lead_id = "${leadId}"`,
    sort: '-data_servico',
  })

export const createServico = (data: Partial<Servico>) =>
  pb.collection('servicos').create<Servico>(data)
