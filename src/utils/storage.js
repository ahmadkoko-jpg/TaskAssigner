import { SEED_USERS } from '../data/seedUsers'

const USERS_KEY = 'ems_users'
const TASKS_KEY = 'ems_tasks'
const SESSION_KEY = 'ems_session'

export function ensureSeeded() {
  if (!localStorage.getItem(USERS_KEY)) {
    localStorage.setItem(USERS_KEY, JSON.stringify(SEED_USERS))
  }
  if (!localStorage.getItem(TASKS_KEY)) {
    localStorage.setItem(TASKS_KEY, JSON.stringify([]))
  }
}

export function getUsers() {
  return JSON.parse(localStorage.getItem(USERS_KEY) || '[]')
}

export function getTasks() {
  return JSON.parse(localStorage.getItem(TASKS_KEY) || '[]')
}

export function saveTasks(tasks) {
  localStorage.setItem(TASKS_KEY, JSON.stringify(tasks))
}

export function getSession() {
  const raw = localStorage.getItem(SESSION_KEY)
  return raw ? JSON.parse(raw) : null
}
export function setSession(user) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(user))
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY)
}

let ticketSeq = 0
export function nextTicketId() {
  const tasks = getTasks()
  ticketSeq = tasks.length
    ? Math.max(...tasks.map((t) => Number(t.ticketNo) || 0))
    : 0
  ticketSeq += 1
  return String(ticketSeq).padStart(4, '0')
}

export function formatDate(iso) {
  const d = new Date(iso)
  return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}
