export function semTelefoneExplicito(texto: string): string {
  return texto
    .replace(/(?:\+?55\s*)?\(?61\)?\s*3263[-\s]?0434/g, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([.,;:])/g, '$1')
    .replace(/\s+(ou|e)\s*$/i, '')
    .trim()
}
