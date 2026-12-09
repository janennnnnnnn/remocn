import{a as T,b as i}from"/remocn/library/chunks/chunk-4L5JLR5V.js";import{c,d as l}from"/remocn/library/chunks/chunk-RCKRDZ45.js";import{p as o}from"/remocn/library/chunks/chunk-2UHRMXD6.js";import{a as u}from"/remocn/library/chunks/chunk-7MP3QLC7.js";import{b as a}from"/remocn/library/chunks/chunk-W4CUVND5.js";var m=a(u()),d=1.28;function x(e,n){let s=Math.min(1,Math.max(0,e))**3;return n<=1?s>=1?1:0:Math.min(n-1,Math.floor(s*n))/(n-1)}var y=({children:e,presentationProgress:n,presentationDirection:r,passedProps:s})=>{let{height:p}=c(),{angle:S=-7,origin:b="18% 100%",poses:F=8}=s;if(r==="entering")return(0,m.jsx)(o,{children:e});let g=x(n,F);return(0,m.jsx)(o,{style:{zIndex:2,transformOrigin:b,translate:`0 ${-g*p*d}px`,rotate:`${S*g}deg`},children:e})};function f(e={}){return{component:y,props:e}}var t=a(u()),I="var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif";function P({label:e,background:n,color:r}){return(0,t.jsx)(o,{style:{background:n,alignItems:"center",justifyContent:"center"},children:(0,t.jsx)("span",{style:{fontFamily:I,fontSize:96,fontWeight:600,color:r},children:e})})}function O({angle:e,poses:n}){let r=l();return(0,t.jsxs)(i,{children:[(0,t.jsx)(i.Sequence,{durationInFrames:r(76),children:(0,t.jsx)(P,{label:"Page one",background:"#f1eee7",color:"#26242c"})}),(0,t.jsx)(i.Transition,{timing:T({durationInFrames:r(24)}),presentation:f({angle:e,poses:n})}),(0,t.jsx)(i.Sequence,{durationInFrames:r(76),children:(0,t.jsx)(P,{label:"Page two",background:"#e6e1d5",color:"#6f7f35"})})]})}var R=e=>{let n=e.angle??-7,r=e.poses??8;return`import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { pageTurn } from "@/components/remocn/page-turn";

export const MyVideo = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={152}>
      <PageOne />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      timing={linearTiming({ durationInFrames: 48 })}
      presentation={pageTurn({ angle: ${n}, poses: ${r} })}
    />
    <TransitionSeries.Sequence durationInFrames={152}>
      <PageTwo />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);`};export{O as a,R as b};
