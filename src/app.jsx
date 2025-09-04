import React, { useState, useEffect } from "react";
import "./home.css";

export default function App() {
  // Dark mode toggle
  const [darkMode, setDarkMode] = useState(false);
  const toggleTheme = () => setDarkMode(!darkMode);
  
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add("dark-mode");
    } else {
      document.body.classList.remove("dark-mode");
    }
  }, [darkMode]);

  // Carousel state
  const [currentSlide, setCurrentSlide] = useState(0);
  const projects = [
    {
      img: "/images/Untitled (2).png",
      title: "Adobe Express Email Newsletter Mockup",
      desc: "A visually appealing email newsletter design created using Adobe Express.",
    },
    {
      img: "/images/weatherapp.png",
      title: "Weather App",
      desc: "A simple weather application that provides current weather information.",
    },
    {
      img: "/images/website.png",
      title: "E-commerce website",
      desc: "A responsive e-commerce website showcasing products and features.",
    },
  ];

  return (
    <div className={darkMode ? "dark-mode" : ""}>
      {/* Navbar */}
      <header className="navbar">
        <nav>
          <ul className="nav-links">
            <li><a href="#home" className="nav-btn">Home</a></li>
            <li><a href="#about" className="nav-btn">About</a></li>
            <li><a href="#projects" className="nav-btn">Projects</a></li>
            <li><a href="#contact" className="nav-btn">Contact Me</a></li>
          </ul>
          <button
            className="toggle-theme"
            onClick={toggleTheme}
          >
            {darkMode ? "☀️" : "🌙"}
          </button>
        </nav>
      </header>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="hero-image">
          <img src="/images/Untitled (3).png" alt="picture of me" />
        </div>
        <div className="hero-content">
          <h1>Hello, I'm Lateefah-Alice Scovil</h1>
          <p>
            Junior Developer / UI-UX Designer | Bubbly Personality | Lifelong Learner
          </p>
          <a href="#projects" className="cta-button">See My Work</a>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I'm passionate about web development, design, and bringing ideas to life. 
          As someone who's newer to tech and app development, I approach every project with 
          curiosity, creativity, and a deep desire to understand how things really work from the inside out. 
          I love learning, especially when I can dig into a topic and absorb it fully. I’m bubbly, friendly, 
          and a little bit of a nerd in the best way. I love anime, manga, superheroes, puzzles, 
          and anything whimsical or imaginative. 
          The love I have for storytelling and creativity blends perfectly with how I see tech. 
          To me, coding feels like building magical worlds where design, function, and fun all meet. 
          My goal is to grow into someone who not only builds great products but belongs in the same rooms 
          as the experts, innovators, and leaders who inspire me. 
          I can't wait to bring joy, creativity, and heart into every space I step into.
        </p>

        <h3>Skills</h3>
        <ul>
          <li>HTML & CSS</li>
          <li>JavaScript</li>
          <li>Responsive Design</li>
          <li>Adobe Express & Figma</li>
          <li>React</li>
        </ul>

        <h3>Education</h3>
        <p>Currently in bootcamp: Adobe Academy + NPower Path2Tech App Development</p>
      </section>

      {/* Projects */}
      <section id="projects" className="section">
        <h2>Projects</h2>

        <div className="carousel-wrapper">
          <button
            className="carousel-btn prev"
            onClick={() => setCurrentSlide((currentSlide - 1 + projects.length) % projects.length)}
          >
            ←
          </button>

          <div className="carousel">
            <div
              className="carousel-track"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {projects.map((proj, i) => (
                <div className="card" key={i}>
                  <img src={proj.img} alt={proj.title} />
                  <div className="card-content">
                    <h3>{proj.title}</h3>
                    <p>{proj.desc}</p>
                    <p><span>👤</span> Click to view</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button
            className="carousel-btn next"
            onClick={() => setCurrentSlide((currentSlide + 1) % projects.length)}
          >
            →
          </button>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section">
        <h2>Contact Me</h2>
        <form>
          <input type="text" placeholder="Your Name" />
          <input type="email" placeholder="Your Email" />
          <textarea placeholder="Your Message"></textarea>
          <button type="submit">Send</button>
        </form>
      </section>

      {/* Footer */}
      <footer>
        <p>Connect with me:</p>
        <a href="#">LinkedIn</a> | <a href="#">GitHub</a> | <a href="#">Instagram</a>
        <p>© 2025 Lateefah-Alice Scovil</p>
      </footer>
    </div>
  );
}
