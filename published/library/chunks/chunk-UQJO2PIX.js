import{a as I}from"/remocn/library/chunks/chunk-CWED5QRI.js";import{b as C}from"/remocn/library/chunks/chunk-IBDLXTNL.js";import{a as B,b as m}from"/remocn/library/chunks/chunk-4L5JLR5V.js";import{b as q,c as x,d as A}from"/remocn/library/chunks/chunk-RCKRDZ45.js";import{a as $,d as y,e as h,k as S,m as D,o as k,p as l}from"/remocn/library/chunks/chunk-2UHRMXD6.js";import{a}from"/remocn/library/chunks/chunk-7MP3QLC7.js";import{b as t}from"/remocn/library/chunks/chunk-W4CUVND5.js";var d=t($());var b=t(a());function N({speed:e=1,colorBack:r="#12121a",colorFront:s="#6a6a85",proportion:i=.35,softness:o=.1,className:P,...g}){let F=q(),{fps:f,width:p,height:T}=x(),[u]=(0,d.useState)(()=>y("shader-perlin-noise")),R=(0,d.useCallback)(M=>{M&&requestAnimationFrame(()=>requestAnimationFrame(()=>h(u)))},[u]);return(0,b.jsx)("div",{ref:R,className:P,style:{position:"absolute",inset:0},children:(0,b.jsx)(C,{speed:0,frame:F/f*e*1e3,colorBack:r,colorFront:s,proportion:i,softness:o,fit:"cover",width:p,height:T,...g})})}var c=t(a()),v={extrapolateLeft:"clamp",extrapolateRight:"clamp"},w=({children:e,presentationProgress:r,presentationDirection:s,passedProps:i})=>{let{colorBack:o="#141318",colorFront:P="#8f88ae",softness:g=.1,speed:F=1}=i,f=s==="entering",p=r,T=S(p,[0,.5],[0,1],{...v,easing:D.bezier(.42,0,.58,1)}),u=f?{opacity:S(p,[.48,.6],[0,1],v)}:{opacity:S(p,[.06,.13],[1,0],v)};return(0,c.jsxs)(l,{children:[f?(0,c.jsx)(l,{style:{pointerEvents:"none"},children:(0,c.jsx)(N,{speed:F,proportion:T,colorBack:o,colorFront:P,softness:g})}):null,(0,c.jsx)(l,{style:u,children:e})]})};function E(e={}){return{component:w,props:e}}var n=t(a()),z="var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif";function L({label:e,background:r}){return(0,n.jsx)(l,{style:{background:r,alignItems:"center",justifyContent:"center"},children:(0,n.jsx)("span",{style:{fontFamily:z,fontSize:96,fontWeight:600,letterSpacing:"-0.03em",color:"#f2f2f2"},children:e})})}function Z({colorFront:e,colorBack:r,softness:s,speed:i}){let o=A();return(0,n.jsxs)(m,{children:[(0,n.jsx)(m.Sequence,{durationInFrames:o(110),children:(0,n.jsx)(L,{label:"Scene A",background:"#141318"})}),(0,n.jsx)(m.Transition,{timing:B({durationInFrames:o(104)}),presentation:E({colorFront:e,colorBack:r,softness:s,speed:i})}),(0,n.jsx)(m.Sequence,{durationInFrames:o(110),children:(0,n.jsx)(k,{from:o(52),children:(0,n.jsx)(I,{text:"Perlin Dissolve",fontSize:96,color:"#f2f2f2"})})})]})}var j=e=>{let r=e.colorFront??"#8f88ae",s=e.colorBack??"#141318",i=e.softness??.1,o=e.speed??1;return`import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { perlinDissolve } from "@/components/remocn/perlin-dissolve";

export const MyVideo = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={220}>
      <SceneA />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      timing={linearTiming({ durationInFrames: 208 })}
      presentation={perlinDissolve({ colorFront: "${r}", colorBack: "${s}", softness: ${i}, speed: ${o} })}
    />
    <TransitionSeries.Sequence durationInFrames={220}>
      <SceneB />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);`};export{Z as a,j as b};
