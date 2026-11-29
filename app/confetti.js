'use client';

import { useEffect, useState } from 'react';
import ReactConfetti from 'react-confetti';

export default function Confetti() {
  const [size, setSize] = useState(null);
  const [finished, setFinished] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(true);

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const updateMotion = () => setReducedMotion(motionPreference.matches);
    const updateSize = () => setSize({ width: window.innerWidth, height: window.innerHeight });

    updateMotion();
    updateSize();
    motionPreference.addEventListener('change', updateMotion);
    window.addEventListener('resize', updateSize);
    return () => {
      motionPreference.removeEventListener('change', updateMotion);
      window.removeEventListener('resize', updateSize);
    };
  }, []);

  if (!size || reducedMotion || finished) return null;

  return (
    <ReactConfetti
      {...size}
      className="confetti"
      aria-hidden="true"
      recycle={false}
      numberOfPieces={120}
      colors={['#0969da', '#54aeff', '#1a7f37', '#e3b341', '#f0883e']}
      onConfettiComplete={() => setFinished(true)}
    />
  );
}
