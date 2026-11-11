type StickerProps = {
  src: string;
  bounds: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotate?: number;
};

// The source PNGs have transparent margins. Use their artwork bounds to place
// the visible stickers without changing the original image files.
function Sticker({ src, bounds, x, y, width, height, rotate = 0 }: StickerProps) {
  return (
    <g transform={`rotate(${rotate} ${x + width / 2} ${y + height / 2})`}>
      <svg x={x} y={y} width={width} height={height} viewBox={bounds}>
        <image href={src} width="500" height="500" />
      </svg>
    </g>
  );
}

export default function HomeDecorations() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute right-[2%] top-1/2 z-0 w-[45%] -translate-y-[45%] md:w-[58%]">
      <svg viewBox="0 0 800 650" fill="none" className="h-auto w-full" focusable="false">
        <image href="/3b9eb6a1-de23-48c6-b224-774795f43d3d.png" x={167} y={148} width={456} height={384} preserveAspectRatio="xMidYMid meet" />

        <Sticker src="/green ping.png" bounds="121 127 237 200" x={256.5} y={84.7} width={65} height={65} rotate={-20} />
        <Sticker src="/green star.png" bounds="139 135 236 214" x={184.1} y={323.9} width={45} height={41} rotate={12} />
        <Sticker src="/long green.png" bounds="95 48 311 347" x={499.1} y={91} width={23} height={26} rotate={35} />
        <Sticker src="/blue bling.png" bounds="166 85 135 317" x={562.7} y={128.5} width={35} height={83} />
        <Sticker src="/green paw.png" bounds="76 96 341 328" x={585} y={212.7} width={76} height={73} rotate={-10} />
        <Sticker src="/long blue.png" bounds="115 146 271 208" x={133.1} y={283.1} width={43} height={33} rotate={-80} />
        <Sticker src="/blue paw.png" bounds="76 96 341 328" x={123.2} y={505.3} width={70} height={67} rotate={-20} />
        <Sticker src="/bone.png" bounds="76 132 309 235" x={445.2} y={538.6} width={82} height={62} rotate={-28} />
        <Sticker src="/long blue.png" bounds="115 146 271 208" x={674.3} y={462} width={47} height={36} />

        {/* Small fashion and measuring motifs from the draft. */}
        <g transform="translate(156.3 150.4) rotate(-10 65 60)">
          <path d="M40 8 17 17 0 43 23 61 37 47 37 116 111 116 111 47 124 57 139 31 111 10 92 4C87 28 57 31 51 6Z" fill="#fcca59" />
          <path d="m75 36 8 16 18 3-13 13 3 18-16-9-16 9 3-18-13-13 18-3Z" fill="#FFFBEB" />
        </g>
        <path transform="translate(10.6 60.8)" d="m337 15 8 8 12-3-3 13 10 6-12 6-1 13-11-8-12 5 1-14-9-7 12-5Z" fill="#99B7F3" />
        <g fill="#FCCA59">
          <path transform="translate(71.6 -27.4)" d="M37 435c-3 24-5 31-15 43 11 8 14 18 15 39 4-25 6-33 15-45-9-8-12-18-15-37Z" stroke="#FCCA59" strokeWidth="5" strokeLinejoin="round" />
          <path transform="translate(-75 -14)" d="m764 245 7 10 13-3-3 12 12 8-14 4-2 12-10-8-12 4 2-13-8-8 12-4Z" />
          <path transform="translate(-67.4 -12)" d="M733 382c-15 3-18 17-10 28 5 8 14 11 24 7-13-6-17-19-14-35Z" />
        </g>
        <path transform="translate(71.6 -27.4)" d="m35 459-3 16 7 5" stroke="#FFFBEB" strokeWidth="3" strokeLinecap="round" />
        <g transform="translate(601.6 512) rotate(8 60 35)">
          <path d="M5 22v37c0 22 52 25 78 15 21-8 31-7 45 0V47c-19-11-40-5-58 0L47 35Z" fill="#fcca59" />
          <ellipse cx="38" cy="22" rx="34" ry="22" fill="#FCCA59" stroke="#1E1E1E" strokeOpacity="0.35" strokeWidth="1.5" />
          <path d="M60 22c0-19-46-20-47 0-1 15 36 19 37 5 1-10-22-14-23-4 0 4 9 5 11 2" stroke="#FFFBEB" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M11 46v12m9-8v7m11-5v12m11-10v7m12-7v12m11-13v7m12-11v12m11-16v7m12-9v12m11-10v7m11-5v12" stroke="#1e1e1e" strokeWidth="2" />
          <g fill="#1e1e1e" fontSize="10" style={{ fontFamily: "var(--font-baloo2), sans-serif" }} textAnchor="middle">
            <text x="17" y="70">1</text><text x="41" y="74">2</text><text x="66" y="73">3</text><text x="91" y="68">4</text><text x="116" y="70">5</text>
          </g>
          <path d="m128 47 7 5v28l-7-6Z" fill="#99B7F3" />
        </g>
      </svg>
    </div>
  );
}
