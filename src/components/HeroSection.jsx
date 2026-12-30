import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, Maximize2 } from 'lucide-react';
import { PHOTOS } from '../data/loveStory';
import ParticleCanvas from './ParticleCanvas';
import SplitText from './SplitText';

const HERO_PALETTE = ['#D8B477', '#ECD19E', '#E8A1B0', '#FFF9F5'];

export default function HeroSection({ onOpenSurprise, onOpenLightbox }) {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add(
      {
        motion: '(prefers-reduced-motion: no-preference)',
        reduced: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { reduced } = context.conditions;
        const curtain = section.querySelector('.hero__curtain');
        const particles = section.querySelector('.hero__particles');
        const glow = section.querySelector('.hero__ambient-glow');
        const frame = section.querySelector('.hero__corner-frame');
        const eyebrow = section.querySelector('.hero__eyebrow');
        const titleChars = section.querySelectorAll('.hero__title .split-char');
        const rule = section.querySelector('.hero__rule');
        const subtitle = section.querySelector('.hero__subtitle');
        const photoFrame = section.querySelector('.hero__photo-frame');
        const photoImg = section.querySelector('.hero__photo-img');
        const photoTag = section.querySelector('.hero__photo-tag');
        const cta = section.querySelector('.hero__cta');
        const scrollHint = section.querySelector('.hero__scroll-hint');

        if (reduced) {
          gsap.set(curtain, { autoAlpha: 0 });
          gsap.set(
            [particles, glow, frame, eyebrow, titleChars, rule, subtitle, photoFrame, photoTag, cta, scrollHint],
            { autoAlpha: 1, clearProps: 'transform,clipPath,filter' },
          );
          return;
        }

        // Initial dark cinema state
        gsap.set(curtain, { autoAlpha: 1 });
        gsap.set(particles, { autoAlpha: 0 });
        gsap.set(glow, { autoAlpha: 0, scale: 0.72 });
        gsap.set(frame, { autoAlpha: 0, scale: 1.03 });
        gsap.set(eyebrow, { autoAlpha: 0, y: 14 });
        gsap.set(titleChars, { autoAlpha: 0, y: 28, filter: 'blur(6px)' });
        gsap.set(rule, { scaleX: 0, transformOrigin: 'center center', autoAlpha: 0 });
        gsap.set(subtitle, { autoAlpha: 0, y: 18 });
        gsap.set(photoFrame, {
          autoAlpha: 0,
          scale: 0.94,
          clipPath: 'inset(100% 0% 0% 0% round 190px 190px 18px 18px)',
        });
        gsap.set(photoImg, { scale: 1.18 });
        gsap.set(photoTag, { autoAlpha: 0, y: 12 });
        gsap.set(cta, { autoAlpha: 0, y: 20 });
        gsap.set(scrollHint, { autoAlpha: 0 });

        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        // 1. Dark opening -> ambient light & sparkles emerge
        tl.to(curtain, { autoAlpha: 0, duration: 1.45, ease: 'power2.inOut' })
          .to(particles, { autoAlpha: 1, duration: 1.6, ease: 'power2.out' }, '-=1.0')
          .to(glow, { autoAlpha: 1, scale: 1, duration: 2.1, ease: 'power2.out' }, '-=1.3')
          .to(frame, { autoAlpha: 1, scale: 1, duration: 1.2, ease: 'power2.out' }, '-=1.4')
          .to(eyebrow, { autoAlpha: 1, y: 0, duration: 0.85 }, '-=0.9')

          // 2. Character-by-character romantic title reveal
          .to(
            titleChars,
            {
              autoAlpha: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.82,
              stagger: 0.042,
              ease: 'power3.out',
            },
            '-=0.35',
          )

          // 3. Romantic rule & subtitle
          .to(rule, { scaleX: 1, autoAlpha: 1, duration: 0.8, ease: 'power2.out' }, '-=0.35')
          .to(subtitle, { autoAlpha: 1, y: 0, duration: 0.95 }, '-=0.45')

          // 4. Slow cinematic couple photo reveal
          .to(
            photoFrame,
            {
              autoAlpha: 1,
              scale: 1,
              clipPath: 'inset(0% 0% 0% 0% round 190px 190px 18px 18px)',
              duration: 1.45,
              ease: 'power3.inOut',
            },
            '-=0.85',
          )
          .to(
            photoImg,
            { scale: 1, duration: 2.2, ease: 'power2.out' },
            '<',
          )
          .to(photoTag, { autoAlpha: 1, y: 0, duration: 0.75 }, '-=0.95')

          // 5. CTA button & delicate scroll hint
          .to(cta, { autoAlpha: 1, y: 0, duration: 0.85, ease: 'back.out(1.4)' }, '-=0.55')
          .to(scrollHint, { autoAlpha: 1, duration: 0.8 }, '-=0.25');

        // Subtle continuous ambient breathing on the golden halo
        gsap.to(glow, {
          scale: 1.08,
          opacity: 0.86,
          duration: 5.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          delay: 2,
        });
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} id="hero" className="hero" aria-label="Birthday introduction">
      <div className="hero__curtain" aria-hidden="true" />
      <div className="hero__ambient-glow" aria-hidden="true" />
      <div className="hero__corner-frame" aria-hidden="true" />

      <div className="hero__particles" style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 2 }}>
        <ParticleCanvas count={52} mode="sparkles" palette={HERO_PALETTE} driftSpeed={0.9} />
      </div>

      <div className="hero__content">
        <div className="hero__copy">
          <p className="hero__eyebrow">A Birthday Love Story</p>

          <h1 className="hero__title">
            <SplitText text="To My" />
            <br />
            <span className="hero__title-em">
              <SplitText text="Favourite Person..." />
            </span>
          </h1>

          <div className="hero__rule" aria-hidden="true" />

          <p className="hero__subtitle">Every beautiful memory begins with you.</p>

          <button type="button" className="hero__cta" onClick={onOpenSurprise}>
            <span>Open Your Birthday Surprise ❤️</span>
            <ArrowDown size={16} aria-hidden="true" />
          </button>
        </div>

        <div className="hero__media">
          <div className="hero__photo-frame">
            <button
              type="button"
              className="photo-btn"
              style={{ width: '100%', height: '100%', borderRadius: '182px 182px 12px 12px' }}
              onClick={() =>
                onOpenLightbox(
                  PHOTOS.coupleSelfie,
                  'Every beautiful memory begins with you.',
                )
              }
              aria-label="View full couple photograph"
            >
              <div className="hero__photo-inner">
                <img
                  src={PHOTOS.coupleSelfie.src}
                  alt={PHOTOS.coupleSelfie.alt}
                  className="hero__photo-img"
                  style={{ objectPosition: PHOTOS.coupleSelfie.position }}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                />
              </div>
              <span className="photo-hint" aria-hidden="true">
                <Maximize2 size={14} />
              </span>
            </button>
            <span className="hero__photo-tag">Always &amp; Forever</span>
          </div>
        </div>
      </div>

      <div className="hero__scroll-hint" aria-hidden="true">
        <span>Scroll</span>
        <span className="hero__scroll-line" />
      </div>
    </section>
  );
}
