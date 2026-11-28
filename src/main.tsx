import { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { assets, clock, duration, milestones, records } from './scenario'
import './style.css'

const views = ['Overview', 'Logistics', 'Audit'] as const
type View = typeof views[number]
type AuditEntry = { time: string; action: string }

function App() {
  const [view, setView] = useState<View>('Overview')
  const [second, setSecond] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [showAssets, setShowAssets] = useState(true)
  const [showGrid, setShowGrid] = useState(true)
  const [zoom, setZoom] = useState(1)
  const [selected, setSelected] = useState<typeof assets[number]>(assets[0])
  const [audit, setAudit] = useState<AuditEntry[]>([])
  const active = playing && second < duration

  useEffect(() => {
    if (!active) return
    const timer = window.setInterval(() => setSecond(value => Math.min(value + 1, duration)), 1000)
    return () => window.clearInterval(timer)
  }, [active])

  function log(action: string) {
    setAudit(entries => [{ time: new Date().toISOString(), action }, ...entries])
  }

  function seek(value: number) {
    setSecond(value)
    setPlaying(false)
  }

  function togglePlayback() {
    if (second === duration) setSecond(0)
    setPlaying(!active)
    log(active ? 'Paused playback' : 'Started playback')
  }

  function exportReport() {
    const notes = milestones.filter(event => event.second <= second)
    const report = {
      provenance: 'SIMULATED', scenario: 'Breakwater exercise',
      exerciseSecond: second, notes, administrativeRecords: records,
    }
    const url = URL.createObjectURL(new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' }))
    const link = document.createElement('a')
    link.href = url
    link.download = 'breakwater-simulated-report.json'
    link.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    log('Exported simulated exercise snapshot')
  }

  return (
    <div className="shell">
      <header className="topbar">
        <div className="brand"><span aria-hidden="true">◈</span> FIELDLINE</div>
        <div className="workspace">Exercise workspace</div>
        <button className="export" onClick={exportReport}>Export snapshot ↓</button>
      </header>
      <nav aria-label="Workspace">
        {views.map(item => <button key={item} aria-current={item === view ? 'page' : undefined} onClick={() => setView(item)}>{item}</button>)}
      </nav>
      <main>
        <div className="heading">
          <div><p className="eyebrow">EXERCISE / BRK-01</p><h1>{view === 'Overview' ? 'Breakwater exercise' : view}</h1></div>
          <span className="badge">SIMULATED</span>
        </div>
        {view === 'Overview' && <>
          <div className="dashboard">
            <section className="panel map-panel" aria-label="Fictional exercise map">
              <header><h2>Exercise map</h2><div className="map-controls">
                <label><input type="checkbox" checked={showGrid} onChange={event => setShowGrid(event.target.checked)} /> Grid</label>
                <label><input type="checkbox" checked={showAssets} onChange={event => setShowAssets(event.target.checked)} /> Assets</label>
                <button aria-label="Zoom out" disabled={zoom <= 1} onClick={() => setZoom(value => Math.max(1, value - 0.25))}>−</button>
                <button aria-label="Zoom in" disabled={zoom >= 1.5} onClick={() => setZoom(value => Math.min(1.5, value + 0.25))}>+</button>
              </div></header>
              <div className="map">
                <div className={showGrid ? 'chart grid' : 'chart'} style={{ transform: `scale(${zoom})` }}>
                  <div className="coast" />
                  <span className="region west">WEST RIDGE</span><span className="region bay">BREAKWATER BAY</span>
                  {showAssets && assets.map(asset => {
                    const x = asset.start[0] + (asset.end[0] - asset.start[0]) * second / duration
                    const y = asset.start[1] + (asset.end[1] - asset.start[1]) * second / duration
                    return <button key={asset.id} className="marker" style={{ left: x + '%', top: y + '%' }}
                      aria-label={asset.name} aria-pressed={selected.id === asset.id}
                      onClick={() => setSelected(asset)}>{asset.symbol}</button>
                  })}
                </div>
                <span className="map-note">Fictional geography · Local schematic</span>
              </div>
            </section>
            <aside className="panel">
              <header><h2>Exercise assets</h2><span className="subtle">{assets.length} records</span></header>
              <div className="asset-list">
                {assets.map(asset => <button key={asset.id} aria-pressed={selected.id === asset.id} onClick={() => setSelected(asset)}>
                  <span className="symbol">{asset.symbol}</span><span>{asset.name}<small>{asset.id} · {asset.kind}</small></span>
                </button>)}
              </div>
              <div className="detail"><p className="eyebrow">SELECTED ASSET</p><strong>{selected.name}</strong><p>{selected.detail}</p></div>
            </aside>
          </div>
          <section className="panel timeline">
            <header><h2>Exercise playback</h2><span className="time">{clock(second)} / {clock(duration)}</span></header>
            <div className="transport">
              <button onClick={togglePlayback}>{active ? 'Pause' : second === duration ? 'Replay' : 'Play'}</button>
              <button onClick={() => { seek(0); log('Reset playback') }}>Reset</button>
              <input aria-label="Exercise playback position" type="range" min="0" max={duration} value={second}
                aria-valuetext={clock(second)} onChange={event => seek(Number(event.target.value))} />
            </div>
            <div className="events">{milestones.map(event => <button key={event.second} onClick={() => { seek(event.second); log('Opened milestone: ' + event.label) }}>
              <span>{clock(event.second)}</span> {event.label}</button>)}</div>
          </section>
        </>}
        {view === 'Logistics' && <section className="panel">
          <header><h2>Administrative equipment records</h2></header>
          <table><thead><tr><th>Asset</th><th>Record</th><th>Status</th></tr></thead>
            <tbody>{records.map(record => <tr key={record.asset}><td>{record.asset}</td><td>{record.record}</td><td>{record.status}</td></tr>)}</tbody>
          </table>
        </section>}
        {view === 'Audit' && <section className="panel">
          <header><h2>Session activity</h2></header>
          {audit.length ? <table><thead><tr><th>UTC time</th><th>Action</th></tr></thead>
            <tbody>{audit.map((entry, index) => <tr key={index}><td>{entry.time}</td><td>{entry.action}</td></tr>)}</tbody>
          </table> : <p className="empty">Playback and export activity will appear here for this session.</p>}
        </section>}
      </main>
      <footer>LOCAL WORKSPACE <span>·</span> SYNTHETIC EXERCISE FIXTURE</footer>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<App />)
