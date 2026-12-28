import Page from '@/components/page'
import PROJECTS from '@/data/projects'
import { AspectRatio } from '@/components/ui/aspect-ratio'

export default function Work() {
  return (
    <Page>
      <h1 className="display mb-8 text-[clamp(2.5rem,8vw,5.5rem)]">Work</h1>

      <div className="flex flex-col gap-10">
        {PROJECTS.map((project, id) => {
          return (
            <div
              className="border-3 border-ink bg-surface p-4 shadow sm:p-5"
              key={id}
            >
              <AspectRatio
                className="overflow-hidden border-3 border-ink"
                ratio={71 / 26}
              >
                <img
                  className="w-full"
                  src={`${project.previewImage}`}
                  alt={project.name}
                />
              </AspectRatio>

              <div className="mt-5">
                <h2 className="text-2xl">{project.name}</h2>

                <p className="mt-2">{project.description}</p>

                <div className="mt-8 grid grid-cols-2 gap-5">
                  <a
                    className="press press-sm px-4 py-2 text-center"
                    href={project.liveLink}
                    target="_blank"
                  >
                    Visit
                  </a>
                  <a
                    className="press press-sm px-4 py-2 text-center"
                    href={project.repoUrl}
                    target="_blank"
                  >
                    Github
                  </a>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </Page>
  )
}
