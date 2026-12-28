import {
  type IconType,
  SiGithub,
  SiGmail,
  SiLinkedin,
  SiWhatsapp,
} from '@icons-pack/react-simple-icons'

export const EMAIL = 'mailto:ganeshaampuh@gmail.com'

const LINKS: { icon: IconType; text: string; href: string }[] = [
  {
    icon: SiGithub,
    text: 'GitHub',
    href: 'https://github.com/ganeshaampuh',
  },
  {
    icon: SiLinkedin,
    text: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ganeshaampuh/',
  },
  {
    icon: SiWhatsapp,
    text: 'WhatsApp',
    href: 'https://wa.me/6285155001131',
  },
  {
    icon: SiGmail,
    text: 'Email',
    href: EMAIL,
  },
]

export default function Links() {
  return (
    <ul className="flex flex-wrap gap-4">
      {LINKS.map((link) => (
        <li key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="press press-sm flex items-center gap-2.5 bg-surface px-4 py-2.5"
          >
            <link.icon size={20} title="" aria-hidden />
            {link.text}
          </a>
        </li>
      ))}
    </ul>
  )
}
