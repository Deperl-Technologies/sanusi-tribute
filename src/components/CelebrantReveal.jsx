import { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useWishes } from "../hooks/useWishes";

gsap.registerPlugin();

// ─────────────────────────────────────────────────────────────
// BACKGROUND CONFIG — Choose ONE mode below
//
// 'video'     → plays /public/media/sanusi.mp4 muted & looping
// 'slideshow' → cycles through photos in /public/images/
//
// If you have a video: set MODE = 'video'
// If you only have photos: set MODE = 'slideshow'
//
// 📹 Video path  : /public/media/sanusi.mp4
// 📸 Photo paths : /public/images/photo1.jpg → photo8.jpg
// ─────────────────────────────────────────────────────────────
const MODE = "video"; // ← change to 'video' when you have the file
const VIDEO_SRC = "/media/sanusi.mp4";
const SLIDE_INTERVAL = 4500; // ms per photo

const SLIDES = [
  "/images/photo1.JPG",
  "/images/photo2.JPG",
  "/images/photo3.JPG",
  "/images/photo4.JPG",
  "/images/photo5.JPG",
  "/images/photo6.JPG",
  "/images/photo7.JPG",
  "/images/photo8.JPG",
];

// ─── Video bg ─────────────────────────────────────────────────
function VideoBg() {
  return (
    <video
      src={VIDEO_SRC}
      autoPlay
      muted
      loop
      playsInline
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 0,
        width: "100%",
        height: "100%",
        objectFit: "cover",
        objectPosition: "center top",
        pointerEvents: "none",
      }}
    />
  );
}

// ─── Slideshow bg ──────────────────────────────────────────────
function SlideshowBg() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const id = setInterval(
      () => setCurrent((p) => (p + 1) % SLIDES.length),
      SLIDE_INTERVAL,
    );
    return () => clearInterval(id);
  }, []);

  return (
    <div
      style={{ position: "absolute", inset: 0, zIndex: 0, overflow: "hidden" }}
    >
      <AnimatePresence mode="sync">
        <motion.img
          key={current}
          src={SLIDES[current]}
          alt=""
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            objectPosition: "center top",
            pointerEvents: "none",
          }}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1.0 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 1.4, ease: "easeInOut" }}
          onError={(e) => {
            e.target.style.display = "none";
          }}
        />
      </AnimatePresence>

      {/* Dot indicators */}
      <div
        style={{
          position: "absolute",
          bottom: "clamp(1.5rem,3vw,2rem)",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 2,
          display: "flex",
          gap: 7,
        }}
      >
        {SLIDES.map((_, i) => (
          <motion.div
            key={i}
            animate={{
              opacity: i === current ? 1 : 0.25,
              scale: i === current ? 1.3 : 1,
            }}
            transition={{ duration: 0.35 }}
            style={{
              width: 6,
              height: 6,
              borderRadius: "50%",
              background: "var(--worn-gold)",
            }}
          />
        ))}
      </div>
    </div>
  );
}

// ─── Gradient overlay over video/slideshow ────────────────────
function DarkOverlay() {
  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 1,
        pointerEvents: "none",
        background: `linear-gradient(
        to bottom,
        rgba(4,13,7,0.78) 0%,
        rgba(4,13,7,0.52) 35%,
        rgba(4,13,7,0.65) 70%,
        rgba(4,13,7,0.95) 100%
      )`,
      }}
    />
  );
}

// ─── Prayer lines ─────────────────────────────────────────────
const PRAYER = [
  "Another year. Another proof that God has been faithful.",
  "I am grateful for every battle that shaped me,",
  "every blessing that humbled me,",
  "and every person standing with me today.",
  "I have built, I have given, I have served.",
  "And still — there is more to do.",
  "This year, I receive more. I give more. I become more.",
  "To God be the glory.",
  "— Comr. Sanusi Monsuru Arisekola",
];

