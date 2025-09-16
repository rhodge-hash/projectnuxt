import { expect, test } from 'vitest'

test('POST /api/auth/signin', async () => {
  const response = await fetch('http://localhost:3000/api/auth/signin', {
    method: 'POST',
    body: JSON.stringify({ provider: 'google' })
  })
  expect(response.status).toBe(200)
})

test('GET /api/auth/callback', async () => {
  const response = await fetch('http://localhost:3000/api/auth/callback')
  expect(response.status).toBe(200)
})

test('GET /api/auth/session', async () => {
  const response = await fetch('http://localhost:3000/api/auth/session')
  expect(response.status).toBe(200)
})

test('POST /api/auth/signout', async () => {
  const response = await fetch('http://localhost:3000/api/auth/signout', {
    method: 'POST'
  })
  expect(response.status).toBe(200)
})
