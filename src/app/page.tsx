import { Mail } from 'lucide-react'
import DoomScroll from '@/components/doom-scroll'
import Links, { EMAIL } from '@/components/links'
import Page from '@/components/page'
import Experience from '@/components/sections/experience'

export default function Home() {
  return (
    <>
      <DoomScroll>
        {/* The negative margin puts the tops of the letters, not their line box, at
            the top edge of the game. */}
        <h1 className="display text-[min(10.6vw,5.5rem)] lg:-mt-[0.122em] lg:text-[clamp(3.25rem,5.3vw,4.7rem)]">
          Ganesha <br />
          Ampuh
        </h1>
        <p className="mt-4 inline-block -rotate-1 border-3 border-ink bg-surface px-3 py-1.5 font-grotesk text-lg font-bold shadow-sm sm:text-xl lg:mt-6">
          Software Engineer, Frontend
        </p>
        <div className="mb-3 mt-5 lg:mb-0 lg:mt-6">
          <a
            href={`${EMAIL}?subject=Hiring%20Ganesha%20Ampuh`}
            className="press inline-flex items-center gap-2.5 bg-pink px-6 py-3 text-lg"
          >
            <Mail size={22} aria-hidden />
            Hire me
          </a>
        </div>
      </DoomScroll>
      <Page>
        <div className="max-w-[62ch] space-y-5 text-lg leading-relaxed">
          <p>
            I build fast, scalable web applications with a focus on performance
            optimization and clean architecture. Passionate about turning
            complex problems into elegant solutions.
          </p>
          <p className="font-semibold">
            <mark>Open to new opportunities and collaborations.</mark>
          </p>
        </div>

        <div className="mt-8">
          <Links />
        </div>

        <Experience />
      </Page>
    </>
  )
}
