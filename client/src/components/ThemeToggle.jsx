import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [dark, setDark] = useState(true)

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])

  return (
    <button className="theme-toggle" title="Toggle theme" onClick={() => setDark((d) => !d)}>
      {dark ? '🌙' : '☀️'}
    </button>
  )
}
