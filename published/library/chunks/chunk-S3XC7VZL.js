import{a as I}from"/remocn/library/chunks/chunk-IBDLXTNL.js";import{a as E,b as u}from"/remocn/library/chunks/chunk-4L5JLR5V.js";import{a as q}from"/remocn/library/chunks/chunk-CRS5GCZO.js";import{b as C,c as x,d as B}from"/remocn/library/chunks/chunk-RCKRDZ45.js";import{a as w,d as D,e as A,k as r,m as P,p as m}from"/remocn/library/chunks/chunk-2UHRMXD6.js";import{a as l}from"/remocn/library/chunks/chunk-7MP3QLC7.js";import{b as c}from"/remocn/library/chunks/chunk-W4CUVND5.js";var f=c(w());var R=c(l()),M=["#c8c8d0"];function L({speed:e=1,colorBack:s="#12121a",colors:a=M,radius:t=.25,thickness:g=.65,scale:k=.8,className:T,...F}){let S=C(),{fps:o,width:b,height:y}=x(),[d]=(0,f.useState)(()=>D("shader-smoke-ring")),h=(0,f.useCallback)(v=>{v&&requestAnimationFrame(()=>requestAnimationFrame(()=>A(d)))},[d]);return(0,R.jsx)("div",{ref:h,className:T,style:{position:"absolute",inset:0},children:(0,R.jsx)(I,{speed:0,frame:S/o*e*1e3,colorBack:s,colors:a,radius:t,thickness:g,scale:k,fit:"cover",width:b,height:y,...F})})}var p=c(l()),i={extrapolateLeft:"clamp",extrapolateRight:"clamp"},N=["#8f88ae"],_=e=>e>5e-4&&e<1-5e-4,U=({children:e,presentationProgress:s,presentationDirection:a,passedProps:t})=>{let g=q(),{colorBack:k="#141318",colors:T=N,speed:F=1}=t,S=a==="entering",o=s,b=r(o,[0,1],[0,1],i),y=r(o,[0,1],[1,2],i),d=r(o,[0,1],[1,1.5],i),h=r(o,[.55,1],[.3,1],{...i,easing:P.out(P.cubic)}),v=S?{opacity:r(o,[.55,.68],[0,1],i),transform:`scale(${h})${g(_(r(o,[.55,1],[0,1],i)))}`,filter:`blur(${r(o,[.55,.75],[10,0],i)}px)`}:{opacity:r(o,[.06,.13],[1,0],i)};return(0,p.jsxs)(m,{children:[S?(0,p.jsx)(m,{style:{pointerEvents:"none"},children:(0,p.jsx)(L,{speed:F,colorBack:k,colors:T,radius:b,scale:y,thickness:d})}):null,(0,p.jsx)(m,{style:v,children:e})]})};function O(e={}){return{component:U,props:e}}var n=c(l()),z="var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif";function $({label:e,background:s}){return(0,n.jsx)(m,{style:{background:s,alignItems:"center",justifyContent:"center"},children:(0,n.jsx)("span",{style:{fontFamily:z,fontSize:96,fontWeight:600,letterSpacing:"-0.03em",color:"#f2f2f2"},children:e})})}function oe({ringColor:e,colorBack:s,speed:a}){let t=B();return(0,n.jsxs)(u,{children:[(0,n.jsx)(u.Sequence,{durationInFrames:t(110),children:(0,n.jsx)($,{label:"Scene A",background:"#141318"})}),(0,n.jsx)(u.Transition,{timing:E({durationInFrames:t(104)}),presentation:O({colors:e?[e]:void 0,colorBack:s,speed:a})}),(0,n.jsx)(u.Sequence,{durationInFrames:t(110),children:(0,n.jsx)($,{label:"Scene B",background:"transparent"})})]})}var ne=e=>{let s=e.ringColor??"#8f88ae",a=e.colorBack??"#141318",t=e.speed??1;return`import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { smokeDissolve } from "@/components/remocn/smoke-dissolve";

export const MyVideo = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={220}>
      <SceneA />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      timing={linearTiming({ durationInFrames: 208 })}
      presentation={smokeDissolve({ colors: ["${s}"], colorBack: "${a}", speed: ${t} })}
    />
    <TransitionSeries.Sequence durationInFrames={220}>
      <SceneB />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);`};export{oe as a,ne as b};
