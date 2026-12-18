import type { CSSProperties, ReactNode } from 'react'
import './visuals.css'

const turn = (deg: number, originX: number, originY: number) =>
  ({
    '--viz-turn': `${deg}deg`,
    transformOrigin: `${originX}px ${originY}px`,
  }) as CSSProperties

// Keyed by project name / research title in resume.ts. 32×32 viewBox.
// `viz-flow` strokes move and `viz-turn` shapes rotate when the row is hovered.
const projectGlyphs: Record<string, ReactNode> = {
  // an agent inspecting a signal: a pulse under a magnifier
  OpsAI: (
    <>
      <circle className="stroke-viz-blue" cx="14" cy="14" r="10.5" />
      <path className="stroke-viz-blue" d="M21.5 21.5L28.5 28.5" />
      <path d="M6.5 14.5H10L12.5 9L15.5 19L17.5 14.5H21.5" />
    </>
  ),
  // find → suggest → patch
  'Multi-Agent RCA': (
    <>
      <circle className="stroke-viz-rose" cx="5" cy="16" r="2.5" />
      <circle cx="16" cy="16" r="2.5" />
      <circle className="stroke-viz-green" cx="27" cy="16" r="2.5" />
      <path className="viz-flow" d="M7.5 16H13M18.5 16H24" />
      <path d="M11.5 14.2l1.8 1.8-1.8 1.8M22.5 14.2l1.8 1.8-1.8 1.8" />
    </>
  ),
  // cosine similarity: two vectors and the angle between them
  'SimCSE from Scratch': (
    <>
      <path d="M5 26H28M25.5 23.5L28 26l-2.5 2.5" />
      <path
        className="viz-turn"
        style={turn(12, 5, 26)}
        d="M5 26L21.3 9.7M17.8 9.7h3.5v3.5"
      />
      <path
        className="viz-turn viz-arc stroke-viz-violet"
        style={turn(0, 5, 26)}
        pathLength="1"
        strokeDasharray="1"
        d="M15 26A10 10 0 0 0 12.07 18.93"
      />
    </>
  ),
  // fetch → filter → rank
  'AI Digest 2.0': (
    <>
      <path
        className="viz-flow"
        d="M3 7H8L18 16M3 16H18M3 25H8L18 16"
      />
      <path className="stroke-viz-amber" d="M18 16H28M25.5 13.5L28 16l-2.5 2.5" />
    </>
  ),
  // an agent and its tools
  'Agno AGI Framework': (
    <>
      <circle className="stroke-viz-blue" cx="16" cy="16" r="3.5" />
      <g className="viz-turn" style={turn(24, 16, 16)}>
        <path d="M16 12.5V7M19.3 14.9L24.6 13.2M18.1 18.8L21.3 23.3M13.9 18.8L10.7 23.3M12.7 14.9L7.4 13.2" />
        <circle cx="16" cy="5" r="2" />
        <circle cx="26.5" cy="12.6" r="2" />
        <circle cx="22.5" cy="24.9" r="2" />
        <circle cx="9.5" cy="24.9" r="2" />
        <circle cx="5.5" cy="12.6" r="2" />
      </g>
    </>
  ),
  // lines of code → rendered image
  'Pixels for Programs? A Cross-Provider Case Study of Input-Token Accounting for Source Code as Text and Images':
    (
      <>
        <path d="M2 10H9M4 14H11M4 18H9M2 22H7" />
        <path className="viz-flow" d="M13 16H18" />
        <path d="M16.5 14.2l1.8 1.8-1.8 1.8" />
        <rect className="stroke-viz-teal" x="20.5" y="11" width="10" height="10" />
        <path className="stroke-viz-teal" d="M20.5 19l3-3 2.5 2.5 1.5-1.5 3 3" />
      </>
    ),
  // a kernel classifier: two classes and a curved decision boundary
  'Empirical Evaluation of Quantum Kernel Methods for Classification: A Comparative Study with Classical Kernels':
    (
      <>
        <path className="viz-flow" d="M4 25C14 25 11 7 28 7" />
        <circle className="stroke-viz-teal" cx="6" cy="9" r="1.5" />
        <circle className="stroke-viz-teal" cx="12" cy="6" r="1.5" />
        <circle className="stroke-viz-teal" cx="9" cy="15" r="1.5" />
        <circle className="fill-viz-violet stroke-viz-violet" cx="20" cy="17" r="1.5" />
        <circle className="fill-viz-violet stroke-viz-violet" cx="26" cy="14" r="1.5" />
        <circle className="fill-viz-violet stroke-viz-violet" cx="23" cy="24" r="1.5" />
      </>
    ),
  // two-qubit circuit: a gate, then a controlled-NOT
  'Compact Quantum Channel Attention for Static ASL Recognition: A Controlled Study': (
    <>
      <path className="viz-flow" d="M2 10H7M15 10H30M2 23H30" />
      <rect className="stroke-viz-violet" x="7" y="6" width="8" height="8" />
      <path d="M22 10V26" />
      <circle cx="22" cy="10" r="1.5" fill="currentColor" />
      <circle cx="22" cy="23" r="3" />
    </>
  ),
  // generator ↔ discriminator
  'Enhancing Deep Fake Image Generation and Detection Through Transfer Learning':
    (
      <>
        <rect className="stroke-viz-rose" x="3" y="12" width="8" height="8" />
        <rect className="stroke-viz-blue" x="21" y="12" width="8" height="8" />
        <path className="viz-flow" d="M7 12C7 4 25 4 25 12" />
        <path className="viz-flow" d="M25 20C25 28 7 28 7 20" />
        <path d="M23.2 9.8L25 12l1.8-2.2M5.2 22.2L7 20l1.8 2.2" />
      </>
    ),
}

const fallback = <circle cx="16" cy="16" r="2" fill="currentColor" />

/** Projects: a line icon for what the project does. Put it in a `group` row. */
export function ProjectGlyph({ name }: { name: string }) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="text-muted group-hover:text-fg shrink-0 transition-colors"
    >
      {projectGlyphs[name] ?? fallback}
    </svg>
  )
}
