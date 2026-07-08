import React, { useState } from 'react';
import './App.css';

function App() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    document.body.classList.toggle('dark');
  };

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <header>
          <nav className="navbar">
            
              <h2 className="logo">Edepelli Persis Parimala</h2>
              <ul className="nav-links">
                  <li><a href="#home">Home</a></li>
                  <li><a href="#about">About</a></li>
                  <li><a href="#skills">Skills</a></li>
                  <li><a href="#projects">Projects</a></li>
                  <li><a href="#contact">Contact</a></li>
              </ul>
              <button id="theme-toggle" onClick={toggleTheme}>
                {darkMode ? '☀️' : '🌙'}
              </button>
          </nav>
      </header>

      {/* ================= HERO CONTAINER ================= */}
      <section id="home" className="section home">
        <div className="home-container">
          <div className="home-image">
            <img src="profile.jpeg" alt="Profile Image" className="profile-img" />
          </div>

          <div className="home-content">
            <h1>Edepelli Persis Parimala</h1>
            <h3>Full Stack Developer</h3>
            <p>I build modern, responsive, and scalable web applications.</p>
          </div>
        </div>
      </section>

      {/* ================= HOME DETAILS ================= */}
      <section className="section home">
          <h1>Edepelli Persis Parimala</h1>
          <h3>Full Stack Developer</h3>
          <p>I build modern, responsive, and scalable web applications.</p>
          <div className="social-icons">
            <a href="https://github.com/Edepellipersisparimala" target="_blank" rel="noreferrer">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://www.linkedin.com/in/edepellipersisparimala/" target="_blank" rel="noreferrer">
              <i className="fab fa-linkedin"></i>
            </a>
          </div>
          <div>
            <a href="#projects" className="btn">View My Work</a>
            <a href="Resume.pdf" className="btn" download>Download Resume</a>
          </div>
          <br /><br />
          
          <div id="projects-preview">
            <h2>My Projects</h2>
            <div className="project-container">
              <div className="project-card">
                <h3>E-Commerce Website</h3>
                <p>Responsive website built using HTML, CSS, and JavaScript.</p>
              </div>
              <div className="project-card">
                <h3>Bible Books Viewer</h3>
                <p>Java AWT GUI application to display Bible books.</p>
              </div>
              <div className="project-card">
                <h3>Portfolio Website</h3>
                <p>Personal portfolio to showcase my projects and skills.</p>
              </div>
            </div>
          </div>
      </section>

      <div className="hero-buttons"></div>

      {/* ================= ABOUT ================= */}
      <section id="about" className="section">
          <h2>About Me</h2>
          <p>
              I am an aspiring full stack developer passionate about building user-friendly
              web applications. I enjoy solving problems, learning new technologies,
              and improving my coding skills every day.
          </p>
      </section>

      {/* ================= SKILLS ================= */}
      <section id="skills" className="section">
          <h2>Skills</h2>
          <div className="skills-container">
              <div className="skill-card">
                  <h3>Frontend</h3>
                  <p>HTML, CSS, JavaScript, React</p>
              </div>
              <div className="skill-card">
                  <h3>Backend</h3>
                  <p>Node.js, Express</p>
              </div>
              <div className="skill-card">
                  <h3>Database</h3>
                  <p>MongoDB, MySQL</p>
              </div>
          </div>
      </section>

      {/* ================= PROJECTS ================= */}
      <section id="projects" className="section">
          <h2>Projects</h2>
          <div className="projects-container">
              <div className="project-card">
                  <h3>E-Commerce Website</h3>
                  <p>Developed a responsive e-commerce website using HTML, 
                      CSS, and JavaScript with a focus on user-friendly 
                      design and smooth navigation.</p>
                  <p><strong>Tech:</strong> PHP , MySQL , HTML , CSS</p>
              </div>

              <div className="project-card">
                  <h3>Bible Books Viewer (Java AWT Project)</h3>
                  <p>Built a Java AWT-based GUI application to display Bible books 
                      with menu-driven navigation for Old and New Testaments.</p>
                  <p><strong>Tech:</strong> Java, AWT</p>
              </div>

              <div className="project-card">
                  <h3>Portfolio Website</h3>
                  <p>Designed and developed a personal portfolio website 
                    using HTML, CSS, and JavaScript to showcase projects 
                    with a responsive and modern UI.</p>
                  <p><strong>Tech:</strong> HTML, CSS, JavaScript</p>
              </div>
          </div>
      </section>

      
      {/* ================= CONTACT ================= */}
      <section id="contact" className="section">
          <h2>Contact Me</h2>
          
          {/* Formspree handles processing inputs and routes data straight to your email inbox */}
          <form 
            className="contact-form" 
            action="https://formspree.io/f/mnjkrawr" 
            method="POST"
          >
              <input type="text" name="name" placeholder="Your Name" required />
              <input type="email" name="email" placeholder="Your Email" required />
              <textarea name="message" placeholder="Your Message" required></textarea>
              <button type="submit">Send Message</button>
          </form>
          
          <p style={{ marginTop: '20px' }}>Email: persisparimala05@gmail.com</p>
          <p>
              <a href="https://www.linkedin.com/in/edepellipersisparimala/" target="_blank" rel="noreferrer">LinkedIn</a> | 
              <a href="https://github.com/Edepellipersisparimala" target="_blank" rel="noreferrer">GitHub</a>
          </p>
      </section>

      {/* ================= FOOTER ================= */}
      <footer>
          <p>© 2026 Edepelli Persis Parimala. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;