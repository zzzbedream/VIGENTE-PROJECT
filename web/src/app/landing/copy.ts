/**
 * Landing copy — bilingual ES/EN, pivot "reputation-powered collateralized
 * credit" (2026-07). Spanish is canonical (pilot corridor is LATAM); English
 * mirrors it. No unconfirmed partner names in public copy — infrastructure we
 * compose on (Blend, Reflector, Stellar) is named; data/RWA/wallet targets are
 * generic until an LOI is signed (see docs/private/partner-roster.md).
 *
 * Audience (2026-08): the buyer is a PLATFORM (wallet, fintech, RWA issuer)
 * integrating credit for its users — not the borrower directly. Hero, segments
 * and the primary CTA speak to integrators; the passport calculator and the
 * whitelist stay, explicitly labeled as a demo of the end-user experience an
 * integrated platform would ship.
 *
 * Honesty rules baked in:
 *  - What is live today = threshold oracle + reputation badge + our SEP-40
 *    aggregator + our own isolated Blend pool (status 0) with the margin
 *    controller on top, all on testnet. Evidence: audit/08_POOL_ACTIVATION.md.
 *    The `reference-vault` is ARCHIVED — never present it as live.
 *  - Demo LTVs are the testnet contract tiers (60/75/85% at scores 300/550/800);
 *    the rate is the pool rate (utilization). No reputation-based rate is
 *    claimed: it is not built.
 *  - Reputation today = account history, scored off-chain and signed 3 of 5
 *    (on testnet all five keys run on our server). Repayments do not feed the
 *    score yet: say "on-chain reputation", never "repayment history" as a fact.
 *  - RedStone is NOT in the stack: they have sent nothing. The pool's immutable
 *    oracle slot holds OUR aggregator, which routes to Reflector. Copy claiming
 *    a "RedStone oracle" was false and was removed on 2026-08-16 — do not
 *    reintroduce it without a signed relationship and an on-chain route.
 *  - Roadmap phases are undated; mainnet appears only after an external audit.
 *    The former vision phase ("the wallet, on chain") was removed on 2026-11-30.
 */

export type Lang = "es" | "en";

export interface HeroVariant {
  title: string;
  sub: string;
}

export interface TierDef {
  label: string;
  ltv: number;
  rate: string;
}

