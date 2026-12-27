import assert from 'node:assert/strict'
import test from 'node:test'
import { CABECALHOS_SEGURANCA, aplicarCabecalhosDeSeguranca } from '../src/lib/seguranca.ts'

test('aplica os cabeçalhos de segurança pedidos', () => {
  const headers = aplicarCabecalhosDeSeguranca(new Headers())
  assert.equal(headers.get('Strict-Transport-Security'), 'max-age=31536000; includeSubDomains')
  assert.equal(headers.get('X-Content-Type-Options'), 'nosniff')
  assert.equal(headers.get('Referrer-Policy'), 'strict-origin-when-cross-origin')
  assert.equal(headers.get('Permissions-Policy'), 'camera=(), microphone=(), geolocation=()')
  assert.equal(Object.keys(CABECALHOS_SEGURANCA).length, 4)
})
