import { useEffect, useState } from 'react'
import type { RefObject } from 'react'

interface ReadingProgress {
  percent: number
  current: string
}

export function useReadingProgress(article: RefObject<HTMLElement | null>) {
  const [progress, setProgress] = useState<ReadingProgress>({ percent: 0, current: 'resumen' })

  useEffect(() => {
    const element = article.current
    if (!element) return

    const sections = [...element.querySelectorAll<HTMLElement>('section[id]')]
    const header = document.querySelector('header')
    let frame = 0

    function update() {
      frame = 0
      if (!element) return

      const top = header?.getBoundingClientRect().bottom ?? 0
      const bounds = element.getBoundingClientRect()
      const readingHeight = Math.max(1, bounds.height - window.innerHeight + top)
      const fraction = (top - bounds.top) / readingHeight
      const percent = Math.min(100, Math.max(0, Math.round(fraction * 100)))

      let current = sections[0]?.id ?? ''
      for (const section of sections) {
        if (section.getBoundingClientRect().top > top + 155) break
        current = section.id
      }

      setProgress((previous) =>
        previous.percent === percent && previous.current === current
          ? previous
          : { percent, current },
      )
    }

    function scheduleUpdate() {
      if (!frame) frame = window.requestAnimationFrame(update)
    }

    const resizeObserver = new ResizeObserver(scheduleUpdate)
    resizeObserver.observe(element)
    window.addEventListener('scroll', scheduleUpdate, { passive: true })
    window.addEventListener('resize', scheduleUpdate)
    scheduleUpdate()

    return () => {
      resizeObserver.disconnect()
      window.removeEventListener('scroll', scheduleUpdate)
      window.removeEventListener('resize', scheduleUpdate)
      window.cancelAnimationFrame(frame)
    }
  }, [article])

  return progress
}
