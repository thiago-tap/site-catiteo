import { AsyncLocalStorage } from 'node:async_hooks'
import { fallback, WHATSAPP_EXIBICAO, WHATSAPP_PADRAO } from '../data/fallback'
import { digitosComPais, ehTelefoneFalso, exibicaoDeNumero } from './telefone'
import { semTelefoneExplicito } from './texto'

export type MidiaVitrine = {
  url?: string
  alt?: string
  fontesAoVivo?: { base?: { src: string }; computador?: { src: string } }
}

export type Vitrine = {
  geradoEm?: string
  tenant?: { slug?: string; nome?: string; url?: string }
  identidade?: {
    nome?: string
    nomeDoSite?: string
    especialidade?: string
    frase?: string
    lema?: string
    cidade?: string
    uf?: string
    descricao?: string
    tituloSeo?: string
  }
  analytics?: { gaId?: string; gtmId?: string }
  marca?: {
    monograma?: MidiaVitrine
    imagemSocial?: MidiaVitrine & { largura?: number; altura?: number }
  }
  inicio?: {
    especialidade?: string
    frase?: string
  }
  sobre?: {
    titulo?: string
    subtitulo?: string
    resumo?: string
    apresentacao?: string
    corpo?: string
  }
  diferenciais?: Array<{ id: string; titulo: string; texto: string; ordem: number }>
  comoFunciona?: Array<{
    id: string
    titulo: string
    texto: string
    detalhe?: string
    ordem: number
  }>
  servicos?: Array<{ id: string; titulo: string; texto: string; ordem: number }>
  portfolio?: Array<{
    id: string
    nome: string
    categoria: string
    url: string
    imagem: string
    alt: string
    descricao?: string
    ordem: number
  }>
  faq?: Array<{ id: string; pergunta: string; resposta: string; ordem: number }>
  pacotes?: Array<{
    id: string
    nome: string
    ordem: number
    descricao?: string
    resumo?: string
    chamada?: string
  }>
  contato?: {
    whatsapp?: { numero?: string; mensagem?: string; exibicao?: string }
    email?: string
    instagram?: { usuario?: string; url?: string }
    facebook?: { url?: string; rotulo?: string }
    redes?: Array<{ rotulo?: string; url?: string }>
    endereco?: { linha?: string; cidade?: string; uf?: string }
    horario?: string
    cnpj?: string
  }
}

const CACHE_VITRINE_SEGUNDOS = 90
const GA4 = /^G-[A-Z0-9]+$/
const GTM = /^GTM-[A-Z0-9]+$/
const VITRINE_PADRAO = 'https://painel.estudiosites.com.br/api/site-vitrine/catiteo'
const PORTFOLIO_BLOQUEADO = /bolo|petshop|spa\.catiteo|ztami/i

type CacheGlobal = {
  default?: {
    match: (req: Request) => Promise<Response | undefined>
    put: (req: Request, res: Response) => Promise<void>
  }
}

function cacheDoWorker(): CacheGlobal['default'] | undefined {
  return (globalThis as unknown as { caches?: CacheGlobal }).caches?.default
}

async function vitrineDoCache(url: string): Promise<Vitrine | null> {
  const cache = cacheDoWorker()
  if (!cache) return null
  try {
    const hit = await cache.match(new Request(url))
    if (!hit?.ok) return null
    return (await hit.json()) as Vitrine
  } catch {
    return null
  }
}

async function guardarVitrineNoCache(url: string, dados: Vitrine): Promise<void> {
  const cache = cacheDoWorker()
  if (!cache) return
  try {
    const atual = await vitrineDoCache(url)
    if (atual && instanteDaVitrine(atual) > instanteDaVitrine(dados)) return
    await cache.put(
      new Request(url),
      new Response(JSON.stringify(dados), {
        headers: {
          'content-type': 'application/json',
          'cache-control': `public, max-age=${CACHE_VITRINE_SEGUNDOS}`,
        },
      }),
    )
  } catch {
    /* Cache API indisponível em desenvolvimento */
  }
}

const SEMENTE_FOTOGRAFIA =
  /fot[oó]graf|casamento|o seu dia,\s*contado|verdade e leveza|cobertura do meu casamento/i

function ehSementeDeFotografia(texto: string): boolean {
  return SEMENTE_FOTOGRAFIA.test(texto)
}

function textoDoPainel(valor: unknown): string | undefined {
  if (typeof valor !== 'string') return undefined
  const texto = valor.trim()
  if (!texto || ehSementeDeFotografia(texto)) return undefined
  return texto
}

function urlInstagram(usuario: unknown): string | undefined {
  const texto = textoDoPainel(usuario)?.replace(/^@/, '')
  if (!texto || !/^[A-Za-z0-9._]+$/.test(texto)) return undefined
  return `https://www.instagram.com/${texto}/`
}

