import{a as x,b as S}from"/remocn/library/chunks/chunk-6YGHI4T2.js";import{a as h,c as _}from"/remocn/library/chunks/chunk-7BI5C53I.js";import{a as b,b as m}from"/remocn/library/chunks/chunk-4L5JLR5V.js";import{d as g}from"/remocn/library/chunks/chunk-RCKRDZ45.js";import{p as d}from"/remocn/library/chunks/chunk-2UHRMXD6.js";import{a as v}from"/remocn/library/chunks/chunk-7MP3QLC7.js";import{b as u}from"/remocn/library/chunks/chunk-W4CUVND5.js";var T=u(v()),n={particleSize:4,scatter:.08,shimmer:.6,aberration:.5,direction:"reveal",stagger:.55},P={reveal:[0,0],up:[0,-1],down:[0,1],left:[-1,0],right:[1,0]},y=`#version 300 es
precision highp float;

uniform sampler2D u_from;
uniform sampler2D u_to;
uniform float u_progress;
uniform float u_aspect;
uniform float u_cells;
uniform float u_scatter;
uniform float u_shimmer;
uniform float u_aberration;
uniform float u_stagger;
uniform vec2 u_dir;
uniform float u_radial;

in vec2 v_uv;
out vec4 outColor;

const float PI = 3.141592653589793;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float sum = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 4; i++) {
    sum += noise(p) * amp;
    p *= 2.03;
    amp *= 0.5;
  }
  return sum * 1.0667;
}

float luma(vec3 c) {
  return dot(c, vec3(0.2126, 0.7152, 0.0722));
}

vec4 grab(sampler2D tex, vec2 uv, vec2 dir, float amount) {
  vec4 centre = texture(tex, uv);
  float r = texture(tex, uv + dir * amount).r;
  float b = texture(tex, uv - dir * amount).b;
  return vec4(r, centre.g, b, centre.a);
}

void main() {
  vec2 grid = vec2(u_cells * u_aspect, u_cells);
  vec2 skewed = vec2(v_uv.x * u_aspect, v_uv.y);
  vec2 centred = skewed - vec2(0.5 * u_aspect, 0.5);

  float spatial = u_radial > 0.5
    ? clamp(length(centred) / 0.62, 0.0, 1.0)
    : clamp(dot(v_uv - 0.5, u_dir) + 0.5, 0.0, 1.0);
  float blob = fbm(skewed * 2.2);
  float order = mix(blob, spatial, 0.55) * u_stagger;
  float span = max(1.0 - u_stagger, 0.08);
  float phase = clamp((u_progress - order) / span, 0.0, 1.0);
  float dust = sin(phase * PI);

  vec2 flow = vec2(
    fbm(skewed * 3.0 + vec2(0.0, u_progress * 0.8)),
    fbm(skewed * 3.0 + vec2(5.3, 2.7 - u_progress * 0.7))
  ) - 0.5;
  vec2 aim =
    flow * 2.0 + normalize(centred + 0.0001) * 0.7 * u_radial + u_dir;
  vec2 heading = aim / max(length(aim), 0.0001);

  float bright = luma(texture(u_from, v_uv).rgb);
  float travel = u_scatter * dust * (0.18 + bright * 1.25);
  vec2 drift = vec2(heading.x / u_aspect, heading.y) * travel;

  float split = u_aberration * dust * 0.35;
  vec4 leaving = grab(u_from, v_uv - drift, drift, split);
  vec4 arriving = grab(u_to, v_uv + drift, -drift, split);

  vec4 base = mix(leaving, arriving, smoothstep(0.25, 0.75, phase));
  base.rgb = mix(base.rgb, vec3(luma(base.rgb)), dust);
  base.rgb *= 1.0 - dust * 0.25;

  vec2 g = (v_uv - drift) * grid;
  vec2 origin = floor(g);
  float cover = 0.0;
  float light = 0.0;
  for (int oy = -1; oy <= 1; oy++) {
    for (int ox = -1; ox <= 1; ox++) {
      vec2 cell = origin + vec2(float(ox), float(oy));
      vec2 jitter = vec2(hash(cell + 3.1), hash(cell + 8.7));
      float mote = hash(cell + 13.7);
      float twinkle =
        0.5 + 0.5 * sin(u_progress * (12.0 + mote * 30.0) + mote * 6.2831);
      float radius =
        (0.36 + 0.46 * hash(cell + 21.3)) * (0.65 + 0.6 * twinkle);
      float reach = length(g - (cell + jitter));
      float hit = 1.0 - smoothstep(radius * 0.45, radius, reach);
      cover = max(cover, hit);
      light = max(light, hit * mote * twinkle);
    }
  }
  cover = mix(1.0, cover, dust);
  light *= dust;

  vec4 speck = vec4(
    base.rgb + vec3(0.36 * light * u_shimmer) * base.a,
    base.a
  );
  vec4 gap = vec4(base.rgb * (1.0 - dust * 0.6), base.a);
  outColor = mix(gap, speck, cover);
}`,F=x(y,({gl:e,uniform:r,height:o,passedProps:i})=>{let{particleSize:c=n.particleSize,scatter:s=n.scatter,shimmer:t=n.shimmer,aberration:l=n.aberration,direction:p=n.direction,stagger:k=n.stagger}=i,f=P[p]??P[n.direction];e.uniform1f(r("u_cells"),o/Math.max(c,1)),e.uniform1f(r("u_scatter"),s),e.uniform1f(r("u_shimmer"),t),e.uniform1f(r("u_aberration"),l),e.uniform1f(r("u_stagger"),Math.min(Math.max(k,0),.92)),e.uniform2f(r("u_dir"),f[0],f[1]),e.uniform1f(r("u_radial"),p==="reveal"?1:0)}),w=({children:e,presentationProgress:r,presentationDirection:o})=>{let i=r,s=o==="entering"?i:1-i,t=Math.min(1,Math.max(0,(s-.2)/.6)),l=1-t;return(0,T.jsx)(d,{style:{opacity:t,filter:l>.02?`blur(${l*10}px) saturate(${1-l*.9}) contrast(${1+l*.5})`:void 0},children:e})},C=S({shader:F,fallback:w});function D(e={}){return C(e)}var a=u(v());function R({particleSize:e,scatter:r,shimmer:o,aberration:i,direction:c,stagger:s}){let t=g();return(0,a.jsxs)(m,{children:[(0,a.jsx)(m.Sequence,{durationInFrames:t(60),children:(0,a.jsx)(h,{})}),(0,a.jsx)(m.Transition,{timing:b({durationInFrames:t(36)}),presentation:D({particleSize:e,scatter:r,shimmer:o,aberration:i,direction:c,stagger:s})}),(0,a.jsx)(m.Sequence,{durationInFrames:t(60),children:(0,a.jsx)(_,{})})]})}var B=e=>{let r=e.particleSize??4,o=e.scatter??.08,i=e.shimmer??.6,c=e.aberration??.5,s=e.direction??"reveal",t=e.stagger??.55;return`import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { particleDissolve } from "@/components/remocn/particle-dissolve";

export const MyVideo = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={120}>
      <SceneA />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      timing={linearTiming({ durationInFrames: 72 })}
      presentation={particleDissolve({ particleSize: ${r}, scatter: ${o}, shimmer: ${i}, aberration: ${c}, direction: "${s}", stagger: ${t} })}
    />
    <TransitionSeries.Sequence durationInFrames={120}>
      <SceneB />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);`};export{R as a,B as b};
