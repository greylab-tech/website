const logos = [
  { src: "/images/brand-strip/loam-lilt.webp", width: 80, height: 54 },
  { src: "/images/brand-strip/elvaru.webp", width: 108, height: 19 },
  { src: "/images/brand-strip/neravale.webp", width: 126, height: 29 },
  { src: "/images/brand-strip/bravokin.webp", width: 145, height: 21 },
];

export function BrandStrip() {
  return (
    <div className="brand-strip" aria-hidden="true">
      <div className="brand-strip__row">
        {logos.map(({ src, width, height }) => (
          <div key={src} className="brand-strip__cell">
            <img src={src} alt="" width={width} height={height} />
          </div>
        ))}
      </div>
    </div>
  );
}