const es = {
  navHow: "cómo funciona",
  navWho: "para quién",
  navTrust: "seguridad",
  navFaq: "faq",
  navCta: "hablemos de integrar",
  navMenuLabel: "menú",

  heroCta: "hablemos de integrar",
  heroCta2: "ver contrato en testnet",
  heroCta3: "probar la demo de usuario",
  heroFinePrint:
    "primitivo de crédito en vivo en testnet de stellar · sin token propio · custodia en contratos verificables",
  heroVariants: [
    {
      title: "infraestructura de crédito para tu plataforma.",
      sub: "tus usuarios tienen activos tokenizados y necesitan liquidez sin venderlos. vigente pone el límite de préstamo de cada uno según su historial on-chain, sobre contratos que cualquiera puede auditar. tú no construyes un motor de crédito: lo integras.",
    },
    {
      title: "el mismo colateral no vale lo mismo para todos.",
      sub: "un mismo ratio de colateral por activo trata igual al que nunca falló y al que llega hoy. vigente lee la reputación on-chain del prestatario y ajusta su LTV — 85%, 75% o 60% — sin que el mercado de préstamos tenga que enterarse del score.",
    },
    {
      title: "reputación de crédito, legible por cualquier contrato.",
      sub: "un badge soulbound emitido con umbral 3-de-5 verificado en cadena. tu plataforma lo lee sin pedir permiso, sin registrarse y sin token. un impago que reporte un contrato de préstamo autorizado queda grabado para siempre.",
    },
  ] as HeroVariant[],

  demoTitle: "simulador de posición",
  demoCollateral: "colateral depositado",
  demoBorrow: "préstamo disponible",
  demoRate: "tasa",
  demoNote:
    "los LTV y los cortes de score son los que hoy devuelve get_tier_ltv en el margin controller desplegado en testnet. la tasa la fija la utilización del pool; una tasa por reputación no está construida.",
  tiers: [
    { label: "nuevo · score ≥300", ltv: 0.6, rate: "tasa del pool" },
    { label: "establecido · ≥550", ltv: 0.75, rate: "tasa del pool" },
    { label: "probado · ≥800", ltv: 0.85, rate: "tasa del pool" },
  ] as TierDef[],

  strip1: "contratos verificables · testnet en vivo",
  strip2: "pool: compone sobre blend (auditado)",
  strip3: "precios: agregador sep-40 propio",
  strip4: "stellar · soroban",

  howTitle: "cómo funciona",
  howSub: "tres pasos para el usuario de tu plataforma. el colateral vive en un contrato verificable, no en tu balance ni en el nuestro.",
  steps: [
    {
      num: "01",
      title: "deposita colateral",
      body: "XLM o un bono de gobierno tokenizado (en testnet, CETES). queda bloqueado en un contrato público en stellar que cualquiera puede auditar.",
    },
    {
      num: "02",
      title: "pide prestado en stablecoins",
      body: "recibe liquidez al instante, hasta el límite que marca tu LTV. repaga a tu ritmo y recupera tu colateral al cerrar la posición.",
    },
    {
      num: "03",
      title: "tu reputación fija tu límite",
      body: "tu LTV — 60, 75 u 85 %, o ninguno bajo el tramo más bajo — depende de tu reputación en cadena. hoy se calcula con la historia de tu cuenta en stellar; lo próximo es que los préstamos pagados completos cuenten para subirla.",
    },
  ],

  diffTitle: "no es un CDP genérico",
  diffColCdp: "CDP típico",
  diffBody1:
    "en un protocolo de préstamo estándar, todos reciben el mismo trato: el mismo LTV por el mismo colateral, seas quien seas. tu historial no vale nada.",
  diffBody2:
    "vigente añade una capa de reputación sobre el pool: tu reputación en cadena decide cuánto puedes pedir contra tu colateral. la tasa, por ahora, la fija la utilización del pool.",
  diffRows: [
    { label: "LTV", cdp: "fijo, igual para todos", vig: "dinámico, por reputación" },
    { label: "tasa", cdp: "solo utilización", vig: "la del pool, por ahora" },
    { label: "tu historial", cdp: "no cuenta", vig: "es el activo central" },
    { label: "datos off-chain", cdp: "no existen", vig: "en el roadmap, con consentimiento" },
  ],

  whoTitle: "para quién es",
  segments: [
    {
      tag: "integrador · foco principal",
      title: "plataformas con usuarios que ya tienen activos",
      body: "wallets, fintechs y plataformas de RWA cuyos usuarios necesitan liquidez sin vender. tú tienes la relación con el usuario y el KYC; nosotros ponemos el motor de crédito, el límite por reputación y la custodia en contratos auditables. no hay token que adoptar ni permiso que pedir.",
    },
    {
      tag: "protocolo",
      title: "mercados de préstamo que quieren precio por riesgo",
      body: "cualquier contrato en soroban puede leer el badge de reputación y el LTV asociado, y usarlos para diferenciar condiciones. nuestro agregador sep-40 — el mismo que ocupa el slot de oráculo de nuestro pool — se publica como referencia abierta para la red.",
    },
    {
      tag: "emisor de activos tokenizados",
      title: "quien emite el bono y quiere que sirva de garantía",
      body: "en octubre, redstone contó 3.560 millones de dólares en activos del mundo real tokenizados en stellar, y solo cerca del 0,1 % funcionando como colateral; un mercado de CETES que midió tenía 100 mil dólares en USDC para prestar y 34 prestados. hay capacidad para prestar contra tu instrumento y casi nadie la usa: un tenedor anónimo tiene pocas razones para pedir prestado contra un bono que puede rescatar con el emisor a bajo costo. el crédito tiene sentido dentro de una plataforma que conoce al prestatario y le fija un límite — es nuestro caso, y todavía falta probarlo. aceptar tu bono con seguridad exige además precio continuo y controles de riesgo de emisor que casi nadie construyó. nosotros los construimos a propósito — tope por activo y por usuario exigidos al desplegar, ruta de salida con destino inmutable, y el contrato revierte antes que operar con un precio que no pudo validar.",
    },
    {
      tag: "usuario final",
      title: "quien pide el préstamo dentro de esa plataforma",
      body: "deposita colateral, recibe stablecoins y recupera todo al repagar. su límite depende de su reputación en cadena. las secciones de abajo son una demo de esa experiencia — la que verían los usuarios de una plataforma integrada.",
    },
  ],

  ppTag: "demo · experiencia del usuario final",
  ppTitle: "así se ve la evaluación de crédito para tu usuario",
  ppSub: "esta es la misma evaluación que correría dentro de una plataforma integrada, abierta acá para que la pruebes tú. responde cuatro preguntas y obtén un puntaje inicial; si conectas una wallet, además leemos tu reputación real desde el contrato en vivo.",
  ppIncome: "ingreso mensual (USD)",
  ppRemit: "remesas mensuales recibidas (USD)",
  ppExpenses: "gastos fijos mensuales (USD)",
  ppHistory: "¿has pagado créditos antes?",
  ppHistoryOpts: [
    { v: "none", label: "nunca he pedido crédito" },
    { v: "always", label: "sí, siempre a tiempo" },
    { v: "sometimes", label: "sí, con algún atraso" },
    { v: "late", label: "sí, con atrasos frecuentes" },
  ],
  ppCalc: "calcular mi puntaje",
  ppError: "ingresa al menos un ingreso o remesa mayor a cero.",
  ppPrivacy: "el cálculo ocurre en tu navegador. nada se envía ni se publica on-chain.",
  ppEmpty: "completa el formulario y calcula tu puntaje inicial. no necesitas wallet ni activos.",
  ppScoreLabel: "puntaje crediticio inicial",
  ppTierLabel: "tier de reputación",
  ppLtvLabel: "LTV estimado al depositar",
  ppNote:
    "este puntaje es una estimación local y no queda en cadena. la reputación verificada es otra: un puntaje calculado con la historia de tu cuenta y firmado 3 de 5 en tu badge; ese es el que fija tu LTV. ¿no tienes activos aún? guarda tu pasaporte como referencia: no es una oferta ni reserva condiciones.",
  ppDownload: "descargar mi pasaporte",
  ppNext: "reservar cupo en la whitelist",
  ppBadgePreview: "vista previa",
  ppBadgeVerified: "wallet leída on-chain",
  ppCapacityTitle: "conoce tu capacidad de pago on-chain",
  ppGlidepath:
    "hoy: lees tu reputación on-chain, y ella fija tu LTV. lo próximo: que los préstamos pagados completos cuenten para subirla.",
  ppLockBody:
    "conecta tu wallet o pega tu dirección de stellar y leemos tu estado en el contrato de reputación en vivo (get_score / is_defaulted — lectura permissionless, sin firma). si ya tienes badge, tu puntaje on-chain aparece junto a la estimación.",
  ppConnect: "conectar wallet",
  ppConnecting: "conectando…",
  ppConnectedAs: "conectado como {addr}",
  ppDisconnect: "desconectar",
  ppOnchainHint: "¿solo quieres leer tu badge on-chain?",
  ppFullPassport: "pasaporte crediticio completo",
  ppWalletError: "dirección inválida. una dirección de stellar empieza con G y tiene 56 caracteres.",
  ppReadError: "no pudimos leer el contrato ahora. intenta de nuevo en unos segundos.",
  ppVerify: "leer mi wallet on-chain",
  ppVerifying: "leyendo el contrato…",
  ppVerifiedTag: "leída del contrato en vivo",
  ppOnchainScore: "puntaje on-chain (badge)",
  ppOnchainNone: "sin badge aún",
  ppTiers: ["inicial", "establecido", "probado"],
  ppFile: {
    title: "VIGENTE PROTOCOL — PASAPORTE FINANCIERO (estimación inicial)",
    date: "Fecha",
    score: "Puntaje inicial",
    tier: "Tier",
    ltv: "LTV estimado al depositar colateral",
    income: "Ingreso mensual",
    remit: "Remesas mensuales",
    expenses: "Gastos fijos",
    history: "Historial declarado",
    onchain: "Puntaje on-chain (badge)",
    onchainNone: "sin badge",
    note: "Estimación generada localmente en el navegador. No constituye una oferta de crédito ni queda en cadena. Parámetros sujetos a calibración del piloto.",
  },

  trustTitle: "construido sobre infraestructura probada",
  trustSub: "no reinventamos el pool de préstamos: lo componemos sobre piezas auditadas y verificables, y añadimos la capa de reputación.",
  trustCards: [
    {
      name: "blend",
      body: "la infraestructura de pools de préstamo, auditada y en producción en stellar. el pool del piloto se compone sobre ella (patrón orbit) en lugar de reescribirla.",
    },
    {
      name: "agregador sep-40 propio",
      body: "el slot de oráculo de nuestro pool es inmutable y lo ocupa nuestro agregador, que hoy rutea a reflector y admite añadir más fuentes sin redesplegar el pool. incluye guarda de desviación contra saltos de precio anómalos.",
    },
    {
      name: "stellar · soroban",
      body: "liquidación en segundos con comisiones de fracciones de centavo. contratos inteligentes en soroban.",
    },
    {
      name: "contratos verificables",
      body: "todo el código que custodia tu reputación y tu colateral es público y verificable en el explorador. nada opaco en la ruta de confianza.",
    },
    {
      name: "primitivo en vivo",
      body: "ya corre en testnet de stellar: oráculo de umbral 3-de-5, badge de reputación, nuestro propio feed de precio sep-40 y un pool de préstamo aislado montado encima. puedes leerlo abajo, ahora.",
    },
    {
      name: "sin token propio",
      body: "sin token de gobernanza, sin emisiones infladas. el plan es vivir del crédito y no de la especulación — el módulo de comisiones es roadmap, todavía no está construido.",
    },
  ],
  liveTitle: "en vivo on-chain",
  liveReading: "leyendo…",
  liveRead: "leído del contrato ahora",
  liveThreshold: "umbral",
  liveThresholdSub: "quórum ed25519",
  liveKeys: "claves del oráculo",
  liveKeysSub: "en testnet, todas en nuestro servidor",
  liveAge: "edad mínima de cuenta",
  liveAgeSub: "control anti-sybil",
  liveContract: "contrato",
  liveContractSub: "testnet · soroban",

  wlTitle: "integra vigente o entra al piloto",
  wlSub: "si construyes una plataforma y quieres ofrecer crédito a tus usuarios, escríbenos: el primer piloto será en testnet y con pocos integradores; mainnet, solo después de una auditoría externa. si eres usuario final, deja tu correo y te avisamos cuando haya cupo en el primer pool.",
  wlPlaceholder: "tu@correo.com",
  wlCheckbox:
    "avísenme cuando pueda pre-calificar mi reputación con datos de ingreso o remesas (en el roadmap; opcional, con consentimiento, revocable).",
  wlButton: "reservar mi lugar",
  wlSubmitting: "reservando…",
  wlError: "escribe un correo válido.",
  wlPrivacy: "sin spam. solo avisos del piloto. nunca publicamos tus datos on-chain.",
  wlSuccessTitle: "listo — estás en la lista.",
  wlSuccessBody: "registramos tu interés. si quieres reforzar el contacto, también puedes enviarnos tu correo con un clic:",
  wlSuccessMail: "enviar respaldo por correo",
  wlSuccessData: "marcaste el aviso de pre-calificación: te escribiremos cuando esté disponible.",

  visionTag: "la visión",
  visionTitle: "cada vez menos colateral",
  visionBody1:
    "hoy, cada préstamo está respaldado por colateral. pero cada préstamo pagado es evidencia — y la evidencia acumulada debería valer algo.",
  visionBody2:
    "el destino es un glide-path: a medida que tu reputación se consolida, el colateral exigido baja. crédito justo para quien construye historial, aunque ningún banco lo conozca. esa es la meta — no una promesa del día 1.",
  glidePath: [
    {
      phase: "hoy",
      title: "sobre-colateralizado",
      body: "préstamos respaldados 100%+ por colateral. la reputación ajusta el LTV.",
      color: "#8BE9B0",
      border: "#8BE9B0",
    },
    {
      phase: "después",
      title: "colateral reducido",
      body: "historial probado desbloquea ratios de colateral progresivamente menores.",
      color: "#9AA3A0",
      border: "#2A2F35",
    },
    {
      phase: "destino",
      title: "crédito por reputación",
      body: "acceso a crédito justo basado en historial verificable, on-chain y off-chain.",
      color: "#6B7370",
      border: "#1C2126",
    },
  ],

  flowTitle: "proceso de entrada",
  flowSub: "de la whitelist a tu primer préstamo, en seis pasos.",
  flow: [
    { num: "01", title: "whitelist", body: "deja tu correo y reserva tu cupo del piloto.", optional: false },
    { num: "02", title: "wallet stellar", body: "crea o conecta tu wallet (p. ej. freighter).", optional: false },
    { num: "03", title: "deposita colateral", body: "XLM o un bono tokenizado quedan en el contrato.", optional: false },
    { num: "04", title: "conecta datos · roadmap", body: "ingreso o remesas, con tu consentimiento — en el roadmap, todavía no en testnet.", optional: true },
    { num: "05", title: "pide prestado", body: "recibe stablecoins hasta tu límite de LTV.", optional: false },
    { num: "06", title: "repaga", body: "paga el préstamo completo y recupera tu colateral.", optional: false },
  ],
  flowOptional: " · opcional",

  netTag: "LA RED DE REPUTACIÓN",
  netTitle: "tu historia en cadena se vuelve límite de crédito.",
  netSub: "vigente convierte la historia de una cuenta en un puntaje firmado sobre stellar: se calcula fuera de cadena, lo firman 3 de 5 llaves de oráculo (en testnet, las cinco corren en nuestro servidor), la cadena verifica las firmas y cualquier contrato puede leerlo.",
  netStats: [
    { value: "~5s", label: "liquidación en stellar" },
    { value: "<$0.01", label: "costo por transacción" },
    { value: "100%", label: "contratos verificables" },
  ],

  roadmapTitle: "roadmap",
  roadmapHere: "estamos aquí",
  roadmap: [
    {
      phase: "fase 1",
      status: "completado",
      here: false,
      title: "primitivo de crédito en testnet",
      body: "oráculo de umbral 3-de-5, badge de reputación soulbound y nuestro propio feed de precio sep-40. cada contrato verificable en el explorador.",
      accent: "#8BE9B0",
    },
    {
      phase: "fase 2",
      status: "completado",
      here: false,
      title: "pool colateralizado activo",
      body: "nuestro propio pool aislado sobre blend, con nuestro agregador sep-40 en el slot de oráculo — inmutable — ruteando a reflector. ciclo completo verificado en cadena: depósito, préstamo, repago y retiro, más la custodia probada bajo pausa adversarial. evidencia publicada en el repositorio, con hashes de transacción.",
      accent: "#8BE9B0",
    },
    {
      phase: "fase 3",
      status: "completado",
      here: false,
      title: "endurecimiento + bono tokenizado + rampa",
      body: "liquidación proporcional y tope de exposición por usuario; primer bono tokenizado (CETES) listado como colateral; la rampa de entrada del emisor corrida en su sandbox, con órdenes de CETES y del token en pesos y un swap entre ambos.",
      accent: "#8BE9B0",
    },
    {
      phase: "fase 4",
      status: "en curso",
      here: true,
      title: "testnet abierto + kit de integración",
      body: "que una plataforma lo pruebe sola: precio del colateral en testnet, alta de prueba, sdk en typescript con ejemplo y guía, y un desarrollador externo que recorra el flujo completo. y que pagar un préstamo completo suba el puntaje — y el límite, cuando cruza un tramo.",
      accent: "#E9C98B",
    },
    {
      phase: "fase 5",
      status: "después",
      here: false,
      title: "piloto con una plataforma + mainnet capado",
      body: "una plataforma con nombre integrando el motor en testnet; una auditoría externa; y recién entonces un lanzamiento capado y whitelisted en mainnet, bajo multifirma y timelock.",
      accent: "#9AA3A0",
    },
  ],

  faqTitle: "preguntas frecuentes",
  faqs: [
    {
      q: "¿es seguro?",
      a: "el pool se compone sobre blend, infraestructura auditada y en producción en stellar, y los precios llegan por nuestro agregador sep-40 que rutea a reflector. todos los contratos son públicos y verificables. dicho con honestidad: hoy el MVP está en testnet, todo préstamo colateralizado tiene riesgos (volatilidad, contratos), y nunca deposites más de lo que puedes permitirte bloquear.",
    },
    {
      q: "¿qué colateral aceptan?",
      a: "hoy, en testnet, el contrato lista XLM y CETES tokenizados (deuda del gobierno de méxico, del sandbox del emisor), más una cuota de bóveda de prueba; la deuda es en USDC de testnet. sus precios en testnet se están restableciendo: hasta entonces no se pueden abrir préstamos nuevos. la lista para un piloto se define con la plataforma que lo integre.",
    },
    {
      q: "¿qué pasa si baja el precio de mi colateral?",
      a: "tu posición tiene un factor de salud visible en todo momento. si el precio cae y te acercas al límite, puedes añadir colateral o repagar parte del préstamo. si el factor de salud cae por debajo del umbral, un liquidador puede pagar hasta la mitad de tu deuda por vez, y repetir mientras la posición siga en riesgo, llevándose colateral por lo que pagó más un 6,4 %; otro 1,6 % va al protocolo y el resto de tu colateral sigue siendo tuyo. si tu colateral vale menos que tu deuda, se lo llevan todo, la deuda queda saldada y el impago puede quedar registrado en tu badge: nunca pierdes más de lo que depositaste.",
    },
    {
      q: "¿cómo mejora mi reputación?",
      a: "hoy, tu reputación sale de la historia de tu cuenta en stellar: se calcula fuera de cadena, la firman 3 de 5 llaves de oráculo (en testnet, las cinco corren en nuestro servidor) y queda en un badge que cualquier contrato puede leer. que los préstamos pagados completos cuenten para subirla es lo próximo que construimos; conectar datos de ingreso o remesas, con tu consentimiento, está en el roadmap. mejor reputación = más LTV.",
    },
    {
      q: "¿en qué países está disponible?",
      a: "el protocolo es global por diseño: solo necesitas una wallet de stellar. los corredores del piloto (con integración de datos de ingreso/remesas) se anunciarán según la demanda de la whitelist — apúntate e indícanos desde dónde nos escribes.",
    },
    {
      q: "¿hay auditoría externa?",
      a: "no. todavía no. lo que sí hay es una revisión de seguridad interna con sus hallazgos publicados en el repositorio, incluidos los que siguen abiertos — no solo los cerrados. una auditoría externa es condición para mainnet, no algo que demos por hecho.",
    },
    {
      q: "¿quién controla las llaves de administración?",
      a: "hoy, dos cuentas de un solo firmante: una para el controller y el pool, otra para el registro de reputación. está registrado como hallazgo abierto. generar tres llaves en la misma máquina sería multifirma de utilería, así que la decisión pendiente es de custodia, no de código.",
    },
    {
      q: "¿qué pasa si el emisor del colateral lo congela o lo confisca?",
      a: "es una facultad real: los activos tokenizados regulados suelen tener clawback y revocación de trustline activos, y lo verificamos en cadena antes de listar cualquiera. significa que la confianza en el emisor no complementa la garantía: es parte de la garantía. por eso se pide compromiso contractual sobre la dirección del pool, y si no lo hay, se dice.",
    },
    {
      q: "¿qué pasa si el oráculo falla o da un precio viejo?",
      a: "la operación revierte. el agregador rechaza un precio vencido, uno no positivo o un salto por encima de la banda configurada, y el controller verifica la frescura otra vez por su cuenta. preferimos que una operación no ocurra a que ocurra con un precio que no pudimos validar.",
    },
  ],

  footContact: "contacto",
  footApp: "app",
  footPassport: "pasaporte",
  footOnePager: "one-pager",
  footOnchain: "on-chain",
  footDisclaimer:
    "vigente protocol está en testnet. nada en esta página constituye asesoría financiera. los LTV mostrados son los del contrato en testnet y pueden cambiar en un piloto; la tasa la fija la utilización del pool.",
};

