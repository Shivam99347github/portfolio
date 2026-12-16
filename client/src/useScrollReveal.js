import { useEffect } from 'react'

// Fades elements in as they scroll into view and fills the skill bars.
export default function useScrollReveal(ready) {
  useEffect(() => {
    if (!ready) return
    const reveal = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' },
    )
    document.querySelectorAll('.fade-up,.fade-in,.slide-in').forEach((el) => reveal.observe(el))

    const bars = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return
          e.target.querySelectorAll('.skill-fill').forEach((bar) => {
            bar.style.width = bar.dataset.width + '%'
          })
        }),
      { threshold: 0.1 },
    )
    const grid = document.getElementById('skillsGrid')
    if (grid) bars.observe(grid)

    return () => {
      reveal.disconnect()
      bars.disconnect()
    }
  }, [ready])
}
