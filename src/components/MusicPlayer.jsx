import { useEffect, useImperativeHandle, useRef, useState, forwardRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

/**
 * Self-contained romantic ambient music engine using the Web Audio API.
 * Plays a gentle, warm felt-piano & soft string-pad progression
 * (Fmaj7 -> Cmaj7 -> Dm7 -> Bbmaj7) with smooth volume fades.
 * Never autoplays until triggered by a real user interaction.
 */
const CHORDS = [
  // Fmaj7
  [174.61, 220.0, 261.63, 329.63, 392.0],
  // Cmaj7
  [130.81, 196.0, 246.94, 293.66, 329.63],
  // Dm7
  [146.83, 220.0, 261.63, 329.63, 349.23],
  // Bbmaj7
  [116.54, 174.61, 220.0, 293.66, 349.23],
];

const MELODY_PHRASES = [
  [523.25, 440.0, 392.0, 523.25],
  [493.88, 392.0, 329.63, 392.0],
  [440.0, 349.23, 329.63, 293.66],
  [349.23, 440.0, 392.0, 349.23],
];

const MusicPlayer = forwardRef(function MusicPlayer(_, ref) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.55);
  const [showSlider, setShowSlider] = useState(false);

  const ctxRef = useRef(null);
  const masterRef = useRef(null);
  const timerRef = useRef(null);
  const stepRef = useRef(0);
  const isPlayingRef = useRef(false);
  const volumeRef = useRef(volume);

  useEffect(() => {
    volumeRef.current = volume;
    if (masterRef.current && ctxRef.current && isPlayingRef.current) {
      const now = ctxRef.current.currentTime;
      masterRef.current.gain.cancelScheduledValues(now);
      masterRef.current.gain.setTargetAtTime(volume * 0.28, now, 0.25);
    }
  }, [volume]);

  const ensureContext = () => {
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      const ctx = new AudioCtx();
      const master = ctx.createGain();
      master.gain.value = 0.0001;

      // Gentle low-pass warmth filter so tones feel like soft felt piano
      const warmth = ctx.createBiquadFilter();
      warmth.type = 'lowpass';
      warmth.frequency.value = 1350;
      warmth.Q.value = 0.6;

      master.connect(warmth);
      warmth.connect(ctx.destination);

      ctxRef.current = ctx;
      masterRef.current = master;
    }
    return ctxRef.current;
  };

  const playPadNote = (ctx, freq, startTime, duration, peakGain) => {
    const osc = ctx.createOscillator();
    const osc2 = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc2.type = 'triangle';
    osc.frequency.setValueAtTime(freq, startTime);
    osc2.frequency.setValueAtTime(freq * 1.002, startTime); // subtle warm chorus

    const osc2Gain = ctx.createGain();
    osc2Gain.gain.value = 0.16;

    osc.connect(gain);
    osc2.connect(osc2Gain);
    osc2Gain.connect(gain);
    gain.connect(masterRef.current);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + duration * 0.26);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.start(startTime);
    osc2.start(startTime);
    osc.stop(startTime + duration + 0.08);
    osc2.stop(startTime + duration + 0.08);
  };

  const playPianoNote = (ctx, freq, startTime, duration, peakGain) => {
    const osc = ctx.createOscillator();
    const harmonic = ctx.createOscillator();
    const gain = ctx.createGain();
    const hGain = ctx.createGain();

    osc.type = 'sine';
    harmonic.type = 'sine';
    osc.frequency.setValueAtTime(freq, startTime);
    harmonic.frequency.setValueAtTime(freq * 2, startTime);
    hGain.gain.value = 0.12;

    osc.connect(gain);
    harmonic.connect(hGain);
    hGain.connect(gain);
    gain.connect(masterRef.current);

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(peakGain, startTime + 0.06);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.start(startTime);
    harmonic.start(startTime);
    osc.stop(startTime + duration + 0.08);
    harmonic.stop(startTime + duration + 0.08);
  };

  const scheduleBar = () => {
    const ctx = ctxRef.current;
    if (!ctx || !isPlayingRef.current) return;

    const barIndex = stepRef.current % CHORDS.length;
    const chord = CHORDS[barIndex];
    const phrase = MELODY_PHRASES[barIndex];
    const now = ctx.currentTime + 0.05;
    const barDuration = 5.4;

    // Warm sustained harmonic bed
    chord.slice(0, 4).forEach((freq, i) => {
      playPadNote(ctx, freq, now + i * 0.08, barDuration + 1.2, 0.12 - i * 0.015);
    });

    // Delicate arpeggiated piano notes
    phrase.forEach((freq, i) => {
      playPianoNote(ctx, freq, now + 0.65 + i * 1.15, 2.7, 0.16);
    });

    // Occasional high bell shimmer
    if (barIndex % 2 === 0) {
      playPianoNote(ctx, chord[4] * 2, now + 3.0, 2.8, 0.065);
    }

    stepRef.current += 1;
  };

  const startMusic = async () => {
    if (isPlayingRef.current) return;
    const ctx = ensureContext();
    if (!ctx) return;

    if (ctx.state === 'suspended') {
      await ctx.resume();
    }

    isPlayingRef.current = true;
    setIsPlaying(true);

    const now = ctx.currentTime;
    masterRef.current.gain.cancelScheduledValues(now);
    masterRef.current.gain.setValueAtTime(Math.max(masterRef.current.gain.value, 0.0001), now);
    masterRef.current.gain.exponentialRampToValueAtTime(
      Math.max(0.01, volumeRef.current * 0.28),
      now + 1.8,
    );

    scheduleBar();
    timerRef.current = window.setInterval(scheduleBar, 5200);
  };

  const stopMusic = () => {
    if (!isPlayingRef.current) return;
    isPlayingRef.current = false;
    setIsPlaying(false);

    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }

    if (ctxRef.current && masterRef.current) {
      const now = ctxRef.current.currentTime;
      masterRef.current.gain.cancelScheduledValues(now);
      masterRef.current.gain.setTargetAtTime(0.0001, now, 0.35);
    }
  };

  const toggleMusic = () => {
    if (isPlayingRef.current) stopMusic();
    else startMusic();
  };

  useImperativeHandle(ref, () => ({
    start: startMusic,
    stop: stopMusic,
    isPlaying: () => isPlayingRef.current,
  }));

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (ctxRef.current) {
        ctxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return (
    <div
      className="music-ctrl"
      onMouseEnter={() => setShowSlider(true)}
      onMouseLeave={() => setShowSlider(false)}
    >
      {showSlider && isPlaying && (
        <div className="music-ctrl__panel">
          <Volume2 size={14} color="#D8B477" aria-hidden="true" />
          <input
            type="range"
            min="0.05"
            max="1"
            step="0.05"
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            aria-label="Music volume"
            className="music-ctrl__slider"
          />
        </div>
      )}

      <button
        type="button"
        onClick={toggleMusic}
        className={`music-ctrl__btn ${isPlaying ? 'is-playing' : ''}`}
        aria-pressed={isPlaying}
        aria-label={isPlaying ? 'Pause romantic music' : 'Play romantic music'}
      >
        <span className="music-bars" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        {isPlaying ? (
          <Volume2 size={14} aria-hidden="true" />
        ) : (
          <VolumeX size={14} aria-hidden="true" />
        )}
        <span className="music-ctrl__label">{isPlaying ? 'Music On' : 'Play Music'}</span>
      </button>
    </div>
  );
});

export default MusicPlayer;
