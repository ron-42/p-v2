import { useEffect, useRef } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

const WIDTH = 240
const HEIGHT = 120
const DRIFT_PX = 2.5
const PERIOD_S = 20

interface Label {
  text: string
  dx: number
  dy: number
  fill: string
}

// Hand-placed layout: [x, y, label?]. Labels are offset to stay off the path.
const nodes: [number, number, Label?][] = [
  [42, 30, { text: 'alert', dx: -15, dy: -8, fill: 'fill-viz-rose' }],
  [112, 58, { text: 'service', dx: 5, dy: -7, fill: 'fill-viz-blue' }],
  [186, 84, { text: 'incident', dx: -24, dy: 15, fill: 'fill-viz-amber' }],
  [14, 62],
  [58, 82],
  [84, 18],
  [134, 22],
  [162, 44],
  [206, 30],
  [226, 60],
  [96, 102],
  [146, 106],
  [28, 104],
  [218, 110],
]

const edges: [number, number][] = [
  [0, 1],
  [1, 2],
  [0, 3],
  [0, 5],
  [1, 4],
  [1, 5],
  [1, 6],
  [1, 7],
  [1, 10],
  [2, 7],
  [2, 9],
  [2, 11],
  [2, 13],
  [3, 4],
  [4, 12],
  [4, 10],
  [6, 7],
  [7, 8],
  [8, 9],
  [10, 11],
]

// The RCA path, alert → service → incident: nodes 0-2 and the first two edges.
const isPathNode = (i: number) => i <= 2
const isPathEdge = (i: number) => i <= 1

/** Experience: a fragment of the RCA knowledge graph. Hover lights the path. */
export function KnowledgeGraph() {
  const boxRef = useRef<HTMLDivElement>(null)
  const nodeRefs = useRef<(SVGGElement | null)[]>([])
  const edgeRefs = useRef<(SVGLineElement | null)[]>([])
  const inView = useInView(boxRef)
  const reduceMotion = useReducedMotion()

  // Slow sine drift, written straight to the DOM and paused when off-screen.
  useEffect(() => {
    if (!inView || reduceMotion) return
    let frame = 0

    const tick = (ms: number) => {
      const t = (ms / 1000 / PERIOD_S) * Math.PI * 2
      const at = nodes.map(([x, y], i) => [
        x + Math.sin(t + i * 1.7) * DRIFT_PX,
        y + Math.cos(t + i * 2.3) * DRIFT_PX,
      ])
      at.forEach(([x, y], i) =>
        nodeRefs.current[i]?.setAttribute('transform', `translate(${x} ${y})`)
      )
      edges.forEach(([a, b], i) => {
        const line = edgeRefs.current[i]
        line?.setAttribute('x1', String(at[a][0]))
        line?.setAttribute('y1', String(at[a][1]))
        line?.setAttribute('x2', String(at[b][0]))
        line?.setAttribute('y2', String(at[b][1]))
      })
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, reduceMotion])

  return (
    <div
      ref={boxRef}
      aria-hidden="true"
      className="group/graph text-muted hidden shrink-0 sm:block"
    >
      <svg width={WIDTH} height={HEIGHT} viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
        {edges.map(([a, b], i) => (
          <line
            key={i}
            ref={(el) => {
              edgeRefs.current[i] = el
            }}
            x1={nodes[a][0]}
            y1={nodes[a][1]}
            x2={nodes[b][0]}
            y2={nodes[b][1]}
            stroke="currentColor"
            strokeWidth="0.75"
            className={`opacity-30 transition-[opacity,color] duration-500 ${
              isPathEdge(i)
                ? 'group-hover/graph:text-fg group-hover/graph:opacity-60'
                : ''
            }`}
          />
        ))}
        {nodes.map(([x, y, label], i) => (
          <g
            key={i}
            ref={(el) => {
              nodeRefs.current[i] = el
            }}
            transform={`translate(${x} ${y})`}
            fill="currentColor"
            className={`transition-colors duration-500 ${
              isPathNode(i) ? 'group-hover/graph:text-fg' : ''
            }`}
          >
            <circle r={label ? 3 : 2} className={label?.fill ?? 'opacity-60'} />
            {label && (
              <text
                x={label.dx}
                y={label.dy}
                fontSize="10"
                stroke="var(--color-bg)"
                strokeWidth="3"
                paintOrder="stroke"
                className="font-mono"
              >
                {label.text}
              </text>
            )}
          </g>
        ))}
      </svg>
    </div>
  )
}
