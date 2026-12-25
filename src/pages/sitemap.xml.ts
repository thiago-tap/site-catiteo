import type { APIRoute } from 'astro'
import { cabecalhosDoXml, xmlDoSitemap, type ItemDoSitemap } from '../lib/sitemap'
import { urlDoSite } from '../lib/seo'

export const prerender = false

export const GET: APIRoute = () => {
  const itens: ItemDoSitemap[] = [
    { caminho: '/' },
    { caminho: '/politica-de-privacidade/' },
    { caminho: '/politica-de-cookies/' },
  ]
  return new Response(xmlDoSitemap(urlDoSite(), itens), { headers: cabecalhosDoXml })
}
