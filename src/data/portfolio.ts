import type { Portfolio } from '@/types/portfolio'
import data from './portfolio.json'

export const portfolio = data as unknown as Portfolio

export const {
  personal,
  social,
  about,
  skills,
  projects,
  experience,
  education,
  certificates,
  activity,
  seo,
  settings,
  ui,
} = portfolio

export const shell = settings.shell
