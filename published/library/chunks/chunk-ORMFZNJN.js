import{a as P,b as m}from"/remocn/library/chunks/chunk-4L5JLR5V.js";import{a as y}from"/remocn/library/chunks/chunk-CRS5GCZO.js";import{d as $}from"/remocn/library/chunks/chunk-RCKRDZ45.js";import{k as o,m as F,p as s}from"/remocn/library/chunks/chunk-2UHRMXD6.js";import{a as g}from"/remocn/library/chunks/chunk-7MP3QLC7.js";import{b as u}from"/remocn/library/chunks/chunk-W4CUVND5.js";var a=u(g()),c={extrapolateLeft:"clamp",extrapolateRight:"clamp"},R=e=>e>5e-4&&e<1-5e-4,w=({children:e,presentationProgress:n,presentationDirection:p,passedProps:r})=>{let A=y(),{direction:q="right",caretColor:d="#C3E88D",caretWidth:S=3,caretHeight:b=.5}=r,E=p==="entering",i=n,f=q==="right",C=A(R(i)),h=o(i,[0,1],[0,1],{...c,easing:F.bezier(.65,0,.35,1)}),l=f?h*100:(1-h)*100;if(!E){let W=f?`inset(0 0 0 ${l}%)`:`inset(0 ${100-l}% 0 0)`;return(0,a.jsx)(s,{style:{clipPath:W,WebkitClipPath:W,transform:`translateY(${o(i,[0,1],[0,-6],c)}px)${C}`,filter:`blur(${o(i,[.1,1],[0,4],c)}px)`},children:e})}let T=f?`inset(0 ${100-l}% 0 0)`:`inset(0 0 0 ${l}%)`,I=o(i,[0,.08,.92,1],[0,1,1,0],c);return(0,a.jsxs)(s,{children:[(0,a.jsx)(s,{style:{clipPath:T,WebkitClipPath:T,transform:`translateY(${o(i,[0,1],[3,0],c)}px)${C}`,filter:`blur(${o(i,[0,.8],[2,0],c)}px)`},children:e}),(0,a.jsx)(s,{style:{pointerEvents:"none",opacity:I},children:(0,a.jsx)("div",{style:{position:"absolute",left:`${l}%`,top:`${(1-b)*50}%`,height:`${b*100}%`,width:S,translate:"-50%",background:d,borderRadius:S,boxShadow:`0 0 18px ${d}, 0 0 6px ${d}`}})})]})};function x(e={}){return{component:w,props:e}}var t=u(g()),B="var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif";function k({label:e,background:n}){return(0,t.jsx)(s,{style:{background:n,alignItems:"center",justifyContent:"center"},children:(0,t.jsx)("span",{style:{fontFamily:B,fontSize:96,fontWeight:600,letterSpacing:"-0.03em",color:"#f2f2f2"},children:e})})}function L({direction:e,caretColor:n,caretWidth:p}){let r=$();return(0,t.jsxs)(m,{children:[(0,t.jsx)(m.Sequence,{durationInFrames:r(70),children:(0,t.jsx)(k,{label:"Scene A",background:"#0d0d10"})}),(0,t.jsx)(m.Transition,{timing:P({durationInFrames:r(40)}),presentation:x({direction:e,caretColor:n,caretWidth:p})}),(0,t.jsx)(m.Sequence,{durationInFrames:r(70),children:(0,t.jsx)(k,{label:"Scene B",background:"#141318"})})]})}var G=e=>{let n=e.direction??"right",p=e.caretColor??"#C3E88D",r=e.caretWidth??3;return`import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { caretWipe } from "@/components/remocn/caret-wipe";

export const MyVideo = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={140}>
      <SceneA />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      timing={linearTiming({ durationInFrames: 80 })}
      presentation={caretWipe({ direction: "${n}", caretColor: "${p}", caretWidth: ${r} })}
    />
    <TransitionSeries.Sequence durationInFrames={140}>
      <SceneB />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);`};export{L as a,G as b};
