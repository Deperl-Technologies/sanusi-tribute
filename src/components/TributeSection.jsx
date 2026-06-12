import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 48 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.85, delay: i * 0.14, ease: [0.22, 1, 0.36, 1] },
  }),
};

const pillars = [
  {
    icon: "🏛️",
    title: "The Builder",
    text: "CEO and entrepreneur, he builds enterprises with discipline and vision. Through 2sure Engineering Service, he creates, develops and generates wealth — not for himself alone, but for those around him.",
  },
  {
    icon: "⚖️",
    title: "The Voice",
    text: "Politician. Human rights advocate. A man who stood before the corridors of power in Oyo State and said: there is a better way. His voice is not for the highest bidder — it is for the people.",
  },
  {
    icon: "🤲",
    title: "The Giver",
    text: "Described by those who know him best as second only to the great Aare Musulumi in philanthropy — and doing it without politics, without cameras, without asking for anything in return. That is character.",
  },
];

export default function TributeSection() {
  return (
    <section
      style={{
        position: "relative",
        zIndex: 1,
        padding: "var(--section-py) 0",
      }}
    >
      <div className="section-wrap">
        {/* Header */}
        <motion.div
          style={{
            textAlign: "center",
            marginBottom: "clamp(2.5rem,6vw,4rem)",
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
        >
          <p
            className="label"
            style={{ marginBottom: "clamp(0.75rem,2vw,1rem)" }}
          >
            A Life Witnessed
          </p>
          <h2
            style={{
              fontFamily: "'Playfair Display',serif",
              fontSize: "clamp(1.9rem,5.5vw,3.2rem)",
              fontWeight: 800,
              color: "var(--cream)",
              lineHeight: 1.2,
              letterSpacing: "-0.01em",
            }}
          >
            Some men build careers.
            <br />
            <em style={{ color: "var(--worn-gold)", fontStyle: "italic" }}>
              Rare men build character.
            </em>
          </h2>
        </motion.div>

        {/* Tribute paragraph */}
        <motion.div
          style={{
            maxWidth: 680,
            margin: "0 auto",
            textAlign: "center",
            marginBottom: "clamp(3rem,7vw,5rem)",
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={fadeUp}
          custom={1}
        >
          <div
            className="gold-divider"
            style={{ marginBottom: "clamp(1.5rem,3vw,2rem)" }}
          />
          <p
            style={{
              fontFamily: "'Playfair Display',serif",
              fontStyle: "italic",
              fontSize: "clamp(1rem,2.2vw,1.18rem)",
              color: "var(--parchment)",
              lineHeight: 1.9,
              opacity: 0.9,
            }}
          >
            Born in Ibadan — the city of seven hills, the city of warriors and
            scholars — Hon. Sanusi Monsuru Arisekola has spent his life building
            quietly and giving loudly. A husband. A father. A Honade to the
            people of Oyo State. Today, his community gathers not because they
            were asked, but because some men simply deserve to be celebrated.
          </p>
          <div
            className="gold-divider"
            style={{ marginTop: "clamp(1.5rem,3vw,2rem)" }}
          />
        </motion.div>

        {/* Three Pillars */}
        <div className="pillars-grid">
          {pillars.map((p, i) => (
            <motion.div
              key={p.title}
              style={{
                borderRadius: 20,
                padding: "clamp(1.5rem,4vw,2.25rem)",
                background: "rgba(27,58,40,0.45)",
                border: "1px solid rgba(200,151,42,0.16)",
                backdropFilter: "blur(10px)",
              }}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeUp}
              custom={i}
              whileHover={{
                borderColor: "rgba(200,151,42,0.4)",
                y: -4,
                transition: { duration: 0.25 },
              }}
            >
              <div
                style={{
                  fontSize: "clamp(2rem,4vw,2.5rem)",
                  marginBottom: "clamp(1rem,2.5vw,1.4rem)",
                }}
              >
                {p.icon}
              </div>
              <h3
                style={{
                  fontFamily: "'Playfair Display',serif",
                  fontSize: "clamp(1.1rem,2.5vw,1.3rem)",
                  fontWeight: 700,
                  color: "var(--worn-gold)",
                  marginBottom: "clamp(0.6rem,1.5vw,0.85rem)",
                }}
              >
                {p.title}
              </h3>
              <p
                style={{
                  fontSize: "clamp(0.875rem,1.8vw,0.95rem)",
                  color: "var(--parchment)",
                  lineHeight: 1.8,
                  opacity: 0.85,
                }}
              >
                {p.text}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
