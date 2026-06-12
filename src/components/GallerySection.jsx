import { motion } from "framer-motion";
import { GALLERY } from "./HeroSection";

export default function GallerySection() {
  return (
    <section
      style={{
        position: "relative",
        zIndex: 1,
        padding: "clamp(3rem,6vw,5rem) 0",
        borderTop: "1px solid rgba(200,151,42,0.08)",
      }}
    >
      {/* Header */}
      <motion.div
        style={{
          textAlign: "center",
          marginBottom: "clamp(2rem,4vw,3rem)",
          padding: "0 clamp(1.25rem,5vw,3rem)",
        }}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <p className="label" style={{ marginBottom: "0.5rem" }}>
          The Man Behind The Name
        </p>
        <h2
          style={{
            fontFamily: "'Playfair Display',serif",
            fontSize: "clamp(1.5rem,4vw,2.2rem)",
            fontWeight: 700,
            color: "var(--cream)",
            marginTop: "0.5rem",
          }}
        >
          Moments in Time
        </h2>
      </motion.div>

      {/* Scrollable strip */}
      <div className="gallery-strip">
        {GALLERY.map((src, i) => (
          <motion.div
            key={i}
            className="gallery-card"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: i * 0.07 }}
          >
            <img
              src={src}
              alt={`Hon. Sanusi Monsuru Arisekola — photo ${i + 1}`}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "cover",
                objectPosition: "top",
                display: "block",
              }}
              onError={(e) => {
                e.target.style.display = "none";
              }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
