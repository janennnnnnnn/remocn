import{e as B}from"/remocn/library/chunks/chunk-IBDLXTNL.js";import{a as A,b as h}from"/remocn/library/chunks/chunk-4L5JLR5V.js";import{b as P,c as x,d as k}from"/remocn/library/chunks/chunk-RCKRDZ45.js";import{a as z,d as b,e as y,k as m,p as l}from"/remocn/library/chunks/chunk-2UHRMXD6.js";import{a}from"/remocn/library/chunks/chunk-7MP3QLC7.js";import{b as s}from"/remocn/library/chunks/chunk-W4CUVND5.js";var d=s(z());var T=s(a());function q({speed:e=1,colorBack:n="#12121a",colorFront:r="#6a6a85",shape:i="wave",type:o="4x4",size:g=2,className:S,...D}){let u=P(),{fps:c,width:F,height:w}=x(),[v]=(0,d.useState)(()=>b("shader-dithering")),E=(0,d.useCallback)(R=>{R&&requestAnimationFrame(()=>requestAnimationFrame(()=>y(v)))},[v]);return(0,T.jsx)("div",{ref:E,className:S,style:{position:"absolute",inset:0},children:(0,T.jsx)(B,{speed:0,frame:u/c*e*1e3,colorBack:n,colorFront:r,shape:i,type:o,size:g,fit:"cover",width:F,height:w,...D})})}var p=s(a()),f={extrapolateLeft:"clamp",extrapolateRight:"clamp"},M=e=>m(e,[0,.3,.65,1],[0,1,1,0],f),N=(e,n)=>n?m(e,[.58,.66],[0,1],f):m(e,[.28,.36],[1,0],f),O=({children:e,presentationProgress:n,presentationDirection:r,passedProps:i})=>{let{colorBack:o="#141318",colorFront:g="#8f88ae",shape:S="simplex",speed:D=1.5}=i,u=r==="entering",c=n,F=m(c,[0,1],[1.6,2.8],f);return(0,p.jsxs)(l,{children:[(0,p.jsx)(l,{style:{opacity:N(c,u)},children:e}),u?(0,p.jsx)(l,{style:{opacity:M(c),pointerEvents:"none"},children:(0,p.jsx)(q,{speed:D,colorBack:o,colorFront:g,shape:S,size:F})}):null]})};function C(e={}){return{component:O,props:e}}var t=s(a()),$="var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif";function I({label:e,background:n}){return(0,t.jsx)(l,{style:{background:n,alignItems:"center",justifyContent:"center"},children:(0,t.jsx)("span",{style:{fontFamily:$,fontSize:96,fontWeight:600,letterSpacing:"-0.03em",color:"#f2f2f2"},children:e})})}function X({shape:e,colorBack:n,colorFront:r,speed:i}){let o=k();return(0,t.jsxs)(h,{children:[(0,t.jsx)(h.Sequence,{durationInFrames:o(70),children:(0,t.jsx)(I,{label:"Scene A",background:"#141318"})}),(0,t.jsx)(h.Transition,{timing:A({durationInFrames:o(40)}),presentation:C({shape:e,colorBack:n,colorFront:r,speed:i})}),(0,t.jsx)(h.Sequence,{durationInFrames:o(70),children:(0,t.jsx)(I,{label:"Scene B",background:"#1a1922"})})]})}var Z=e=>{let n=e.shape??"simplex",r=e.colorBack??"#141318",i=e.colorFront??"#8f88ae",o=e.speed??1.5;return`import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { ditherDissolve } from "@/components/remocn/dither-dissolve";

export const MyVideo = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={140}>
      <SceneA />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      timing={linearTiming({ durationInFrames: 80 })}
      presentation={ditherDissolve({ shape: "${n}", colorBack: "${r}", colorFront: "${i}", speed: ${o} })}
    />
    <TransitionSeries.Sequence durationInFrames={140}>
      <SceneB />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);`};export{X as a,Z as b};
