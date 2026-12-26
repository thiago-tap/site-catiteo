/** Slug antigo do WordPress → destino no site novo. A barra final não importa. */
const FIXOS: Record<string, string> = {
  '/servicos': '/',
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

function semBarra(caminho: string): string {
  if (caminho.length > 1 && caminho.endsWith('/')) return caminho.slice(0, -1)
  return caminho
}

function ehSolucao(caminho: string): boolean {
  return caminho === '/solucoes' || caminho.startsWith('/solucoes/')
}

function destinoDeGuiaAntigo(caminho: string): string | null {
  if (caminho === '/guias') return '/solucoes/'
  if (!caminho.startsWith('/guias/')) return null
  const slug = caminho.slice('/guias/'.length).split('/')[0]
  if (!slug) return '/solucoes/'
  return `/solucoes/${slug}/`
}

/** 301 das URLs antigas. Hosts de revisão (estudiosites) permanecem no ar. */
export function destinoDoCaminho(url: URL): { para: string; status: 301 } | null {
  const caminho = semBarra(url.pathname) || '/'
  if (ehSolucao(caminho)) return null

  const guiaAntigo = destinoDeGuiaAntigo(caminho)
  if (guiaAntigo) return { para: guiaAntigo, status: 301 }

  if ((caminho === '/' || caminho === '') && url.searchParams.has('p')) {
    return { para: '/', status: 301 }
  }

  const chave = semBarra(url.pathname)
  const fixo = FIXOS[chave]
  if (fixo) return { para: fixo, status: 301 }

  if (SITEMAP_ANTIGO.test(chave) || SITEMAP_ANTIGO.test(url.pathname)) {
    return { para: '/sitemap.xml', status: 301 }
  }

  if (PREFIXOS.some((prefixo) => chave === prefixo || chave.startsWith(`${prefixo}/`))) {
    return { para: '/', status: 301 }
  }

  if (DATA_DIA_MES_ANO.test(chave) || DATA_ANO_MES.test(chave)) {
    return { para: '/', status: 301 }
  }

  if (caminho === '/amp' || caminho.endsWith('/amp')) {
    return { para: '/', status: 301 }
  }

  return null
}

export function urlDeDestino(para: string, origem: string): string {
  return new URL(para, origem).toString()
}
