/**
 * Product visuals use real workspace screenshots so each product is represented
 * by the actual interface.
 */

const Frame = ({ children, accentVar, tint }) => (
  <div className="relative overflow-hidden rounded-2xl border border-border bg-surface" style={{ perspective: 1200 }}>
    <div className="pointer-events-none absolute -right-16 -top-16 h-52 w-52 rounded-full opacity-25 blur-3xl" style={{ background: tint || accentVar }} />
    <div className="relative aspect-[4/3]">
      {children}
    </div>
  </div>
);

/* ---------------- UtiliQ: agent executes across the lifecycle -------------- */
const UtiliqScene = ({ accentVar }) => (
  <Frame accentVar={accentVar}>
    <div className="product-scene-screenshot product-scene-screenshot-utiliq" role="img" aria-label="UtiliQ project workspace screenshot" />
  </Frame>
);

const AlitaScene = ({ accentVar }) => (
  <Frame accentVar={accentVar}>
    <div className="product-scene-screenshot product-scene-screenshot-alita" role="img" aria-label="ALITA test automation overview screenshot" />
  </Frame>
);

/* ---------------- LISA: case vault, scan & extract ---------------------- */
const LisaScene = ({ accentVar }) => (
  <Frame accentVar={accentVar}>
    <div className="product-scene-screenshot product-scene-screenshot-lisa" role="img" aria-label="LISA legal assistant workspace screenshot" />
  </Frame>
);

const SCENES = { utiliq: UtiliqScene, alita: AlitaScene, lisa: LisaScene };

const ProductScene = ({ id, accentVar }) => {
  const Scene = SCENES[id];
  return Scene ? <Scene accentVar={accentVar} /> : null;
};

export default ProductScene;
