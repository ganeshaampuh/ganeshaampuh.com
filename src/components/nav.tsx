'use client'

import { Link } from 'next-view-transitions'
import { usePathname } from 'next/navigation'
import clsx from 'clsx'
import { ThemeSwitcher } from './theme-switcher'

const LINKS = [
  { path: '/', text: 'Home' },
  { path: '/about', text: 'About' },
  // { path: '/blog', text: 'Blog' },
]

export default function Nav() {
  const path = usePathname()

  return (
    <header className="border-b-4 border-ink bg-surface">
      <nav className="mx-auto flex h-[60px] max-w-[1184px] items-center gap-1 px-5 font-grotesk font-bold sm:gap-2 sm:px-8">
        <Link
          href="/"
          aria-label="Ganesha Ampuh, home"
          className="display mr-auto hidden text-sm sm:text-xl [@media(min-width:380px)]:block"
        >
          Ganesha
        </Link>
        {LINKS.map((link) => (
          <Link
            key={link.path}
            href={link.path}
            aria-current={path === link.path ? 'page' : undefined}
            className={clsx(
              'border-2 px-3 py-1.5 hover:bg-yellow hover:text-black',
              path === link.path
                ? 'border-ink bg-yellow text-black shadow-sm'
                : 'border-transparent',
            )}
          >
            {link.text}
          </Link>
        ))}
        <ThemeSwitcher />
      </nav>
    </header>
  )
}
