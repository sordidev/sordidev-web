export type ThemeName = 'light' | 'dark'
export type ThemePreference = ThemeName | 'system'

export interface NeofetchEntry {
  label: string
  value: string
}

export interface Personal {
  name: string
  role: string
  location: string
  timezone: string
  email: string
  resumeUrl: string
  availability: string
  neofetch: NeofetchEntry[]
  ascii: string[]
}

export interface SocialLink {
  id: string
  label: string
  handle: string
  url: string
  external: boolean
}

export type AboutLineType = 'heading' | 'text' | 'list' | 'blank'

export interface AboutLine {
  type: AboutLineType
  text: string
}

export interface About {
  bio: string
  file: string
  lines: AboutLine[]
}

export interface SkillGroup {
  id: string
  label: string
  items: string[]
}

export interface ProjectMeta {
  label: string
  value: string
}

export interface Project {
  id: string
  slug: string
  name: string
  description: string
  year: string
  status: string
  tech: string[]
  image: string
  imageAlt: string
  links: { live: string; repo: string }
  meta: ProjectMeta[]
}

export interface Experience {
  id: string
  company: string
  role: string
  location: string
  period: string
  current: boolean
  description: string
  tech: string[]
  highlights: string[]
}

export interface Education {
  id: string
  institution: string
  degree: string
  period: string
}

export interface Certificate {
  id: string
  name: string
  issuer: string
  year: string
  url: string
}

export interface ActivitySource {
  label: string
  count: number
}

export interface Activity {
  year: number
  start: string
  total: number
  sources: ActivitySource[]
  legend: { less: string; more: string }
  days: number[]
}

export interface Seo {
  siteUrl: string
  title: string
  shortTitle: string
  description: string
  keywords: string[]
  language: string
  locale: string
  ogImage: string
  twitterHandle: string
  themeColor: Record<ThemeName, string>
}

export interface Settings {
  shell: {
    user: string
    visitor: string
    host: string
    contact: string
    symbol: string
  }
  theme: {
    default: ThemePreference
    storageKey: string
  }
  boot: {
    enabled: boolean
    command: string
    steps: string[]
    charDelay: number
    stepDelay: number
    exitDelay: number
  }
  statusBar: {
    enabled: boolean
    clock: boolean
  }
}

export interface NavItem {
  id: string
  label: string
  hint: string
}

export interface Ui {
  nav: NavItem[]
  commands: {
    whoami: string
    neofetch: string
    bio: string
    links: string
    skills: string
    projects: string
    about: string
    experience: string
    contact: string
    activity: string
    resume: string
  }
  labels: {
    openProject: string
    openRepo: string
    selectProject: string
    preview: string
    education: string
    certificates: string
    connecting: string
    connected: string
    reachMe: string
    skipBoot: string
    toggleTheme: string
    openNav: string
    navPlaceholder: string
    navEmpty: string
    navSections: string
    navLinks: string
    navHintSelect: string
    navHintClose: string
    skipToContent: string
    copy: string
    copied: string
    backToTop: string
    contributions: string
    openResume: string
    downloadResume: string
    printResume: string
    closeResume: string
    resumeDescription: string
    resumeExperience: string
    resumeSkills: string
    resumeContact: string
  }
  footer: {
    rights: string
  }
}

export interface Portfolio {
  personal: Personal
  social: SocialLink[]
  about: About
  skills: SkillGroup[]
  projects: Project[]
  experience: Experience[]
  education: Education[]
  certificates: Certificate[]
  activity: Activity
  seo: Seo
  settings: Settings
  ui: Ui
}
