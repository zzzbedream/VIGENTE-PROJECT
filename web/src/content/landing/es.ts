import type { LandingCopy } from "./types";

export const es: LandingCopy = {
  meta: {
    title: "Vigente Protocol · Crédito en dólares contra bonos digitales",
    description:
      "Motor de préstamos sobre la red Stellar para fintechs, billeteras digitales y tesorerías de América Latina. En red de pruebas, sin auditoría externa.",
  },
  a11y: {
    skip: "Saltar al contenido",
    languages: "Idioma",
    theme: "Cambiar entre modo claro y oscuro",
    home: "Vigente Protocol, inicio",
    newTab: "se abre en otra pestaña",
  },
  cta: { full: "Pedir conversación de 20 minutos", short: "Conversar 20 min" },
  hero: {
    status: "En red de pruebas · Sin auditoría externa · No abierto al público",
    title: "Crédito en dólares contra bonos digitales para tu plataforma.",
    lead: "Motor de préstamos sobre la red Stellar. Tus clientes dejan bonos de gobierno en garantía, reciben dólares digitales por unos días y recuperan sus bonos al pagar.",
    audience:
      "Hecho para fintechs, billeteras digitales, tesorerías y operadores de pagos de América Latina. No es una aplicación para personas.",
    evidence: "Ver la evidencia",
  },
  when: {
    title: "Tu cliente necesita dólares por unos días, no vender sus bonos",
    body: "Una empresa que opera contigo mantiene su caja en bonos de gobierno digitales (hoy, CETES de México) y necesita dólares para un pago de pocos días. Vender el bono significa cambiar de moneda dos veces: al salir y al volver. Con Vigente lo deja en garantía, recibe dólares digitales (USDC, una moneda digital atada al dólar) y lo recupera al pagar.",
    figures: [
      { value: "US$ 3.560 M", label: "en activos reales digitales sobre Stellar" },
      { value: "~0,1 %", label: "trabajaba como garantía de crédito" },
    ],
    scale: "A escala: la barra es el total; la marca, ese 0,1 %.",
    source: { label: "Informe de RedStone, octubre de 2026", proof: "report" },
  },
  moments: {
    title: "Cuatro momentos bajo reglas públicas",
    intro:
      "La garantía queda en un contrato público sobre Stellar: un programa abierto que cualquiera puede revisar. Vigente no guarda los fondos de tus clientes ni presta dinero propio.",
    steps: [
      {
        title: "Depósito",
        body: "Tu cliente entrega el bono digital al contrato como garantía.",
        links: [{ label: "Ver depósito de 2.000 CETES", proof: "deposit" }],
      },
      {
        title: "Lectura",
        body: "El contrato lee el puntaje de la cuenta, calculado con su historial en Stellar, y fija su límite: 60 %, 75 % u 85 % del valor de la garantía.",
        links: [],
      },
      {
        title: "Préstamo activo",
        body: "El contrato entrega dólares digitales (USDC) desde el fondo y retiene la garantía.",
        links: [{ label: "Ver préstamo de 70 USDC", proof: "loan" }],
      },
      {
        title: "Pago y retiro",
        body: "Al devolver los dólares, la deuda se cierra y tu cliente retira su garantía. Pagar todavía no sube la reputación.",
        links: [
          { label: "Ver pago", proof: "repayment" },
          { label: "Ver retiro", proof: "withdrawal" },
        ],
      },
    ],
    note: "Son transacciones de la red de pruebas, con CETES y USDC de prueba.",
  },
  limit: {
    title: "El límite sigue al prestatario, no solo al bono",
    body: "Con la misma garantía, cada cuenta obtiene un límite distinto según su puntaje, de 0 a 1.000. Cambiar estos tramos exige 48 horas de aviso en la cadena.",
    example: "Ejemplo con US$ 100.000 en CETES digitales",
    score: "Puntaje de la cuenta",
    tiers: [
      { range: "Menos de 300", limit: "Sin crédito" },
      { range: "300 a 549", limit: "Hasta 60 %" },
      { range: "550 a 799", limit: "Hasta 75 %" },
      { range: "800 a 1.000", limit: "Hasta 85 %" },
    ],
    active: "Activo",
    loan: "Cuánto pide tu cliente",
    of: "de",
    drop: "Cuánto baja el bono en dólares",
    health: "Salud del préstamo",
    limitMark: "límite 100",
    states: {
      none: "Sin préstamo",
      healthy: "Sano",
      near: "Cerca del límite",
      liquidatable: "Liquidable",
    },
    falls:
      "Si el bono vale menos en dólares, por ejemplo porque el peso se debilita, la salud baja. Con menos de 100, el préstamo se puede liquidar.",
    liquidation: {
      q: "¿Cuánto cuesta una liquidación?",
      a: "Cualquier tercero puede pagar hasta la mitad de la deuda por vez y recibir garantía por ese valor más un 6,4 %. A tu cliente le cuesta un 8 %: el 1,6 % restante queda en el protocolo.",
    },
    proof: { label: "Ver la prueba de los tramos, 85 a 75", proof: "tiers" },
  },
  evidence: {
    title: "Lo que ya puedes comprobar y lo que todavía falta",
    doneTitle: "Comprobado en la red de pruebas",
    done: [
      {
        title: "Retiro con el contrato en pausa.",
        body: "Pausamos el contrato y, veinte segundos después, el usuario retiró igual sus 800 XLM restantes.",
        links: [
          { label: "Ver pausa", proof: "pause" },
          { label: "Ver retiro", proof: "pausedWithdrawal" },
        ],
      },
      {
        title: "Revisión interna publicada.",
        body: "Los hallazgos, cerrados y abiertos, están en el repositorio.",
        links: [{ label: "Leer la revisión", proof: "review" }],
      },
      {
        title: "Tramos exactos.",
        body: "Dos cuentas con la misma garantía obtuvieron límites en la proporción 85 a 75.",
        links: [{ label: "Ver las transacciones", proof: "tiers" }],
      },
    ],
    missingTitle: "Lo que todavía falta",
    missing: [
      "Una auditoría externa de seguridad.",
      "Una fecha para la red principal: no la hay.",
      "Usuarios externos, y una plataforma que confirme que lo necesita.",
      "Cobrar interés al prestatario: hoy el contrato registra solo el capital.",
      "Oráculos independientes: hoy el puntaje lo calcula y firma nuestro propio servicio.",
    ],
  },
  pilot: {
    title: "Qué pone tu plataforma y qué pone Vigente",
    sides: [
      {
        title: "Tu plataforma",
        body: "La relación con tus clientes, la verificación de identidad, la interfaz dentro de tu producto y los bonos o cuentas que quieran probar.",
      },
      {
        title: "Vigente Protocol",
        body: "Los contratos en la red de pruebas, la documentación técnica y el trabajo directo de quienes los escriben.",
      },
    ],
    stepsTitle: "Cómo sería un piloto en la red de pruebas",
    steps: [
      { title: "Conversación de 20 minutos", body: "Vemos si calza con tus clientes." },
      {
        title: "Prueba guiada",
        body: "Recorremos depósito, límite, préstamo y retiro con cuentas de prueba.",
      },
      {
        title: "Decisión conjunta",
        body: "Escribimos qué falta antes de mover dinero real, empezando por una auditoría externa.",
      },
    ],
  },
  contact: {
    title: "Pedir una conversación de 20 minutos",
    body: "Vemos juntos si el motor les sirve a tus clientes. Te respondemos por correo.",
    who: {
      title: "Quiénes somos",
      body: "Dos personas construyen Vigente desde Chile. Hablas directo con quienes escriben el contrato.",
    },
    faq: [
      {
        q: "¿Se puede pedir un préstamo hoy?",
        a: "No. Está en la red de pruebas y solo coordinamos evaluaciones con plataformas.",
      },
      {
        q: "¿Qué tasa paga mi cliente?",
        a: "Hoy, ninguna: el contrato aún no le cobra interés al prestatario. Está por construir.",
      },
      {
        q: "¿Pagar a tiempo mejora el límite?",
        a: "Todavía no. El límite sale del historial de la cuenta en Stellar.",
      },
      {
        q: "¿Lo auditó una firma externa?",
        a: "No. Publicamos nuestra revisión interna, con los hallazgos abiertos, y no habrá uso real sin una auditoría externa.",
      },
    ],
    form: {
      name: "Nombre",
      company: "Empresa o plataforma",
      email: "Correo de trabajo",
      assets: "¿Qué activos tienen hoy tus clientes? (opcional)",
      assetsHint: "Por ejemplo: CETES digitales, tesorería en USDC, cuentas en Stellar.",
      privacy: "Usamos estos datos solo para responderte. Para borrarlos, escríbenos.",
      sending: "Enviando solicitud…",
      sent: "Recibimos tu solicitud. Te escribiremos por correo para coordinar la conversación.",
      failed:
        "No pudimos enviar tu mensaje. Lo que escribiste sigue aquí: intenta de nuevo o escríbenos a",
      errors: {
        name: "Escribe tu nombre.",
        company: "Escribe el nombre de tu empresa o plataforma.",
        email: "Escribe un correo válido, como nombre@empresa.com.",
      },
    },
  },
  footer: {
    contract: "Contrato en la red de pruebas",
    privacy: "Sin cookies: contamos visitas y clics sin guardar datos personales.",
    disclaimer:
      "Este es un proyecto independiente, no afiliado, patrocinado ni respaldado por la Stellar Development Foundation.",
  },
};
