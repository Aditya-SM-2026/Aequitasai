import { useReducedMotion } from 'framer-motion';

const ProductHeroVideo = ({ src, poster, overlayClassName = '' }) => {
  const reduceMotion = useReducedMotion();

  if (reduceMotion) {
    return (
      <div
        className="product-hero-video-fallback"
        style={{ backgroundImage: `url(${poster})` }}
        aria-hidden="true"
      />
    );
  }

  return (
    <>
      <video
        className="product-hero-background-video"
        src={src}
        poster={poster}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        tabIndex={-1}
      />
      <div className={`product-hero-video-overlay ${overlayClassName}`} aria-hidden="true" />
    </>
  );
};

export default ProductHeroVideo;
