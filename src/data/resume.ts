export interface ExperienceEntry {
  company: string
  role: string
  period: string
  description: string
  current?: boolean
}

export const experience: ExperienceEntry[] = [
  {
    company: 'Middleware.io (YC W23)',
    role: 'AI Engineer',
    period: 'Feb 2026 to Present',
    description:
      "Building OpsAI's investigation flows, GitHub/K8s agents, and guarded auto-remediation.",
    current: true,
  },
  {
    company: 'Mindarray Systems / Motadata',
    role: 'Associate AI/ML Engineer',
    period: 'May 2025 to Jan 2026',
    description:
      'Shipped LangGraph agentic workflows, an MCP server + FastAPI for ITSM automation, a Neo4j knowledge graph (1M+ nodes) for RCA, and RAG-based ticket similarity.',
  },
  {
    company: 'Mindarray Systems',
    role: 'AI/ML Engineer Intern',
    period: 'Aug 2024 to May 2025',
    description:
      'Built an SQL-integrated LLM chatbot (FastAPI + Docker) and optimized data pipelines for SLA prediction.',
  },
]

export interface Project {
  name: string
  description: string
  href: string
}

export const projects: Project[] = [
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
    title: 'Hybrid Quantum Neural Networks for Sign Language',
    venue: 'Ongoing research',
    description:
      'Exploring quantum attention layers on a DenseNet121 backbone for ASL alphabet classification, focused on parameter and sample efficiency.',
    href: 'https://github.com/ron-42/hybrid-qnn-sign',
    ongoing: true,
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
  twitter: 'https://x.com/Iamronakdotdev',
  email: 'ronak42.b@gmail.com',
  resume:
    'https://drive.google.com/file/d/1OabRj1myWvgZsZFnU6xjT5KcFO6xk-iw/view',
}
