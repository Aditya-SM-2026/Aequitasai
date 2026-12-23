import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/** Background video that only plays while on screen, with a pause control. */
const HeroVideo = ({ src, poster }) => {
  const videoRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video || reduceMotion) return undefined;
    if (paused) {
      video.pause();
      return undefined;
    }

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    observer.observe(video);
    return () => observer.disconnect();
  }, [paused, reduceMotion]);

  if (reduceMotion) {
    return <img className="hero-background-video" src={poster} alt="" />;
  }

  return (
    <>
      <video
        ref={videoRef}
        className="hero-background-video"
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      />
      <button type="button" className="hero-video-toggle" onClick={() => setPaused((value) => !value)}>
        {paused ? 'Play video' : 'Pause video'}
      </button>
    </>
  );
};

export default HeroVideo;
