export interface GlossaryTerm {
  term: string
  definition: string
}

export interface DiagramStep {
  title: string
  label: string
  description: string
}

export interface ReportDiagram {
  title: string
  description: string
  steps: DiagramStep[]
}

export interface ReportTable {
  caption: string
  columns: string[]
  rows: string[][]
}

export interface ReportNote {
  title: string
  text: string
}

export interface ReportSection {
  id: string
  title: string
  source?: string
  perspective?: 'academic' | 'field-notes'
  paragraphs?: string[]
  notes?: ReportNote[]
  diagram?: ReportDiagram
  table?: ReportTable
  code?: { label: string; text: string }
}

interface Scenario {
  label: string
  title: string
  description: string
  facts: { label: string; value: string }[]
}

export interface ScenarioActivity {
  kind: 'scenarios'
  title: string
  description: string
  scenarios: Scenario[]
}

export interface ThresholdActivity {
  kind: 'threshold'
  title: string
  description: string
  initialThreshold: number
  keywords: { word: string; label: string }[]
  examples: {
    label: string
    message: string
    options: { label: string; probability: number }[]
  }[]
}

export interface ResultsActivity {
  kind: 'results'
  title: string
  description: string
  series: {
    label: string
    note: string
    points: { label: string; passed: number; total: number; mean: string; interval?: string }[]
  }[]
}

export type ReportActivity = ScenarioActivity | ThresholdActivity | ResultsActivity

export interface TechnicalReport {
  overview: string
  sections: ReportSection[]
  terms: GlossaryTerm[]
  activity?: ReportActivity
}
