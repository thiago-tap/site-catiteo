/// <reference types="astro/client" />

interface Window {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
  __tagsGoogleCarregadas?: boolean
  __carregarTagsGoogle?: () => void
  __consentimentoCatiteo?: 'aceito' | 'recusado'
  __ga4Carregado?: boolean
  __gtmCarregado?: boolean
  __dominioGaProducao?: () => boolean
}

interface ImportMetaEnv {
  readonly SITE_VITRINE_URL?: string
  readonly SITE_TENANT?: string
  readonly SITE_PUBLIC_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
