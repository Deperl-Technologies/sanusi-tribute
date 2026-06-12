import { useState } from "react";
import { createPortal } from "react-dom";
import AmbientParticles from "./components/AmbientParticles";
import HeroSection from "./components/HeroSection";
import TributeSection from "./components/TributeSection";
import GallerySection from "./components/GallerySection";
import WishBookCTA from "./components/WishBookCTA";
import WishBook from "./components/WishBook";
import CelebrantReveal from "./components/CelebrantReveal";
import MusicPlayer from "./components/MusicPlayer";
import ShareButton from "./components/ShareButton";
import Footer from "./components/Footer";
import { useMusicPlayer } from "./hooks/useMusicPlayer";

export default function App() {
  const [wishBookOpen, setWishBookOpen] = useState(false);
  const [celebrantReveal, setCelebrantReveal] = useState(false);

  const {
    playing,
    currentTrack,
    playOnWish,
    playCelebrantTrack,
    togglePlay,
    REGULAR_TRACKS,
    CELEBRANT_TRACK,
  } = useMusicPlayer();

  const handleWishSent = () => playOnWish();
  const handleCelebrantDetected = () => {
    setWishBookOpen(false);
    setTimeout(() => {
      setCelebrantReveal(true);
      playCelebrantTrack();
    }, 300);
  };

  return (
    <>
      {/* ── Main page ── */}
      <AmbientParticles />
      <ShareButton />

      <main>
        <HeroSection />
        <TributeSection />
        <GallerySection />
        <WishBookCTA onOpen={() => setWishBookOpen(true)} />
        <Footer />
      </main>

      <WishBook
        isOpen={wishBookOpen}
        onClose={() => setWishBookOpen(false)}
        onWishSent={handleWishSent}
        onCelebrantDetected={handleCelebrantDetected}
      />

      <MusicPlayer
        playing={playing}
        currentTrack={currentTrack}
        onToggle={togglePlay}
        tracks={REGULAR_TRACKS}
        celebrantTrack={CELEBRANT_TRACK}
      />

      {/* ── Celebrant Reveal — portalled directly onto document.body
           This completely escapes React's stacking context.
           Nothing on the page can ever bleed through. ── */}
      {createPortal(
        <CelebrantReveal
          isOpen={celebrantReveal}
          onClose={() => setCelebrantReveal(false)}
        />,
        document.body,
      )}
    </>
  );
}
