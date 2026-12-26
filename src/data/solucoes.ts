export type FaqSolucao = { pergunta: string; resposta: string }

export type Solucao = {
  slug: string
  titulo: string
  tituloSeo: string
  descricao: string
  resumo: string
  grupo: 'geral' | 'segmento'
  secoes: Array<{ titulo: string; paragrafos: string[] }>
  projetos: Array<{ nome: string; href: string; texto: string }>
  relacionados: string[]
  faq: FaqSolucao[]
}

export const SOLUCOES_ATUALIZADAS_EM = '2026-12-26'

export const solucoes: Solucao[] = [
  {
    slug: 'por-que-ter-um-site-profissional',
    titulo: 'Por que ter um site profissional',
    tituloSeo: 'Por que ter um site profissional | Agência Catiteo',
    descricao:
      'Um site profissional passa credibilidade, ajuda a empresa a ser encontrada no Google e transforma visitas em conversas no WhatsApp.',
    resumo:
      'Credibilidade, busca no Google e um caminho claro até o WhatsApp. O site deixa de ser cartão de visita e passa a abrir conversa.',
    grupo: 'geral',
    secoes: [
      {
        titulo: 'O site é o endereço que a pessoa confere antes de chamar',
        paragrafos: [
          'Quem pesquisa uma igreja, um escritório, um fotógrafo ou uma organização quase sempre abre o site antes de mandar mensagem. Se a página parece improvisada, a dúvida aparece antes do primeiro contato. Um site profissional organiza quem vocês são, o que fazem e como falar com a equipe.',
          'Na Catiteo, o site nasce para esse momento: apresentar a empresa com clareza, em Brasília–DF ou em qualquer cidade do Brasil, e deixar o próximo passo óbvio.',
        ],
      },
      {
        titulo: 'Ser encontrado no Google começa por uma página que explica o serviço',
        paragrafos: [
          'Rede social ajuda, mas a busca continua sendo o lugar onde muita gente compara opções. Um site com título claro, texto objetivo e páginas que respondem à intenção da pesquisa dá ao Google um endereço estável para mostrar.',
          'Não se trata de encher a página de palavras-chave. Trata-se de dizer, com precisão, o que a empresa faz, para quem faz e em qual região atende.',
        ],
      },
      {
        titulo: 'O contato precisa caber em um toque',
        paragrafos: [
          'Depois de entender a oferta, a pessoa quer falar. O site profissional leva essa conversa para o WhatsApp, com um botão visível e uma mensagem pronta. Sem formulário escondido e sem caminho longo.',
          'Se o seu site ainda não cumpre esse papel, a conversa começa pelo WhatsApp do site. A Catiteo monta a estrutura, o texto e a publicação com quem executa o projeto.',
        ],
      },
    ],
    projetos: [],
    relacionados: [
      'site-identidade-visual-e-marketing-digital',
      'site-para-advogados',
      'site-para-igrejas',
    ],
    faq: [
      {
        pergunta: 'Um site ainda vale a pena se a empresa já usa Instagram?',
        resposta:
          'Sim. A rede mostra o dia a dia. O site guarda a apresentação completa, aparece na busca e conduz a pessoa até o WhatsApp com menos ruído.',
      },
      {
        pergunta: 'O site precisa ser grande para gerar contato?',
        resposta:
          'Não. Precisa ser claro: o que vocês fazem, para quem, como é o trabalho e um botão de WhatsApp fácil de achar no celular.',
      },
      {
        pergunta: 'A Catiteo atende só Brasília?',
        resposta:
          'A agência é de Brasília–DF e atende empresas da cidade e de outras regiões do Brasil, com conversa direta pelo WhatsApp.',
      },
    ],
  },
  {
    slug: 'site-identidade-visual-e-marketing-digital',
    titulo: 'Site, identidade visual e marketing digital',
    tituloSeo: 'Site, identidade visual e marketing digital | Agência Catiteo',
    descricao:
      'Como marca, site personalizado e divulgação com SEO, tráfego pago e redes sociais trabalham juntos na Agência Catiteo.',
    resumo:
      'Marca, site e divulgação no mesmo escritório. Cada frente tem um entregável claro e o contato continua no WhatsApp.',
    grupo: 'geral',
    secoes: [
      {
        titulo: 'A marca define o que o site precisa sustentar',
        paragrafos: [
          'Logo, cores e tipografia não são enfeite. Elas dizem se a empresa parece estável, próxima ou genérica. Quando a identidade visual é resolvida junto com o site, a página não briga com o material que a pessoa já viu na rua ou na rede.',
          'A Catiteo cria logo e identidade visual para a empresa ser reconhecida em qualquer ponto de contato, e leva essa mesma linguagem para o site.',
        ],
      },
      {
        titulo: 'O site personalizado organiza a oferta',
        paragrafos: [
          'Um modelo pronto raramente explica o serviço do jeito que o cliente pergunta. O site personalizado coloca a proposta, as provas e o caminho de contato na ordem certa, no celular e no computador.',
          'O portfólio da Catiteo mostra esse recorte em projetos reais: instituição, advocacia, fotografia, vídeo e organização social.',
        ],
      },
      {
        titulo: 'A divulgação só rende se a página recebe bem',
        paragrafos: [
          'SEO, tráfego pago e redes sociais trazem visita. Se o site é lento, confuso ou sem WhatsApp à vista, a visita não vira conversa. Por isso a divulgação entra depois que a página já diz o essencial.',
          'Quando fizer sentido, a mesma equipe segue com marketing digital. O combinado continua o mesmo: escopo claro, prazo combinado e retorno pelo WhatsApp.',
        ],
      },
    ],
    projetos: [],
    relacionados: [
      'por-que-ter-um-site-profissional',
      'site-para-fotografos-e-videomakers',
      'site-para-organizacoes-sociais',
    ],
    faq: [
      {
        pergunta: 'Preciso contratar marca, site e divulgação de uma vez?',
        resposta:
          'Não. Dá para começar pelo que está travando o contato. Se a marca já existe, o site pode partir dela. Se o site já está no ar, a conversa pode ser só sobre divulgação.',
      },
      {
        pergunta: 'A Catiteo faz SEO e tráfego pago?',
        resposta:
          'Sim. Marketing digital na Catiteo inclui SEO, tráfego pago e redes sociais, sempre ligado a uma página que explica a oferta e abre o WhatsApp.',
      },
      {
        pergunta: 'Como começa um projeto desses?',
        resposta:
          'Pelo WhatsApp do site. A primeira conversa serve para entender o negócio, o público e o que precisa ficar pronto primeiro.',
      },
    ],
  },
  {
    slug: 'site-para-igrejas',
    titulo: 'Site para igrejas',
    tituloSeo: 'Site para igrejas | Agência Catiteo',
    descricao:
      'Site para igreja com horários, avisos e contato claros. Veja o projeto real da ADTAG QND 52 e fale com a Catiteo.',
    resumo:
      'Horários, avisos e um caminho simples para quem chega pela primeira vez. O projeto da ADTAG QND 52 mostra esse recorte no ar.',
    grupo: 'segmento',
    secoes: [
      {
        titulo: 'Quem procura a igreja precisa achar o essencial rápido',
        paragrafos: [
          'Visitante, membro e quem busca um pedido de oração não querem caçar informação. O site da igreja deve mostrar horários, endereço, avisos e um contato direto, no celular, sem depender só do grupo de mensagens.',
          'A Catiteo monta essa página para a comunidade ser encontrada e para a secretaria receber menos pergunta repetida.',
        ],
      },
      {
        titulo: 'O projeto da ADTAG QND 52',
        paragrafos: [
          'A ADTAG QND 52 está no ar em adtagqnd52.com.br. O site institucional reúne a vida da igreja, com navegação simples e espaço para o que a comunidade precisa publicar.',
          'Esse é o tipo de entrega que a Catiteo faz para igrejas: página clara, leitura fácil e publicação acompanhada pela mesma equipe que desenha o projeto.',
        ],
      },
      {
        titulo: 'O que um site de igreja precisa resolver',
        paragrafos: [
          'Horários de culto, como chegar, canais oficiais e um jeito simples de pedir contato. Se houver notícias, áudios ou vídeos, eles entram sem esconder o essencial.',
          'Se a sua igreja ainda não tem esse endereço, fale pelo WhatsApp do site. A conversa começa pelo que a comunidade precisa mostrar primeiro.',
        ],
      },
    ],
    projetos: [
      {
        nome: 'ADTAG QND 52',
        href: 'https://adtagqnd52.com.br/',
        texto: 'Site institucional da igreja, publicado e em uso.',
      },
    ],
    relacionados: ['por-que-ter-um-site-profissional', 'site-para-organizacoes-sociais'],
    faq: [
      {
        pergunta: 'O site da igreja substitui o Instagram ou o grupo?',
        resposta:
          'Não. Ele organiza o que precisa ficar estável: horários, avisos e contato. A rede e o grupo continuam para o dia a dia.',
      },
      {
        pergunta: 'Dá para atualizar avisos depois da publicação?',
        resposta:
          'Sim. O combinado de publicação inclui o que a igreja precisa conseguir atualizar e o que fica com a Catiteo.',
      },
      {
        pergunta: 'Vocês já fizeram site para igreja?',
        resposta:
          'Sim. A ADTAG QND 52 é um projeto publicado, com site institucional em uso pela igreja.',
      },
    ],
  },
  {
    slug: 'site-para-advogados',
    titulo: 'Site para advogados',
    tituloSeo: 'Site para advogados | Agência Catiteo',
    descricao:
      'Site para advocacia com tom sóbrio, áreas de atuação claras e contato direto. Projetos reais de Raquel Moreira Teixeira e Bernardo Sales.',
    resumo:
      'Presença sóbria, áreas de atuação legíveis e contato sem exagero. Os sites de Raquel Moreira Teixeira e Bernardo Sales Advocacia estão no ar.',
    grupo: 'segmento',
    secoes: [
      {
        titulo: 'O site do escritório precisa parecer confiável antes da consulta',
        paragrafos: [
          'Quem procura advogado quer entender a área de atuação, a forma de atendimento e como falar com o escritório. O site deve fazer isso com sobriedade: texto claro, sem promessa de resultado e sem linguagem de anúncio agressivo.',
          'A publicidade na advocacia tem regras. A Catiteo trata o site como apresentação profissional, não como peça de captação apelativa.',
        ],
      },
      {
        titulo: 'Dois projetos reais de advocacia',
        paragrafos: [
          'Raquel Moreira Teixeira está em raquelmteixeira.adv.br, com apresentação da atuação e caminho direto para o contato. Bernardo Sales Advocacia está em bernardosales.adv.br, no mesmo espírito institucional.',
          'Os dois sites mostram o recorte que a Catiteo usa para escritórios: hierarquia calma, leitura confortável e WhatsApp disponível sem transformar a página em vitrine de oferta.',
        ],
      },
      {
        titulo: 'O que entra em um site de advocacia',
        paragrafos: [
          'Áreas de atuação, forma de atendimento, identificação profissional e um contato objetivo. O texto explica o trabalho. Não promete causa ganha, prazo milagroso nem comparação com outros escritórios.',
          'Se o seu escritório precisa desse endereço, a conversa começa pelo WhatsApp do site.',
        ],
      },
    ],
    projetos: [
      {
        nome: 'Raquel Moreira Teixeira',
        href: 'https://raquelmteixeira.adv.br/',
        texto: 'Site institucional de advocacia, com apresentação sóbria e contato direto.',
      },
      {
        nome: 'Bernardo Sales Advocacia',
        href: 'https://bernardosales.adv.br/',
        texto: 'Site institucional do escritório, publicado e em uso.',
      },
    ],
    relacionados: ['por-que-ter-um-site-profissional', 'site-identidade-visual-e-marketing-digital'],
    faq: [
      {
        pergunta: 'O site pode prometer resultado de processo?',
        resposta:
          'Não. O site apresenta a atuação e o contato. Promessa de resultado não entra no texto, em respeito às regras de publicidade da advocacia.',
      },
      {
        pergunta: 'Quais projetos de advocacia a Catiteo já publicou?',
        resposta:
          'Raquel Moreira Teixeira e Bernardo Sales Advocacia. Os dois sites estão no ar e aparecem no portfólio.',
      },
      {
        pergunta: 'O WhatsApp pode aparecer no site do escritório?',
        resposta:
          'Sim, como canal de contato. O botão abre a conversa. O site não precisa transformar o atendimento em chamada comercial agressiva.',
      },
    ],
  },
  {
    slug: 'site-para-fotografos-e-videomakers',
    titulo: 'Site para fotógrafos e videomakers',
    tituloSeo: 'Site para fotógrafos e videomakers | Agência Catiteo',
    descricao:
      'Site para fotografia e filmmaking com portfólio claro e pedido de data pelo WhatsApp. Projetos reais de Mikael Vt e Mayck Filmes.',
    resumo:
      'O trabalho visual precisa aparecer primeiro, e o pedido de data precisa ser simples. Mikael Vt e Mayck Filmes estão no ar com esse recorte.',
    grupo: 'segmento',
    secoes: [
      {
        titulo: 'O site vende pelo que mostra, não pelo texto longo',
        paragrafos: [
          'Quem contrata fotografia ou filme quer ver o trabalho e entender como consultar uma data. O site precisa abrir com imagem forte, dizer o tipo de cobertura e levar o pedido para o WhatsApp sem rodeio.',
          'A Catiteo monta essa página para o portfólio respirar e para o contato não ficar escondido no rodapé.',
        ],
      },
      {
        titulo: 'Mikael Vt e Mayck Filmes',
        paragrafos: [
          'Mikael Vt, fotógrafo, está em mikaelfotografo.com.br. Mayck Filmes, filmmaker, está em maicon-jose.estudiosites.com.br. Os dois sites colocam o trabalho na frente e deixam a consulta de disponibilidade a um toque.',
          'São projetos reais do portfólio da Catiteo, com a mesma lógica: primeira dobra clara, navegação curta e conversa no WhatsApp.',
        ],
      },
      {
        titulo: 'O que não pode faltar',
        paragrafos: [
          'Seleção do trabalho, tipo de serviço, região de atendimento e um botão para consultar data. Texto curto ajuda. O excesso de efeito atrapalha a foto e o filme.',
          'Se o seu site ainda não faz esse papel, fale pelo WhatsApp da Catiteo.',
        ],
      },
    ],
    projetos: [
      {
        nome: 'Mikael Vt',
        href: 'https://mikaelfotografo.com.br/',
        texto: 'Site de fotografia com o trabalho em destaque e consulta de data.',
      },
      {
        nome: 'Mayck Filmes',
        href: 'https://maicon-jose.estudiosites.com.br/',
        texto: 'Site de filmmaking com apresentação direta e chamada para ver os filmes.',
      },
    ],
    relacionados: ['site-identidade-visual-e-marketing-digital', 'por-que-ter-um-site-profissional'],
    faq: [
      {
        pergunta: 'O site precisa hospedar todos os ensaios?',
        resposta:
          'Não. Precisa mostrar uma seleção forte e deixar claro como pedir orçamento ou consultar data. O restante pode viver na rede ou em uma galeria combinada.',
      },
      {
        pergunta: 'Vocês fazem site para vídeo também?',
        resposta:
          'Sim. Mayck Filmes é um projeto de filmmaking publicado, com o trabalho e o contato organizados na página.',
      },
      {
        pergunta: 'O cliente consegue pedir a data pelo site?',
        resposta:
          'Sim. O caminho principal é o WhatsApp, com a conversa começando a partir do botão do site.',
      },
    ],
  },
  {
    slug: 'site-para-organizacoes-sociais',
    titulo: 'Site para organizações sociais',
    tituloSeo: 'Site para organizações sociais | Agência Catiteo',
    descricao:
      'Site para organização social com missão, projetos e contato claros. Veja o projeto real do IMAV e fale com a Catiteo.',
    resumo:
      'Missão, projetos e um contato confiável para quem quer conhecer ou apoiar o trabalho. O IMAV está no ar com esse papel.',
    grupo: 'segmento',
    secoes: [
      {
        titulo: 'A organização precisa ser entendida por quem chega de fora',
        paragrafos: [
          'Apoiador, voluntário e família atendida não conhecem a rotina interna. O site deve dizer o que a organização faz, onde atua e como falar com a equipe, sem depender só de publicação em rede social.',
          'A Catiteo organiza essa apresentação para a instituição parecer estável e fácil de encontrar.',
        ],
      },
      {
        titulo: 'O projeto do IMAV',
        paragrafos: [
          'O Instituto Missionário Alcançando Vidas está em institutoimav.com.br. O site institucional apresenta a organização e dá um endereço público para quem pesquisa o trabalho.',
          'É o projeto que a Catiteo usa como referência de site para organização social: informação clara, tom respeitoso e contato acessível.',
        ],
      },
      {
        titulo: 'O que o site precisa sustentar',
        paragrafos: [
          'Missão, frentes de atuação, formas de contato e, quando fizer sentido, caminhos para apoiar. O texto deve ser direto. Quem chega pela busca precisa entender a instituição em poucos segundos.',
          'Se a sua organização ainda não tem esse endereço, a conversa começa pelo WhatsApp do site.',
        ],
      },
    ],
    projetos: [
      {
        nome: 'IMAV – Instituto Missionário Alcançando Vidas',
        href: 'https://institutoimav.com.br/',
        texto: 'Site institucional da organização, publicado e em uso.',
      },
    ],
    relacionados: ['site-para-igrejas', 'por-que-ter-um-site-profissional'],
    faq: [
      {
        pergunta: 'Organização pequena também precisa de site?',
        resposta:
          'Sim, quando precisa ser encontrada e parecer confiável. O site não precisa ser grande. Precisa explicar a missão e abrir o contato.',
      },
      {
        pergunta: 'Vocês já publicaram site de organização social?',
        resposta:
          'Sim. O IMAV – Instituto Missionário Alcançando Vidas está no ar e faz parte do portfólio da Catiteo.',
      },
      {
        pergunta: 'O site pode receber pedido de apoio?',
        resposta:
          'Pode, quando isso fizer parte do combinado. O essencial é a pessoa entender o trabalho e conseguir falar com a equipe.',
      },
    ],
  },
]

export function solucaoPorSlug(slug: string): Solucao | undefined {
  return solucoes.find((solucao) => solucao.slug === slug)
}
