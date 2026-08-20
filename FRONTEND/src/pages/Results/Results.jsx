// pages/Results/Results.jsx
// -------------------------------------------------------------
// Results dashboard (route "/results"). Reads the analysis result
// from React Router navigation state and renders it as a modular
// dashboard. Every section is its own component and reads from
// props, so the layout adapts automatically when the backend adds
// new fields.
//
// Features:
//  - Sticky section nav tabs with scroll-spy active highlighting.
//  - Skeleton placeholders that fade into real content.
//  - Search that highlights matching skills/keywords/responsibilities.
//  - Keyboard shortcuts (Ctrl+F search, Ctrl+E export, Esc close).
//  - Back-to-top floating button.
//  - Toast notifications for copy / export / print actions.
//
// If no state was passed (user navigated here directly), an empty
// state is shown with a button back to Home.
// -------------------------------------------------------------

import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

import OverviewCard from '../../components/OverviewCard/OverviewCard'
import ExportButtons from '../../components/ExportButtons/ExportButtons'
import SearchBar from '../../components/SearchBar/SearchBar'
import DashboardNav from '../../components/DashboardNav/DashboardNav'
import BackToTop from '../../components/BackToTop/BackToTop'
import Skeleton from '../../components/Skeleton/Skeleton'
import SkillSection from '../../components/sections/SkillSection'
import KeywordSection from '../../components/sections/KeywordSection'
import ResponsibilitySection from '../../components/sections/ResponsibilitySection'
import PreferredSkillSection from '../../components/sections/PreferredSkillSection'
import TechStackSection from '../../components/sections/TechStackSection'
import SoftSkillSection from '../../components/sections/SoftSkillSection'
import InterviewSection from '../../components/sections/InterviewSection'
import ResumeTipsSection from '../../components/sections/ResumeTipsSection'
import StatsSection from '../../components/sections/StatsSection'

import { useCopy } from '../../hooks/useCopy'
import { useScrollSpy } from '../../hooks/useScrollSpy'
import { useKeyboardShortcuts } from '../../hooks/useKeyboardShortcuts'
import { useToast } from '../../hooks/useToast'
import { useLocalAnalysis } from '../../hooks/useLocalAnalysis'
import { normalizeAnalysis } from '../../models/analysisModel'

import './Results.css'

// Lazy-load the Raw JSON viewer — it's rarely opened and pulls in a
// large stringified payload, so deferring it keeps the initial
// dashboard render fast.
const RawJsonSection = lazy(() => import('../../components/sections/RawJsonSection'))

// Section ids used for nav tabs + scroll-spy. Order matches the
// dashboard layout. Adding a section later only means adding an id
// here and a tab below — no other wiring needed.
const SECTION_IDS = [
  'section-skills',
  'section-keywords',
  'section-interview',
  'section-resume-tips',
  'section-statistics',
  'section-raw-json',
]

const NAV_TABS = [
  { id: 'section-skills', label: 'Skills', icon: '🧠' },
  { id: 'section-keywords', label: 'ATS Keywords', icon: '🎯' },
  { id: 'section-interview', label: 'Interview', icon: '🎤' },
  { id: 'section-resume-tips', label: 'Resume Tips', icon: '✍️' },
  { id: 'section-statistics', label: 'Statistics', icon: '📊' },
  { id: 'section-raw-json', label: 'Raw JSON', icon: '🔧' },
]

// Format an ISO date string into a readable label.
function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    })
  } catch {
    return '—'
  }
}

