import type { Vitrine } from '../lib/vitrine'

export const WHATSAPP_PADRAO = '556132630434'
export const WHATSAPP_EXIBICAO = '(61) 3263-0434'
export const EMAIL_PADRAO = 'contato@catiteo.com'
export const INSTAGRAM_URL = 'https://www.instagram.com/catiteo.oficial/'
export const GA4_PADRAO = 'G-7JKLFFEC81'
export const fallback: Vitrine = {
  tenant: {
    slug: 'catiteo',
    nome: 'Agência Catiteo',
    url: 'https://catiteo.estudiosites.com.br',
  },
  identidade: {
    nome: 'Agência Catiteo',
    nomeDoSite: 'Agência Catiteo',
    especialidade: 'Agência de Marketing Digital e Criação de Sites',
    frase:
      'A Catiteo faz sites, identidade visual e marketing digital em Brasília. O trabalho é direto, com quem executa o projeto.',
    lema: 'Juntos brilhamos mais forte!',
    cidade: 'Brasília',
    uf: 'DF',
    descricao:
      'Agência Catiteo: criação de sites personalizados, design gráfico, identidade visual e marketing digital em Brasília–DF. Fale pelo WhatsApp do site.',
    tituloSeo: 'Agência Catiteo | Sites e Marketing Digital em Brasília–DF',
  },
  analytics: { gaId: GA4_PADRAO },
  inicio: {
    especialidade: 'Agência de Marketing Digital & Criação de Sites em Brasília–DF',
    frase: 'Presença digital clara, profissional e pronta para gerar conversa.',
  },
  sobre: {
    titulo: 'Sobre a Catiteo',
    subtitulo: 'Brasília–DF',
    resumo:
      'Agência de Brasília, com trabalho próximo e entrega feita por quem desenha e publica o projeto.',
    corpo:
      'A Catiteo atende empresas, escritórios, igrejas e organizações que precisam ser encontradas e parecer confiáveis na internet. Cuidamos do site, da marca e da divulgação sem intermediário: o briefing, a criação e a publicação passam pela mesma equipe. O combinado é clareza de escopo, prazo e retorno pelo WhatsApp, de segunda a sexta.',
  },
  diferenciais: [
    {
      id: 'sob-medida',
      titulo: 'Projeto sob medida',
      texto:
        'Cada site, logo ou campanha nasce do seu negócio — sem modelo genérico e sem texto de preenchimento.',
      ordem: 1,
    },
    {
      id: 'brasilia',
      titulo: 'Atendimento em Brasília',
      texto:
        'Conversamos no horário comercial, de segunda a sexta, das 8h às 19h, com retorno objetivo pelo WhatsApp.',
      ordem: 2,
    },
    {
      id: 'ponta-a-ponta',
      titulo: 'Do visual ao resultado',
      texto:
        'Cuidamos da identidade, do site e da divulgação: SEO, tráfego pago e redes sociais no mesmo time.',
      ordem: 3,
    },
    {
      id: 'clareza',
      titulo: 'Processo transparente',
      texto:
        'Você acompanha escopo, prazo e investimento desde o início. Sem surpresa no meio do caminho.',
      ordem: 4,
    },
  ],
  comoFunciona: [
    {
      id: 'conversa',
      titulo: 'Conversa inicial',
      texto: 'Entendemos o negócio, o público e o que o site ou a campanha precisa resolver.',
      ordem: 1,
    },
    {
      id: 'proposta',
      titulo: 'Proposta e cronograma',
      texto: 'Enviamos escopo, prazo e investimento com clareza, para você decidir com segurança.',
      ordem: 2,
    },
    {
      id: 'criacao',
      titulo: 'Criação e revisão',
      texto: 'Desenvolvemos o projeto e ajustamos com o seu retorno até a versão aprovada.',
      ordem: 3,
    },
    {
      id: 'publicacao',
      titulo: 'Publicação e acompanhamento',
      texto: 'Colocamos o site no ar e, se fizer sentido, seguimos com marketing digital.',
      ordem: 4,
    },
  ],
  servicos: [
    {
      id: 'sites',
      titulo: 'Criação de Sites Personalizados',
      texto:
        'Sites modernos, rápidos e responsivos, pensados para apresentar a empresa com clareza e facilitar o contato pelo WhatsApp.',
      ordem: 1,
    },
    {
      id: 'design',
      titulo: 'Design Gráfico & Criativo',
      texto:
        'Peças visuais para redes, materiais promocionais e campanhas, com composição, cor e tipografia alinhadas à marca.',
      ordem: 2,
    },
    {
      id: 'logo',
      titulo: 'Criação de Logo e Identidade Visual',
      texto:
        'Marcas distintivas e um sistema visual coerente, para a empresa ser reconhecida em qualquer ponto de contato.',
      ordem: 3,
    },
    {
      id: 'marketing',
      titulo: 'Marketing Digital',
      texto:
        'SEO, tráfego pago e redes sociais com estratégia prática para atrair visitas qualificadas e gerar conversas.',
      ordem: 4,
    },
  ],
  portfolio: [
    {
      id: 'adtag',
      nome: 'ADTAG QND 52',
      categoria: 'Institucional / Igreja',
      url: 'https://adtagqnd52.com.br/',
      imagem: '/portfolio/adtag-qnd-52.webp',
      alt: 'Página inicial do site da ADTAG QND 52',
      descricao:
        'Site institucional da igreja, com horários, avisos e um caminho claro para quem chega pela primeira vez.',
      ordem: 1,
    },
    {
      id: 'imav',
      nome: 'IMAV – Instituto Missionário Alcançando Vidas',
      categoria: 'Institucional / Organização Social',
      url: 'https://institutoimav.com.br/',
      imagem: '/portfolio/imav.webp',
      alt: 'Página inicial do site do IMAV – Instituto Missionário Alcançando Vidas',
      descricao:
        'Site institucional da organização, com missão, atuação e contato organizados para quem pesquisa o trabalho.',
      ordem: 2,
    },
    {
      id: 'bernardo',
      nome: 'Bernardo Sales Advocacia',
      categoria: 'Institucional / Advocacia',
      url: 'https://bernardosales.adv.br/',
      imagem: '/portfolio/bernardo-sales.webp',
      alt: 'Página inicial do site da Bernardo Sales Advocacia',
      descricao:
        'Site institucional do escritório, com apresentação sóbria, áreas de atuação legíveis e contato direto.',
      ordem: 3,
    },
    {
      id: 'joao-marcos',
      nome: 'Pastor João Marcos',
      categoria: 'Institucional / Portal Pessoal',
      url: 'https://prjoaomarcos.com.br/',
      imagem: '/portfolio/pastor-joao-marcos.webp',
      alt: 'Página inicial do portal do Pastor João Marcos',
      descricao:
        'Portal pessoal com a apresentação do ministério e navegação direta para o conteúdo publicado.',
      ordem: 4,
    },
    {
      id: 'mikael',
      nome: 'Mikael Vt',
      categoria: 'Fotografia',
      url: 'https://mikaelfotografo.com.br/',
      imagem: '/portfolio/mikael-vt.webp',
      alt: 'Página inicial do site de fotografia do Mikael Vt',
      descricao:
        'Site de fotografia com o trabalho em destaque e um caminho simples para consultar data pelo WhatsApp.',
      ordem: 5,
    },
    {
      id: 'mayck',
      nome: 'Mayck Filmes',
      categoria: 'Vídeo e Filmmaking',
      url: 'https://maicon-jose.estudiosites.com.br/',
      imagem: '/portfolio/mayck-filmes.webp',
      alt: 'Página inicial do site da Mayck Filmes',
      descricao:
        'Site de filmmaking com o trabalho na frente e chamada direta para ver os filmes e pedir contato.',
      ordem: 6,
    },
    {
      id: 'raquel',
      nome: 'Raquel Moreira Teixeira',
      categoria: 'Advocacia',
      url: 'https://raquelmteixeira.adv.br/',
      imagem: '/portfolio/raquel-moreira-teixeira.webp',
      alt: 'Página inicial do site da Raquel Moreira Teixeira',
      descricao:
        'Site institucional de advocacia, com apresentação sóbria da atuação e contato direto, sem linguagem de anúncio.',
      ordem: 7,
    },
  ],
  faq: [
    {
      id: 'servicos',
      pergunta: 'Quais serviços a Agência Catiteo oferece?',
      resposta:
        'Criamos sites personalizados, desenvolvemos design gráfico, logos e identidade visual, e cuidamos de marketing digital com SEO, tráfego pago e redes sociais.',
      ordem: 1,
    },
    {
      id: 'prazo',
      pergunta: 'Qual é o prazo de entrega dos projetos?',
      resposta:
        'O prazo depende do escopo. Antes de começar, combinamos um cronograma claro e acompanhamos cada etapa até a publicação.',
      ordem: 2,
    },
    {
      id: 'investimento',
      pergunta: 'Quanto custa contratar a Agência Catiteo?',
      resposta:
        'O investimento é definido conforme a complexidade, o tamanho e os recursos de cada projeto. Enviamos uma proposta objetiva depois da conversa inicial.',
      ordem: 3,
    },
    {
      id: 'setores',
      pergunta: 'Vocês atendem empresas de diferentes setores?',
      resposta:
        'Sim. Trabalhamos com igrejas, organizações sociais, escritórios, profissionais liberais e empresas de portes diferentes, em Brasília e em outras cidades.',
      ordem: 4,
    },
    {
      id: 'contato',
      pergunta: 'Como falo com a Agência Catiteo?',
      resposta:
        'Pelo botão de WhatsApp do site ou pelo e-mail contato@catiteo.com. O atendimento é de segunda a sexta, das 8h às 19h.',
      ordem: 5,
    },
  ],
  contato: {
    whatsapp: {
      numero: WHATSAPP_PADRAO,
      exibicao: WHATSAPP_EXIBICAO,
      mensagem: 'Olá! Vi o site da Agência Catiteo e gostaria de conversar sobre um projeto.',
    },
    email: EMAIL_PADRAO,
    instagram: { url: INSTAGRAM_URL, usuario: 'catiteo.oficial' },
    endereco: {
      linha: 'Brasília – DF',
      cidade: 'Brasília',
      uf: 'DF',
    },
    horario: 'SEG–SEX 08:00–19:00',
  },
}
