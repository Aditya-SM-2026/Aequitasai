import { useEffect, useRef, useState } from 'react';

/**
 * Types out `text` character by character. Returns the partial string and a
 * `done` flag. Respects prefers-reduced-motion by rendering the full text
 * instantly. `key` restarts the animation whenever it changes.
 */
export function useTypewriter(text, { speed = 18, startDelay = 120, key = text } = {}) {
  const [output, setOutput] = useState('');
  const [done, setDone] = useState(false);
  const frame = useRef(null);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setOutput(text);
      setDone(true);
      return undefined;
    }

    setOutput('');
    setDone(false);
    let i = 0;
    let startedAt = null;

    const tick = (now) => {
      if (startedAt === null) startedAt = now;
      if (now - startedAt < startDelay) {
        frame.current = requestAnimationFrame(tick);
        return;
      }
      const target = Math.floor((now - startedAt - startDelay) / speed);
      if (target >= i) {
        i = Math.min(target + 1, text.length);
        setOutput(text.slice(0, i));
      }
      if (i < text.length) {
        frame.current = requestAnimationFrame(tick);
      } else {
        setDone(true);
      }
    };

    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, speed, startDelay]);

  return { output, done };
}
