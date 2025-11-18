// Mock API helpers for frontend-only demo
// This file does not call a server — everything is localStorage-based for testing.

const MOCK_USERS_KEY = 'cc_mock_users'

function seedUsers(){
  if(!localStorage.getItem(MOCK_USERS_KEY)){
    const users = [
      { id: '1', name: 'Alice Sharma', email: 'alice@example.com', password: 'password123', currentRole: 'SWE @Acme', batch: 2022, bio: 'Software engineer. Happy to mentor.' },
      { id: '2', name: 'Raj Patel', email: 'raj@example.com', password: 'password123', currentRole: 'Product Manager @Globex', batch: 2020, bio: 'PM interested in early careers.' }
    ]
    localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users))
  }
}

export async function mockLogin(email, password){
  seedUsers()
  const users = JSON.parse(localStorage.getItem(MOCK_USERS_KEY) || '[]')
  const user = users.find(u => u.email === email && u.password === password)
  if(!user) throw new Error('Invalid credentials')
  // return a sanitized user (no password)
  const { password: pw, ...safe } = user
  // simulate token
  const token = 'mock-token-' + user.id
  return { user: safe, token }
}

export async function mockRegister({ name, email, password, role }){
  seedUsers()
  const users = JSON.parse(localStorage.getItem(MOCK_USERS_KEY) || '[]')
  if(users.find(u => u.email === email)) throw new Error('Email already exists')
  const id = String(Date.now())
  const newUser = { id, name, email, password, currentRole: role === 'alumni' ? 'Alumni' : 'Student', batch: 2024, bio: '' }
  users.push(newUser)
  localStorage.setItem(MOCK_USERS_KEY, JSON.stringify(users))
  return { ok: true }
}

export async function mockFetchAlumni(){
  seedUsers()
  const users = JSON.parse(localStorage.getItem(MOCK_USERS_KEY) || '[]')
  // return all users as alumni list for demo
  return users.map(u => ({ id: u.id, name: u.name, currentRole: u.currentRole, batch: u.batch }))
}

export async function mockFetchProfile(id){
  seedUsers()
  const users = JSON.parse(localStorage.getItem(MOCK_USERS_KEY) || '[]')
  const u = users.find(x => x.id === id)
  if(!u) throw new Error('Profile not found')
  const { password, ...safe } = u
  return safe
}

export async function mockSendMessage(to, text){
  // store messages in localStorage for demo
  const key = 'cc_mock_messages'
  const messages = JSON.parse(localStorage.getItem(key) || '[]')
  messages.push({ id: String(Date.now()), to, text, createdAt: new Date().toISOString() })
  localStorage.setItem(key, JSON.stringify(messages))
  return { ok: true }
}
