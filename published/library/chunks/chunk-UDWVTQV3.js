import{a as D,b as L}from"/remocn/library/chunks/chunk-7BI5C53I.js";import{a as R,b as x}from"/remocn/library/chunks/chunk-4L5JLR5V.js";import{a as I}from"/remocn/library/chunks/chunk-CRS5GCZO.js";import{c as E,d as v}from"/remocn/library/chunks/chunk-RCKRDZ45.js";import{a as H,k as l,m,p as M,q}from"/remocn/library/chunks/chunk-2UHRMXD6.js";import{a as P}from"/remocn/library/chunks/chunk-7MP3QLC7.js";import{b as f}from"/remocn/library/chunks/chunk-W4CUVND5.js";var Y=f(H());var p=f(P()),J={columns:40,seed:5,streakColor:"#FFFFFF"},K=.42,A=.14,O=.12,T={extrapolateLeft:"clamp",extrapolateRight:"clamp"},Q=m.in(m.cubic),U=m.out(m.back(1.6)),y=e=>e>5e-4&&e<1-5e-4,W=({children:e,presentationProgress:u,presentationDirection:c,passedProps:s})=>{let G=I(),{width:g,height:h}=E(),{columns:N,seed:$,streakColor:V}={...J,...s},S=Math.max(2,Math.round(N)),_=(0,Y.useMemo)(()=>Array.from({length:S},(t,o)=>{let n=F=>q(`pixel-sort-${$}-${F}-${o}`),i=Math.floor(o*g/S),b=Math.floor((o+1)*g/S);return{left:i,width:b-i+(o<S-1?1:0),meltAt:n("m")*.2,amount:.25+n("a")**2*1.6,glow:.15+n("g")*.75,streakFrom:10+n("s")*50,snapAt:.5+n("t")*(1-.5-A-O)+A}}),[S,$,g]),k=u,z=c==="exiting";return(0,p.jsx)(M,{children:_.map(t=>{let o,n,i,b=1,F="50% 0%",C;if(z){let a=l(k,[t.meltAt,t.meltAt+K],[0,1],T),d=Q(a);C=y(a),o=1+d*t.amount*4,n=0,F=`50% ${t.streakFrom}%`,i=d*t.glow}else{let a=l(k,[t.snapAt-A,t.snapAt],[0,1],T),d=l(k,[t.snapAt,t.snapAt+O],[0,1],T),w=U(d);if(a<=0)return null;C=y(a)||y(d),o=l(w,[0,1],[1+t.amount*3,1]),n=-(1-m.out(m.cubic)(a))*h*1.1,i=(1-Math.min(1,Math.max(0,w)))*Math.max(.5,t.glow),b=l(a,[0,.3],[0,1],T)}return(0,p.jsxs)("div",{style:{position:"absolute",left:t.left,top:0,width:t.width,height:h,overflow:"hidden",opacity:b},children:[(0,p.jsx)("div",{style:{position:"absolute",left:-t.left,top:0,width:g,height:h,transformOrigin:F,transform:`translateY(${n}px) scaleY(${o})${G(C)}`},children:e}),i>.002?(0,p.jsx)("div",{style:{position:"absolute",inset:0,opacity:i,background:`linear-gradient(to bottom, transparent ${t.streakFrom}%, ${V} ${t.streakFrom+30}%, transparent 100%)`}}):null]},t.left)})})};function B(e={}){return{component:W,props:e}}var r=f(P());function st({columns:e,seed:u,streakColor:c}){let s=v();return(0,r.jsxs)(x,{children:[(0,r.jsx)(x.Sequence,{durationInFrames:s(70),children:(0,r.jsx)(D,{})}),(0,r.jsx)(x.Transition,{timing:R({durationInFrames:s(30)}),presentation:B({columns:e,seed:u,streakColor:c})}),(0,r.jsx)(x.Sequence,{durationInFrames:s(70),children:(0,r.jsx)(L,{})})]})}var it=e=>{let u=e.columns??40,c=e.seed??5,s=e.streakColor??"#FFFFFF";return`import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { pixelSort } from "@/components/remocn/pixel-sort";

export const MyVideo = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={140}>
      <SceneA />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      timing={linearTiming({ durationInFrames: 60 })}
      presentation={pixelSort({ columns: ${u}, seed: ${c}, streakColor: "${s}" })}
    />
    <TransitionSeries.Sequence durationInFrames={140}>
      <SceneB />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);`};export{st as a,it as b};
