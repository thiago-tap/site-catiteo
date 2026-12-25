import type { Vitrine } from '../lib/vitrine'

export const WHATSAPP_PADRAO = '556132630434'
export const WHATSAPP_EXIBICAO = '(61) 3263-0434'
export const EMAIL_PADRAO = 'contato@catiteo.com'
export const FACEBOOK_URL = 'https://www.facebook.com/catiteo.oficial'
export const GA4_PADRAO = 'G-7JKLFFEC81'
export const CNPJ = '16.693.134/0001-75'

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
    frase: 'Sites, identidade visual e marketing digital para empresas que querem ser encontradas.',
    lema: 'Juntos brilhamos mais forte!',
    cidade: 'Brasília',
    uf: 'DF',
    descricao:
      'Agência Catiteo: criação de sites personalizados, design gráfico, identidade visual e marketing digital em Brasília–DF. Fale no WhatsApp (61) 3263-0434.',
    tituloSeo: 'Agência Catiteo | Sites e Marketing Digital em Brasília–DF',
  },
  analytics: { gaId: GA4_PADRAO },
  inicio: {
    especialidade: 'Agência de Marketing Digital & Criação de Sites em Brasília–DF',
    frase: 'Presença digital clara, profissional e pronta para gerar conversa.',
  },
  sobre: {
    titulo: 'Sobre a Agência Catiteo',
    subtitulo: 'Brasília–DF',
    resumo:
      'A Catiteo cria sites, marcas e campanhas para negócios que precisam de uma presença digital séria, bonita e fácil de usar.',
    corpo:
      'Somos uma agência de marketing digital e criação de sites em Brasília. Unimos estratégia, design e tecnologia para que cada projeto tenha um objetivo claro: apresentar a empresa com credibilidade e abrir caminho para o contato do cliente. Do primeiro briefing à publicação, o trabalho é próximo, com prazos combinados e comunicação direta pelo WhatsApp.',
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
      ordem: 1,
    },
    {
      id: 'imav',
      nome: 'IMAV – Instituto Missionário Alcançando Vidas',
      categoria: 'Institucional / Organização Social',
      url: 'https://institutoimav.com.br/',
      imagem: '/portfolio/imav.webp',
      alt: 'Página inicial do site do IMAV – Instituto Missionário Alcançando Vidas',
      ordem: 2,
    },
    {
      id: 'bernardo',
      nome: 'Bernardo Sales Advocacia',
      categoria: 'Institucional / Advocacia',
      url: 'https://bernardosales.adv.br/',
      imagem: '/portfolio/bernardo-sales.webp',
      alt: 'Página inicial do site da Bernardo Sales Advocacia',
      ordem: 3,
    },
    {
      id: 'joao-marcos',
      nome: 'Pastor João Marcos',
      categoria: 'Institucional / Portal Pessoal',
      url: 'https://prjoaomarcos.com.br/',
      imagem: '/portfolio/pastor-joao-marcos.webp',
      alt: 'Página inicial do portal do Pastor João Marcos',
      ordem: 4,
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
        'Pelo WhatsApp (61) 3263-0434 ou pelo e-mail contato@catiteo.com. O atendimento é de segunda a sexta, das 8h às 19h.',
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
    facebook: { url: FACEBOOK_URL, rotulo: 'Facebook' },
    endereco: {
      linha: 'Brasília – DF',
      cidade: 'Brasília',
      uf: 'DF',
    },
    horario: 'SEG–SEX 08:00–19:00',
    cnpj: CNPJ,
  },
}
