export const SINGLE_PHOTO_SLIDE = { id: 'single', photo: '/photos/a.webp' }
export const PAIR_SLIDE = { id: 'pair', photos: ['/photos/b.webp', '/photos/c.webp'] }
export const COLLAGE_SLIDE = {
  id: 'collage',
  columns: [['/photos/d.webp', '/photos/e.webp'], ['/photos/f.webp']],
  banner: '/photos/g.webp'
}
export const TEXT_SLIDE = { id: 'text', lines: ['hello'] }
export const REPEATED_PHOTO_SLIDE = { id: 'repeated', photo: '/photos/a.webp' }

export const GET_SLIDE_IMAGE_URLS_CASES = [
  { title: 'returns the photo of a single photo slide', slide: SINGLE_PHOTO_SLIDE, expected: ['/photos/a.webp'] },
  { title: 'returns every photo of a pair slide', slide: PAIR_SLIDE, expected: ['/photos/b.webp', '/photos/c.webp'] },
  {
    title: 'returns collage photos followed by the banner',
    slide: COLLAGE_SLIDE,
    expected: ['/photos/d.webp', '/photos/e.webp', '/photos/f.webp', '/photos/g.webp']
  },
  { title: 'returns an empty list for a slide without images', slide: TEXT_SLIDE, expected: [] }
]

export const EMPTY_SLIDE_INPUTS = [
  { title: 'undefined', slide: undefined },
  { title: 'null', slide: null }
]

export const UPCOMING_SLIDES = [SINGLE_PHOTO_SLIDE, TEXT_SLIDE, PAIR_SLIDE, COLLAGE_SLIDE]

export const GET_UPCOMING_IMAGE_URLS_CASES = [
  {
    title: 'includes the current slide and the next ones within the lookahead',
    slides: UPCOMING_SLIDES,
    currentIndex: 0,
    lookahead: 2,
    expected: ['/photos/a.webp', '/photos/b.webp', '/photos/c.webp']
  },
  {
    title: 'stops at the end of the slide list',
    slides: UPCOMING_SLIDES,
    currentIndex: 3,
    lookahead: 5,
    expected: ['/photos/d.webp', '/photos/e.webp', '/photos/f.webp', '/photos/g.webp']
  },
  {
    title: 'removes duplicated urls',
    slides: [SINGLE_PHOTO_SLIDE, REPEATED_PHOTO_SLIDE],
    currentIndex: 0,
    lookahead: 1,
    expected: ['/photos/a.webp']
  },
  {
    title: 'returns only the current slide when the lookahead is 0',
    slides: UPCOMING_SLIDES,
    currentIndex: 2,
    lookahead: 0,
    expected: ['/photos/b.webp', '/photos/c.webp']
  }
]

export const INVALID_SLIDES_INPUTS = [
  { title: 'undefined', slides: undefined },
  { title: 'null', slides: null },
  { title: 'an empty array', slides: [] },
  { title: 'a string', slides: 'slides' }
]
