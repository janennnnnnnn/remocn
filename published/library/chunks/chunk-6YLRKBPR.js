import{a as F,b as $}from"/remocn/library/chunks/chunk-6YGHI4T2.js";import{a as d,c as P}from"/remocn/library/chunks/chunk-7BI5C53I.js";import{a as T,b as m}from"/remocn/library/chunks/chunk-4L5JLR5V.js";import{d as x}from"/remocn/library/chunks/chunk-RCKRDZ45.js";import{p as u,q as h}from"/remocn/library/chunks/chunk-2UHRMXD6.js";import{a as f}from"/remocn/library/chunks/chunk-7MP3QLC7.js";import{b as p}from"/remocn/library/chunks/chunk-W4CUVND5.js";var l=p(f()),c={intensity:1,slices:24,rgbSplit:1,blockNoise:.6},M=22,E=`#version 300 es
precision highp float;

uniform sampler2D u_from;
uniform sampler2D u_to;
uniform float u_progress;
uniform float u_intensity;
uniform float u_slices;
uniform float u_rgb_split;
uniform float u_block_noise;

in vec2 v_uv;
out vec4 outColor;

const float PI = 3.141592653589793;
const float STEPS = ${M}.0;
const float BLOCK_COLUMNS = 16.0;

float hash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
}

vec4 sampleSplit(sampler2D tex, vec2 uv, float split) {
  vec4 center = texture(tex, uv);
  float r = texture(tex, vec2(uv.x + split, uv.y)).r;
  float b = texture(tex, vec2(uv.x - split, uv.y)).b;
  return vec4(r, center.g, b, center.a);
}

void main() {
  float energy = pow(max(sin(u_progress * PI), 0.0), 0.7);
  float clock = floor(u_progress * STEPS);

  float row = floor(v_uv.y * u_slices);
  float torn = step(0.45, hash(vec2(row, clock)));
  float amount = hash(vec2(row + 17.0, clock * 1.7 + 3.0)) - 0.5;
  float sliceShift = amount * 0.3 * u_intensity * energy * torn;

  vec2 block = vec2(floor(v_uv.x * BLOCK_COLUMNS), row);
  float corrupt = step(
    1.0 - u_block_noise * 0.5 * energy,
    hash(block + clock * 7.3)
  );
  float blockShift =
    (hash(block + clock * 3.1 + 5.0) - 0.5) * 0.2 * u_intensity * corrupt;

  vec2 uv = vec2(fract(v_uv.x + sliceShift + blockShift), v_uv.y);
  float split = u_rgb_split * 0.018 * energy * (0.35 + abs(amount));

  float cut = 0.5 + (hash(vec2(row, 91.0)) - 0.5) * 0.32;
  float handed = step(cut, u_progress);

  vec4 from = sampleSplit(u_from, uv, split);
  vec4 to = sampleSplit(u_to, uv, split);
  vec4 color = mix(from, to, handed);
  vec4 leaked = mix(to, from, handed);

  float leak = corrupt * step(0.55, hash(block + clock * 11.0 + 13.0));
  color = mix(color, leaked, leak * 0.8);

  color.rgb +=
    vec3(0.05, 0.015, 0.09) *
    energy *
    torn *
    hash(vec2(row, clock + 41.0)) *
    color.a;

  outColor = color;
}`,I=F(E,({gl:t,uniform:e,passedProps:i})=>{let{intensity:r=c.intensity,slices:o=c.slices,rgbSplit:S=c.rgbSplit,blockNoise:b=c.blockNoise}=i;t.uniform1f(e("u_intensity"),r),t.uniform1f(e("u_slices"),o),t.uniform1f(e("u_rgb_split"),S),t.uniform1f(e("u_block_noise"),b)}),q=t=>.5+(h(`glitch-cut-handoff-${t}`)-.5)*.32,B=({children:t,presentationProgress:e,presentationDirection:i,passedProps:r})=>{let{intensity:o=c.intensity,slices:S=c.slices,rgbSplit:b=c.rgbSplit}=r,g=i==="entering",a=e,v=Math.max(0,Math.sin(a*Math.PI))**.7;if(v<.002){let C=g?a>=.5?1:0:a<.5?1:0;return(0,l.jsx)(u,{style:{opacity:C},children:t})}let k=Math.floor(a*M),y=Math.max(2,Math.min(6,Math.round(S/5))),_=100/y;return(0,l.jsx)(u,{children:Array.from({length:y},(C,s)=>{if(!(a>=q(s)?g:!g))return null;let N=(h(`glitch-cut-shift-${k}-${s}`)-.5)*52*o*v,w=s%2===0?"rgb(255, 42, 90)":"rgb(0, 224, 255)",A=b*.2*v*h(`glitch-cut-tint-${k}-${s}`);return(0,l.jsxs)(u,{style:{clipPath:`inset(${s*_}% 0 ${100-(s+1)*_}% 0)`,translate:`${N}px`},children:[t,(0,l.jsx)(u,{style:{background:w,mixBlendMode:"screen",opacity:A}})]},s)})})},D=$({shader:I,fallback:B});function G(t={}){return D(t)}var n=p(f());function J({intensity:t,slices:e,rgbSplit:i,blockNoise:r}){let o=x();return(0,n.jsxs)(m,{children:[(0,n.jsx)(m.Sequence,{durationInFrames:o(45),children:(0,n.jsx)(d,{})}),(0,n.jsx)(m.Transition,{timing:T({durationInFrames:o(12)}),presentation:G({intensity:t,slices:e,rgbSplit:i,blockNoise:r})}),(0,n.jsx)(m.Sequence,{durationInFrames:o(45),children:(0,n.jsx)(P,{})})]})}var Q=t=>{let e=t.intensity??1,i=t.slices??24,r=t.rgbSplit??1,o=t.blockNoise??.6;return`import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { glitchCut } from "@/components/remocn/glitch-cut";

export const MyVideo = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={90}>
      <SceneA />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      timing={linearTiming({ durationInFrames: 24 })}
      presentation={glitchCut({ intensity: ${e}, slices: ${i}, rgbSplit: ${r}, blockNoise: ${o} })}
    />
    <TransitionSeries.Sequence durationInFrames={90}>
      <SceneB />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);`};export{J as a,Q as b};
