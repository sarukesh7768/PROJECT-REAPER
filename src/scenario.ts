export const duration = 120

export const assets = [
  { id: 'EX-01', name: 'Survey aircraft', symbol: '▲', kind: 'Air', start: [26, 33], end: [64, 23], detail: 'Fictional flight playback' },
  { id: 'EX-02', name: 'Support vehicle', symbol: '■', kind: 'Ground', start: [39, 62], end: [65, 53], detail: 'Fictional equipment transfer' },
  { id: 'EX-03', name: 'Harbour vessel', symbol: '◆', kind: 'Water', start: [66, 73], end: [83, 53], detail: 'Fictional harbour exercise' },
  { id: 'EX-04', name: 'Training drone', symbol: '◇', kind: 'Air', start: [53, 42], end: [34, 22], detail: 'Fictional camera exercise' },
] as const

export const milestones = [
  { second: 0, label: 'Exercise baseline' },
  { second: 45, label: 'Equipment transfer logged' },
  { second: 90, label: 'Harbour check complete' },
]

export const records = [
  { asset: 'Support vehicle', record: 'Inspection checklist', status: 'Scheduled' },
  { asset: 'Training drone', record: 'Battery inventory', status: 'Recorded' },
  { asset: 'Harbour vessel', record: 'Service record', status: 'Reviewed' },
]

export function clock(second: number) {
  return [Math.floor(second / 60), second % 60].map(value => String(value).padStart(2, '0')).join(':')
}
