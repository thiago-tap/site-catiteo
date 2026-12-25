// @ts-check
import { defineConfig } from 'astro/config'
import cloudflare from '@astrojs/cloudflare'

/**
 * Site da Agência Catiteo (origem Git).
 * Build (Actions): PAYLOAD_URL + SITE_TENANT → grava URL da vitrine.
 * Runtime: Worker busca textos ao vivo; layout fica neste repositório.
 */
const painel = (process.env.PAYLOAD_URL || 'https://painel.estudiosites.com.br').replace(/\/+$/, '')
const tenant = (process.env.SITE_TENANT || 'catiteo').trim()
const urlDaVitrine =
  painel && tenant ? `${painel}/api/site-vitrine/${encodeURIComponent(tenant)}` : ''

const urlPublica = (process.env.SITE_PUBLIC_URL || 'https://catiteo.estudiosites.com.br').replace(
  /\/+$/,
  '',
)

export default defineConfig({
  site: urlPublica,
  output: 'server',
  trailingSlash: 'ignore',
  adapter: cloudflare({
    imageService: 'passthrough',
    platformProxy: { enabled: false },
  }),
  session: false,
  vite: {
    define: {
      'import.meta.env.SITE_VITRINE_URL': JSON.stringify(urlDaVitrine),
      'import.meta.env.SITE_TENANT': JSON.stringify(tenant),
      'import.meta.env.SITE_PUBLIC_URL': JSON.stringify(urlPublica),
    },
  },
})
