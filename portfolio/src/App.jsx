import './App.css';

function App() {
  return (
    <div className="portfolio">

      {/* Navigation */}
      <nav className="navbar">
        <h2 className="logo">Portfolio<span>.</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="social-links">
  <a href="https://www.linkedin.com/in/YOUR-USERNAME/" target="_blank" rel="noreferrer">
    LinkedIn
  </a>

  <a href="https://github.com/YOUR-USERNAME" target="_blank" rel="noreferrer">
    GitHub
  </a>
</div>
      </nav>

      {/* Home Section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="welcome">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hi, I'm <span>Shaik Shahinsha</span>
          </h1>

          <h2>B.Tech Student | CSE - AIML</h2>

          <p className="description">
            I am passionate about technology, programming,
            artificial intelligence and web development.
            I love learning new skills and building projects.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              View My Work
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>
        </div>
      <div className="ai-visual">
  <div className="ai-orb"></div>
  <div className="ai-ring"></div>
</div>
        
      </section>

      {/* About Section */}
      <section className="section" id="about">
        <p className="section-label">GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>

        <p>
          I am a B.Tech student specializing in Computer
          Science and Artificial Intelligence & Machine
          Learning. I am interested in programming,
          problem solving and developing creative projects.
          My goal is to grow as a software developer.
        </p>
      </section>

      {/* Skills Section */}
      <section className="section" id="skills">
        <p className="section-label">WHAT I KNOW</p>
        <h2>My <span>Skills</span></h2>

        <div className="cards">
          <div className="skill-card">C Programming</div>
          <div className="skill-card">Python</div>
          <div className="skill-card">HTML & CSS</div>
          <div className="skill-card">JavaScript</div>
          <div className="skill-card">Problem Solving</div>
          <div className="skill-card">Communication</div>
        </div>
      </section>

      {/* Projects Section */}
      <section className="section" id="projects">
        <p className="section-label">MY RECENT WORK</p>
        <h2>My <span>Projects</span></h2>

        <div className="cards">
          <div className="project-card">
            <h3>Portfolio Website</h3>
            <p>A personal website to showcase my skills and work.</p>
          </div>

          <div className="project-card">
            <h3>Calculator</h3>
            <p>A simple calculator project using programming.</p>
          </div>

          <div className="project-card">
            <h3>Future Projects</h3>
            <p>More exciting projects coming soon.</p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section" id="contact">
        <p className="section-label">LET'S CONNECT</p>
        <h2>Contact <span>Me</span></h2>

        <p>Email: shaikshahinsha126@gmail.com</p>
        <p>Location: India</p>
        <a href="/resume.pdf" download className="resume-btn">
  Download My Resume
</a>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2026 Your Name. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default App;