import{a as z,c as G}from"/remocn/library/chunks/chunk-7BI5C53I.js";import{a as _,b as q}from"/remocn/library/chunks/chunk-4L5JLR5V.js";import{a as U}from"/remocn/library/chunks/chunk-CRS5GCZO.js";import{c as O,d as D}from"/remocn/library/chunks/chunk-RCKRDZ45.js";import{a as Y,k as h,m as r,p as g,q as R}from"/remocn/library/chunks/chunk-2UHRMXD6.js";import{a as E}from"/remocn/library/chunks/chunk-7MP3QLC7.js";import{b as P}from"/remocn/library/chunks/chunk-W4CUVND5.js";var X=P(Y());var o=P(E()),Z={stars:260,streakColor:"#FFFFFF",accentColor:"#E5322D",accentRatio:.14,flash:!0,flashColor:"#FFFFFF"},C={extrapolateLeft:"clamp",extrapolateRight:"clamp"},J=3.2,j=1.1,l=.62,N=.22,V=.94;function ee(e){if(e<=l){let s=e/l;return{travel:N*s+(J-N)*s**4,speed:s**3}}let i=(e-l)/(1-l),c=1-(1-i)**2;return{travel:J+j*c,speed:.7*(1-i)}}function W({stars:e,progress:i,streakColor:c,accentColor:s,opacity:p,stride:m}){let{width:t,height:u}=O(),S=t/2,b=u/2,T=Math.hypot(t,u)/2,w=Math.min(t,u)/720,{travel:A,speed:M}=ee(i),y=Math.min(V,.006+V*M**2),x=[];return e.forEach((a,H)=>{if(H%m!==0)return;let d=Math.exp(a.logR+A),k=d*(1-y);if(k>T*1.05)return;let $=Math.min(1,d/(T*.12)),v=(.25+.75*$)*p,I=Math.cos(a.angle),n=Math.sin(a.angle);x.push((0,o.jsx)("line",{x1:S+I*k,y1:b+n*k,x2:S+I*d,y2:b+n*d,stroke:a.accent?s:c,strokeOpacity:v,strokeWidth:(.8+a.weight*2.4*$)*w,strokeLinecap:"round"},H))}),(0,o.jsx)("svg",{width:t,height:u,viewBox:`0 0 ${t} ${u}`,style:{position:"absolute",inset:0},"aria-hidden":!0,children:x})}var te=({children:e,presentationProgress:i,presentationDirection:c,passedProps:s})=>{let{stars:p,streakColor:m,accentColor:t,accentRatio:u,flash:S,flashColor:b}={...Z,...s},T=U(),{width:w,height:A}=O(),M=Math.hypot(w,A)/2,y=i,x=(0,X.useMemo)(()=>{let n=Math.log(Math.max(2,M*.015)),L=Math.log(M);return Array.from({length:Math.max(0,Math.round(p))},(B,F)=>({angle:R(`hyperspace-a-${F}`)*Math.PI*2,logR:n+R(`hyperspace-r-${F}`)*(L-n),accent:R(`hyperspace-c-${F}`)<u,weight:R(`hyperspace-w-${F}`)}))},[p,u,M]);if(c==="exiting"){let n=Math.min(1,y/l),L=1+.42*n**4,B=h(n,[0,1],[1,.45],{...C,easing:r.in(r.quad)}),F=h(n,[0,.45],[0,1],{...C,easing:r.inOut(r.quad)}),Q=S?h(n,[.72,1],[0,1],{...C,easing:r.in(r.quad)}):0;return(0,o.jsxs)(g,{style:{backgroundColor:"#000000",overflow:"hidden"},children:[(0,o.jsx)(g,{style:{transform:`scale(${L})${T(n>0&&n<1)}`,filter:`brightness(${B})`},children:e}),(0,o.jsx)(W,{stars:x,progress:Math.min(y,l),streakColor:m,accentColor:t,opacity:F,stride:1}),(0,o.jsx)(g,{style:{backgroundColor:b,opacity:Q}})]})}if(y<l)return(0,o.jsx)(g,{style:{opacity:0},children:e});let a=(y-l)/(1-l),H=Math.min(w,A),d=r.bezier(.22,1,.36,1),k=h(a,[0,1],[1.06,1],{...C,easing:d}),$=h(a,[0,.75],[H*.018,0],{...C,easing:d}),v=S?h(a,[0,.1,1],[1,1,0],{...C,easing:r.inOut(r.sin)}):0,I=h(a,[0,.45],[.8,0],{...C,easing:r.out(r.quad)});return(0,o.jsxs)(g,{style:{overflow:"hidden"},children:[(0,o.jsx)(g,{style:{transform:`scale(${k})${T(a<1)}`,filter:$>.1?`blur(${$}px)`:void 0},children:e}),(0,o.jsx)(W,{stars:x,progress:y,streakColor:m,accentColor:t,opacity:I,stride:5}),(0,o.jsx)(g,{style:{backgroundColor:b,opacity:v}})]})};function K(e={}){return{component:te,props:e}}var f=P(E());function pe({stars:e,streakColor:i,accentColor:c,accentRatio:s,flash:p,flashColor:m}){let t=D();return(0,f.jsxs)(q,{children:[(0,f.jsx)(q.Sequence,{durationInFrames:t(90),children:(0,f.jsx)(z,{})}),(0,f.jsx)(q.Transition,{timing:_({durationInFrames:t(56)}),presentation:K({stars:e,streakColor:i,accentColor:c,accentRatio:s,flash:p,flashColor:m})}),(0,f.jsx)(q.Sequence,{durationInFrames:t(90),children:(0,f.jsx)(G,{})})]})}var me=e=>{let i=e.stars??260,c=e.streakColor??"#FFFFFF",s=e.accentColor??"#E5322D",p=e.accentRatio??.14,m=e.flash??!0,t=e.flashColor??"#FFFFFF";return`import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { hyperspace } from "@/components/remocn/hyperspace";

export const MyVideo = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={180}>
      <SceneA />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      timing={linearTiming({ durationInFrames: 112 })}
      presentation={hyperspace({
        stars: ${i},
        streakColor: "${c}",
        accentColor: "${s}",
        accentRatio: ${p},
        flash: ${m},
        flashColor: "${t}",
      })}
    />
    <TransitionSeries.Sequence durationInFrames={180}>
      <SceneB />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);`};export{pe as a,me as b};
