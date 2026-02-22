const KEY = 'chesscryptic_member'

export function isMember() {
  return localStorage.getItem(KEY) === 'true'
}

export function toggleMembership() {
  const current = isMember()
  localStorage.setItem(KEY, current ? 'false' : 'true')
  return !current
}
