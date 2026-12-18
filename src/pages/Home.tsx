import { ExternalLink, InternalLink } from '../components/Link'
import { EndLoop } from '../components/visuals/EndLoop'
import { Futures } from '../components/visuals/Futures'
import { InvestigationLog } from '../components/visuals/InvestigationLog'
import { KnowledgeGraph } from '../components/visuals/KnowledgeGraph'
import { Soap } from '../components/visuals/Soap'
import { TarsSettings } from '../components/visuals/TarsSettings'
import { TraceSpan } from '../components/visuals/TraceSpan'
import { experience, skills, connect } from '../data/resume'

function SectionTitle({ children }: { children: string }) {
  return (
    <h2 className="text-muted mb-4 text-xs font-medium tracking-wider uppercase">
      {children}
    </h2>
  )
}

export default function Home() {
  return (
    <div className="space-y-14">
      {/* Header */}
      <header className="space-y-3">
        <h1 className="text-2xl font-semibold tracking-tight">
          Ronak Bhalgami
        </h1>
        <p className="text-fg leading-relaxed">
          AI Engineer who helped build OpsAI, an autonomous SRE agent, at{' '}
          <ExternalLink href="https://middleware.io">
            Middleware.io
          </ExternalLink>{' '}
          (YC W23)
        </p>
        <p className="text-muted text-sm">Ahmedabad, India</p>
        <InvestigationLog />
        <p className="text-muted leading-relaxed">
          I&apos;m an AI engineer focused on agentic systems. Most recently I
          worked on autonomous SRE tooling. Before that I built production
          agentic workflows, knowledge graphs, and RAG pipelines for an
          observability platform.
        </p>
        <p className="text-muted leading-relaxed">
          Away from the screen, I&apos;m a bit of a wanderer. I love hiking,
          running, and{' '}
          <InternalLink to="/gallery">taking photos</InternalLink>, and
          I&apos;m happiest somewhere near mountains or a river.
        </p>
        <p className="text-muted leading-relaxed">
          I also love startups and the Silicon Valley way of building things
          from nothing. In 2026 I was selected for Y Combinator&apos;s Startup
          School India.
        </p>
      </header>

      {/* Now */}
      <section>
        <SectionTitle>Now</SectionTitle>
        <p className="text-muted leading-relaxed">
          Looking for my next role in applied AI / agents. On the side, I do
          research on making AI agents cheaper to run and their outputs more
          trustworthy, including a preprint on{' '}
          <ExternalLink href="https://arxiv.org/abs/2607.21672">
            how LLM providers count tokens
          </ExternalLink>{' '}
          for code sent as text versus images.
        </p>
        <p className="text-muted mt-3 leading-relaxed">
          Also learning how LLMs work from scratch: the math behind them, and
          what happens during inference.
        </p>
        <Futures />
      </section>

      {/* Experience */}
      <section>
        <SectionTitle>Experience</SectionTitle>
        <ol className="space-y-8">
          {experience.map((job, i) => (
            <li key={job.company + job.period} className="group">
              <TraceSpan job={job} axis={i === 0} />
              <div className="flex items-center gap-6">
                <div className="flex-1 space-y-1">
                  <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                    <span className="text-fg font-medium">{job.company},</span>
                    <span className="text-muted">{job.role}</span>
                  </div>
                  <div className="text-muted text-sm">{job.period}</div>
                  <p className="text-muted pt-1 text-sm leading-relaxed">
                    {job.description}
                  </p>
                </div>
                {job.knowledgeGraph && <KnowledgeGraph />}
              </div>
            </li>
          ))}
        </ol>
        <Soap />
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
          <TarsSettings />
        </ul>
      </section>

      {/* Connect */}
      <section>
        <SectionTitle>Connect</SectionTitle>
        <div className="text-muted flex flex-wrap gap-x-5 gap-y-2">
          <ExternalLink href={connect.github}>GitHub</ExternalLink>
          <ExternalLink href={connect.linkedin}>LinkedIn</ExternalLink>
          <ExternalLink href={connect.scholar}>Google Scholar</ExternalLink>
          <ExternalLink href={connect.twitter}>X</ExternalLink>
          <ExternalLink href={`mailto:${connect.email}`}>Email</ExternalLink>
          <ExternalLink href={connect.resume}>Résumé</ExternalLink>
        </div>
      </section>

      <EndLoop />
    </div>
  )
}
