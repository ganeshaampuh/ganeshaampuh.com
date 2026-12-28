'use client'

import { Moon, Sun } from 'lucide-react'
import { useTheme } from 'next-themes'

export function ThemeSwitcher() {
  const { setTheme, resolvedTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={() => setTheme(resolvedTheme === 'light' ? 'dark' : 'light')}
      className="press press-sm ml-2 bg-surface p-2"
    >
      <Sun size={20} className="hidden dark:inline" />
      <Moon size={20} className="inline dark:hidden" />
      <span className="sr-only">Toggle theme</span>
    </button>
  )
}
