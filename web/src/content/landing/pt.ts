import type { LandingCopy } from "./types";

export const pt: LandingCopy = {
  meta: {
    title: "Vigente Protocol · Crédito em dólar com garantia em títulos digitais",
    description:
      "Motor de empréstimos na rede Stellar para fintechs, carteiras digitais e tesourarias da América Latina. Em rede de testes, sem auditoria externa.",
  },
  a11y: {
    skip: "Pular para o conteúdo",
    languages: "Idioma do site",
    theme: "Alternar entre modo claro e escuro",
    home: "Vigente Protocol, página inicial",
    newTab: "abre em outra aba",
  },
  cta: { full: "Pedir conversa de 20 minutos", short: "Conversa de 20 min" },
  hero: {
    status: "Em rede de testes · Sem auditoria externa · Não aberto ao público",
    title: "Crédito em dólar com garantia em títulos digitais para a sua plataforma.",
    lead: "Motor de empréstimos na rede Stellar. Seus clientes deixam títulos públicos em garantia, recebem dólares digitais por alguns dias e recuperam os títulos ao pagar.",
    audience:
      "Feito para fintechs, carteiras digitais, tesourarias e operadores de pagamentos da América Latina. Não é um aplicativo para pessoas físicas.",
    evidence: "Ver as evidências",
  },
  when: {
    title: "Seu cliente precisa de dólares por alguns dias, não de vender os títulos",
    body: "Uma empresa que opera com você mantém o caixa em títulos públicos digitais (hoje, CETES do México) e precisa de dólares para um pagamento de poucos dias. Vender o título significa trocar de moeda duas vezes: na saída e na volta. Com a Vigente, ela deixa o título em garantia, recebe dólares digitais (USDC, uma moeda digital atrelada ao dólar) e o recupera ao pagar.",
    figures: [
      { value: "US$ 3,56 bi", label: "em ativos reais digitais na Stellar" },
      { value: "~0,1%", label: "trabalhava como garantia de crédito" },
    ],
    scale: "Em escala: a barra é o total; a marca, esse 0,1%.",
    source: { label: "Relatório da RedStone, outubro de 2026", proof: "report" },
  },
  moments: {
    title: "Quatro momentos sob regras públicas",
    intro:
      "A garantia fica em um contrato público na Stellar: um programa aberto que qualquer pessoa pode revisar. A Vigente não guarda os fundos dos seus clientes nem empresta dinheiro próprio.",
    steps: [
      {
        title: "Depósito",
        body: "Seu cliente entrega o título digital ao contrato como garantia.",
        links: [{ label: "Ver o depósito de 2.000 CETES", proof: "deposit" }],
      },
      {
        title: "Leitura",
        body: "O contrato lê a pontuação da conta, calculada com o histórico dela na Stellar, e define o limite: 60%, 75% ou 85% do valor da garantia.",
        links: [],
      },
      {
        title: "Empréstimo ativo",
        body: "O contrato entrega dólares digitais (USDC) a partir do fundo e retém a garantia.",
        links: [{ label: "Ver o empréstimo de 70 USDC", proof: "loan" }],
      },
      {
        title: "Pagamento e retirada",
        body: "Ao devolver os dólares, a dívida se encerra e seu cliente retira a garantia. Pagar ainda não aumenta a reputação.",
        links: [
          { label: "Ver pagamento", proof: "repayment" },
          { label: "Ver retirada", proof: "withdrawal" },
        ],
      },
    ],
    note: "São transações da rede de testes, com CETES e USDC de teste.",
  },
  limit: {
    title: "O limite acompanha o tomador, não só o título",
    body: "Com a mesma garantia, cada conta recebe um limite diferente conforme a pontuação, de 0 a 1.000. Mudar essas faixas exige 48 horas de aviso na rede.",
    example: "Exemplo com US$ 100.000 em CETES digitais",
    score: "Pontuação da conta",
    tiers: [
      { range: "Abaixo de 300", limit: "Sem crédito" },
      { range: "300 a 549", limit: "Até 60%" },
      { range: "550 a 799", limit: "Até 75%" },
      { range: "800 a 1.000", limit: "Até 85%" },
    ],
    active: "Ativa",
    loan: "Quanto seu cliente pede",
    of: "de",
    drop: "Quanto o título cai em dólares",
    health: "Saúde do empréstimo",
    limitMark: "limite 100",
    states: {
      none: "Sem empréstimo",
      healthy: "Saudável",
      near: "Perto do limite",
      liquidatable: "Pode ser liquidado",
    },
    falls:
      "Se o título vale menos em dólares, por exemplo porque o peso se desvaloriza, a saúde cai. Abaixo de 100, o empréstimo pode ser liquidado.",
    liquidation: {
      q: "Quanto custa uma liquidação?",
      a: "Qualquer terceiro pode pagar até metade da dívida por vez e receber garantia por esse valor mais 6,4%. Para o seu cliente, o custo é de 8%: o 1,6% restante fica no protocolo.",
    },
    proof: { label: "Ver a prova das faixas, 85 para 75", proof: "tiers" },
  },
  evidence: {
    title: "O que você já pode verificar e o que ainda falta",
    doneTitle: "Verificado na rede de testes",
    done: [
      {
        title: "Retirada com o contrato em pausa.",
        body: "Pausamos o contrato e, vinte segundos depois, o usuário conseguiu retirar os 800 XLM restantes.",
        links: [
          { label: "Ver pausa", proof: "pause" },
          { label: "Ver retirada", proof: "pausedWithdrawal" },
        ],
      },
      {
        title: "Revisão interna publicada.",
        body: "Os achados, encerrados e abertos, estão no repositório.",
        links: [{ label: "Ler a revisão", proof: "review" }],
      },
      {
        title: "Faixas exatas.",
        body: "Duas contas com a mesma garantia obtiveram limites na proporção de 85 para 75.",
        links: [{ label: "Ver as transações", proof: "tiers" }],
      },
    ],
    missingTitle: "O que ainda falta",
    missing: [
      "Uma auditoria externa de segurança.",
      "Uma data para a rede principal: não há.",
      "Usuários externos e uma plataforma que confirme que precisa disso.",
      "Cobrar juros do tomador: hoje o contrato registra só o principal.",
      "Oráculos independentes: hoje nosso próprio serviço calcula e assina a pontuação.",
    ],
  },
  pilot: {
    title: "O que a sua plataforma traz e o que a Vigente traz",
    sides: [
      {
        title: "Sua plataforma",
        body: "O relacionamento com seus clientes, a verificação de identidade, a interface dentro do seu produto e os títulos ou contas que queiram testar.",
      },
      {
        title: "Vigente Protocol",
        body: "Os contratos na rede de testes, a documentação técnica e o trabalho direto de quem os escreve.",
      },
    ],
    stepsTitle: "Como seria um piloto na rede de testes",
    steps: [
      { title: "Conversa de 20 minutos", body: "Vemos se faz sentido para seus clientes." },
      {
        title: "Teste guiado",
        body: "Percorremos depósito, limite, empréstimo e retirada com contas de teste.",
      },
      {
        title: "Decisão conjunta",
        body: "Escrevemos o que falta antes de movimentar dinheiro real, começando pela auditoria externa.",
      },
    ],
  },
  contact: {
    title: "Pedir uma conversa de 20 minutos",
    body: "Vemos juntos se o motor serve para seus clientes. Respondemos por e-mail.",
    who: {
      title: "Quem somos",
      body: "Duas pessoas constroem a Vigente a partir do Chile. Você fala direto com quem escreve o contrato.",
    },
    faq: [
      {
        q: "Já dá para pedir um empréstimo?",
        a: "Não. Por enquanto só coordenamos avaliações com plataformas, na rede de testes.",
      },
      {
        q: "Que taxa meu cliente paga?",
        a: "Hoje, nenhuma: o contrato ainda não cobra juros do tomador. Isso está por construir.",
      },
      {
        q: "Pagar em dia melhora o limite?",
        a: "Ainda não. O limite vem do histórico da conta na Stellar.",
      },
      {
        q: "Foi auditado por uma empresa externa?",
        a: "Não. Publicamos nossa revisão interna, com os achados abertos, e não haverá uso real sem uma auditoria externa.",
      },
    ],
    form: {
      name: "Nome",
      company: "Empresa ou plataforma",
      email: "E-mail de trabalho",
      assets: "Que ativos seus clientes têm hoje? (opcional)",
      assetsHint: "Por exemplo: CETES digitais, tesouraria em USDC, contas na Stellar.",
      privacy: "Usamos estes dados só para responder a você. Para apagá-los, escreva para nós.",
      sending: "Enviando pedido…",
      sent: "Recebemos seu pedido. Vamos escrever por e-mail para combinar a conversa.",
      failed:
        "Não conseguimos enviar sua mensagem. O que você escreveu continua aqui: tente de novo ou escreva para",
      errors: {
        name: "Escreva seu nome.",
        company: "Escreva o nome da sua empresa ou plataforma.",
        email: "Escreva um e-mail válido, como nome@empresa.com.",
      },
    },
  },
  footer: {
    contract: "Contrato na rede de testes",
    privacy: "Sem cookies: contamos visitas e cliques sem guardar dados pessoais.",
    disclaimer:
      "Este é um projeto independente, não afiliado, patrocinado nem endossado pela Stellar Development Foundation.",
  },
};
