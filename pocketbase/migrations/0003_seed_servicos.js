migrate(
  (app) => {
    const leadsCol = app.findCollectionByNameOrId('leads')
    const servicosCol = app.findCollectionByNameOrId('servicos')

    const addMonths = (date, months) => {
      const d = new Date(date)
      d.setMonth(d.getMonth() + months)
      return d.toISOString()
    }

    const now = new Date()

    try {
      app.findFirstRecordByData('leads', 'email', 'seed1@example.com')
      return // already seeded
    } catch (_) {}

    const lead1 = new Record(leadsCol)
    lead1.set('nome', 'João Silva')
    lead1.set('telefone', '(11) 99999-1111')
    lead1.set('email', 'seed1@example.com')
    lead1.set('placa', 'ABC1234')
    lead1.set('modelo', 'Honda Civic')
    lead1.set('ano', 2020)
    lead1.set('km', 45000)
    lead1.set('endereco', 'Rua A, 123')
    lead1.set('status', 'Negócio Fechado')
    app.save(lead1)

    const lead2 = new Record(leadsCol)
    lead2.set('nome', 'Maria Oliveira')
    lead2.set('telefone', '(11) 98888-2222')
    lead2.set('email', 'seed2@example.com')
    lead2.set('placa', 'DEF5678')
    lead2.set('modelo', 'Toyota Corolla')
    lead2.set('ano', 2021)
    lead2.set('km', 30000)
    lead2.set('endereco', 'Av B, 456')
    lead2.set('status', 'Negócio Fechado')
    app.save(lead2)

    const lead3 = new Record(leadsCol)
    lead3.set('nome', 'Carlos Souza')
    lead3.set('telefone', '(11) 97777-3333')
    lead3.set('email', 'seed3@example.com')
    lead3.set('placa', 'GHI9012')
    lead3.set('modelo', 'VW Jetta')
    lead3.set('ano', 2019)
    lead3.set('km', 60000)
    lead3.set('endereco', 'Praça C, 789')
    lead3.set('status', 'Novo Lead')
    app.save(lead3)

    const servico1 = new Record(servicosCol)
    servico1.set('lead_id', lead1.id)
    servico1.set('descricao', 'Troca de óleo e filtro')
    servico1.set('valor', 350.5)
    servico1.set('data_servico', now.toISOString())
    app.save(servico1)

    const servico2 = new Record(servicosCol)
    servico2.set('lead_id', lead1.id)
    servico2.set('descricao', 'Alinhamento e Balanceamento')
    servico2.set('valor', 150.0)
    servico2.set('data_servico', addMonths(now, -1))
    app.save(servico2)

    const servico3 = new Record(servicosCol)
    servico3.set('lead_id', lead2.id)
    servico3.set('descricao', 'Revisão Geral 30k km')
    servico3.set('valor', 1200.0)
    servico3.set('data_servico', addMonths(now, -2))
    app.save(servico3)

    const servico4 = new Record(servicosCol)
    servico4.set('lead_id', lead2.id)
    servico4.set('descricao', 'Troca de Pneus')
    servico4.set('valor', 1800.0)
    servico4.set('data_servico', now.toISOString())
    app.save(servico4)

    const servico5 = new Record(servicosCol)
    servico5.set('lead_id', lead1.id)
    servico5.set('descricao', 'Higienização de Ar Condicionado')
    servico5.set('valor', 250.0)
    servico5.set('data_servico', addMonths(now, -3))
    app.save(servico5)
  },
  (app) => {
    try {
      const lead1 = app.findFirstRecordByData('leads', 'email', 'seed1@example.com')
      app.delete(lead1)
    } catch (_) {}
    try {
      const lead2 = app.findFirstRecordByData('leads', 'email', 'seed2@example.com')
      app.delete(lead2)
    } catch (_) {}
    try {
      const lead3 = app.findFirstRecordByData('leads', 'email', 'seed3@example.com')
      app.delete(lead3)
    } catch (_) {}
  },
)
