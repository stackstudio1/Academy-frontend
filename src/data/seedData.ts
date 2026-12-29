import { Programme, WorkshopFormat, LearningPath, SampleProject, ResourceArticle, SiteSettings } from '../types';

export const initialSiteSettings: SiteSettings = {
  contactEmail: 'hello@mindwash.ai',
  enquiriesEmail: 'admissions@mindwash.ai',
  officialAcademyDomain: 'https://mindwash.ai',
  parentCompanyDomain: 'https://mindwashai.com',
  founderName: 'Abhishek Sharma',
  founderQualification: 'MSc in Artificial Intelligence & Machine Learning',
  founderTitle: 'AI Engineer, Educator & Consultant',
  tagline: 'Learn AI. Build Skills. Create Impact.',
  verifiedSocials: [
    { platform: 'LinkedIn', url: 'https://www.linkedin.com/company/mindwashai' }
  ]
};

export const initialProgrammes: Programme[] = [
  {
    id: 'prog-genai-workplace',
    slug: 'generative-ai-for-workplace-productivity',
    title: 'Generative AI for Workplace Productivity',
    category: 'GenAI & Automation',
    audience: 'Corporate teams, managers, operations, HR, marketing, and knowledge workers looking to augment daily output.',
    audienceType: 'corporate',
    level: 'Beginner',
    deliveryModes: ['Online', 'Onsite', 'Hybrid'],
    tagline: 'Practical techniques to automate repetitive knowledge work, synthesize intelligence, and draft deliverables with generative AI.',
    overview: 'This programme focuses on integrating modern generative AI tools into everyday workplace workflows. Participants move past generic chat prompts to structured techniques for synthesis, document generation, competitive research, and automated task delegation, keeping corporate data privacy and accuracy at the center.',
    prerequisites: ['Basic digital literacy and familiarity with standard office software (spreadsheets, docs, presentations).'],
    learningOutcomes: [
      'Evaluate which daily business workflows are prime candidates for generative AI augmentation.',
      'Construct high-precision multi-turn prompts for document analysis, summarization, and executive briefings.',
      'Deploy AI for tabular data synthesis, spreadsheet formula generation, and structured reporting.',
      'Implement data privacy guidelines, confidential information safeguards, and hallucination audit checks.',
      'Design tailored daily productivity templates for teams across HR, marketing, operations, and sales.'
    ],
    curriculum: [
      {
        number: 1,
        title: 'Modern Generative AI Landscape & Enterprise Context',
        topics: ['LLMs vs Traditional Software', 'Enterprise privacy boundaries', 'Model capability spectrum (reasoning vs conversational)'],
        handsOnActivity: 'Conduct a workflow audit mapping 5 repetitive team tasks to potential AI enhancements.'
      },
      {
        number: 2,
        title: 'Structured Prompting for Knowledge Workers',
        topics: ['Role-Context-Task-Constraint framing', 'Few-shot demonstration', 'Output schemas (JSON, tables, memo formats)'],
        handsOnActivity: 'Craft reusable prompt templates for client proposals and meeting synthesis.'
      },
      {
        number: 3,
        title: 'Document Intelligence & Rapid Synthesis',
        topics: ['Long-form document analysis', 'Cross-referencing policy manuals', 'Executive briefing extraction'],
        handsOnActivity: 'Analyze a 40-page technical whitepaper to produce a 1-page executive decision memo.'
      },
      {
        number: 4,
        title: 'Data, Spreadsheets & Analytical Workflows',
        topics: ['Formula generation & error debugging', 'Data cleanup transformations', 'Ad-hoc narrative reporting'],
        handsOnActivity: 'Clean messy survey data and generate spreadsheet lookup routines using guided prompting.'
      },
      {
        number: 5,
        title: 'Enterprise Risk, Hallucination Audits & AI Ethics',
        topics: ['Fact-checking heuristics', 'Source attribution verification', 'Responsible AI usage in corporate governance'],
        handsOnActivity: 'Run an audit scenario identifying subtle factual hallucinations in an AI-generated competitor review.'
      }
    ],
    practicalExercises: [
      'Drafting an executive board memo from raw departmental transcripts.',
      'Building an SOP library with consistent corporate voice and format constraints.',
      'Automating spreadsheet formula generation for multi-sheet reconciliation.'
    ],
    sampleProjects: [
      {
        title: 'Executive Meeting Synthesizer & Action Tracker',
        description: 'A structured prompt pipeline that ingests raw team transcripts, extracts key commitments, and formats a bulletproof weekly briefing with assigned accountability.',
        deliverable: 'Reusable company-specific prompt library and verification rubric.'
      }
    ],
    toolsUsed: ['ChatGPT / Claude / Gemini', 'Google Docs / Microsoft 365 Copilot frameworks', 'Structured Markdown'],
    assessmentApproach: 'Practical workflow challenge evaluated on output accuracy, privacy adherence, and time reduction.',
    certificateNote: 'Certificate availability and completion requirements will be confirmed in the programme proposal.',
    faqs: [
      {
        question: 'Is coding experience required?',
        answer: 'No. This programme is designed specifically for business professionals, managers, and operational teams without programming backgrounds.'
      },
      {
        question: 'Can content be tailored to our industry?',
        answer: 'Yes. Corporate batches include tailored case studies using your organization\'s sanitized documents and domain terminology.'
      }
    ],
    relatedProgrammes: ['prompt-engineering-for-professionals', 'n8n-automation-business-workflows'],
    published: true,
    featured: true
  },
  {
    id: 'prog-prompt-eng',
    slug: 'prompt-engineering-for-professionals',
    title: 'Prompt Engineering for Professionals',
    category: 'GenAI & Automation',
    audience: 'Product managers, analysts, domain specialists, and technical staff needing deterministic, high-quality LLM outputs.',
    audienceType: 'professionals',
    level: 'Intermediate',
    deliveryModes: ['Online', 'Onsite', 'Hybrid'],
    tagline: 'Master deterministic prompt architectures, system instructions, chain-of-thought logic, and structured schema outputs.',
    overview: 'Move beyond casual prompt experimentation to systematic prompt design. This course covers cognitive architectures for LLMs, including Chain-of-Thought (CoT), Tree-of-Thoughts (ToT), few-shot calibration, structured output enforcement (JSON/Pydantic schemas), and automated prompt evaluation.',
    prerequisites: ['Prior experience using LLMs for basic queries; comfort reading structured formats like JSON or tables.'],
    learningOutcomes: [
      'Master advanced prompt strategies: Chain-of-Thought, Directional Stimulus, and Role Conditioning.',
      'Enforce zero-shot schema compliance for structured JSON, XML, and YAML data pipelines.',
      'Formulate system instructions and persona guardrails to avoid prompt injection and drift.',
      'Build evaluation test suites to benchmark prompt accuracy across model version upgrades.',
      'Optimize token efficiency and reduce latency for enterprise scale deployments.'
    ],
    curriculum: [
      {
        number: 1,
        title: 'Foundations of Prompt Architecture & Tokenization',
        topics: ['Token economics and context window constraints', 'System vs User vs Assistant framing', 'Attention mechanisms from a practitioner lens'],
        handsOnActivity: 'Analyze token counts and cost implications across complex multi-step instructions.'
      },
      {
        number: 2,
        title: 'Advanced Reasoning & Deliberative Prompting',
        topics: ['Chain-of-Thought (CoT)', 'Least-to-Most decomposition', 'Self-consistency sampling'],
        handsOnActivity: 'Solve a multi-variable business constraint scenario using step-by-step reasoning scaffolds.'
      },
      {
        number: 3,
        title: 'Structured Output Enforcement & Guardrails',
        topics: ['JSON Schema & tool-calling formats', 'Negative constraints & edge-case containment', 'Prompt injection mitigation'],
        handsOnActivity: 'Design a strict JSON parser prompt that extracts entity relations without markdown wrappers.'
      },
      {
        number: 4,
        title: 'Prompt Evaluation, Benchmarking & Continuous Refinement',
        topics: ['Golden datasets for prompt QA', 'LLM-as-a-Judge evaluation methodology', 'Regression testing on model updates'],
        handsOnActivity: 'Run an evaluation matrix across 25 synthetic edge cases to score prompt resilience.'
      }
    ],
    practicalExercises: [
      'Building an unambiguous contract-review prompt that extracts clause risks.',
      'Developing an edge-case test harness to detect prompt injection vectors.',
      'Designing an LLM-as-a-judge scoring rubric for customer service quality assurance.'
    ],
    sampleProjects: [
      {
        title: 'Enterprise Regulatory Compliance Prompt Pipeline',
        description: 'A hardened, modular prompt suite capable of reviewing vendor agreements against corporate policy with 95%+ schema compliance.',
        deliverable: 'Tested prompt specification, evaluation dataset, and reliability report.'
      }
    ],
    toolsUsed: ['Anthropic Console', 'OpenAI Playground', 'Google AI Studio', 'JSON Schema Validators'],
    assessmentApproach: 'Benchmark evaluation of student prompt suite against a blind edge-case dataset.',
    certificateNote: 'Certificate availability and completion requirements will be confirmed in the programme proposal.',
    faqs: [
      {
        question: 'Does this course teach Python API integration?',
        answer: 'While the principles apply directly to API development, this programme focuses on prompt architecture, system instructions, and schema design. For API coding, explore AI Application Development.'
      }
    ],
    relatedProgrammes: ['generative-ai-for-workplace-productivity', 'agentic-ai-workflow-automation'],
    published: true,
    featured: false
  },
  {
    id: 'prog-agentic-ai',
    slug: 'agentic-ai-workflow-automation',
    title: 'Agentic AI & Workflow Automation',
    category: 'GenAI & Automation',
    audience: 'Software engineers, solutions architects, automation engineers, and technical product leads.',
    audienceType: 'professionals',
    level: 'Advanced',
    deliveryModes: ['Online', 'Onsite', 'Hybrid'],
    tagline: 'Architect autonomous multi-agent systems, tool-calling pipelines, persistent memory, and resilient human-in-the-loop loops.',
    overview: 'Agentic AI represents the shift from passive question-answering chatbots to autonomous systems that reason, plan, execute multi-step tools, and correct their own errors. Learn to build resilient agents using state-of-the-art architectures, memory stores, and verification checkpoints.',
    prerequisites: ['Proficiency in Python or JavaScript/TypeScript; understanding of REST APIs and JSON data structures.'],
    learningOutcomes: [
      'Architect single and multi-agent systems with distinct roles, tools, and communication protocols.',
      'Implement function calling and OpenAPI schema binding for live external database and API execution.',
      'Integrate short-term scratchpads and persistent episodic/semantic memory architectures.',
      'Build robust human-in-the-loop escalation paths for high-stakes business operations.',
      'Mitigate agent loops, infinite recursion, and runaway token consumption.'
    ],
    curriculum: [
      {
        number: 1,
        title: 'The Agentic Paradigm: ReAct, Planning & Reflection',
        topics: ['Reasoning + Acting (ReAct) frameworks', 'Plan-and-Solve decomposition', 'Self-reflection and critique loops'],
        handsOnActivity: 'Build a minimal ReAct agent loop from scratch using core function calling.'
      },
      {
        number: 2,
        title: 'Tool Calling & API Orchestration',
        topics: ['Function definition protocols', 'Dynamic argument extraction & type validation', 'Error recovery on tool failures'],
        handsOnActivity: 'Equip an agent with custom tools for database querying, web search, and calculation.'
      },
      {
        number: 3,
        title: 'Multi-Agent Coordination & Swarm Architectures',
        topics: ['Supervisor-worker hierarchies', 'Peer-to-peer agent negotiation', 'Shared state management'],
        handsOnActivity: 'Construct a 3-agent pipeline: Researcher, Writer, and Compliance Reviewer.'
      },
      {
        number: 4,
        title: 'Memory Systems & State Persistence',
        topics: ['Working memory vs Episodic memory vs Semantic memory', 'Vector database integration for memory recall', 'Session hydration'],
        handsOnActivity: 'Implement persistent agent memory across multi-session user interactions.'
      },
      {
        number: 5,
        title: 'Production Guardrails, Observability & Human-in-the-Loop',
        topics: ['Approval gates for destructive actions', 'Tracing agent trajectories (Langfuse/OpenTelemetry)', 'Circuit breakers & rate limiters'],
        handsOnActivity: 'Set up an approval gateway requiring human sign-off before triggering outbound email actions.'
      }
    ],
    practicalExercises: [
      'Building a multi-tool competitive intelligence agent that searches, scrapes, and synthesizes report cards.',
      'Developing an automated SQL query generator agent with self-healing syntax verification.',
      'Designing an incident triage agent with automatic escalation rules.'
    ],
    sampleProjects: [
      {
        title: 'Autonomous Inbound B2B Lead Qualification Agent',
        description: 'An autonomous agent that inspects incoming enterprise leads, enriches organization metadata from web sources, evaluates company fit, and stages custom proposal drafts.',
        deliverable: 'Complete agent codebase with tool-calling schemas, verification harness, and human review dashboard.'
      }
    ],
    toolsUsed: ['LangGraph / CrewAI concepts', 'Function Calling APIs', 'Vector Stores', 'FastAPI / Node backend runtime'],
    assessmentApproach: 'Code review of an end-to-end multi-agent workflow solving an asynchronous business process.',
    certificateNote: 'Certificate availability and completion requirements will be confirmed in the programme proposal.',
    faqs: [
      {
        question: 'Which agent frameworks are covered?',
        answer: 'We focus on fundamental architecture patterns (state machines, tool binding, reflection) using LangGraph and native SDK function calling so you can adapt to any ecosystem.'
      }
    ],
    relatedProgrammes: ['n8n-automation-business-workflows', 'rag-ai-knowledge-assistants', 'ai-application-development-deployment'],
    published: true,
    featured: true
  },
  {
    id: 'prog-n8n-automation',
    slug: 'n8n-automation-business-workflows',
    title: 'n8n Automation for Business Workflows',
    category: 'GenAI & Automation',
    audience: 'Operations professionals, IT staff, business analysts, and developers looking for self-hosted, scalable automation.',
    audienceType: 'mixed',
    level: 'Intermediate',
    deliveryModes: ['Online', 'Onsite', 'Hybrid'],
    tagline: 'Build production-grade, fair-code business automations combining enterprise APIs, webhooks, and generative AI nodes.',
    overview: 'n8n is the premier workflow automation tool for modern enterprises requiring data sovereignty, flexible API orchestration, and low-code AI connectivity. This practical course teaches you how to construct, test, deploy, and maintain self-hosted enterprise automations.',
    prerequisites: ['Basic familiarity with webhooks, REST APIs, and spreadsheet-style logical formulas.'],
    learningOutcomes: [
      'Deploy and manage n8n instances with proper credentials, webhooks, and environment configuration.',
      'Design complex branching, looping, and error-handling automations across enterprise SaaS applications.',
      'Integrate AI nodes (OpenAI, Claude, open-source models) for unstructured document transformation.',
      'Connect relational databases (PostgreSQL/MySQL), Google Workspace, and CRM platforms securely.',
      'Implement enterprise monitoring, retry policies, and alert channels for workflow failures.'
    ],
    curriculum: [
      {
        number: 1,
        title: 'n8n Architecture & Core Concepts',
        topics: ['Trigger nodes vs Action nodes', 'Data flow: Arrays of objects in n8n', 'JSON expression mapping'],
        handsOnActivity: 'Build a webhook listener that transforms and routes multi-payload customer form inputs.'
      },
      {
        number: 2,
        title: 'Complex Routing, Merging & Error Handling',
        topics: ['Switch, Filter, and Merge nodes', 'Looping over datasets and batch execution', 'Global error workflow handlers'],
        handsOnActivity: 'Construct an invoice reconciliation flow with automated exception branching.'
      },
      {
        number: 3,
        title: 'AI Agent Nodes & Unstructured Data Extraction',
        topics: ['n8n AI Agent node', 'Memory buffers in n8n', 'Document loaders and text splitters'],
        handsOnActivity: 'Build an automated email triage pipeline that classifies customer intent and drafts replies.'
      },
      {
        number: 4,
        title: 'Enterprise Integration & Data Synchronization',
        topics: ['Connecting Google Sheets, Slack, Airtable, and PostgreSQL', 'OAuth2 setup & credential security', 'Rate-limiting & queue management'],
        handsOnActivity: 'Create a bidirectional CRM synchronization flow with deduplication checks.'
      },
      {
        number: 5,
        title: 'Production Deployment & Reliability',
        topics: ['Docker deployment guidelines', 'Execution pruning and database maintenance', 'CI/CD workflow versioning'],
        handsOnActivity: 'Set up an automated alert workflow sending Slack notifications on critical workflow failures.'
      }
    ],
    practicalExercises: [
      'Automating lead capture from website webhooks to CRM with AI enrichment.',
      'Building an automated daily executive summary workflow pulling stats from multiple databases.',
      'Creating a document ingestion workflow that parses PDF attachments into structured database records.'
    ],
    sampleProjects: [
      {
        title: 'Automated Customer Onboarding Pipeline',
        description: 'An enterprise workflow triggered on contract signing that creates client folders, issues welcome credentials, schedules calendar check-ins, and provisions customer support channels.',
        deliverable: 'Exportable production-ready n8n workflow JSON with documentation and credential mapping.'
      }
    ],
    toolsUsed: ['n8n (Self-hosted & Cloud)', 'Webhooks', 'PostgreSQL / Supabase', 'Slack / Email APIs'],
    assessmentApproach: 'End-to-end automation challenge evaluated on error resiliency, data transformation accuracy, and documentation.',
    certificateNote: 'Certificate availability and completion requirements will be confirmed in the programme proposal.',
    faqs: [
      {
        question: 'Why n8n over Zapier or Make?',
        answer: 'n8n offers self-hosting capabilities, unlimited execution volume without tiered costs, deep AI agent node support, and strict compliance with corporate data privacy mandates.'
      }
    ],
    relatedProgrammes: ['agentic-ai-workflow-automation', 'generative-ai-for-workplace-productivity'],
    published: true,
    featured: false
  },
  {
    id: 'prog-rag-knowledge',
    slug: 'rag-ai-knowledge-assistants',
    title: 'RAG & AI Knowledge Assistants',
    category: 'GenAI & Automation',
    audience: 'Engineers, data professionals, technical architects, and enterprise knowledge managers.',
    audienceType: 'professionals',
    level: 'Advanced',
    deliveryModes: ['Online', 'Onsite', 'Hybrid'],
    tagline: 'Build accurate, hallucination-resistant Retrieval-Augmented Generation systems on enterprise documentation.',
    overview: 'Retrieval-Augmented Generation (RAG) is the gold standard for connecting LLMs to proprietary company knowledge. This programme covers semantic search, dense embedding models, vector databases, hybrid sparse-dense retrieval, reranking, and citation-backed answer generation.',
    prerequisites: ['Python proficiency, knowledge of vector representations or basic linear algebra, familiarity with APIs.'],
    learningOutcomes: [
      'Understand chunking strategies: token-based, semantic, markdown header, and recursive splitting.',
      'Select and benchmark embedding models for domain-specific accuracy and multilingual capability.',
      'Implement vector search using Pinecone, Qdrant, Chroma, or pgvector.',
      'Implement advanced retrieval: Hybrid BM25 + Vector Search, Contextual Compression, and Cross-Encoder Reranking.',
      'Build evaluation pipelines assessing retrieval precision, faithfulness, and answer relevancy (Ragas framework).'
    ],
    curriculum: [
      {
        number: 1,
        title: 'RAG Fundamentals & The Ingestion Pipeline',
        topics: ['Why fine-tuning vs RAG', 'Document loaders (PDF, DOCX, HTML, Markdown)', 'Optimal chunking strategies'],
        handsOnActivity: 'Build a document processor that extracts clean text from complex multi-column PDFs.'
      },
      {
        number: 2,
        title: 'Embeddings & Vector Database Architecture',
        topics: ['Cosine similarity vs Dot product', 'Index types: HNSW vs IVFFlat', 'Metadata filtering and namespaces'],
        handsOnActivity: 'Store and query embedded policy handbooks in a vector database with strict metadata filters.'
      },
      {
        number: 3,
        title: 'Advanced Retrieval: Hybrid Search & Reranking',
        topics: ['BM25 keyword search fusion (Reciprocal Rank Fusion)', 'Cross-encoder rerankers', 'Query rewriting and expansion'],
        handsOnActivity: 'Build a hybrid retriever that outperforms pure semantic search on acronym-heavy enterprise queries.'
      },
      {
        number: 4,
        title: 'Answer Synthesis & Citation Verification',
        topics: ['Prompt engineering for grounded answers', 'Strict citation mapping to source chunks', 'Guardrails against out-of-domain queries'],
        handsOnActivity: 'Synthesize grounded answers that refuse to answer when source context is insufficient.'
      },
      {
        number: 5,
        title: 'RAG Triad & Production Evaluation',
        topics: ['Context relevance, Groundedness, Answer relevance', 'Automated benchmarking with synthetic question generation', 'Latency and cache optimization'],
        handsOnActivity: 'Run an evaluation benchmark scoring RAG pipeline faithfulness on a 50-question gold standard test set.'
      }
    ],
    practicalExercises: [
      'Benchmarking chunk sizes across technical manuals to minimize context loss.',
      'Integrating cross-encoder reranking to improve top-3 retrieval accuracy by 25%+.',
      'Building a citation inspector that highlights exact source paragraphs for every generated statement.'
    ],
    sampleProjects: [
      {
        title: 'Enterprise Technical SOP Knowledge Assistant',
        description: 'A production-grade RAG assistant indexing internal standard operating procedures with hybrid search, strict citation grounding, and an evaluation dashboard.',
        deliverable: 'Complete Python RAG codebase, vector index configuration, and evaluation report.'
      }
    ],
    toolsUsed: ['Python', 'Qdrant / pgvector / Pinecone', 'LangChain / LlamaIndex', 'Ragas evaluation framework'],
    assessmentApproach: 'Evaluation of candidate RAG architecture on a challenging domain benchmark measuring retrieval recall and synthesis faithfulness.',
    certificateNote: 'Certificate availability and completion requirements will be confirmed in the programme proposal.',
    faqs: [
      {
        question: 'How do you handle private company data?',
        answer: 'All exercises can be conducted using local embedding models and local vector stores (e.g. pgvector/Qdrant) or privacy-compliant enterprise cloud instances.'
      }
    ],
    relatedProgrammes: ['agentic-ai-workflow-automation', 'python-programming-foundations-applications', 'ai-application-development-deployment'],
    published: true,
    featured: true
  },
  {
    id: 'prog-python-foundations',
    slug: 'python-programming-foundations-applications',
    title: 'Python Programming: Foundations to Applications',
    category: 'Software Engineering',
    audience: 'Beginners, college students, career switchers, and professionals entering software development and data science.',
    audienceType: 'all',
    level: 'Beginner',
    deliveryModes: ['Online', 'Onsite', 'Hybrid'],
    tagline: 'A rigorous, project-centered foundation in modern Python 3, object-oriented design, APIs, and real-world scripting.',
    overview: 'Python is the undisputed language of modern AI, automation, and data science. This programme bridges foundational computer science thinking with industry practices: clean code, virtual environments, modular architecture, file I/O, REST APIs, and automated scripting.',
    prerequisites: ['No prior programming experience required. Motivation to learn logical problem-solving.'],
    learningOutcomes: [
      'Write idiomatic Python 3 code adhering to PEP 8 standards.',
      'Master core data structures: lists, dictionaries, sets, tuples, and comprehensions.',
      'Design modular applications using functions, classes, and object-oriented principles.',
      'Interact with files, JSON data, external REST APIs, and error-handling mechanisms.',
      'Package and distribute scripts with virtual environments, pip, and dependency manifests.'
    ],
    curriculum: [
      {
        number: 1,
        title: 'Computational Thinking & Python Syntax Essentials',
        topics: ['Variables, types, control flow (if/else, while, for loops)', 'Logical operators and conditional branching', 'Standard input/output'],
        handsOnActivity: 'Develop a command-line expense tracker with category summaries.'
      },
      {
        number: 2,
        title: 'Data Structures & Algorithmic Foundations',
        topics: ['Lists, tuples, sets, and dictionaries', 'List & dict comprehensions', 'String manipulation and regex basics'],
        handsOnActivity: 'Parse and clean raw customer server log entries into structured key-value maps.'
      },
      {
        number: 3,
        title: 'Modular Programming & Functional Design',
        topics: ['Function definition, *args, **kwargs', 'Scope and namespaces', 'Lambda functions and built-in map/filter'],
        handsOnActivity: 'Build a modular mathematical calculation engine with unit test validation.'
      },
      {
        number: 4,
        title: 'Object-Oriented Programming (OOP) in Python',
        topics: ['Classes, objects, constructors (__init__)', 'Encapsulation, inheritance, and polymorphism', 'Dunder methods and class representations'],
        handsOnActivity: 'Design an inventory management system using object-oriented class hierarchies.'
      },
      {
        number: 5,
        title: 'File I/O, Error Handling & API Integration',
        topics: ['Context managers (with open)', 'Handling JSON, CSV, and plain text', 'Making HTTP requests with the requests library', 'Try/except blocks'],
        handsOnActivity: 'Build a script that fetches live weather and stock market data, writing formatted reports to disk.'
      }
    ],
    practicalExercises: [
      'Developing an automated file organizer script for desktop directories.',
      'Building an interactive CLI quiz application with scoring persistence.',
      'Consuming an external public API to monitor currency conversion trends.'
    ],
    sampleProjects: [
      {
        title: 'Automated Portfolio Tracker & Financial Report Generator',
        description: 'A complete Python application that consumes financial market APIs, parses user stock allocations from CSV, calculates portfolio gains/losses, and outputs a formatted Markdown/HTML report.',
        deliverable: 'Clean GitHub repository with modular code, virtual environment guide, and test cases.'
      }
    ],
    toolsUsed: ['Python 3.12+', 'VS Code / PyCharm', 'Git & GitHub', 'Requests', 'pytest basics'],
    assessmentApproach: 'Code submission graded on algorithmic correctness, PEP 8 style, error handling, and test coverage.',
    certificateNote: 'Certificate availability and completion requirements will be confirmed in the programme proposal.',
    faqs: [
      {
        question: 'Is this course suitable for complete beginners?',
        answer: 'Yes. We begin with zero assumptions about prior coding experience and build up steadily to production-ready scripting.'
      }
    ],
    relatedProgrammes: ['data-analytics-python-sql', 'machine-learning-practical-projects'],
    published: true,
    featured: false
  },
  {
    id: 'prog-data-analytics',
    slug: 'data-analytics-python-sql',
    title: 'Data Analytics with Python & SQL',
    category: 'Data & Analytics',
    audience: 'Aspiring data analysts, business analysts, finance professionals, and engineers seeking rigorous analytical data skills.',
    audienceType: 'mixed',
    level: 'Intermediate',
    deliveryModes: ['Online', 'Onsite', 'Hybrid'],
    tagline: 'Extract, clean, query, and visualize actionable business intelligence using modern SQL and the Python data stack.',
    overview: 'Turn raw operational databases into executive decisions. This programme provides deep, hands-on training in relational database querying (SQL window functions, CTEs, complex joins) combined with Python’s analytical workhorses: Pandas, NumPy, Seaborn, and Matplotlib.',
    prerequisites: ['Basic Python programming or strong spreadsheet literacy.'],
    learningOutcomes: [
      'Formulate complex SQL queries with multi-table joins, subqueries, CTEs, and analytical window functions.',
      'Perform data wrangling, deduplication, and feature transformation using Pandas and NumPy.',
      'Identify anomalies, missing data patterns, and outliers with statistical rigor.',
      'Create publication-quality visualizations and exploratory data analysis (EDA) reports.',
      'Synthesize empirical findings into executive data stories and actionable business recommendations.'
    ],
    curriculum: [
      {
        number: 1,
        title: 'Relational Database Design & Advanced SQL',
        topics: ['Schema normalization and ER diagrams', 'Inner, Left, Right, Full, and Cross Joins', 'Aggregations, GROUP BY, and HAVING'],
        handsOnActivity: 'Query a multi-table e-commerce database to identify customer churn and basket sizes.'
      },
      {
        number: 2,
        title: 'SQL Window Functions & Analytical Querying',
        topics: ['ROW_NUMBER, RANK, DENSE_RANK', 'LEAD, LAG, and rolling period aggregations', 'Common Table Expressions (CTEs)'],
        handsOnActivity: 'Calculate 30-day rolling customer lifetime value and cohort retention rates in SQL.'
      },
      {
        number: 3,
        title: 'Python for Data Wrangling with Pandas & NumPy',
        topics: ['Series and DataFrames indexing', 'Handling missing data and type casting', 'Grouping, pivoting, and melting datasets'],
        handsOnActivity: 'Clean a dirty real-world healthcare dataset of 100,000 records.'
      },
      {
        number: 4,
        title: 'Exploratory Data Analysis (EDA) & Visualization',
        topics: ['Distribution analysis, box plots, and heatmaps', 'Matplotlib and Seaborn visualization styling', 'Correlation analysis'],
        handsOnActivity: 'Perform a comprehensive EDA on retail transaction data uncovering seasonality and margin drivers.'
      },
      {
        number: 5,
        title: 'Data Storytelling & Executive Presentation',
        topics: ['Translating statistical metrics to revenue impact', 'Structuring executive briefings', 'Reproducible research notebooks'],
        handsOnActivity: 'Present a 5-slide data recommendation to stakeholders backed by statistical evidence.'
      }
    ],
    practicalExercises: [
      'Writing SQL CTE queries to track user cohort progression month-over-month.',
      'Automating monthly sales performance data extraction and trend plotting in Python.',
      'Building an anomaly detection notebook for payment processing irregularities.'
    ],
    sampleProjects: [
      {
        title: 'SaaS Subscription Metrics & Churn Analysis Suite',
        description: 'An end-to-end data analytics project examining customer retention, Monthly Recurring Revenue (MRR) expansion, contraction, and churn probabilities across customer segments.',
        deliverable: 'SQL script repository, interactive Jupyter notebook, and executive summary dashboard.'
      }
    ],
    toolsUsed: ['PostgreSQL / DuckDB', 'Python (Pandas, NumPy, Matplotlib, Seaborn)', 'Jupyter Lab', 'DBeaver'],
    assessmentApproach: 'End-of-course analytical case study analyzing a raw business dataset with code and narrative presentation.',
    certificateNote: 'Certificate availability and completion requirements will be confirmed in the programme proposal.',
    faqs: [
      {
        question: 'Do we work with real datasets?',
        answer: 'Yes. All exercises and projects utilize realistic, multi-table business datasets with real-world messiness, missing values, and anomalies.'
      }
    ],
    relatedProgrammes: ['power-bi-business-dashboards', 'python-programming-foundations-applications', 'machine-learning-practical-projects'],
    published: true,
    featured: true
  },
  {
    id: 'prog-power-bi',
    slug: 'power-bi-business-dashboards',
    title: 'Power BI & Business Dashboards',
    category: 'Data & Analytics',
    audience: 'Business intelligence analysts, managers, operations teams, finance professionals, and MIS executives.',
    audienceType: 'corporate',
    level: 'Beginner to Intermediate',
    deliveryModes: ['Online', 'Onsite', 'Hybrid'],
    tagline: 'Transform disparate enterprise data into interactive, real-time executive dashboards with DAX, Power Query, and star schemas.',
    overview: 'Power BI is the enterprise standard for business intelligence. This course takes participants from data ingestion in Power Query through dimensional modeling (star schemas), advanced DAX calculations, and the visual design of accessible, intuitive management dashboards.',
    prerequisites: ['Basic familiarity with Microsoft Excel or data spreadsheets.'],
    learningOutcomes: [
      'Ingest and transform data from Excel, SQL databases, and web APIs using Power Query (M code).',
      'Design robust dimensional data models using Star Schema principles and relationship cardinality.',
      'Author calculated measures using Data Analysis Expressions (DAX): CALCULATE, FILTER, and Time Intelligence.',
      'Apply human-centered dashboard design principles for executive readability.',
      'Configure row-level security (RLS), scheduled refreshes, and enterprise workspace publishing.'
    ],
    curriculum: [
      {
        number: 1,
        title: 'Data Extraction & Transformation with Power Query',
        topics: ['Connecting to multiple data sources', 'Data cleaning, splitting, and merging', 'Unpivoting columns and handling nulls'],
        handsOnActivity: 'Transform fragmented regional Excel sales reports into a normalized data table.'
      },
      {
        number: 2,
        title: 'Dimensional Modeling & The Star Schema',
        topics: ['Fact tables vs Dimension tables', 'Relationship cardinalities (1:Many) and cross-filter direction', 'Date table generation'],
        handsOnActivity: 'Construct a complete star schema model for a retail enterprise.'
      },
      {
        number: 3,
        title: 'DAX Foundations: Measures vs Calculated Columns',
        topics: ['Row context vs Filter context', 'Core aggregation functions (SUMX, AVERAGEX)', 'The CALCULATE engine and context transition'],
        handsOnActivity: 'Build dynamic margin calculations that adapt to user slicer selections.'
      },
      {
        number: 4,
        title: 'DAX Time Intelligence & Advanced Calculations',
        topics: ['YTD, QTD, and MTD calculations', 'Same Period Last Year comparisons', 'Moving averages and ranking formulas'],
        handsOnActivity: 'Create YoY revenue growth indicators and rolling 90-day trend lines.'
      },
      {
        number: 5,
        title: 'Visual Design, UX & Enterprise Governance',
        topics: ['Visual hierarchy and color psychology in reporting', 'Bookmarks, drill-throughs, and tooltips', 'Row-Level Security (RLS) and Power BI Service sharing'],
        handsOnActivity: 'Design an executive sales command center with drill-through detail views.'
      }
    ],
    practicalExercises: [
      'Configuring dynamic date-filtering slicers with synchronized page visuals.',
      'Writing advanced DAX expressions for customer retention percentages.',
      'Setting up role-based security ensuring regional managers only see their territory data.'
    ],
    sampleProjects: [
      {
        title: 'Enterprise Executive Operations Dashboard',
        description: 'A multi-page interactive dashboard featuring revenue trends, regional performance rankings, inventory turnover rates, and operational bottleneck indicators.',
        deliverable: 'Complete .pbix template file with documented DAX measures and user guide.'
      }
    ],
    toolsUsed: ['Power BI Desktop', 'Power Query', 'DAX Studio', 'Microsoft Excel / SQL Server'],
    assessmentApproach: 'Evaluation of a functional Power BI report on modeling efficiency, DAX correctness, and UX clarity.',
    certificateNote: 'Certificate availability and completion requirements will be confirmed in the programme proposal.',
    faqs: [
      {
        question: 'Do I need a Power BI Pro license to participate?',
        answer: 'Power BI Desktop is completely free to download and use on Windows. A free Microsoft 365 developer tenant can be used for cloud publishing exercises.'
      }
    ],
    relatedProgrammes: ['data-analytics-python-sql', 'generative-ai-for-workplace-productivity'],
    published: true,
    featured: false
  },
  {
    id: 'prog-machine-learning',
    slug: 'machine-learning-practical-projects',
    title: 'Machine Learning with Practical Projects',
    category: 'Machine Learning & AI',
    audience: 'Software engineers, college students, data analysts, and researchers transitioning into applied ML engineering.',
    audienceType: 'all',
    level: 'Intermediate to Advanced',
    deliveryModes: ['Online', 'Onsite', 'Hybrid'],
    tagline: 'Master supervised, unsupervised, and ensemble machine learning algorithms with end-to-end production pipelines.',
    overview: 'Demystify machine learning with an engineering-first perspective. This programme focuses on the entire lifecycle of applied ML: feature engineering, model selection, regularization, hyperparameter tuning, cross-validation, and deploying trained models as accessible inference APIs.',
    prerequisites: ['Proficiency in Python; foundational knowledge of linear algebra, calculus, and probability.'],
    learningOutcomes: [
      'Implement linear models, decision trees, random forests, and gradient boosted trees (XGBoost/LightGBM).',
      'Engineer robust features: encoding, scaling, imputing, and dimensionality reduction (PCA).',
      'Evaluate models with domain-appropriate metrics (ROC-AUC, Precision-Recall, F1-score, RMSE, MAE).',
      'Diagnose and correct overfitting, underfitting, data leakage, and class imbalance.',
      'Export and serve trained models via REST APIs using FastAPI and ONNX runtime.'
    ],
    curriculum: [
      {
        number: 1,
        title: 'The Applied ML Lifecycle & Mathematical Intuition',
        topics: ['Supervised vs Unsupervised vs Reinforcement learning', 'Loss functions and gradient descent optimization', 'Train/Validation/Test splits and data leakage prevention'],
        handsOnActivity: 'Implement a linear regression model from scratch with gradient descent in NumPy.'
      },
      {
        number: 2,
        title: 'Feature Engineering & Preprocessing Pipelines',
        topics: ['Handling categorical features (Target encoding, One-Hot)', 'Scikit-learn Pipelines and ColumnTransformers', 'Imputation and outlier handling'],
        handsOnActivity: 'Construct a reusable Scikit-learn feature pipeline on a noisy financial dataset.'
      },
      {
        number: 3,
        title: 'Tree-Based Models & Gradient Boosting',
        topics: ['Decision trees and splitting criteria (Gini/Entropy)', 'Random Forest bagging mechanisms', 'XGBoost and LightGBM gradient boosting intuition'],
        handsOnActivity: 'Train and tune a LightGBM model to predict loan default risks.'
      },
      {
        number: 4,
        title: 'Model Evaluation, Tuning & Interpretability',
        topics: ['Cross-validation strategies (Stratified, TimeSeriesSplit)', 'Hyperparameter optimization (Optuna/GridSearchCV)', 'SHAP values and feature importance interpretation'],
        handsOnActivity: 'Generate SHAP force plots explaining individual model predictions to business stakeholders.'
      },
      {
        number: 5,
        title: 'Model Serialization & API Deployment',
        topics: ['Pickle vs Joblib vs ONNX runtime serialization', 'Packaging models into a FastAPI microservice', 'Docker containerization for inference'],
        handsOnActivity: 'Deploy a trained machine learning model inside a containerized FastAPI endpoint with input validation.'
      }
    ],
    practicalExercises: [
      'Handling severe class imbalance (99:1) using SMOTE and cost-sensitive loss functions.',
      'Conducting hyperparameter search using Bayesian optimization with Optuna.',
      'Explaining non-linear model predictions using SHAP and LIME algorithms.'
    ],
    sampleProjects: [
      {
        title: 'Credit Risk & Loan Default Prediction Engine',
        description: 'An enterprise ML system that predicts borrower default probability using gradient boosting, handles missing financial telemetry, and provides individual risk explanations with SHAP.',
        deliverable: 'Complete model training pipeline, evaluation report, and FastAPI deployment container.'
      }
    ],
    toolsUsed: ['Python', 'Scikit-learn', 'XGBoost / LightGBM', 'Optuna', 'FastAPI', 'SHAP'],
    assessmentApproach: 'Competitive project benchmark evaluated on test-set metric performance, code modularity, and deployment readiness.',
    certificateNote: 'Certificate availability and completion requirements will be confirmed in the programme proposal.',
    faqs: [
      {
        question: 'Does this cover deep learning as well?',
        answer: 'This programme focuses on tabular and structured data using Scikit-learn and Gradient Boosting. For computer vision and transformer models, see our Deep Learning & Applied NLP programme.'
      }
    ],
    relatedProgrammes: ['deep-learning-applied-nlp', 'data-analytics-python-sql', 'ai-application-development-deployment'],
    published: true,
    featured: true
  },
  {
    id: 'prog-deep-learning-nlp',
    slug: 'deep-learning-applied-nlp',
    title: 'Deep Learning & Applied NLP',
    category: 'Machine Learning & AI',
    audience: 'ML practitioners, data scientists, NLP engineers, and graduate students seeking deep neural network mastery.',
    audienceType: 'professionals',
    level: 'Advanced',
    deliveryModes: ['Online', 'Onsite', 'Hybrid'],
    tagline: 'Deep dive into neural networks, PyTorch, Transformer architectures, attention mechanisms, and applied NLP.',
    overview: 'Explore the modern foundations of neural architectures. From multi-layer perceptrons to convolutional networks, sequence modeling, and the revolutionary Transformer architecture, this course teaches you to build, train, fine-tune, and evaluate deep learning models in PyTorch.',
    prerequisites: ['Proficiency in Python; solid grasp of matrix multiplication, calculus, and machine learning fundamentals.'],
    learningOutcomes: [
      'Implement multi-layer perceptrons, backpropagation, and custom layers in PyTorch.',
      'Train neural networks with modern optimization: AdamW, learning rate schedulers, and dropout regularization.',
      'Understand the mathematics of Self-Attention, Multi-Head Attention, and Transformer encoders/decoders.',
      'Fine-tune Hugging Face Transformer models (BERT, RoBERTa, T5) for text classification and NER.',
      'Apply quantization, LoRA (Low-Rank Adaptation), and model compression techniques.'
    ],
    curriculum: [
      {
        number: 1,
        title: 'PyTorch Fundamentals & Neural Network Foundations',
        topics: ['Tensors, Autograd, and GPU acceleration', 'Building custom nn.Module architectures', 'Loss functions and optimization loops'],
        handsOnActivity: 'Train a deep neural network on MNIST/Fashion-MNIST in pure PyTorch.'
      },
      {
        number: 2,
        title: 'Embeddings & Sequence Modeling',
        topics: ['Word2Vec and subword tokenization (BPE, WordPiece)', 'Recurrent neural networks (LSTM/GRU) and their limitations', 'Bidirectional contextual representations'],
        handsOnActivity: 'Build a custom PyTorch sentiment classifier using pretrained token embeddings.'
      },
      {
        number: 3,
        title: 'The Transformer Architecture from Scratch',
        topics: ['Query, Key, Value vectors and Scaled Dot-Product Attention', 'Multi-Head Attention mechanisms', 'Positional encodings and feed-forward blocks'],
        handsOnActivity: 'Code a working multi-head attention module in PyTorch with tensor dimension assertions.'
      },
      {
        number: 4,
        title: 'Hugging Face Ecosystem & Transfer Learning',
        topics: ['Hugging Face Transformers & Datasets libraries', 'Fine-tuning BERT for domain text classification', 'Named Entity Recognition (NER) token tagging'],
        handsOnActivity: 'Fine-tune a pretrained RoBERTa model on medical symptom disclosures with evaluation metrics.'
      },
      {
        number: 5,
        title: 'Efficient Fine-Tuning & Parameter-Efficient ML (PEFT)',
        topics: ['LoRA (Low-Rank Adaptation) and QLoRA principles', '8-bit and 4-bit model quantization', 'Inference optimization with vLLM / ONNX'],
        handsOnActivity: 'Apply LoRA fine-tuning to an open LLM on a custom classification dataset.'
      }
    ],
    practicalExercises: [
      'Constructing a custom PyTorch training loop with mixed precision (AMP) and gradient clipping.',
      'Fine-tuning a transformer model to classify multi-label legal contracts.',
      'Quantizing a neural model to run inference under tight memory constraints.'
    ],
    sampleProjects: [
      {
        title: 'Domain-Specific Clinical Text Classifier with PyTorch',
        description: 'A deep learning pipeline that fine-tunes a transformer model on biomedical literature, extracts clinical entities, and provides confidence calibration.',
        deliverable: 'Tested PyTorch repository, fine-tuned model weights, and performance evaluation report.'
      }
    ],
    toolsUsed: ['PyTorch', 'Hugging Face Transformers', 'WandB for experiment tracking', 'vLLM', 'Accelerate'],
    assessmentApproach: 'Rigorous implementation assignment evaluated on architectural understanding, training stability, and validation metrics.',
    certificateNote: 'Certificate availability and completion requirements will be confirmed in the programme proposal.',
    faqs: [
      {
        question: 'Do I need access to high-end GPUs?',
        answer: 'We provide clear instructions for utilizing free Google Colab T4 GPUs and cloud notebooks for all hands-on coursework.'
      }
    ],
    relatedProgrammes: ['machine-learning-practical-projects', 'rag-ai-knowledge-assistants', 'ai-application-development-deployment'],
    published: true,
    featured: false
  },
  {
    id: 'prog-mern-fullstack',
    slug: 'mern-full-stack-development',
    title: 'MERN Full-Stack Development',
    category: 'Software Engineering',
    audience: 'Aspiring software engineers, college students, frontend developers seeking backend mastery, and career switchers.',
    audienceType: 'all',
    level: 'Intermediate',
    deliveryModes: ['Online', 'Onsite', 'Hybrid'],
    tagline: 'Build, secure, and deploy complete web applications with MongoDB, Express, React, and Node.js.',
    overview: 'Master the end-to-end web engineering stack. This programme trains students to architect responsive single-page applications with React and Tailwind, develop robust RESTful APIs in Node and Express, model documents in MongoDB, and deploy full-stack systems to cloud infrastructure.',
    prerequisites: ['Basic HTML, CSS, and fundamental JavaScript knowledge.'],
    learningOutcomes: [
      'Build responsive, accessible user interfaces using React 18/19, modern hooks, and state management.',
      'Design and document RESTful microservices and APIs with Node.js and Express.',
      'Model complex relational data within MongoDB using Mongoose schemas, indices, and aggregations.',
      'Implement robust authentication (JWT/OAuth), password hashing, CORS, and role-based access control (RBAC).',
      'Containerize, test, and deploy full-stack MERN applications to cloud platforms (Render, Railway, AWS).'
    ],
    curriculum: [
      {
        number: 1,
        title: 'Modern JavaScript (ES6+) & Node.js Runtime',
        topics: ['Event loop, asynchronous programming, Promises, and async/await', 'Node.js modules, file system, and streams', 'npm package management'],
        handsOnActivity: 'Build a command-line web scraper and JSON compiler in Node.js.'
      },
      {
        number: 2,
        title: 'Express.js Backend & RESTful Architecture',
        topics: ['Routing, middleware pipelines, and error handling', 'Request validation (Zod/Joi) and sanitization', 'REST API design conventions and status codes'],
        handsOnActivity: 'Develop a secure CRUD API for a project management system.'
      },
      {
        number: 3,
        title: 'Database Architecture with MongoDB & Mongoose',
        topics: ['NoSQL document design patterns vs relational schemas', 'Mongoose schema validation, hooks, and virtuals', 'Aggregation pipeline for analytics'],
        handsOnActivity: 'Design a high-performance MongoDB schema with indexing for fast lookups.'
      },
      {
        number: 4,
        title: 'Modern React Architecture & Component Design',
        topics: ['Component lifecycle, hooks (useState, useEffect, useMemo, useCallback)', 'Custom hooks and Context API', 'Tailwind CSS integration and layout integrity'],
        handsOnActivity: 'Build a responsive dashboard with search, filtering, and pagination.'
      },
      {
        number: 5,
        title: 'Security, Authentication & Cloud Deployment',
        topics: ['JWT authentication, HTTP-only cookies, and refresh token rotation', 'Bcrypt password hashing and rate limiting', 'Deploying frontend and backend with environment variables'],
        handsOnActivity: 'Implement full user registration, login, and protected route authorization.'
      }
    ],
    practicalExercises: [
      'Creating custom React hooks for debounced API searches and form validation.',
      'Writing an Express rate-limiting and authorization middleware pipeline.',
      'Constructing complex MongoDB aggregation queries for monthly revenue reporting.'
    ],
    sampleProjects: [
      {
        title: 'Collaborative Workspace & Task Management Platform',
        description: 'A full-stack collaborative web app featuring user workspaces, task boards, real-time status updates, role-based access control, and complete profile management.',
        deliverable: 'Live deployed web application with public GitHub repository and automated test suites.'
      }
    ],
    toolsUsed: ['MongoDB / Atlas', 'Express.js', 'React', 'Node.js', 'Tailwind CSS', 'Postman'],
    assessmentApproach: 'Full-stack application capstone graded on code architecture, API security, UX responsiveness, and deployment.',
    certificateNote: 'Certificate availability and completion requirements will be confirmed in the programme proposal.',
    faqs: [
      {
        question: 'Do you cover TypeScript in this course?',
        answer: 'Yes. Modern modules integrate TypeScript for strong typing across both the React frontend and Express/Node backend.'
      }
    ],
    relatedProgrammes: ['python-programming-foundations-applications', 'ai-application-development-deployment'],
    published: true,
    featured: false
  },
  {
    id: 'prog-ai-app-dev',
    slug: 'ai-application-development-deployment',
    title: 'AI Application Development & Deployment',
    category: 'Software Engineering',
    audience: 'Full-stack engineers, backend developers, and tech leads building software products powered by AI models.',
    audienceType: 'professionals',
    level: 'Advanced',
    deliveryModes: ['Online', 'Onsite', 'Hybrid'],
    tagline: 'Engineer production-grade web applications with streaming AI, multimodal capabilities, observability, and cloud deployment.',
    overview: 'Bridge modern web engineering and generative AI. This course teaches developers how to build production AI applications: handling streaming responses, token optimization, prompt versioning, structured JSON generation, vector database integrations, observability, and containerized cloud deployment.',
    prerequisites: ['Proficiency in TypeScript or Python; understanding of modern web application architecture.'],
    learningOutcomes: [
      'Implement real-time server-sent events (SSE) and streaming UI responses for low-latency AI apps.',
      'Integrate modern LLM SDKs with strict typing, fallback strategies, and retry loops.',
      'Incorporate multimodal capabilities: image inspection, audio transcription, and structured document extraction.',
      'Implement LLM observability, tracing, cost monitoring, and caching (Semantic Caching).',
      'Containerize and deploy AI applications with Docker on modern cloud platforms.'
    ],
    curriculum: [
      {
        number: 1,
        title: 'Modern AI SDKs & Streaming Response Architecture',
        topics: ['Server-Sent Events (SSE) and chunked transfer encoding', 'Handling streaming state on the frontend (React useChat / custom hooks)', 'Token estimation and latency management'],
        handsOnActivity: 'Build a streaming AI conversational UI with markdown parsing and smooth typing animation.'
      },
      {
        number: 2,
        title: 'Multimodal Integration & Vision Pipelines',
        topics: ['Base64 vs URL media ingestion', 'Document inspection (receipts, charts, hand-drawn wireframes)', 'Audio transcription and synthesis workflows'],
        handsOnActivity: 'Create an application that parses photos of invoices into verified structured JSON records.'
      },
      {
        number: 3,
        title: 'Reliability: Caching, Fallbacks & Rate Limiting',
        topics: ['Semantic caching with Redis / vector stores', 'Graceful model failover (Primary -> Secondary)', 'Exponential backoff and enterprise quota management'],
        handsOnActivity: 'Implement a semantic cache that cuts repetitive query costs and latency by 80%.'
      },
      {
        number: 4,
        title: 'Observability, Tracing & Cost Telemetry',
        topics: ['Tracing multi-step LLM calls with OpenTelemetry / Langfuse', 'Logging token usage and tracking cost per user', 'User feedback capture (thumbs up/down) for fine-tuning sets'],
        handsOnActivity: 'Equip an AI application with deep tracing showing execution spans, prompt tokens, and cost.'
      },
      {
        number: 5,
        title: 'Production Packaging & Cloud Deployment',
        topics: ['Containerizing Node/Python AI microservices with Docker', 'Managing environment variables and API keys securely', 'Deploying on Cloud Run, AWS, or Fly.io with autoscaling'],
        handsOnActivity: 'Package and deploy an AI web app to a cloud container runtime with health checks.'
      }
    ],
    practicalExercises: [
      'Building a streaming markdown editor with contextual AI co-writing assistants.',
      'Developing a secure API proxy layer with token budget limits per enterprise tenant.',
      'Configuring automated telemetry tracing across multi-model inference pipelines.'
    ],
    sampleProjects: [
      {
        title: 'Enterprise Document Intelligence & Audit Platform',
        description: 'A full-stack AI application that ingests corporate compliance files, streams verified risk audits, highlights source evidence, and exports audited reports.',
        deliverable: 'Complete full-stack repository with Dockerfile, test harness, and deployment architecture guide.'
      }
    ],
    toolsUsed: ['TypeScript / Next.js / Express', 'Google GenAI / OpenAI SDKs', 'Docker', 'Redis', 'Langfuse'],
    assessmentApproach: 'End-to-end deployed AI web application evaluated on latency, reliability, security, and clean code architecture.',
    certificateNote: 'Certificate availability and completion requirements will be confirmed in the programme proposal.',
    faqs: [
      {
        question: 'Does this cover both frontend and backend?',
        answer: 'Yes. We address the full product lifecycle: streaming UI on the client, secure server-side orchestration, caching, and cloud deployment.'
      }
    ],
    relatedProgrammes: ['agentic-ai-workflow-automation', 'rag-ai-knowledge-assistants', 'mern-full-stack-development'],
    published: true,
    featured: true
  }
];

