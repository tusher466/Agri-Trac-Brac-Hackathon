/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html","./src/**/*.{js,ts,jsx,tsx}"],
  theme:{
    extend:{
      colors:{ bg:"var(--bg)", surface:"var(--surface)", surface2:"var(--surface-2)", ink:"var(--ink)", muted:"var(--muted)", border:"var(--border)", primary:"var(--primary)", primaryDeep:"var(--primary-deep)", harvest:"var(--harvest)", sky:"var(--sky)", glut:"var(--glut)", growth:"var(--growth)", ai:"var(--ai)" },
      borderRadius:{ sm:"8px", md:"12px", lg:"16px", xl:"24px" },
      fontFamily:{ display:["Bricolage Grotesque","sans-serif"], ui:["Manrope","Hind Siliguri","sans-serif"], mono:["JetBrains Mono","monospace"], bangla:["Hind Siliguri","Anek Bangla","sans-serif"] },
      boxShadow:{ soft:"0 12px 40px -16px rgba(14,59,38,.30)", glass:"0 8px 32px rgba(14,59,38,.18)" },
      keyframes:{ drift:{"0%,100%":{transform:"translate(0,0)"},"50%":{transform:"translate(-10px, 6px)"}}, pulseRing:{"0%":{transform:"scale(0.8)",opacity:"0.8"},"100%":{transform:"scale(1.8)",opacity:"0"}} },
      animation:{ drift:"drift 18s ease-in-out infinite", pulseRing:"pulseRing 2s cubic-bezier(0.455, 0.03, 0.515, 0.955) infinite" }
    }
  },
  plugins:[]
}
