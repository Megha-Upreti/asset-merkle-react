import { useState } from 'react'
import './App.css'

function App() {
  const [message, setMessage] = useState('')

  return (
    <div className="app">

      {/* Navigation */}
      <nav className="navbar">
        <h2>Team AM !
        </h2>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero-section">
        <p className="intro">Hello, I'm</p>

        <h1>Megha Upreti</h1>

        <h2>CSE-AI Student & Aspiring Developer</h2>

        <p className="hero-text">
          I'm a first-year Computer Science student exploring
          programming, web development and artificial intelligence.
        </p>

        <a href="#projects" className="button">
          View My Work
        </a>
      </section>

      {/* About */}
      <section id="about" className="section">
        <h2>About Me</h2>

        <p>
          I'm currently pursuing Computer Science and Artificial
          Intelligence. I enjoy learning new technologies, building
          projects and improving my problem-solving skills. I didn't have much knowledge of HTML, CSS, or React before starting this task. I took it as an opportunity to learn and explored the basics over the past 2-3 days while building the website. It was a completely new experience for me, but I really enjoyed figuring things out along the way. It also made me realise that I'm comfortable learning new technologies and adapting when I'm given something unfamiliar.

        </p>
      </section>

      {/* Skills */}
      <section id="skills" className="section">
        <h2>Skills</h2>

        <div className="skills-container">
          <span>Python</span>
          <span>learning C++</span>
          <span>learning HTML</span>
          <span>learning CSS</span>
          <span>learning JavaScript</span>
          <span>learning React</span>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="project-card">
          <h3>Personal Website</h3>

          <p>
            A responsive website created while learning the
            fundamentals of HTML and CSS.
          </p>

          <a
            href="https://megha-upreti.github.io/asset-merkle-website/"
            target="_blank"
            rel="noreferrer"
          >
            View Project →
          </a>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section contact">
        <h2>Let's Connect</h2>

        <p>Interested in technology and always open to learning.</p>

        <button
          onClick={() => setMessage('Thanks for visiting my website!')}
        >
          Say Hello
        </button>

        {message && <p className="message">{message}</p>}
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 Megha Upreti</p>
      </footer>

    </div>
  )
}

export default App