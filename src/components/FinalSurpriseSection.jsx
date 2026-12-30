import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUp, Maximize2 } from 'lucide-react';
import { PHOTOS } from '../data/loveStory';
import ParticleCanvas from './ParticleCanvas';

gsap.registerPlugin(ScrollTrigger);

const FINALE_PALETTE = ['#D8B477', '#ECD19E', '#E8A1B0', '#FFF9F5'];

export default function FinalSurpriseSection({ onReplay, onOpenLightbox }) {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.to(section.querySelector('.finale__glow'), {
        scale: 1.12,
        opacity: 0.9,
        duration: 5.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.from(section.querySelectorAll('.finale__headline span'), {
        y: 28,
        autoAlpha: 0,
        duration: 0.95,
        stagger: 0.16,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
          once: true,
        },
      });

      gsap.from(section.querySelector('.finale__photo-halo'), {
        scale: 0.9,
        autoAlpha: 0,
        duration: 1.3,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section.querySelector('.finale__photo-halo'),
          start: 'top 84%',
          once: true,
        },
      });

      gsap.fromTo(
        section.querySelector('.finale__photo-img'),
        { scale: 1.1 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 1,
          },
        },
      );

      gsap.from(
        section.querySelectorAll('.finale__gratitude, .finale__signoff, .finale__replay'),
        {
          y: 22,
          autoAlpha: 0,
          duration: 0.95,
          stagger: 0.18,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section.querySelector('.finale__gratitude'),
            start: 'top 90%',
            once: true,
          },
        },
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="final-surprise"
      className="finale"
      aria-label="Final birthday surprise"
    >
      <div className="finale__glow" aria-hidden="true" />
      <ParticleCanvas count={56} mode="mixed" palette={FINALE_PALETTE} driftSpeed={0.82} />

      <div className="finale__content">
        <span className="eyebrow-label">And Forever After</span>

        <h2 className="finale__headline">
          <span>One Birthday.</span>
          <span>A Million Memories.</span>
          <span className="is-gold">Endless Love.</span>
        </h2>

        <div className="finale__photo-halo">
          <button
            type="button"
            className="photo-btn"
            style={{ width: '100%', height: '100%', borderRadius: '200px 200px 14px 14px' }}
            onClick={() =>
              onOpenLightbox(
                PHOTOS.coupleSelfie,
                'Forever grateful that life brought me to you.',
              )
            }
            aria-label="View our couple photograph full size"
          >
            <div className="finale__photo-frame">
              <img
                src={PHOTOS.coupleSelfie.src}
                alt={PHOTOS.coupleSelfie.alt}
                className="finale__photo-img"
                style={{ objectPosition: PHOTOS.coupleSelfie.position }}
                loading="lazy"
                decoding="async"
              />
            </div>
            <span className="photo-hint" aria-hidden="true">
              <Maximize2 size={14} />
            </span>
          </button>
        </div>

        <p className="finale__gratitude">
          Forever grateful that life brought me to you. ❤️
        </p>

        <p className="finale__signoff">Happy Birthday, My Love!</p>

        <button type="button" className="finale__replay" onClick={onReplay}>
          <ArrowUp size={14} aria-hidden="true" />
          <span>Relive Our Story</span>
        </button>

        <p className="finale__footer-note">Handcrafted with love · Just for you</p>
      </div>
    </section>
  );
}
