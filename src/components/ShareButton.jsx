import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ShareButton() {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const url = window.location.href;
    const text = "Join us in celebrating Hon. Sanusi Monsuru Arisekola 🎂";
    if (navigator.share) {
      try {
        await navigator.share({
          title: "For The Man Who Gives Without Being Asked",
          text,
          url,
        });
        return;
      } catch (_) {}
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch (_) {}
  };

  return (
    <div
      style={{
        position: "fixed",
        top: "clamp(0.75rem,2vw,1.25rem)",
        right: "clamp(0.75rem,2vw,1.25rem)",
        zIndex: 30,
      }}
    >
      <motion.button
        className="share-btn"
        onClick={handleShare}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
      >
        <span style={{ fontSize: "0.9rem" }}>🔗</span>
        <span>{copied ? "Copied!" : "Share"}</span>
      </motion.button>

      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={{
              position: "absolute",
              top: "calc(100% + 8px)",
              right: 0,
              padding: "0.4rem 0.75rem",
              borderRadius: 8,
              background: "rgba(200,151,42,0.12)",
              border: "1px solid rgba(200,151,42,0.22)",
              color: "var(--worn-gold)",
              fontFamily: "'DM Mono',monospace",
              fontSize: "0.7rem",
              whiteSpace: "nowrap",
            }}
          >
            ✓ Link copied
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
