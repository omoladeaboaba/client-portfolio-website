import { motion } from "framer-motion";
import "./About.css";

const TimelineItem = ({ year, title, description }) => {
  return (
    <motion.div
      className="timeline-item"
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0 }
      }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="timeline-dot"></div>
      <div className="timeline-content">
        <h3>{title}</h3>
        <span>{year}</span>
        <p>{description}</p>
      </div>
    </motion.div>
  );
};

export default TimelineItem;
