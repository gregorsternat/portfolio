export const projects = [
  {
    id: "keyglass",
    name: "Keyglass",
    description:
      "A Mac app and CLI that let you use API keys without storing them in project files.",
    stack: "Swift, SwiftUI",
    href: "https://keyglass.dev/",
  },
  {
    id: "gradavia",
    name: "Gradavia",
    description:
      "A tool for comparing degree programs in France and tracking how admissions change over time.",
    stack: "Rust, PostgreSQL, Next.js",
    href: "https://github.com/gregorsternat/gradavia",
  },
]

export const experience = [
  {
    id: "dexera",
    company: "Dexera",
    href: "https://usedexera.com/",
    role: "Co-founder",
    terms: [{ label: null, period: "Dec 2026 – Present" }],
    work: [
      "I’m building a trading platform with Rust, Next.js and Cloudflare Workers. It lets users review trades and track portfolio performance across multiple wallets.",
    ],
  },
  {
    id: "davai",
    company: "Davai",
    href: "https://davai.co/",
    role: "Full-stack developer",
    terms: [
      { label: "Internship", period: "Apr – Aug 2026" },
      { label: "Freelance", period: "Aug 2026 – Present" },
    ],
    work: [
      "I built the entire software stack for a connected baby monitor, from the React Native app to the Go backend and AWS infrastructure.",
      "I also developed a B2B ordering platform integrated with Salesforce.",
      "For the engineering team, I built a system that uses AI agents to investigate production incidents and fix the underlying bugs.",
    ],
  },
  {
    id: "kiln",
    company: "Kiln",
    href: "https://www.kiln.fi/",
    role: "Backend developer",
    terms: [
      { label: "Internship", period: "Jul – Dec 2024" },
      { label: "Freelance", period: "Sep 2025 – Feb 2026" },
    ],
    work: [
      "I designed and ran Go services that help Kiln’s engineers spot problems with blockchain validators in real time.",
    ],
  },
  {
    id: "epitech",
    company: "Epitech",
    href: "https://www.epitech.eu/",
    role: "Teaching assistant",
    terms: [{ label: "Internship", period: "Feb – Jul 2025" }],
    work: [
      "I mentored software engineering students through code reviews and debugging sessions.",
    ],
  },
  {
    id: "poc-innovation",
    company: "PoC Innovation",
    href: "https://poc-innovation.fr/",
    role: "R&D engineer",
    terms: [{ label: null, period: "Apr 2024 – Sep 2025" }],
    work: [
      "I built an esports oracle in Go and Solidity and worked on account security for a crypto wallet.",
    ],
  },
]

export const epitech = {
  id: "epitech",
  institution: "Epitech",
  href: "https://www.epitech.eu/",
  degree: "Software engineering",
  period: "2023–2028 (expected)",
}

export const education = [
  epitech,
  {
    id: "ecst",
    institution: "Lycée Campus Sainte-Thérèse",
    href: "https://www.ecst.org/",
    degree: "French Baccalaureate with high honors",
    period: "2023",
  },
]
