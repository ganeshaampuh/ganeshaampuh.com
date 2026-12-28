import {
  SiAnthropic,
  SiDocker,
  SiMysql,
  SiNextdotjs,
  SiNginx,
  SiNodedotjs,
  SiNuxtdotjs,
  SiPostgresql,
  SiReact,
  SiRedis,
  SiTailwindcss,
  SiTypescript,
  SiVuedotjs,
} from '@icons-pack/react-simple-icons'
import {
  BookOpen,
  Bot,
  FlaskConical,
  MessageSquareText,
  Plug,
} from 'lucide-react'
import type { ComponentType } from 'react'

type Icon = ComponentType<{ size?: number; title?: string; className?: string }>

const SKILLS: { field: string; skills: { skill: string; icon: Icon }[] }[] =
  [
    {
      field: 'Frontend',
      skills: [
        { skill: 'TypeScript', icon: SiTypescript },
        { skill: 'Vue', icon: SiVuedotjs },
        { skill: 'React', icon: SiReact },
        { skill: 'Tailwind CSS', icon: SiTailwindcss },
        { skill: 'Next.js', icon: SiNextdotjs },
        { skill: 'Nuxt', icon: SiNuxtdotjs },
      ],
    },
    {
      field: 'Backend',
      skills: [
        {
          skill: 'Node.js',
          icon: SiNodedotjs,
        },
        {
          skill: 'Redis',
          icon: SiRedis,
        },
        {
          skill: 'PostgreSQL',
          icon: SiPostgresql,
        },
        {
          skill: 'MySQL',
          icon: SiMysql,
        },
        {
          skill: 'Nginx',
          icon: SiNginx,
        },
        {
          skill: 'Docker',
          icon: SiDocker,
        },
      ],
    },
    {
      field: 'AI',
      skills: [
        { skill: 'Claude Code', icon: SiAnthropic },
        { skill: 'AI Agents', icon: Bot },
        { skill: 'Agent Skills', icon: BookOpen },
        { skill: 'MCP', icon: Plug },
        { skill: 'Prompt Engineering', icon: MessageSquareText },
        { skill: 'Testing with AI', icon: FlaskConical },
      ],
    },
  ]

export default SKILLS
