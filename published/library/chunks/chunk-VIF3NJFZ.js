import{a as d}from"/remocn/library/chunks/chunk-KTHEXV6E.js";import{a as F}from"/remocn/library/chunks/chunk-CWED5QRI.js";import{a as T,b as u}from"/remocn/library/chunks/chunk-4L5JLR5V.js";import{a as W}from"/remocn/library/chunks/chunk-CRS5GCZO.js";import{d as y}from"/remocn/library/chunks/chunk-RCKRDZ45.js";import{k as c,m as i,o as g,p as o}from"/remocn/library/chunks/chunk-2UHRMXD6.js";import{a as b}from"/remocn/library/chunks/chunk-7MP3QLC7.js";import{b as S}from"/remocn/library/chunks/chunk-W4CUVND5.js";var r=S(b()),f={extrapolateLeft:"clamp",extrapolateRight:"clamp"},v=e=>e>5e-4&&e<1-5e-4,R=["#3a3a52","#4a4a68","#8f88ae"],O=({children:e,presentationProgress:p,presentationDirection:m,passedProps:l})=>{let a=W(),{colors:t=R,colorBack:A="#141318",intensity:x=.2,softness:q=.7,noise:w=.4,zoom:B=1.16,speed:k=1}=l,I=m==="entering",s=p;if(!I){let E={opacity:c(s,[.3,.5],[1,0],{...f,easing:i.bezier(.42,0,.58,1)}),transform:`translateY(${c(s,[0,.7],[0,-70],{...f,easing:i.in(i.cubic)})}%)${a(v(s/.7))}`};return(0,r.jsx)(o,{style:E,children:e})}let $=c(s,[.18,.45],[0,1],{...f,easing:i.bezier(.42,0,.58,1)}),C=c(s,[0,1],[0,.7],{...f,easing:i.bezier(.45,0,.55,1)}),z=c(s,[.4,.82,1],[100,-3.5,0],{...f,easing:i.out(i.cubic)});return(0,r.jsxs)(o,{children:[(0,r.jsx)(o,{style:{opacity:$,pointerEvents:"none"},children:(0,r.jsx)(d,{speed:k,shape:"wave",colors:t,colorBack:A,intensity:x,softness:q,noise:w,scale:B,offsetY:C})}),(0,r.jsx)(o,{style:{transform:`translateY(${z}%)${a(v((s-.4)/.6))}`},children:e})]})};function P(e={}){return{component:O,props:e}}var n=S(b()),L="var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif";function Y({label:e}){return(0,n.jsx)(o,{style:{alignItems:"center",justifyContent:"center"},children:(0,n.jsx)("span",{style:{fontFamily:L,fontSize:96,fontWeight:600,letterSpacing:"-0.03em",color:"#f2f2f2"},children:e})})}function J({intensity:e,softness:p,noise:m,colorBack:l,speed:a}){let t=y();return(0,n.jsxs)(u,{children:[(0,n.jsx)(u.Sequence,{durationInFrames:t(88),children:(0,n.jsx)(Y,{label:"Scene A"})}),(0,n.jsx)(u.Transition,{timing:T({durationInFrames:t(60)}),presentation:P({intensity:e,softness:p,noise:m,colorBack:l,speed:a})}),(0,n.jsx)(u.Sequence,{durationInFrames:t(88),children:(0,n.jsx)(o,{children:(0,n.jsx)(g,{from:t(48),children:(0,n.jsx)(F,{text:"Wave Wipe",fontSize:96,color:"#f2f2f2"})})})})]})}var K=e=>{let p=e.intensity??.2,m=e.softness??.7,l=e.noise??.4,a=e.colorBack??"#141318",t=e.speed??1;return`import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { waveWipe } from "@/components/remocn/wave-wipe";

export const MyVideo = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={176}>
      <SceneA />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      timing={linearTiming({ durationInFrames: 120 })}
      presentation={waveWipe({ intensity: ${p}, softness: ${m}, noise: ${l}, colorBack: "${a}", speed: ${t} })}
    />
    <TransitionSeries.Sequence durationInFrames={176}>
      <SceneB />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);`};export{J as a,K as b};
