import { useState } from 'react'
import './App.css'

import Navbar from './components/Navbar'
import Home from './components/Home'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Register from './components/Register'
import Login from './components/Login'

function App() {
  const [page, setPage] = useState(() => {
    return localStorage.getItem('authToken') ? 'home' : 'login'
  })

  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return Boolean(localStorage.getItem('authToken'))
  })

  function handleLoginSuccess() {
    setIsLoggedIn(true)
    setPage('home')
  }

  function handleLogout() {
    localStorage.removeItem('authToken')
    setIsLoggedIn(false)
    setPage('login')
    alert('Logged out successfully!')
  }

  function goToSection(sectionId) {
    if (!isLoggedIn) {
      setPage('login')
      return
    }

    onLoginSuccess()

    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: 'smooth'
      })
    }, 100)
  }

  return (
    <div>
      <Navbar
        setPage={setPage}
        onLogout={handleLogout}
        isLoggedIn={isLoggedIn}
        goToSection={goToSection}
      />

      {page === 'home' && isLoggedIn && (
        <>
          <Home />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </>
      )}

      {page === 'register' && (
        <Register setPage={setPage} />
      )}

      {page === 'login' && (
        <Login setPage={setPage} onLoginSuccess={handleLoginSuccess} />
      )}

      <footer>
        <p>© 2026 Bhukya Gopi | All Rights Reserved</p>
      </footer>
    </div>
  )
}

export default App