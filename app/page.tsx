'use client'
import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import {
  Download,
  ExternalLink,
  Mail,
  Phone,
  MapPin,
  Copy,
  Check,
  Send,
  Bot,
  User,
  Sparkles,
  Cpu,
  Layers,
  Zap,
  Cloud,
  Database,
  Wrench,
  GraduationCap,
  Briefcase,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  RefreshCw,
  Code2,
  Clock,
  ShieldCheck,
  Terminal
} from 'lucide-react';

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function LinkedinIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

// ============================================================================
// DATA: RESUME CONTENT FOR ABHISHEK SHINDE
// ============================================================================

const EXPERIENCES: Array<{
  role: string;
  company: string;
  location: string;
  period: string;
  duration: string;
  badge: string;
  summary: string;
  metrics: Array<{ value: string; label: string }>;
  highlights: Array<{
    title: string;
    tag: string;
    description: string;
  }>;
  techStack: string[];
}> = [
    {
      role: 'Full Stack AI Engineer',
      company: 'Byldd',
      location: 'Nashik, Maharashtra',
      period: 'May 2022 – Aug 25, 2026',
      duration: '4+ Years',
      badge: 'Latest Role',
      summary:
        'Architected end-to-end MERN, Next.js, and multi-agent LLM platforms across fashion-tech, health-tech, ed-tech, and healthcare social products.',
      metrics: [
        { value: '35%', label: 'System Performance Boost' },
        { value: '20%', label: 'Faster Time-to-Market' },
        { value: '25%', label: 'Team Velocity Lift' },
        { value: '90%+', label: 'Client Satisfaction' }
      ],
      highlights: [
        {
          title: 'AI Fashion Styling & Wardrobe Platform',
          tag: '90–95% Accuracy • 500ms–1s',
          description:
            'Architected a multi-agent orchestration framework using LangGraph, LangChain, and vector database-backed RAG with multimodal OCR and generative image pipelines for real-time closet and outfit editing over WebSockets.'
        },
        {
          title: 'Health-Tech Diagnostic & E-Commerce System',
          tag: '7 Wellness Domains',
          description:
            'Engineered a multi-agent diagnostic engine parsing blood reports via multimodal OCR and LLM reasoning to detect micronutrient deficiencies and generate personalized supplement protocols, integrated with Razorpay, Stripe, Delhivery shipping, and WhatsApp Business API.'
        },
        {
          title: 'White Coat Romance — Healthcare Dating Platform',
          tag: '150+ Medical Degrees',
          description:
            'Built domain, specialty, degree, and education-based matching algorithms for doctors and healthcare professionals, alongside NPI/medical license verification workflows, mutual matching, private chat, and community groups using React.js, Next.js, Node.js, Express.js, MongoDB, Material UI, and Tailwind CSS.'
        },
        {
          title: 'EdTech Automated Assignment Evaluator',
          tag: 'Grades 1–10 OCR',
          description:
            'Designed an assignment evaluation engine with LangChain, LangGraph, and OpenAI GPT APIs to OCR-process handwritten and scanned student work, automating rubric scoring, feedback, and performance summaries.'
        },
        {
          title: 'Agentic AI Developer Workflows (MCP & BMAD)',
          tag: 'Engineering Automation',
          description:
            'Introduced MCP servers, Claude Code, and Gemini CLI with the BMAD framework into the SDLC, building autonomous task agents and single-command pipelines that automate multi-step engineering workflows.'
        },
        {
          title: 'Mentorship & Architecture Standardization',
          tag: 'Team Leadership',
          description:
            'Led code reviews, API standardization, and reusable full-stack architecture patterns while mentoring junior engineers across multiple production client releases.'
        }
      ],
      techStack: [
        'React.js',
        'Next.js',
        'Node.js',
        'Express.js',
        'MongoDB',
        'TypeScript',
        'Material UI',
        'Tailwind CSS',
        'LangGraph',
        'LangChain',
        'Agentic RAG',
        'WebSockets',
        'Redis',
        'Pinecone / Qdrant',
        'MCP',
        'Razorpay / Stripe'
      ]
    },
    {
      role: 'Educational Mentor',
      company: 'Attain U',
      location: 'Bangalore, Karnataka',
      period: 'Jan 2021 – Feb 2022',
      duration: '1+ Year',
      badge: 'Mentorship',
      summary:
        'Mentored aspiring full-stack engineers in MERN architecture, RESTful backend design, debugging, and production-ready capstone delivery.',
      metrics: [
        { value: 'MERN', label: 'Core Stack Coaching' },
        { value: 'REST & MVC', label: 'Architecture Guidance' },
        { value: '1:1', label: 'Code & Logic Reviews' },
        { value: 'Full-Stack', label: 'Capstone Delivery' }
      ],
      highlights: [
        {
          title: 'Full-Stack MERN Mentorship',
          tag: 'MongoDB • Express • React • Node',
          description:
            'Guided students end-to-end across frontend and backend development, strengthening fundamentals in JavaScript, React.js, Node.js, Express.js, and MongoDB.'
        },
        {
          title: 'Clean Architecture & API Design',
          tag: 'RESTful APIs • MVC',
          description:
            'Coached learners on implementing MVC architecture, RESTful API endpoints, modular project structuring, and clean coding practices.'
        },
        {
          title: 'Hands-On Debugging & Logic Building',
          tag: 'Problem Solving',
          description:
            'Provided real-time support for algorithmic logic building, troubleshooting complex bugs, and shipping real-world full-stack applications.'
        },
        {
          title: 'Progress Reporting & Technical Practices',
          tag: 'Project Outcomes',
          description:
            'Evaluated student milestones with structured progress reports and introduced modern tooling and workflows to elevate project quality.'
        }
      ],
      techStack: [
        'MongoDB',
        'Express.js',
        'React.js',
        'Node.js',
        'JavaScript (ES6+)',
        'RESTful APIs',
        'MVC Architecture',
        'Git & GitHub'
      ]
    }
  ];

const PROJECTS = [
  {
    id: 'health-tech',
    title: 'Personalized Health-Tech E-Commerce & Diagnostic Platform',
    period: 'Dec 2025 – Aug 2026',
    role: 'Full Stack AI Engineer',
    badge: 'Featured',
    demoUrl: 'https://app-stg.ollinwellness.com/',
    features: [
      'Built a multi-agent diagnostic analyzer parsing blood reports via OCR and LLM reasoning to detect deficiencies and generate personalized supplement protocols across 7 health domains.',
      'Integrated end-to-end transactional workflows including Razorpay checkout, Delhivery automated dispatch tracking, and WhatsApp reminder schedules.'
    ],
    techStack: [
      'MongoDB',
      'Express.js',
      'Node.js',
      'React Native',
      'Next.js',
      'LangGraph',
      'Multimodal OCR',
      'Razorpay',
      'Delhivery API',
      'WhatsApp Business API'
    ]
  },
  {
    id: 'fashion-stylist',
    title: 'AI Multi-Agent Fashion Stylist & Wardrobe Platform',
    period: 'Oct 2024 – Sep 2025',
    role: 'Full Stack AI Engineer',
    badge: 'Featured',
    demoUrl: 'https://poshfit.ai/',
    features: [
      'Architected a multi-agent RAG framework with WebSockets, delivering real-time fashion recommendations at 90-95% accuracy with low-latency response times.',
      'Built multimodal OCR and vision pipelines for dynamic closet image analysis, outfit manipulation, and personalized trend-matching.'
    ],
    techStack: [
      'MongoDB',
      'Express.js',
      'Node.js',
      'Next.js',
      'LangGraph',
      'LangChain',
      'OpenAI GPT-4 Vision',
      'Pinecone',
      'Qdrant',
      'WebSockets',
      'Redis',
      'RESTful APIs'
    ]
  },
  {
    id: 'edtech-assessment',
    title: 'AI-Powered Educational Assessment Platform',
    period: 'Sep 2023 – Sep 2024',
    role: 'Full Stack AI Engineer',
    badge: 'Featured',
    demoUrl: null,
    features: [
      'Built an automated grading engine utilizing prompt chaining and OCR to evaluate handwritten/scanned student assignments across Grades 1-10.',
      'Automated rubric-based scoring, personalized feedback generation, and summary reporting to streamline high-volume evaluation workflows.'
    ],
    techStack: [
      'MongoDB',
      'Express.js',
      'Node.js',
      'Next.js',
      'LangChain',
      'LangGraph',
      'OpenAI GPT-4 APIs',
      'Multimodal OCR',
      'RESTful APIs'
    ]
  },
  {
    id: 'whitecoat-romance',
    title: 'White Coat Romance — Healthcare Professionals Dating Platform',
    period: 'Live Production',
    role: 'Full Stack Developer',
    badge: 'Live Platform',
    demoUrl: 'https://whitecoatromance.com/',
    features: [
      'Engineered matching algorithms pairing doctors and healthcare professionals by medical domain, 150+ degree types (MD, DO, DDS, PharmD, NP, PA), education background, and lifestyle preferences.',
      'Built credential verification workflows (NPI / medical license validation), mutual matching, private chat, and interest-based community groups across a responsive Material UI and Tailwind CSS frontend.'
    ],
    techStack: [
      'React.js',
      'Next.js',
      'Node.js',
      'Express.js',
      'MongoDB',
      'Material UI',
      'Tailwind CSS',
      'RESTful APIs'
    ]
  }
];

