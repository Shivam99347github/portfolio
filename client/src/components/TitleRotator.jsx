import { useEffect, useState } from 'react'

const titles = ['Full Stack Developer', 'Machine Learning Engineer', 'MERN Stack Developer', 'Problem Solver', 'Tech Enthusiast']

export default function TitleRotator() {
  const [index, setIndex] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    let swap
    const timer = setInterval(() => {
      setVisible(false)
      swap = setTimeout(() => {
        setIndex((i) => (i + 1) % titles.length)
        setVisible(true)
      }, 300)
    }, 2800)
    return () => {
      clearInterval(timer)
      clearTimeout(swap)
    }
  }, [])

  return (
    <span
      id="rotator"
      style={{
        opacity: visible ? 1 : 0,
        transform: `translateY(${visible ? 0 : -8}px)`,
        transition: 'opacity 0.4s, transform 0.4s',
      }}
    >
      {titles[index]}
    </span>
  )
}
