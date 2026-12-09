import{a as b,b as m}from"/remocn/library/chunks/chunk-4L5JLR5V.js";import{a as S}from"/remocn/library/chunks/chunk-CRS5GCZO.js";import{d as T}from"/remocn/library/chunks/chunk-RCKRDZ45.js";import{k as i,m as s,p as u}from"/remocn/library/chunks/chunk-2UHRMXD6.js";import{a as l}from"/remocn/library/chunks/chunk-7MP3QLC7.js";import{b as c}from"/remocn/library/chunks/chunk-W4CUVND5.js";var p=c(l()),a={extrapolateLeft:"clamp",extrapolateRight:"clamp"},f=e=>e>5e-4&&e<1-5e-4,C=({children:e,presentationProgress:r,presentationDirection:t,passedProps:y})=>{let h=S(),{zoom:d=2.4,blur:g=14}=y,x=t==="entering",o=r;if(!x){let z=i(o,[0,.65],[1,d],{...a,easing:s.in(s.cubic)}),A={opacity:i(o,[.4,.62],[1,0],{...a,easing:s.bezier(.42,0,.58,1)}),transform:`scale(${z})${h(f(o))}`,filter:`blur(${i(o,[.15,.6],[0,g],a)}px)`};return(0,p.jsx)(u,{style:A,children:e})}let q={opacity:i(o,[.3,.5],[0,1],a),transform:`scale(${i(o,[.3,.88,1],[.68,1.02,1],{...a,easing:s.out(s.cubic)})})${h(f(o))}`,filter:`blur(${i(o,[.3,.75],[g*.7,0],a)}px)`};return(0,p.jsx)(u,{style:q,children:e})};function P(e={}){return{component:C,props:e}}var n=c(l()),I="var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif";function F({label:e,background:r}){return(0,n.jsx)(u,{style:{background:r,alignItems:"center",justifyContent:"center"},children:(0,n.jsx)("span",{style:{fontFamily:I,fontSize:96,fontWeight:600,letterSpacing:"-0.03em",color:"#f2f2f2"},children:e})})}function L({zoom:e,blur:r}){let t=T();return(0,n.jsxs)(m,{children:[(0,n.jsx)(m.Sequence,{durationInFrames:t(76),children:(0,n.jsx)(F,{label:"Scene A",background:"#141318"})}),(0,n.jsx)(m.Transition,{timing:b({durationInFrames:t(40)}),presentation:P({zoom:e,blur:r})}),(0,n.jsx)(m.Sequence,{durationInFrames:t(76),children:(0,n.jsx)(F,{label:"Push Through",background:"#1a1922"})})]})}var O=e=>{let r=e.zoom??2.4,t=e.blur??14;return`import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { pushThrough } from "@/components/remocn/push-through";

export const MyVideo = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={152}>
      <SceneA />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      timing={linearTiming({ durationInFrames: 80 })}
      presentation={pushThrough({ zoom: ${r}, blur: ${t} })}
    />
    <TransitionSeries.Sequence durationInFrames={152}>
      <SceneB />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);`};export{L as a,O as b};