const SKILL_ACCENT_STYLES: Record<
  'cyan' | 'violet' | 'emerald' | 'teal',
  { iconBox: string; titleText: string; dot: string; cardHover: string }
> = {
  cyan: {
    iconBox: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-400',
    titleText: 'text-cyan-300',
    dot: 'bg-cyan-400',
    cardHover: 'hover:border-cyan-500/45 hover:shadow-violet-950/30'
  },
  violet: {
    iconBox: 'border-violet-500/30 bg-violet-500/10 text-violet-400',
    titleText: 'text-violet-300',
    dot: 'bg-violet-400',
    cardHover: 'hover:border-violet-500/45 hover:shadow-violet-950/30'
  },
  emerald: {
    iconBox: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400',
    titleText: 'text-emerald-300',
    dot: 'bg-emerald-400',
    cardHover: 'hover:border-emerald-500/45 hover:shadow-emerald-950/30'
  },
  teal: {
    iconBox: 'border-teal-500/30 bg-teal-500/10 text-teal-400',
    titleText: 'text-teal-300',
    dot: 'bg-teal-400',
    cardHover: 'hover:border-teal-500/45 hover:shadow-teal-950/30'
  }
};

const SKILL_CATEGORIES: Array<{
  number: string;
  title: string;
  level?: string;
  accent: 'cyan' | 'violet' | 'emerald' | 'teal';
  icon: React.ComponentType<{ className?: string }>;
  summary: string;
  skills: string[];
  details: Array<{ heading: string; description: string }>;
}> = [
    {
      number: '01',
      title: 'Frontend',
      accent: 'cyan',
      icon: Code2,
      summary:
        'Modern UI engineering for fast, polished, responsive web and mobile products.',
      skills: [
        'JavaScript (ES6+)',
        'TypeScript',
        'React.js',
        'React Native',
        'Next.js',
        'Tailwind CSS',
        'Material UI'
      ],
      details: [
        {
          heading: 'Frontend Stack',
          description:
            'JavaScript (ES6+), TypeScript, React.js, React Native, Next.js, Tailwind CSS, and Material UI for responsive UI development.'
        },
        {
          heading: 'UI Engineering',
          description:
            'Reusable component architectures, interactive AI chat interfaces, e-commerce checkouts, dashboards, and mobile-first layouts.'
        },
        {
          heading: 'Application Features',
          description:
            'Real-time WebSocket streaming views, onboarding and verification flows, dynamic matching filters, and API-connected pages.'
        }
      ]
    },
    {
      number: '02',
      title: 'Backend',
      accent: 'violet',
      icon: Layers,
      summary:
        'API-first backend architectures with scalable microservices and production integrations.',
      skills: [
        'Node.js',
        'Express.js',
        'Microservices',
        'RESTful APIs',
        'WebSockets'
      ],
      details: [
        {
          heading: 'Backend Stack',
          description:
            'Node.js, Express.js, and microservices-based architectures delivering clean service boundaries and reliable business logic.'
        },
        {
          heading: 'API & Real-Time Layer',
          description:
            'RESTful API design, standardized service contracts, request validation, and WebSocket infrastructure sustaining 500ms–1s latency.'
        },
        {
          heading: 'Integrations',
          description:
            'Razorpay and Stripe payment workflows, Delhivery automated dispatch tracking, and Meta Graph API (WhatsApp Business API).'
        }
      ]
    },
    {
      number: '03',
      title: 'Databases',
      accent: 'teal',
      icon: Database,
      summary:
        'Multi-model data storage, low-latency caching, and vector search across AI applications.',
      skills: [
        'MongoDB',
        'PostgreSQL',
        'Redis',
        'Pinecone',
        'Qdrant',
        'Firebase',
        'Supabase'
      ],
      details: [
        {
          heading: 'Primary Databases',
          description:
            'MongoDB (Mongoose), PostgreSQL (with JSONB), CouchDB, Firebase, and Supabase across full-stack platforms and dashboards.'
        },
        {
          heading: 'Vector & Caching Layer',
          description:
            'Pinecone and Qdrant vector databases for semantic RAG retrieval paired with Redis caching for real-time responsiveness.'
        },
        {
          heading: 'Product Data Modeling',
          description:
            'Blood-panel diagnostic protocols, wardrobe embeddings, student evaluation records, and healthcare profile matching queries.'
        }
      ]
    },
    {
      number: '04',
      title: 'DevOps & Cloud',
      level: 'Beginner Level',
      accent: 'cyan',
      icon: Cloud,
      summary:
        'Foundational experience with cloud storage, basic container setups, and automated CI/CD workflows.',
      skills: [
        'AWS S3',
        'AWS EC2',
        'AWS SES',
        'Docker',
        'GitHub Actions',
        'CI/CD'
      ],
      details: [
        {
          heading: 'Cloud Basics',
          description:
            'Hands-on familiarity with AWS S3 file uploads, basic EC2 instance setup, and SES transactional email configuration.'
        },
        {
          heading: 'Containers & Deployment',
          description:
            'Foundational Docker usage for local development environments and assisting with staging/production app deployments.'
        },
        {
          heading: 'CI/CD Fundamentals',
          description:
            'Working with existing GitHub Actions workflows for automated build checks, linting, and code delivery.'
        }
      ]
    },
    {
      number: '05',
      title: 'Tools & Workflow',
      accent: 'violet',
      icon: Wrench,
      summary:
        'Version control, developer tooling, and agile execution for high-velocity engineering teams.',
      skills: [
        'Git',
        'GitHub',
        'Bitbucket',
        'VS Code',
        'Cursor',
        'Windsurf',
        'Antigravity',
        'Agile / Scrum'
      ],
      details: [
        {
          heading: 'Version Control & Collaboration',
          description:
            'Git, GitHub, and Bitbucket workflows supporting structured code reviews, branching strategies, and team-wide API standards.'
        },
        {
          heading: 'Developer Environments',
          description:
            'VS Code and Cursor powered by AI coding workflows, reusable architecture templates, and automated quality checks.'
        },
        {
          heading: 'Engineering Delivery',
          description:
            'Agile/Scrum lifecycles, developer mentorship, and architecture standardization cutting time-to-market by 20%.'
        }
      ]
    },
    {
      number: '06',
      title: 'AI Tools & Agentic Systems',
      accent: 'emerald',
      icon: Cpu,
      summary:
        'Agentic AI workflows, RAG pipelines, MCP integrations, and multimodal OCR automation.',
      skills: [
        'LangGraph',
        'LangChain',
        'Agentic RAG',
        'MCP',
        'GPT-4 Vision',
        'Claude Code',
        'Gemini CLI',
        'BMAD Method'
      ],
      details: [
        {
          heading: 'Agentic AI & Orchestration',
          description:
            'Multi-agent pipelines with LangGraph and LangChain, prompt chaining, and self-correcting workflows achieving 90–95% accuracy.'
        },
        {
          heading: 'RAG & Multimodal Vision',
          description:
            'Retrieval-Augmented Generation with Pinecone/Qdrant alongside GPT-4 Vision and multimodal OCR for blood reports, closets, and grading.'
        },
        {
          heading: 'MCP & AI Dev Automation',
          description:
            'Model Context Protocol (MCP) servers, Claude Code, Gemini CLI, and BMAD framework automating multi-step engineering workflows.'
        }
      ]
    }
  ];

