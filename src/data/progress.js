const STORAGE_KEY = 'chesscryptic_progress'

function getAll() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}
  } catch {
    return {}
  }
}

function todayKey() {
  return new Date().toISOString().slice(0, 10)
}

export function getTodayResult() {
  return getAll()[todayKey()] || null
}

export function saveTodayResult({ puzzleId, attempts }) {
  const all = getAll()
  all[todayKey()] = { puzzleId, attempts, solvedAt: Date.now() }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all))
}

export function saveResultForDate(dateKey, { puzzleId, attempts }) {
  const all = getAll()
  if (all[dateKey]) return
  all[dateKey] = { puzzleId, attempts, solvedAt: Date.now() }
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all))
}

export function getResultForDate(dateKey) {
  return getAll()[dateKey] || null
}

export function getStreak() {
  const all = getAll()
  let streak = 0
  const day = new Date()

  while (true) {
    const key = day.toISOString().slice(0, 10)
    if (all[key]) {
      streak++
      day.setDate(day.getDate() - 1)
    } else {
      break
    }
  }

  return streak
}
