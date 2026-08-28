import { motion } from "framer-motion";

function Hero() {
  return (
    <section id="home" className="hero">

      <motion.div
        className="hero-image"
        animate={{ y: [0, -15, 0] }}
        transition={{
          duration: 4,
          repeat: Infinity
        }}
      >
        <img src="/Profile.jpeg" alt="Profile" />
      </motion.div>

      <motion.div
        className="hero-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        <h1>Muhammad Solan Sajid</h1>

        <h2>React Developer & Software Engineering Student</h2>

        <p>
          Building responsive websites, React applications,
          and modern user experiences.
        </p>

        <div className="hero-buttons">
          <a href="#projects" className="btn">
            View Projects
          </a>

          <a href="#contact" className="btn-outline">
            Contact Me
          </a>
        </div>
      </motion.div>
    </section>
  );
}

export default Hero;