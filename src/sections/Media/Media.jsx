import { motion } from "framer-motion";
import "./Media.css";

const mediaList = [
  {
    platform: "YouTube",
    description: "Engaging educational videos and tutorials.",
    link: "https://youtube.com",
  },
  {
    platform: "Instagram",
    description: "Daily educational tips and inspiration.",
    link: "https://www.instagram.com/dolapo_adesida_aboaba?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==",
  },
  {
    platform: "TikTok",
    description: "Short, impactful learning content.",
    link: "https://www.tiktok.com/@adedosvq4g3?_r=1&_t=ZN-93N11XLA8ow",
  },
];

const Media = () => {
  return (
    <section className="media" id="media">
      <motion.h2
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
      >
        Media & Content
      </motion.h2>

      <div className="media-container">
        {mediaList.map((item, index) => (
          <motion.a
            href={item.link}
            target="_blank"
            key={index}
            className="media-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
          >
            <h3>{item.platform}</h3>
            <p>{item.description}</p>
          </motion.a>
        ))}
      </div>
    </section>
  );
};

export default Media;
