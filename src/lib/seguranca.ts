export const CABECALHOS_SEGURANCA = {
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
} as const

export function aplicarCabecalhosDeSeguranca(headers: Headers): Headers {
  for (const [nome, valor] of Object.entries(CABECALHOS_SEGURANCA)) {
    if (!headers.has(nome)) headers.set(nome, valor)
  }
  return headers
}
