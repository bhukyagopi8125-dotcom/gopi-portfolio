import { useState } from 'react'

function Register({ setPage }) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleRegister(e) {
    e.preventDefault()

    if (password !== confirmPassword) {
      alert('Passwords do not match!')
      return
    }

    if (password.length < 8) {
      alert('Password must contain at least 8 characters')
      return
    }

    setLoading(true)

    try {
      const response = await fetch(
        'http://127.0.0.1:8000/api/register/',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username: name.trim(),
            email: email.trim(),
            password: password,
          }),
        }
      )

      const data = await response.json()

      if (response.ok) {
        alert('Registration successful! Please login.')

        setPage('login')
      } else {
        const errorMessage = Object.values(data)
          .flat()
          .join('\n')

        alert(errorMessage || 'Registration failed!')
      }

    } catch (error) {
      console.error('Registration Error:', error)
      alert('Backend connection failed!')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="auth-container">
      <h2>Create Account</h2>

      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Create Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>

      <p>
        Already have an account?{' '}
        <a
          href="#login"
          onClick={(e) => {
            e.preventDefault()
            setPage('login')
          }}
        >
          Login
        </a>
      </p>
    </section>
  )
}

export default Register