import assert from 'node:assert/strict'
import test from 'node:test'
import { destinoDoCaminho } from '../src/lib/redirecionamentos.ts'

function destino(caminho) {
  return destinoDoCaminho(new URL(caminho, 'https://catiteo.estudiosites.com.br'))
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
  ]) {
    assert.deepEqual(destino(caminho), { para: '/', status: 301 }, caminho)
  }
})

test('redireciona sitemaps antigos para o sitemap atual', () => {
  for (const caminho of ['/post-sitemap.xml', '/category-sitemap.xml', '/author-sitemap.xml']) {
    assert.deepEqual(destino(caminho), { para: '/sitemap.xml', status: 301 }, caminho)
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

test('não redireciona a seção de soluções', () => {
  for (const caminho of [
    '/solucoes',
    '/solucoes/',
    '/solucoes/site-para-igrejas/',
    '/solucoes/site-para-advogados',
    '/solucoes/por-que-ter-um-site-profissional/',
  ]) {
    assert.equal(destino(caminho), null, caminho)
  }
})
