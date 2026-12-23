import { useCallback, useState } from 'react'

export type CarouselDirection = 'next' | 'prev'

export function useCarousel(totalItems: number) {
  const [state, setState] = useState<{
    activeIndex: number
    direction: CarouselDirection
    hasNavigated: boolean
  }>({
    activeIndex: 0,
    direction: 'next',
    hasNavigated: false,
  })

  const goNext = useCallback(() => {
    setState((prev) => ({
      activeIndex: totalItems > 0 ? (prev.activeIndex + 1) % totalItems : 0,
      direction: 'next',
      hasNavigated: true,
    }))
  }, [totalItems])

  const goPrev = useCallback(() => {
    setState((prev) => ({
      activeIndex: totalItems > 0 ? (prev.activeIndex - 1 + totalItems) % totalItems : 0,
      direction: 'prev',
      hasNavigated: true,
    }))
  }, [totalItems])

  const goTo = useCallback(
    (index: number) => {
      if (index >= 0 && index < totalItems) {
        setState((prev) => {
          if (index === prev.activeIndex) return prev
          return {
            activeIndex: index,
            direction: index > prev.activeIndex ? 'next' : 'prev',
            hasNavigated: true,
          }
        })
      }
    },
    [totalItems],
  )

  return {
    activeIndex: state.activeIndex,
    direction: state.direction,
    hasNavigated: state.hasNavigated,
    goNext,
    goPrev,
    goTo,
  }
}
