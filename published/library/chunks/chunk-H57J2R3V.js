import{a as f,b as i}from"/remocn/library/chunks/chunk-4L5JLR5V.js";import{a as S}from"/remocn/library/chunks/chunk-CRS5GCZO.js";import{d as p}from"/remocn/library/chunks/chunk-RCKRDZ45.js";import{p as l}from"/remocn/library/chunks/chunk-2UHRMXD6.js";import{a as m}from"/remocn/library/chunks/chunk-7MP3QLC7.js";import{b as a}from"/remocn/library/chunks/chunk-W4CUVND5.js";var T=a(m()),P=e=>e>5e-4&&e<1-5e-4,$=({children:e,presentationProgress:o,presentationDirection:t,passedProps:g})=>{let F=S(),{blur:u=16,rise:s=0}=g,B=t==="entering",n=o,c=F(P(n)),y=B?{opacity:n,transform:`scale(${.9+n*.1})${s>0?` translateY(${(1-n)*s}px)`:""}${c}`,filter:n<1?`blur(${(1-n)*u}px)`:void 0}:{opacity:1-n,transform:`scale(${1+n*.12})${s>0?` translateY(${-n*s}px)`:""}${c}`,filter:n>0?`blur(${n*u}px)`:void 0};return(0,T.jsx)(l,{style:y,children:e})};function b(e={}){return{component:$,props:e}}var r=a(m()),x="var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif";function d({label:e,background:o}){return(0,r.jsx)(l,{style:{background:o,alignItems:"center",justifyContent:"center"},children:(0,r.jsx)("span",{style:{fontFamily:x,fontSize:96,fontWeight:600,letterSpacing:"-0.03em",color:"#f2f2f2"},children:e})})}function E({blur:e,rise:o}){let t=p();return(0,r.jsxs)(i,{children:[(0,r.jsx)(i.Sequence,{durationInFrames:t(70),children:(0,r.jsx)(d,{label:"Scene A",background:"#141318"})}),(0,r.jsx)(i.Transition,{timing:f({durationInFrames:t(18)}),presentation:b({blur:e,rise:o})}),(0,r.jsx)(i.Sequence,{durationInFrames:t(70),children:(0,r.jsx)(d,{label:"Zoom Blur",background:"#1a1922"})})]})}var R=e=>{let o=e.blur??16,t=e.rise??0;return`import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { zoomBlur } from "@/components/remocn/zoom-blur";

export const MyVideo = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={140}>
      <SceneA />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      timing={linearTiming({ durationInFrames: 36 })}
      presentation={zoomBlur({ blur: ${o}, rise: ${t} })}
    />
    <TransitionSeries.Sequence durationInFrames={140}>
      <SceneB />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);`};export{E as a,R as b};
