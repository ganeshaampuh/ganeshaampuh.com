import clsx from 'clsx'
import PAST_ROLES from '@/data/experience'

const COLOURS = ['bg-yellow', 'bg-blue', 'bg-pink']

/** Makes the measured results in a sentence stand out. */
function withResults(text: string) {
  return text
    .split(/(\d[\d,]*%|\d{1,3},\d{3})/)
    .map((part, i) => (i % 2 ? <mark key={i}>{part}</mark> : part))
}

export default function Experience() {
  return (
    <section className="mt-20 sm:mt-28">
      <h2 className="text-4xl sm:text-5xl">Experience</h2>

      <div className="mt-8 space-y-10 sm:mt-10">
        {PAST_ROLES.map((role, i) => (
          <article
            key={role.company}
            id={role.company.toLowerCase().replaceAll(' ', '-')}
            className="scroll-mt-8 border-3 border-ink bg-surface shadow lg:grid lg:grid-cols-[340px_minmax(0,1fr)]"
          >
            <header
              className={clsx(
                'flex flex-wrap items-start justify-between gap-x-8 gap-y-3 border-b-3 border-ink px-5 py-4 text-black sm:px-7 sm:py-6 lg:flex-col lg:border-b-0 lg:border-r-3',
                COLOURS[i % COLOURS.length],
              )}
            >
              <div>
                <h3 className="text-2xl sm:text-3xl">{role.company}</h3>
                <p className="mt-1 font-grotesk text-lg font-medium">
                  {role.role}
                </p>
              </div>
              <p className="bg-black px-2.5 py-1 font-mono text-sm text-white">
                {role.startDate} to {role.endDate}
              </p>
            </header>
            <div className="max-w-[78ch] px-5 py-5 leading-relaxed sm:px-7 sm:py-6">
              <p>{role.description}</p>
              <ul className="mt-4 list-[square] space-y-2.5 pl-5">
                {role.achievements.map((achievement) => (
                  <li key={achievement}>{withResults(achievement)}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
