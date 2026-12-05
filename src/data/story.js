import {
  MESSAGE_AUTHORS,
  PHOTO_FRAME_SHAPES,
  SLIDE_THEMES,
  SLIDE_TYPES
} from '../constants/slideTypes'
import { getDaysBetween } from '../utils/dateUtils'

export const RELATIONSHIP_START_DATE = new Date('2024-12-05T00:00:00')

export const START_SCREEN_CONTENT = {
  eyebrow: 'Un recorrido por',
  title: 'Dos años de nosotros',
  hint: 'Sube el volumen y toca para empezar 🎧'
}

export const STORY_SLIDES = [
  {
    id: 'intro',
    type: SLIDE_TYPES.INTRO,
    theme: SLIDE_THEMES.NIGHT,
    eyebrow: 'Un recorrido por',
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
    eyebrow: 'Donde todo comenzó',
    caption: 'Nuestra primera chocoaventura'
  },
  {
    id: 'first-gift',
    type: SLIDE_TYPES.PHOTO,
    theme: SLIDE_THEMES.OCEAN,
    photo: '/photos/02.jpg',
    caption: 'El primer regalito que me diste en nuestra primera salida juntos'
  },
  {
    id: 'moments-and-places',
    type: SLIDE_TYPES.TEXT,
    theme: SLIDE_THEMES.GOLD,
    duration: 9000,
    lines: [
      'Hemos vivido muchos momentos juntos y conocido muchos lugares,',
      'pero son pocos para todo lo que quiero vivir a tu lado.'
    ]
  },
  {
    id: 'glamping',
    type: SLIDE_TYPES.PHOTO,
    theme: SLIDE_THEMES.ROSE,
    photo: '/photos/03.jpg',
    frameShape: PHOTO_FRAME_SHAPES.SQUARE,
    caption: 'Este glamping lo disfruté muchísimo y me enamoré mucho más de ti'
  },
  {
    id: 'official-day',
    type: SLIDE_TYPES.PHOTO_PAIR,
    theme: SLIDE_THEMES.NIGHT,
    photos: ['/photos/room-hearts.jpg', '/photos/selfie-hearts.jpg'],
    caption: 'El día que se oficializó todo',
    subtitle: 'Ese día taba muy nervioso'
  },
  {
    id: 'new-year-lights',
    type: SLIDE_TYPES.PHOTO,
    theme: SLIDE_THEMES.GOLD,
    photo: '/photos/new-year-lights.jpg',
    caption: 'Nuestro primer Año nuevo juntos y viendo las lucesitas en Medellin'
  },
  {
    id: 'second-glamping',
    type: SLIDE_TYPES.PHOTO_PAIR,
    theme: SLIDE_THEMES.OCEAN,
    photos: ['/photos/glamping-2-selfie.jpg', '/photos/glamping-2-breakfast.jpg'],
    caption: 'Otro glampinsito, el pior de todos jaja'
  },
  {
    id: 'chipre-sunsets',
    type: SLIDE_TYPES.PHOTO_PAIR,
    theme: SLIDE_THEMES.SUNSET,
    photos: ['/photos/chipre-sunset-selfie.jpg', '/photos/chipre-sunset-sky.jpg'],
    caption: 'Una de nuestras tantas idas a Chipre a ver atardeceres,',
    subtitle: 'nunca me cansare de esto ❤️'
  },
  {
    id: 'birthdays',
    type: SLIDE_TYPES.PHOTO_COLLAGE,
    theme: SLIDE_THEMES.GOLD,
    columns: [['/photos/birthday-friends.jpg'], ['/photos/birthday-dinner.jpg']],
    banner: '/photos/birthday-glamping-voucher.jpg',
    caption:
      'Guardo en un rincón muy especial de mi corazón los cumpleaños que me has celebrado incluso siendo amigos'
  },
  {
    id: 'norcasia',
    type: SLIDE_TYPES.PHOTO_COLLAGE,
    theme: SLIDE_THEMES.OCEAN,
    duration: 9000,
    columns: [
      [
        '/photos/norcasia-waterfall-selfie.jpg',
        '/photos/norcasia-forest-kiss.jpg',
        '/photos/norcasia-viewpoint.jpg'
      ],
      [
        '/photos/norcasia-waterfall.jpg',
        '/photos/norcasia-river.jpg',
        '/photos/norcasia-sign.jpg'
      ]
    ],
    caption: 'Nueestro primer viajesito a Norcasia,',
    subtitle: 'de los momentos mas especiales en mi vida'
  },
  {
    id: 'san-felix-concert',
    type: SLIDE_TYPES.PHOTO_PAIR,
    theme: SLIDE_THEMES.GOLD,
    photos: ['/photos/san-felix-hat.jpg', '/photos/san-felix-hug.jpg'],
    caption: 'Cuando me llevaste a conocer San Felix y bailamos juntos en el concierto jaja ❤️'
  },
  {
    id: 'picnic',
    type: SLIDE_TYPES.PHOTO_PAIR,
    theme: SLIDE_THEMES.NIGHT,
    photos: ['/photos/picnic-card.jpg', '/photos/picnic-view.jpg'],
    caption: 'Acá me diste una sorpresa muy linda con el picnic, lo disfuté demasiado y vimos un ovni 🛸',
    subtitle: '(También fue cuando pensé por primera vez en conseguir carrito para nuestras aventuras)'
  },
  {
    id: 'first-year',
    type: SLIDE_TYPES.PHOTO,
    theme: SLIDE_THEMES.ROSE,
    duration: 9000,
    photo: '/photos/our-love-story.jpg',
    frameShape: PHOTO_FRAME_SHAPES.FIT,
    caption: 'Nuestro primer añito,',
    subtitle:
      'tantos momentos tan especiales en tan poco tiempo, no me voy a cansar nunca de agradecerte por lo feliz que me haces y lo bonitos que haces mis dias TE AMO MUCHO'
  },
  {
    id: 'magic-fireworks',
    type: SLIDE_TYPES.PHOTO,
    theme: SLIDE_THEMES.NIGHT,
    photo: '/photos/magic-fireworks.jpg',
    frameShape: PHOTO_FRAME_SHAPES.WIDE,
    caption: 'Uno de tantos momentos magicos junto a ti'
  },
  {
    id: 'murillo',
    type: SLIDE_TYPES.PHOTO,
    theme: SLIDE_THEMES.OCEAN,
    photo: '/photos/murillo.jpg',
    frameShape: PHOTO_FRAME_SHAPES.WIDE,
    caption: 'Yendo a Murillo con mi amor hermoso'
  },
  {
    id: 'san-felix-again',
    type: SLIDE_TYPES.PHOTO_PAIR,
    theme: SLIDE_THEMES.NIGHT,
    photos: ['/photos/san-felix-bird.jpg', '/photos/san-felix-night.jpg'],
    caption: 'Otra vez los dos junticos en San Felix ❤️'
  },
  {
    id: 'flight',
    type: SLIDE_TYPES.PHOTO_COLLAGE,
    theme: SLIDE_THEMES.SUNSET,
    duration: 9000,
    columns: [
      ['/photos/flight.jpg', '/photos/flight-airport.jpg'],
      ['/photos/flight-window.jpg']
    ],
    caption: 'Rumbo a nuestra aventura más linda y especial juntos',
    subtitle:
      'Desde que me contaste que no conocías el mar, quería llevarte y regalarte esa experiencia, tambien la de volar en avion 😨'
  },
  {
    id: 'cartagena',
    type: SLIDE_TYPES.PHOTO_COLLAGE,
    theme: SLIDE_THEMES.OCEAN,
    duration: 9000,
    columns: [
      ['/photos/cartagena-walls.jpg', '/photos/cartagena-clock-tower.jpg', '/photos/cartagena-beach.jpg'],
      ['/photos/cartagena-arcade.jpg', '/photos/cartagena-boat.jpg'],
      ['/photos/cartagena-sunset.jpg', '/photos/cartagena-balcony.jpg']
    ],
    caption: 'Días unicos junto al amor de mi vida en Cartagena',
    subtitle: '(Hay que volver)'
  },
  {
    id: 'king-vulture',
    type: SLIDE_TYPES.PHOTO,
    theme: SLIDE_THEMES.GOLD,
    photo: '/photos/king-vulture.jpg',
    caption: 'Mención Honorifica al rey de los Gallinazos'
  },
  {
    id: 'graduation',
    type: SLIDE_TYPES.PHOTO_COLLAGE,
    theme: SLIDE_THEMES.SUNSET,
    columns: [
      ['/photos/graduation-diploma.jpg'],
      ['/photos/graduation-hug.jpg', '/photos/graduation-selfie.jpg']
    ],
    caption: 'Acompañandote en tu gran logro,',
    subtitle: 'No sabes lo orgullosos que me sentía ese día'
  },
  {
    id: 'castle',
    type: SLIDE_TYPES.PHOTO_PAIR,
    theme: SLIDE_THEMES.ROSE,
    photos: ['/photos/castle.jpg', '/photos/castle-viewpoint-kiss.jpg'],
    caption: 'De chocoaventura en un castillo'
  },
  {
    id: 'favorite-photo',
    type: SLIDE_TYPES.PHOTO,
    theme: SLIDE_THEMES.ROSE,
    photo: '/photos/04.jpg',
    eyebrow: 'Mi favorita',
    caption: 'Ese día no quería que terminara'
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