export const initialWorkshops: WorkshopFormat[] = [
  {
    id: 'ws-intro-genai',
    slug: 'introduction-to-generative-ai',
    title: 'Introduction to Generative AI for Business & Academia',
    durationLabel: 'Half-Day Intensive (3-4 Hours)',
    audience: 'Business leaders, cross-functional corporate teams, college faculty, and students curious about practical AI applications.',
    targetGroup: 'both',
    deliveryMode: ['Online', 'Onsite', 'Hybrid'],
    overview: 'A foundational, high-impact orientation session that cuts through media hype. Participants learn the mechanics of modern generative AI models, explore real workplace use cases, witness live demonstrations, and master foundational prompting techniques.',
    prerequisites: ['No prior technical or coding experience required.'],
    agenda: [
      { timing: '09:00 - 09:45', sessionTitle: 'The AI Landscape & How LLMs Actually Work', description: 'Demystifying neural models, tokens, and prediction mechanics without math jargon.' },
      { timing: '09:45 - 10:30', sessionTitle: 'Practical Workplace & Academic Use Cases', description: 'Concrete case studies: research synthesis, drafting, data analysis, and workflow acceleration.' },
      { timing: '10:30 - 10:45', sessionTitle: 'Break & Q&A Discussion', description: 'Audience questions and interactive polling.' },
      { timing: '10:45 - 12:00', sessionTitle: 'Hands-on Prompting Lab', description: 'Structured prompting techniques: role-task-context-constraint framing and document analysis.' },
      { timing: '12:00 - 12:30', sessionTitle: 'Data Privacy, Limitations & Action Plan', description: 'Enterprise data safety, hallucination auditing, and personal adoption roadmaps.' }
    ],
    learningOutcomes: [
      'Explain how large language models generate text, code, and insights.',
      'Apply structured prompting patterns to achieve accurate outputs.',
      'Identify enterprise risks, data leakage dangers, and hallucination checks.',
      'Formulate a personal or departmental roadmap for safe AI adoption.'
    ],
    toolsUsed: ['ChatGPT / Claude / Gemini', 'Live demonstration sandboxes'],
    trainer: {
      name: 'Abhishek Sharma',
      title: 'AI Engineer, Educator & Consultant',
      qualification: 'MSc in Artificial Intelligence & Machine Learning'
    },
    sampleOutline: 'Available for delivery on-campus or in-house for corporate teams.',
    status: 'available_on_request',
    published: true
  },
  {
    id: 'ws-prompt-engineering',
    slug: 'prompt-engineering-hands-on',
    title: 'Prompt Engineering: Hands-On Masterclass',
    durationLabel: '1-Day Intensive (6-7 Hours)',
    audience: 'Professionals, analysts, product managers, developers, and educators aiming for deterministic outputs.',
    targetGroup: 'both',
    deliveryMode: ['Online', 'Onsite', 'Hybrid'],
    overview: 'An intensive, hands-on workshop focused on turning casual prompting into an engineering discipline. Participants work through real problem sets, constructing reasoning chains, structured JSON schemas, and automated prompt evaluation suites.',
    prerequisites: ['Basic digital literacy and comfort working with structured prompts.'],
    agenda: [
      { timing: '09:30 - 11:00', sessionTitle: 'Cognitive Prompt Frameworks', description: 'Chain-of-thought, Few-shot demonstration, and Decomposition strategies.' },
      { timing: '11:15 - 12:45', sessionTitle: 'Structured Output Enforcement', description: 'Guaranteeing valid JSON, schema validation, and constraint engineering.' },
      { timing: '13:30 - 15:00', sessionTitle: 'Security, Guardrails & Anti-Injection', description: 'Hardening system instructions against jailbreaks and prompt leakage.' },
      { timing: '15:15 - 16:30', sessionTitle: 'Hands-On Hackathon & Benchmarking', description: 'Building and evaluating a domain-specific prompt suite against an edge-case test set.' }
    ],
    learningOutcomes: [
      'Construct deterministic multi-step prompt chains with minimal drift.',
      'Enforce JSON schema compliance for API and database integration.',
      'Formulate system guardrails defending against prompt injection vectors.',
      'Benchmark and evaluate prompt suites using qualitative and quantitative criteria.'
    ],
    toolsUsed: ['AI Studio', 'OpenAI Playground', 'JSON Validators', 'Domain datasets'],
    trainer: {
      name: 'Abhishek Sharma',
      title: 'AI Engineer, Educator & Consultant',
      qualification: 'MSc in Artificial Intelligence & Machine Learning'
    },
    sampleOutline: 'Customizable with client-specific document types and operational scenarios.',
    status: 'available_on_request',
    published: true
  },
  {
    id: 'ws-build-first-ai-assistant',
    slug: 'build-your-first-ai-assistant',
    title: 'Build Your First AI Assistant with Retrieval',
    durationLabel: '1-Day Practical Workshop (6-7 Hours)',
    audience: 'College students, technical professionals, and developers wanting hands-on assistant engineering.',
    targetGroup: 'both',
    deliveryMode: ['Online', 'Onsite', 'Hybrid'],
    overview: 'Participants construct a complete, working AI knowledge assistant from scratch. Starting from raw documents, we chunk data, generate vector embeddings, store them in a vector database, and build an interactive web interface with grounded citations.',
    prerequisites: ['Basic programming understanding (Python or JavaScript preferred).'],
    agenda: [
      { timing: '09:30 - 11:00', sessionTitle: 'Knowledge Retrieval Architecture', description: 'Why RAG matters: Chunking, embeddings, and vector similarity.' },
      { timing: '11:15 - 12:45', sessionTitle: 'Building the Document Ingestion Pipeline', description: 'Loading PDFs, tokenizing text, and indexing vectors in a vector database.' },
      { timing: '13:30 - 15:00', sessionTitle: 'Retrieval & Grounded Synthesis', description: 'Executing semantic search and prompting the model with citation constraints.' },
      { timing: '15:15 - 16:30', sessionTitle: 'Connecting the User Interface', description: 'Integrating the assistant into a functional web interface with source attribution.' }
    ],
    learningOutcomes: [
      'Explain the end-to-end RAG architecture and its mathematical foundations.',
      'Implement document chunking, embedding generation, and vector indexing.',
      'Author prompts that enforce strict citation and hallucination refusal.',
      'Deploy a working interactive knowledge assistant prototype.'
    ],
    toolsUsed: ['Python / TypeScript', 'Vector database (Qdrant / Chroma)', 'LLM APIs', 'Streamlit / Vite frontend'],
    trainer: {
      name: 'Abhishek Sharma',
      title: 'AI Engineer, Educator & Consultant',
      qualification: 'MSc in Artificial Intelligence & Machine Learning'
    },
    sampleOutline: 'Ideal for college tech fests, student bootcamps, and engineering team upskilling.',
    status: 'available_on_request',
    published: true
  },
  {
    id: 'ws-agentic-n8n',
    slug: 'agentic-ai-and-n8n',
    title: 'Agentic AI & n8n Workflow Automation',
    durationLabel: '1 to 2-Day Practical Bootcamp',
    audience: 'Automation engineers, operations teams, technical founders, and developers.',
    targetGroup: 'both',
    deliveryMode: ['Online', 'Onsite', 'Hybrid'],
    overview: 'Discover how to combine autonomous AI agents with the enterprise automation power of n8n. Attendees build multi-step workflows that trigger on live events, orchestrate external tools, parse unstructured data, and manage complex approvals.',
    prerequisites: ['Familiarity with web concepts, APIs, and logical data flow.'],
    agenda: [
      { timing: 'Module 1', sessionTitle: 'n8n Enterprise Fundamentals', description: 'Architecture, triggers, nodes, expressions, and error handling.' },
      { timing: 'Module 2', sessionTitle: 'Integrating AI Agent Nodes', description: 'Configuring tools, memory buffers, and agent personality in n8n.' },
      { timing: 'Module 3', sessionTitle: 'Connecting External Systems', description: 'Databases, Slack, Google Workspace, and CRM integrations.' },
      { timing: 'Module 4', sessionTitle: 'Production Hardening & Human-in-the-Loop', description: 'Approval nodes, execution monitoring, and fallback routines.' }
    ],
    learningOutcomes: [
      'Design, debug, and maintain complex multi-node workflows in n8n.',
      'Deploy autonomous AI agent nodes with custom tool calling.',
      'Orchestrate cross-platform integrations without fragile manual scripts.',
      'Implement human approval gates for sensitive operational actions.'
    ],
    toolsUsed: ['n8n Self-Hosted', 'OpenAI / Claude APIs', 'PostgreSQL / Supabase', 'Webhooks'],
    trainer: {
      name: 'Abhishek Sharma',
      title: 'AI Engineer, Educator & Consultant',
      qualification: 'MSc in Artificial Intelligence & Machine Learning'
    },
    sampleOutline: 'Tailorable for corporate IT automation or college experiential bootcamps.',
    status: 'available_on_request',
    published: true
  },
  {
    id: 'ws-python-data-analytics',
    slug: 'python-and-data-analytics-workshop',
    title: 'Python & Data Analytics Bootcamp',
    durationLabel: '2-Day Practical Intensive',
    audience: 'College students, aspiring analysts, business professionals, and educators.',
    targetGroup: 'both',
    deliveryMode: ['Online', 'Onsite', 'Hybrid'],
    overview: 'A high-velocity, practical sprint through data manipulation with Python and SQL. Participants work with real messy business data to uncover trends, build statistical dashboards, and present findings.',
    prerequisites: ['Basic computer comfort; no prior advanced programming required.'],
    agenda: [
      { timing: 'Day 1 Morning', sessionTitle: 'Relational Querying & SQL Mastery', description: 'Joins, aggregations, and subqueries on real datasets.' },
      { timing: 'Day 1 Afternoon', sessionTitle: 'Python Data Wrangling with Pandas', description: 'DataFrames, cleaning, missing values, and restructuring.' },
      { timing: 'Day 2 Morning', sessionTitle: 'Data Visualization & Statistical EDA', description: 'Storytelling charts with Seaborn and Matplotlib.' },
      { timing: 'Day 2 Afternoon', sessionTitle: 'Capstone Case Presentation', description: 'Teams analyze a surprise business case and present executive recommendations.' }
    ],
    learningOutcomes: [
      'Extract data with complex SQL queries.',
      'Clean and transform tabular data using Pandas.',
      'Design clear, publication-grade analytical charts.',
      'Translate statistical insights into clear business decisions.'
    ],
    toolsUsed: ['Python', 'Pandas', 'PostgreSQL / DuckDB', 'Jupyter Lab'],
    trainer: {
      name: 'Abhishek Sharma',
      title: 'AI Engineer, Educator & Consultant',
      qualification: 'MSc in Artificial Intelligence & Machine Learning'
    },
    sampleOutline: 'Frequently requested for college technical symposiums and corporate analyst onboarding.',
    status: 'available_on_request',
    published: true
  },
  {
    id: 'ws-ml-project-bootcamp',
    slug: 'machine-learning-project-bootcamp',
    title: 'Machine Learning Project Bootcamp',
    durationLabel: '2 to 3-Day Technical Bootcamp',
    audience: 'Engineering students, computer science faculty, and software engineers entering ML.',
    targetGroup: 'both',
    deliveryMode: ['Online', 'Onsite', 'Hybrid'],
    overview: 'A complete end-to-end journey from raw data to a deployed ML microservice. Attendees engineer features, benchmark algorithms, fine-tune hyperparameters, and deploy an inference API.',
    prerequisites: ['Intermediate Python knowledge and basic linear algebra.'],
    agenda: [
      { timing: 'Day 1', sessionTitle: 'Feature Engineering & Exploratory Pipeline', description: 'Data leakage prevention, imputation, encoding, and baseline models.' },
      { timing: 'Day 2', sessionTitle: 'Model Selection & Gradient Boosting', description: 'XGBoost, LightGBM, cross-validation, and Optuna tuning.' },
      { timing: 'Day 3', sessionTitle: 'Model Explainability & API Deployment', description: 'SHAP explanations, FastAPI endpoint construction, and Docker packaging.' }
    ],
    learningOutcomes: [
      'Construct leak-free Scikit-learn preprocessing pipelines.',
      'Train and optimize state-of-the-art gradient boosted decision trees.',
      'Explain model outputs to non-technical stakeholders using SHAP values.',
      'Deploy trained model weights inside an asynchronous REST API.'
    ],
    toolsUsed: ['Python', 'Scikit-learn', 'LightGBM / XGBoost', 'FastAPI', 'SHAP'],
    trainer: {
      name: 'Abhishek Sharma',
      title: 'AI Engineer, Educator & Consultant',
      qualification: 'MSc in Artificial Intelligence & Machine Learning'
    },
    sampleOutline: 'Popular for university final-year preparation and corporate technical transitions.',
    status: 'available_on_request',
    published: true
  }
];

