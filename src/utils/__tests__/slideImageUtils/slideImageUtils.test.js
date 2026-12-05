import { describe, expect, it } from 'vitest'
import { getSlideImageUrls, getUpcomingImageUrls } from '../../slideImageUtils'
import {
  EMPTY_SLIDE_INPUTS,
  GET_SLIDE_IMAGE_URLS_CASES,
  GET_UPCOMING_IMAGE_URLS_CASES,
  INVALID_SLIDES_INPUTS
} from './slideImageUtils.data'

describe('getSlideImageUrls', () => {
  it.each(GET_SLIDE_IMAGE_URLS_CASES)('$title', ({ slide, expected }) => {
    expect(getSlideImageUrls(slide)).toEqual(expected)
  })

  it.each(EMPTY_SLIDE_INPUTS)('returns an empty list for $title', ({ slide }) => {
    expect(getSlideImageUrls(slide)).toEqual([])
  })
})

describe('getUpcomingImageUrls', () => {
  it.each(GET_UPCOMING_IMAGE_URLS_CASES)('$title', ({ slides, currentIndex, lookahead, expected }) => {
    expect(getUpcomingImageUrls(slides, currentIndex, lookahead)).toEqual(expected)
  })

  it.each(INVALID_SLIDES_INPUTS)('returns an empty list for $title', ({ slides }) => {
    expect(getUpcomingImageUrls(slides, 0, 2)).toEqual([])
  })
})
