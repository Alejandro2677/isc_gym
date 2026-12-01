// ─────────────────────────────────────────────────────────────
// Todos los datos del gimnasio en un solo sitio.
// Cambia aquí precios, horarios, clases o promos y la web se actualiza.
// ─────────────────────────────────────────────────────────────

export const gym = {
  nombre: 'ISC GYM',
  lema: 'El secreto es…',
  lemaDestacado: '¡Comenzar!',
  descripcion:
    'Especialistas en cambio físico, entrenamiento de fuerza y clases dirigidas. Entrenamiento personalizado según tus objetivos y una app adaptada a cada atleta.',
  whatsapp: 'https://wa.link/ntnv7i',
  instagram: 'https://www.instagram.com/isc.gym',
  instagramUser: '@isc.gym',
  direccion: ['Av. Astudillo, 77', '30890 Puerto Lumbreras, Murcia'],
  mapsEmbed:
    'https://www.google.com/maps?q=Gimnasio+ISC,+Av.+Astudillo+77,+30890+Puerto+Lumbreras&output=embed',
  mapsLink:
    'https://www.google.com/maps/search/?api=1&query=Gimnasio+ISC+Av.+Astudillo+77+Puerto+Lumbreras',
}

export const stats = [
  { valor: '4,8★', texto: '29 reseñas en Google' },
  { valor: '+8K', texto: 'seguidores en Instagram' },
  { valor: '6–23H', texto: 'de lunes a viernes' },
]

export const disciplinas = ['Fuerza', 'HIIT', 'Funcional', 'Body Pump', 'Spinning', 'Pilates', 'No faltar.']

export const servicios = [
  {
    titulo: 'Personalizado',
    texto: 'Un plan según tus objetivos: perder grasa, ganar músculo o rendir más. Te guiamos desde el primer día.',
  },
  {
    titulo: 'App para cada atleta',
    texto: 'Tus rutinas y tu progreso siempre en el móvil, adaptados a tu nivel.',
  },
  {
    titulo: 'Clases grupales',
    texto: 'HIIT, Funcional, Body Pump, Spinning y Pilates. Actividades dirigidas a partir de las 19:30.',
  },
  {
    titulo: 'Sala de fuerza',
    texto: 'Máquinas guiadas, peso libre y zona de entrenamiento para trabajar con seguridad.',
  },
]

export const clasesTipos = ['HIIT', 'Funcional', 'Body Pump', 'Spinning', 'Pilates']

// Tarjeta "ticket" de la sección Clases (como sus posts de Instagram)
export const ticket = {
  dia: 'Lunes',
  bloques: [
    { nombre: 'Spinning', hora: '19:15–20:15' },
    { nombre: 'Pilates', hora: '20:15–21:15' },
  ],
}

export const horario = [
  { dias: 'Lunes – Viernes', horas: '06:00 – 23:00' },
  { dias: 'Sábado, domingo y festivos', horas: '08:00 – 20:00' },
  { dias: 'Actividades dirigidas', horas: 'desde 19:30', destacado: true },
]

export const sauna = { visible: true, estado: 'Próximamente' }

// ⚠️ Rellena los [PRECIO] con las tarifas reales del gimnasio.
export const tarifas = [
  {
    nombre: 'Mensual',
    precio: '[PRECIO] €',
    sufijo: '/mes',
    texto: 'Sala + clases dirigidas + app.',
    cta: 'Apúntate',
  },
  {
    nombre: 'Misión: los tres a ISC',
    etiqueta: 'Promo jóvenes · 16–21 años',
    precio: '25 €',
    sufijo: '/mes cada uno',
    texto: 'Durante 3 meses, viniendo en grupo de tres. Solo nuevos socios.',
    cta: 'Escríbenos',
    destacada: true,
    activa: true, // ⚠️ Promo válida hasta el 30/11: cambia a false o sustitúyela
  },
  {
    nombre: 'Entrenamiento personal',
    precio: '[PRECIO] €',
    texto: 'Sesiones 1 a 1 para un cambio físico real.',
    cta: 'Pide información',
  },
]
