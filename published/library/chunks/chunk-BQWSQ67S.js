import{a as T,b as r}from"/remocn/library/chunks/chunk-4L5JLR5V.js";import{d as h}from"/remocn/library/chunks/chunk-RCKRDZ45.js";import{k as S,m as g,p}from"/remocn/library/chunks/chunk-2UHRMXD6.js";import{a}from"/remocn/library/chunks/chunk-7MP3QLC7.js";import{b as s}from"/remocn/library/chunks/chunk-W4CUVND5.js";var d=s(a()),A={extrapolateLeft:"clamp",extrapolateRight:"clamp"},C=({children:n,presentationProgress:t,presentationDirection:i,passedProps:y})=>{let{direction:o="left",blur:x=24}=y,W=i==="entering",c=S(t,[0,1],[0,1],{...A,easing:g.bezier(.7,0,.2,1)}),l=Math.sin(Math.PI*c),m=o==="left"||o==="right"?"x":"y",u=o==="left"||o==="up"?-1:1,P=W?(c-1)*110*u:c*110*u,f=1+l*.12,I=m==="x"?`${P}%`:`0 ${P}%`,q=m==="x"?`${f} 1`:`1 ${f}`,w={translate:I,scale:q,filter:`blur(${l*x}px)`};return(0,d.jsx)(p,{style:w,children:n})};function b(n={}){return{component:C,props:n}}var e=s(a()),$="var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif";function F({label:n,background:t}){return(0,e.jsx)(p,{style:{background:t,alignItems:"center",justifyContent:"center"},children:(0,e.jsx)("span",{style:{fontFamily:$,fontSize:96,fontWeight:600,letterSpacing:"-0.03em",color:"#f2f2f2"},children:n})})}function L({direction:n,blur:t}){let i=h();return(0,e.jsxs)(r,{children:[(0,e.jsx)(r.Sequence,{durationInFrames:i(70),children:(0,e.jsx)(F,{label:"Scene A",background:"#141318"})}),(0,e.jsx)(r.Transition,{timing:T({durationInFrames:i(26)}),presentation:b({direction:n,blur:t})}),(0,e.jsx)(r.Sequence,{durationInFrames:i(70),children:(0,e.jsx)(F,{label:"Whip Pan",background:"#1a1922"})})]})}var O=n=>{let t=n.direction??"left",i=n.blur??24;return`import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { whipPan } from "@/components/remocn/whip-pan";

export const MyVideo = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={140}>
      <SceneA />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      timing={linearTiming({ durationInFrames: 52 })}
      presentation={whipPan({ direction: "${t}", blur: ${i} })}
    />
    <TransitionSeries.Sequence durationInFrames={140}>
      <SceneB />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);`};export{L as a,O as b};
