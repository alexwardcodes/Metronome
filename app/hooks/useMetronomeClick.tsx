import { useEffect, useRef } from "react";

export const useMetronomeClick = (isStarted: boolean, bpm: number) => {
  const audioContext = useRef<AudioContext | null>(null);

  const playClick = () => {
    if (!audioContext.current) {
      audioContext.current = new AudioContext();
    }

    const ctx = audioContext.current;

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "square";
    osc.frequency.value = 1200;

    gain.gain.setValueAtTime(0.15, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.0001,
      ctx.currentTime + 0.02
    );

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.02);
  };

  useEffect(() => {
    if (!isStarted) return;

    const intervalMs = (60 / bpm) * 1000;

    playClick();

    const interval = setInterval(() => {
      playClick();
    }, intervalMs);

    return () => clearInterval(interval);
  }, [isStarted, bpm]);
};