// ─── Main ─────────────────────────────────────────────────────
export default function CelebrantReveal({ isOpen, onClose }) {
  const { wishes } = useWishes();
  const nameRef = useRef(null);
  const containerRef = useRef(null);

  // Lock body scroll when reveal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useGSAP(
    () => {
      if (!isOpen || !nameRef.current) return;
      gsap.fromTo(
        nameRef.current,
        { opacity: 0, y: 70, scale: 0.88 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 1.6,
          delay: 0.5,
          ease: "power3.out",
        },
      );
    },
    { scope: containerRef, dependencies: [isOpen] },
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={containerRef}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            overflow: "hidden",
            backgroundColor: "#040D07" /* solid — page NEVER bleeds through */,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.85 }}
        >
          {/* Background — absolutely positioned inside */}
          {MODE === "video" ? <VideoBg /> : <SlideshowBg />}
          <DarkOverlay />

          {/* Close */}
          <button
            onClick={onClose}
            aria-label="Close reveal"
            style={{
              position: "absolute",
              top: "clamp(1rem,3vw,1.5rem)",
              right: "clamp(1rem,3vw,1.5rem)",
              zIndex: 20,
              width: 40,
              height: 40,
              borderRadius: "50%",
              background: "rgba(200,151,42,0.12)",
              border: "1px solid rgba(200,151,42,0.3)",
              color: "var(--worn-gold)",
              fontSize: "1rem",
              cursor: "pointer",
              backdropFilter: "blur(10px)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "rgba(200,151,42,0.28)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "rgba(200,151,42,0.12)")
            }
          >
            ✕
          </button>

          {/* Inner scroll area — ONLY this scrolls */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              zIndex: 10,
              overflowY: "auto",
              overflowX: "hidden",
            }}
          >
            <div
              style={{
                maxWidth: 740,
                margin: "0 auto",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                padding:
                  "clamp(5rem,10vw,8rem) clamp(1.5rem,5vw,3rem) clamp(4rem,8vw,6rem)",
                textAlign: "center",
              }}
            >
              {/* Welcome label */}
              <motion.p
                className="label"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3, duration: 1 }}
                style={{
                  marginBottom: "clamp(1.5rem,4vw,2.5rem)",
                  textShadow: "0 2px 12px rgba(0,0,0,0.9)",
                }}
              >
                Welcome, Sir. This was all for you.
              </motion.p>

              {/* Name — GSAP */}
              <div
                ref={nameRef}
                style={{
                  opacity: 0,
                  width: "100%",
                  marginBottom: "clamp(0.75rem,2vw,1.25rem)",
                }}
              >
                <h1
                  className="gold-sweep reveal-name"
                  style={{ textShadow: "0 4px 30px rgba(0,0,0,0.8)" }}
                >
                  Comr. Sanusi
                  <br />
                  Monsuru Arisekola
                </h1>
                <motion.p
                  className="label"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1.5, duration: 1 }}
                  style={{ marginTop: "clamp(0.75rem,2vw,1rem)" }}
                >
                  Happy Birthday 🎂
                </motion.p>
              </div>

              {/* Divider */}
              <motion.div
                className="gold-divider"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 1.4, duration: 0.9 }}
                style={{ margin: "clamp(1.75rem,4vw,2.75rem) auto" }}
              />

              {/* Prayer */}
              <motion.div
                style={{ width: "100%", marginBottom: "clamp(3rem,7vw,5rem)" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.6 }}
              >
                <p
                  className="label"
                  style={{
                    marginBottom: "clamp(1.25rem,3vw,1.75rem)",
                    opacity: 0.65,
                  }}
                >
                  A Word to Yourself
                </p>
                <div
                  style={{
                    background: "rgba(4,13,7,0.6)",
                    backdropFilter: "blur(20px)",
                    border: "1px solid rgba(200,151,42,0.18)",
                    borderRadius: "clamp(16px,3vw,22px)",
                    padding:
                      "clamp(1.75rem,4vw,2.75rem) clamp(1.25rem,4vw,2.25rem)",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: "clamp(0.5rem,1.2vw,0.7rem)",
                    }}
                  >
                    {PRAYER.map((line, i) => (
                      <motion.p
                        key={i}
                        className={
                          i === PRAYER.length - 1 ? "label" : "reveal-prayer"
                        }
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{
                          delay: 1.9 + i * 0.3,
                          duration: 0.7,
                          ease: "easeOut",
                        }}
                        style={
                          i === PRAYER.length - 1
                            ? { marginTop: "0.5rem", opacity: 0.65 }
                            : {}
                        }
                      >
                        {line}
                      </motion.p>
                    ))}
                  </div>
                </div>
              </motion.div>

              {/* Divider */}
              <motion.div
                className="gold-divider"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 5.8, duration: 0.9 }}
                style={{ margin: "0 auto clamp(2.5rem,5vw,4rem)" }}
              />

              {/* Wishes */}
              <motion.div
                style={{ width: "100%" }}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 6.2, duration: 1 }}
              >
                <p
                  className="label"
                  style={{ marginBottom: "clamp(1.25rem,3vw,1.75rem)" }}
                >
                  {wishes.length} {wishes.length === 1 ? "Person" : "People"}{" "}
                  Showed Up For You
                </p>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: "clamp(0.75rem,2vw,1rem)",
                  }}
                >
                  {wishes.map((wish, i) => (
                    <motion.div
                      key={wish.id}
                      className="reveal-wish-card"
                      style={{
                        backdropFilter: "blur(16px)",
                        background: "rgba(4,13,7,0.65)",
                        textAlign: "left",
                      }}
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 6.5 + i * 0.18, duration: 0.65 }}
                    >
                      <p
                        style={{
                          fontFamily: "'Playfair Display',serif",
                          fontWeight: 600,
                          fontSize: "clamp(0.88rem,1.8vw,0.95rem)",
                          color: "var(--worn-gold)",
                          marginBottom: "0.45rem",
                        }}
                      >
                        {wish.name || "Anonymous"}
                      </p>
                      <p
                        style={{
                          fontFamily: "'Playfair Display',serif",
                          fontStyle: "italic",
                          fontSize: "clamp(0.875rem,1.8vw,0.95rem)",
                          color: "var(--parchment)",
                          lineHeight: 1.75,
                          opacity: 0.9,
                        }}
                      >
                        "{wish.message}"
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Credit */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.38 }}
                transition={{ delay: 8, duration: 1 }}
                style={{
                  marginTop: "clamp(3rem,6vw,5rem)",
                  fontFamily: "'DM Mono',monospace",
                  fontSize: "clamp(0.68rem,1.4vw,0.75rem)",
                  color: "var(--cream-dim)",
                  letterSpacing: "0.08em",
                }}
              >
                Built with ❤️ by{" "}
                <a
                  href="https://portfoliozone.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: "var(--worn-gold)", textDecoration: "none" }}
                >
                  Adeperl Innovations 🍁
                </a>
              </motion.p>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
