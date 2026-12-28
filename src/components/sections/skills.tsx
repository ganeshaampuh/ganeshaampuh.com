import clsx from 'clsx'
import SKILLS from '@/data/skills'

const COLOURS = ['bg-blue', 'bg-yellow', 'bg-pink']

export default function Skills() {
  return (
    <section className="mt-16 sm:mt-20">
      <h2 className="text-4xl sm:text-5xl">Skills</h2>

      <div className="mt-8 space-y-10 sm:mt-10">
        {SKILLS.map((group, i) => (
          <div
            key={group.field}
            className="border-3 border-ink bg-surface shadow"
          >
            <h3
              className={clsx(
                'border-b-3 border-ink px-5 py-3 text-2xl text-black sm:px-7',
                COLOURS[i % COLOURS.length],
              )}
            >
              {group.field}
            </h3>
            <ul className="flex flex-wrap gap-3 p-5 sm:p-7">
              {group.skills.map(({ skill, icon: Icon }) => (
                <li
                  key={skill}
                  className="flex items-center gap-2.5 border-2 border-ink px-3 py-2 font-grotesk font-medium sm:text-lg"
                >
                  <Icon size={22} title="" aria-hidden className="shrink-0" />
                  {skill}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
