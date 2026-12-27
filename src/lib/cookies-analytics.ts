const EXPIRA = 'Thu, 01 Jan 1970 00:00:00 GMT'

export function ehCookieDeAnalise(nome: string): boolean {
  return nome === '_ga' || nome.startsWith('_ga_') || nome === '_gid' || nome === '_gat' || nome.startsWith('_gat_')
}

export function nomesDosCookiesDeAnalise(cookieHeader: string): string[] {
  const nomes = new Set<string>(['_ga', '_gid', '_gat'])
  for (const parte of cookieHeader.split(';')) {
    const nome = parte.split('=')[0]?.trim() || ''
    if (ehCookieDeAnalise(nome)) nomes.add(nome)
  }
  return [...nomes]
}

export function dominiosParaLimpar(hostname: string): Array<string | undefined> {
  const dominios: Array<string | undefined> = [undefined]
  if (hostname) dominios.push(hostname)
  if (hostname === 'catiteo.com' || hostname.endsWith('.catiteo.com')) dominios.push('.catiteo.com')
  else dominios.push('.catiteo.com')
  return [...new Set(dominios)]
}

export function instrucaoParaExpirarCookie(nome: string, dominio?: string): string {
  const base = `${nome}=; path=/; expires=${EXPIRA}; SameSite=Lax`
  return dominio ? `${base}; domain=${dominio}` : base
}

export function instrucoesParaLimparCookiesDeAnalise(cookieHeader: string, hostname: string): string[] {
  const instrucoes: string[] = []
  for (const nome of nomesDosCookiesDeAnalise(cookieHeader)) {
    for (const dominio of dominiosParaLimpar(hostname)) {
      instrucoes.push(instrucaoParaExpirarCookie(nome, dominio))
    }
  }
  return instrucoes
}

export function limparCookiesDeAnaliseNoNavegador(
  documento: { cookie: string } = document,
  hostname = typeof location === 'undefined' ? '' : location.hostname,
): string[] {
  const instrucoes = instrucoesParaLimparCookiesDeAnalise(documento.cookie, hostname)
  for (const instrucao of instrucoes) documento.cookie = instrucao
  return instrucoes
}
