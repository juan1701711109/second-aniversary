import { MESSAGE_AUTHORS, SLIDE_THEMES, SLIDE_TYPES } from '../constants/slideTypes'
import { getDaysBetween } from '../utils/dateUtils'

export const RELATIONSHIP_START_DATE = new Date('2024-12-05T00:00:00')

export const START_SCREEN_CONTENT = {
  eyebrow: 'Nuestro Rewind',
  title: 'Dos años de nosotros',
  hint: 'Sube el volumen y toca para empezar 🎧'
}

export const STORY_SLIDES = [
  {
    id: 'intro',
    type: SLIDE_TYPES.INTRO,
    theme: SLIDE_THEMES.NIGHT,
    eyebrow: 'Nuestro Rewind',
    title: 'Dos años de nosotros',
    subtitle: 'Toca para avanzar. Mantén presionado para pausar.'
  },
  {
    id: 'days-together',
    type: SLIDE_TYPES.STAT,
    theme: SLIDE_THEMES.ROSE,
    eyebrow: 'Hasta hoy llevamos',
    value: getDaysBetween(RELATIONSHIP_START_DATE),
    unit: 'días juntos',
    caption: 'Y todavía me gusta más cada uno.'
  },
  {
    id: 'first-photo',
    type: SLIDE_TYPES.PHOTO,
    theme: SLIDE_THEMES.SUNSET,
    photo: '/photos/01.jpg',
    eyebrow: 'Donde todo empezó',
    caption: 'Nuestra primera foto juntos',
    date: 'Diciembre 2024'
  },
  {
    id: 'first-messages',
    type: SLIDE_TYPES.MESSAGES,
    theme: SLIDE_THEMES.OCEAN,
    eyebrow: 'Los primeros mensajes',
    messages: [
      { author: MESSAGE_AUTHORS.PARTNER, text: 'Hola, ¿ya llegaste?' },
      { author: MESSAGE_AUTHORS.ME, text: 'Sí, y no puedo dejar de sonreír' },
      { author: MESSAGE_AUTHORS.PARTNER, text: 'Yo tampoco 🙈' }
    ]
  },
  {
    id: 'trips',
    type: SLIDE_TYPES.STAT,
    theme: SLIDE_THEMES.GOLD,
    eyebrow: 'Juntos descubrimos',
    value: 12,
    unit: 'lugares nuevos',
    caption: 'Y los que nos faltan.'
  },
  {
    id: 'favorite-photo',
    type: SLIDE_TYPES.PHOTO,
    theme: SLIDE_THEMES.ROSE,
    photo: '/photos/02.jpg',
    eyebrow: 'Mi favorita',
    caption: 'Ese día no quería que terminara',
    date: 'Verano 2025'
  },
  {
    id: 'favorite-messages',
    type: SLIDE_TYPES.MESSAGES,
    theme: SLIDE_THEMES.NIGHT,
    eyebrow: 'Mensajes que guardo',
    messages: [
      { author: MESSAGE_AUTHORS.ME, text: 'Gracias por estar siempre' },
      { author: MESSAGE_AUTHORS.PARTNER, text: 'Contigo todo es más fácil' },
      { author: MESSAGE_AUTHORS.ME, text: 'Te amo ❤️' },
      { author: MESSAGE_AUTHORS.PARTNER, text: 'Yo más' }
    ]
  },
  {
    id: 'outro',
    type: SLIDE_TYPES.OUTRO,
    theme: SLIDE_THEMES.SUNSET,
    title: 'Feliz aniversario',
    text: 'Gracias por estos dos años. Vamos por muchos más.'
  },
  {
    id: 'next-destination',
    type: SLIDE_TYPES.SCRATCH,
    theme: SLIDE_THEMES.NIGHT,
    eyebrow: 'Una última sorpresa',
    title: 'Nuestro próximo destino',
    hint: 'Rasca con el dedo para descubrirlo 👆',
    prize: {
      emoji: '✈️',
      label: 'Escribe aquí el destino',
      caption: 'Prepara las maletas 🧳'
    },
    actionLabel: 'Volver a verlo'
  }
]
