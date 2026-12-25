import type { APIRoute } from 'astro'
import { cabecalhosDoRobots, textoDoRobots } from '../lib/sitemap'
import { urlDoSite } from '../lib/seo'

export const prerender = false

export const GET: APIRoute = () => {
  return new Response(textoDoRobots(urlDoSite()), { headers: cabecalhosDoRobots })
}
