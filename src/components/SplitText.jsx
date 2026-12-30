/**
 * Accessible character-splitting component for cinematic GSAP reveals.
 * Each character renders in a `.split-char` span while preserving full
 * screen-reader text via aria-label on the wrapper.
 */
export default function SplitText({ text, className = '', charClass = 'split-char' }) {
  const words = text.split(' ');

  return (
    <span className={className} aria-label={text}>
      {words.map((word, wIdx) => (
        <span
          key={`${word}-${wIdx}`}
          aria-hidden="true"
          style={{ display: 'inline-block', whiteSpace: 'nowrap' }}
        >
          {Array.from(word).map((char, cIdx) => (
            <span key={cIdx} className={charClass}>
              {char}
            </span>
          ))}
          {wIdx < words.length - 1 && <span className="split-space">&nbsp;</span>}
        </span>
      ))}
    </span>
  );
}
