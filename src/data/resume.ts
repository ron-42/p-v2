/** Months since year 0, so dates can be placed on an axis. `month` is 1-12. */
const ym = (year: number, month: number) => year * 12 + (month - 1)

export interface ExperienceEntry {
  company: string
  role: string
  period: string
  /** First and last month of the role, as month indexes (see `ym`). */
  start: number
  end: number
  description: string
  /** Show the knowledge-graph drawing next to this role. */
  knowledgeGraph?: boolean
}

export const experience: ExperienceEntry[] = [
  {
    company: 'Middleware.io (YC W23)',
    role: 'AI Engineer',
    period: 'Feb 2026 – Nov 2026',
    start: ym(2026, 2),
    end: ym(2026, 11),
    description:
      'Core contributor to OpsAI, a production multi-agent AI SRE. Built its LLM-as-a-judge evaluation framework and Alert Creation Agent, worked on Kubernetes tooling and remediation flows, and cut first-delegation token usage by 14x.',
  },
  {
    company: 'Mindarray Systems / Motadata',
    role: 'Associate AI/ML Engineer',
    period: 'May 2025 – Jan 2026',
    start: ym(2025, 5),
    end: ym(2026, 1),
    description:
      'Shipped LangGraph agentic workflows, an MCP server + FastAPI for ITSM automation, a Neo4j knowledge graph (1M+ nodes) for RCA, and RAG-based ticket similarity that cut MTTR by 25%.',
    knowledgeGraph: true,
  },
  {
    company: 'Mindarray Systems',
    role: 'AI/ML Engineer Intern',
    period: 'Aug 2024 – May 2025',
    start: ym(2024, 8),
    end: ym(2025, 5),
    description:
      'Built a natural-language-to-SQL tool in FastAPI, and helped raise SLA breach prediction accuracy from 68% to 85%.',
  },
]

export interface Project {
  name: string
  description: string
  href: string
}

export const projects: Project[] = [
  {
    name: 'OpsAI',
    description:
      'A production multi-agent AI SRE at Middleware.io. I built its Alert Creation Agent and evaluation framework, connected agents to Kubernetes and automated pull requests, and cut first-delegation tokens from 11,500+ to about 800.',
    href: 'https://middleware.io/product/ops-ai/',
  },
  {
    name: 'Multi-Agent RCA',
    description:
      'A three-agent system that finds the root cause, suggests a fix, and generates the patch for buggy code, with full tracing.',
    href: 'https://github.com/ron-42/Multi-Agent-RCA',
  },
  {
    name: 'SimCSE from Scratch',
    description:
      'Supervised SimCSE built from scratch in PyTorch, reaching 0.85 Spearman correlation on the STS benchmark.',
    href: 'https://github.com/ron-42/simcse-from-scratch',
  },
  {
    name: 'AI Digest 2.0',
    description:
      'An automated pipeline that fetches, filters, and ranks AI news with an LLM, then posts the daily digest to Teams.',
    href: 'https://github.com/ron-42/AIDigest-2.0',
  },
  {
    name: 'Agno AGI Framework',
    description: 'Contributions to agentic framework internals.',
    href: 'https://github.com/ron-42/agno',
  },
]

export interface ResearchItem {
  title: string
  venue: string
  description: string
  href: string
  ongoing?: boolean
}

export const research: ResearchItem[] = [
  {
    title:
      'Pixels for Programs? A Cross-Provider Case Study of Input-Token Accounting for Source Code as Text and Images',
    venue: 'arXiv preprint',
    description:
      'Measures how Anthropic, OpenAI, and Google count input tokens when code is sent as text versus rendered images, across 675 pairs and 15 model aliases.',
    href: 'https://arxiv.org/abs/2607.21672',
  },
  {
    title:
      'Empirical Evaluation of Quantum Kernel Methods for Classification: A Comparative Study with Classical Kernels',
    venue: 'Submitted to Frontiers in Quantum Science and Technology',
    description:
      'A 324-cell benchmark plus 4 real datasets. Once tuned, quantum kernels are statistically indistinguishable from a tuned RBF on the real data.',
    href: 'https://arxiv.org/abs/2610.42029',
  },
  {
    title:
      'Compact Quantum Channel Attention for Static ASL Recognition: A Controlled Study',
    venue: 'Submitted to Quantum Machine Intelligence',
    description:
      'An 8-qubit simulated circuit as a channel-attention gate on DenseNet, with 7.5x fewer parameters than squeeze-and-excitation. Found no quantum advantage under leave-one-signer-out testing.',
    href: 'https://arxiv.org/abs/2611.10544',
  },
  {
    title:
      'Enhancing Deep Fake Image Generation and Detection Through Transfer Learning',
    venue: 'Springer LNNS, AICTA 2024',
    description:
      'GANs for synthetic face generation paired with a fine-tuned DenseNet121 for detection, on a custom 5,000 image dataset.',
    href: 'https://link.springer.com/chapter/10.1007/978-981-95-0701-6_25',
  },
]

export interface SkillGroup {
  label: string
  items: string
}

export const skills: SkillGroup[] = [
  {
    label: 'Evaluation',
    items: 'LLM-as-a-judge, benchmark design, statistical testing',
  },
  {
    label: 'Agentic AI',
    items: 'MCP, LangGraph, LangChain, Agno, Mem0, Pinecone',
  },
  {
    label: 'Backend',
    items: 'Python, FastAPI, Flask, PostgreSQL, Neo4j, Docker, Kubernetes',
  },
  { label: 'Frontend', items: 'React, JavaScript, Streamlit' },
  { label: 'Tools', items: 'Git, Linux, AWS, CI/CD' },
]

export const connect = {
  github: 'https://github.com/ron-42',
  linkedin: 'https://www.linkedin.com/in/ronak-bhalgami/',
  scholar: 'https://scholar.google.com/citations?user=oR7BdI0AAAAJ&hl=en',
  twitter: 'https://x.com/Iamronakdotdev',
  email: 'ronak42.b@gmail.com',
  resume:
    'https://drive.google.com/file/d/1OabRj1myWvgZsZFnU6xjT5KcFO6xk-iw/view',
}
