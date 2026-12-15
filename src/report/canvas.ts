/** Canvas drawing for the PNG share card and the chart image in the PDF. */
import type { ReportModel } from './model'

export type Translate = (key: string, params?: Record<string, unknown>) => string

const BRAND = '#4338ca'
const FONT = 'system-ui, -apple-system, "Segoe UI", Roboto, sans-serif'

function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number): string[] {
  const words = text.split(' ')
  const lines: string[] = []
  let line = ''
  for (const w of words) {
    const test = line ? `${line} ${w}` : w
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line)
      line = w
    } else line = test
  }
  if (line) lines.push(line)
  return lines
}

/** Draws the profile chart into the given box. */
export function drawProfile(
  ctx: CanvasRenderingContext2D,
  model: ReportModel,
  t: Translate,
  box: { x: number; y: number; w: number; rowH: number },
): number {
  const chart = model.chart
  if (!chart) return 0
  const labelW = box.w * 0.34
  const plotW = box.w - labelW - 40
  const xOf = (v: number) => box.x + labelW + ((v - chart.min) / (chart.max - chart.min)) * plotW
  const h = chart.rows.length * box.rowH
  if (chart.typical) {
    ctx.fillStyle = '#eef2ff'
    ctx.fillRect(xOf(chart.typical[0]), box.y, xOf(chart.typical[1]) - xOf(chart.typical[0]), h)
  }
  chart.rows.forEach((row, i) => {
    const cy = box.y + i * box.rowH + box.rowH / 2
    ctx.fillStyle = '#0f172a'
    ctx.font = `${Math.round(box.rowH * 0.36)}px ${FONT}`
    ctx.textBaseline = 'middle'
    ctx.fillText(t(`indexAreas.${row.indexArea}`), box.x, cy)
    ctx.strokeStyle = '#cbd5e1'
    ctx.beginPath()
    ctx.moveTo(box.x + labelW, cy)
    ctx.lineTo(box.x + labelW + plotW, cy)
    ctx.stroke()
    ctx.fillStyle = row.level === 'strength' ? BRAND : row.level === 'weakness' ? '#94a3b8' : '#818cf8'
    const barH = box.rowH * 0.36
    ctx.fillRect(box.x + labelW, cy - barH / 2, xOf(row.value) - box.x - labelW, barH)
    if (row.level !== 'typical') {
      ctx.fillStyle = '#334155'
      ctx.font = `bold ${Math.round(box.rowH * 0.3)}px ${FONT}`
      ctx.fillText(row.level === 'strength' ? '▲' : '▼', xOf(row.value) + 8, cy)
    }
  })
  if (model.scale === 'age') {
    ctx.strokeStyle = '#6366f1'
    ctx.setLineDash([6, 6])
    ctx.beginPath()
    ctx.moveTo(xOf(100), box.y)
    ctx.lineTo(xOf(100), box.y + h)
    ctx.stroke()
    ctx.setLineDash([])
  }
  ctx.fillStyle = '#475569'
  ctx.font = `${Math.round(box.rowH * 0.28)}px ${FONT}`
  const ly = box.y + h + box.rowH * 0.45
  const [low, mid, high] =
    model.scale === 'age'
      ? [t('report.profile.scaleLow'), t('report.profile.scaleMid'), t('report.profile.scaleHigh')]
      : ['0 %', '', '100 %']
  ctx.textAlign = 'left'
  ctx.fillText(low, box.x + labelW, ly)
  ctx.textAlign = 'center'
  ctx.fillText(mid, xOf(chart.min + (chart.max - chart.min) / 2), ly)
  ctx.textAlign = 'right'
  ctx.fillText(high, box.x + labelW + plotW, ly)
  ctx.textAlign = 'left'
  return h + box.rowH * 0.8
}

export function ageText(model: ReportModel, t: Translate): string {
  return model.hasAge ? t('report.pdf.ageValue', { years: model.child.years, months: model.child.months }) : ''
}

/** Renders the share card (1200 × 900) and returns the canvas. */
export function renderShareCard(model: ReportModel, t: Translate, date: string): HTMLCanvasElement {
  const W = 1200
  const H = 900
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')!
  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, W, H)
  ctx.fillStyle = BRAND
  ctx.fillRect(0, 0, W, 12)

  ctx.fillStyle = '#0f172a'
  ctx.font = `bold 44px ${FONT}`
  ctx.textBaseline = 'alphabetic'
  ctx.fillText(t('report.pdf.title'), 60, 90)
  ctx.font = `24px ${FONT}`
  ctx.fillStyle = '#475569'
  const who = [model.child.nickname, ageText(model, t), date].filter(Boolean).join(' · ')
  ctx.fillText(who, 60, 130)
  ctx.fillText(`${t(`batteries.${model.batteryId}.name`)} – ${t(`batteries.${model.batteryId}.subtitle`)}`, 60, 164)

  let y = 220
  const bands: [string, ReportModel['full']][] = [
    [t('report.estimate.full'), model.full],
    [t('report.estimate.nonverbal'), model.nonverbal],
  ]
  let bx = 60
  for (const [label, band] of bands) {
    if (!band) continue
    ctx.fillStyle = '#eef2ff'
    ctx.fillRect(bx, y - 40, 520, 120)
    ctx.fillStyle = '#334155'
    ctx.font = `22px ${FONT}`
    ctx.fillText(label, bx + 20, y)
    ctx.fillStyle = BRAND
    ctx.font = `bold 40px ${FONT}`
    ctx.fillText(t('report.estimate.range', { low: band.low, high: band.high }), bx + 20, y + 46)
    ctx.fillStyle = '#334155'
    ctx.font = `20px ${FONT}`
    ctx.fillText(t(`report.estimate.classes.${band.classification}`), bx + 20, y + 72)
    bx += 560
  }
  if (model.full || model.nonverbal) y += 130

  ctx.fillStyle = '#0f172a'
  ctx.font = `bold 28px ${FONT}`
  ctx.fillText(t('report.profile.heading'), 60, y + 10)
  y += 30
  drawProfile(ctx, model, t, { x: 60, y, w: W - 120, rowH: 64 })

  ctx.fillStyle = '#92400e'
  ctx.font = `18px ${FONT}`
  const caveat = model.full || model.nonverbal ? t('report.estimate.caveat') : t('disclaimer.text')
  wrap(ctx, caveat, W - 120).forEach((line, i) => ctx.fillText(line, 60, H - 80 + i * 24))
  return canvas
}

export function downloadCanvas(canvas: HTMLCanvasElement, fileName: string): Promise<void> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (blob) downloadBlob(blob, fileName)
      resolve()
    }, 'image/png')
  })
}

export function downloadBlob(blob: Blob, fileName: string): void {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = fileName
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
