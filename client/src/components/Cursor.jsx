import { useEffect, useRef } from 'react'

const HOVERABLE = 'a,button,.skill-card,.project-card'

export default function Cursor() {
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    const move = (e) => {
      const hover = e.target.closest?.(HOVERABLE)
      dot.current.style.left = ring.current.style.left = `${e.clientX}px`
      dot.current.style.top = ring.current.style.top = `${e.clientY}px`
      dot.current.style.transform = `translate(-50%,-50%) scale(${hover ? 1.8 : 1})`
      ring.current.style.transform = `translate(-50%,-50%) scale(${hover ? 1.5 : 1})`
    }
    document.addEventListener('mousemove', move)
    return () => document.removeEventListener('mousemove', move)
  }, [])

  return (
    <>
      <div id="cursor" ref={dot} />
      <div id="cursor-ring" ref={ring} />
    </>
  )
}
