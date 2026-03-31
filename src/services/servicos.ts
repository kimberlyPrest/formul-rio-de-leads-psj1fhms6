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
