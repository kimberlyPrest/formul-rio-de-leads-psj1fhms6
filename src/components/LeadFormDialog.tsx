import { useEffect, useState } from 'react'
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
import { extractFieldErrors, getErrorMessage } from '@/lib/pocketbase/errors'
import { useToast } from '@/hooks/use-toast'

interface Props {
  open: boolean
  onOpenChange: (open: boolean) => void
  lead?: Lead | null
  onSave: (lead: Lead) => Promise<void>
}

export function LeadFormDialog({ open, onOpenChange, lead, onSave }: Props) {
  const { toast } = useToast()
  const [isSaving, setIsSaving] = useState(false)

  const form = useForm<Lead>({
    resolver: zodResolver(leadSchema),
    defaultValues: {
      nome: '',
      telefone: '',
      email: '',
      placa: '',
      modelo: '',
      ano: new Date().getFullYear(),
      km: 0,
      endereco: '',
      status: 'Novo Lead',
    },
  })

  useEffect(() => {
    if (open) {
      if (lead) {
        form.reset(lead)
      } else {
        form.reset({
          nome: '',
          telefone: '',
          email: '',
          placa: '',
          modelo: '',
          ano: new Date().getFullYear(),
          km: 0,
          endereco: '',
          status: 'Novo Lead',
        })
      }
    }
  }, [open, lead, form])

  const onSubmit = async (data: Lead) => {
    setIsSaving(true)
    try {
      await onSave(data)
      onOpenChange(false)
    } catch (err) {
      const fieldErrors = extractFieldErrors(err)
      if (Object.keys(fieldErrors).length > 0) {
        Object.entries(fieldErrors).forEach(([field, message]) => {
          form.setError(field as any, { type: 'server', message })
        })
      } else {
        toast({ title: 'Erro', description: getErrorMessage(err), variant: 'destructive' })
      }
    } finally {
      setIsSaving(false)
    }
  }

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
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5 mt-4">
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-indigo-600 uppercase tracking-wider">
                Informações Pessoais
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {renderInput('nome', 'Nome', 'Ex: João Silva')}
                {renderInput('telefone', 'Telefone', '(00) 00000-0000', formatPhone)}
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
                {renderInput('placa', 'Placa', 'ABC1D23', formatPlate)}
                <div className="col-span-2 md:col-span-1">
                  {renderInput('modelo', 'Modelo', 'Civic')}
                </div>
                {renderInput('ano', 'Ano', '2020', undefined, 'number')}
                {renderInput('km', 'Quilometragem (KM)', '45000', undefined, 'number')}
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <h3 className="text-sm font-semibold text-indigo-600 uppercase tracking-wider">
                Localização & Status
              </h3>
              <FormField
                control={form.control}
                name="endereco"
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
                disabled={isSaving}
              >
                Cancelar
              </Button>
              <Button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 shadow-sm text-white px-8"
                disabled={isSaving}
              >
                {isSaving ? 'Salvando...' : 'Salvar'}
              </Button>
            </div>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  )
}
