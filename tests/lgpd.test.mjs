import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import {
  instrucoesParaLimparCookiesDeAnalise,
  limparCookiesDeAnaliseNoNavegador,
  nomesDosCookiesDeAnalise,
} from '../src/lib/cookies-analytics.ts'

test('identifica cookies de análise _ga e _ga_*', () => {
  const nomes = nomesDosCookiesDeAnalise('_ga=GA1.1.1; _ga_ABC123=GS1.1; session=ok; _gid=1; _gat=1')
  assert.deepEqual(nomes.sort(), ['_ga', '_ga_ABC123', '_gat', '_gid'].sort())
})

test('ao recusar, expira cookies de análise nos domínios aplicáveis', () => {
  const gravados = []
  const documento = {
    cookie: '_ga=GA1.1.111; _ga_XYZ987=GS1.1.222; outro=1',
    set cookie(valor) {
      gravados.push(valor)
    },
    get cookie() {
      return '_ga=GA1.1.111; _ga_XYZ987=GS1.1.222; outro=1'
    },
  }

  const instrucoes = limparCookiesDeAnaliseNoNavegador(documento, 'catiteo.com')
  assert.ok(instrucoes.some((item) => item.startsWith('_ga=;') && !item.includes('domain=')))
  assert.ok(instrucoes.some((item) => item.startsWith('_ga=;') && item.includes('domain=catiteo.com')))
  assert.ok(instrucoes.some((item) => item.startsWith('_ga=;') && item.includes('domain=.catiteo.com')))
  assert.ok(instrucoes.some((item) => item.startsWith('_ga_XYZ987=;') && item.includes('domain=.catiteo.com')))
  assert.ok(instrucoes.every((item) => item.includes('path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; SameSite=Lax')))
  assert.equal(gravados.length, instrucoes.length)
  assert.equal(
    instrucoesParaLimparCookiesDeAnalise('_ga=1; _ga_TESTE=2', 'www.catiteo.com').filter((item) =>
      item.startsWith('_ga_TESTE=;'),
    ).length,
    3,
  )
})

test('políticas não citam suporte, Meta ou Facebook', () => {
  for (const arquivo of ['src/pages/politica-de-privacidade.astro', 'src/pages/politica-de-cookies.astro']) {
    const texto = readFileSync(arquivo, 'utf8')
    assert.equal(texto.includes('suporte@catiteo.com'), false, arquivo)
    assert.equal(/Meta Platforms|Meta\/Facebook|Facebook|facebook\.com/i.test(texto), false, arquivo)
    assert.equal(texto.includes('Última atualização: 27 de dezembro de 2026.'), true, arquivo)
    assert.equal(texto.includes('CNPJ'), false, arquivo)
    assert.equal(texto.includes('(61) 3263-0434'), false, arquivo)
    assert.equal(texto.includes('workers.dev'), false, arquivo)
  }
})
