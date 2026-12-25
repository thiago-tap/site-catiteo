import { defineMiddleware } from 'astro:middleware'
import { destinoDoCaminho, urlDeDestino } from './lib/redirecionamentos'
import { comOrigem, urlCanonica } from './lib/seo'
import { buscarVitrine, comVitrine } from './lib/vitrine'

/**
 * Redirects 301 das URLs antigas, vitrine em runtime e origem canônica
 * para canonical, sitemap e robots. O host de revisão permanece no ar.
 */
export const onRequest = defineMiddleware(async (context, next) => {
  const legado = destinoDoCaminho(context.url)
  if (legado) {
    return new Response(null, {
      status: legado.status,
      headers: { Location: urlDeDestino(legado.para, context.url.origin) },
    })
  }

  const dados = await buscarVitrine()
  const origem = urlCanonica(dados, new URL(context.request.url).origin)
  return comOrigem(origem, () =>
    comVitrine(dados, async () => {
      const resposta = await next()
      const tipo = resposta.headers.get('content-type') || ''
      if (!tipo.includes('text/html')) return resposta

      const headers = new Headers(resposta.headers)
      if (!headers.has('Cache-Control')) {
        headers.set('Cache-Control', 'public, s-maxage=60, stale-while-revalidate=300')
      }
      return new Response(resposta.body, {
        status: resposta.status,
        statusText: resposta.statusText,
        headers,
      })
    }),
  )
})
