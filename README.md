# site-catiteo

Site da **Agência Catiteo** (Brasília–DF), origem Git da plataforma Estúdio Sites.

| | |
| --- | --- |
| Domínio próprio | https://catiteo.com/ |
| Revisão (antes da virada de DNS) | https://catiteo.estudiosites.com.br/ |
| Slug | `catiteo` |
| Worker | `site-catiteo` |
| Vitrine | `GET /api/site-vitrine/catiteo` (fallback local em `src/data/fallback.ts`) |

O endereço `catiteo.estudiosites.com.br` permanece acessível nesta fase. O redirecionamento para `catiteo.com` só entra depois da validação e da virada de DNS.

```bash
pnpm install
pnpm build
```
