/** Slug antigo do WordPress → destino no site novo. A barra final não importa. */
const FIXOS: Record<string, string> = {
  '/servicos': '/solucoes/',
  '/desenvolvimento-de-sites': '/',
  '/blog': '/',
  '/amigo-oculto-thiago': '/',
  '/404-2': '/',
  '/feed': '/',
  '/comments/feed': '/',
  '/page/2': '/',
  '/home': '/',
  '/index.html': '/',
  '/index.php': '/',
  '/contato': '/#contato',
  '/sitemap_index.xml': '/sitemap.xml',
  '/page-sitemap.xml': '/sitemap.xml',
  '/wp-sitemap.xml': '/sitemap.xml',
  '/sobre': '/',
  '/about': '/',
  '/portfolio': '/',
  '/contact-information': '/',
  '/contaot': '/',
  '/podcast': '/',
  '/podcasts': '/',
  '/lista-de-compras': '/',
  '/lista-presente-thiago-natal-2022': '/',
  '/bb': '/',
  '/bb-comercial': '/',
  '/compra': '/',
  '/sample-page': '/',
  '/typography': '/',
  '/gallery': '/',
  '/amp': '/',
}

const PREFIXOS = [
  '/author',
  '/tag',
  '/category',
  '/portfolio',
  '/portfolio-category',
  '/podcast',
  '/podcast-category',
  '/podcast-series',
  '/speaker',
  '/categoria',
]

const DATA_DIA_MES_ANO = /^\/\d{2}\/\d{2}\/\d{4}(?:\/.*)?$/
const DATA_ANO_MES = /^\/\d{4}\/\d{2}(?:\/\d{2})?(?:\/.*)?$/
const SITEMAP_ANTIGO = /^\/[^/]+-sitemap\.xml$/
const EXTENSAO_DE_ARQUIVO = /\.[a-zA-Z0-9]+$/
const ARQUIVOS_ATUAIS = new Set(['/sitemap.xml', '/robots.txt'])

function semBarra(caminho: string): string {
  if (caminho.length > 1 && caminho.endsWith('/')) return caminho.slice(0, -1)
  return caminho
}

function destinoDeGuiaAntigo(caminho: string): string | null {
  if (caminho === '/guias') return '/solucoes/'
  if (!caminho.startsWith('/guias/')) return null
  const slug = caminho.slice('/guias/'.length).split('/')[0]
  if (!slug) return '/solucoes/'
  return `/solucoes/${slug}/`
}

function metodoRedirecionavel(metodo: string): boolean {
  const normalizado = metodo.toUpperCase()
  return normalizado === 'GET' || normalizado === 'HEAD'
}

function pareceArquivoOuEndpoint(caminho: string): boolean {
  if (caminho === '/_astro' || caminho.startsWith('/_astro/')) return true
  const segmento = caminho.split('/').filter(Boolean).pop() || ''
  return EXTENSAO_DE_ARQUIVO.test(segmento)
}

function ehArquivoDoSiteAtual(caminho: string): boolean {
  const chave = semBarra(caminho)
  if (ARQUIVOS_ATUAIS.has(caminho) || ARQUIVOS_ATUAIS.has(chave)) return true
  if (caminho === '/_astro' || caminho.startsWith('/_astro/') || chave === '/_astro') return true
  if (!pareceArquivoOuEndpoint(caminho) && !pareceArquivoOuEndpoint(chave)) return false
  if (caminho in FIXOS || chave in FIXOS) return false
  if (SITEMAP_ANTIGO.test(caminho) || SITEMAP_ANTIGO.test(chave)) return false
  return true
}

function destinoDeBarraFinal(caminho: string): string | null {
  if (!caminho || caminho === '/') return null
  if (caminho.endsWith('/')) return null
  if (pareceArquivoOuEndpoint(caminho)) return null
  return `${caminho}/`
}

function destinoLegado(url: URL): string | null {
  const caminho = semBarra(url.pathname) || '/'

  const guiaAntigo = destinoDeGuiaAntigo(caminho)
  if (guiaAntigo) return guiaAntigo

  if ((caminho === '/' || caminho === '') && url.searchParams.has('p')) {
    return '/'
  }

  const chave = semBarra(url.pathname)
  const fixo = FIXOS[chave]
  if (fixo) return fixo

  if (SITEMAP_ANTIGO.test(chave) || SITEMAP_ANTIGO.test(url.pathname)) {
    return '/sitemap.xml'
  }

  if (PREFIXOS.some((prefixo) => chave === prefixo || chave.startsWith(`${prefixo}/`))) {
    return '/'
  }

  if (DATA_DIA_MES_ANO.test(chave) || DATA_ANO_MES.test(chave)) {
    return '/'
  }

  if (caminho === '/amp' || caminho.endsWith('/amp')) {
    return '/'
  }

  return null
}

/** 301 das URLs antigas e da barra final. Hosts de revisão (estudiosites) permanecem no ar. */
export function destinoDoCaminho(
  url: URL,
  metodo = 'GET',
): { para: string; status: 301 } | null {
  if (!metodoRedirecionavel(metodo)) return null
  if (ehArquivoDoSiteAtual(url.pathname)) return null

  const legado = destinoLegado(url)
  if (legado) return { para: legado, status: 301 }

  const comBarra = destinoDeBarraFinal(url.pathname)
  if (comBarra) return { para: comBarra, status: 301 }

  return null
}

function mesmoEndereco(a: URL, b: URL): boolean {
  return a.origin === b.origin && a.pathname === b.pathname && a.search === b.search && a.hash === b.hash
}

export function urlDeDestino(para: string, origem: URL | string): string {
  const base = typeof origem === 'string' ? origem : origem.origin
  const destino = new URL(para, base)
  if (typeof origem !== 'string') {
    destino.search = origem.search
    const origemEhHome = origem.pathname === '/' || origem.pathname === ''
    const destinoEhHome = destino.pathname === '/' || destino.pathname === ''
    if (origemEhHome && destinoEhHome && origem.searchParams.has('p')) {
      destino.searchParams.delete('p')
    }
    if (mesmoEndereco(destino, origem)) destino.search = ''
  }
  return destino.toString()
}