export type LandingCopy = typeof es;

const en: LandingCopy = {
  navHow: "how it works",
  navWho: "who it's for",
  navTrust: "security",
  navFaq: "faq",
  navCta: "let's talk integration",
  navMenuLabel: "menu",

  heroCta: "let's talk integration",
  heroCta2: "view testnet contract",
  heroCta3: "try the end-user demo",
  heroFinePrint:
    "credit primitive live on stellar testnet · no native token · custody in verifiable contracts",
  heroVariants: [
    {
      title: "credit infrastructure for your platform.",
      sub: "your users hold tokenized assets and need liquidity without selling them. vigente prices each borrower's limit from their on-chain history, on contracts anyone can audit. you don't build a credit engine — you integrate one.",
    },
    {
      title: "the same collateral isn't worth the same for everyone.",
      sub: "one collateral ratio per asset treats a borrower who never defaulted like one who showed up today. vigente reads on-chain reputation and sets the LTV — 85%, 75% or 60% — without the lending market ever seeing the score.",
    },
    {
      title: "credit reputation any contract can read.",
      sub: "a soulbound badge issued under a 3-of-5 threshold verified on-chain. your platform reads it without permission, without registration and without a token. a default reported by an authorized lending contract is recorded for good.",
    },
  ],

  demoTitle: "position simulator",
  demoCollateral: "collateral deposited",
  demoBorrow: "available to borrow",
  demoRate: "rate",
  demoNote:
    "the LTVs and score cutoffs are what get_tier_ltv returns today on the margin controller deployed to testnet. the rate comes from pool utilization; a reputation-based rate is not built.",
  tiers: [
    { label: "new · score ≥300", ltv: 0.6, rate: "pool rate" },
    { label: "established · ≥550", ltv: 0.75, rate: "pool rate" },
    { label: "proven · ≥800", ltv: 0.85, rate: "pool rate" },
  ],

  strip1: "verifiable contracts · live testnet",
  strip2: "pool: composes on blend (audited)",
  strip3: "prices: our own sep-40 aggregator",
  strip4: "stellar · soroban",

  howTitle: "how it works",
  howSub: "three steps for your platform's user. collateral lives in a verifiable contract — not on your balance sheet, and not on ours.",
  steps: [
    {
      num: "01",
      title: "deposit collateral",
      body: "XLM or a tokenized government bond (CETES on testnet). it's locked in a public stellar contract anyone can audit.",
    },
    {
      num: "02",
      title: "borrow stablecoins",
      body: "receive liquidity instantly, up to the limit set by your LTV. repay at your own pace and reclaim your collateral when you close the position.",
    },
    {
      num: "03",
      title: "your reputation sets your limit",
      body: "your LTV — 60, 75 or 85%, or none below the lowest tier — depends on your on-chain reputation. today it is computed from your stellar account's history; the next step is making loans repaid in full count toward it.",
    },
  ],

  diffTitle: "not a generic CDP",
  diffColCdp: "typical CDP",
  diffBody1:
    "in a standard lending protocol everyone gets the same deal: the same LTV for the same collateral, whoever you are. your track record is worth nothing.",
  diffBody2:
    "vigente adds a reputation layer on top of the pool: your on-chain reputation decides how much you can borrow against your collateral. the rate, for now, comes from pool utilization.",
  diffRows: [
    { label: "LTV", cdp: "fixed, same for all", vig: "dynamic, reputation-based" },
    { label: "rate", cdp: "utilization only", vig: "the pool's, for now" },
    { label: "your history", cdp: "doesn't count", vig: "is the core asset" },
    { label: "off-chain data", cdp: "not a thing", vig: "on the roadmap, consented" },
  ],

  whoTitle: "who it's for",
  segments: [
    {
      tag: "integrator · primary focus",
      title: "platforms whose users already hold assets",
      body: "wallets, fintechs and RWA platforms whose users need liquidity without selling. you own the user relationship and the KYC; we provide the credit engine, the reputation-priced limit and custody in auditable contracts. no token to adopt, no permission to ask for.",
    },
    {
      tag: "protocol",
      title: "lending markets that want risk-priced terms",
      body: "any soroban contract can read the reputation badge and its associated LTV, and use them to differentiate terms. our sep-40 aggregator — the same one occupying our pool's oracle slot — is published as an open reference for the network.",
    },
    {
      tag: "tokenized-asset issuer",
      title: "whoever issues the bond and wants it to work as collateral",
      body: "in october, redstone counted $3.56B of tokenized real-world assets on stellar, and only about 0.1% of it working as collateral; a CETES market it tracked had $100K of USDC to lend and $34 borrowed. there is capacity to lend against your instrument and almost nobody uses it: an anonymous holder has little reason to borrow against a bond it can redeem with the issuer at little cost. credit makes sense inside a platform that knows the borrower and sets its limit — our case, still to be proven. accepting your bond safely also takes continuous pricing and issuer-risk controls almost nobody built. we built them deliberately — per-asset and per-user caps enforced at deployment, an exit route whose destination is fixed at init with no setter, and a contract that reverts rather than operate on a price it could not validate.",
    },
    {
      tag: "end user",
      title: "whoever borrows inside that platform",
      body: "deposits collateral, receives stablecoins, reclaims everything on repayment. their limit depends on their on-chain reputation. the sections below are a demo of that experience — what users of an integrated platform would see.",
    },
  ],

  ppTag: "demo · end-user experience",
  ppTitle: "this is what credit assessment looks like for your user",
  ppSub: "this is the same assessment that would run inside an integrated platform, opened up here so you can try it yourself. answer four questions for an initial score; connect a wallet and we also read your real reputation from the live contract.",
  ppIncome: "monthly income (USD)",
  ppRemit: "monthly remittances received (USD)",
  ppExpenses: "fixed monthly expenses (USD)",
  ppHistory: "have you repaid credit before?",
  ppHistoryOpts: [
    { v: "none", label: "never borrowed before" },
    { v: "always", label: "yes, always on time" },
    { v: "sometimes", label: "yes, with some delays" },
    { v: "late", label: "yes, with frequent delays" },
  ],
  ppCalc: "calculate my score",
  ppError: "enter at least one income or remittance greater than zero.",
  ppPrivacy: "the calculation happens in your browser. nothing is sent or published on-chain.",
  ppEmpty: "fill in the form and calculate your initial score. no wallet or assets needed.",
  ppScoreLabel: "initial credit score",
  ppTierLabel: "reputation tier",
  ppLtvLabel: "estimated LTV on deposit",
  ppNote:
    "this score is a local estimate and is not stored on-chain. verified reputation is separate: a score computed from your account's history and signed 3 of 5 into your badge; that is what sets your LTV. no assets yet? save your passport as a reference: it is not an offer and does not reserve terms.",
  ppDownload: "download my passport",
  ppNext: "reserve a whitelist spot",
  ppBadgePreview: "preview",
  ppBadgeVerified: "wallet read on-chain",
  ppCapacityTitle: "know your on-chain payment capacity",
  ppGlidepath:
    "today: read your on-chain reputation; it sets your LTV. next: making loans repaid in full count toward it.",
  ppLockBody:
    "connect your wallet or paste your stellar address and we read your state from the live reputation contract (get_score / is_defaulted — permissionless read, no signature). if you already hold a badge, your on-chain score appears next to the estimate.",
  ppConnect: "connect wallet",
  ppConnecting: "connecting…",
  ppConnectedAs: "connected as {addr}",
  ppDisconnect: "disconnect",
  ppOnchainHint: "just want to read your on-chain badge?",
  ppFullPassport: "full credit passport",
  ppWalletError: "invalid address. a stellar address starts with G and has 56 characters.",
  ppReadError: "we couldn't read the contract right now. try again in a few seconds.",
  ppVerify: "read my wallet on-chain",
  ppVerifying: "reading the contract…",
  ppVerifiedTag: "read from the live contract",
  ppOnchainScore: "on-chain score (badge)",
  ppOnchainNone: "no badge yet",
  ppTiers: ["new", "established", "proven"],
  ppFile: {
    title: "VIGENTE PROTOCOL — FINANCIAL PASSPORT (initial estimate)",
    date: "Date",
    score: "Initial score",
    tier: "Tier",
    ltv: "Estimated LTV on collateral deposit",
    income: "Monthly income",
    remit: "Monthly remittances",
    expenses: "Fixed expenses",
    history: "Declared history",
    onchain: "On-chain score (badge)",
    onchainNone: "no badge",
    note: "Estimate generated locally in the browser. Not a credit offer, and not stored on-chain. Parameters subject to pilot calibration.",
  },

  trustTitle: "built on proven infrastructure",
  trustSub: "we don't reinvent the lending pool: we compose over audited, verifiable pieces and add the reputation layer.",
  trustCards: [
    {
      name: "blend",
      body: "the lending-pool infrastructure, audited and in production on stellar. the pilot pool composes on top of it (orbit pattern) instead of rewriting it.",
    },
    {
      name: "our own sep-40 aggregator",
      body: "our pool's oracle slot is immutable and holds our aggregator, which today routes to reflector and can take on more sources without redeploying the pool. includes a deviation guard against anomalous price jumps.",
    },
    {
      name: "stellar · soroban",
      body: "settlement in seconds with sub-cent fees. smart contracts on soroban.",
    },
    {
      name: "verifiable contracts",
      body: "every line of code that custodies your reputation and collateral is public and verifiable in the explorer. nothing opaque in the trust path.",
    },
    {
      name: "live primitive",
      body: "it already runs on stellar testnet: 3-of-5 threshold oracle, reputation badge, our own sep-40 price feed and an isolated lending pool built on it. you can read it below, right now.",
    },
    {
      name: "no native token",
      body: "no governance token, no inflated emissions. the plan is to earn from credit, not from speculation — the fee module is roadmap, not shipped.",
    },
  ],
  liveTitle: "live on-chain",
  liveReading: "reading…",
  liveRead: "read from the contract just now",
  liveThreshold: "threshold",
  liveThresholdSub: "ed25519 quorum",
  liveKeys: "oracle keys",
  liveKeysSub: "on testnet, all on our server",
  liveAge: "wallet age floor",
  liveAgeSub: "anti-sybil gate",
  liveContract: "contract",
  liveContractSub: "testnet · soroban",

  wlTitle: "integrate vigente or join the pilot",
  wlSub: "if you're building a platform and want to offer credit to your users, get in touch: the first pilot will run on testnet, with a few integrators; mainnet comes only after an external audit. if you're an end user, leave your email and we'll tell you when there's room in the first pool.",
  wlPlaceholder: "you@email.com",
  wlCheckbox:
    "tell me when i can pre-qualify my reputation with income or remittance data (on the roadmap; optional, consented, revocable).",
  wlButton: "reserve my spot",
  wlSubmitting: "reserving…",
  wlError: "please enter a valid email.",
  wlPrivacy: "no spam. pilot updates only. we never publish your data on-chain.",
  wlSuccessTitle: "done — you're on the list.",
  wlSuccessBody: "we registered your interest. if you want a manual backup, you can also send us your email with one click:",
  wlSuccessMail: "send email backup",
  wlSuccessData: "you asked to hear about reputation pre-qualification: we'll write when it's available.",

  visionTag: "the vision",
  visionTitle: "less collateral over time",
  visionBody1:
    "today, every loan is backed by collateral. but every repaid loan is evidence — and accumulated evidence should be worth something.",
  visionBody2:
    "the destination is a glide-path: as your reputation consolidates, the required collateral goes down. fair credit for anyone who builds a track record, even if no bank knows them. that's the goal — not a day-1 promise.",
  glidePath: [
    {
      phase: "today",
      title: "over-collateralized",
      body: "loans backed 100%+ by collateral. reputation adjusts the LTV.",
      color: "#8BE9B0",
      border: "#8BE9B0",
    },
    {
      phase: "next",
      title: "reduced collateral",
      body: "proven history unlocks progressively lower collateral ratios.",
      color: "#9AA3A0",
      border: "#2A2F35",
    },
    {
      phase: "destination",
      title: "reputation-based credit",
      body: "access to fair credit based on verifiable history, on-chain and off-chain.",
      color: "#6B7370",
      border: "#1C2126",
    },
  ],

  flowTitle: "getting started",
  flowSub: "from whitelist to your first loan, in six steps.",
  flow: [
    { num: "01", title: "whitelist", body: "leave your email and reserve your pilot spot.", optional: false },
    { num: "02", title: "stellar wallet", body: "create or connect your wallet (e.g. freighter).", optional: false },
    { num: "03", title: "deposit collateral", body: "XLM or a tokenized bond is locked in the contract.", optional: false },
    { num: "04", title: "connect data · roadmap", body: "income or remittance data, with your consent — on the roadmap, not on testnet yet.", optional: true },
    { num: "05", title: "borrow", body: "receive stablecoins up to your LTV limit.", optional: false },
    { num: "06", title: "repay", body: "pay the loan in full and reclaim your collateral.", optional: false },
  ],
  flowOptional: " · optional",

  netTag: "THE REPUTATION NETWORK",
  netTitle: "your on-chain history becomes a credit limit.",
  netSub: "vigente turns an account's history into a signed score on stellar: it is computed off-chain, 3 of 5 oracle keys sign it (on testnet, all five run on our server), the chain checks the signatures, and any contract can read it.",
  netStats: [
    { value: "~5s", label: "settlement on stellar" },
    { value: "<$0.01", label: "cost per transaction" },
    { value: "100%", label: "verifiable contracts" },
  ],

  roadmapTitle: "roadmap",
  roadmapHere: "we are here",
  roadmap: [
    {
      phase: "phase 1",
      status: "done",
      here: false,
      title: "credit primitive on testnet",
      body: "3-of-5 threshold oracle, soulbound reputation badge and our own sep-40 price feed. every contract verifiable in the explorer.",
      accent: "#8BE9B0",
    },
    {
      phase: "phase 2",
      status: "done",
      here: false,
      title: "collateralized pool live",
      body: "our own isolated pool on blend, with our sep-40 aggregator in the oracle slot — immutable — routing to reflector. full cycle verified on-chain: deposit, borrow, repay and withdraw, plus custody proven under an adversarial pause. evidence published in the repository, with transaction hashes.",
      accent: "#8BE9B0",
    },
    {
      phase: "phase 3",
      status: "done",
      here: false,
      title: "hardening + tokenized bond + ramp",
      body: "proportional liquidation and a per-user exposure cap; the first tokenized bond (CETES) listed as collateral; the issuer's on-ramp run in its sandbox, with CETES and peso-token orders and a swap between them.",
      accent: "#8BE9B0",
    },
    {
      phase: "phase 4",
      status: "in progress",
      here: true,
      title: "open testnet + integration kit",
      body: "so that a platform can try it on its own: collateral pricing on testnet, test onboarding, a typescript sdk with an example and a guide, and an outside developer who goes through the full flow. and so that a loan repaid in full raises the score — and the limit, when it crosses a tier.",
      accent: "#E9C98B",
    },
    {
      phase: "phase 5",
      status: "after that",
      here: false,
      title: "a pilot platform + capped mainnet",
      body: "a named platform integrating the engine on testnet; an external audit; and only then a capped, whitelisted mainnet launch under multisig and timelock.",
      accent: "#9AA3A0",
    },
  ],

  faqTitle: "frequently asked questions",
  faqs: [
    {
      q: "is it safe?",
      a: "the pool composes on blend, audited infrastructure in production on stellar, and prices arrive through our own sep-40 aggregator routing to reflector. all contracts are public and verifiable. honestly stated: the MVP is on testnet today, every collateralized loan carries risk (volatility, smart contracts), and you should never deposit more than you can afford to lock.",
    },
    {
      q: "what collateral do you accept?",
      a: "today, on testnet, the contract lists XLM and tokenized CETES (Mexican government debt, from the issuer's sandbox), plus a test vault share; the debt is in testnet USDC. their testnet prices are being restored: until then, no new loans can be opened. the list for a pilot is set with the platform that integrates it.",
    },
    {
      q: "what if my collateral's price drops?",
      a: "your position has a health factor visible at all times. if the price falls and you approach the limit, you can add collateral or repay part of the loan. if the health factor drops below the threshold, a liquidator can repay up to half of your debt at a time, and again while the position is still unhealthy, taking collateral worth what they repaid plus 6.4%; another 1.6% goes to the protocol, and the rest of your collateral stays yours. if your collateral is worth less than your debt, all of it is taken, the debt is cleared and the default may be recorded on your badge: you never lose more than you deposited.",
    },
    {
      q: "how does my reputation improve?",
      a: "today, your reputation comes from your stellar account's history: it is computed off-chain, 3 of 5 oracle keys sign it (on testnet, all five run on our server), and it lives in a badge any contract can read. making loans repaid in full count toward it is what we build next; connecting income or remittance data, with your consent, is on the roadmap. better reputation = higher LTV.",
    },
    {
      q: "which countries is it available in?",
      a: "the protocol is global by design: you only need a stellar wallet. pilot corridors (with income/remittance data integration) will be announced based on whitelist demand — sign up and tell us where you're writing from.",
    },
    {
      q: "has it been audited externally?",
      a: "no. not yet. what does exist is an internal security review with its findings published in the repository — including the ones still open, not only the closed ones. an external audit is a condition for mainnet, not something we assume away.",
    },
    {
      q: "who controls the admin keys?",
      a: "today, two single-signer accounts: one for the controller and pool, one for the reputation registry. it is recorded as an open finding. generating three keys on the same machine would be multisig theatre, so the pending decision is about custody, not code.",
    },
    {
      q: "what if the collateral issuer freezes or claws back the token?",
      a: "it is a real power: regulated tokenized assets typically have clawback and trustline revocation enabled, and we verify this on-chain before listing any of them. it means trust in the issuer does not complement the collateral — it is part of the collateral. that is why we ask for a contractual commitment covering the pool address, and say so plainly when there isn't one.",
    },
    {
      q: "what if the oracle fails or returns a stale price?",
      a: "the operation reverts. the aggregator rejects a stale price, a non-positive one, or a jump beyond the configured band, and the controller checks freshness again independently. we would rather an operation not happen than happen on a price we could not validate.",
    },
  ],

  footContact: "contact",
  footApp: "app",
  footPassport: "passport",
  footOnePager: "one-pager",
  footOnchain: "on-chain",
  footDisclaimer:
    "vigente protocol is on testnet. nothing on this page is financial advice. the LTVs shown are the testnet contract's and may change in a pilot; the rate comes from pool utilization.",
};

export const COPY: Record<Lang, LandingCopy> = { es, en };
