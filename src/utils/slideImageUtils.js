export const getSlideImageUrls = (slide) => {
  if (!slide) return []

  const singlePhoto = slide.photo ? [slide.photo] : []
  const photoList = Array.isArray(slide.photos) ? slide.photos : []
  const collagePhotos = Array.isArray(slide.columns) ? slide.columns.flat() : []
  const banner = slide.banner ? [slide.banner] : []

  return [...singlePhoto, ...photoList, ...collagePhotos, ...banner]
}

export const getUpcomingImageUrls = (slides, currentIndex, lookahead) => {
  const hasNoSlides = !Array.isArray(slides) || slides.length === 0
  if (hasNoSlides) return []

  const upcomingSlides = slides.slice(currentIndex, currentIndex + lookahead + 1)
  const urls = upcomingSlides.flatMap(getSlideImageUrls)

  return [...new Set(urls)]
}
