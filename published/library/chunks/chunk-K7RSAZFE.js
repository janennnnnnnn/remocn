import{a as A,c as E}from"/remocn/library/chunks/chunk-7BI5C53I.js";import{a as q,b as L}from"/remocn/library/chunks/chunk-4L5JLR5V.js";import{c as P,d as $}from"/remocn/library/chunks/chunk-RCKRDZ45.js";import{k as C,m,p as u}from"/remocn/library/chunks/chunk-2UHRMXD6.js";import{a as f}from"/remocn/library/chunks/chunk-7MP3QLC7.js";import{b as S}from"/remocn/library/chunks/chunk-W4CUVND5.js";var s=S(f()),y={colors:["#FF5A1F","#E5322D","#FFB347","#FFF3E0"],origin:"left",intensity:1},R=[{along:0,across:.3,size:.85,alpha:1},{along:-.18,across:.78,size:.7,alpha:.85},{along:.12,across:.55,size:.55,alpha:.9},{along:-.32,across:.12,size:.6,alpha:.7},{along:.05,across:.95,size:.5,alpha:.6}];function w(t){return t<=.5?m.in(m.quad)(t/.5):1-m.out(m.quad)((t-.5)/.5)}function _({p:t,colors:e,origin:o,intensity:i}){let{width:n,height:h}=P(),c=w(t)*i,r=Math.max(n,h),g=C(t,[0,1],[-.25,1.05],{easing:m.bezier(.3,.1,.5,.9)}),l=e.length>0?e:y.colors,d=l[l.length-1],I=Math.exp(-(((t-.5)/.1)**2))*i;return(0,s.jsxs)(u,{style:{pointerEvents:"none"},children:[R.map((p,D)=>{let k=g+p.along;(o==="right"||o==="bottom")&&(k=1-k);let x=o==="left"||o==="right",B=(x?k:p.across)*n,O=(x?p.across:k)*h,F=l[D%Math.max(1,l.length-1)];return(0,s.jsx)(u,{style:{mixBlendMode:"screen",opacity:Math.min(1,Math.sqrt(c)*p.alpha*1.1),background:`radial-gradient(circle ${r*p.size}px at ${B}px ${O}px, color-mix(in srgb, ${F} 55%, ${d}) 0%, ${F} 22%, color-mix(in srgb, ${F} 55%, transparent) 45%, transparent 72%)`}},p.across)}),(0,s.jsx)(u,{style:{backgroundColor:d,opacity:Math.min(.96,I)}})]})}var U=({children:t,presentationProgress:e,presentationDirection:o,passedProps:i})=>{let{colors:n,origin:h,intensity:c}={...y,...i},r=e,g=w(r)*c,l=o==="exiting"?r<.5:r>=.5;return(0,s.jsxs)(u,{style:{opacity:l?1:0},children:[(0,s.jsx)(u,{style:{filter:`brightness(${1+g*g*1.6}) saturate(${1+g*.4})`},children:t}),l&&g>.001?(0,s.jsx)(_,{p:r,colors:n,origin:h,intensity:c}):null]})};function M(t={}){return{component:U,props:t}}var a=S(f()),[T,v,K,b]=y.colors;function z(t,e){return[t??T,v,K,e??b]}function X({origin:t,intensity:e,leakColor:o,blowoutColor:i}){let n=$();return(0,a.jsxs)(L,{children:[(0,a.jsx)(L.Sequence,{durationInFrames:n(70),children:(0,a.jsx)(A,{})}),(0,a.jsx)(L.Transition,{timing:q({durationInFrames:n(20)}),presentation:M({origin:t,intensity:e,colors:z(o,i)})}),(0,a.jsx)(L.Sequence,{durationInFrames:n(70),children:(0,a.jsx)(E,{})})]})}var Y=t=>{let e=t.origin??"left",o=t.intensity??1,i=t.leakColor??T,n=t.blowoutColor??b,c=i.toLowerCase()!==T.toLowerCase()||n.toLowerCase()!==b.toLowerCase()?`, colors: [${z(i,n).map(r=>`"${r}"`).join(", ")}]`:"";return`import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { lightLeak } from "@/components/remocn/light-leak";

export const MyVideo = () => (
  <TransitionSeries>
    <TransitionSeries.Sequence durationInFrames={140}>
      <SceneA />
    </TransitionSeries.Sequence>
    <TransitionSeries.Transition
      timing={linearTiming({ durationInFrames: 40 })}
      presentation={lightLeak({ origin: "${e}", intensity: ${o}${c} })}
    />
    <TransitionSeries.Sequence durationInFrames={140}>
      <SceneB />
    </TransitionSeries.Sequence>
  </TransitionSeries>
);`};export{X as a,Y as b};
