function About() {
  return (
    <section className="section" id="about">
      <h2>About Me</h2>

      <div className="about-content">
        <p>
          Hi, I'm <strong>Muhammad Solan Sajid</strong>, a Software Engineering
          student at <strong>HITEC University Taxila</strong> with a passion for
          web development, software engineering, data analytics, and emerging
          technologies.
        </p>

        <p>
          Throughout my academic journey and internship experience, I have
          developed strong skills in HTML, CSS, JavaScript, Bootstrap, React.js,
          PHP, MySQL, Flutter, Git, GitHub, and modern web technologies. I enjoy
          building responsive, user-friendly, and visually appealing
          applications that solve real-world problems.
        </p>

        <p>
          During my internship, I successfully completed multiple frontend and
          React-based projects including responsive website designs, portfolio
          websites, weather applications, to-do applications, e-commerce user
          interfaces, Bootstrap projects, and JavaScript-based interactive
          applications. These projects strengthened my understanding of UI/UX
          design, component-based architecture, responsive layouts, API
          integration, and version control workflows.
        </p>

        <p>
          My goal is to continuously improve my development skills, contribute
          to impactful software solutions, and grow as a professional software
          engineer. I am always eager to learn new technologies, collaborate on
          exciting projects, and take on opportunities that challenge me to grow.
        </p>

        <div className="resume-box">
          <h3>📄 Professional Resume</h3>

          <p>
            My resume contains detailed information about my education,
            technical skills, projects, certifications, and internship
            experience.
          </p>

          <a href="/resume.pdf" download className="btn">
  Download Resume
</a>
        </div>
      </div>
    </section>
  );
}

export default About;