export const initialLearningPaths: LearningPath[] = [
  {
    id: 'path-business-professionals',
    slug: 'ai-for-business-professionals',
    title: 'AI for Business Professionals',
    subtitle: 'From everyday productivity to enterprise workflow automation',
    description: 'Designed for corporate employees, business managers, HR, marketing, and operations specialists who want to leverage modern AI tools to increase leverage without writing low-level code.',
    audience: 'Corporate teams, managers, analysts, operations, HR, marketing, and founders.',
    prerequisites: 'Basic computer literacy and day-to-day office software experience.',
    milestones: [
      {
        phase: 'Phase 1: Foundations',
        title: 'Generative AI & Structured Prompting',
        recommendedProgrammes: ['generative-ai-for-workplace-productivity', 'prompt-engineering-for-professionals'],
        outcomes: ['Eliminate hours of manual document synthesis', 'Master reusable multi-turn prompt templates', 'Understand enterprise privacy boundaries']
      },
      {
        phase: 'Phase 2: Insights',
        title: 'Data-Driven Decision Making',
        recommendedProgrammes: ['power-bi-business-dashboards'],
        outcomes: ['Transform spreadsheet reports into live executive dashboards', 'Write clear DAX calculations for KPIs', 'Automate monthly reporting decks']
      },
      {
        phase: 'Phase 3: Automation',
        title: 'Codeless Workflow Automation',
        recommendedProgrammes: ['n8n-automation-business-workflows'],
        outcomes: ['Connect business tools with event-driven webhooks', 'Embed AI decision nodes into lead and customer workflows', 'Cut manual data entry cycles across systems']
      }
    ],
    expectedOutcome: 'Equips business teams to independently prototype AI solutions, automate repetitive cross-app routines, and generate clean intelligence reports.'
  },
  {
    id: 'path-data-career',
    slug: 'ai-and-data-engineering-career-foundations',
    title: 'AI & Data Engineering Career Foundations',
    subtitle: 'From programming fundamentals to applied machine learning engineering',
    description: 'A structured, rigorous technical track for college students, computer science graduates, and career switchers wanting to build a verifiable foundation in data analysis and machine learning.',
    audience: 'Students, graduates, junior developers, and career switchers.',
    prerequisites: 'A curiosity for problem solving and willingness to commit to hands-on coding exercises.',
    milestones: [
      {
        phase: 'Phase 1: Foundations',
        title: 'Core Programming & Computational Thinking',
        recommendedProgrammes: ['python-programming-foundations-applications'],
        outcomes: ['Write clean, idiomatic Python 3 code', 'Work with complex data structures and external APIs', 'Establish version control hygiene with Git']
      },
      {
        phase: 'Phase 2: Analytics',
        title: 'Relational Querying & Data Wrangling',
        recommendedProgrammes: ['data-analytics-python-sql'],
        outcomes: ['Execute complex analytical SQL queries with window functions', 'Clean and reshape large datasets with Pandas', 'Create publication-ready exploratory visualizations']
      },
      {
        phase: 'Phase 3: Modeling',
        title: 'Applied Machine Learning',
        recommendedProgrammes: ['machine-learning-practical-projects', 'deep-learning-applied-nlp'],
        outcomes: ['Build supervised and unsupervised ML pipelines', 'Tune gradient boosted trees and neural networks in PyTorch', 'Evaluate models with rigorous cross-validation']
      }
    ],
    expectedOutcome: 'Builds genuine technical competence and a portfolio of demonstrable projects suitable for technical interviews and engineering roles.'
  },
  {
    id: 'path-automation-devs',
    slug: 'ai-automation-for-developers',
    title: 'AI Automation for Developers',
    subtitle: 'From web APIs to autonomous multi-agent systems and production RAG',
    description: 'Tailored for software engineers, backend developers, and technical leads ready to build production systems that reason, retrieve proprietary context, and take autonomous actions.',
    audience: 'Software engineers, backend developers, solutions architects, and technical leads.',
    prerequisites: 'Strong proficiency in Python or JavaScript/TypeScript and API architecture.',
    milestones: [
      {
        phase: 'Phase 1: Retrieval',
        title: 'Enterprise Knowledge Systems & RAG',
        recommendedProgrammes: ['rag-ai-knowledge-assistants'],
        outcomes: ['Implement dense and sparse hybrid retrieval', 'Optimize chunking and cross-encoder reranking', 'Benchmark answer faithfulness using automated frameworks']
      },
      {
        phase: 'Phase 2: Agents',
        title: 'Agentic Architectures & Tool Orchestration',
        recommendedProgrammes: ['agentic-ai-workflow-automation'],
        outcomes: ['Design multi-agent supervisors and workers with LangGraph', 'Implement tool-calling and API execution schemas', 'Construct human-in-the-loop review guardrails']
      },
      {
        phase: 'Phase 3: Production',
        title: 'Full-Stack AI Application Engineering',
        recommendedProgrammes: ['ai-application-development-deployment', 'mern-full-stack-development'],
        outcomes: ['Deploy streaming AI interfaces with Server-Sent Events', 'Implement semantic caching and token telemetry', 'Package services with Docker for scalable cloud hosting']
      }
    ],
    expectedOutcome: 'Enables engineers to build, audit, and deploy enterprise-grade AI software that moves beyond simple wrappers into reliable software systems.'
  }
];

