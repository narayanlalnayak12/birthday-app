import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Confetti from "react-confetti";

import met from "./images/met.jpg";
import eng1 from "./images/eng1.jpg";
import eng2 from "./images/eng2.jpg";
import waiting from "./images/waiting.jpg";

const timeline = [
  {
    title: "💞 The Day We Began",
    subtitle: "Where everything started...",
    date: "12 July 2019",
    description:
      "That random moment became the most beautiful chapter of my life ❤️",
    images: [met]
  },
  {
    title: "💍 Our Engagement",
    subtitle: "You became my Half Life Partner 💕",
    date: "28 June 2025",
    description:
      "The day you officially became my forever. My heart knew — this is home.",
    images: [eng1, eng2]
  },
  {
    title: "⏳ Waiting 2 Months",
    subtitle: "Counting days to call you fully mine 💖",
    date: "8 May 2026",
    description:
      "Every day feels longer, but every second brings me closer to holding you forever.",
    images: [waiting]
  }
];

function App() {
  const [active, setActive] = useState(null);

  return (
    <div style={styles.container}>
      <Confetti numberOfPieces={120} />

      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        style={styles.mainTitle}
      >
        🎂 Happy Birthday My Future Wife ❤️
      </motion.h1>

      <div style={styles.timeline}>
        {timeline.map((item, index) => (
          <motion.div
            key={index}
            style={styles.card}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setActive(item)}
          >
            <h2>{item.title}</h2>

            <p style={styles.date}>{item.date}</p>

            <p>{item.subtitle}</p>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            style={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActive(null)}
          >
            <motion.div
              style={styles.modal}
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.7 }}
              onClick={(e) => e.stopPropagation()}
            >
              <h2>{active.title}</h2>
              <p style={{ fontWeight: "bold", marginBottom: "10px" }}>
                {active.date}
              </p>
              <p style={{ marginBottom: "20px" }}>
                {active.description}
              </p>

              <div style={styles.imageWrapper}>
                {active.images.map((img, i) => (
                  <motion.img
                    key={i}
                    src={img}
                    alt=""
                    style={styles.image}
                    whileHover={{ scale: 1.1 }}
                  />
                ))}
              </div>

              <button style={styles.button} onClick={() => setActive(null)}>
                Close ❤️
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(to right, #ff758c, #ff7eb3)",
    textAlign: "center",
    padding: "40px",
    color: "white"
  },
  mainTitle: {
    fontSize: "3rem",
    marginBottom: "50px"
  },
  timeline: {
    display: "flex",
    justifyContent: "center",
    gap: "30px",
    flexWrap: "wrap"
  },
  card: {
    background: "rgba(255,255,255,0.2)",
    padding: "25px",
    borderRadius: "20px",
    cursor: "pointer",
    width: "260px",
    backdropFilter: "blur(15px)",
    boxShadow: "0 8px 20px rgba(0,0,0,0.2)"
  },
  date: {
    fontWeight: "bold",
    margin: "8px 0",
    fontSize: "14px",
    letterSpacing: "1px",
    opacity: 0.9
  },
  overlay: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.8)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center"
  },
  modal: {
    background: "white",
    color: "black",
    padding: "40px",
    borderRadius: "20px",
    width: "85%",
    maxWidth: "700px",
    textAlign: "center"
  },
  imageWrapper: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    justifyContent: "center"
  },
  image: {
    width: "200px",
    borderRadius: "20px",
    boxShadow: "0 10px 20px rgba(0,0,0,0.3)"
  },
  button: {
    marginTop: "20px",
    padding: "10px 25px",
    borderRadius: "15px",
    border: "none",
    background: "#ff4b2b",
    color: "white",
    cursor: "pointer",
    fontSize: "16px"
  }
};

export default App;