function urlHttps(valor: unknown): string | undefined {
  const texto = textoDoPainel(valor)
  if (!texto) return undefined
  try {
    const url = new URL(texto)
    return url.protocol === 'https:' ? url.toString() : undefined
  } catch {
    return undefined
  }
}

function instanteDaVitrine(dados: Vitrine): number {
  const bruto = typeof dados.geradoEm === 'string' ? Date.parse(dados.geradoEm) : Number.NaN
  return Number.isFinite(bruto) ? bruto : 0
}

function mesclarComSeguranca(dados: Vitrine | null | undefined): Vitrine {
  try {
    if (!dados || typeof dados !== 'object') return mesclarComFallback(fallback)
    return mesclarComFallback(dados)
  } catch {
    return mesclarComFallback(fallback)
  }
}

function analyticsMesclado(dados: Vitrine): { gaId: string; gtmId: string } {
  const gaPainel = dados.analytics?.gaId?.trim() || ''
  const gtmPainel = dados.analytics?.gtmId?.trim() || ''
  return {
    gaId: GA4.test(gaPainel) ? gaPainel : fallback.analytics?.gaId || '',
    gtmId: GTM.test(gtmPainel) ? gtmPainel : '',
  }
}

function numeroWhatsapp(dados: Vitrine): string {
  const bruto = dados.contato?.whatsapp?.numero
  if (!bruto || ehTelefoneFalso(bruto)) return WHATSAPP_PADRAO
  return digitosComPais(bruto) || WHATSAPP_PADRAO
}

function servicosDoPainel(dados: Vitrine): Vitrine['servicos'] {
  const servicos = dados.servicos?.filter(
    (item) => item.titulo?.trim() && !ehSementeDeFotografia(`${item.titulo} ${item.texto || ''}`),
  )
  if (servicos?.length) return servicos
  const pacotes =
    dados.pacotes?.filter(
      (item) =>
        item.nome?.trim() &&
        !ehSementeDeFotografia(`${item.nome} ${item.descricao || ''} ${item.resumo || ''} ${item.chamada || ''}`),
    ) ?? []
  if (pacotes.length >= 4) {
    return pacotes.slice(0, 4).map((item, indice) => ({
      id: item.id,
      titulo: item.nome,
      texto: item.descricao?.trim() || item.resumo?.trim() || item.chamada?.trim() || item.nome,
      ordem: item.ordem || indice + 1,
    }))
  }
  return fallback.servicos
}

function listaSemFotografia(lista: Array<{ titulo?: string; texto?: string; pergunta?: string; resposta?: string }> | undefined): boolean {
  if (!lista?.length) return false
  return lista.every((item) => !ehSementeDeFotografia(`${item.titulo || ''} ${item.texto || ''} ${item.pergunta || ''} ${item.resposta || ''}`))
}

function faqLimpo(dados: Vitrine): Vitrine['faq'] {
  const lista = listaSemFotografia(dados.faq) ? dados.faq : fallback.faq
  const numeros = [dados.contato?.whatsapp?.numero || '', dados.contato?.whatsapp?.exibicao || '']
  return lista?.map((item) => {
    const respostaLimpa = semTelefoneExplicito(
      String(item.resposta || '').replace(/\(61\)\s*99999-9999/g, 'o botão de WhatsApp do site'),
      numeros,
    )
    const contato = /como falo com a ag[eê]ncia catiteo/i.test(item.pergunta)
    const respostaFallback = fallback.faq?.find((faq) => faq.id === 'contato')?.resposta
    return {
      ...item,
      pergunta: semTelefoneExplicito(String(item.pergunta || ''), numeros),
      resposta: respostaLimpa || (contato ? respostaFallback || '' : ''),
    }
  })
}

function portfolioSeguro(): Vitrine['portfolio'] {
  return (fallback.portfolio || []).filter(
    (item) => !PORTFOLIO_BLOQUEADO.test(`${item.nome} ${item.url} ${item.id}`),
  )
}

