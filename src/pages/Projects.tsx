import { ExternalLink } from '../components/Link'
import { Finisher } from '../components/visuals/Finisher'
import { ProjectGlyph } from '../components/visuals/ProjectGlyph'
import { projects, research } from '../data/resume'

export default function Projects() {
  return (
    <div className="space-y-12">
      <section>
        <h1 className="mb-6 text-2xl font-semibold tracking-tight">Projects</h1>
        <ul className="space-y-4">
          {projects.map((project) => (
            <li key={project.name} className="group flex gap-4">
              <ProjectGlyph name={project.name} />
              <div className="min-w-0 flex-1 space-y-0.5">
                <ExternalLink href={project.href} className="text-fg font-medium">
                  {project.name}
                </ExternalLink>
                <p className="text-muted text-sm leading-relaxed">
                  {project.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="mb-6 text-2xl font-semibold tracking-tight">Research</h2>
        <ul className="space-y-4">
          {research.map((item) => (
            <li key={item.href} className="group flex gap-4">
              <ProjectGlyph name={item.title} />
              <div className="min-w-0 flex-1 space-y-0.5">
                <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                  <ExternalLink href={item.href} className="text-fg font-medium">
                    {item.title}
                  </ExternalLink>
                  <span
                    className={
                      item.ongoing ? 'text-accent text-sm' : 'text-muted text-sm'
                    }
                  >
                    {item.venue}
                  </span>
                </div>
                <p className="text-muted text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <Finisher />
    </div>
  )
}
