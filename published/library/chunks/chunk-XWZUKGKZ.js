import{d as E}from"/remocn/library/chunks/chunk-IBDLXTNL.js";import{a as R,b as S}from"/remocn/library/chunks/chunk-4L5JLR5V.js";import{a as q}from"/remocn/library/chunks/chunk-CRS5GCZO.js";import{b as A,c as x,d as B}from"/remocn/library/chunks/chunk-RCKRDZ45.js";import{a as $,d as D,e as k,k as c,m as g,p as m}from"/remocn/library/chunks/chunk-2UHRMXD6.js";import{a as l}from"/remocn/library/chunks/chunk-7MP3QLC7.js";import{b as a}from"/remocn/library/chunks/chunk-W4CUVND5.js";var w=a($());var h=a(l()),M=["#52527a","#3a3a5c","#232338"];function I({speed:e=1,colors:o=M,colorBack:t="#12121a",bandCount:r=4,twist:s=.1,softness:T=.2,className:F,...C}){let y=A(),{fps:P,width:d,height:i}=x(),[b]=(0,w.useState)(()=>D("shader-swirl")),u=(0,w.useCallback)(v=>{v&&requestAnimationFrame(()=>requestAnimationFrame(()=>k(b)))},[b]);return(0,h.jsx)("div",{ref:u,className:F,style:{position:"absolute",inset:0},children:(0,h.jsx)(E,{speed:0,frame:y/P*e*1e3,colors:o,colorBack:t,bandCount:r,twist:s,softness:T,fit:"cover",width:d,height:i,...C})})}var p=a(l()),f={extrapolateLeft:"clamp",extrapolateRight:"clamp"},N=["#1f1d29","#413d56","#8f88ae"],_=({children:e,presentationProgress:o,presentationDirection:t,passedProps:r})=>{let s=q(),{colors:T=N,colorBack:F="#141318",bandCount:C=10,softness:y=.35,speed:P=1}=r,d=t==="entering",i=o,b=c(i,[.1,.42,.64,1],[1,0,0,1],{...f,easing:g.bezier(.42,0,.58,1)}),u=c(i,[.77,1],[0,1],{...f,easing:g.out(g.cubic)}),v=d?{opacity:c(i,[.77,.87],[0,1],f),transform:`scale(${.3+.7*u})${s(u>0&&u<1)}`,filter:`blur(${c(i,[.77,.93],[10,0],f)}px)`}:{opacity:c(i,[.06,.13],[1,0],f)};return(0,p.jsxs)(m,{children:[d?(0,p.jsx)(m,{style:{pointerEvents:"none"},children:(0,p.jsx)(I,{speed:P,twist:b,colors:T,colorBack:F,bandCount:C,softness:y})}):null,(0,p.jsx)(m,{style:v,children:e})]})};function L(e={}){return{component:_,props:e}}var n=a(l()),z="var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif";function O({label:e,background:o}){return(0,n.jsx)(m,{style:{background:o,alignItems:"center",justifyContent:"center"},children:(0,n.jsx)("span",{style:{fontFamily:z,fontSize:96,fontWeight:600,letterSpacing:"-0.03em",color:"#f2f2f2"},children:e})})}function ee({bandCount:e,softness:o,colorBack:t,speed:r}){let s=B();return(0,n.jsxs)(S,{children:[(0,n.jsx)(S.Sequence,{durationInFrames:s(110),children:(0,n.jsx)(O,{label:"Scene A",background:"#141318"})}),(0,n.jsx)(S.Transition,{timing:R({durationInFrames:s(104)}),presentation:L({bandCount:e,softness:o,colorBack:t,speed:r})}),(0,n.jsx)(S.Sequence,{durationInFrames:s(110),children:(0,n.jsx)(O,{label:"Scene B"})})]})}var ne=e=>{let o=e.bandCount??10,t=e.softness??.35,r=e.colorBack??"#141318",s=e.speed??1;return`import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { swirlDissolve } from "@/components/remocn/swirl-dissolve";

export const MyVideo = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={220}>
      <SceneA />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      timing={linearTiming({ durationInFrames: 208 })}
      presentation={swirlDissolve({ bandCount: ${o}, softness: ${t}, colorBack: "${r}", speed: ${s} })}
    />
    <TransitionSeries.Sequence durationInFrames={220}>
      <SceneB />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);`};export{ee as a,ne as b};
