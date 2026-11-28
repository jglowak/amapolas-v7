// Textos de /donar y del cuadro de donación completo. ES: docs/correcciones.md; EN: borrador.
// Mercado Pago: los montos en pesos los define la cooperativa (no se inventan acá).
export const donar = {
  es: {
    meta: {
      title: 'Doná a Amapolas · Ayudanos a comprar el terreno del barrio',
      description: 'Doná a la Cooperativa de Vivienda Amapolas (INAES N°63884): aportes únicos o mensuales por Donorbox desde cualquier país o por Mercado Pago desde Argentina, para adquirir el terreno del barrio.',
      crumb: 'Donar',
    },
    hero: {
      eyebrow: 'Donaciones · Matrícula INAES N°63884',
      title: 'Ayudanos a comprar el terreno',
      body: 'Elegí cómo aportar: desde cualquier país con Donorbox o desde Argentina con Mercado Pago. Aportes únicos o mensuales.',
    },
    left: {
      eyebrow: 'Tu aporte importa',
      title: ['Nuestro barrio', 'necesita su tierra'],
      body: [
        'Estamos construyendo Amapolas, un barrio cooperativo de viviendas. Para hacerlo realidad, necesitamos dar el primer gran paso: adquirir el terreno.',
        'Cada aporte nos acerca al territorio que hará posible nuestro barrio.',
      ],
      impacts: [
        ['USD 35', 'Un aporte para sumar a nuestro fondo colectivo.'],
        ['USD 100', 'Un aporte para acercarnos a nuestro territorio.'],
        ['USD 500', 'Un aporte para hacer posible el primer paso de Amapolas.'],
      ],
      // [frase destacada, texto sobre aportes mensuales] (doc 27/11)
      closing: ['Elegí el monto que quieras aportar.', 'También podés colaborar todos los meses: los aportes recurrentes nos permiten sostener una campaña de largo plazo y avanzar de manera colectiva hacia la adquisición del terreno.'],
    },
    box: {
      secure: 'Donaciones seguras y trazables · Matrícula INAES N°63884',
    },
    otras: { text: '¿Querés acompañar de otra forma?', link: 'Conocé otras formas de colaborar →' },
  },
  en: {
    meta: {
      title: 'Donate to Amapolas · Help us buy the land for our neighborhood',
      description: 'Donate to the Amapolas Housing Cooperative (INAES No. 63884): one-time or monthly gifts via Donorbox from any country, or via Mercado Pago from Argentina, to acquire the land for the neighborhood.',
      crumb: 'Donate',
    },
    hero: {
      eyebrow: 'Donations · INAES Registration No. 63884',
      title: 'Help us buy the land',
      body: 'Choose how to give: from any country with Donorbox or from Argentina with Mercado Pago. One-time or monthly gifts.',
    },
    left: {
      eyebrow: 'Your support matters',
      title: ['Our neighborhood', 'needs its land'],
      body: [
        'We are building Amapolas, a cooperative housing neighborhood. To make it real, we need to take the first big step: acquiring the land.',
        'Every contribution brings us closer to the land that will make our neighborhood possible.',
      ],
      impacts: [
        ['USD 35', 'A contribution to our collective fund.'],
        ['USD 100', 'A contribution that brings us closer to our land.'],
        ['USD 500', 'A contribution that makes Amapolas’ first step possible.'],
      ],
      closing: ['Choose the amount you want to give.', 'You can also give every month: recurring donations let us sustain a long-term campaign and move collectively toward acquiring the land.'],
    },
    box: {
      secure: 'Secure, traceable donations · INAES Registration No. 63884',
    },
    otras: { text: 'Want to support us in another way?', link: 'See other ways to get involved →' },
  },
} as const;
