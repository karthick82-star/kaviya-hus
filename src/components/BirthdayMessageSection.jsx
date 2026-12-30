import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { BIRTHDAY_MESSAGE_PARAGRAPHS } from '../data/loveStory';
import ParticleCanvas from './ParticleCanvas';

gsap.registerPlugin(ScrollTrigger);

const MESSAGE_PALETTE = ['#D8B477', '#ECD19E', '#E8A1B0'];

export default function BirthdayMessageSection() {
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

        // Ambient breathing orbs
        gsap.to(section.querySelector('.message__orb--one'), {
          x: 34,
          y: 26,
          duration: 8.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.to(section.querySelector('.message__orb--two'), {
          x: -28,
          y: -30,
          duration: 9.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });

        // Card & heading entrance
        gsap.from(section.querySelector('.message__inner'), {
          y: 42,
          autoAlpha: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 76%',
            once: true,
          },
        });

        gsap.from(section.querySelectorAll('.message__header > *'), {
          y: 24,
          autoAlpha: 0,
          duration: 0.95,
          stagger: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section.querySelector('.message__header'),
            start: 'top 78%',
            once: true,
          },
        });

        // Poetic slow paragraph-by-paragraph GSAP reveal
        const paras = section.querySelectorAll('.message__para');
        paras.forEach((p, idx) => {
          gsap.from(p, {
            y: 22,
            autoAlpha: 0,
            duration: 0.95,
            delay: idx === 0 ? 0.1 : 0,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: p,
              start: 'top 88%',
              once: true,
            },
          });
        });
      },
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="birthday-message"
      className="message"
      aria-label="Special birthday message"
    >
      <div className="message__orb message__orb--one" aria-hidden="true" />
      <div className="message__orb message__orb--two" aria-hidden="true" />
      <ParticleCanvas count={28} mode="sparkles" palette={MESSAGE_PALETTE} driftSpeed={0.55} />

      <div className="message__inner">
        <div className="message__header">
          <span className="eyebrow-label">From My Heart To Yours</span>
          <h2 className="message__heading">HAPPY BIRTHDAY, MY LOVE ❤️</h2>
          <div className="gold-divider" aria-hidden="true">
            <span className="gold-diamond" />
          </div>
        </div>

        <div className="message__body">
          {BIRTHDAY_MESSAGE_PARAGRAPHS.map((text, idx) => {
            const isLead = idx === 0;
            const isFinal = idx === BIRTHDAY_MESSAGE_PARAGRAPHS.length - 1;
            const classes = [
              'message__para',
              isLead ? 'message__para--lead' : '',
              isFinal ? 'message__para--final' : '',
            ]
              .filter(Boolean)
              .join(' ');
            return (
              <p key={idx} className={classes}>
                {text}
              </p>
            );
          })}
        </div>
      </div>
    </section>
  );
}
