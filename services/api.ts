/*
  Aqui definimos o endereço do backend.
  No futuro você pode trocar para produção facilmente.
*/

export const API_URL = 'http://192.168.0.10:3000'

export async function registerUser(data: {
  name: string
  email: string
  password: string
}) {
  const response = await fetch(`${API_URL}/users/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  return response.json()
}

export async function loginUser(data: {
  email: string
  password: string
}) {
  const response = await fetch(`${API_URL}/users/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  return response.json()
}