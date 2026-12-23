import { useCallback, useState } from 'react'

export function useFaqAccordion(initialOpenIndex: number | null = 0) {
  const [openIndex, setOpenIndex] = useState<number | null>(initialOpenIndex)

  const toggleIndex = useCallback((index: number) => {
    setOpenIndex((prev) => (prev === index ? null : index))
  }, [])

  return { openIndex, toggleIndex }
}
