type ArtworkProps = {
  src: string;
  bounds: string;
  className: string;
};

export function AboutImageFilters() {
  return (
    <svg aria-hidden="true" focusable="false" width="0" height="0" style={{ position: "absolute", pointerEvents: "none" }}>
      <defs>
        <filter id="about-image-sharpen" colorInterpolationFilters="sRGB" x="-5%" y="-5%" width="110%" height="110%">
          <feConvolveMatrix
            order="3"
            kernelMatrix="-0.06 -0.06 -0.06 -0.06 1.48 -0.06 -0.06 -0.06 -0.06"
            divisor="1"
            preserveAlpha="true"
            edgeMode="duplicate"
          />
        </filter>
      </defs>
    </svg>
  );
}

// Crop only the SVG viewport so the original transparent PNGs stay intact.
export function AboutArtwork({ src, bounds, className }: ArtworkProps) {
  return (
    <svg aria-hidden="true" focusable="false" viewBox={bounds} className={`pointer-events-none ${className}`}>
      <image href={src} width="500" height="500" filter="url(#about-image-sharpen)" />
    </svg>
  );
}

const pawPositions = [
  [26, 24], [18, 30], [28, 32], [10, 37], [20, 38], [2, 43],
  [12, 44], [4, 51], [84, 42], [75, 48], [84, 50], [75, 55],
  [20, 66], [12, 73], [20, 74], [4, 79], [12, 81], [6, 86],
];

export function AboutHeroPaws() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {pawPositions.map(([left, top], index) => (
        <div key={index} className="absolute w-[6%]" style={{ left: `${left}%`, top: `${top}%`, rotate: `${index % 2 ? -15 : 10}deg` }}>
          <AboutArtwork src="/blue beige paw.png" bounds="79 94 318 312" className="w-full h-auto" />
        </div>
      ))}
    </div>
  );
}

export function AboutMeasuringTape() {
  return (
    <svg aria-hidden="true" focusable="false" viewBox="0 0 140 85" fill="none" className="pointer-events-none absolute -bottom-20 left-[25%] w-20 rotate-[8deg] md:w-24">
      <path d="M5 22v37c0 22 52 25 78 15 21-8 31-7 45 0V47c-19-11-40-5-58 0L47 35Z" fill="#fcca59" />
      <ellipse cx="38" cy="22" rx="34" ry="22" fill="#FCCA59" stroke="#1E1E1E" strokeOpacity="0.35" strokeWidth="1.5" />
      <path d="M60 22c0-19-46-20-47 0-1 15 36 19 37 5 1-10-22-14-23-4 0 4 9 5 11 2" stroke="#FFFBEB" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M11 46v12m9-8v7m11-5v12m11-10v7m12-7v12m11-13v7m12-11v12m11-16v7m12-9v12m11-10v7m11-5v12" stroke="#1e1e1e" strokeWidth="2" />
      <g fill="#1e1e1e" fontSize="10" style={{ fontFamily: "var(--font-baloo2), sans-serif" }} textAnchor="middle">
        <text x="17" y="70">1</text><text x="41" y="74">2</text><text x="66" y="73">3</text><text x="91" y="68">4</text><text x="116" y="70">5</text>
      </g>
      <path d="m128 47 7 5v28l-7-6Z" fill="#99B7F3" />
    </svg>
  );
}