export function mesclarComFallback(dados: Vitrine): Vitrine {
  const numero = numeroWhatsapp(dados)
  return {
    ...fallback,
    ...dados,
    identidade: {
      ...fallback.identidade,
      ...dados.identidade,
      nome: textoDoPainel(dados.identidade?.nome) || fallback.identidade?.nome,
      especialidade:
        textoDoPainel(dados.identidade?.especialidade) || fallback.identidade?.especialidade,
      frase: textoDoPainel(dados.identidade?.frase) || fallback.identidade?.frase,
      descricao:
        semTelefoneExplicito(textoDoPainel(dados.identidade?.descricao) || '', [
          dados.contato?.whatsapp?.numero || '',
          dados.contato?.whatsapp?.exibicao || '',
        ]) || fallback.identidade?.descricao,
      tituloSeo: textoDoPainel(dados.identidade?.tituloSeo) || fallback.identidade?.tituloSeo,
      cidade: textoDoPainel(dados.identidade?.cidade) || fallback.identidade?.cidade,
      uf: textoDoPainel(dados.identidade?.uf) || fallback.identidade?.uf,
    },
    inicio: {
      ...fallback.inicio,
      ...dados.inicio,
      especialidade: textoDoPainel(dados.inicio?.especialidade) || fallback.inicio?.especialidade,
      frase: textoDoPainel(dados.inicio?.frase) || fallback.inicio?.frase,
    },
    sobre: {
      ...fallback.sobre,
      ...dados.sobre,
      titulo: textoDoPainel(dados.sobre?.titulo) || fallback.sobre?.titulo,
      resumo: textoDoPainel(dados.sobre?.resumo) || fallback.sobre?.resumo,
      corpo: textoDoPainel(dados.sobre?.corpo) || fallback.sobre?.corpo,
    },
    diferenciais: listaSemFotografia(dados.diferenciais) ? dados.diferenciais : fallback.diferenciais,
    comoFunciona: listaSemFotografia(dados.comoFunciona) ? dados.comoFunciona : fallback.comoFunciona,
    servicos: servicosDoPainel(dados),
    portfolio: portfolioSeguro(),
    faq: faqLimpo(dados),
    contato: {
      ...fallback.contato,
      ...dados.contato,
      whatsapp: {
        ...fallback.contato?.whatsapp,
        ...dados.contato?.whatsapp,
        numero,
        exibicao:
          textoDoPainel(dados.contato?.whatsapp?.exibicao) &&
          !ehTelefoneFalso(dados.contato?.whatsapp?.exibicao)
            ? dados.contato?.whatsapp?.exibicao
            : exibicaoDeNumero(numero) || WHATSAPP_EXIBICAO,
        mensagem:
          textoDoPainel(dados.contato?.whatsapp?.mensagem) || fallback.contato?.whatsapp?.mensagem,
      },
      email: textoDoPainel(dados.contato?.email) || fallback.contato?.email,
      instagram: {
        url:
          urlHttps(dados.contato?.instagram?.url) ||
          urlInstagram(dados.contato?.instagram?.usuario) ||
          fallback.contato?.instagram?.url,
        usuario: textoDoPainel(dados.contato?.instagram?.usuario) || fallback.contato?.instagram?.usuario,
      },
      cnpj: undefined,
    },
    analytics: analyticsMesclado(dados),
  }
}

const vitrineDaRequisicao = new AsyncLocalStorage<Vitrine>()

export function comVitrine<T>(dados: Vitrine, fn: () => T): T {
  return vitrineDaRequisicao.run(dados, fn)
}

function urlDaVitrine(): string {
  const definida =
    typeof import.meta.env.SITE_VITRINE_URL === 'string' ? import.meta.env.SITE_VITRINE_URL.trim() : ''
  return definida || VITRINE_PADRAO
}

export async function buscarVitrine(): Promise<Vitrine> {
  const daRequisicao = vitrineDaRequisicao.getStore()
  if (daRequisicao) return daRequisicao

  const url = urlDaVitrine()
  if (!url) return fallback

  const emCache = await vitrineDoCache(url)
  if (emCache) return mesclarComSeguranca(emCache)

  try {
    const resposta = await fetch(url, {
      headers: { accept: 'application/json' },
      signal: AbortSignal.timeout(2_500),
      cf: { cacheTtl: CACHE_VITRINE_SEGUNDOS, cacheEverything: true },
    } as RequestInit)
    if (!resposta.ok) return mesclarComSeguranca(fallback)
    const dados = (await resposta.json()) as Vitrine
    await guardarVitrineNoCache(url, dados)
    return mesclarComSeguranca(dados)
  } catch {
    return mesclarComSeguranca(fallback)
  }
}

export function linkWhatsapp(vitrine: Vitrine, mensagemExtra?: string): string {
  const numero = digitosComPais(vitrine.contato?.whatsapp?.numero) || WHATSAPP_PADRAO
  const mensagem = encodeURIComponent(
    mensagemExtra?.trim() ||
      vitrine.contato?.whatsapp?.mensagem?.trim() ||
      fallback.contato?.whatsapp?.mensagem ||
      'Olá! Vi o site da Agência Catiteo e gostaria de conversar sobre um projeto.',
  )
  return `https://wa.me/${numero}?text=${mensagem}`
}

export function marcaDoSite(dados: Vitrine): string {
  return (
    dados.identidade?.nome?.trim() ||
    dados.identidade?.nomeDoSite?.trim() ||
    dados.tenant?.nome?.trim() ||
    'Agência Catiteo'
  )
}

export function urlMidiaVitrine(foto?: MidiaVitrine): string | undefined {
  const aoVivo = foto?.fontesAoVivo?.computador?.src || foto?.fontesAoVivo?.base?.src
  if (aoVivo?.startsWith('https://')) return aoVivo
  const url = foto?.url?.trim()
  if (url && url !== '.' && url.startsWith('https://')) return url
  return undefined
}
