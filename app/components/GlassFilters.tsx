// Core of the liquid glass: a single SVG displacement filter.
// backdrop-filter: url(#liquid-glass) refracts whatever sits behind the glass (best in Chromium).
// feTurbulence makes soft noise → used as the displacement source for feDisplacementMap → warps the backdrop.
export default function GlassFilters() {
  return (
    <svg aria-hidden="true" width="0" height="0" style={{ position: "absolute" }}>
      <defs>
        <filter
          id="liquid-glass"
          x="-20%"
          y="-20%"
          width="140%"
          height="140%"
          colorInterpolationFilters="sRGB"
        >
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.009 0.009"
            numOctaves={2}
            seed={14}
            result="turb"
          />
          <feGaussianBlur in="turb" stdDeviation="1.1" result="turbBlur" />
          <feDisplacementMap
            in="SourceGraphic"
            in2="turbBlur"
            scale={30}
            xChannelSelector="R"
            yChannelSelector="G"
          />
        </filter>
      </defs>
    </svg>
  );
}
