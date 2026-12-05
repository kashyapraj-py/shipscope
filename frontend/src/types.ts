export type Severity = 'critical' | 'high' | 'medium' | 'low' | 'info'
export type RunStatus = 'queued' | 'running' | 'completed' | 'failed' | 'interrupted'
export type RunKind = 'scan' | 'baseline'

export interface ProjectSettings {
  max_pages: number
  max_depth: number
  max_link_checks: number
  timeout_seconds: number
  delay_seconds: number
  width: number
  height: number
  settle_ms: number
  visual_threshold: number
  pixel_tolerance: number
  skip_browser: boolean
  use_sitemap: boolean
  accessibility_checks: boolean
  seo_checks: boolean
  performance_checks: boolean
  max_fcp_ms: number | null
  max_dom_content_loaded_ms: number | null
  max_load_ms: number | null
  respect_robots: true
  allow_private: boolean
  allow_external_assets: boolean
}

export interface ScanSummary {
  pages_scanned: number
  screenshots: number
  links_found: number
  broken_links: number
  visual_changes: number
  total_issues: number
  severity: Record<Severity, number>
  truncated: boolean
  seo_findings?: number
  performance_findings?: number
  pages_with_performance?: number
}

export interface Run {
  id: string
  project_id: string
  kind: RunKind
  source: 'manual' | 'scheduled'
  status: RunStatus
  baseline_run_id: string | null
  created_at: string
  started_at: string | null
  finished_at: string | null
  error: string | null
  summary: ScanSummary | null
}

export interface Project {
  id: string
  name: string
  url: string
  settings: ProjectSettings
  created_at: string
  updated_at: string
  latest_run?: Run | null
}

export interface ProjectDetail extends Project {
  baselines: Run[]
}

export interface Overview {
  projects_count: number
  completed_runs_count: number
  issues_latest: number
  pages_latest: number
  recent_runs: Run[]
  projects: Project[]
}

export interface Issue {
  category: string
  severity: Severity
  title: string
  url: string
  detail: string
  source_url: string | null
}

export interface Page {
  url: string
  depth: number
  status_code: number | null
  title: string
  final_url: string
  fetch_error: string | null
  screenshot: string | null
  baseline_screenshot: string | null
  diff_image: string | null
  changed_percent: number | null
  console_errors: string[]
  page_errors: string[]
  failed_requests: string[]
  browser_error: string | null
  http_errors?: string[]
  performance?: {
    dom_content_loaded_ms: number | null
    load_ms: number | null
    first_contentful_paint_ms: number | null
    resource_count: number
  } | null
  horizontal_overflow_px?: number
  broken_images?: number
}

export interface Report {
  schema_version: number
  tool: string
  tool_version: string
  started_at: string
  completed_at: string
  target: string
  settings: ProjectSettings
  summary: ScanSummary
  pages: Page[]
  issues: Issue[]
  warnings: string[]
}

export type ProjectInput = Pick<Project, 'name' | 'url' | 'settings'>

export interface ScanSchedule {
  project_id: string
  enabled: boolean
  interval_minutes: 15 | 60 | 360 | 1440 | 10080
  use_latest_baseline: boolean
  next_run_at: string | null
  last_queued_at: string | null
  last_error: string | null
  updated_at: string | null
}

export type ScheduleInput = Pick<ScanSchedule, 'enabled' | 'interval_minutes' | 'use_latest_baseline'>

export interface TrendPoint {
  id: string
  created_at: string
  finished_at: string | null
  summary: ScanSummary
}

export interface SeverityChange {
  before: Severity
  after: Severity
  issue: Issue
}

export interface RunComparison {
  schema_version: number
  current_run_id: string
  previous_run_id: string
  target: string
  previous_at: string | null
  current_at: string | null
  new: Issue[]
  persistent: Issue[]
  resolved: Issue[]
  unverified: Issue[]
  escalated: SeverityChange[]
  deescalated: SeverityChange[]
  warnings: string[]
  summary: {
    new: number
    persistent: number
    resolved: number
    unverified: number
    escalated: number
    deescalated: number
    issues_delta: number
    pages_delta: number
    severity_delta: Record<Severity, number>
  }
}