function Results() {
  const location = useLocation()
  const navigate = useNavigate()

  // Prefer navigation state (fresh analysis); fall back to the last
  // saved analysis from localStorage so a page reload restores the
  // previous dashboard without a backend round-trip.
  const { saved } = useLocalAnalysis()
  const result = useMemo(() => {
    const raw = location.state?.result ?? saved?.analysis
    return raw ? normalizeAnalysis(raw) : null
  }, [location.state, saved])

  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(true)

  const copy = useCopy()
  const toast = useToast()
  const searchRef = useRef(null)

  // Scroll-spy tracks which section is in view to highlight its tab.
  const activeId = useScrollSpy(SECTION_IDS)

  // Show the skeleton briefly, then fade in real content. This mirrors
  // the future backend latency so the UX is already designed for it.
  useEffect(() => {
    if (!result) return
    const timer = setTimeout(() => setLoading(false), 600)
    return () => clearTimeout(timer)
  }, [result])

  // Derive the quick-statistics metrics from the analysis so the
  // stats card stays in sync with the rest of the data automatically.
  const stats = useMemo(() => {
    if (!result) return []
    return [
      { label: 'Total Skills', value: (result.skills || []).length },
      { label: 'Total Keywords', value: (result.keywords || []).length },
      { label: 'Experience Required', value: result.experience || '—' },
      { label: 'Responsibilities', value: (result.responsibilities || []).length },
      { label: 'Document Type', value: result.metadata?.documentType || '—' },
    ]
  }, [result])

  // Smooth-scroll to a section, accounting for the sticky nav height.
  const scrollToSection = useCallback((id) => {
    const el = document.getElementById(id)
    if (!el) return
    const offset = el.getBoundingClientRect().top + window.scrollY - 140
    window.scrollTo({ top: offset, behavior: 'smooth' })
  }, [])

  // Export the analysis as JSON (simulated: copies to clipboard).
  const handleExportJson = useCallback(async () => {
    if (!result) return
    const ok = await copy(JSON.stringify(result, null, 2), 'Exported JSON to clipboard')
    if (ok) toast.success('Export complete')
  }, [result, copy, toast])

  // Print the report (simulated: opens the browser print dialog).
  const handlePrint = useCallback(() => {
    try {
      window.print()
      toast.success('Print started')
    } catch {
      toast.error('Print failed')
    }
  }, [toast])

  // Keyboard shortcuts scoped to the dashboard.
  useKeyboardShortcuts({
    'ctrl+f': (e) => { e.preventDefault(); searchRef.current?.focus() },
    'ctrl+e': () => handleExportJson(),
  })

  // ----- Empty state: no analysis passed -----
  if (!result) {
    return (
      <div className="results results--empty">
        <div className="container">
          <div className="results__empty-state">
            <span className="results__empty-icon" aria-hidden="true">📭</span>
            <h1 className="results__empty-title">No analysis available yet</h1>
            <p className="results__empty-text">
              Upload or paste a Job Description on the home page to see your AI analysis here.
            </p>
            <button
              type="button"
              className="results__primary-btn"
              onClick={() => navigate('/')}
            >
              Analyze a Job Description
            </button>
          </div>
        </div>
      </div>
    )
  }

  // ----- Skeleton while "loading" -----
  if (loading) {
    return (
      <div className="results">
        <div className="container">
          <Skeleton />
        </div>
      </div>
    )
  }

  // ----- Dashboard -----
  return (
    <div className="results">
      <div className="container">
        {/* Header */}
        <header className="results__header">
          <div>
            <h1 className="results__title">Job Description Analysis</h1>
            <p className="results__subtitle">
              AI extracted the following information from your uploaded Job Description.
            </p>
            <div className="results__meta">
              <span className="results__meta-item">📅 {formatDate(result.metadata?.analysisDate)}</span>
              <span className="results__meta-item">
                {result.metadata?.documentType === 'text' ? '📝 Text Input' : '📄 File Input'}
              </span>
              {result.metadata?.filename && (
                <span className="results__meta-item">📎 {result.metadata.filename}</span>
              )}
            </div>
          </div>
          <ExportButtons onExportJson={handleExportJson} onPrint={handlePrint} />
        </header>

        {/* Search */}
        <div className="results__search">
          <SearchBar value={query} onChange={setQuery} inputRef={searchRef} />
        </div>

        {/* Sticky section navigation */}
        <DashboardNav tabs={NAV_TABS} activeId={activeId} onSelect={scrollToSection} />

        {/* Overview cards */}
        <section className="results__overview" aria-label="Overview">
          <OverviewCard icon="💼" label="Job Role" value={result.role} />
          <OverviewCard icon="🏢" label="Company" value={result.company} />
          <OverviewCard icon="⏳" label="Experience" value={result.experience} />
          <OverviewCard icon="📍" label="Location" value={result.location} />
        </section>

        {/* Main analysis grid */}
        <section className="results__grid" aria-label="Detailed analysis">
          <div id="section-skills"><SkillSection skills={result.skills} query={query} /></div>
          <div id="section-keywords"><KeywordSection keywords={result.keywords} query={query} /></div>
          <ResponsibilitySection responsibilities={result.responsibilities} query={query} />
          <PreferredSkillSection skills={result.preferredSkills} query={query} />
          <TechStackSection techStack={result.technicalStack} query={query} />
          <SoftSkillSection skills={result.softSkills} query={query} />
          <div id="section-interview"><InterviewSection topics={result.interviewTopics} query={query} /></div>
          <div id="section-resume-tips"><ResumeTipsSection tips={result.resumeTips} query={query} /></div>
          <div id="section-statistics"><StatsSection stats={stats} /></div>
          <div id="section-raw-json">
            <Suspense fallback={<div className="results__lazy-fallback">Loading…</div>}>
              <RawJsonSection data={result} />
            </Suspense>
          </div>
        </section>

        <div className="results__actions">
          <button
            type="button"
            className="results__primary-btn"
            onClick={() => navigate('/')}
          >
            Analyze Another
          </button>
        </div>
      </div>

      <BackToTop />
    </div>
  )
}

export default Results
