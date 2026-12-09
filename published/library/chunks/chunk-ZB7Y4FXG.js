import{a as w,b as W}from"/remocn/library/chunks/chunk-6YGHI4T2.js";import{a as S,c as x}from"/remocn/library/chunks/chunk-7BI5C53I.js";import{a as h,b as c}from"/remocn/library/chunks/chunk-4L5JLR5V.js";import{d as b}from"/remocn/library/chunks/chunk-RCKRDZ45.js";import{p as m}from"/remocn/library/chunks/chunk-2UHRMXD6.js";import{a as p}from"/remocn/library/chunks/chunk-7MP3QLC7.js";import{b as l}from"/remocn/library/chunks/chunk-W4CUVND5.js";var d=l(p()),s={tileSize:90,waveWidth:.16,lift:2,gap:.12,tint:"#8fb4ff",direction:"ripple"},T={ripple:[0,0],left:[1,0],right:[-1,0],up:[0,-1],down:[0,1]};function q(e){let t=e.replace("#",""),o=t.length===3?t.split("").map(r=>r+r).join(""):t,i=Number.parseInt(o,16);return Number.isNaN(i)?[.56,.71,1]:[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255]}var C=`#version 300 es
precision highp float;

uniform sampler2D u_from;
uniform sampler2D u_to;
uniform float u_progress;
uniform float u_aspect;
uniform vec2 u_grid;
uniform float u_wave;
uniform float u_lift;
uniform float u_gap;
uniform vec3 u_tint;
uniform vec2 u_dir;
uniform float u_radial;

in vec2 v_uv;
out vec4 outColor;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float waveCoord(vec2 p) {
  vec2 off = (p - 0.5) * vec2(u_aspect, 1.0);
  float ring = length(off) / (0.5 * sqrt(u_aspect * u_aspect + 1.0));
  float sweep = clamp(dot(p - 0.5, u_dir) + 0.5, 0.0, 1.0);
  return mix(sweep, ring, u_radial);
}

void main() {
  float front = u_progress * (1.0 + 6.0 * u_wave) - 3.0 * u_wave;

  float selfPass =
    smoothstep(-u_wave * 0.4, u_wave * 0.4, front - waveCoord(v_uv));
  vec4 base = mix(texture(u_from, v_uv), texture(u_to, v_uv), selfPass);

  float edge = 0.5 - u_gap * 0.5;
  vec2 anchor = floor(v_uv * u_grid);

  vec4 face = vec4(0.0);
  float depth = -1.0;

  for (int oy = -1; oy <= 1; oy++) {
    for (int ox = -1; ox <= 1; ox++) {
      vec2 cell = anchor + vec2(float(ox), float(oy));
      vec2 centre = (cell + 0.5) / u_grid;

      float stagger = (hash(cell) - 0.5) * u_wave * 0.4;
      float w = front - waveCoord(centre) + stagger;
      float band = w / u_wave;
      float pulse = exp(-band * band);
      if (pulse <= depth) {
        continue;
      }

      float rise = pulse * u_lift;
      vec2 lean = centre - 0.5;
      lean = lean / max(length(lean), 0.0001) * rise * 0.15;
      float grow = 1.0 + rise * 0.5;

      vec2 q = (v_uv - centre) * u_grid;
      vec2 top = (q - lean) / grow;
      float onTop = max(abs(top.x), abs(top.y));
      float onFoot = max(abs(q.x), abs(q.y));
      bool lit = onTop <= edge;
      if (!lit && onFoot > edge) {
        continue;
      }
      depth = pulse;

      float pass = smoothstep(-u_wave * 0.4, u_wave * 0.4, w);
      vec2 local = lit ? top : clamp(top, -edge, edge);
      vec2 src = centre + local / u_grid;
      vec4 col = mix(texture(u_from, src), texture(u_to, src), pass);

      if (lit) {
        col.rgb = mix(col.rgb, u_tint, pulse * 0.12);
        col.rgb *= 1.0 + pulse * 0.06;
      } else {
        col.rgb = mix(col.rgb, u_tint, pulse * 0.06);
        col.rgb *= 1.0 - pulse * 0.24;
      }

      face = col;
    }
  }

  outColor = face + base * (1.0 - face.a);
}`,M=w(C,({gl:e,uniform:t,width:o,height:i,passedProps:r})=>{let{tileSize:u=s.tileSize,waveWidth:a=s.waveWidth,lift:G=s.lift,gap:P=s.gap,tint:y=s.tint,direction:v=s.direction}=r,g=Math.max(u,8),_=T[v]??T[s.direction],f=q(y);e.uniform2f(t("u_grid"),Math.max(Math.round(o/g),2),Math.max(Math.round(i/g),2)),e.uniform1f(t("u_wave"),Math.max(a,.02)),e.uniform1f(t("u_lift"),Math.max(G,0)*.35),e.uniform1f(t("u_gap"),Math.min(Math.max(P,0),.45)),e.uniform3f(t("u_tint"),f[0],f[1],f[2]),e.uniform2f(t("u_dir"),_[0],_[1]),e.uniform1f(t("u_radial"),v==="ripple"?1:0)}),D=({children:e,presentationProgress:t,presentationDirection:o})=>{let i=t;if(o==="exiting")return(0,d.jsx)(m,{children:e});let r=Math.min(1,Math.max(0,(i-.2)/.6));return(0,d.jsx)(m,{style:{opacity:r,scale:`${1.04-r*.04}`},children:e})},z=W({shader:M,fallback:D});function F(e={}){return z(e)}var n=l(p());function B({tileSize:e,waveWidth:t,lift:o,gap:i,tint:r,direction:u}){let a=b();return(0,n.jsxs)(c,{children:[(0,n.jsx)(c.Sequence,{durationInFrames:a(60),children:(0,n.jsx)(S,{})}),(0,n.jsx)(c.Transition,{timing:h({durationInFrames:a(36)}),presentation:F({tileSize:e,waveWidth:t,lift:o,gap:i,tint:r,direction:u})}),(0,n.jsx)(c.Sequence,{durationInFrames:a(60),children:(0,n.jsx)(x,{})})]})}var H=e=>{let t=e.tileSize??90,o=e.waveWidth??.16,i=e.lift??2,r=e.gap??.12,u=e.tint??"#8fb4ff",a=e.direction??"ripple";return`import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { gridWave } from "@/components/remocn/grid-wave";

export const MyVideo = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={120}>
      <SceneA />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      timing={linearTiming({ durationInFrames: 72 })}
      presentation={gridWave({ tileSize: ${t}, waveWidth: ${o}, lift: ${i}, gap: ${r}, tint: "${u}", direction: "${a}" })}
    />
    <TransitionSeries.Sequence durationInFrames={120}>
      <SceneB />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);`};export{B as a,H as b};
