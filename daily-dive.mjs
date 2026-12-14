// SPDX-License-Identifier: MIT
// Copyright 2026 Tang Vu. Only this standalone module is released under MIT.
export function puzzleDay(now = new Date()) {
  const date = now.toISOString().slice(0, 10)
  const seed = Math.imul(Number(date.replaceAll('-', '')), 2654435761) >>> 0
  return { date, seed }
}

// One mark per turn, no positions, identifiers or solutions.
export function diveCard({ date, score = 0, marks = '', lang = 'en' }) {
  const vi = lang === 'vi'
  const heading = 'Purrl Reef · ' + (vi ? 'Lặn mỗi ngày' : 'Daily Dive') + ' · ' + date
  const result = score ? score + (vi ? ' điểm' : ' points') : ''
  const grid = []
  if (score && /^[CRL]{12}$/.test(marks)) {
    const symbol = { C: '🟦', R: '🌊', L: '🟡' }
    for (const row of marks.match(/.{6}/g)) grid.push(Array.from(row, (m) => symbol[m]).join(''))
  }
  const invite = score
    ? vi
      ? 'Bạn có thể vượt điểm này không?'
      : 'Can you beat my score?'
    : vi
      ? 'Bạn ghi được bao nhiêu điểm trong 12 lượt?'
      : 'How many points can you score in 12 moves?'
  return [heading, result, ...grid, invite].filter(Boolean).join('\n')
}
