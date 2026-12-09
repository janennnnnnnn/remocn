import{a as P,b as l}from"/remocn/library/chunks/chunk-4L5JLR5V.js";import{a as b}from"/remocn/library/chunks/chunk-CRS5GCZO.js";import{d as S}from"/remocn/library/chunks/chunk-RCKRDZ45.js";import{k as n,m as i,p as a}from"/remocn/library/chunks/chunk-2UHRMXD6.js";import{a as c}from"/remocn/library/chunks/chunk-7MP3QLC7.js";import{b as u}from"/remocn/library/chunks/chunk-W4CUVND5.js";var m=u(c()),o={extrapolateLeft:"clamp",extrapolateRight:"clamp"},g=e=>e>5e-4&&e<1-5e-4,I=({children:e,presentationProgress:s,presentationDirection:d,passedProps:y})=>{let p=b(),{blur:f=16}=y,x=d==="entering",t=s;if(!x){let A=n(t,[0,.6],[1,1.05],{...o,easing:i.bezier(.42,0,.58,1)}),C={opacity:n(t,[.42,.68],[1,0],{...o,easing:i.bezier(.42,0,.58,1)}),transform:`scale(${A})${p(g(n(t,[0,.6],[0,1],o)))}`,filter:`blur(${n(t,[.05,.55],[0,f],{...o,easing:i.in(i.quad)})}px) brightness(${n(t,[.1,.55],[1,1.3],o)})`};return(0,m.jsx)(a,{style:C,children:e})}let q=n(t,[.35,1],[0,1],o),$={opacity:n(t,[.32,.52],[0,1],o),transform:`scale(${n(t,[.35,1],[.97,1],{...o,easing:i.out(i.cubic)})})${p(g(q))}`,filter:`blur(${n(t,[.35,.9],[f,0],{...o,easing:i.out(i.quad)})}px) brightness(${n(t,[.4,.85],[1.25,1],o)})`};return(0,m.jsx)(a,{style:$,children:e})};function F(e={}){return{component:I,props:e}}var r=u(c()),R="var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif";function T({label:e,background:s}){return(0,r.jsx)(a,{style:{background:s,alignItems:"center",justifyContent:"center"},children:(0,r.jsx)("span",{style:{fontFamily:R,fontSize:96,fontWeight:600,letterSpacing:"-0.03em",color:"#f2f2f2"},children:e})})}function L({blur:e}){let s=S();return(0,r.jsxs)(l,{children:[(0,r.jsx)(l.Sequence,{durationInFrames:s(80),children:(0,r.jsx)(T,{label:"Scene A",background:"#141318"})}),(0,r.jsx)(l.Transition,{timing:P({durationInFrames:s(46)}),presentation:F({blur:e})}),(0,r.jsx)(l.Sequence,{durationInFrames:s(80),children:(0,r.jsx)(T,{label:"Focus Pull",background:"#1a1922"})})]})}var O=e=>`import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { focusPull } from "@/components/remocn/focus-pull";

export const MyVideo = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={160}>
      <SceneA />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      timing={linearTiming({ durationInFrames: 92 })}
      presentation={focusPull({ blur: ${e.blur??16} })}
    />
    <TransitionSeries.Sequence durationInFrames={160}>
      <SceneB />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);`;export{L as a,O as b};
