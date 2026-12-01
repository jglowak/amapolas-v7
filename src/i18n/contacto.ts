// Página /contacto (reemplaza al mail del footer: "Escribinos"). El mail no se muestra para evitar spam;
// los mensajes llegan a info@amapolas.org por el formulario (worker/index.js, form "contacto").
const es = {
  meta: {
    title: 'Contacto · Amapolas, cooperativa de vivienda en Bariloche',
    description: 'Escribile a la Cooperativa de Vivienda Amapolas: consultas, alianzas, donaciones o prensa. Respondemos desde Bariloche, Patagonia Argentina.',
    crumb: 'Contacto',
  },
  hero: {
    home: 'Inicio', here: 'Contacto',
    title: 'Escribinos',
    subtitle: 'Si querés sumarte, acompañar el proyecto o simplemente conocernos, dejanos tu mensaje y te respondemos a la brevedad.',
  },
  info: {
    eyebrow: 'Contacto',
    title: ['Hablemos'],
    desc: 'Completá el formulario o escribinos por nuestros canales. Si tu consulta es de prensa, en Acciones y Prensa tenés un formulario y un kit para medios.',
    whatsapp: 'WhatsApp',
    lugar: 'Bariloche, Río Negro, Patagonia Argentina',
    prensa: 'Consultas de prensa →',
  },
  form: {
    nombre: 'Nombre', nombrePh: 'Tu nombre',
    email: 'Email', emailPh: 'tu@email.com',
    mensaje: 'Mensaje', mensajePh: 'Contanos en qué podemos ayudarte...',
    enviar: 'Enviar mensaje', subject: 'Mensaje desde la web',
  },
  ok: ['¡Mensaje enviado!', 'Gracias por escribirnos. Te respondemos a la brevedad.'],
};

const en: typeof es = {
  meta: {
    title: 'Contact · Amapolas, housing cooperative in Bariloche',
    description: 'Write to the Amapolas Housing Cooperative: questions, partnerships, donations or press. We reply from Bariloche, Argentine Patagonia.',
    crumb: 'Contact',
  },
  hero: {
    home: 'Home', here: 'Contact',
    title: 'Write to us',
    subtitle: 'If you want to join, support the project or simply get to know us, leave us a message and we will get back to you soon.',
  },
  info: {
    eyebrow: 'Contact',
    title: ['Let’s talk'],
    desc: 'Fill in the form or reach us through our channels. For press inquiries, Actions and Press has a dedicated form and a media kit.',
    whatsapp: 'WhatsApp',
    lugar: 'Bariloche, Río Negro, Argentine Patagonia',
    prensa: 'Press inquiries →',
  },
  form: {
    nombre: 'Name', nombrePh: 'Your name',
    email: 'Email', emailPh: 'you@email.com',
    mensaje: 'Message', mensajePh: 'Tell us how we can help...',
    enviar: 'Send message', subject: 'Message from the website',
  },
  ok: ['Message sent!', 'Thank you for writing to us. We will get back to you soon.'],
};

export const contacto = { es, en };
