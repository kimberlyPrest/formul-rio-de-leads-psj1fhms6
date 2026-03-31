import pb from '@/lib/pocketbase/client'
import { Lead } from '@/types'

export const getLeads = () => pb.collection('leads').getFullList<Lead>({ sort: '-created' })
export const createLead = (data: Partial<Lead>) => pb.collection('leads').create<Lead>(data)
export const updateLead = (id: string, data: Partial<Lead>) =>
  pb.collection('leads').update<Lead>(id, data)
export const deleteLead = (id: string) => pb.collection('leads').delete(id)
