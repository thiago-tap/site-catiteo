import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'
import { destinoDoCaminho, urlDeDestino } from '../src/lib/redirecionamentos.ts'

function destino(caminho, metodo = 'GET') {
  return destinoDoCaminho(new URL(caminho, 'https://catiteo.estudiosites.com.br'), metodo)
}

function destinoAbsoluto(caminho, metodo = 'GET') {
  const url = new URL(caminho, 'https://catiteo.estudiosites.com.br')
  const resultado = destinoDoCaminho(url, metodo)
  if (!resultado) return null
  return { ...resultado, location: urlDeDestino(resultado.para, url) }
}

test('redireciona URLs antigas para a home', () => {
  for (const caminho of [
    '/sobre/',
    '/about',
    '/portfolio/',
    '/portfolio/adtag/',
    '/portfolio-category/sites/',
    '/contact-information/',
    '/contaot/',
    '/podcast/',
    '/podcasts/',
    '/podcast/episodio/',
    '/podcast-category/fe/',
    '/podcast-series/serie/',
    '/speaker/nome/',
    '/lista-de-compras/',
    '/lista-presente-thiago-natal-2022/',
    '/bb/',
    '/bb-comercial/',
    '/compra/',
    '/categoria/noticias/',
    '/sample-page/',
    '/typography/',
    '/gallery/',
    '/amp/',
    '/blog/amp/',
    '/13/09/2022/perdao/',
    '/2022/09/perdao/',
    '/2022/09/13/perdao/',
    '/home/',
  ]) {
    assert.deepEqual(destino(caminho), { para: '/', status: 301 }, caminho)
  }
})

test('redireciona /contato e /contato/ para a âncora da home', () => {
  assert.deepEqual(destino('/contato'), { para: '/#contato', status: 301 })
  assert.deepEqual(destino('/contato/'), { para: '/#contato', status: 301 })
})

test('redireciona sitemaps antigos para o sitemap atual', () => {
  for (const caminho of [
    '/post-sitemap.xml',
    '/post-sitemap.xml/',
    '/category-sitemap.xml',
    '/category-sitemap.xml/',
    '/author-sitemap.xml',
    '/author-sitemap.xml/',
    '/index.html/',
    '/sitemap_index.xml/',
  ]) {
    const esperado = caminho.startsWith('/index.html')
      ? { para: '/', status: 301 }
      : { para: '/sitemap.xml', status: 301 }
    assert.deepEqual(destino(caminho), esperado, caminho)
  }
})

test('redireciona /guias para /solucoes', () => {
  assert.deepEqual(destino('/guias'), { para: '/solucoes/', status: 301 })
  assert.deepEqual(destino('/guias/'), { para: '/solucoes/', status: 301 })
  assert.deepEqual(destino('/guias/site-para-igrejas'), {
    para: '/solucoes/site-para-igrejas/',
    status: 301,
  })
  assert.deepEqual(destino('/guias/site-para-advogados/'), {
    para: '/solucoes/site-para-advogados/',
    status: 301,
  })
  assert.deepEqual(destino('/guias/por-que-ter-um-site-profissional/'), {
    para: '/solucoes/por-que-ter-um-site-profissional/',
    status: 301,
  })
})

test('redireciona /servicos para /solucoes/ sem cadeia', () => {
  assert.deepEqual(destino('/servicos'), { para: '/solucoes/', status: 301 })
  assert.deepEqual(destino('/servicos/'), { para: '/solucoes/', status: 301 })
  assert.equal(destino('/solucoes/'), null)
})

test('redireciona páginas internas sem barra final para a versão canônica', () => {
  const casos = [
    ['/politica-de-cookies', '/politica-de-cookies/'],
    ['/politica-de-privacidade', '/politica-de-privacidade/'],
    ['/solucoes', '/solucoes/'],
    ['/solucoes/site-para-igrejas', '/solucoes/site-para-igrejas/'],
    ['/solucoes/site-para-advogados', '/solucoes/site-para-advogados/'],
    ['/solucoes/por-que-ter-um-site-profissional', '/solucoes/por-que-ter-um-site-profissional/'],
  ]
  for (const [origem, destinoEsperado] of casos) {
    assert.deepEqual(destino(origem), { para: destinoEsperado, status: 301 }, origem)
    assert.equal(destino(destinoEsperado), null, destinoEsperado)
  }
})

test('preserva a query string no redirecionamento', () => {
  assert.deepEqual(destinoAbsoluto('/politica-de-cookies?utm_source=gsc&x=1'), {
    para: '/politica-de-cookies/',
    status: 301,
    location: 'https://catiteo.estudiosites.com.br/politica-de-cookies/?utm_source=gsc&x=1',
  })
  assert.deepEqual(destinoAbsoluto('/servicos?ref=menu'), {
    para: '/solucoes/',
    status: 301,
    location: 'https://catiteo.estudiosites.com.br/solucoes/?ref=menu',
  })
  assert.deepEqual(destinoAbsoluto('/contato/?utm_campaign=rodape'), {
    para: '/#contato',
    status: 301,
    location: 'https://catiteo.estudiosites.com.br/?utm_campaign=rodape#contato',
  })
})

test('o middleware monta o Location com a URL completa, não só a origem', () => {
  const middleware = readFileSync(new URL('../src/middleware.ts', import.meta.url), 'utf8')
  assert.match(middleware, /urlDeDestino\(\s*legado\.para,\s*context\.url\s*\)/)
  assert.doesNotMatch(middleware, /urlDeDestino\(\s*legado\.para,\s*context\.url\.origin\s*\)/)
})

test('redireciona /?p= da home sem loop', () => {
  assert.deepEqual(destinoAbsoluto('/?p=123'), {
    para: '/',
    status: 301,
    location: 'https://catiteo.estudiosites.com.br/',
  })
  assert.deepEqual(destinoAbsoluto('/?p=123&utm_source=wp'), {
    para: '/',
    status: 301,
    location: 'https://catiteo.estudiosites.com.br/?utm_source=wp',
  })
  assert.equal(destino('/'), null)
})

test('não redireciona arquivos, endpoints nem a home', () => {
  for (const caminho of [
    '/',
    '/sitemap.xml',
    '/robots.txt',
    '/_astro/Base.koBcD840.css',
    '/_astro/montserrat-latin-400-normal.DGyDWx2w.woff2',
    '/favicon.png',
    '/apple-touch-icon.png',
    '/logo.webp',
    '/og.webp',
    '/portfolio/adtag-qnd-52.webp',
  ]) {
    assert.equal(destino(caminho), null, caminho)
  }
})

test('não redireciona requisições POST', () => {
  for (const caminho of [
    '/politica-de-cookies',
    '/solucoes',
    '/servicos',
    '/guias',
    '/contato',
  ]) {
    assert.equal(destino(caminho, 'POST'), null, caminho)
  }
})

test('redireciona HEAD da mesma forma que GET', () => {
  assert.deepEqual(destino('/politica-de-cookies', 'HEAD'), {
    para: '/politica-de-cookies/',
    status: 301,
  })
})

test('não cria loop na versão com barra das páginas internas', () => {
  for (const caminho of [
    '/politica-de-cookies/',
    '/politica-de-privacidade/',
    '/solucoes/',
    '/solucoes/site-para-igrejas/',
    '/solucoes/site-para-advogados/',
    '/solucoes/por-que-ter-um-site-profissional/',
  ]) {
    assert.equal(destino(caminho), null, caminho)
  }
})