const AI_PRODUCTIVITY_STACK: Array<{
  title: string;
  category: string;
  description: string;
  accent: 'cyan' | 'violet' | 'emerald' | 'teal';
  activeBars: number;
  icon: React.ComponentType<{ className?: string }>;
}> = [
    {
      title: 'Claude Code',
      category: 'EXECUTION AGENT',
      description:
        'Accelerates code refactors, feature scaffolding, and multi-file engineering tasks.',
      accent: 'cyan',
      activeBars: 3,
      icon: Terminal
    },
    {
      title: 'LangGraph',
      category: 'WORKFLOW LAYER',
      description:
        'Orchestrates stateful multi-agent loops, branching logic, and self-correcting AI pipelines.',
      accent: 'violet',
      activeBars: 3,
      icon: Layers
    },
    {
      title: 'Agentic AI',
      category: 'AUTONOMOUS EXECUTION',
      description:
        'Multi-agent reasoning loops, tool execution, and self-directed production task completion.',
      accent: 'emerald',
      activeBars: 2,
      icon: Bot
    },
    {
      title: 'Model Context Protocol',
      category: 'MCP ARCHITECTURE',
      description:
        'Connects LLMs to local developer tools, APIs, and databases via context servers.',
      accent: 'violet',
      activeBars: 3,
      icon: Cpu
    },
    {
      title: 'RAG & Vector Search',
      category: 'KNOWLEDGE GROUNDING',
      description:
        'Semantic retrieval with Pinecone and Qdrant for low-hallucination, context-grounded responses.',
      accent: 'emerald',
      activeBars: 2,
      icon: Database
    },
    {
      title: 'Gemini CLI',
      category: 'TERMINAL AUTOMATION',
      description:
        'Single-command terminal workflows automating code analysis, generation, and engineering tasks.',
      accent: 'cyan',
      activeBars: 2,
      icon: Zap
    },
    {
      title: 'LangChain & Prompting',
      category: 'ORCHESTRATION',
      description:
        'Connects structured LLM reasoning, prompt chaining, and multimodal OCR into product workflows.',
      accent: 'violet',
      activeBars: 3,
      icon: Sparkles
    },
    {
      title: 'Cursor & BMAD Method',
      category: 'PROCESS AUTOMATION',
      description:
        'AI-first IDE workflows with structured BMAD pipelines for rapid product delivery.',
      accent: 'emerald',
      activeBars: 2,
      icon: Code2
    }
  ];

