import { z } from 'zod'

export const leadSchema = z.object({
  id: z.string().optional(),
  nome: z.string().min(2, 'Obrigatório ter pelo menos 2 caracteres'),
  telefone: z.string().min(14, 'Telefone inválido'),
  email: z.string().email('E-mail inválido'),
  placa: z.string().min(7, 'A placa deve ter 7 caracteres'),
  modelo: z.string().min(2, 'Modelo é obrigatório'),
  ano: z.coerce
    .number()
    .min(1900, 'Ano inválido')
    .max(new Date().getFullYear() + 1, 'Ano inválido'),
  km: z.coerce.number().min(0, 'KM não pode ser negativo'),
  endereco: z.string().min(5, 'Endereço é obrigatório'),
  status: z
    .enum(['Novo Lead', 'Em Contato', 'Agendamento', 'Negócio Fechado', 'Negócio Perdido'])
    .default('Novo Lead'),
  created: z.string().optional(),
  updated: z.string().optional(),
})

export type Lead = z.infer<typeof leadSchema>
