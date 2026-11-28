import { useRef, useState, type KeyboardEvent, type PointerEvent } from 'react'
import { assets, duration } from './scenario'

type Asset = typeof assets[number]
type Offset = { x: number; y: number }
type Drag = { id: number; start: Offset; origin: Offset }

const directions: Record<string, Offset> = {
  ArrowLeft: { x: -24, y: 0 },
  ArrowRight: { x: 24, y: 0 },
  ArrowUp: { x: 0, y: -24 },
  ArrowDown: { x: 0, y: 24 },
}
const initialOffset = { x: 0, y: 0 }

function limit(value: number, bound: number) {
  return Math.max(-bound, Math.min(bound, value))
}

export function ExerciseMap({ second, selected, onSelect }: {
  second: number
  selected: Asset
  onSelect: (asset: Asset) => void
}) {
  const [showAssets, setShowAssets] = useState(true)
  const [showGrid, setShowGrid] = useState(true)
  const [tilted, setTilted] = useState(false)
  const [zoom, setZoom] = useState(1)
  const [offset, setOffset] = useState(initialOffset)
  const [dragging, setDragging] = useState(false)
  const drag = useRef<Drag | null>(null)

  function pan(map: HTMLDivElement, position: Offset) {
    setOffset({
      x: limit(position.x, map.clientWidth * .4),
      y: limit(position.y, map.clientHeight * .4),
    })
  }

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0 || (event.target as HTMLElement).closest('button')) return
    event.currentTarget.setPointerCapture(event.pointerId)
    drag.current = { id: event.pointerId, start: { x: event.clientX, y: event.clientY }, origin: offset }
    setDragging(true)
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    const current = drag.current
    if (current?.id !== event.pointerId) return
    pan(event.currentTarget, {
      x: current.origin.x + event.clientX - current.start.x,
      y: current.origin.y + event.clientY - current.start.y,
    })
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (drag.current?.id !== event.pointerId) return
    drag.current = null
    setDragging(false)
  }

  function panWithKeys(event: KeyboardEvent<HTMLDivElement>) {
    const step = directions[event.key]
    if (event.target !== event.currentTarget || !step) return
    event.preventDefault()
    pan(event.currentTarget, { x: offset.x + step.x, y: offset.y + step.y })
  }

  const progress = second / duration
  return (
    <section className="panel map-panel" aria-label="Fictional exercise map">
      <header><h2>Exercise map</h2><div className="map-controls">
        <div className="projection" role="group" aria-label="Map view">
          <button aria-pressed={!tilted} onClick={() => setTilted(false)}>2D</button>
          <button aria-pressed={tilted} onClick={() => setTilted(true)}>3D tilt</button>
        </div>
        <label><input type="checkbox" checked={showGrid} onChange={event => setShowGrid(event.target.checked)} /> Grid</label>
        <label><input type="checkbox" checked={showAssets} onChange={event => setShowAssets(event.target.checked)} /> Assets</label>
        <button aria-label="Zoom out" disabled={zoom <= .75} onClick={() => setZoom(value => value - .25)}>−</button>
        <button aria-label="Zoom in" disabled={zoom >= 2} onClick={() => setZoom(value => value + .25)}>+</button>
        <button onClick={() => { setOffset(initialOffset); setZoom(1) }}>Recenter</button>
      </div></header>
      <div className="map" data-dragging={dragging} role="region" tabIndex={0}
        aria-label="Map viewport" aria-describedby="map-help"
        onKeyDown={panWithKeys} onPointerDown={startDrag} onPointerMove={moveDrag} onLostPointerCapture={endDrag}>
        <div className="map-camera" style={{ transform: `translate(${offset.x}px, ${offset.y}px) scale(${zoom})` }}>
          <div className={['chart', showGrid && 'grid', tilted && 'tilted'].filter(Boolean).join(' ')}>
            <div className="coast" />
            <span className="region west">WEST RIDGE</span><span className="region bay">BREAKWATER BAY</span>
            {showAssets && assets.map(asset => {
              const x = asset.start[0] + (asset.end[0] - asset.start[0]) * progress
              const y = asset.start[1] + (asset.end[1] - asset.start[1]) * progress
              return <button key={asset.id} className="marker" style={{ left: x + '%', top: y + '%' }}
                aria-label={asset.name} aria-pressed={selected.id === asset.id}
                onClick={() => onSelect(asset)}>{asset.symbol}</button>
            })}
          </div>
        </div>
        <span className="map-note" id="map-help">Fictional geography · Drag or use arrow keys to pan</span>
      </div>
    </section>
  )
}
