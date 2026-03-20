import { motion } from "framer-motion";
import TimelineItem from "./TimelineItem";
import { timeline } from "../../data/timeline";
import "./About.css";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-container">
        {/* LEFT TEXT */}
        <motion.div
          className="about-text"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2>About Dolapo Aboaba</h2>
          <p>
            With over 20 years in education, Dolapo Aboaba has shaped the minds
            of countless students across primary, secondary, and tertiary levels.
          </p>
          <p>
            As a school owner and project manager, she believes in growth, trust, and
            learning. Now, she’s expanding her reach through engaging content creation
            on YouTube, Instagram, and TikTok, inspiring educators and learners alike.
          </p>
        </motion.div>

        {/* RIGHT TIMELINE */}
        <motion.div
          className="about-timeline"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={{ visible: { transition: { staggerChildren: 0.25 } } }}
        >
          {timeline.map((item, index) => (
            <TimelineItem
              key={index}
              year={item.year}
              title={item.title}
              description={item.description}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default About;
