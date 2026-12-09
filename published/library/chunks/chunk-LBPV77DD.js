import{a as v,b as S}from"/remocn/library/chunks/chunk-6YGHI4T2.js";import{a as b,c as d}from"/remocn/library/chunks/chunk-7BI5C53I.js";import{a as _,b as m}from"/remocn/library/chunks/chunk-4L5JLR5V.js";import{d as h}from"/remocn/library/chunks/chunk-RCKRDZ45.js";import{p as g}from"/remocn/library/chunks/chunk-2UHRMXD6.js";import{a as f}from"/remocn/library/chunks/chunk-7MP3QLC7.js";import{b as u}from"/remocn/library/chunks/chunk-W4CUVND5.js";var T=u(f()),c={grid:60,cellAspect:1,shift:1,aberration:1,grain:.5,stagger:.45},M=`#version 300 es
precision highp float;

uniform sampler2D u_from;
uniform sampler2D u_to;
uniform float u_progress;
uniform float u_aspect;
uniform vec2 u_cells;
uniform float u_shift;
uniform float u_aberration;
uniform float u_grain;
uniform float u_stagger;

in vec2 v_uv;
out vec4 outColor;

const float PI = 3.141592653589793;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

void main() {
  vec2 cell = floor(v_uv * u_cells);
  float h1 = hash(cell);
  float h2 = hash(cell + 7.3);
  float h3 = hash(cell + 13.1);

  float delay = h3 * u_stagger;
  float phase =
    clamp((u_progress - delay) / max(1.0 - u_stagger, 0.1), 0.0, 1.0);
  float shear = sin(phase * PI);

  vec2 aim = vec2((h1 - 0.5) * 2.0, (h2 - 0.5) * 0.7);
  vec2 dir = aim / max(length(aim), 0.0001);
  vec2 slide = dir * shear * u_shift * 1.4;
  vec2 off = slide / u_cells;
  vec2 fringe = off * u_aberration * 0.35;

  float swap = smoothstep(0.34, 0.66, phase);

  vec4 mid = mix(
    texture(u_from, v_uv - off),
    texture(u_to, v_uv - off),
    swap
  );
  float red = mix(
    texture(u_from, v_uv - off - fringe).r,
    texture(u_to, v_uv - off - fringe).r,
    swap
  );
  float blue = mix(
    texture(u_from, v_uv - off + fringe).b,
    texture(u_to, v_uv - off + fringe).b,
    swap
  );

  vec4 col = vec4(red, mid.g, blue, mid.a);

  float tick = floor(u_progress * 30.0);
  float speck =
    hash(floor(v_uv * vec2(u_aspect, 1.0) * 460.0) + tick * 1.7) - 0.5;
  col.rgb += vec3(speck * u_grain * shear * 0.5) * col.a;
  col.rgb *= 1.0 - 0.12 * shear;

  outColor = col;
}`,C=v(M,({gl:e,uniform:r,width:s,height:n,passedProps:i})=>{let{grid:o=c.grid,cellAspect:t=c.cellAspect,shift:l=c.shift,aberration:P=c.aberration,grain:A=c.grain,stagger:D=c.stagger}=i,p=Math.max(o,4),F=Math.max(t,.25);e.uniform2f(r("u_cells"),p,Math.max(p*F*n/s,2)),e.uniform1f(r("u_shift"),l),e.uniform1f(r("u_aberration"),P),e.uniform1f(r("u_grain"),A),e.uniform1f(r("u_stagger"),Math.min(Math.max(D,0),.85))}),k=({children:e,presentationProgress:r,presentationDirection:s})=>{let n=r,i=s==="entering",o=i?n:1-n,t=Math.min(1,Math.max(0,(o-.3)/.4)),l=Math.max(0,Math.sin(o*Math.PI))*10;return(0,T.jsx)(g,{style:{opacity:t,translate:`${i?l:-l}px`},children:e})},I=S({shader:C,fallback:k});function x(e={}){return I(e)}var a=u(f());function G({grid:e,cellAspect:r,shift:s,aberration:n,grain:i,stagger:o}){let t=h();return(0,a.jsxs)(m,{children:[(0,a.jsx)(m.Sequence,{durationInFrames:t(45),children:(0,a.jsx)(b,{})}),(0,a.jsx)(m.Transition,{timing:_({durationInFrames:t(18)}),presentation:x({grid:e,cellAspect:r,shift:s,aberration:n,grain:i,stagger:o})}),(0,a.jsx)(m.Sequence,{durationInFrames:t(45),children:(0,a.jsx)(d,{})})]})}var H=e=>{let r=e.grid??60,s=e.cellAspect??1,n=e.shift??1,i=e.aberration??1,o=e.grain??.5,t=e.stagger??.45;return`import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { displacement } from "@/components/remocn/displacement";

export const MyVideo = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={90}>
      <SceneA />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      timing={linearTiming({ durationInFrames: 36 })}
      presentation={displacement({ grid: ${r}, cellAspect: ${s}, shift: ${n}, aberration: ${i}, grain: ${o}, stagger: ${t} })}
    />
    <TransitionSeries.Sequence durationInFrames={90}>
      <SceneB />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);`};export{G as a,H as b};
