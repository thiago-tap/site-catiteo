import type { APIRoute } from 'astro'
import { cabecalhosDoXml, xmlDoSitemap, type ItemDoSitemap } from '../lib/sitemap'
import { urlDoSite } from '../lib/seo'
import { SOLUCOES_ATUALIZADAS_EM, solucoes } from '../data/solucoes'

export const prerender = false

export const GET: APIRoute = () => {
  const itens: ItemDoSitemap[] = [
    { caminho: '/', lastmod: SOLUCOES_ATUALIZADAS_EM },
    { caminho: '/politica-de-privacidade/', lastmod: SOLUCOES_ATUALIZADAS_EM },
    { caminho: '/politica-de-cookies/', lastmod: SOLUCOES_ATUALIZADAS_EM },
    { caminho: '/solucoes/', lastmod: SOLUCOES_ATUALIZADAS_EM },
    ...solucoes.map((solucao) => ({
      caminho: `/solucoes/${solucao.slug}/`,
      lastmod: SOLUCOES_ATUALIZADAS_EM,
    })),
  ]
  return new Response(xmlDoSitemap(urlDoSite(), itens), { headers: cabecalhosDoXml })
}
