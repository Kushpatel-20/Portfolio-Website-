import './App.css';

function App() {
  return (
    <div className="portfolio">
      {/* Hero Section */}
      <header className="hero">
        <div className="hero-content">
          <h1>Hello, I'm <span className="highlight">Kush Shaileshbhai Patel</span></h1>
          <h2>B.Tech Information Technology | 3rd Year (Sem 5)</h2>
          <p>An aspiring developer passionate about building digital experiences.</p>
        </div>
      </header>

      {/* About Section */}
      <section className="about section">
        <h3>About Me</h3>
        <div className="card">
          <p>
            I am currently pursuing my B.Tech in Information Technology. As a 5th-semester student,
            I am actively expanding my knowledge in software development, web technologies, and problem-solving.
            I enjoy transforming ideas into functional code and am always eager to learn new frameworks and tools.
          </p>
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills section">
        <h3>Current Skills & Interests</h3>
        <div className="skills-grid">
          <div className="skill-item">Web Development (HTML/CSS/JS)</div>
          <div className="skill-item">React.js</div>
          <div className="skill-item">Data Structures & Algorithms</div>
          <div className="skill-item">Object-Oriented Programming</div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact section">
        <h3>Get In Touch</h3>
        <div className="card">
          <p>Feel free to reach out to me for collaborations or opportunities!</p>
          <ul>
            <li><strong>Email:</strong> kush.patel@your-email.com</li>
            <li><strong>LinkedIn:</strong> <a href="#">linkedin.com/in/yourprofile</a></li>
            <li><strong>GitHub:</strong> <a href="#">github.com/yourusername</a></li>
          </ul>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <p>&copy; {new Date().getFullYear()} Kush Shaileshbhai Patel. Built with React & Vite.</p>
      </footer>
    </div>
  );
}

export default App;