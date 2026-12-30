import type { Metadata } from 'next'
import Page from '@/components/page'
import Skills from '@/components/sections/skills'

const title = 'About Ganesha Ampuh - Software Engineer'
const description =
  'Software Engineer at The Feast with 10 years of experience building fast, scalable websites and single-page applications with Vue.js and React.js.'

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, url: './', type: 'website' },
}

export default function About() {
  return (
    <Page>
      <h1 className="display text-[clamp(2.5rem,8vw,5.5rem)]">About</h1>

      <p className="mt-8 max-w-[62ch] text-lg leading-relaxed">
        Software Engineer at The Feast with 10 years of experience, specializing
        in creating beautiful, fast, and scalable website user experiences.
        Experienced in building single-page applications using Vue.js and
        React.js.
      </p>

      <Skills />
    </Page>
  )
}
