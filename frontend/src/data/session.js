export function ouvrirSession(role) {
  sessionStorage.setItem('role', role)
}

export function roleActuel() {
  return sessionStorage.getItem('role')
}

export function fermerSession() {
  sessionStorage.removeItem('role')
}