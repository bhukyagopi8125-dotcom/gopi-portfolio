function Navbar({ setPage, onLogout, isLoggedIn }) {
  function goToSection(sectionId) {
    setPage('home')

    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: 'smooth'
      })
    }, 100)
  }

  return (
    <nav className="navbar">
      <h2>Gopi Portfolio</h2>

      <ul>
        <li>
          <a href="#home" onClick={(e) => {
            e.preventDefault()
            goToSection('home')
          }}>Home</a>
        </li>

        <li>
          <a href="#about" onClick={(e) => {
            e.preventDefault()
            goToSection('about')
          }}>About</a>
        </li>

        <li>
          <a href="#skills" onClick={(e) => {
            e.preventDefault()
            goToSection('skills')
          }}>Skills</a>
        </li>

        <li>
          <a href="#projects" onClick={(e) => {
            e.preventDefault()
            goToSection('projects')
          }}>Projects</a>
        </li>

        <li>
          <a href="#contact" onClick={(e) => {
            e.preventDefault()
            goToSection('contact')
          }}>Contact</a>
        </li>

        {!isLoggedIn && (
          <>
            <li>
              <a href="#register" onClick={(e) => {
                e.preventDefault()
                setPage('register')
              }}>Register</a>
            </li>

            <li>
              <a href="#login" onClick={(e) => {
                e.preventDefault()
                setPage('login')
              }}>Login</a>
            </li>
          </>
        )}

        {isLoggedIn && (
          <li>
            <button onClick={onLogout}>Logout</button>
          </li>
        )}
      </ul>
    </nav>
  )
}

export default Navbar