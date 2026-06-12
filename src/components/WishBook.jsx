import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useWishes, CELEBRANT_TRIGGER } from "../hooks/useWishes";

function WishCard({ wish, index }) {
  const date = wish.createdAt
    ? new Date(wish.createdAt).toLocaleDateString("en-NG", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : "";
  const initial = wish.name?.charAt(0)?.toUpperCase() || "?";
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.45 }}
      style={{
        display: "flex",
        gap: "clamp(0.75rem,2vw,1rem)",
        padding: "clamp(1rem,3vw,1.35rem)",
        borderRadius: 16,
        background: "rgba(10,31,20,0.55)",
        border: "1px solid rgba(200,151,42,0.13)",
      }}
    >
      {/* Avatar */}
      <div
        style={{
          flexShrink: 0,
          width: 40,
          height: 40,
          borderRadius: "50%",
          background: "rgba(200,151,42,0.12)",
          border: "1px solid rgba(200,151,42,0.2)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "'Playfair Display',serif",
          fontWeight: 700,
          fontSize: "1rem",
          color: "var(--worn-gold)",
        }}
      >
        {initial}
      </div>

      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: "0.6rem",
            marginBottom: "0.35rem",
            flexWrap: "wrap",
          }}
        >
          <span
            style={{
              fontFamily: "'Playfair Display',serif",
              fontWeight: 600,
              fontSize: "clamp(0.88rem,1.8vw,0.95rem)",
              color: "var(--cream)",
            }}
          >
            {wish.name || "Anonymous"}
          </span>
          {date && (
            <span
              style={{
                fontFamily: "'DM Mono',monospace",
                fontSize: "0.68rem",
                color: "var(--cream-dim)",
                opacity: 0.55,
              }}
            >
              {date}
            </span>
          )}
        </div>
        <p
          style={{
            fontSize: "clamp(0.85rem,1.8vw,0.92rem)",
            color: "var(--parchment)",
            lineHeight: 1.72,
            opacity: 0.88,
          }}
        >
          {wish.message}
        </p>
      </div>
    </motion.div>
  );
}

function WishForm({ onSubmit, submitting, toast }) {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    await onSubmit({ name, message });
    setName("");
    setMessage("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "clamp(1rem,2.5vw,1.35rem)",
      }}
    >
      <div>
        <label
          className="label"
          style={{ display: "block", marginBottom: "0.5rem" }}
        >
          Your Name
        </label>
        <input
          className="wish-input"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Enter your name (optional)"
        />
      </div>
      <div>
        <label
          className="label"
          style={{ display: "block", marginBottom: "0.5rem" }}
        >
          Your Wish / Message
        </label>
        <textarea
          className="wish-input"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Write your birthday wish, prayer or message..."
          rows={5}
          required
        />
      </div>

      <AnimatePresence>
        {toast && (
          <motion.p
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            style={{
              fontSize: "clamp(0.82rem,1.8vw,0.88rem)",
              textAlign: "center",
              padding: "0.75rem 1rem",
              borderRadius: 10,
              background: "rgba(200,151,42,0.1)",
              border: "1px solid rgba(200,151,42,0.2)",
              color: "var(--worn-gold)",
            }}
          >
            {toast}
          </motion.p>
        )}
      </AnimatePresence>

      <motion.button
        type="submit"
        className="cta-btn"
        disabled={submitting || !message.trim()}
        whileHover={!submitting && message.trim() ? { scale: 1.03 } : {}}
        whileTap={{ scale: 0.97 }}
        style={{
          opacity: !message.trim() ? 0.45 : 1,
          cursor: !message.trim() ? "not-allowed" : "pointer",
          width: "100%",
          justifyContent: "center",
        }}
      >
        {submitting ? "Sending..." : "Send Wish 🕊️"}
      </motion.button>
    </form>
  );
}

