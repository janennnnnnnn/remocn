import{a as T}from"/remocn/library/chunks/chunk-KTHEXV6E.js";import{a as d,b as f}from"/remocn/library/chunks/chunk-4L5JLR5V.js";import{a as y}from"/remocn/library/chunks/chunk-CRS5GCZO.js";import{d as g}from"/remocn/library/chunks/chunk-RCKRDZ45.js";import{k as n,m as r,p as a}from"/remocn/library/chunks/chunk-2UHRMXD6.js";import{a as b}from"/remocn/library/chunks/chunk-7MP3QLC7.js";import{b as S}from"/remocn/library/chunks/chunk-W4CUVND5.js";var p=S(b()),i={extrapolateLeft:"clamp",extrapolateRight:"clamp"},F=e=>e>5e-4&&e<1-5e-4,w=["#3a3a52","#4a4a68","#8f88ae"],G=({children:e,presentationProgress:l,presentationDirection:c,passedProps:u})=>{let m=y(),{colors:s=w,colorBack:Z="#141318",intensity:z=.5,softness:x=.5,noise:A=.5,zoom:$=4,speed:k=1}=u,B=c==="entering",t=l;if(!B){let O=n(t,[.3,.62],[0,1],i),L={opacity:n(t,[.35,.55],[1,0],{...i,easing:r.bezier(.42,0,.58,1)}),transform:`scale(${n(t,[.3,.62],[1,1.6],{...i,easing:r.in(r.cubic)})})${m(F(O))}`};return(0,p.jsx)(a,{style:L,children:e})}let C=n(t,[.08,.32],[0,1],{...i,easing:r.bezier(.42,0,.58,1)}),q=n(t,[.32,1],[.2,$],{...i,easing:r.bezier(.7,0,.3,1)}),I=n(t,[.42,.97],[0,1],i),E=n(t,[.42,.97],[.2,1],{...i,easing:r.bezier(.33,1,.68,1)}),h={opacity:n(t,[.45,.62],[0,1],i),transform:`scale(${E})${m(F(I))}`,filter:`blur(${n(t,[.42,.8],[8,0],i)}px)`};return(0,p.jsxs)(a,{children:[(0,p.jsx)(a,{style:{opacity:C,pointerEvents:"none"},children:(0,p.jsx)(T,{speed:k,shape:"ripple",colors:s,colorBack:Z,intensity:z,softness:x,noise:A,scale:q})}),(0,p.jsx)(a,{style:h,children:e})]})};function R(e={}){return{component:G,props:e}}var o=S(b()),M="var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif";function P({label:e}){return(0,o.jsx)(a,{style:{alignItems:"center",justifyContent:"center"},children:(0,o.jsx)("span",{style:{fontFamily:M,fontSize:96,fontWeight:600,letterSpacing:"-0.03em",color:"#f2f2f2"},children:e})})}function J({zoom:e,intensity:l,softness:c,colorBack:u,speed:m}){let s=g();return(0,o.jsxs)(f,{children:[(0,o.jsx)(f.Sequence,{durationInFrames:s(102),children:(0,o.jsx)(P,{label:"Scene A"})}),(0,o.jsx)(f.Transition,{timing:d({durationInFrames:s(88)}),presentation:R({zoom:e,intensity:l,softness:c,colorBack:u,speed:m})}),(0,o.jsx)(f.Sequence,{durationInFrames:s(102),children:(0,o.jsx)(P,{label:"Ripple Zoom"})})]})}var K=e=>{let l=e.zoom??4,c=e.intensity??.5,u=e.softness??.5,m=e.colorBack??"#141318",s=e.speed??1;return`import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { rippleZoom } from "@/components/remocn/ripple-zoom";

export const MyVideo = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={204}>
      <SceneA />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      timing={linearTiming({ durationInFrames: 176 })}
      presentation={rippleZoom({ zoom: ${l}, intensity: ${c}, softness: ${u}, colorBack: "${m}", speed: ${s} })}
    />
    <TransitionSeries.Sequence durationInFrames={204}>
      <SceneB />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);`};export{J as a,K as b};
