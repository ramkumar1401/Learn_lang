import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Signup() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate()

  const getUsers = () => {
    const stored = localStorage.getItem('users')
    return stored ? JSON.parse(stored) : []
  }
  const setUsers = (users) => localStorage.setItem('users', JSON.stringify(users))

  const handleSubmit = (e) => {
    e.preventDefault()
    const users = getUsers()
    if (users.find((u) => u.username === username)) {
      setError('Username already exists')
      return
    }
    users.push({ username, password })
    setUsers(users)
    setError('')
    alert('Signup successful! Please login.')
    navigate('/login')
  }

  return (
    <div className="login-container">
      <h2>Sign Up</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <label>
          Username:
          <input value={username} onChange={(e) => setUsername(e.target.value)} required />
        </label>
        <label>
          Password:
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>
        {error && <p className="error">{error}</p>}
        <button type="submit">Sign Up</button>
      </form>
    </div>
  )
}
