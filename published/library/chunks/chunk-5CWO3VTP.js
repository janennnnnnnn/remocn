import{b as P,c as f}from"/remocn/library/chunks/chunk-7BI5C53I.js";import{a as b,b as s}from"/remocn/library/chunks/chunk-4L5JLR5V.js";import{d as T}from"/remocn/library/chunks/chunk-RCKRDZ45.js";import{k as d,m as S,p}from"/remocn/library/chunks/chunk-2UHRMXD6.js";import{a as c}from"/remocn/library/chunks/chunk-7MP3QLC7.js";import{b as a}from"/remocn/library/chunks/chunk-W4CUVND5.js";var m=a(c()),h={color:"#000000",centerX:.5,centerY:.5,holdRadius:12},I=150,g=.5;function q(e,n){return n*(1-e**3)+(I-n)*(1-e)**5}var y={extrapolateLeft:"clamp",extrapolateRight:"clamp"},X=({children:e,presentationProgress:n,presentationDirection:t,passedProps:o})=>{let{color:r,centerX:R,centerY:F,holdRadius:x}={...h,...o},u=n,l=`${R*100}% ${F*100}%`;if(t==="exiting"){let $=q(Math.min(1,u/g),x);return(0,m.jsx)(p,{style:{backgroundColor:r},children:(0,m.jsx)(p,{style:{clipPath:`circle(${$}% at ${l})`},children:e})})}let C=d(u,[g,1],[0,I],{...y,easing:S.bezier(.45,0,.75,.6)});return(0,m.jsx)(p,{style:{clipPath:`circle(${C}% at ${l})`},children:e})};function W(e={}){return{component:X,props:e}}var i=a(c());function M({color:e,centerX:n,centerY:t,holdRadius:o}){let r=T();return(0,i.jsxs)(s,{children:[(0,i.jsx)(s.Sequence,{durationInFrames:r(70),children:(0,i.jsx)(P,{})}),(0,i.jsx)(s.Transition,{timing:b({durationInFrames:r(36)}),presentation:W({color:e,centerX:n,centerY:t,holdRadius:o})}),(0,i.jsx)(s.Sequence,{durationInFrames:r(70),children:(0,i.jsx)(f,{})})]})}var V=e=>{let n=e.color??"#000000",t=e.centerX??.5,o=e.centerY??.5,r=e.holdRadius??12;return`import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { irisWipe } from "@/components/remocn/iris-wipe";

export const MyVideo = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={140}>
      <SceneA />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      timing={linearTiming({ durationInFrames: 72 })}
      presentation={irisWipe({ color: "${n}", centerX: ${t}, centerY: ${o}, holdRadius: ${r} })}
    />
    <TransitionSeries.Sequence durationInFrames={140}>
      <SceneB />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);`};export{M as a,V as b};
