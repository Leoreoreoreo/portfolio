// 真·液态玻璃的核心：一个 SVG 位移滤镜。
// 通过 backdrop-filter: url(#liquid-glass) 折射玻璃背后的内容（Chromium 渲染最佳）。
// feTurbulence 生成柔和噪声 → 作为 feDisplacementMap 的位移源 → 扭曲背景像素。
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
