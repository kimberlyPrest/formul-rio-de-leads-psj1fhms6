import { z } from 'zod'

export const leadSchema = z.object({
  id: z.string().optional(),
  name: z.string().min(2, 'Obrigatório ter pelo menos 2 caracteres'),
  phone: z.string().min(14, 'Telefone inválido'),
  email: z.string().email('E-mail inválido'),
  plate: z.string().min(7, 'A placa deve ter 7 caracteres'),
  model: z.string().min(2, 'Modelo é obrigatório'),
  year: z.coerce
    .number()
    .min(1900, 'Ano inválido')
    .max(new Date().getFullYear() + 1, 'Ano inválido'),
  km: z.coerce.number().min(0, 'KM não pode ser negativo'),
  address: z.string().min(5, 'Endereço é obrigatório'),
  status: z.enum(['Novo Lead', 'Em Andamento', 'Convertido', 'Perdido']).default('Novo Lead'),
  createdAt: z.string().optional(),
})

export type Lead = z.infer<typeof leadSchema>

export const mockLeads: Lead[] = [
  {
    id: '1',
    name: 'Carlos Silva',
    phone: '(11) 98765-4321',
    email: 'carlos.silva@email.com',
    plate: 'ABC1D23',
    model: 'Honda Civic',
    year: 2020,
    km: 45000,
    address: 'Rua das Flores, 123 - São Paulo, SP',
    status: 'Novo Lead',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  },
  {
    id: '2',
    name: 'Ana Oliveira',
    phone: '(21) 99999-8888',
    email: 'ana.oliveira@email.com',
    plate: 'XYZ9A87',
    model: 'Toyota Corolla',
    year: 2022,
    km: 15000,
    address: 'Av. Atlântica, 456 - Rio de Janeiro, RJ',
    status: 'Em Andamento',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
  },
  {
    id: '3',
    name: 'Marcos Mendes',
    phone: '(31) 97777-6666',
    email: 'marcos.mendes@email.com',
    plate: 'DEF5G67',
    model: 'Jeep Compass',
    year: 2021,
    km: 30000,
    address: 'Rua das Palmeiras, 789 - Belo Horizonte, MG',
    status: 'Convertido',
    createdAt: new Date(Date.now() - 86400000 * 12).toISOString(),
  },
]
