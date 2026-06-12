import { motion } from "framer-motion";

// 📸 Drop your best full-body or portrait photo here
// Ideal: vertical/portrait orientation, clear face, good lighting
const HERO_PHOTO = "/images/hero.png";

export const GALLERY = [
  "/images/photo1.JPG",
  "/images/photo2.JPG",
  "/images/photo3.JPG",
  "/images/photo4.JPG",
  "/images/photo5.JPG",
  "/images/photo6.JPG",
  "/images/photo7.JPG",
  "/images/photo8.JPG",
];

export default function HeroSection() {
  return (
    <section
      style={{
        position: "relative",
        minHeight: "100svh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "flex-end", // content sits at bottom over the photo
        textAlign: "center",
        overflow: "hidden",
        zIndex: 1,
      }}
    >
      {/* ── Full-screen background photo — bold, sharp, no blur ── */}
      <motion.img
        src={HERO_PHOTO}
        alt="Comr. Sanusi Monsuru Arisekola"
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1.0 }}
        transition={{ duration: 2.0, ease: "easeOut" }}
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: "center 15%", // ensures face/bust is prominently centred
          display: "block",
          zIndex: 0,
        }}
        onError={(e) => {
          // If image missing — show solid dark green fallback
          e.target.style.display = "none";
        }}
      />

      {/* ── Dark gradient overlay — very light at top so subject is bold ── */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          zIndex: 1,
          pointerEvents: "none",
          background: `linear-gradient(
            to bottom,
            rgba(4,13,7,0.08)  0%,
            rgba(4,13,7,0.02) 20%,
            rgba(4,13,7,0.18) 48%,
            rgba(4,13,7,0.72) 72%,
            rgba(4,13,7,0.97) 100%
          )`,
        }}
      />

      {/* ── Gold shimmer at top edge ── */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 3,
          zIndex: 2,
          pointerEvents: "none",
          background:
            "linear-gradient(90deg, transparent, var(--worn-gold), transparent)",
          opacity: 0.6,
        }}
      />

      {/* ── Content — sits above the gradient ── */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          width: "100%",
          padding:
            "clamp(2rem,5vw,4rem) clamp(1.25rem,5vw,4rem) clamp(3rem,7vw,5rem)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Label */}
        <motion.p
          className="label"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.9 }}
          style={{
            marginBottom: "clamp(0.75rem,2vw,1.1rem)",
            textShadow: "0 2px 12px rgba(0,0,0,0.8)",
          }}
        >
          In Honour Of
        </motion.p>

        {/* Name */}
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          style={{ marginBottom: "clamp(1rem,2.5vw,1.5rem)" }}
        >
          <h1
            className="gold-sweep"
            style={{
              fontFamily: "'Playfair Display', serif",
              fontSize: "clamp(2.8rem,9vw,5.8rem)",
              fontWeight: 900,
              lineHeight: 1.0,
              letterSpacing: "-0.02em",
              display: "block",
              textShadow: "0 4px 24px rgba(0,0,0,0.7)",
            }}
          >
            Comr. Sanusi
            <br />
            Monsuru Arisekola
          </h1>
        </motion.div>

        {/* Divider */}
        <motion.div
          className="gold-divider"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 1.3, duration: 1 }}
          style={{ marginBottom: "clamp(1rem,2.5vw,1.5rem)" }}
        />

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.9 }}
          style={{
            fontFamily: "'Playfair Display', serif",
            fontStyle: "italic",
            fontSize: "clamp(0.95rem,2.5vw,1.25rem)",
            color: "var(--parchment)",
            opacity: 0.9,
            maxWidth: 560,
            lineHeight: 1.65,
            textShadow: "0 2px 16px rgba(0,0,0,0.8)",
            padding: "0 clamp(0.5rem,2vw,1rem)",
          }}
        >
          "For The Man Who Gives Without Being Asked"
        </motion.p>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4, duration: 1 }}
          style={{ marginTop: "clamp(2rem,4vw,3rem)" }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            style={{
              color: "var(--worn-gold)",
              opacity: 0.55,
              fontSize: "clamp(1rem,2vw,1.2rem)",
            }}
          >
            ↓
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
