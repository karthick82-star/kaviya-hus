import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroSection from './components/HeroSection';
import LoveStorySection from './components/LoveStorySection';
import BirthdayMessageSection from './components/BirthdayMessageSection';
import LoveLetterSection from './components/LoveLetterSection';
import FinalSurpriseSection from './components/FinalSurpriseSection';
import MusicPlayer from './components/MusicPlayer';
import PhotoLightbox from './components/PhotoLightbox';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const musicRef = useRef(null);
  const progressRef = useRef(null);
  const [lightboxItem, setLightboxItem] = useState(null);

  // Subtle top gold reading-progress hairline synced to scroll
  useEffect(() => {
    const bar = progressRef.current;
    if (!bar) return;

    const trigger = ScrollTrigger.create({
      trigger: document.documentElement,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        bar.style.width = `${self.progress * 100}%`;
      },
    });

    const handleLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', handleLoad);

    return () => {
      trigger.kill();
      window.removeEventListener('load', handleLoad);
    };
  }, []);

  const handleOpenSurprise = () => {
    // Gently begin romantic background music on explicit button interaction
    if (musicRef.current && !musicRef.current.isPlaying()) {
      musicRef.current.start().catch(() => {});
    }
    const target = document.getElementById('love-story');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleReplay = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenLightbox = (photo, caption) => {
    setLightboxItem({ photo, caption });
  };

  return (
    <>
      <div className="story-progress" aria-hidden="true">
        <div ref={progressRef} className="story-progress__fill" />
      </div>

      <main>
        <HeroSection
          onOpenSurprise={handleOpenSurprise}
          onOpenLightbox={handleOpenLightbox}
        />

        <LoveStorySection onOpenLightbox={handleOpenLightbox} />

        <BirthdayMessageSection />

        <LoveLetterSection />

        <FinalSurpriseSection
          onReplay={handleReplay}
          onOpenLightbox={handleOpenLightbox}
        />
      </main>

      <MusicPlayer ref={musicRef} />

      <PhotoLightbox item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </>
  );
}
