migrate(
  (app) => {
    app
      .db()
      .newQuery("UPDATE leads SET status = 'Em Contato' WHERE status = 'Em Andamento'")
      .execute()
    app
      .db()
      .newQuery("UPDATE leads SET status = 'Agendamento' WHERE status = 'Convertido'")
      .execute()
    app
      .db()
      .newQuery("UPDATE leads SET status = 'Negócio Perdido' WHERE status = 'Perdido'")
      .execute()
  },
  (app) => {
    app
      .db()
      .newQuery("UPDATE leads SET status = 'Em Andamento' WHERE status = 'Em Contato'")
      .execute()
    app
      .db()
      .newQuery("UPDATE leads SET status = 'Convertido' WHERE status = 'Agendamento'")
      .execute()
    app
      .db()
      .newQuery("UPDATE leads SET status = 'Perdido' WHERE status = 'Negócio Perdido'")
      .execute()
  },
)
