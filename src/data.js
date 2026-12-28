// Portfolio Data - Edit this file to update your portfolio content

export const personalInfo = {
  name: "samuel kyeremeh",
  tagline: "research engineer, ml practitioner, builder",
  email: "affum3331@gmail.com",
  bio: "building products, designing, scaling and learning.",
};

export const socialLinks = {
  github: "https://github.com/kyeremehS",
  linkedin: "https://www.linkedin.com/in/samuelkyeremeh/",
  twitter: "https://x.com/henvxi",
};

export const stints = [
  {
    role: "product manager",
    company: "@krabtech innovations",
    url: "https://www.linkedin.com/company/krabtech-innovations/",
    description: "self-employed",
  },
  {
    role: "research engineer",
    company: "@gigsama",
    url: "https://gigsama.com",
    description: "applied ml research",
  },
  {
    role: "campus lead",
    company: "@techstripped africa",
    url: "https://techstripped.com/",
    description: "leading tech education initiatives in ghana",
  },
  {
    role: "data science trainee",
    company: "@ghana tech lab",
    url: "https://www.ghanatechlab.com/",
    description: "apprenticeship program",
  },
  {
    role: "data analyst intern",
    company: "@npontu technologies",
    url: "https://npontu.com/",
    description: "data analysis and insights",
  },
];

export const research = [
  {
    title:
      "Comparing Layer Normalization and Dynamic Tanh (DyT) in Transformer encoders",
    url: "https://github.com/kyeremehS/transformer-encoder",
    linkText: "code",
  },
];

export const skills = [
  {
    category: "programming languages",
    items: "Python, Typescript, SQL",
  },
  {
    category: "frameworks & tools",
    items:
      "PyTorch, Sklearn, Machine Learning, Pandas, Seaborn, Matplotlib, Numpy, Jupyter Notebooks, Git, TRL, Unsloth, Hugging Face",
  },
  {
    category: "data analytics",
    items:
      "Data Visualization, Data Integrity, Data Presentation, Data Analysis, Data Collection, Data Aggregation, Power BI, Microsoft Excel",
  },
];

export const projects = [
  {
    name: "Regulus",
    url: "https://github.com/kyeremehS/regulus",
    live: "https://regulus-woad.vercel.app/",
    wip: true,
    description:
      "Regulus answers questions about Ghana tax and business regulation (for example, VAT registration, corporate income tax, company incorporation, and employer obligations).",
  },
  {
    name: "Speech",
    url: "https://github.com/kyeremehS/Speech",
    live: "https://speech-ten-kappa.vercel.app",
    description:
      "A modular, GPU-accelerated speech-to-speech pipeline combining ASR, streaming LLM inference, and TTS for low-latency, real-time voice interactions.",
  },
  {
    name: "Transformer Encoder",
    url: "https://github.com/kyeremehS/transformer-encoder",
    description:
      "A PyTorch implementation comparing Layer Normalization and Dynamic Tanh (DyT) in Transformer encoders, with controlled multi-seed experiments on AG News.",
  },
  {
    name: "Warden",
    url: "https://github.com/kyeremehS/warden",
    wip: true,
    description:
      "AI security agents that detect threats, test defences, and respond to attacks, with guardrails on what they're allowed to do.",
  },
  {
    name: "ScienceLab",
    url: "https://github.com/kyeremehS/scienceLab",
    live: "https://science-lab-rosy.vercel.app",
    description:
      "An interactive STEM learning platform where students conduct guided experiments, record observations, and receive AI-assisted learning support.",
  },
  {
    name: "ClientOps Agent",
    url: "https://github.com/kyeremehS/clientops-agent",
    description:
      "An AI-powered sales lead qualification agent that researches companies, evaluates automation opportunities, and requires human approval before taking external actions.",
  },
];

// Add posts here when available; the Blog section stays hidden while empty.
// e.g. { title: "Prompt injection 101", url: "https://yourname.substack.com/p/prompt-injection-101" }
export const blog = [];

// Blog settings — your Substack profile URL shows on the blog page once set.
export const blogConfig = {
  substack: "",
};

export const resume = {
  url: "/samuelaffumkyeremehcv.pdf",
  label: "cv",
};

export const education = [
  {
    institution: "Kwame Nkrumah University of Science and Technology",
    url: "https://knust.edu.gh",
    degree: "MPhil Cybersecurity and Digital Forensics",
    period: "2026 - present, Kumasi",
  },
  {
    institution: "Kwame Nkrumah University of Science and Technology",
    url: "https://knust.edu.gh",
    degree: "BSc Computer Science",
    period: "Jan 2022 - Sep 2025, Kumasi",
  },
];

// Timeline/Journey data - Focus on KEY MILESTONES (not detailed job descriptions)
// This complements Stints by showing the broader career progression
export const timeline = [
  {
    year: "2025",
    title: "Transitioned to ML Research",
    organization: "",
    description:
      "Shifted focus to applied machine learning research and production systems",
    type: "milestone",
  },
  {
    year: "2024",
    title: "Started Leading Tech Communities",
    organization: "",
    description:
      "Began organizing and leading tech education initiatives across Ghana",
    type: "leadership",
  },
  {
    year: "2023",
    title: "Completed Data Science Training",
    organization: "Ghana Tech Lab",
    description:
      "Graduated from intensive apprenticeship program, solidifying data science foundations",
    type: "achievement",
  },
  {
    year: "2022",
    title: "First Tech Role & University",
    organization: "",
    description:
      "Started CS degree at KNUST and landed first data analyst internship",
    type: "education",
  },
];


