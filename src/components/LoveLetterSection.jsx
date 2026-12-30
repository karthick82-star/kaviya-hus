import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Heart, MailOpen, RotateCcw } from 'lucide-react';
import { LOVE_LETTER } from '../data/loveStory';
import ParticleCanvas from './ParticleCanvas';

gsap.registerPlugin(ScrollTrigger);

const LETTER_PALETTE = ['#D8B477', '#E8A1B0', '#4A102A'];

export default function LoveLetterSection() {
  const sectionRef = useRef(null);
  const envelopeRef = useRef(null);
  const cardRef = useRef(null);
  const isAnimatingRef = useRef(false);

  const [isOpen, setIsOpen] = useState(false);
  const [showCard, setShowCard] = useState(false);

  // Scroll-in entrance for the heading and envelope
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from(section.querySelectorAll('.letter-intro > *'), {
        y: 26,
        autoAlpha: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 78%',
          once: true,
        },
      });

      gsap.from(section.querySelector('.envelope-stage'), {
        y: 36,
        autoAlpha: 0,
        duration: 1.05,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: section.querySelector('.envelope-stage'),
          start: 'top 82%',
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  // Animate letter unfolding and handwritten text reveal whenever showCard becomes true
  useLayoutEffect(() => {
    if (!showCard || !cardRef.current) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      isAnimatingRef.current = false;
      return;
    }

    const ctx = gsap.context(() => {
      const card = cardRef.current;
      const lines = card.querySelectorAll('.letter-reveal');

      gsap.set(card, { autoAlpha: 0, y: 28, scaleY: 0.72, transformOrigin: 'top center' });
      gsap.set(lines, { autoAlpha: 0, y: 12 });

      const tl = gsap.timeline({
        onComplete: () => {
          isAnimatingRef.current = false;
        },
      });

      tl.to(card, {
        autoAlpha: 1,
        y: 0,
        scaleY: 1,
        duration: 0.95,
        ease: 'power3.out',
      }).to(
        lines,
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.75,
          stagger: 0.34,
          ease: 'power2.out',
        },
        '-=0.3',
      );
    }, cardRef);

    return () => ctx.revert();
  }, [showCard]);

  const handleOpenEnvelope = () => {
    if (isOpen || isAnimatingRef.current) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setIsOpen(true);
      setShowCard(true);
      return;
    }

    isAnimatingRef.current = true;
    const env = envelopeRef.current;
    if (!env) return;

    const seal = env.querySelector('.envelope-wax-seal');
    const flap = env.querySelector('.envelope-flap');
    const peek = env.querySelector('.envelope-card-peek');

    const tl = gsap.timeline();

    // Ensure dead-center scaling in every browser regardless of CSS translate
    gsap.set(seal, { xPercent: -50, yPercent: -50, transformOrigin: 'center center' });

    // 1. Wax seal gently breaks/fades
    tl.to(seal, {
      scale: 1.25,
      autoAlpha: 0,
      duration: 0.38,
      ease: 'power2.in',
    })
      // 2. Envelope flap opens smoothly in 3D
      .to(
        flap,
        {
          rotateX: 175,
          duration: 0.78,
          ease: 'power2.inOut',
        },
        '-=0.05',
      )
      .set(flap, { zIndex: 1 })
      // 3. Letter slides gracefully up out of the envelope
      .to(
        peek,
        {
          y: window.innerWidth < 480 ? -70 : -95,
          duration: 0.72,
          ease: 'power3.out',
        },
        '-=0.18',
      )
      // 4. Transition smoothly to full unfolded handwritten letter card
      .to(env, {
        autoAlpha: 0,
        scale: 0.92,
        y: 18,
        duration: 0.45,
        ease: 'power2.in',
        onComplete: () => {
          setIsOpen(true);
          setShowCard(true);
        },
      });
  };

  const handleCloseLetter = () => {
    if (isAnimatingRef.current) return;
    setShowCard(false);
    setIsOpen(false);
  };

  return (
    <section
      ref={sectionRef}
      id="love-letter"
      className="letter-section"
      aria-label="Interactive love letter"
    >
      <div className="letter-sparkles" aria-hidden="true">
        <ParticleCanvas
          count={isOpen ? 36 : 16}
          mode={isOpen ? 'mixed' : 'sparkles'}
          palette={LETTER_PALETTE}
          driftSpeed={isOpen ? 0.85 : 0.45}
        />
      </div>

      <div className="letter-intro" style={{ position: 'relative', zIndex: 2 }}>
        <span className="eyebrow-label eyebrow-label--dark">Interactive Keepsake</span>
        <h2 className="letter-section__heading">A Little Letter For You 💌</h2>
        <p className="letter-section__prompt">
          {showCard
            ? 'Every word written straight from my heart.'
            : 'Tap the wax seal to open your letter.'}
        </p>
      </div>

      <div className="envelope-stage">
        {!showCard ? (
          <>
            <button
              ref={envelopeRef}
              type="button"
              className={`envelope-wrapper ${isOpen ? 'is-open' : ''}`}
              onClick={handleOpenEnvelope}
              aria-label="Open love letter envelope"
            >
              <span className="envelope-shadow" aria-hidden="true" />
              <span className="envelope-back" aria-hidden="true" />

              <span className="envelope-card-peek" aria-hidden="true">
                <span className="envelope-card-peek__line">{LOVE_LETTER.salutation}</span>
              </span>

              <span className="envelope-front-left" aria-hidden="true" />
              <span className="envelope-front-right" aria-hidden="true" />
              <span className="envelope-front-bottom" aria-hidden="true" />
              <span className="envelope-gold-trim" aria-hidden="true" />

              <span className="envelope-flap" aria-hidden="true">
                <span className="envelope-flap__shape" style={{ display: 'block' }} />
              </span>

              <span className="envelope-wax-seal" aria-hidden="true">
                <Heart size={22} fill="#4A102A" stroke="#4A102A" />
              </span>
            </button>

            <p className="envelope-tap-hint">
              <MailOpen
                size={13}
                style={{ display: 'inline', verticalAlign: '-2px', marginRight: '6px' }}
                aria-hidden="true"
              />
              Click to break the seal
            </p>
          </>
        ) : (
          <>
            <article ref={cardRef} className="letter-card" aria-live="polite">
              <div className="letter-card__stamp">
                <span>Private · For My Husband</span>
                <Heart size={14} fill="#D8B477" color="#D8B477" aria-hidden="true" />
              </div>

              <h3 className="letter-card__salutation letter-reveal">{LOVE_LETTER.salutation}</h3>

              {LOVE_LETTER.lines.map((line, i) => (
                <p key={i} className="letter-card__line letter-reveal">
                  {line}
                </p>
              ))}

              <div className="letter-card__signoff letter-reveal">
                <p className="letter-card__closing">{LOVE_LETTER.closing}</p>
                <p className="letter-card__signature">{LOVE_LETTER.signature}</p>
              </div>
            </article>

            <button
              type="button"
              className="letter-toggle-btn"
              onClick={handleCloseLetter}
            >
              <RotateCcw size={13} aria-hidden="true" />
              Fold &amp; Replay Envelope
            </button>
          </>
        )}
      </div>
    </section>
  );
}
