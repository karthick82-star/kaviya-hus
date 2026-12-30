import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Compass, Maximize2 } from 'lucide-react';
import { LOVE_STORY_CHAPTERS } from '../data/loveStory';
import ParticleCanvas from './ParticleCanvas';

gsap.registerPlugin(ScrollTrigger);

const COUPLE_HEART_PALETTE = ['#E8A1B0', '#F2CAD3', '#D8B477'];

export default function LoveStorySection({ onOpenLightbox }) {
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
        if (reduced) return;

        // Intro reveal
        gsap.from(section.querySelectorAll('.story__intro > *'), {
          y: 28,
          autoAlpha: 0,
          duration: 0.95,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section.querySelector('.story__intro'),
            start: 'top 82%',
            once: true,
          },
        });

        // Chapter I — Holding Hands: slow zoom + soft glow + text reveal
        const hands = section.querySelector('#chapter-hands');
        if (hands) {
          gsap.from(hands.querySelector('.hands-frame'), {
            y: 44,
            autoAlpha: 0,
            duration: 1.15,
            ease: 'power3.out',
            scrollTrigger: { trigger: hands, start: 'top 80%', once: true },
          });
          gsap.fromTo(
            hands.querySelector('.hands-img'),
            { scale: 1.14 },
            {
              scale: 1.0,
              ease: 'none',
              scrollTrigger: {
                trigger: hands,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.9,
              },
            },
          );
          gsap.fromTo(
            hands.querySelector('.hands-glow'),
            { opacity: 0.35, scale: 0.85 },
            {
              opacity: 0.9,
              scale: 1.12,
              ease: 'none',
              scrollTrigger: {
                trigger: hands,
                start: 'top bottom',
                end: 'center center',
                scrub: 1,
              },
            },
          );
          gsap.from(hands.querySelectorAll('.chapter__copy > *'), {
            y: 26,
            autoAlpha: 0,
            duration: 0.9,
            stagger: 0.13,
            ease: 'power3.out',
            scrollTrigger: { trigger: hands.querySelector('.chapter__copy'), start: 'top 82%', once: true },
          });
        }

        // Chapter II — His Portrait: editorial reveal + vertical parallax
        const portrait = section.querySelector('#chapter-portrait');
        if (portrait) {
          gsap.from(portrait.querySelector('.editorial-viewport'), {
            clipPath: 'inset(100% 0% 0% 0%)',
            autoAlpha: 0,
            duration: 1.25,
            ease: 'power3.inOut',
            scrollTrigger: { trigger: portrait, start: 'top 78%', once: true },
          });
          gsap.from(portrait.querySelector('.editorial-backdrop'), {
            x: -24,
            y: -24,
            autoAlpha: 0,
            duration: 1.1,
            ease: 'power3.out',
            scrollTrigger: { trigger: portrait, start: 'top 78%', once: true },
          });
          gsap.fromTo(
            portrait.querySelector('.editorial-img'),
            { yPercent: -6 },
            {
              yPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: portrait,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          );
          gsap.from(portrait.querySelectorAll('.chapter__copy > *'), {
            y: 26,
            autoAlpha: 0,
            duration: 0.9,
            stagger: 0.13,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: portrait.querySelector('.chapter__copy'),
              start: 'top 82%',
              once: true,
            },
          });
        }

        // Chapter III — Couple Selfie: emotional centerpiece smooth expansion
        const couple = section.querySelector('#chapter-couple');
        if (couple) {
          gsap.fromTo(
            couple.querySelector('.couple-frame'),
            { scale: 0.88, y: 28 },
            {
              scale: 1.03,
              y: 0,
              ease: 'power1.out',
              scrollTrigger: {
                trigger: couple,
                start: 'top 85%',
                end: 'center center',
                scrub: 0.9,
              },
            },
          );
          gsap.from(couple.querySelectorAll('.couple-copy > *'), {
            y: 24,
            autoAlpha: 0,
            duration: 0.95,
            stagger: 0.14,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: couple.querySelector('.couple-copy'),
              start: 'top 88%',
              once: true,
            },
          });
        }

        // Chapter IV — Bike Ride: horizontal cinematic reveal
        const ride = section.querySelector('#chapter-ride');
        if (ride) {
          gsap.from(ride.querySelector('.ride-viewport'), {
            clipPath: 'inset(0% 100% 0% 0%)',
            duration: 1.35,
            ease: 'power3.inOut',
            scrollTrigger: { trigger: ride, start: 'top 78%', once: true },
          });
          gsap.fromTo(
            ride.querySelector('.ride-img'),
            { scale: 1.09, xPercent: -3 },
            {
              scale: 1,
              xPercent: 2,
              ease: 'none',
              scrollTrigger: {
                trigger: ride,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.85,
              },
            },
          );
          gsap.from(ride.querySelectorAll('.chapter__copy > *'), {
            x: 28,
            autoAlpha: 0,
            duration: 0.95,
            stagger: 0.13,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: ride.querySelector('.chapter__copy'),
              start: 'top 82%',
              once: true,
            },
          });
        }
      },
    );

    return () => mm.revert();
  }, []);

  const [handsCh, portraitCh, coupleCh, rideCh] = LOVE_STORY_CHAPTERS;

  return (
    <section ref={sectionRef} id="love-story" className="story" aria-label="Our love story">
      <div className="story__intro">
        <span className="eyebrow-label eyebrow-label--dark">Our Real Memories</span>
        <h2 className="story__heading">
          Moments That <em>Stay Forever</em>
        </h2>
        <div className="gold-divider gold-divider--dark" aria-hidden="true">
          <span className="gold-diamond" />
        </div>
        <p className="story__lead">
          Four frames from our real life — each one holding a piece of the love, calm, and joy you
          bring into every single day.
        </p>
      </div>

      <div className="story__chapters">
        {/* CHAPTER I — HOLDING HANDS */}
        <article id={handsCh.id} className="chapter chapter--hands">
          <div className="chapter__visual">
            <div className="hands-frame">
              <div className="hands-glow" aria-hidden="true" />
              <button
                type="button"
                className="photo-btn"
                style={{ width: '100%', height: '100%', borderRadius: '10px', zIndex: 1 }}
                onClick={() => onOpenLightbox(handsCh.photo, handsCh.caption)}
                aria-label="View holding hands photograph full size"
              >
                <div className="hands-viewport">
                  <img
                    src={handsCh.photo.src}
                    alt={handsCh.photo.alt}
                    className="hands-img"
                    style={{ objectPosition: handsCh.photo.position }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <span className="photo-hint" aria-hidden="true">
                  <Maximize2 size={14} />
                </span>
              </button>
            </div>
          </div>

          <div className="chapter__copy">
            <div className="chapter__meta">
              <span className="chapter__numeral">{handsCh.numeral}</span>
              <span className="chapter__line" aria-hidden="true" />
              <span className="chapter__eyebrow">{handsCh.eyebrow}</span>
            </div>
            <h3 className="chapter__title">{handsCh.title}</h3>
            <p className="chapter__caption">&ldquo;{handsCh.caption}&rdquo;</p>
            <p className="chapter__subnote">{handsCh.subnote}</p>
          </div>
        </article>

        {/* CHAPTER II — HIS PORTRAIT */}
        <article id={portraitCh.id} className="chapter chapter--portrait">
          <div className="chapter__visual">
            <div className="editorial-frame">
              <div className="editorial-backdrop" aria-hidden="true" />
              <button
                type="button"
                className="photo-btn"
                style={{ width: '100%', height: '100%', borderRadius: '6px', zIndex: 1 }}
                onClick={() => onOpenLightbox(portraitCh.photo, portraitCh.caption)}
                aria-label="View portrait photograph full size"
              >
                <div className="editorial-viewport">
                  <img
                    src={portraitCh.photo.src}
                    alt={portraitCh.photo.alt}
                    className="editorial-img"
                    style={{ objectPosition: portraitCh.photo.position }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <span className="photo-hint" aria-hidden="true">
                  <Maximize2 size={14} />
                </span>
              </button>
              <span className="editorial-tag">The Birthday Star</span>
            </div>
          </div>

          <div className="chapter__copy">
            <div className="chapter__meta">
              <span className="chapter__numeral">{portraitCh.numeral}</span>
              <span className="chapter__line" aria-hidden="true" />
              <span className="chapter__eyebrow">{portraitCh.eyebrow}</span>
            </div>
            <h3 className="chapter__title">{portraitCh.title}</h3>
            <p className="chapter__caption">&ldquo;{portraitCh.caption}&rdquo;</p>
            <p className="chapter__subnote">{portraitCh.subnote}</p>
          </div>
        </article>

        {/* CHAPTER III — OUR COUPLE SELFIE (EMOTIONAL CENTREPIECE) */}
        <article id={coupleCh.id} className="chapter chapter--couple">
          <div className="couple-hearts" aria-hidden="true">
            <ParticleCanvas
              count={28}
              mode="mixed"
              palette={COUPLE_HEART_PALETTE}
              driftSpeed={0.72}
            />
          </div>
          <div className="couple-aura" aria-hidden="true" />

          <div className="couple-stage">
            <div className="chapter__meta">
              <span className="chapter__numeral">{coupleCh.numeral}</span>
              <span className="chapter__line" aria-hidden="true" />
              <span className="chapter__eyebrow">{coupleCh.eyebrow}</span>
            </div>
            <h3 className="chapter__title">{coupleCh.title}</h3>

            <div className="couple-frame">
              <button
                type="button"
                className="photo-btn"
                style={{ width: '100%', height: '100%', borderRadius: '14px' }}
                onClick={() => onOpenLightbox(coupleCh.photo, coupleCh.caption)}
                aria-label="View couple selfie full size"
              >
                <div className="couple-viewport">
                  <img
                    src={coupleCh.photo.src}
                    alt={coupleCh.photo.alt}
                    className="couple-img"
                    style={{ objectPosition: coupleCh.photo.position }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <span className="photo-hint" aria-hidden="true">
                  <Maximize2 size={14} />
                </span>
              </button>
            </div>

            <div className="couple-copy">
              <p className="chapter__caption">&ldquo;{coupleCh.caption}&rdquo;</p>
              <p className="chapter__subnote">{coupleCh.subnote}</p>
            </div>
          </div>
        </article>

        {/* CHAPTER IV — OUR BIKE RIDE */}
        <article id={rideCh.id} className="chapter chapter--ride">
          <div className="chapter__visual">
            <div className="ride-frame">
              <button
                type="button"
                className="photo-btn"
                style={{ width: '100%', height: '100%', borderRadius: '10px' }}
                onClick={() => onOpenLightbox(rideCh.photo, rideCh.caption)}
                aria-label="View bike ride photograph full size"
              >
                <div className="ride-viewport">
                  <img
                    src={rideCh.photo.src}
                    alt={rideCh.photo.alt}
                    className="ride-img"
                    style={{ objectPosition: rideCh.photo.position }}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                <span className="ride-route-badge">
                  <Compass size={12} aria-hidden="true" />
                  Us in the Mirror
                </span>
                <span className="photo-hint" aria-hidden="true">
                  <Maximize2 size={14} />
                </span>
              </button>
            </div>
          </div>

          <div className="chapter__copy">
            <div className="chapter__meta">
              <span className="chapter__numeral">{rideCh.numeral}</span>
              <span className="chapter__line" aria-hidden="true" />
              <span className="chapter__eyebrow">{rideCh.eyebrow}</span>
            </div>
            <h3 className="chapter__title">{rideCh.title}</h3>
            <p className="chapter__caption">&ldquo;{rideCh.caption}&rdquo;</p>
            <p className="chapter__subnote">{rideCh.subnote}</p>
            <div className="chapter__road-line" aria-hidden="true">
              <Compass size={14} color="#D8B477" />
              <span />
              <span>Always forward</span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
