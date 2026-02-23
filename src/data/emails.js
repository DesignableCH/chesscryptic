const KEY = 'chesscryptic_emails'

function getEmails() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || []
  } catch {
    return []
  }
}

export function saveEmail(email) {
  const normalized = email.trim().toLowerCase()
  const list = getEmails()
  if (!list.includes(normalized)) {
    list.push(normalized)
    localStorage.setItem(KEY, JSON.stringify(list))
  }
}

export function hasEmail(email) {
  return getEmails().includes(email.trim().toLowerCase())
}
