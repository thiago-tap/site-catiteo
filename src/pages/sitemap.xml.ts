import type { APIRoute } from 'astro'
import { cabecalhosDoXml, xmlDoSitemap, type ItemDoSitemap } from '../lib/sitemap'
import { urlDoSite } from '../lib/seo'
import { GUIAS_ATUALIZADOS_EM, guias } from '../data/guias'

export const prerender = false

export const GET: APIRoute = () => {
  const itens: ItemDoSitemap[] = [
    { caminho: '/', lastmod: GUIAS_ATUALIZADOS_EM },
    { caminho: '/politica-de-privacidade/', lastmod: GUIAS_ATUALIZADOS_EM },
    { caminho: '/politica-de-cookies/', lastmod: GUIAS_ATUALIZADOS_EM },
    { caminho: '/guias/', lastmod: GUIAS_ATUALIZADOS_EM },
    ...guias.map((guia) => ({
      caminho: `/guias/${guia.slug}/`,
      lastmod: GUIAS_ATUALIZADOS_EM,
    })),
  ]
  return new Response(xmlDoSitemap(urlDoSite(), itens), { headers: cabecalhosDoXml })
}
