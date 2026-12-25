function regexDoNumero(numero: string): RegExp | null {
  let digitos = numero.replace(/\D/g, '')
  if (digitos.startsWith('55') && digitos.length >= 12) digitos = digitos.slice(2)
  if (digitos.length < 10 || digitos.length > 11) return null
  const ddd = digitos.slice(0, 2)
  const meio = digitos.length === 11 ? digitos.slice(2, 7) : digitos.slice(2, 6)
  const fim = digitos.length === 11 ? digitos.slice(7) : digitos.slice(6)
  return new RegExp(`(?:\\+?55[\\s.\\-]*)?\\(?${ddd}\\)?[\\s.\\-]*${meio}[\\s.\\-]*${fim}`, 'g')
}

export function semTelefoneExplicito(texto: string, numeros: string[] = []): string {
  let limpo = texto
  for (const numero of ['6132630434', ...numeros]) {
    const padrao = regexDoNumero(numero)
    if (padrao) limpo = limpo.replace(padrao, '')
  }
  return limpo
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([.,;:])/g, '$1')
    .replace(/\s+(ou|e)\s*$/i, '')
    .trim()
}
