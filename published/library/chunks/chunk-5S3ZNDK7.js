import{a as I,b as $}from"/remocn/library/chunks/chunk-7BI5C53I.js";import{a as q,b as l}from"/remocn/library/chunks/chunk-4L5JLR5V.js";import{a as M}from"/remocn/library/chunks/chunk-CRS5GCZO.js";import{c as x,d as F}from"/remocn/library/chunks/chunk-RCKRDZ45.js";import{k as f,m as S,p as B}from"/remocn/library/chunks/chunk-2UHRMXD6.js";import{a as g}from"/remocn/library/chunks/chunk-7MP3QLC7.js";import{b as u}from"/remocn/library/chunks/chunk-W4CUVND5.js";var s=u(g()),z={slats:12,stagger:.55,direction:"top-down",shadeColor:"#000000"},O=S.bezier(.55,0,.35,1),T={extrapolateLeft:"clamp",extrapolateRight:"clamp"};function G(n,t,i){if(t<=1)return 0;let e=n/(t-1);return i==="bottom-up"?1-e:i==="center"?Math.abs(e-.5)*2:e}var L=({children:n,presentationProgress:t,presentationDirection:i,passedProps:e})=>{let o=M(),{width:P,height:c}=x(),{slats:A,stagger:E,direction:D,shadeColor:R}={...z,...e},p=t;if(i==="entering"){let C=f(p,[0,1],[1.06,1],{...T,easing:S.out(S.cubic)});return(0,s.jsx)(B,{style:{transform:`scale(${C})${o(p>0&&p<1)}`},children:n})}let a=Math.max(1,Math.round(A)),y=Math.min(.9,Math.max(0,E));return(0,s.jsx)(B,{style:{zIndex:2,perspective:c*2.2,perspectiveOrigin:"50% 50%"},children:Array.from({length:a},(C,m)=>{let d=Math.floor(m*c/a),k=Math.floor((m+1)*c/a),V=G(m,a,D)*y,b=O(f(p,[V,V+1-y],[0,1],T)),h=b*90,v=f(h,[76,88],[1,0],T);return v<=0?null:(0,s.jsxs)("div",{style:{position:"absolute",left:0,top:d,width:P,height:k-d+(m<a-1?1:0),overflow:"hidden",transformOrigin:"50% 50%",transform:`rotateX(${h}deg)${o(b>0&&b<1)}`,backfaceVisibility:"hidden",opacity:v},children:[(0,s.jsx)("div",{style:{position:"absolute",left:0,top:-d,width:P,height:c},children:n}),(0,s.jsx)("div",{style:{position:"absolute",inset:0,backgroundColor:R,opacity:Math.sin(h*Math.PI/180)*.75}})]},d)})})};function w(n={}){return{component:L,props:n}}var r=u(g());function W({slats:n,stagger:t,direction:i,shadeColor:e}){let o=F();return(0,r.jsxs)(l,{children:[(0,r.jsx)(l.Sequence,{durationInFrames:o(70),children:(0,r.jsx)(I,{})}),(0,r.jsx)(l.Transition,{timing:q({durationInFrames:o(26)}),presentation:w({slats:n,stagger:t,direction:i,shadeColor:e})}),(0,r.jsx)(l.Sequence,{durationInFrames:o(70),children:(0,r.jsx)($,{})})]})}var Y=n=>{let t=n.slats??12,i=n.stagger??.55,e=n.direction??"top-down",o=n.shadeColor??"#000000";return`import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { venetianBlinds } from "@/components/remocn/venetian-blinds";

export const MyVideo = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={140}>
      <SceneA />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      timing={linearTiming({ durationInFrames: 52 })}
      presentation={venetianBlinds({ slats: ${t}, stagger: ${i}, direction: "${e}", shadeColor: "${o}" })}
    />
    <TransitionSeries.Sequence durationInFrames={140}>
      <SceneB />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);`};export{W as a,Y as b};
