import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { leadSchema, Lead } from '@/types'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Textarea } from '@/components/ui/textarea'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { formatPhone, formatPlate } from '@/lib/formatters'

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  lead?: Lead | null
  onSave: (lead: Lead) => void
}

export function LeadFormDialog({ open, onOpenChange, lead, onSave }: Props) {
  const form = useForm<Lead>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      name: '',
      phone: '',
      email: '',
      plate: '',
      model: '',
      year: new Date().getFullYear(),
      km: 0,
      address: '',
      status: 'Novo Lead',
    },
  })

  useEffect(() => {
    if (open) {
      if (lead) form.reset(lead)
      else
        form.reset({
          name: '',
          phone: '',
          email: '',
          plate: '',
          model: '',
          year: new Date().getFullYear(),
          km: 0,
          address: '',
          status: 'Novo Lead',
        })
    }
  }, [open, lead, form])

  const renderInput = (
    name: any,
    label: string,
    placeholder: string,
    formatFn?: any,
    type = 'text',
  ) => (
    <FormField
      control={form.control}
      name={name}
      render={({ field }) => (
        <FormItem>
          <FormLabel className="text-slate-700">{label}</FormLabel>
          <FormControl>
            <Input
              type={type}
              placeholder={placeholder}
              className="border-slate-300 focus-visible:ring-indigo-600"
              {...field}
              onChange={(e) => {
                const val = formatFn ? formatFn(e.target.value) : e.target.value
                field.onChange(val)
              }}
            />
          </FormControl>
          <FormMessage />
        </FormItem>
      )}
    />
  )

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-white sm:rounded-xl">
        <DialogHeader>
          <DialogTitle className="text-xl font-bold text-slate-900">
            {lead ? 'Editar Lead' : 'Novo Lead'}
          </DialogTitle>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSave)} className="space-y-5 mt-4">
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-indigo-600 uppercase tracking-wider">
                Informações Pessoais
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {renderInput('name', 'Nome', 'Ex: João Silva')}
                {renderInput('phone', 'Telefone', '(00) 00000-0000', formatPhone)}
                <div className="md:col-span-2">
                  {renderInput('email', 'E-mail', 'joao@exemplo.com', undefined, 'email')}
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <h3 className="text-sm font-semibold text-indigo-600 uppercase tracking-wider">
                Veículo
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {renderInput('plate', 'Placa', 'ABC1D23', formatPlate)}
                <div className="col-span-2 md:col-span-1">
                  {renderInput('model', 'Modelo', 'Civic')}
                </div>
                {renderInput('year', 'Ano', '2020', undefined, 'number')}
                {renderInput('km', 'Quilometragem (KM)', '45000', undefined, 'number')}
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <h3 className="text-sm font-semibold text-indigo-600 uppercase tracking-wider">
                Localização & Status
              </h3>
              <FormField
                control={form.control}
                name="address"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-slate-700">Endereço</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Rua das Flores, 123 - São Paulo, SP"
                        className="resize-none border-slate-300 focus-visible:ring-indigo-600 h-20"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              {lead && (
                <FormField
                  control={form.control}
                  name="status"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700">Status do Lead</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger className="border-slate-300 focus:ring-indigo-600">
                            <SelectValue placeholder="Selecione o status" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Novo Lead">Novo Lead</SelectItem>
                          <SelectItem value="Em Andamento">Em Andamento</SelectItem>
                          <SelectItem value="Convertido">Convertido</SelectItem>
                          <SelectItem value="Perdido">Perdido</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              )}
            </div>

            <div className="flex justify-end gap-3 pt-6 border-t border-slate-100">
              <Button
                type="button"
                variant="outline"
                onClick={() => onOpenChange(false)}
                className="text-slate-600"
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 shadow-sm text-white px-8"
              >
                Salvar
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
