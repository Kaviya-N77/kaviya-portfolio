import Navbar from "../components/Navbar";

import {
  Github,
  Linkedin,
  Mail,
  GraduationCap,
  ArrowUpRight,
  Code2,
  Globe,
  Cloud,
  ShieldCheck,
  BrainCircuit,
  Database
} from "lucide-react";

export default function Home() {
  return (
    <main>

      <Navbar />

      {/* HERO SECTION */}

      <section className="hero" id="home">
        <div className="container hero-content">

          {/* LEFT SIDE */}

          <div className="hero-text">

            <p className="hero-tag">
              👋 Hello, I'm
            </p>

            <h1>
              Kaviya
              <span>Aspiring Software Developer</span>
            </h1>

            <p className="hero-description">
              Passionate about software development, web technologies,
              cloud computing and cybersecurity. I enjoy learning new
              technologies and building innovative projects.
            </p>

            <div className="hero-buttons">

              <a href="#projects" className="btn-primary">
                Explore Projects →
              </a>

              <a href="#contact" className="btn-outline">
                Let's Connect
              </a>

              <a
                href="/Kaviya_Resume.pdf"
                download
                className="btn-outline"
              >
                Download Resume ↓
              </a>

            </div>

          </div>

          {/* RIGHT SIDE - PROFILE IMAGE */}

          <div className="hero-image">

            <img
              src="/profile.jpg"
              alt="Kaviya profile"
              className="profile-photo"
            />

          </div>

        </div>
      </section>

      {/* ABOUT SECTION */}

      <section className="section" id="about">
        <div className="container">

          <p className="section-label">GET TO KNOW ME</p>

          <h2 className="section-title">About Me</h2>

          <p className="section-text">
            I am an aspiring software developer interested in
            web development, cloud computing and cybersecurity.
            I enjoy exploring new technologies, solving problems
            and building innovative projects.
          </p>

        </div>
      </section>

      {/* SKILLS SECTION */}

      <section className="section" id="skills">
        <div className="container">

          <p className="section-label">WHAT I KNOW</p>

          <h2 className="section-title">Technical Skills</h2>

          <div className="skills-grid">

            <div className="skill-card">
              <Code2 size={35} color="#38bdf8" />
              <h3>Programming</h3>
              <p>Python, Java, C</p>
            </div>

            <div className="skill-card">
              <Globe size={35} color="#38bdf8" />
              <h3>Web Development</h3>
              <p>HTML, CSS, JavaScript, React</p>
            </div>

            <div className="skill-card">
              <Cloud size={35} color="#38bdf8" />
              <h3>Cloud Computing</h3>
              <p>AWS, Lambda, API Gateway</p>
            </div>

            <div className="skill-card">
              <ShieldCheck size={35} color="#a78bfa" />
              <h3>Cybersecurity</h3>
              <p>Kali Linux, Nmap, Suricata</p>
            </div>

            <div className="skill-card">
              <BrainCircuit size={35} color="#a78bfa" />
              <h3>Artificial Intelligence</h3>
              <p>AI tools and machine learning fundamentals</p>
            </div>

            <div className="skill-card">
              <Database size={35} color="#a78bfa" />
              <h3>Database</h3>
              <p>SQL and database fundamentals</p>
            </div>

          </div>
        </div>
      </section>

      {/* PROJECTS SECTION */}

      <section className="section" id="projects">
        <div className="container">

          <p className="section-label">MY WORK</p>

          <h2 className="section-title">Featured Projects</h2>

          <div className="projects-grid">

            <div className="project-card">
              <h3>🛡️ CyberShield</h3>
              <p>
                A cybersecurity dashboard developed using Flask
                and Kali Linux for centralized network visibility,
                integrating Suricata IDS, UFW and Nmap.
              </p>
            </div>

            <div className="project-card">
              <h3>🤖 AI Resume Analyser</h3>
              <p>
                An AI-powered application that analyses resumes
                against job descriptions and identifies missing
                skills and keywords.
              </p>
            </div>

            <div className="project-card">
              <h3>☁️ Serverless Web Application on AWS</h3>
              <p>
                A serverless application using AWS Lambda,
                API Gateway and cloud services.
              </p>
            </div>

            <div className="project-card">
              <h3>💡 AI Mock Interview</h3>
              <p>
                An AI-based interview practice application
                designed to help users improve interview
                preparation and confidence.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* EDUCATION SECTION */}

      <section className="section" id="education">
        <div className="container">

          <p className="section-label">MY JOURNEY</p>

          <h2 className="section-title">Education</h2>

          <div className="education-card">

            <GraduationCap size={35} color="#38bdf8" />

            <h3>Bachelor of Engineering</h3>

            <p>Engineering | 2023 – 2027</p>

          </div>

        </div>
      </section>

      {/* CONTACT SECTION */}

      <section className="section" id="contact">
        <div className="container">

          <p className="section-label">GET IN TOUCH</p>

          <h2 className="section-title">Contact Me</h2>

          <div className="contact-box">

            <p>
              Interested in connecting and discussing
              technology and projects? Feel free to contact me.
            </p>

            <p>
              <Mail size={18} />
              {" "}
              <a href="mailto:vanithakaviya2005@gmail.com">
                vanithakaviya2005@gmail.com
              </a>
            </p>

            <p>
              <Github size={18} />
              {" "}
              <a
                href="https://github.com/Kaviya-N77"
                target="_blank"
                rel="noreferrer"
              >
                GitHub
              </a>
            </p>

            <p>
              <Linkedin size={18} />
              {" "}
              <a
                href="https://www.linkedin.com/in/kaviyamoorthy05/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn
              </a>
            </p>

          </div>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <p>© 2026 Kaviya. All Rights Reserved.</p>
      </footer>

    </main>
  );
}