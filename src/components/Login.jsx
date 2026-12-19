import { useState } from 'react'

function Login({ setPage, onLoginSuccess }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleLogin(e) {
    e.preventDefault()

    if (!username || !password) {
      alert('Please enter username and password')
      return
    }

    setLoading(true)

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/api/login/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username: username,
            password: password,
          }),
        }
      )

      const data = await response.json()

      if (response.ok) {
        localStorage.setItem('authToken', data.token)

        alert('Login successful! Welcome ' + data.username)

        onLoginSuccess()
      } else {
        alert(
          data.error ||
          data.message ||
          data.detail ||
          'Invalid login details'
        )
      }

    } catch (error) {
      console.error('Login Error:', error)
      alert('Backend connection failed!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="auth-container">
      <h2>Welcome Back!</h2>

      <form onSubmit={handleLogin}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>

      <p>
        Don't have an account?{' '}
        <a
          href="#register"
          onClick={(e) => {
            e.preventDefault()
            setPage('register')
          }}
        >
          Register
        </a>
      </p>
    </section>
  )
}

export default Login