export const initialSampleProjects: SampleProject[] = [
  {
    id: 'proj-internal-knowledge',
    slug: 'internal-knowledge-assistant',
    title: 'Internal Knowledge Assistant',
    subtitle: 'RAG on company policy documents with citation retrieval',
    category: 'GenAI & RAG',
    problemStatement: 'Enterprise teams waste hours searching across disparate PDF handbooks, compliance guidelines, and HR wikis. Traditional keyword search fails when inquiries use natural phrasing or synonyms.',
    learningObjectives: [
      'Implement multi-page PDF ingestion with metadata tracking.',
      'Chunk documents while preserving section headers and context.',
      'Index embeddings in a vector database and perform hybrid search.',
      'Synthesize grounded answers that cite exact section numbers and refuse out-of-context answers.'
    ],
    toolsAndStack: ['Python', 'Qdrant / Chroma', 'OpenAI / Gemini SDK', 'Streamlit UI'],
    expectedDemonstration: 'A clean web chat interface where users upload employee policy documents, ask complex vacation or reimbursement questions, and receive accurate responses with clickable citation markers pointing to specific clauses.',
    targetAudience: 'Learners in RAG & AI Knowledge Assistants and Agentic AI.'
  },
  {
    id: 'proj-lead-enquiry-automation',
    slug: 'lead-enquiry-automation',
    title: 'Lead Enquiry Automation',
    subtitle: 'Multi-step agent routing incoming B2B inquiries via n8n & LLM',
    category: 'Workflow Automation',
    problemStatement: 'Inbound sales inquiries arrive via website forms at all hours. Sales reps spend hours researching company domains, classifying prospect intent, and drafting personalized responses.',
    learningObjectives: [
      'Listen to webhook events from web forms.',
      'Pass raw messages to an LLM node to extract intent, budget signals, and urgency.',
      'Enrich company data using external APIs.',
      'Route high-priority leads to Slack and stage a personalized draft in the CRM.'
    ],
    toolsAndStack: ['n8n Self-Hosted', 'OpenAI API', 'Slack Webhooks', 'PostgreSQL / Airtable'],
    expectedDemonstration: 'Submitting a mock web enquiry triggers an instant n8n execution that enriches the prospect profile, alerts the sales team on Slack with an AI summary, and logs a structured record in the database.',
    targetAudience: 'Learners in n8n Automation and Agentic AI.'
  },
  {
    id: 'proj-hr-faq-assistant',
    slug: 'hr-faq-assistant',
    title: 'HR FAQ Assistant',
    subtitle: 'Context-aware bot answering employee leave, compensation, and onboarding policies',
    category: 'Workplace AI',
    problemStatement: 'HR departments receive repetitive inquiries regarding leave balances, health insurance enrollment, and payroll schedules during seasonal intake and review periods.',
    learningObjectives: [
      'Structure human resources policy content into unambiguous Q&A knowledge bases.',
      'Design conversational guardrails preventing unauthorized disclosure of personal employee data.',
      'Implement escalation pathways to human HR representatives when questions require sensitive judgment.',
      'Deploy the assistant across internal communication channels.'
    ],
    toolsAndStack: ['Python / Node.js', 'LangChain / Native LLM SDK', 'Slack / MS Teams Bot framework'],
    expectedDemonstration: 'An interactive bot answering simulated employee queries regarding parental leave, benefits claims, and remote work policy, with a clear fallback button to route tickets to HR.',
    targetAudience: 'Learners in Workplace Productivity and Prompt Engineering.'
  },
  {
    id: 'proj-sales-dashboard',
    slug: 'sales-performance-dashboard',
    title: 'Sales Performance Dashboard',
    subtitle: 'Interactive executive KPI dashboard built with SQL & Power BI',
    category: 'Business Intelligence',
    problemStatement: 'Executive leadership lacks a single, consolidated view of multi-regional sales pipeline velocity, customer acquisition costs, and rep quota attainment.',
    learningObjectives: [
      'Model transaction and quota data into a star schema.',
      'Formulate DAX measures for Year-Over-Year growth, customer churn, and pipeline win rates.',
      'Design accessible visual hierarchies avoiding clutter.',
      'Implement drill-through navigation from national summaries down to individual sales reps.'
    ],
    toolsAndStack: ['Power BI Desktop', 'Power Query (M)', 'DAX Studio', 'PostgreSQL'],
    expectedDemonstration: 'A published Power BI report with interactive slicers, animated KPI cards, dynamic territory heatmaps, and a drill-through breakdown detailing sales rep quota attainment.',
    targetAudience: 'Learners in Power BI & Business Dashboards and Data Analytics.'
  },
  {
    id: 'proj-document-extraction',
    slug: 'document-information-extraction',
    title: 'Document Information Extraction',
    subtitle: 'Automated pipeline parsing PDF invoices & contracts into structured JSON',
    category: 'AI Application Dev',
    problemStatement: 'Accounts payable teams manually key invoice line items, dates, VAT numbers, and totals into accounting software, causing expensive transcription errors and delays.',
    learningObjectives: [
      'Utilize multimodal LLMs to read unstructured multi-page invoices.',
      'Enforce zero-shot Pydantic / JSON schemas to validate financial data types.',
      'Implement confidence scoring and automated mathematical reconciliation (Sum of items == Subtotal).',
      'Export validated records to relational databases via REST APIs.'
    ],
    toolsAndStack: ['Python', 'Pydantic', 'Gemini / Claude Multimodal APIs', 'FastAPI'],
    expectedDemonstration: 'A web app where an accountant drags and drops five varied PDF invoices; the system instantly parses the data into structured JSON tables, highlights discrepancies in red, and saves verified records to SQL.',
    targetAudience: 'Learners in AI Application Development and Python.'
  },
  {
    id: 'proj-ticket-classifier',
    slug: 'customer-support-ticket-classifier',
    title: 'Customer Support Ticket Classifier',
    subtitle: 'Supervised NLP classifier routing triage priorities & sentiment',
    category: 'Applied NLP',
    problemStatement: 'Support teams managing thousands of inbound customer tickets struggle to identify high-urgency bugs or disgruntled enterprise clients before service-level agreements (SLAs) are breached.',
    learningObjectives: [
      'Clean and tokenize historical support ticket datasets.',
      'Train both classical ML classifiers (TF-IDF + Logistic Regression/LightGBM) and fine-tuned Transformer models (BERT).',
      'Benchmark classification precision, recall, and inference latency.',
      'Serve predictions as a real-time microservice.'
    ],
    toolsAndStack: ['Python', 'Scikit-learn', 'Hugging Face Transformers (PyTorch)', 'FastAPI'],
    expectedDemonstration: 'An API endpoint and test web console where sample user complaints are submitted; the model returns predicted category (Billing, Technical, Account), urgency score (1-5), and sentiment rating in under 50ms.',
    targetAudience: 'Learners in Machine Learning and Deep Learning & NLP.'
  }
];

