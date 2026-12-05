import { useState } from 'react'
import { Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { Activity, ArrowUpRight, ChartNoAxesCombined, CircleHelp, FolderKanban, GitCompareArrows, Menu, Plus, Radar, X } from 'lucide-react'
import { ProjectForm } from './components/ProjectForm'
import { Dashboard } from './pages/Dashboard'
import { Projects } from './pages/Projects'
import { ProjectView } from './pages/ProjectView'
import { Runs } from './pages/Runs'
import { RunView } from './pages/RunView'

export function App() {
  const location = useLocation()
  const navigate = useNavigate()
  const [creating, setCreating] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)
  const [revision, setRevision] = useState(0)
  const navigation = [
    { path: '/', label: 'Overview', icon: ChartNoAxesCombined, exact: true },
    { path: '/projects', label: 'Projects', icon: FolderKanban, exact: false },
    { path: '/runs', label: 'Scan history', icon: Activity, exact: false },
  ]
  const section = location.pathname.startsWith('/projects') ? 'Projects' : location.pathname.startsWith('/runs') ? 'Scan history' : 'Overview'
  return <div className="app-shell">
    <aside className={`sidebar ${mobileMenu ? 'sidebar-open' : ''}`}>
      <div className="brand-row"><Link to="/" className="brand" onClick={() => setMobileMenu(false)}><span className="brand-logo"><Radar size={25} strokeWidth={2.5} /></span><span>ship<span>scope</span><small>RELEASE INTELLIGENCE</small></span></Link><button className="mobile-close icon-button" aria-label="Close navigation" onClick={() => setMobileMenu(false)}><X size={19}/></button></div>
      <div className="side-section-label">WORKSPACE</div>
      <nav aria-label="Main navigation" className="side-nav">
        {navigation.map(item => <NavLink key={item.path} end={item.exact} to={item.path} className={({ isActive }) => `nav-link ${isActive ? 'nav-active' : ''}`} onClick={() => setMobileMenu(false)}><item.icon size={19} strokeWidth={2} />{item.label}</NavLink>)}
      </nav>
      <div className="side-section-label side-label-tools">GET STARTED</div>
      <button className="nav-link nav-button" onClick={() => { setMobileMenu(false); setCreating(true) }}><Plus size={19} />Add a website</button>
      <div className="sidebar-spacer"/>
      <div className="side-tip"><div className="side-tip-icon"><GitCompareArrows size={18}/></div><strong>Make every release count</strong><p>Catch visual regressions and broken links before your next deployment.</p><a href="https://github.com/kashyapraj-py" target="_blank" rel="noreferrer">GitHub profile <ArrowUpRight size={13}/></a></div>
      <div className="sidebar-bottom"><CircleHelp size={17}/><span>Local-first · Private by default</span><span className="online-dot"/></div>
    </aside>
    {mobileMenu && <button className="sidebar-scrim" aria-label="Close navigation" onClick={() => setMobileMenu(false)}/>}
    <main className="main-area">
      <header className="topbar"><div className="topbar-left"><button className="mobile-menu icon-button" aria-label="Open navigation" onClick={() => setMobileMenu(true)}><Menu size={21}/></button><span className="topbar-breadcrumb">Workspace</span><span className="breadcrumb-chevron">/</span><span className="topbar-current">{section}</span></div><div className="topbar-right"><span className="local-status"><span className="online-dot"/> Local workspace</span><button className="btn btn-primary topbar-new" onClick={() => setCreating(true)}><Plus size={17}/> New project</button></div></header>
      <div className="page-wrap" key={revision}><Routes>
        <Route path="/" element={<Dashboard onNew={() => setCreating(true)} />} />
        <Route path="/projects" element={<Projects onNew={() => setCreating(true)} />} />
        <Route path="/projects/:projectId" element={<ProjectView />} />
        <Route path="/runs" element={<Runs />} />
        <Route path="/runs/:runId" element={<RunView />} />
        <Route path="*" element={<Navigate to="/" replace/>} />
      </Routes></div>
    </main>
    {creating && <ProjectForm onClose={() => setCreating(false)} onSaved={() => { setCreating(false); setRevision(v => v + 1); navigate('/projects') }} />}
  </div>
}
