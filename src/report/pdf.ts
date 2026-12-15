/** Client-side PDF report (jsPDF). Nothing is uploaded. */
import { jsPDF } from 'jspdf'
import { ageText, drawProfile, type Translate } from './canvas'
import { bandText, completedAreas, percentCorrect, type ReportModel } from './model'

const M = 18 // margin mm
const PAGE_W = 210
const PAGE_H = 297
const TEXT_W = PAGE_W - 2 * M

export function buildPdf(model: ReportModel, t: Translate, date: string): jsPDF {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' })
  let y = M

  const ensure = (h: number) => {
    if (y + h > PAGE_H - M) {
      doc.addPage()
      y = M
    }
  }
  const heading = (text: string, size = 14) => {
    y += 4
    ensure(14)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(size)
    doc.setTextColor(15, 23, 42)
    doc.text(text, M, y)
    y += size * 0.5 + 2
  }
  const para = (text: string, size = 10, color: [number, number, number] = [51, 65, 85], bold = false) => {
    doc.setFont('helvetica', bold ? 'bold' : 'normal')
    doc.setFontSize(size)
    doc.setTextColor(...color)
    const lines = doc.splitTextToSize(text, TEXT_W) as string[]
    for (const line of lines) {
      ensure(size * 0.45)
      doc.text(line, M, y)
      y += size * 0.45
    }
    y += 2
  }

  /** Built-in PDF fonts only cover Latin-1; other scripts are drawn as an image. */
  const isLatin1 = (text: string) => [...text].every((c) => c.charCodeAt(0) <= 0xff)
  const textImage = (text: string, size: number, x: number, yy: number) => {
    const scale = 4
    const pxPerMm = 3.78 * scale
    const canvas = document.createElement('canvas')
    const ctx0 = canvas.getContext('2d')!
    const font = `${size * 0.3528 * pxPerMm}px system-ui, sans-serif`
    ctx0.font = font
    const w = Math.ceil(ctx0.measureText(text).width) + 4
    const h = Math.ceil(size * 0.3528 * pxPerMm * 1.4)
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, w, h)
    ctx.font = font
    ctx.fillStyle = '#334155'
    ctx.textBaseline = 'middle'
    ctx.fillText(text, 2, h / 2)
    doc.addImage(canvas.toDataURL('image/png'), 'PNG', x, yy - (h / pxPerMm) * 0.7, w / pxPerMm, h / pxPerMm)
  }

  // Title
  doc.setFillColor(67, 56, 202)
  doc.rect(0, 0, PAGE_W, 4, 'F')
  y += 4
  heading(t('report.pdf.title'), 20)
  para(`${t(`batteries.${model.batteryId}.name`)} – ${t(`batteries.${model.batteryId}.subtitle`)}`)
  const who = model.adult ? t('report.pdf.person') : t('report.pdf.child')
  const nick = model.child.nickname.trim()
  const meta = [
    nick && isLatin1(nick) ? `${who}: ${nick}` : '',
    model.hasAge ? `${t('report.pdf.age')}: ${ageText(model, t)}` : '',
    `${t('report.pdf.date')}: ${date}`,
  ].filter(Boolean)
  if (nick && !isLatin1(nick)) {
    para(`${who}:`)
    y -= 6.5
    textImage(nick, 10, M + doc.getTextWidth(`${who}: `) * 1.0, y)
    y += 6.5
  }
  para(meta.join('   ·   '))
  para(t('disclaimer.text'), 9, [146, 64, 14])

  // Summary
  heading(t('report.pdf.summary'))
  for (const [label, band, hint] of [
    [t('report.estimate.full'), model.full, ''],
    [t('report.estimate.nonverbal'), model.nonverbal, t('report.estimate.nonverbalHint')],
  ] as const) {
    if (band) {
      para(
        `${label}: ${bandText(band, t)} (${t(`report.estimate.classes.${band.classification}`)})`,
        12,
        [67, 56, 202],
        true,
      )
      if (hint) para(hint, 9)
    }
  }
  if (model.full || model.nonverbal) para(t('report.estimate.caveat'), 9, [146, 64, 14])
  else if (model.ageOutOfRange && model.normAges)
    para(t('report.child.outsideAges', { from: model.normAges[0], to: model.normAges[1] }), 10)
  else if (model.estimate === null && model.normAges === null) para(t('report.pdf.methodProfile'), 10)
  else para(model.hasAge ? t('report.estimate.needMoreFull') : t('report.child.needAge'), 10)

  // Profile chart as image
  if (model.chart) {
    heading(t('report.profile.heading'))
    para(t('report.profile.explain'), 9)
    const canvas = document.createElement('canvas')
    const rowH = 60
    canvas.width = 1000
    canvas.height = model.chart.rows.length * rowH + 60
    const ctx = canvas.getContext('2d')!
    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    drawProfile(ctx, model, t, { x: 10, y: 10, w: canvas.width - 20, rowH })
    const imgH = (TEXT_W * canvas.height) / canvas.width
    ensure(imgH + 4)
    doc.addImage(canvas.toDataURL('image/jpeg', 0.92), 'JPEG', M, y, TEXT_W, imgH)
    y += imgH + 4
  }

  // Areas
  heading(t('report.pdf.areasHeading'))
  const levels = new Map(model.chart?.rows.map((r) => [r.indexArea, r.level]) ?? [])
  const done = completedAreas(model)
  const areaIds = [...new Set(model.subtests.map((s) => s.def.indexArea))]
  for (const area of areaIds) {
    ensure(30)
    para(t(`indexAreas.${area}`), 12, [15, 23, 42], true)
    para(`${t('report.pdf.whatItMeasures')}: ${t(`report.areas.${area}.what`)}`, 10)
    const level = levels.get(area)
    if (level) {
      const detail = level === 'typical' ? '' : ` – ${t(`report.areas.${area}.${level}`)}`
      para(`${t('report.pdf.result')}: ${t(`report.profile.levels.${level}`)}${detail}`, 10)
    } else if (done.has(area)) {
      para(`${t('report.pdf.result')}: ${t('report.pdf.percentResult', { p: done.get(area) })}`, 10)
    } else {
      para(`${t('report.pdf.result')}: ${t('results.notTaken')}`, 10)
    }
    para(`${t('report.pdf.tip')}: ${t(`report.areas.${area}.tip`)}`, 10)
    y += 1
  }

  // Raw scores
  heading(t('report.pdf.rawScores'))
  for (const { def, result } of model.subtests) {
    const name = t(`subtests.${model.batteryId}.${def.id}.name`)
    const value = result
      ? `${result.rawScore} / ${result.maxScore} (${percentCorrect(result)} %)`
      : t('results.notTaken')
    ensure(6)
    doc.setFont('helvetica', 'normal')
    doc.setFontSize(10)
    doc.setTextColor(51, 65, 85)
    doc.text(`${name} (${t(`indexAreas.${def.indexArea}`)})`, M, y)
    doc.text(value, PAGE_W - M, y, { align: 'right' })
    y += 6
  }
  y += 2

  // Method
  heading(t('report.pdf.method'))
  para(model.estimate ? t('report.pdf.methodText', { norms: model.estimate.normsId }) : t('report.pdf.methodProfile'), 9)
  para(t('footer.notice'), 8)
  para(t('report.pdf.generatedBy'), 8)
  return doc
}