export const initialResourceArticles: ResourceArticle[] = [
  {
    id: 'art-choose-ai-workshop',
    slug: 'how-to-choose-an-ai-workshop-for-your-team',
    title: 'How to Choose an AI Workshop for Your Team',
    summary: 'A practical framework for corporate leaders and L&D managers evaluating AI training options. Learn how to diagnose team readiness, avoid generic awareness sessions, and select workshops that deliver measurable workflow improvements.',
    author: {
      name: 'Abhishek Sharma',
      title: 'AI Engineer, Educator & Consultant',
      qualification: 'MSc in Artificial Intelligence & Machine Learning'
    },
    publishedDate: '2026-03-12',
    readingTimeMinutes: 6,
    category: 'Corporate Strategy',
    content: `
### Moving Beyond Generic AI Awareness

When organizations decide to train their workforce in artificial intelligence, many default to generic "AI 101" webinars that review the history of machine learning or showcase impressive demos. While entertaining, these broad overviews rarely result in behavioral changes or tangible productivity gains.

To extract real value from corporate training investments, business leaders, HR managers, and L&D directors must approach workshop selection with the same rigor applied to software procurement.

### Step 1: Diagnose Actual Team Readiness

Before scheduling training, categorize your target team into one of three operational profiles:

1. **Knowledge Workers & Operations Teams**: Individuals writing reports, handling client emails, coordinating logistics, and managing spreadsheets. Their primary need is not coding, but structured prompting, document synthesis, and safe usage guidelines.
2. **Business Analysts & Decision Makers**: Teams querying databases, maintaining reporting spreadsheets, and presenting metrics to leadership. They benefit most from modern SQL window functions, Power BI modeling, and analytical Python.
3. **Software Engineers & Technical Leads**: Developers who need to integrate AI APIs into existing codebases, build retrieval-augmented generation (RAG) pipelines, or orchestrate autonomous multi-agent tools.

Mixing these groups into a single room almost always leads to disengagement: technical participants become impatient with foundational explanations, while non-technical participants feel overwhelmed by architectural jargon.

### Step 2: Insist on Hands-On, Document-Centric Exercises

The single most reliable indicator of a high-impact workshop is the percentage of time participants spend applying concepts to realistic scenarios. 

Ask prospective training providers:
- Will participants work on realistic, messy data or sanitized textbook toy examples?
- Are exercises centered around the specific document formats (proposals, contracts, spreadsheets) our team handles daily?
- Does the curriculum include privacy guidelines and hallucination audit procedures?

If a workshop consists entirely of lecture slides, participants will forget 80% of the material within a week. When participants build their own reusable prompt libraries or automation workflows during the session, adoption begins on day one.

### Step 3: Establish Clear Before-and-After Metrics

Measure workshop success through concrete behavioral markers:
- **Time saved**: How many minutes per week does a participant save on standard report synthesis?
- **Workflow conversion**: How many manual multi-step tasks were converted into semi-automated prompt routines?
- **Adoption confidence**: Can team members identify when an LLM is hallucinating or generating invalid outputs?

When you align workshop design with specific operational bottlenecks, AI training transitions from an ambiguous educational line-item into a measurable capability accelerator.
    `,
    keyTakeaways: [
      'Separate technical engineers from cross-functional business teams to maintain relevant pacing.',
      'Prioritize hands-on lab time over passive presentation slides.',
      'Ensure the curriculum includes enterprise data privacy and hallucination audit safeguards.',
      'Define concrete operational outcomes before issuing training proposals.'
    ],
    relatedResources: ['how-to-define-outcomes-for-corporate-ai-training', 'generative-ai-vs-agentic-ai-practical-introduction'],
    published: true
  },
  {
    id: 'art-genai-vs-agentic',
    slug: 'generative-ai-vs-agentic-ai-practical-introduction',
    title: 'Generative AI vs Agentic AI: A Practical Introduction',
    summary: 'Demystifying the transition from passive text generation to autonomous multi-step reasoning. Understand how tools, loops, memory, and reflection distinguish agents from conventional chatbots.',
    author: {
      name: 'Abhishek Sharma',
      title: 'AI Engineer, Educator & Consultant',
      qualification: 'MSc in Artificial Intelligence & Machine Learning'
    },
    publishedDate: '2026-03-28',
    readingTimeMinutes: 8,
    category: 'Technical Architecture',
    content: `
### The Evolution of the Paradigm

Over the past three years, generative AI has transformed how professionals draft emails, synthesize research, and write code. However, standard generative AI has an inherent architectural boundary: it is fundamentally passive and conversational. You provide an input, the model generates an output in a single pass, and execution stops.

Agentic AI represents the next major architectural evolution. Rather than merely responding to prompts, agentic systems are designed to pursue goals: they plan, invoke external tools, observe the results, correct their errors, and take multi-step actions autonomously.

### Core Differences at a Glance

| Dimension | Generative AI (Chatbot) | Agentic AI (Autonomous System) |
| :--- | :--- | :--- |
| **Interaction Model** | Turn-based query and response | Goal-directed multi-step execution |
| **Tool Execution** | Generates text suggestions only | Can call APIs, execute SQL, and send webhooks |
| **Error Handling** | Requires human to notice and re-prompt | Analyzes tool errors and self-corrects |
| **State & Memory** | Limited to the immediate chat context window | Persistent episodic and semantic memory stores |
| **Output Type** | Conversational prose or code snippets | Completed multi-system transactions |

### The Four Pillars of an Agentic Architecture

To build a reliable agent, four foundational components must work in harmony:

1. **The Reasoning Engine (LLM)**: The core model acts as the central processor, decomposing high-level user objectives into sequential sub-tasks using frameworks like ReAct (Reason + Act) or Plan-and-Solve.
2. **Tool-Calling Interface**: The agent is granted access to predefined functions with strict schemas. For example, a customer support agent might have tools to \`fetch_order_status(order_id)\`, \`check_inventory(sku)\`, and \`issue_refund(order_id, amount)\`.
3. **State & Memory Storage**: Agents require scratchpads to record intermediate thoughts, as well as vector or relational databases to retain memory across different user sessions.
4. **Guardrails & Human-in-the-Loop Gates**: Autonomous execution is powerful, but destructive actions (e.g. database deletions, wire transfers, executive emails) require explicit human approval checkpoints before commitment.

### When to Use Which Approach

Do not default to agentic complexity when simple prompt engineering suffices:
- Use standard **Generative AI** for rapid drafting, exploratory research, and interactive brainstorms where a human is driving every step.
- Deploy **Agentic AI** when an asynchronous workflow involves multiple systems, conditional decision branching, and periodic verification routines that would otherwise demand hours of manual administrative clicking.
    `,
    keyTakeaways: [
      'Generative AI produces single-pass text; Agentic AI pursues goals through multi-step tool execution.',
      'Agents rely on reasoning frameworks, tool-calling schemas, memory stores, and guardrails.',
      'Do not introduce agentic complexity when straightforward prompt templates solve the problem.',
      'Always design human-in-the-loop approval gates for high-stakes operational actions.'
    ],
    relatedResources: ['how-to-choose-an-ai-workshop-for-your-team', 'how-to-define-outcomes-for-corporate-ai-training'],
    published: true
  },
  {
    id: 'art-preparing-students-ai-workshop',
    slug: 'preparing-students-for-a-hands-on-ai-workshop',
    title: 'Preparing Students for a Hands-On AI Workshop',
    summary: 'Guidance for college faculty, department heads, and student coordinators organizing technical bootcamps. Ensure prerequisites, software environments, and student expectations are primed for a productive learning experience.',
    author: {
      name: 'Abhishek Sharma',
      title: 'AI Engineer, Educator & Consultant',
      qualification: 'MSc in Artificial Intelligence & Machine Learning'
    },
    publishedDate: '2026-04-05',
    readingTimeMinutes: 5,
    category: 'College Training',
    content: `
### The Challenge of Academic Technical Workshops

Hosting a technical workshop on campus is an exciting opportunity for engineering and science students to bridge the gap between academic theory and industry practice. However, workshop organizers frequently encounter a predictable obstacle: the first 90 minutes of the session get derailed by broken Python installations, missing package dependencies, or mismatched operating system permissions.

When technical environments are not prepared in advance, students lose valuable instructional time on mundane troubleshooting.

### Checklist 1: Standardize the Development Environment

Rather than requiring 100 students to configure complex local C++ compilers or CUDA drivers across varied personal laptops, recommend standardized cloud or containerized environments:

- **Google Colab or GitHub Codespaces**: Cloud-hosted Jupyter environments eliminate local setup friction. Students need only a modern web browser and a Google or GitHub account.
- **Pre-verified Starter Repositories**: If the workshop requires local execution (e.g. n8n or full-stack web development), provide a starter repository with a verified \`environment.yml\` or \`docker-compose.yml\` file at least 48 hours prior to the event.

### Checklist 2: Clarify Realistic Prerequisites

Be transparent about the required skill level:
- If a workshop focuses on **Prompt Engineering & GenAI Literacy**, emphasize that students from all branches (Computer Science, Mechanical, Civil, Commerce) are welcome and that zero coding is required.
- If the workshop covers **Machine Learning & Deep Learning**, clearly state that participants should be comfortable with Python functions, basic arrays, and high-school linear algebra.

Students who understand the expectations enter the session with genuine confidence rather than anxiety.

### Checklist 3: Emphasize Portfolio-Ready Deliverables

Students are most engaged when they leave a workshop with a concrete artifact they can showcase:
- A GitHub repository containing working code and clean commit history.
- An interactive demo deployed on a public URL.
- An understanding of the exact interview questions industry hiring managers ask regarding this technology.

By focusing on tangible deliverables and standardizing setup ahead of time, college departments ensure that workshops become transformative career milestones.
    `,
    keyTakeaways: [
      'Standardize on cloud environments like Google Colab or Codespaces to avoid local installation bottlenecks.',
      'Communicate clear, branch-inclusive prerequisites 48 hours in advance.',
      'Structure the day around a demonstrable capstone project students can add to their portfolios.',
      'Encourage faculty participation to foster ongoing institutional learning.'
    ],
    relatedResources: ['how-to-choose-an-ai-workshop-for-your-team', 'how-to-define-outcomes-for-corporate-ai-training'],
    published: true
  },
  {
    id: 'art-define-outcomes-corporate-ai',
    slug: 'how-to-define-outcomes-for-corporate-ai-training',
    title: 'How to Define Outcomes for Corporate AI Training',
    summary: 'A roadmap for HR directors, L&D professionals, and business unit heads to define measurable competencies, assessment rubrics, and organizational ROI from AI upskilling initiatives.',
    author: {
      name: 'Abhishek Sharma',
      title: 'AI Engineer, Educator & Consultant',
      qualification: 'MSc in Artificial Intelligence & Machine Learning'
    },
    publishedDate: '2026-04-14',
    readingTimeMinutes: 7,
    category: 'Corporate Strategy',
    content: `
### The Measurement Dilemma in Corporate Training

Corporate leaders know that AI adoption is critical to maintaining a competitive advantage. Yet many training initiatives struggle to demonstrate clear returns on investment because success was defined vaguely as "raising awareness" or "introducing the team to AI tools."

To build a sustainable learning initiative, L&D managers and department heads must establish concrete, observable learning outcomes before training commences.

### Framework: The 4 Levels of AI Training Impact

Adapted from the classic Kirkpatrick evaluation model, corporate AI training should be assessed across four progressive levels:

#### Level 1: Participant Reaction & Usability
- Do participants find the instruction clear, structured, and relevant to their daily responsibilities?
- Was the pacing appropriate for their technical baseline?
- *Measurement*: Post-session feedback surveys with specific questions regarding practical applicability.

#### Level 2: Demonstrated Competency (The Skills Check)
- Can participants independently construct a multi-step prompt with output schemas and boundary conditions?
- Can they identify subtle hallucinations in an automated summary?
- *Measurement*: A practical scenario test administered at the conclusion of the workshop where participants solve a simulated business problem.

#### Level 3: Operational Application (30-Day Checkpoint)
- Are employees actually utilizing the techniques in their weekly routines?
- Have teams established shared prompt repositories or automated reporting scripts?
- *Measurement*: A 30-day follow-up audit documenting active tool usage and team-created templates.

#### Level 4: Business Impact (90-Day Review)
- Did the training reduce the turnaround time of specific deliverables (e.g. RFP responses, weekly reconciliations, client briefings)?
- Was there a noticeable reduction in administrative errors or manual data transcription?
- *Measurement*: Quantitative operational metrics captured by department leadership.

### Avoiding Common Pitfalls

1. **Do not promise 10x productivity gains**: Realistic upskilling typically yields 15% to 35% time savings on specific, well-defined administrative tasks. Overhyped expectations create skepticism.
2. **Do not overlook governance**: Ensure your training includes explicit instruction on what data must *never* be pasted into public AI models (confidential customer records, intellectual property, unreleased financial figures).
3. **Provide follow-up channels**: Learning does not end when the workshop closes. Establish an internal channel or office hours where participants can troubleshoot edge cases encountered during their first weeks of implementation.
    `,
    keyTakeaways: [
      'Define observable competencies rather than vague awareness goals.',
      'Evaluate training across multiple time horizons (day 1 skills check, 30-day usage, 90-day impact).',
      'Frame productivity gains realistically (15-35% on targeted tasks rather than inflated claims).',
      'Tie learning directly to enterprise governance and data security standards.'
    ],
    relatedResources: ['how-to-choose-an-ai-workshop-for-your-team', 'generative-ai-vs-agentic-ai-practical-introduction'],
    published: true
  }
];
