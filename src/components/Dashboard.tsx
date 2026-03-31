import { useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Lead } from '@/types'
import { Servico } from '@/services/servicos'
import { startOfMonth, subMonths, format } from 'date-fns'
import { ptBR } from 'date-fns/locale'
import { DollarSign, Users, CheckCircle, TrendingUp } from 'lucide-react'
import { ChartContainer, ChartTooltip, ChartTooltipContent } from '@/components/ui/chart'
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, ResponsiveContainer } from 'recharts'

interface DashboardProps {
  leads: Lead[]
  servicos: Servico[]
}

export function Dashboard({ leads, servicos }: DashboardProps) {
  const now = new Date()
  const startOfCurrentMonth = startOfMonth(now)

  const monthlyRevenue = useMemo(() => {
    return servicos
      .filter((s) => new Date(s.data_servico) >= startOfCurrentMonth)
      .reduce((sum, s) => sum + s.valor, 0)
  }, [servicos, startOfCurrentMonth])

  const newMonthlyLeads = useMemo(() => {
    return leads.filter((l) => l.created && new Date(l.created) >= startOfCurrentMonth).length
  }, [leads, startOfCurrentMonth])

  const closedDeals = useMemo(() => {
    return leads.filter((l) => l.status === 'Negócio Fechado' || l.status === 'Convertido').length
  }, [leads])

  const conversionRate = leads.length > 0 ? (closedDeals / leads.length) * 100 : 0

  const chartData = useMemo(() => {
    const data = []
    for (let i = 5; i >= 0; i--) {
      const monthStart = startOfMonth(subMonths(now, i))

      const nextMonth =
        i === 0
          ? new Date(now.getFullYear(), now.getMonth() + 1, 1)
          : startOfMonth(subMonths(now, i - 1))

      const monthRevenue = servicos
        .filter((s) => {
          const d = new Date(s.data_servico)
          return d >= monthStart && d < nextMonth
        })
        .reduce((sum, s) => sum + s.valor, 0)

      data.push({
        month: format(monthStart, 'MMM', { locale: ptBR }).toUpperCase(),
        revenue: monthRevenue,
      })
    }
    return data
  }, [servicos, now])

  return (
    <div className="space-y-6 mb-8 animate-fade-in">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="shadow-sm border-slate-200/60">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Receita Mensal</CardTitle>
            <div className="p-2 bg-indigo-50 rounded-full">
              <DollarSign className="h-4 w-4 text-indigo-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">
              {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(
                monthlyRevenue,
              )}
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-slate-200/60">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Novos Leads (Mês)</CardTitle>
            <div className="p-2 bg-blue-50 rounded-full">
              <Users className="h-4 w-4 text-blue-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{newMonthlyLeads}</div>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-slate-200/60">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Negócios Fechados</CardTitle>
            <div className="p-2 bg-emerald-50 rounded-full">
              <CheckCircle className="h-4 w-4 text-emerald-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{closedDeals}</div>
          </CardContent>
        </Card>
        <Card className="shadow-sm border-slate-200/60">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-slate-600">Taxa de Conversão</CardTitle>
            <div className="p-2 bg-purple-50 rounded-full">
              <TrendingUp className="h-4 w-4 text-purple-600" />
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-slate-900">{conversionRate.toFixed(1)}%</div>
          </CardContent>
        </Card>
      </div>

      <Card className="shadow-sm border-slate-200/60">
        <CardHeader>
          <CardTitle className="text-lg font-semibold text-slate-800">
            Receita nos Últimos 6 Meses
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="h-[300px] w-full">
            <ChartContainer
              config={{ revenue: { label: 'Receita', color: 'hsl(var(--primary))' } }}
              className="h-full w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis
                    dataKey="month"
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    dy={10}
                  />
                  <YAxis
                    tickFormatter={(value) => `R$ ${value}`}
                    tickLine={false}
                    axisLine={false}
                    tick={{ fill: '#64748b', fontSize: 12 }}
                    width={80}
                  />
                  <ChartTooltip content={<ChartTooltipContent />} cursor={{ fill: '#f1f5f9' }} />
                  <Bar
                    dataKey="revenue"
                    fill="currentColor"
                    radius={[4, 4, 0, 0]}
                    className="fill-indigo-500"
                  />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
