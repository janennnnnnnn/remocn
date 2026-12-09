import{a as A}from"/remocn/library/chunks/chunk-CRS5GCZO.js";import{b as O,c as z}from"/remocn/library/chunks/chunk-RCKRDZ45.js";import{a as U,k as P,l as N,m as f,n as T,p as C,q as _}from"/remocn/library/chunks/chunk-2UHRMXD6.js";import{a as h}from"/remocn/library/chunks/chunk-7MP3QLC7.js";import{b as F}from"/remocn/library/chunks/chunk-W4CUVND5.js";var y=F(U());var v={extrapolateLeft:"clamp",extrapolateRight:"clamp"},Z=f.bezier(.16,1,.3,1),J=f.out(f.quad),ee=f.spring({damping:18,stiffness:120,mass:1}),te=f.spring({damping:26,stiffness:90,mass:1}),ne=f.spring({damping:13,stiffness:140,mass:1}),G=(e,t=5,r=.8,o=1.5,s="remocn-stagger")=>Math.max(0,e**r*t+(_(`${s}-${e}`)-.5)*2*o);var u=F(h()),V={sceneFrames:70,gapFrames:1,enterScale:1.24,enterFadeFrames:5,enterStagger:3,enterStaggerPower:.8,enterStaggerJitter:1,springDamping:30,springStiffness:320,springMass:1,exitFrames:6,exitScale:.84,exitPower:5,bgFadeFrames:4},W=(0,y.createContext)(null),I=e=>({...V,...e}),$=(e,t)=>e.durationInFrames??t.sceneFrames,X=(e,t,r,o)=>{let s=I(r),a=t.map(g=>$(g,s)+s.gapFrames),n=a.reduce((g,p)=>g+p,0),b=o?.loop?(e%n+n)%n:e,i=0;for(;i<t.length-1&&b>=a[i];)b-=a[i],i+=1;let c=Math.min(b,a[i]-1);return{index:i,local:c,dwellFrames:$(t[i],s)}};var Y=(e,t,r,o=()=>"")=>{let s=I(r),a=P(e,[t-s.exitFrames,t],[0,1],v);if(a<=0)return{};let n=a**s.exitPower;return{transform:`scale(${1-(1-s.exitScale)*n})${o(a<1)}`,opacity:1-n}};function j({local:e,config:t,children:r}){let{fps:o}=z();return(0,u.jsx)(W.Provider,{value:{local:e,cfg:I(t),fps:o},children:r})}function w({index:e=0,style:t,children:r}){let o=(0,y.useContext)(W),s=A();if(!o)return(0,u.jsx)("div",{style:t,children:r});let{local:a,cfg:n,fps:b}=o,i=a-G(e,n.enterStagger,n.enterStaggerPower,n.enterStaggerJitter),c=m=>P(N({frame:m,fps:b,config:{damping:n.springDamping,stiffness:n.springStiffness,mass:n.springMass}}),[0,1],[n.enterScale,1]),g=c(i),p=Math.abs(c(i+1)-g)>2e-6||Math.abs(g-c(i-1))>2e-6,d=P(i,[0,n.enterFadeFrames],[0,1],{...v,easing:J});return(0,u.jsx)("div",{style:{...t,transform:`scale(${g})${t?.transform&&t.transform!=="none"?` ${t.transform}`:""}${s(p)}`,opacity:d},children:r})}var H=(e,t)=>(e%t+t*1.5)%t-t/2;function q({scenes:e,config:t,loop:r=!1,style:o}){let s=A(),a=O(),n=I(t),i=e.map(l=>$(l,n)+n.gapFrames).reduce((l,K)=>l+K,0),{index:c,local:g,dwellFrames:p}=X(a,e,n,{loop:r}),d=e.length,m=e[c],L=r?e[(c-1+d)%d]:e[c-1],k=r?e[(c+1)%d]:e[c+1],M=r?(a%i+i)%i:a,R=M-g,x=Math.max(n.bgFadeFrames,.001)/2,E=m.bg;if(L?.bg&&m.bg){let l=M-(R-n.gapFrames/2);r&&(l=H(l,i)),Math.abs(l)<=x&&(E=T(l,[-x,x],[L.bg,m.bg]))}if(k?.bg&&m.bg&&E===m.bg){let l=M-(R+p+n.gapFrames/2);r&&(l=H(l,i)),Math.abs(l)<=x&&(E=T(l,[-x,x],[m.bg,k.bg]))}return(0,u.jsx)(C,{style:{background:E,...o},children:g<p?(0,u.jsx)(C,{style:Y(g,p,n,s),children:(0,u.jsx)(j,{local:g,config:n,children:m.content})}):null})}var S=F(h()),B="var(--font-geist-sans), -apple-system, BlinkMacSystemFont, sans-serif";function D({title:e,note:t,accent:r}){return(0,S.jsxs)(C,{style:{alignItems:"center",justifyContent:"center",gap:20},children:[(0,S.jsx)(w,{index:0,style:{fontFamily:B,fontSize:88,fontWeight:600,letterSpacing:"-0.03em",color:"#f2f2f2"},children:e}),(0,S.jsx)(w,{index:1,style:{fontFamily:B,fontSize:26,fontWeight:400,color:"rgba(242,242,242,0.5)"},children:t}),(0,S.jsx)(w,{index:2,style:{marginTop:8},children:(0,S.jsx)("div",{style:{width:120,height:3,background:r}})})]})}function Se({enterScale:e=1.24,enterStagger:t=3,exitScale:r=.84,exitFrames:o=6}){return(0,S.jsx)(q,{loop:!0,config:{enterScale:e,enterStagger:t,exitScale:r,exitFrames:o},scenes:[{name:"a",bg:"#141318",content:(0,S.jsx)(D,{title:"Shrink",note:"the scene leaves as one group",accent:"#6c6ae8"})},{name:"b",bg:"#1a1922",content:(0,S.jsx)(D,{title:"Hold",note:"one empty frame, the stage changes colour",accent:"#e8776c"})},{name:"c",bg:"#12171a",content:(0,S.jsx)(D,{title:"Land",note:"items settle in, staggered, from above",accent:"#6ce8b0"})}]})}var me=e=>{let t=e.enterScale??1.24,r=e.enterStagger??3,o=e.exitScale??.84,s=e.exitFrames??6;return`import {
  SpringSettleScenes,
  SpringSettleItem,
} from "@/components/remocn/spring-settle";

const Scene = ({ title, note }: { title: string; note: string }) => (
  <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
    <SpringSettleItem index={0}>{title}</SpringSettleItem>
    <SpringSettleItem index={1}>{note}</SpringSettleItem>
  </AbsoluteFill>
);

export const MyVideo = () => (
  <SpringSettleScenes
    config={{
      enterScale: ${t},
      enterStagger: ${r},
      exitScale: ${o},
      exitFrames: ${s},
    }}
    scenes={[
      { name: "a", bg: "#141318", durationInFrames: 70, content: <Scene title="Shrink" note="\u2026" /> },
      { name: "b", bg: "#1a1922", durationInFrames: 70, content: <Scene title="Hold" note="\u2026" /> },
      { name: "c", bg: "#12171a", durationInFrames: 70, content: <Scene title="Land" note="\u2026" /> },
    ]}
  />
);`};export{Se as a,me as b};
