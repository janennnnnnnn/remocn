import{a as T}from"/remocn/library/chunks/chunk-KTHEXV6E.js";import{a as F}from"/remocn/library/chunks/chunk-CWED5QRI.js";import{a as y,b as S}from"/remocn/library/chunks/chunk-4L5JLR5V.js";import{d}from"/remocn/library/chunks/chunk-RCKRDZ45.js";import{k as o,m as c,o as b,p as t}from"/remocn/library/chunks/chunk-2UHRMXD6.js";import{a as g}from"/remocn/library/chunks/chunk-7MP3QLC7.js";import{b as f}from"/remocn/library/chunks/chunk-W4CUVND5.js";var l=f(g()),i={extrapolateLeft:"clamp",extrapolateRight:"clamp"},I=["#3a3a52","#4a4a68","#8f88ae"],$=({children:e,presentationProgress:a,presentationDirection:p,passedProps:m})=>{let{colors:u=I,colorBack:r="#141318",shape:D="blob",noise:G=.3,zoom:v=2,speed:h=1}=m,x=p==="entering",s=a;if(!x){let C={opacity:o(s,[.14,.34],[1,0],i),filter:`blur(${o(s,[.06,.34],[0,10],i)}px)`};return(0,l.jsx)(t,{style:C,children:e})}let k=o(s,[0,.26],[0,1],{...i,easing:c.bezier(.42,0,.58,1)}),A=o(s,[.08,.92],[0,1],{...i,easing:c.bezier(.42,0,.58,1)}),z=o(s,[.08,.92],[0,1],{...i,easing:c.bezier(.42,0,.58,1)}),q=v*o(s,[0,1],[.9,1.15],i),B={opacity:o(s,[.7,.86],[0,1],i),scale:`${o(s,[.7,1],[1.05,1],{...i,easing:c.out(c.cubic)})})`,filter:`blur(${o(s,[.7,.92],[10,0],i)}px)`};return(0,l.jsxs)(t,{children:[(0,l.jsx)(t,{style:{opacity:k,pointerEvents:"none"},children:(0,l.jsx)(T,{speed:h,colors:u,colorBack:r,shape:D,noise:G,intensity:A,softness:z,scale:q})}),(0,l.jsx)(t,{style:B,children:e})]})};function P(e={}){return{component:$,props:e}}var n=f(g()),E="var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif";function R({label:e,background:a}){return(0,n.jsx)(t,{style:{background:a,alignItems:"center",justifyContent:"center"},children:(0,n.jsx)("span",{style:{fontFamily:E,fontSize:96,fontWeight:600,letterSpacing:"-0.03em",color:"#f2f2f2"},children:e})})}function W({shape:e,noise:a,zoom:p,colorBack:m,speed:u}){let r=d();return(0,n.jsxs)(S,{children:[(0,n.jsx)(S.Sequence,{durationInFrames:r(96),children:(0,n.jsx)(R,{label:"Scene A",background:"#141318"})}),(0,n.jsx)(S.Transition,{timing:y({durationInFrames:r(76)}),presentation:P({shape:e,noise:a,zoom:p,colorBack:m,speed:u})}),(0,n.jsx)(S.Sequence,{durationInFrames:r(96),children:(0,n.jsx)(t,{style:{background:"#141318"},children:(0,n.jsx)(b,{from:r(54),children:(0,n.jsx)(F,{text:"Grain Dissolve",fontSize:96,color:"#f2f2f2"})})})})]})}var Y=e=>{let a=e.shape??"blob",p=e.noise??.3,m=e.zoom??2,u=e.colorBack??"#141318",r=e.speed??1;return`import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { grainDissolve } from "@/components/remocn/grain-dissolve";

export const MyVideo = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={192}>
      <SceneA />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      timing={linearTiming({ durationInFrames: 152 })}
      presentation={grainDissolve({ shape: "${a}", noise: ${p}, zoom: ${m}, colorBack: "${u}", speed: ${r} })}
    />
    <TransitionSeries.Sequence durationInFrames={192}>
      <SceneB />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);`};export{W as a,Y as b};
