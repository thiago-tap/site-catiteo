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
}

const PREFIXOS = ['/author', '/tag', '/category']

function semBarra(caminho: string): string {
  if (caminho.length > 1 && caminho.endsWith('/')) return caminho.slice(0, -1)
  return caminho
}

/** 301 das URLs antigas. Hosts de revisão (estudiosites) permanecem no ar. */
export function destinoDoCaminho(url: URL): { para: string; status: 301 } | null {
  const caminho = semBarra(url.pathname) || '/'
  if ((caminho === '/' || caminho === '') && url.searchParams.has('p')) {
    return { para: '/', status: 301 }
  }

  const chave = semBarra(url.pathname)
  const fixo = FIXOS[chave]
  if (fixo) return { para: fixo, status: 301 }

  if (PREFIXOS.some((prefixo) => chave === prefixo || chave.startsWith(`${prefixo}/`))) {
    return { para: '/', status: 301 }
  }

  return null
}

export function urlDeDestino(para: string, origem: string): string {
  return new URL(para, origem).toString()
}