const ProductivityStackCarousel = () => {
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef(false);
  const offsetRef = useRef(0);

  useEffect(() => {
    const track = trackRef.current;
    const firstGroup = track?.firstElementChild as HTMLElement | null;
    if (!track || !firstGroup) return;

    let loopWidth = firstGroup.getBoundingClientRect().width;
    const resizeObserver = new ResizeObserver(() => {
      loopWidth = firstGroup.getBoundingClientRect().width;
    });
    resizeObserver.observe(firstGroup);

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 52;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!pausedRef.current && loopWidth > 0) {
        offsetRef.current = (offsetRef.current + dt * speedPxPerSec) % loopWidth;
        track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div
      className="relative mx-auto max-w-6xl overflow-hidden py-2"
      onMouseEnter={() => {
        pausedRef.current = true;
      }}
      onMouseLeave={() => {
        pausedRef.current = false;
      }}
    >
      {/* Left & Right Edge Fade Masks */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#09090C] to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#09090C] to-transparent sm:w-28" />

      <div ref={trackRef} className="flex w-max will-change-transform">
        {[false, true].map((isDuplicate, groupIdx) => (
          <div
            key={groupIdx}
            aria-hidden={isDuplicate}
            className="flex shrink-0 gap-5 pr-5"
          >
            {AI_PRODUCTIVITY_STACK.map((item) => {
              const Icon = item.icon;
              const accent = SKILL_ACCENT_STYLES[item.accent];
              return (
                <div
                  key={`${groupIdx}-${item.title}`}
                  className={`group flex w-[280px] shrink-0 cursor-pointer flex-col justify-start rounded-2xl border border-[#23232A] bg-gradient-to-b from-[#16161B] to-[#111115] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:w-[320px] ${accent.cardHover}`}
                >
                  {/* Top Row: Icon + Category Label & 3-bar Indicator */}
                  <div className="mb-6 flex items-start justify-between gap-3">
                    <div
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition group-hover:scale-105 ${accent.iconBox}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>

                    <div className="flex flex-col items-end gap-1.5">
                      <span className="text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
                        {item.category}
                      </span>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3].map((bar) => (
                          <span
                            key={bar}
                            className={`h-[3px] rounded-full transition-all ${bar <= item.activeBars
                              ? `w-3.5 ${accent.dot}`
                              : 'w-2 bg-slate-700'
                              }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Bottom Content: Title & Description */}
                  <div>
                    <h3 className="text-base font-bold text-[#F4F4F5]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#A1A1AA]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
};

const TECH_SYMBOLS = {
  TypeScript: (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="3" fill="#3178C6" />
      <path
        fill="#FFFFFF"
        d="M13.5 11.2H11.4V17.5H9.8V11.2H7.7V9.8H13.5V11.2ZM18.8 15.6C18.8 16.8 17.8 17.7 16.2 17.7C15.2 17.7 14.3 17.4 13.8 16.9L14.6 15.7C15 16.1 15.6 16.3 16.2 16.3C16.8 16.3 17.2 16.1 17.2 15.7C17.2 15.3 16.8 15.1 16 14.8C14.7 14.4 14 13.8 14 12.6C14 11.4 15 10.6 16.5 10.6C17.4 10.6 18.1 10.8 18.7 11.3L17.9 12.5C17.5 12.2 17 12 16.5 12C15.9 12 15.6 12.2 15.6 12.5C15.6 12.9 16 13.1 16.8 13.4C18.1 13.8 18.8 14.4 18.8 15.6Z"
      />
    </svg>
  ),
  React: (
    <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
      <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.5" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)" stroke="#61DAFB" strokeWidth="1.5" />
      <ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)" stroke="#61DAFB" strokeWidth="1.5" />
    </svg>
  ),
  Next: (
    <svg viewBox="0 0 24 24" className="h-full w-full" aria-hidden="true">
      <circle cx="12" cy="12" r="10" fill="#F4F4F5" />
      <path d="M8.7 16.3V8.2H10.3L15.6 15.8V8.2H17V16.3H15.4L10.1 8.8V16.3H8.7Z" fill="#09090C" />
    </svg>
  ),
  Node: (
    <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden="true">
      <path d="M12 2.2L20.5 7.1V16.9L12 21.8L3.5 16.9V7.1L12 2.2Z" fill="#5FA04E" />
      <path d="M9.4 15.2V8.8H10.8L13.8 13.3V8.8H15V15.2H13.6L10.6 10.7V15.2H9.4Z" fill="#FFFFFF" />
    </svg>
  ),
  Express: (
    <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden="true">
      <rect width="20" height="20" x="2" y="2" rx="5" fill="#18181B" stroke="#52525B" strokeWidth="1.2" />
      <text
        x="12"
        y="15.2"
        textAnchor="middle"
        fill="#F4F4F5"
        fontSize="10.5"
        fontWeight="700"
        fontFamily="system-ui, -apple-system, sans-serif"
      >
        ex
      </text>
    </svg>
  ),
  MongoDB: (
    <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden="true">
      <path
        d="M12 2.5C12 2.5 7.2 7.4 7.2 13.1C7.2 16.6 9.3 19.3 11.4 20.3L12 21.8L12.6 20.3C14.7 19.3 16.8 16.6 16.8 13.1C16.8 7.4 12 2.5 12 2.5Z"
        fill="#47A248"
      />
      <path d="M12 5.2V20.5" stroke="#A7F3D0" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  ),
  LangGraph: (
    <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden="true">
      <path
        d="M6.5 7.5L12 5.2L17.5 7.5M6.5 7.5L12 12M17.5 7.5L12 12M12 12V18.5"
        stroke="#A855F7"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="6.5" cy="7.5" r="2.2" fill="#22D3EE" />
      <circle cx="17.5" cy="7.5" r="2.2" fill="#A855F7" />
      <circle cx="12" cy="12" r="2.3" fill="#2DD4BF" />
      <circle cx="12" cy="18.5" r="2.2" fill="#34D399" />
    </svg>
  ),
  AgenticAI: (
    <svg viewBox="0 0 24 24" className="h-full w-full" fill="none" aria-hidden="true">
      <path
        d="M12 3L14.2 8.2L19.5 10L14.2 11.8L12 17L9.8 11.8L4.5 10L9.8 8.2L12 3Z"
        fill="url(#aiSparkGrad)"
      />
      <circle cx="18" cy="17.5" r="2" fill="#34D399" />
      <circle cx="6.5" cy="17" r="1.5" fill="#A855F7" />
      <defs>
        <linearGradient id="aiSparkGrad" x1="4.5" y1="3" x2="19.5" y2="17" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A855F7" />
          <stop offset="0.5" stopColor="#22D3EE" />
          <stop offset="1" stopColor="#34D399" />
        </linearGradient>
      </defs>
    </svg>
  )
};

const HeroProfileOrb = () => {
  const cardRef = useRef<HTMLDivElement>(null);
  const bezelRef = useRef<HTMLDivElement>(null);
  const auraRef = useRef<HTMLDivElement>(null);
  const hairlineRef = useRef<HTMLDivElement>(null);
  const tiltTargetRef = useRef({ rx: 0, ry: 0 });
  const tiltCurrentRef = useRef({ rx: 0, ry: 0 });

  useEffect(() => {
    let rafId = 0;
    const startTime = performance.now();

    const animate = (now: number) => {
      const t = (now - startTime) / 1000;

      // Gentle breathing levitation
      const floatY = Math.sin(t * 1.05) * 4;

      // Smooth damped 3D magnetic tilt interpolation
      const target = tiltTargetRef.current;
      const cur = tiltCurrentRef.current;
      const ease = 0.08;
      cur.rx += (target.rx - cur.rx) * ease;
      cur.ry += (target.ry - cur.ry) * ease;

      if (cardRef.current) {
        cardRef.current.style.transform = `perspective(1000px) translate3d(0, ${floatY.toFixed(2)}px, 0) rotateX(${cur.rx.toFixed(2)}deg) rotateY(${cur.ry.toFixed(2)}deg)`;
      }

      // Slow, deliberate liquid bezel rotation
      if (bezelRef.current) {
        bezelRef.current.style.transform = `rotate(${((t * 18) % 360).toFixed(2)}deg)`;
      }

      // Counter-drifting architectural hairline glint
      if (hairlineRef.current) {
        hairlineRef.current.style.transform = `rotate(-${((t * 9) % 360).toFixed(2)}deg)`;
      }

      // Velvety breathing aurora glow strictly behind portrait
      if (auraRef.current) {
        const pulseScale = 1 + Math.sin(t * 0.85) * 0.05;
        auraRef.current.style.transform = `rotate(-${((t * 10) % 360).toFixed(2)}deg) scale(${pulseScale.toFixed(3)})`;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width;
    const ny = (e.clientY - rect.top) / rect.height;
    tiltTargetRef.current = {
      rx: (0.5 - ny) * 8,
      ry: (nx - 0.5) * 8
    };
  };

  const handleMouseLeave = () => {
    tiltTargetRef.current = { rx: 0, ry: 0 };
  };

  return (
    <div
      className="relative flex items-center justify-center p-6 sm:p-8"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Velvety Breathing Aurora Halo (Isolated Behind Portrait) */}
      <div
        ref={auraRef}
        className="pointer-events-none absolute h-64 w-64 rounded-full opacity-50 blur-3xl will-change-transform sm:h-72 sm:w-72"
        style={{
          zIndex: 0,
          background:
            'conic-gradient(from 0deg, rgba(168,85,247,0.48), rgba(34,211,238,0.42), rgba(52,211,153,0.38), rgba(129,140,248,0.42), rgba(168,85,247,0.48))'
        }}
      />

      {/* 3D Interactive Portrait Frame */}
      <div
        ref={cardRef}
        className="relative flex h-64 w-64 items-center justify-center rounded-full will-change-transform sm:h-72 sm:w-72"
        style={{
          zIndex: 10,
          boxShadow: '0 24px 60px rgba(0, 0, 0, 0.75)'
        }}
      >
        {/* Ultra-Fine Architectural Hairline Ring with Moving Specular Arc */}
        <div
          ref={hairlineRef}
          className="pointer-events-none absolute rounded-full will-change-transform"
          style={{ inset: '-14px' }}
        >
          <svg viewBox="0 0 320 320" className="h-full w-full" fill="none" aria-hidden="true">
            <defs>
              <linearGradient id="luxuryArcGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
                <stop offset="45%" stopColor="#22d3ee" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
              </linearGradient>
            </defs>
            <circle
              cx="160"
              cy="160"
              r="158"
              stroke="rgba(255,255,255,0.08)"
              strokeWidth="1"
            />
            <circle
              cx="160"
              cy="160"
              r="158"
              stroke="url(#luxuryArcGrad)"
              strokeWidth="1.5"
              strokeDasharray="135 858"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Liquid Multi-Stop Specular Bezel */}
        <div
          ref={bezelRef}
          className="absolute inset-0 rounded-full will-change-transform"
          style={{
            padding: '4px',
            background:
              'conic-gradient(from 0deg, #a855f7, #818cf8, #22d3ee, rgba(255,255,255,0.9), #34d399, #22d3ee, #a855f7)'
          }}
        >
          <div className="h-full w-full rounded-full bg-[#09090C]" />
        </div>

        {/* Crystal-Clear Portrait Image (Zero Overlays) */}
        <div
          className="relative overflow-hidden rounded-full border-4 border-[#09090C] bg-[#121216]"
          style={{
            zIndex: 2,
            width: 'calc(100% - 8px)',
            height: 'calc(100% - 8px)'
          }}
        >
          <Image
            src="/latest_image_resized.jpg"
            alt="Abhishek Shinde"
            fill
            sizes="(max-width: 640px) 248px, 280px"
            preload
            className="object-cover object-top"
          />
        </div>
      </div>
    </div>
  );
};

const SectionHeader = ({
  badge,
  title,
  accent,
  subtitle
}: {
  badge: string;
  title: string;
  accent?: string;
  subtitle?: string;
}) => (
  <div className="portfolio-section-header mx-auto mb-12 max-w-2xl text-center">
    <span className="inline-flex items-center rounded-full border border-violet-500/30 bg-violet-500/10 px-4 py-1 text-[11px] font-bold uppercase tracking-widest text-violet-300">
      {badge}
    </span>
    <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#F4F4F5] sm:text-4xl">
      {title}
      {accent ? (
        <>
          {' '}
          <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            {accent}
          </span>
        </>
      ) : null}
    </h2>
    <div className="mx-auto mt-3 h-[2px] w-28 rounded-full bg-gradient-to-r from-transparent via-violet-400/70 to-transparent" />
    {subtitle ? (
      <p className="mt-4 text-base text-[#A1A1AA]">{subtitle}</p>
    ) : null}
  </div>
);

const METRIC_HIGHLIGHTS = new Set([
  '90–95% accuracy',
  '90-95% accuracy',
  '90–95% response accuracy',
  '500ms–1s latency',
  '7 wellness domains',
  '7 health domains',
  '150+ degree types',
  'Grades 1–10',
  'Grades 1-10',
  '20%',
  '4+ years',
  '1.5+ years'
]);

const TECH_HIGHLIGHTS = [
  'NPI / medical license validation',
  'NPI/medical license verification',
  'Model Context Protocol (MCP)',
  'vector database-backed RAG',
  'WhatsApp Business API',
  'JavaScript (ES6+)',
  'multi-agent RAG',
  'OpenAI GPT-4 APIs',
  'OpenAI GPT APIs',
  'MVC architecture',
  'Multimodal OCR',
  'multimodal OCR',
  'BMAD framework',
  'GPT-4 Vision',
  'Agentic RAG',
  'RESTful APIs',
  'LLM reasoning',
  'React Native',
  'Material UI',
  'Tailwind CSS',
  'Claude Code',
  'MCP servers',
  'Gemini CLI',
  'TypeScript',
  'JavaScript',
  'Express.js',
  'WebSockets',
  'LangGraph',
  'LangChain',
  'PostgreSQL',
  'Pinecone',
  'Qdrant',
  'Supabase',
  'Firebase',
  'React.js',
  'Next.js',
  'Node.js',
  'MongoDB',
  'Razorpay',
  'Delhivery',
  'Docker',
  'Stripe',
  'Redis',
  'AWS'
];

const ALL_HIGHLIGHT_TERMS = [
  ...Array.from(METRIC_HIGHLIGHTS),
  ...TECH_HIGHLIGHTS
].sort((a, b) => b.length - a.length);

const HIGHLIGHT_REGEX = new RegExp(
  `(${ALL_HIGHLIGHT_TERMS.map((t) =>
    t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  ).join('|')})`,
  'g'
);

const HighlightKeywords = ({ text }: { text: string }) => {
  const parts = text.split(HIGHLIGHT_REGEX);
  return (
    <>
      {parts.map((part, idx) => {
        if (!part) return null;
        if (METRIC_HIGHLIGHTS.has(part)) {
          return (
            <strong key={idx} className="font-semibold text-emerald-300">
              {part}
            </strong>
          );
        }
        if (TECH_HIGHLIGHTS.includes(part)) {
          return (
            <strong key={idx} className="font-semibold text-[#F4F4F5]">
              {part}
            </strong>
          );
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
};

const EDUCATION: Array<{
  institution: string;
  degree: string;
  field: string;
  date: string;
  image: string;
  imageClass: string;
  bannerBg: string;
}> = [
    {
      institution: 'Vinayaka Missions Sikkim University',
      degree: 'Bachelor of Science (BS)',
      field: 'Computer Science',
      date: 'May 2024',
      image: '/education/vmsu.jpg',
      imageClass: 'edu-img-vmsu object-cover',
      bannerBg: 'bg-[#0C0C0F]'
    },
    {
      institution: 'Attain U',
      degree: 'Specialization',
      field: 'Software Engineering - Full Stack Web Development (MERN)',
      date: 'May 2022',
      image: '/education/attainu.png',
      imageClass: 'edu-img-contain object-contain p-4',
      bannerBg: 'edu-banner-light bg-white'
    },
    {
      institution: 'Guru Gobind Singh College of Engineering & Research Centre',
      degree: 'Bachelor of Engineering (B.E.)',
      field: 'Mechanical Engineering',
      date: 'Apr 2017',
      image: '/education/ggsf.jpg',
      imageClass: 'edu-img-center object-cover object-center',
      bannerBg: 'bg-[#0C0C0F]'
    }
  ];

// ============================================================================
// SUB-COMPONENTS: CUSTOM INLINE PROJECT PREVIEW MOCKUPS
// ============================================================================

const PROJECT_PREVIEW_IMAGES: Record<string, { src: string; alt: string }> = {
  'health-tech': {
    src: '/projects/ollin-wellness.jpg',
    alt: 'Ollin Wellness personalized supplements platform preview'
  },
  'fashion-stylist': {
    src: '/projects/poshfit-ai.jpg',
    alt: 'Posh Fit AI style companion platform preview'
  },
  'whitecoat-romance': {
    src: '/projects/whitecoat-romance.jpg',
    alt: 'White Coat Romance healthcare professionals dating platform preview'
  }
};

const ProjectPreviewBanner = ({ projectId }: { projectId: string }) => {
  const previewImage = PROJECT_PREVIEW_IMAGES[projectId];

  if (previewImage) {
    return (
      <div className="relative h-60 w-full overflow-hidden rounded-t-2xl border-b border-[#23232A] bg-[#0C0C0F]">
        <Image
          src={previewImage.src}
          alt={previewImage.alt}
          fill
          sizes="(max-width: 768px) 100vw, 560px"
          className="object-cover object-top transition duration-300 group-hover:scale-[1.02]"
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#121216]/80 to-transparent" />
      </div>
    );
  }

  // Default / edtech-assessment
  return (
    <div className="relative h-60 w-full overflow-hidden rounded-t-2xl border-b border-[#23232A] bg-gradient-to-br from-[#14141A] via-[#121216] to-[#171422] p-5">
      <div className="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-teal-500/15 blur-2xl" />
      <div className="pointer-events-none absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-cyan-500/15 blur-2xl" />

      {/* Mockup Header */}
      <div className="mb-3 flex items-center justify-between border-b border-[#23232A]/80 pb-2">
        <div className="flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-teal-400" />
          <span className="text-xs font-semibold tracking-wide text-zinc-200">
            Handwritten OCR & Rubric Grader
          </span>
        </div>
        <span className="rounded-full bg-cyan-500/15 px-2.5 py-0.5 text-[10px] font-medium text-cyan-300 border border-cyan-500/30">
          Grades 1–10
        </span>
      </div>

      {/* Mockup Body */}
      <div className="grid grid-cols-12 gap-3">
        {/* Rubric Scoring */}
        <div className="col-span-6 space-y-2 rounded-xl border border-[#23232A] bg-[#0C0C0F]/80 p-3">
          <div className="flex items-center justify-between">
            <span className="text-[10px] uppercase tracking-wider text-zinc-400">
              Rubric Breakdown
            </span>
            <span className="font-mono text-xs font-bold text-emerald-400">
              9.2 / 10
            </span>
          </div>
          {[
            { label: 'Concept Clarity', pct: '95%' },
            { label: 'Step Accuracy', pct: '90%' },
            { label: 'Presentation', pct: '88%' }
          ].map((item) => (
            <div key={item.label} className="space-y-1">
              <div className="flex justify-between text-[10px] text-zinc-300">
                <span>{item.label}</span>
                <span className="text-cyan-400">{item.pct}</span>
              </div>
              <div className="h-1 w-full rounded-full bg-zinc-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400"
                  style={{ width: item.pct }}
                />
              </div>
            </div>
          ))}
        </div>

        {/* Automated Feedback Card */}
        <div className="col-span-6 flex flex-col justify-between rounded-xl border border-[#23232A] bg-[#0C0C0F]/80 p-3">
          <div>
            <span className="mb-1.5 block text-[10px] font-medium uppercase tracking-wider text-emerald-400">
              AI Feedback Summary
            </span>
            <p className="text-[11px] leading-relaxed text-zinc-300">
              Strong algebraic derivation in Q3. Review sign conventions in final
              step of Q4.
            </p>
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-[10px] text-cyan-300">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
            <span>Prompt Chaining Verified</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const RESUME_PDF_URL = '/CV_Abhishek_Shinde_2026.pdf';
const RESUME_PDF_FILENAME = 'CV_Abhishek_Shinde_2026.pdf';

// ============================================================================
// SUB-COMPONENT: INTERACTIVE 5-STEP AI ASSISTANT CHAT WIDGET
// ============================================================================

const formatTime = () => {
  const now = new Date();
  return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

const INITIAL_BOT_QUESTION =
  "Hi! I'm Abhishek's AI Assistant. I can help you quickly share your inquiry or opportunity. First, what's your name?";

const AIAssistantChat = () => {
  const [step, setStep] = useState(1);
  const [inputValue, setInputValue] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [formData, setFormData] = useState({
    sessionId: '',
    name: '',
    email: '',
    company: '',
    summary: ''
  });
  const [messages, setMessages] = useState<
    Array<{ id?: string; sender: string; text: string; time: string }>
  >([
    {
      id: 'initial-greeting',
      sender: 'bot',
      text: INITIAL_BOT_QUESTION,
      time: ''
    }
  ]);

  const chatScrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages((prev) =>
      prev.map((msg) => (msg.time ? msg : { ...msg, time: formatTime() }))
    );
  }, []);

  useEffect(() => {
    if (messages.length <= 1 && step === 1) return;
    const id = window.requestAnimationFrame(() => {
      chatScrollRef.current?.scrollTo({
        top: chatScrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    });
    return () => window.cancelAnimationFrame(id);
  }, [messages, step]);

  // reset all data
  const handleReset = () => {
    setStep(1);
    setInputValue('');
    setIsSending(false);
    setFormData({ sessionId: '', name: '', email: '', company: '', summary: '' });
    setMessages([
      {
        id: 'initial-greeting',
        sender: 'bot',
        text: INITIAL_BOT_QUESTION,
        time: formatTime()
      }
    ]);
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    const trimmed = inputValue.trim();
    if (!trimmed || step >= 5 || isSending) return;

    const userMsg = { sender: 'user', text: trimmed, time: formatTime() };

    const activeSessionId =
      formData.sessionId ||
      (typeof crypto !== 'undefined' && crypto.randomUUID
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`);

    const payload = {
      sessionId: activeSessionId,
      userText: trimmed,
      initialBotQuestion: INITIAL_BOT_QUESTION
    };

    setInputValue('');
    setIsSending(true);
    setMessages((prev) => [...prev, userMsg]);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        throw new Error('Failed to create inquiry');
      }

      const finalResult = await res.json();
      const aiData = finalResult.data ?? {};
      const botMessage =
        typeof aiData.botMessage === 'string' && aiData.botMessage.trim()
          ? aiData.botMessage
          : "Thanks for reaching out! Could you share a bit more detail?";

      const extracted = aiData.extracted ?? {};
      const nextFormData = {
        sessionId: activeSessionId,
        name: extracted.name || formData.name,
        email: extracted.email || formData.email,
        company: extracted.company || formData.company,
        summary: extracted.summary || formData.summary
      };

      setFormData(nextFormData);

      const allFieldsCollected = Boolean(
        nextFormData.name &&
        nextFormData.email &&
        nextFormData.company &&
        nextFormData.summary
      );

      if (aiData.isComplete || allFieldsCollected) {
        setStep(5);
      } else if (typeof aiData.nextStep === 'number') {
        setStep(Math.min(Math.max(aiData.nextStep, 1), 5));
      }

      // Remove default initial greeting once the visitor's name has been collected
      setMessages((prev) => [
        ...(nextFormData.name
          ? prev.filter((msg) => msg.id !== 'initial-greeting')
          : prev),
        { sender: 'bot', text: botMessage, time: formatTime() }
      ]);
    } catch (err) {
      console.error('Error submitting inquiry:', err);
      setMessages((prev) => [
        ...prev,
        {
          sender: 'bot',
          text: 'Sorry, something went wrong sending your message. Please try again.',
          time: formatTime()
        }
      ]);
    } finally {
      setIsSending(false);
    }
  };


  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#23232A] bg-[#121216] shadow-xl">
      {/* Chat Header */}
      <div className="flex items-center justify-between border-b border-[#23232A] bg-[#0C0C0F]/80 px-5 py-4">
        <div className="flex items-center gap-3">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-emerald-500/20 border border-cyan-500/30">
            <Bot className="h-5 w-5 text-cyan-400" />
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-[#0C0C0F] bg-emerald-400" />
          </div>
          <div>
            <h3 className="text-sm font-semibold text-zinc-100">
              Chat with AI Assistant
            </h3>
            <p className="flex items-center gap-1.5 text-xs text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Online
            </p>
          </div>
        </div>
        <button
          onClick={handleReset}
          title="Restart conversation"
          className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#23232A] bg-[#121216] px-2.5 py-1.5 text-xs text-zinc-400 transition hover:border-cyan-500/40 hover:text-cyan-300"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          Reset
        </button>
      </div>

      {/* Step Progress Bar */}
      <div className="border-b border-[#23232A] bg-[#0E0E12] px-5 py-2.5">
        <div className="mb-1.5 flex items-center justify-between text-[11px]">
          <span className="font-medium text-cyan-400">Step {step} of 5</span>
          <span className="flex items-center gap-1 text-zinc-400">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" />
            Your information is secure and will only be used to contact you
          </span>
        </div>
        <div className="h-1 w-full overflow-hidden rounded-full bg-zinc-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-emerald-400 transition-all duration-300"
            style={{ width: `${(step / 5) * 100}%` }}
          />
        </div>
      </div>

      {/* Chat Messages */}
      <div
        ref={chatScrollRef}
        className="flex-1 space-y-4 overflow-y-auto p-5 max-h-[340px] min-h-[260px]"
        style={{
          scrollbarWidth: 'thin',
          scrollbarColor: 'rgba(161, 161, 170, 0.28) transparent'
        }}
      >
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`flex items-end gap-2.5 ${msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
              }`}
          >
            <div
              className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border ${msg.sender === 'user'
                ? 'border-cyan-500/40 bg-cyan-500/20 text-cyan-300'
                : 'border-emerald-500/30 bg-emerald-500/15 text-emerald-300'
                }`}
            >
              {msg.sender === 'user' ? (
                <User className="h-3.5 w-3.5" />
              ) : (
                <Bot className="h-3.5 w-3.5" />
              )}
            </div>
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${msg.sender === 'user'
                ? 'rounded-br-sm bg-gradient-to-r from-violet-500 via-cyan-400 to-emerald-400 text-slate-950 font-medium'
                : 'rounded-bl-sm border border-[#23232A] bg-[#0C0C0F] text-zinc-200'
                }`}
            >
              <p>{msg.text}</p>
              <span
                className={`mt-1 block text-[10px] ${msg.sender === 'user' ? 'text-slate-900/70' : 'text-zinc-500'
                  }`}
              >
                {msg.time}
              </span>
            </div>
          </div>
        ))}

        {/* Step 5 Confirmation Summary Card */}
        {step === 5 && (
          <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs text-zinc-200 space-y-2">
            <div className="flex items-center gap-2 font-semibold text-emerald-300">
              <CheckCircle2 className="h-4 w-4" />
              Inquiry Sent to Abhishek
            </div>
            <div className="grid grid-cols-1 gap-1 text-zinc-300">
              <p>
                <span className="text-zinc-400">Name:</span> {formData.name}
              </p>
              <p>
                <span className="text-zinc-400">To:</span> abhishekshinde61@gmail.com
              </p>
              <p>
                <span className="text-zinc-400">Company / Role:</span>{' '}
                {formData.company}
              </p>
              <p>
                <span className="text-zinc-400">Message:</span>{' '}
                {formData.summary}
              </p>
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              <button
                onClick={handleReset}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#23232A] bg-[#0C0C0F] px-3.5 py-2 text-xs font-medium text-zinc-300 transition hover:border-cyan-500/40"
              >
                Start Over
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Chat Input */}
      <form
        onSubmit={handleSubmit}
        className="flex items-center gap-2 border-t border-[#23232A] bg-[#0C0C0F]/80 p-3.5"
      >
        <input
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          disabled={step >= 5 || isSending}
          readOnly={step >= 5}
          placeholder={
            isSending
              ? 'Thinking...'
              : step === 1
                ? 'Type your name...'
                : step === 2
                  ? 'Type your email address...'
                  : step === 3
                    ? 'Your company or role...'
                    : step === 4
                      ? 'Tell me about your project or opportunity...'
                      : 'Inquiry submitted — Abhishek will reply via email. Click Reset to start over.'
          }
          className="flex-1 rounded-xl border border-[#23232A] bg-[#121216] px-4 py-2.5 text-sm text-zinc-100 placeholder-slate-500 outline-none transition focus:border-cyan-500/60 disabled:cursor-not-allowed disabled:opacity-40"
        />
        <button
          type="submit"
          disabled={step >= 5 || isSending || !inputValue.trim()}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl bg-gradient-to-r from-violet-500 via-cyan-400 to-emerald-400 text-slate-950 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
          aria-label="Send message"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
};

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  const [copiedField, setCopiedField] = useState(null);

  const scrollToSection = (id: any) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleCopy = async (text: any, field: any) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback for restricted environments
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    }
  };

  return (
    <div className="obsidian-grid-bg relative min-h-screen overflow-x-clip bg-[#09090C] text-[#F4F4F5] selection:bg-violet-500/30 selection:text-violet-200 font-sans antialiased">
      {/* Ambient Obsidian Glows & Subtle Geometric Backdrop */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-24 -top-24 h-[440px] w-[440px] rounded-full bg-violet-600/15 blur-[130px]" />
        <div className="absolute right-0 top-1/4 h-[380px] w-[380px] rounded-full bg-cyan-500/10 blur-[130px]" />
        <div className="absolute bottom-0 right-1/4 h-[360px] w-[360px] rounded-full bg-emerald-500/10 blur-[130px]" />

        {/* Faint Top-Left Translucent Triangle (Matching Reference) */}
        <svg
          viewBox="0 0 320 320"
          className="absolute -left-10 top-6 h-64 w-64 text-white/[0.025] sm:h-80 sm:w-80"
          fill="currentColor"
          aria-hidden="true"
        >
          <polygon points="0,0 260,70 90,290" />
        </svg>

        {/* Faint Right Tilted Rounded Square (Matching Reference) */}
        <div className="absolute -right-24 top-44 h-80 w-80 rotate-12 rounded-[2.5rem] border border-white/[0.04] bg-white/[0.02] sm:h-96 sm:w-96" />
      </div>

      {/* ================================================================== */}
      {/* 1. HERO SECTION                                                    */}
      {/* ================================================================== */}
      <section className="hero-section relative">
        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Column: Intro & CTAs */}
            <div className="lg:col-span-7 space-y-6">
              {/* Top Status Pills */}
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  Available for Opportunities
                </span>
                <span className="inline-flex items-center rounded-full border border-[#23232A] bg-[#121216]/90 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-zinc-300">
                  Full-Stack Engineer •{' '}
                  <span className="ml-1 text-violet-300">Agentic AI</span>
                </span>
              </div>

              {/* Name Eyebrow */}
              <div className="flex items-center gap-3 pt-1">
                <span className="h-6 w-[3.5px] rounded-full bg-gradient-to-b from-violet-400 via-cyan-400 to-emerald-400" />
                <p className="text-base font-extrabold uppercase tracking-[0.2em] text-cyan-400 sm:text-lg">
                  Hi, I&apos;m Abhishek Shinde
                </p>
              </div>

              {/* Big Headline: What I Do */}
              <h1 className="text-4xl font-extrabold tracking-tight text-[#F4F4F5] sm:text-5xl lg:text-[54px] leading-[1.08]">
                Engineering scalable
                <br />
                web platforms
                <br />
                <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                  with Agentic AI.
                </span>
              </h1>

              {/* Concise Summary Paragraph */}
              <p className="max-w-xl text-base leading-relaxed text-[#A1A1AA]">
                <strong className="font-semibold text-[#F4F4F5]">
                  Full-Stack AI Engineer
                </strong>{' '}
                with{' '}
                <strong className="font-semibold text-violet-300">
                  4+ years
                </strong>{' '}
                of{' '}
                <strong className="font-semibold text-[#F4F4F5]">
                  MERN &amp; Next.js
                </strong>{' '}
                experience and{' '}
                <strong className="font-semibold text-cyan-300">
                  1.5+ years
                </strong>{' '}
                architecting{' '}
                <strong className="font-semibold text-emerald-300">
                  Agentic AI systems
                </strong>
                . I ship{' '}
                <strong className="font-semibold text-[#F4F4F5]">
                  polished interfaces
                </strong>
                ,{' '}
                <strong className="font-semibold text-[#F4F4F5]">
                  resilient APIs
                </strong>
                , and{' '}
                <strong className="font-semibold text-cyan-300">
                  multi-agent RAG workflows
                </strong>{' '}
                that scale.
              </p>

              {/* Core Stack Pills */}
              <div className="flex flex-wrap items-center gap-2">
                {[
                  { name: 'TypeScript', icon: TECH_SYMBOLS.TypeScript },
                  { name: 'React.js', icon: TECH_SYMBOLS.React },
                  { name: 'Next.js', icon: TECH_SYMBOLS.Next },
                  { name: 'Node.js', icon: TECH_SYMBOLS.Node },
                  { name: 'LangGraph', icon: TECH_SYMBOLS.LangGraph },
                  { name: 'MongoDB', icon: TECH_SYMBOLS.MongoDB }
                ].map((tech) => (
                  <span
                    key={tech.name}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-lg border border-[#23232A] bg-[#121216]/90 px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-violet-400/50 hover:text-cyan-300"
                  >
                    <span className="h-4 w-4 shrink-0">{tech.icon}</span>
                    {tech.name}
                  </span>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <a
                  href={RESUME_PDF_URL}
                  download={RESUME_PDF_FILENAME}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#09090C] shadow-lg shadow-white/10 transition hover:bg-zinc-200"
                >
                  <Download className="h-4 w-4" />
                  Download Resume
                </a>
                <button
                  onClick={() => scrollToSection('projects')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-violet-500/40 bg-violet-500/10 px-6 py-3 text-sm font-semibold text-violet-300 transition hover:bg-violet-500/20 hover:text-violet-200"
                >
                  View My Work
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#23232A] bg-[#121216]/90 px-6 py-3 text-sm font-semibold text-[#F4F4F5] backdrop-blur-md transition hover:border-cyan-400/50"
                >
                  Get In Touch
                </button>
              </div>
            </div>

            {/* Right Column: Profile Portrait */}
            <div className="flex justify-center lg:col-span-5">
              <HeroProfileOrb />
            </div>
          </div>

          {/* 3 Metric Cards Row */}
          <div className="mt-14 grid gap-5 sm:grid-cols-3">
            {[
              {
                value: '4+',
                label: 'Years MERN Experience',
                valueClass: 'text-violet-400',
                topLine: 'via-violet-500/70'
              },
              {
                value: '1.5+',
                label: 'Years Agentic AI',
                valueClass: 'text-cyan-400',
                topLine: 'via-cyan-400/70'
              },
              {
                value: '35%',
                label: 'System Performance Boost',
                valueClass: 'text-emerald-400',
                topLine: 'via-emerald-400/70'
              }
            ].map((metric) => (
              <div
                key={metric.label}
                className="relative cursor-pointer overflow-hidden rounded-2xl border border-[#23232A] bg-[#121216]/90 p-6 text-center backdrop-blur-sm transition hover:-translate-y-0.5 hover:border-violet-500/40"
              >
                <div
                  className={`pointer-events-none absolute inset-x-10 top-0 h-[1.5px] bg-gradient-to-r from-transparent ${metric.topLine} to-transparent`}
                />
                <div className={`text-3xl font-extrabold sm:text-4xl ${metric.valueClass}`}>
                  {metric.value}
                </div>
                <div className="mt-1.5 text-sm font-medium text-[#A1A1AA]">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 2. SKILLS & EXPERTISE SECTION                                      */}
      {/* ================================================================== */}
      <section
        id="skills"
        className="portfolio-section scroll-mt-20 py-16 sm:py-18"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Core Capabilities"
            title="Skills &"
            accent="Expertise"
            subtitle="A detailed view of the stack, delivery tooling, and agentic AI engineering strengths behind the products I build."
          />

          {/* 6 Structured Capability Cards (01 - 06) */}
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SKILL_CATEGORIES.map((category) => {
              const Icon = category.icon;
              const accent = SKILL_ACCENT_STYLES[category.accent];
              return (
                <div
                  key={category.title}
                  className={`group flex cursor-pointer flex-col rounded-2xl border border-[#23232A] bg-[#121216] p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl ${accent.cardHover}`}
                >
                  {/* Card Header: Icon + Title + Index */}
                  <div className="mb-3 flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border transition group-hover:scale-105 ${accent.iconBox}`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className={`text-base font-bold leading-snug ${accent.titleText}`}>
                          {category.title}
                        </h3>
                        {category.level && (
                          <span className="mt-1 inline-flex items-center whitespace-nowrap rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-[10px] font-semibold tracking-wide text-cyan-300">
                            {category.level}
                          </span>
                        )}
                      </div>
                    </div>
                    <span className="pt-0.5 font-mono text-xs font-semibold text-zinc-500">
                      {category.number}
                    </span>
                  </div>

                  {/* Summary */}
                  <p className="mb-4 text-xs leading-relaxed text-[#A1A1AA]">
                    {category.summary}
                  </p>

                  {/* Compact Uppercase Tech Pills */}
                  <div className="mb-5 flex flex-wrap gap-1.5 border-b border-[#23232A] pb-5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#23232A] bg-[#0C0C0F] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-zinc-200 transition hover:border-cyan-500/40 hover:text-cyan-300"
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${accent.dot}`}
                        />
                        {skill}
                      </span>
                    ))}
                  </div>

                  {/* Detailed Capability Sub-Sections */}
                  <div className="space-y-4">
                    {category.details.map((detail) => (
                      <div key={detail.heading}>
                        <h4 className="mb-1 text-xs font-bold text-[#F4F4F5]">
                          {detail.heading}
                        </h4>
                        <p className="text-xs leading-relaxed text-[#A1A1AA]">
                          <HighlightKeywords text={detail.description} />
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Stats Strip */}
          <div className="mt-12 grid grid-cols-2 gap-4 rounded-2xl border border-[#23232A] bg-[#121216] p-6 sm:grid-cols-4">
            {[
              { value: '6', label: 'Capability Domains' },
              { value: '4+', label: 'Years Experience' },
              { value: '4+', label: 'Production Platforms' },
              { value: '90%+', label: 'Client Satisfaction' }
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 bg-clip-text text-2xl font-extrabold text-transparent sm:text-3xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-xs font-medium text-[#A1A1AA]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 5. AI-POWERED PRODUCTIVITY STACK (AUTO-SLIDING CAROUSEL)           */}
      {/* ================================================================== */}
      <section className="portfolio-section py-16 sm:py-18 overflow-hidden">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Workflow"
            title="AI-Powered"
            accent="Productivity Stack"
            subtitle="A curated agentic toolchain for moving from concept to clean, production-ready delivery with more speed and precision."
          />
        </div>

        {/* Continuous Auto-Sliding Carousel */}
        <ProductivityStackCarousel />
      </section>

      {/* ================================================================== */}
      {/* 6. PROFESSIONAL EXPERIENCE SECTION                                 */}
      {/* ================================================================== */}
      <section
        id="experience"
        className="portfolio-section scroll-mt-20 py-16 sm:py-18"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Career Timeline"
            title="Professional"
            accent="Experience"
            subtitle="Delivering production AI platforms and mentoring full-stack engineers"
          />

          <div className="relative space-y-8 before:absolute before:left-5 before:top-4 before:hidden before:h-[calc(100%-2rem)] before:w-[2px] before:bg-gradient-to-b before:from-cyan-500/60 before:via-emerald-500/40 before:to-transparent md:before:block">
            {EXPERIENCES.map((exp) => (
              <div key={exp.company} className="relative md:pl-14">
                {/* Timeline Dot */}
                <div className="absolute left-[13px] top-7 hidden h-4 w-4 rounded-full border-2 border-cyan-400 bg-[#0C0C0F] shadow-md shadow-cyan-500/40 md:block" />

                <div className="rounded-2xl border border-[#23232A] bg-[#121216] p-6 sm:p-8 transition hover:border-cyan-500/40">
                  {/* Experience Header */}
                  <div className="mb-6 flex flex-wrap items-start justify-between gap-4 border-b border-[#23232A] pb-5">
                    <div className="flex items-start gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-gradient-to-br from-cyan-500/15 to-emerald-500/15 text-cyan-400">
                        <Briefcase className="h-6 w-6" />
                      </div>
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-xl font-bold text-[#F4F4F5]">
                            {exp.role}
                          </h3>
                          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-300">
                            {exp.badge}
                          </span>
                        </div>
                        <p className="mt-1 text-sm font-medium text-cyan-400">
                          {exp.company}{' '}
                          <span className="text-[#A1A1AA]">
                            • {exp.location}
                          </span>
                        </p>
                        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-[#A1A1AA]">
                          <HighlightKeywords text={exp.summary} />
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1.5 text-xs font-semibold text-emerald-300">
                        {exp.duration}
                      </span>
                      <div className="inline-flex items-center gap-1.5 rounded-lg border border-[#23232A] bg-[#0C0C0F] px-3 py-1.5 text-xs font-medium text-zinc-300">
                        <Clock className="h-3.5 w-3.5 text-cyan-400" />
                        {exp.period}
                      </div>
                    </div>
                  </div>

                  {/* Impact Metrics Strip */}
                  <div className="mb-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                    {exp.metrics.map((metric) => (
                      <div
                        key={metric.label}
                        className="cursor-pointer rounded-xl border border-[#23232A] bg-[#0C0C0F]/80 px-4 py-3 transition hover:border-cyan-500/40"
                      >
                        <div className="bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 bg-clip-text text-lg font-extrabold text-transparent sm:text-xl">
                          {metric.value}
                        </div>
                        <div className="mt-0.5 text-[11px] font-medium text-[#A1A1AA]">
                          {metric.label}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Structured Highlights Grid */}
                  <div className="grid gap-4 md:grid-cols-2">
                    {exp.highlights.map((item) => (
                      <div
                        key={item.title}
                        className="cursor-pointer rounded-xl border border-[#23232A] bg-[#0C0C0F]/60 p-4 transition hover:-translate-y-0.5 hover:border-cyan-500/40"
                      >
                        <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                          <h4 className="flex items-center gap-2 text-sm font-bold text-[#F4F4F5]">
                            <span className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400" />
                            {item.title}
                          </h4>
                          <span className="whitespace-nowrap rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-[10px] font-semibold text-cyan-300">
                            {item.tag}
                          </span>
                        </div>
                        <p className="text-xs leading-relaxed text-zinc-300">
                          <HighlightKeywords text={item.description} />
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Key Technologies Used */}
                  <div className="mt-6 flex flex-wrap items-center gap-1.5 border-t border-[#23232A] pt-4">
                    <span className="mr-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-400">
                      Key Stack:
                    </span>
                    {exp.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="cursor-pointer rounded-md border border-[#23232A] bg-[#0C0C0F] px-2.5 py-1 text-[11px] font-medium text-zinc-300 transition hover:border-cyan-500/40 hover:text-cyan-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 7. FEATURED PROJECTS SECTION                                       */}
      {/* ================================================================== */}
      <section
        id="projects"
        className="portfolio-section scroll-mt-20 py-16 sm:py-18"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Selected Work"
            title="Featured"
            accent="Projects"
            subtitle="Production-grade Agentic AI and full-stack platforms engineered for scale"
          />

          <div className="grid gap-8 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.id}
                className="group cursor-pointer flex flex-col overflow-hidden rounded-2xl border border-[#23232A] bg-[#121216] transition hover:-translate-y-1 hover:border-cyan-500/40 hover:shadow-xl hover:shadow-violet-950/30"
              >
                {/* Inline Bespoke Visual Preview Banner */}
                <ProjectPreviewBanner projectId={project.id} />

                {/* Card Content */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="rounded-full border border-cyan-500/30 bg-cyan-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-cyan-300">
                      {project.badge}
                    </span>
                    <span className="text-xs font-medium text-[#A1A1AA]">
                      {project.period}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold leading-snug text-[#F4F4F5]">
                    {project.title}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-emerald-400">
                    Role: {project.role}
                  </p>

                  {/* Key Features */}
                  <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-300">
                    {project.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>
                          <HighlightKeywords text={feat} />
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* Tech Stack Tags */}
                  <div className="mt-5 flex flex-wrap gap-1.5 pt-4 border-t border-[#23232A]">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-[#23232A] bg-[#0C0C0F] px-2 py-1 text-[11px] font-medium text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Live Demo Button */}
                  <div className="mt-auto pt-6">
                    {project.demoUrl ? (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 via-cyan-400 to-emerald-400 px-4 py-2.5 text-sm font-semibold text-slate-950 transition hover:opacity-90"
                      >
                        Live Demo
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        disabled
                        className="inline-flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-[#23232A] bg-[#0C0C0F] px-4 py-2.5 text-sm font-semibold text-zinc-400 opacity-85"
                      >
                        <Clock className="h-4 w-4 text-zinc-500" />
                        Not Currently in Production
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 8. EDUCATION SECTION                                               */}
      {/* ================================================================== */}
      <section
        id="education"
        className="portfolio-section scroll-mt-20 py-16 sm:py-18"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Academic Background"
            title="Education &"
            accent="Credentials"
            subtitle="Computer Science degree and specialized MERN full-stack engineering training"
          />

          <div className="grid gap-6 md:grid-cols-3">
            {EDUCATION.map((edu) => (
              <div
                key={edu.institution}
                className="group cursor-pointer flex flex-col overflow-hidden rounded-2xl border border-[#23232A] bg-[#121216] transition hover:-translate-y-0.5 hover:border-cyan-500/40"
              >
                {/* Institution Image Header */}
                <div
                  className={`edu-banner relative h-44 w-full overflow-hidden border-b border-[#23232A] ${edu.bannerBg}`}
                >
                  <Image
                    src={edu.image}
                    alt={edu.institution}
                    fill
                    sizes="(max-width: 768px) 100vw, 360px"
                    className={`${edu.imageClass} transition duration-300 group-hover:scale-[1.03]`}
                  />
                </div>

                {/* Card Body */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <span className="rounded-full border border-[#23232A] bg-[#0C0C0F] px-3 py-1 text-xs font-medium text-cyan-300">
                        {edu.date}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#F4F4F5]">
                      {edu.institution}
                    </h3>
                    <p className="mt-2 text-sm font-semibold text-emerald-400">
                      {edu.degree}
                    </p>
                    <p className="mt-1 text-sm text-[#A1A1AA]">{edu.field}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 9. GET IN TOUCH SECTION                                            */}
      {/* ================================================================== */}
      <section
        id="contact"
        className="portfolio-section scroll-mt-20 py-16 sm:py-18"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <SectionHeader
            badge="Contact"
            title="Get In"
            accent="Touch"
            subtitle="Have a project, role, or collaboration in mind? Chat with my AI assistant or reach out directly."
          />

          <div className="grid gap-8 lg:grid-cols-12">
            {/* Left Column: Interactive AI Assistant Chat */}
            <div className="lg:col-span-7">
              <AIAssistantChat />
            </div>

            {/* Right Column: Direct Contact Cards */}
            <div className="flex flex-col justify-between gap-4 lg:col-span-5">
              {/* Email Card (Opens Gmail Compose Directly) */}
              <div className="flex items-center justify-between rounded-2xl border border-[#23232A] bg-[#121216] p-4 transition hover:border-cyan-500/40">
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=abhishekshinde61@gmail.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-w-0 flex-1 cursor-pointer items-center gap-3.5"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#A1A1AA]">Email</p>
                    <p className="truncate text-sm font-semibold text-[#F4F4F5]">
                      abhishekshinde61@gmail.com
                    </p>
                  </div>
                </a>
                <button
                  onClick={() =>
                    handleCopy('abhishekshinde61@gmail.com', 'email')
                  }
                  className="ml-2 cursor-pointer rounded-lg border border-[#23232A] bg-[#0C0C0F] p-2 text-zinc-400 transition hover:border-cyan-500/40 hover:text-cyan-300"
                  aria-label="Copy email"
                >
                  {copiedField === 'email' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* Phone Card (Copy Only, No tel: App Redirect) */}
              <button
                type="button"
                onClick={() => handleCopy('+91 8668363952', 'phone')}
                aria-label="Copy phone number +91 8668363952"
                className="flex w-full cursor-pointer items-center justify-between rounded-2xl border border-[#23232A] bg-[#121216] p-4 text-left transition hover:border-cyan-500/40"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#A1A1AA]">Phone</p>
                    <p className="truncate text-sm font-semibold text-[#F4F4F5]">
                      +91 8668363952
                    </p>
                  </div>
                </div>
                <span className="ml-2 rounded-lg border border-[#23232A] bg-[#0C0C0F] p-2 text-zinc-400 transition hover:border-cyan-500/40 hover:text-cyan-300">
                  {copiedField === 'phone' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </span>
              </button>

              {/* LinkedIn Card */}
              <a
                href="https://linkedin.com/in/abhishek-shinde-766a55221"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#23232A] bg-[#121216] p-4 transition hover:border-cyan-500/40"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                    <LinkedinIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#A1A1AA]">
                      LinkedIn
                    </p>
                    <p className="truncate text-sm font-semibold text-[#F4F4F5]">
                      abhishek-shinde-766a55221
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-zinc-400" />
              </a>

              {/* GitHub Card */}
              <a
                href="https://github.com/shinde-abhishek-au26"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#23232A] bg-[#121216] p-4 transition hover:border-cyan-500/40"
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                    <GithubIcon className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#A1A1AA]">GitHub</p>
                    <p className="truncate text-sm font-semibold text-[#F4F4F5]">
                      shinde-abhishek-au26
                    </p>
                  </div>
                </div>
                <ExternalLink className="h-4 w-4 shrink-0 text-zinc-400" />
              </a>

              {/* Location & Response Time Box */}
              <div className="space-y-2.5 rounded-2xl border border-[#23232A] bg-[#121216] p-4">
                <div className="flex items-start gap-2.5 text-xs text-zinc-300">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <span>
                    Based in Nashik, Maharashtra, India • Open to onsite, hybrid
                    &amp; remote opportunities
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-xs text-emerald-400">
                  <Clock className="h-4 w-4 shrink-0" />
                  <span>Response time: Usually within 24 hours</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================== */}
      {/* 10. FOOTER                                                         */}
      {/* ================================================================== */}
      <footer className="portfolio-footer relative bg-transparent py-10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          {/* Left: Copyright */}
          <p className="text-xs text-[#A1A1AA]">
            © 2026{' '}
            <span className="font-medium text-[#F4F4F5]">Abhishek Shinde</span>.
            All rights reserved.
          </p>

          {/* Right: Famous Quote */}
          <div className="text-center sm:text-right">
            <p className="text-xs italic text-[#A1A1AA]">
              &ldquo;The best way to predict the future is to invent it.&rdquo;
            </p>
            <p className="mt-1 bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 bg-clip-text text-[10px] font-semibold uppercase tracking-[0.2em] text-transparent">
              — Alan Kay
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}