export default function WishBook({
  isOpen,
  onClose,
  onCelebrantDetected,
  onWishSent,
}) {
  const [activeTab, setActiveTab] = useState("wishes");
  const [submitting, setSubmitting] = useState(false);
  const [toast, setToast] = useState("");
  const { wishes, loading, submitWish } = useWishes();

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(""), 4000);
  };

  const handleSubmit = async ({ name, message }) => {
    setSubmitting(true);
    try {
      const result = await submitWish({ name, message });
      if (result.type === "celebrant") {
        onClose();
        onCelebrantDetected();
      } else {
        showToast("✨ Wish sent! Scroll down to see it.");
        setActiveTab("wishes");
        onWishSent();
      }
    } catch {
      showToast("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 40,
              background: "var(--modal-overlay)",
              backdropFilter: "blur(6px)",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 50,
              display: "flex",
              alignItems: "flex-end",
              justifyContent: "center",
              padding: "0",
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="modal-sheet"
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 80, opacity: 0 }}
              transition={{ type: "spring", damping: 30, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding:
                    "clamp(1.25rem,3vw,1.75rem) clamp(1.25rem,3vw,1.75rem) clamp(0.75rem,2vw,1rem)",
                  borderBottom: "1px solid rgba(200,151,42,0.12)",
                  flexShrink: 0,
                }}
              >
                <div>
                  <h2
                    style={{
                      fontFamily: "'Playfair Display',serif",
                      fontSize: "clamp(1.2rem,3vw,1.45rem)",
                      fontWeight: 700,
                      color: "var(--cream)",
                    }}
                  >
                    The Wish Book 📖
                  </h2>
                  <p
                    style={{
                      fontSize: "clamp(0.72rem,1.5vw,0.78rem)",
                      color: "var(--cream-dim)",
                      opacity: 0.6,
                      marginTop: 3,
                    }}
                  >
                    {wishes.length} {wishes.length === 1 ? "wish" : "wishes"}{" "}
                    written
                  </p>
                </div>
                <button
                  onClick={onClose}
                  aria-label="Close"
                  style={{
                    width: 36,
                    height: 36,
                    borderRadius: "50%",
                    flexShrink: 0,
                    background: "rgba(200,151,42,0.08)",
                    border: "1px solid rgba(200,151,42,0.18)",
                    color: "var(--worn-gold)",
                    fontSize: "0.9rem",
                    cursor: "pointer",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  ✕
                </button>
              </div>

              {/* Tabs */}
              <div
                style={{
                  display: "flex",
                  gap: 4,
                  padding: "0 clamp(1.25rem,3vw,1.75rem)",
                  borderBottom: "1px solid rgba(200,151,42,0.1)",
                  flexShrink: 0,
                }}
              >
                {[
                  { key: "wishes", label: `Read Wishes (${wishes.length})` },
                  { key: "write", label: "Leave a Wish ✍️" },
                ].map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setActiveTab(tab.key)}
                    style={{
                      padding: "0.75rem 0.5rem",
                      fontFamily: "'DM Sans',sans-serif",
                      fontSize: "clamp(0.82rem,1.8vw,0.9rem)",
                      fontWeight: activeTab === tab.key ? 600 : 400,
                      color:
                        activeTab === tab.key
                          ? "var(--worn-gold)"
                          : "var(--cream-dim)",
                      borderBottom:
                        activeTab === tab.key
                          ? "2px solid var(--worn-gold)"
                          : "2px solid transparent",
                      background: "transparent",
                      cursor: "pointer",
                      marginBottom: -1,
                    }}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {/* Content */}
              <div
                style={{
                  flex: 1,
                  overflowY: "auto",
                  padding: "clamp(1rem,3vw,1.5rem) clamp(1.25rem,3vw,1.75rem)",
                }}
              >
                {activeTab === "wishes" ? (
                  loading ? (
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        padding: "3rem 0",
                      }}
                    >
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{
                          duration: 1.4,
                          repeat: Infinity,
                          ease: "linear",
                        }}
                        style={{
                          width: 32,
                          height: 32,
                          borderRadius: "50%",
                          border: "2px solid rgba(200,151,42,0.25)",
                          borderTopColor: "var(--worn-gold)",
                        }}
                      />
                    </div>
                  ) : wishes.length === 0 ? (
                    <div style={{ textAlign: "center", padding: "3rem 0" }}>
                      <p style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>
                        🕊️
                      </p>
                      <p
                        style={{
                          color: "var(--cream-dim)",
                          fontStyle: "italic",
                          fontSize: "0.9rem",
                        }}
                      >
                        Be the first to leave a wish.
                      </p>
                    </div>
                  ) : (
                    <div
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: "clamp(0.65rem,1.5vw,0.85rem)",
                      }}
                    >
                      {wishes.map((w, i) => (
                        <WishCard key={w.id} wish={w} index={i} />
                      ))}
                    </div>
                  )
                ) : (
                  <WishForm
                    onSubmit={handleSubmit}
                    submitting={submitting}
                    toast={toast}
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
