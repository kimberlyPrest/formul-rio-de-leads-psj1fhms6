export const formatPhone = (val: string) => {
  const v = val.replace(/\D/g, '').slice(0, 11)
  let res = v
  if (v.length > 2) res = `(${v.slice(0, 2)}) ${v.slice(2)}`
  if (v.length > 7) res = `(${v.slice(0, 2)}) ${v.slice(2, 7)}-${v.slice(7)}`
  return res
}

export const formatPlate = (val: string) => {
  return val
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
    .slice(0, 7)
}

export const formatDate = (isoString?: string) => {
  if (!isoString) return '-'
  const date = new Date(isoString)
  return date.toLocaleDateString('pt-BR')
}
