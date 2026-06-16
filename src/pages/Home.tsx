import { useSeo } from '../hooks/useSeo'
import { ExternalLink } from '../components/Link'
import { experience, skills, connect } from '../data/resume'

function SectionTitle({ children }: { children: string }) {
  return (
    <h2 className="text-muted mb-4 text-xs font-medium tracking-wider uppercase">
      {children}
    </h2>
  )
}

export default function Home() {
  useSeo({
    title: 'Ronak Bhalgami',
    description:
      'AI Engineer building OpsAI, an autonomous SRE agent, at Middleware.io (YC W23). Agentic systems, knowledge graphs, and RAG.',
  })

  return (
    <div className="space-y-14">
      {/* Header */}
      <header className="space-y-3">
        <h1 className="text-2xl font-semibold tracking-tight">
          Ronak Bhalgami
        </h1>
        <p className="text-fg leading-relaxed">
          AI Engineer building OpsAI, an autonomous SRE agent, at{' '}
          <ExternalLink href="https://middleware.io">
            Middleware.io
          </ExternalLink>{' '}
          (YC W23)
        </p>
        <p className="text-muted text-sm">Ahmedabad, India</p>
        <p className="text-muted leading-relaxed">
          I&apos;m an AI engineer focused on agentic systems, currently building
          autonomous SRE tooling. Previously I built production agentic
          workflows, knowledge graphs, and RAG pipelines for an observability
          platform.
        </p>
      </header>

      {/* Currently */}
      <section>
        <SectionTitle>Currently</SectionTitle>
        <p className="text-muted leading-relaxed">
          I&apos;m leading OpsAI at Middleware.io. That means building
          autonomous investigation flows over logs, traces, and metrics, GitHub
          and Kubernetes agents for root cause analysis, and human-in-the-loop
          auto-remediation with AI guardrails.
        </p>
      </section>

      {/* Experience */}
      <section>
        <SectionTitle>Experience</SectionTitle>
        <ol className="relative">
          {/* continuous vertical line connecting the dots */}
          <div
            aria-hidden="true"
            className="bg-border absolute top-[7px] bottom-[7px] left-[5px] w-px sm:left-[5px]"
          />
          {experience.map((job) => (
            <li
              key={job.company + job.period}
              className="relative pb-8 pl-7 last:pb-0 sm:pl-8"
            >
              <span
                aria-hidden="true"
                className={[
                  'absolute top-[6px] left-0 h-[11px] w-[11px] rounded-full border',
                  job.current
                    ? 'border-accent bg-accent'
                    : 'border-muted bg-bg',
                ].join(' ')}
              />
              <div className="space-y-1">
                <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                  <span className="text-fg font-medium">{job.company},</span>
                  <span className="text-muted">{job.role}</span>
                </div>
                <div className="text-muted text-sm">{job.period}</div>
                <p className="text-muted pt-1 text-sm leading-relaxed">
                  {job.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* Skills */}
      <section>
        <SectionTitle>Skills</SectionTitle>
        <ul className="space-y-2">
          {skills.map((group) => (
            <li key={group.label} className="leading-relaxed">
              <span className="text-fg font-medium">{group.label}:</span>{' '}
              <span className="text-muted">{group.items}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Connect */}
      <section>
        <SectionTitle>Connect</SectionTitle>
        <div className="text-muted flex flex-wrap gap-x-5 gap-y-2">
          <ExternalLink href={connect.github}>GitHub</ExternalLink>
          <ExternalLink href={connect.linkedin}>LinkedIn</ExternalLink>
          <ExternalLink href={connect.twitter}>X</ExternalLink>
          <ExternalLink href={`mailto:${connect.email}`}>Email</ExternalLink>
          <ExternalLink href={connect.resume}>Résumé</ExternalLink>
        </div>
      </section>
    </div>
  )
}
