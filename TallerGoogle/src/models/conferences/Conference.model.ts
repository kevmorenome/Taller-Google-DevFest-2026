import type { Reference } from '../references/Reference.model'
import type { TechnicalReport } from './TechnicalReport.model'

export type ConferenceTopic = 'agents' | 'cloud' | 'interfaces' | 'evaluation'

export interface Speaker {
  name: string
  role: string
  attribution?: string
}

export interface Conference {
  slug: string
  type: 'Taller' | 'Conferencia'
  topic: ConferenceTopic
  title: string
  shortTitle: string
  speaker?: Speaker
  summary: string
  concepts: string[]
  technologies: string[]
  source: Reference
  readings: Reference[]
  report: TechnicalReport
}
