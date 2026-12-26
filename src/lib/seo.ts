import { AsyncLocalStorage } from 'node:async_hooks'
import type { Vitrine } from './vitrine'
import { marcaDoSite, urlMidiaVitrine } from './vitrine'
import { EMAIL_PADRAO, INSTAGRAM_URL } from '../data/fallback'
import { semTelefoneExplicito } from './texto'

/** Fallback público enquanto o DNS de catiteo.com ainda não virou. */
export const SITE_PUBLICO_PADRAO = 'https://catiteo.estudiosites.com.br'
export const SITE_CANONICO = 'https://catiteo.com'

const origemDaRequisicao = new AsyncLocalStorage<string>()

function origemDe(valor: string | undefined): string | undefined {
  const texto = valor?.trim()
  if (!texto) return undefined
  try {
    const url = new URL(texto)
    if (url.protocol !== 'https:' && url.protocol !== 'http:') return undefined
    return url.origin
  } catch {
    return undefined
  }
}

function urlPublicaConfigurada(): string | undefined {
  const env = typeof import.meta.env.SITE_PUBLIC_URL === 'string' ? import.meta.env.SITE_PUBLIC_URL.trim() : ''
  return origemDe(env)
}

export function urlCanonica(dados?: { tenant?: { url?: string } }, origemDoPedido?: string): string {
  return (
    origemDe(dados?.tenant?.url) ||
    urlPublicaConfigurada() ||
    origemDe(origemDoPedido) ||
    SITE_PUBLICO_PADRAO
  )
}

export function comOrigem<T>(origem: string, fn: () => T): T {
  return origemDaRequisicao.run(origem, fn)
}

export function urlDoSite(): string {
  return origemDaRequisicao.getStore() || urlPublicaConfigurada() || SITE_PUBLICO_PADRAO
}

export function absoluto(caminho: string, base = urlDoSite()): string {
  if (/^https?:\/\//i.test(caminho)) return caminho
  const path = caminho.startsWith('/') ? caminho : `/${caminho}`
  return `${base}${path}`
}

export function truncarMeta(texto: string, max = 155, numeros: string[] = []): string {
  const limpo = semTelefoneExplicito(texto, numeros).replace(/\s+/g, ' ').trim()
  if (limpo.length <= max) return limpo
  return `${limpo.slice(0, max - 1).trimEnd()}…`
}

export const DESCRICAO_SEO_PADRAO =
  'Agência Catiteo: criação de sites personalizados, design gráfico, identidade visual e marketing digital em Brasília–DF.'

export const TITULO_SEO_PADRAO = 'Agência Catiteo | Sites e Marketing Digital em Brasília–DF'

export function tituloSeoDaVitrine(dados: Vitrine): string {
  const direto = dados.identidade?.tituloSeo?.trim()
  if (direto) return truncarMeta(direto, 70)
  return TITULO_SEO_PADRAO
}

export function imagemSocial(dados: Vitrine): string {
  return urlMidiaVitrine(dados.marca?.imagemSocial) || absoluto('/og.webp')
}

export function dadosNegocioJsonLd(dados: Vitrine, paginaUrl: string) {
  const nome = marcaDoSite(dados)
  const descricao = semTelefoneExplicito(dados.identidade?.descricao?.trim() || DESCRICAO_SEO_PADRAO, [
    dados.contato?.whatsapp?.numero || '',
  ])
  const email = dados.contato?.email?.trim() || EMAIL_PADRAO
  const instagram = dados.contato?.instagram?.url?.trim() || INSTAGRAM_URL

  const negocio = {
    '@type': ['Organization', 'LocalBusiness', 'ProfessionalService'],
    '@id': `${urlDoSite()}/#negocio`,
    name: nome,
    legalName: 'Agência Catiteo',
    alternateName: 'Catiteo',
    description: descricao,
    url: urlDoSite(),
    logo: absoluto('/logo-escuro.png'),
    image: imagemSocial(dados),
    email,
    priceRange: '$$',
    sameAs: [instagram],
    address: {
      '@type': 'PostalAddress',
      addressLocality: dados.identidade?.cidade || 'Brasília',
      addressRegion: dados.identidade?.uf || 'DF',
      addressCountry: 'BR',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -15.793889,
      longitude: -47.882778,
    },
    areaServed: [
      { '@type': 'City', name: 'Brasília' },
      { '@type': 'AdministrativeArea', name: 'Distrito Federal' },
      { '@type': 'Country', name: 'Brasil' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
        opens: '08:00',
        closes: '19:00',
      },
    ],
    knowsAbout: [
      'Criação de sites',
      'Marketing digital',
      'SEO',
      'Tráfego pago',
      'Identidade visual',
      'Design gráfico',
    ],
    mainEntityOfPage: paginaUrl,
  }

  return negocio
}

export function dadosSiteJsonLd() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_CANONICO}/#website`,
    name: 'Agência Catiteo',
    url: `${SITE_CANONICO}/`,
    inLanguage: 'pt-BR',
    publisher: { '@id': `${urlDoSite()}/#negocio` },
  }
}

export function breadcrumbJsonLd(itens: Array<{ nome: string; caminho: string }>) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: itens.map((item, indice) => ({
      '@type': 'ListItem',
      position: indice + 1,
      name: item.nome,
      item: `${SITE_CANONICO}${item.caminho}`,
    })),
  }
}

export function faqJsonLd(perguntas: Array<{ pergunta: string; resposta: string }>) {
  if (!perguntas.length) return null
  return {
    '@type': 'FAQPage',
    mainEntity: perguntas.map((item) => ({
      '@type': 'Question',
      name: item.pergunta,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.resposta,
      },
    })),
  }
}
