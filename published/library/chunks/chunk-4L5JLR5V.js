import{a as Te}from"/remocn/library/chunks/chunk-WK64RI7N.js";import{a as ee,b as nr,c as Re,f as Le,h as pe,i as Ce,k as we,p as ue,t as Oe,u as Ne,w as le,x as y}from"/remocn/library/chunks/chunk-2UHRMXD6.js";import{a as ce}from"/remocn/library/chunks/chunk-7MP3QLC7.js";import{b as $}from"/remocn/library/chunks/chunk-W4CUVND5.js";var I=$(ee(),1),Ze=$(nr(),1);var ae=$(ee(),1),ye=$(ce(),1),Ae=$(ee(),1),be=$(ee(),1);var Qe=$(ce(),1);var p=$(ce(),1),Sr=$(ee(),1),b=$(ee(),1);var Y=$(ce(),1),zr=$(ee(),1);var er=$(ce(),1),et=r=>({getDurationInFrames:()=>r.durationInFrames,getProgress:({frame:e})=>we(e,[0,r.durationInFrames],[0,1],{easing:r.easing,extrapolateLeft:"clamp",extrapolateRight:"clamp"})});var or=ae.default.createContext(null),ar=ae.default.createContext(null),Xe=({presentationProgress:r,children:e})=>{let t=(0,ae.useMemo)(()=>({enteringProgress:r}),[r]);return(0,ye.jsx)(or.Provider,{value:t,children:e})},Be=({presentationProgress:r,children:e})=>{let t=(0,ae.useMemo)(()=>({exitingProgress:r}),[r]);return(0,ye.jsx)(ar.Provider,{value:t,children:e})},ir=({kinds:r,deleted:e})=>{let t=[...e],n=[],s=!0;for(;s;){s=!1;for(let l=r.length-1;l>=0;l--){if(r[l]!=="connector"||t[l]||!(t[l-1]??!1)&&!(t[l+1]??!1))continue;let f=l-1;for(;f>=0&&t[f];)f--;let m=l+1;for(;m<r.length&&t[m];)m++;let S=f<0&&l===0,C=m>=r.length&&l===r.length-1,_=f<0?l===0:r[f]!=="connector"||C&&f!==0,A=m>=r.length?l===r.length-1:r[m]!=="connector"||S&&m!==r.length-1;_&&A||(t[l]=!0,n.push(l),s=!0)}}return n},Je=r=>Ae.default.Children.toArray(r).reduce((t,n)=>n.type===Ae.default.Fragment?t.concat(Je(n.props.children)):(t.push(n),t),[]),sr=.01,cr=({children:r,presentationProgress:e,presentationDirection:t,passedProps:{direction:n="from-left",enterStyle:s,exitStyle:l}})=>{let f=(0,be.useMemo)(()=>{let S=e===1?e*100:e*100-sr;if(t==="exiting")switch(n){case"from-left":return{transform:`translateX(${S}%)`};case"from-right":return{transform:`translateX(${-e*100}%)`};case"from-top":return{transform:`translateY(${S}%)`};case"from-bottom":return{transform:`translateY(${-e*100}%)`};default:throw new Error(`Invalid direction: ${n}`)}switch(n){case"from-left":return{transform:`translateX(${-100+e*100}%)`};case"from-right":return{transform:`translateX(${100-S}%)`};case"from-top":return{transform:`translateY(${-100+e*100}%)`};case"from-bottom":return{transform:`translateY(${100-S}%)`};default:throw new Error(`Invalid direction: ${n}`)}},[t,e,n]),m=(0,be.useMemo)(()=>({width:"100%",height:"100%",justifyContent:"center",alignItems:"center",...f,...t==="entering"?s:l}),[f,s,l,t]);return(0,Qe.jsx)(ue,{showInTimeline:!1,style:m,children:r})},Ee=r=>({component:cr,props:r??{}}),Me=Te.validateDurationInFrames,{SequenceWithoutSchema:oe,TrackWithoutSchema:ur}=y,lr=({_remotionInternalRender:r=null,...e})=>r?r(e):null,fr={},re=le.withSchema({Component:lr,componentName:"<TransitionSeries.Transition>",componentIdentity:"dev.remotion.transitions.TransitionSeries.Transition",schema:fr,supportsEffects:!1}),mr=({_remotionInternalRender:r=null,...e})=>r?r(e):null,dr={hidden:y.sequenceSchema.hidden},fe=le.withSchema({Component:mr,componentName:"<TransitionSeries.Overlay>",componentIdentity:"dev.remotion.transitions.TransitionSeries.Overlay",schema:dr,supportsEffects:!1}),hr={durationInFrames:y.durationInFramesField,name:y.sequenceSchema.name,hidden:y.sequenceSchema.hidden,showInTimeline:y.sequenceSchema.showInTimeline,freeze:y.freezeField,trimBefore:y.sequenceSchema.trimBefore,playbackRate:y.sequenceSchema.playbackRate,layout:y.sequenceSchema.layout},pr=({offset:r=0,className:e="",_remotionInternalRender:t=null,...n})=>t?t({...n,offset:r,className:e||void 0}):(0,p.jsx)(p.Fragment,{children:n.children}),ge=le.withSchema({Component:pr,componentName:"<TransitionSeries.Sequence>",componentIdentity:"dev.remotion.transitions.TransitionSeries.Sequence",schema:hr,supportsEffects:!1}),Tr={...y.sequenceSchema,...y.sequenceTimingSchema},Er=({children:r})=>{let{fps:e}=Ce(),t=pe(),n=(0,I.useRef)({}),s=(0,I.useRef)({}),l=y.usePendingSequenceDeletions(),f=(0,I.useMemo)(()=>{let E=Je(r),i=E.map(o=>y.OptimisticSequenceDeletion.isElementDeleted(o,l)),a=E.map(o=>I.default.isValidElement(o)?o.type===ge?"sequence":o.type===re||o.type===fe?"connector":"other":"other");if(a.some((o,v)=>o==="sequence"&&i[v]))for(let o of ir({kinds:a,deleted:i}))i[o]=!0;return E.filter((o,v)=>!i[v])},[r,l]),m=f.some(E=>I.default.isValidElement(E)&&E.type===fe),[S,C]=(0,I.useState)(null),_=(0,I.useCallback)(E=>{let i=n?.current?.[E],a=s?.current?.[E];if(!a?.elementImage&&i?.elementImage){a?.draw?.(null,null,0),i?.draw?.(i?.elementImage??null,null,0);return}if(!i?.elementImage&&a?.elementImage){i?.draw?.(null,null,0),a?.draw?.(null,a?.elementImage??null,0);return}(i&&a&&i.progress===a.progress||!i?.elementImage||!a?.elementImage)&&(i?.draw?.(i?.elementImage??null,a?.elementImage??null,i?.progress??a?.progress??0),a?.draw?.(null,null,0))},[]),A=(0,I.useCallback)((E,i,a,o)=>{n.current[o]={elementImage:E,progress:i,draw:a},_(o)},[_]),O=(0,I.useCallback)((E,i,a,o)=>{s.current[o]={elementImage:E,progress:i,draw:a},_(o)},[_]),V=(0,I.useMemo)(()=>{let E=a=>(0,p.jsx)(oe,{from:Math.round(a.overlayFrom),durationInFrames:a.durationInFrames,name:"<TS.Overlay>",_remotionInternalTimelineTrack:{role:"overlay",seriesOffset:null},_remotionInternalDocumentationLink:"https://www.remotion.dev/docs/transitions/transitionseries",controls:a.controls??void 0,hidden:a.hidden,layout:"absolute-fill",premountFor:a.premountFor,postmountFor:a.postmountFor,styleWhilePremounted:a.styleWhilePremounted,styleWhilePostmounted:a.styleWhilePostmounted,children:a.children},`overlay-${a.index}`),i=a=>{let{index:o,transitionOffsets:v,startFrame:L,overlayRenders:F,sequenceDurations:X,pendingOverlayValidation:x}=a;if(o===f.length)return S===null?F.map(E):null;let R=f[o],g=(h={})=>i({...a,...h,index:o+1});if(typeof R=="string"){if(R.trim()==="")return g();throw new TypeError(`The <TransitionSeries /> component only accepts a list of <TransitionSeries.Sequence /> components as its children, but you passed a string "${R}"`)}let P=f[o-1],N=f[o+1],te=typeof P=="string"||typeof P>"u"?!1:P.type===re,ne=typeof P=="string"||typeof P>"u"?!1:P.type===fe;if(R.type===fe){if(ne)throw new TypeError(`A <TransitionSeries.Overlay /> component must not be followed by another <TransitionSeries.Overlay /> component (nth children = ${o-1} and ${o})`);if(te)throw new TypeError(`A <TransitionSeries.Transition /> component must not be followed by a <TransitionSeries.Overlay /> component (nth children = ${o-1} and ${o})`);if(typeof N=="string"||typeof N>"u"?!1:N.type===re)throw new TypeError(`A <TransitionSeries.Overlay /> component must not be followed by a <TransitionSeries.Transition /> component (nth children = ${o} and ${o+1})`);let d=R;return I.default.cloneElement(d,{_remotionInternalRender:u=>{Me(u.durationInFrames,{component:"of a <TransitionSeries.Overlay /> component",allowFloats:!1});let T=u.offset??0;if(Number.isNaN(T))throw new TypeError('The "offset" property of a <TransitionSeries.Overlay /> must not be NaN, but got NaN.');if(!Number.isFinite(T))throw new TypeError(`The "offset" property of a <TransitionSeries.Overlay /> must be finite, but got ${T}.`);if(T%1!==0)throw new TypeError(`The "offset" property of a <TransitionSeries.Overlay /> must be an integer, but got ${T}.`);let M=L+v,U=u.durationInFrames/2,G=M-U+T;if(G<0)throw new TypeError(`A <TransitionSeries.Overlay /> extends before frame 0. The overlay starts at frame ${G}. Reduce the duration or adjust the offset.`);let q=X.length-1;if(q>=0){let J=U-T;if(J>X[q])throw new TypeError(`A <TransitionSeries.Overlay /> extends beyond the previous sequence. The overlay needs ${J} frames before the cut, but the previous sequence is only ${X[q]} frames long.`)}let ve={overlayFrom:G,durationInFrames:u.durationInFrames,overlayOffset:T,halfDuration:U,children:u.children,index:o,controls:u.controls,hidden:u.hidden,premountFor:u.premountFor,postmountFor:u.postmountFor,styleWhilePremounted:u.styleWhilePremounted,styleWhilePostmounted:u.styleWhilePostmounted},j=g({overlayRenders:[...F,ve],pendingOverlayValidation:!0});return S===null?j:(0,p.jsxs)(p.Fragment,{children:[(0,Ze.createPortal)(E(ve),S,`overlay-${o}`),j]})}})}if(R.type===re){if(te)throw new TypeError(`A <TransitionSeries.Transition /> component must not be followed by another <TransitionSeries.Transition /> component (nth children = ${o-1} and ${o})`);if(ne)throw new TypeError(`A <TransitionSeries.Overlay /> component must not be followed by a <TransitionSeries.Transition /> component (nth children = ${o-1} and ${o})`);let h=R;return I.default.cloneElement(h,{_remotionInternalRender:d=>{let u=d.timing.getDurationInFrames({fps:e}),T=L+v-u;return(0,p.jsxs)(p.Fragment,{children:[u>0?(0,p.jsx)(oe,{from:T,durationInFrames:u,name:"<TS.Transition>",_remotionInternalTimelineTrack:{role:"transition",seriesOffset:null},_remotionInternalDocumentationLink:"https://www.remotion.dev/docs/transitions/transitionseries",controls:d.controls??void 0,layout:"none"}):null,g()]})}})}if(R.type!==ge)throw new TypeError(`The <TransitionSeries /> component only accepts a list of <TransitionSeries.Sequence />, <TransitionSeries.Transition />, and <TransitionSeries.Overlay /> components as its children, but got ${R} instead`);let D=typeof P=="string"||typeof P>"u"?null:P.type===re?P:null,c=typeof N=="string"||typeof N>"u"?null:N.type===re?N:null,w=R;return I.default.cloneElement(w,{_remotionInternalRender:h=>{let d=h.durationInFrames,u=d/(h.playbackRate??1);if(h.loop)throw new Error("<TransitionSeries.Sequence> does not accept `loop`. Put a looping <Sequence> inside the <TransitionSeries.Sequence> instead.");let T=`index = ${o}, duration = ${d}`,{durationInFrames:M,children:U,offset:G,controls:q,from:ve,...j}=h,J={...j,_remotionInternalTimelineTrack:{role:"clip",seriesOffset:G??0},_remotionInternalSingleChildren:U};Me(d,{component:"of a <TransitionSeries.Sequence /> component",allowFloats:!0});let Q=G??0;if(Number.isNaN(Q))throw new TypeError(`The "offset" property of a <TransitionSeries.Sequence /> must not be NaN, but got NaN (${T}).`);if(!Number.isFinite(Q))throw new TypeError(`The "offset" property of a <TransitionSeries.Sequence /> must be finite, but got ${Q} (${T}).`);if(Q%1!==0)throw new TypeError(`The "offset" property of a <TransitionSeries.Sequence /> must be finite, but got ${Q} (${T}).`);let Se=v,de=L,_e=x,rr=de+Q,De=0;D&&(De=D.props.timing.getDurationInFrames({fps:e}),Se-=De);let H=rr+Se;de+=u+Q,H<0&&(de-=H,H=0);let tr=[...X,u];if(_e){_e=!1;let B=F[F.length-1];if(!B)throw new Error("Expected an overlay to validate");let k=B.halfDuration+B.overlayOffset;if(k>u)throw new TypeError(`A <TransitionSeries.Overlay /> extends beyond the next sequence. The overlay needs ${k} frames after the cut, but the next sequence is only ${u} frames long.`)}let he=B=>(0,p.jsxs)(p.Fragment,{children:[B,g({transitionOffsets:Se,startFrame:de,sequenceDurations:tr,pendingOverlayValidation:_e})]}),z=c?c.props.timing.getProgress({frame:t-H-u+c.props.timing.getDurationInFrames({fps:e}),fps:e}):null,K=D?D.props.timing.getProgress({frame:t-H,fps:e}):null;if(c&&u<c.props.timing.getDurationInFrames({fps:e}))throw new Error(`The duration of a <TransitionSeries.Sequence /> must not be shorter than the duration of the next <TransitionSeries.Transition />. The transition is ${c.props.timing.getDurationInFrames({fps:e})} frames long, but the sequence is only ${u} frames long (${T})`);if(D&&u<D.props.timing.getDurationInFrames({fps:e}))throw new Error(`The duration of a <TransitionSeries.Sequence /> must not be shorter than the duration of the previous <TransitionSeries.Transition />. The transition is ${D.props.timing.getDurationInFrames({fps:e})} frames long, but the sequence is only ${u} frames long (${T})`);if(c&&D&&z!==null&&K!==null){let B=c.props.presentation??Ee(),k=D.props.presentation??Ee(),ie=B.component,se=k.component;return he((0,p.jsx)(oe,{from:H,durationInFrames:d,...J,name:j.name||"<TS.Sequence>",_remotionInternalDocumentationLink:"https://www.remotion.dev/docs/transitions/transitionseries",controls:q??void 0,children:(0,p.jsx)(ie,{passedProps:B.props??{},presentationDirection:"exiting",presentationProgress:z,presentationDurationInFrames:c.props.timing.getDurationInFrames({fps:e}),onElementImage:()=>{throw new Error("Should not call when exiting")},onUnmount:()=>{throw new Error("Should not call when exiting")},bothEnteringAndExiting:!0,children:(0,p.jsx)(Be,{presentationProgress:z,children:(0,p.jsx)(se,{passedProps:k.props??{},presentationDirection:"entering",presentationProgress:K,presentationDurationInFrames:D.props.timing.getDurationInFrames({fps:e}),onElementImage:(Ue,Ie)=>{O(Ue,z,Ie,o+1),A(Ue,K,Ie,o-1)},onUnmount:()=>{O(null,null,null,o+1),A(null,null,null,o-1)},bothEnteringAndExiting:!0,children:(0,p.jsx)(Xe,{presentationProgress:K,children:U})})})})},o))}if(K!==null&&D){let B=D.props.presentation??Ee(),k=B.component;return he((0,p.jsx)(oe,{from:H,durationInFrames:d,...J,name:j.name||"<TS.Sequence>",_remotionInternalDocumentationLink:"https://www.remotion.dev/docs/transitions/transitionseries",controls:q??void 0,children:(0,p.jsx)(k,{passedProps:B.props??{},presentationDirection:"entering",presentationProgress:K,presentationDurationInFrames:D.props.timing.getDurationInFrames({fps:e}),onElementImage:(ie,se)=>A(ie,K,se,o-1),onUnmount:()=>{A(null,null,null,o-1)},bothEnteringAndExiting:!1,children:(0,p.jsx)(Xe,{presentationProgress:K,children:U})})},o))}if(z!==null&&c){let B=c.props.presentation??Ee(),k=B.component;return he((0,p.jsx)(oe,{from:H,durationInFrames:d,...J,name:j.name||"<TS.Sequence>",_remotionInternalDocumentationLink:"https://www.remotion.dev/docs/transitions/transitionseries",controls:q??void 0,children:(0,p.jsx)(k,{passedProps:B.props??{},presentationDirection:"exiting",presentationProgress:z,presentationDurationInFrames:c.props.timing.getDurationInFrames({fps:e}),onElementImage:(ie,se)=>O(ie,z,se,o+1),onUnmount:()=>{O(null,null,null,o+1)},bothEnteringAndExiting:!1,children:(0,p.jsx)(Be,{presentationProgress:z,children:U})})},o))}return he((0,p.jsx)(oe,{from:H,durationInFrames:d,...J,name:j.name||"<TS.Sequence>",_remotionInternalDocumentationLink:"https://www.remotion.dev/docs/transitions/transitionseries",controls:q??void 0,children:U},o))}})};return i({index:0,transitionOffsets:0,startFrame:0,overlayRenders:[],sequenceDurations:[],pendingOverlayValidation:!1})},[f,e,t,O,A,S]);return(0,p.jsxs)(p.Fragment,{children:[V,m?(0,p.jsx)("div",{ref:C,style:{display:"contents"}}):null]})},vr=r=>{let{children:e,name:t,layout:n,controls:s}=r,l=t??"<TransitionSeries>",f=n??"absolute-fill",m=r.layout==="none"?r:{...r,layout:r.layout??"absolute-fill"};if(Te.ENABLE_V5_BREAKING_CHANGES&&f!=="absolute-fill")throw new TypeError(`The "layout" prop of <TransitionSeries /> is not supported anymore in v5. TransitionSeries' must be absolutely positioned.`);return(0,p.jsx)(ur,{_remotionInternalDocumentationLink:"https://www.remotion.dev/docs/transitions/transitionseries",...m,name:l,controls:s??void 0,children:(0,p.jsx)(Er,{children:e})})},Fe=le.withSchema({Component:vr,componentName:"<TransitionSeries>",componentIdentity:"dev.remotion.transitions.TransitionSeries",schema:Tr,supportsEffects:!1});Fe.Sequence=ge;Fe.Transition=re;Fe.Overlay=fe;var $e=new WeakMap,_r=({children:r,onElementImage:e,onUnmount:t,presentationProgress:n,presentationDirection:s,shader:l,effects:f,effectsOutputSize:m,passedProps:S,bothEnteringAndExiting:C})=>{let _=(0,b.useRef)(null),A=(0,b.useRef)(null),O=(0,b.useMemo)(()=>({width:"100%",height:"100%",position:"absolute",top:0,left:0,right:0,bottom:0}),[]),V=(0,b.useMemo)(()=>({width:"100%",height:"100%",position:"absolute",top:0,left:0,right:0,bottom:0,pointerEvents:"none"}),[]),E=(0,b.useRef)(null),i=(0,b.useRef)(null),[a]=(0,b.useState)(()=>new OffscreenCanvas(1,1)),o=(0,b.useRef)(S);o.current=S;let v=y.useMemoizedEffects({effects:f??[],overrideId:null,runtimeValues:null,videoConfigValues:null}),L=(0,b.useRef)(v);L.current=v;let F=(0,b.useRef)(null),x=!y.useVideoEnabled()||C&&s==="exiting";(0,b.useLayoutEffect)(()=>{if(x)return;let c=_.current;if(!c)return;let w=$e.get(c);w||(w=c.transferControlToOffscreen(),$e.set(c,w));let h=w.getContext("2d");if(!h)throw new Error("Failed to create capture canvas context");let d=l(a);return F.current=d,E.current=w,i.current=h,()=>{d.cleanup(),F.current=null,E.current=null,i.current=null}},[x,l,a]);let Z=y.useEffectChainState(m),{delayRender:R,continueRender:g,cancelRender:P}=Le(),{isRendering:N}=Re(),te=pe(),ne=N?te:null,D=(0,b.useCallback)(async(c,w,h)=>{let d=F.current;if(!d)return;let u=A.current;if(!u)throw new Error("Canvas not found");let T=R("onPaint");try{let M=()=>{let q=u.getContext("2d");if(!q)throw new Error("Failed to create output canvas context");q.clearRect(0,0,u.width,u.height)};if(!c&&!w){d.clear(),M(),g(T);return}let U=c?.width??w?.width??0,G=c?.height??w?.height??0;if(U===0||G===0){d.clear(),M(),g(T);return}a.width=U,a.height=G,d.draw({prevImage:c,nextImage:w,width:U,height:G,time:h,passedProps:o.current}),await y.runEffectChain({state:Z.get(U,G),source:a,effects:L.current??[],width:U,height:G,output:u}),g(T)}catch(M){P(M)}},[P,Z,g,R,a]);return(0,b.useLayoutEffect)(()=>{if(x)return;let c=_.current;if(!c)return;c.getAttribute("content")!=="drawable"&&c.setAttribute("content","drawable"),c.layoutSubtree!==!0&&(c.layoutSubtree=!0);let w=c.firstElementChild;w&&!w.hasAttribute("drawable")&&w.setAttribute("drawable","")}),(0,b.useLayoutEffect)(()=>{if(x)return;let c=_.current;if(!c)throw new Error("Canvas not found");let w=()=>{let h=c.firstElementChild,d=E.current,u=i.current;if(!h||!d||!u)return;let T=c.captureElementImage(h);try{u.reset(),u.drawElementImage(T,0,0)}finally{T.close()}e(d,D)};return c.addEventListener("paint",w),()=>{c.removeEventListener("paint",w)}},[e,s,D,x]),(0,b.useLayoutEffect)(()=>{if(x)return;let c=_.current;if(!c)throw new Error("Canvas not found");let w=R("waiting for transition paint"),h=()=>{g(w)};return c.addEventListener("paint",h,{once:!0}),c.requestPaint?.(),()=>{c.removeEventListener("paint",h),h()}},[n,x,v,Z,ne,g,R]),(0,b.useLayoutEffect)(()=>{if(!x)return()=>{t()}},[t,x]),(0,b.useLayoutEffect)(()=>{if(x)return;let c=_.current;if(!c)return;let w=new ResizeObserver(([h])=>{let d=A.current,u=E.current;if(!d||!u)return;let T=h.devicePixelContentBoxSize[0].inlineSize,M=h.devicePixelContentBoxSize[0].blockSize;u.width=T,u.height=M,d.width=T,d.height=M,c.requestPaint?.()});return w.observe(c,{box:"device-pixel-content-box"}),()=>{w.disconnect()}},[x]),x?r:(0,Y.jsxs)(ue,{showInTimeline:!1,children:[(0,Y.jsx)("canvas",{ref:_,style:O,children:(0,Y.jsx)("div",{style:O,children:r})}),(0,Y.jsx)("canvas",{ref:A,style:V})]})},Rr=r=>{let{isRendering:e}=Re();if(!Ne.isSupported()){if(e)throw new Error(Oe());let t=r.presentationDirection==="entering"?r.presentationProgress>=.5:r.presentationProgress<.5;return(0,Y.jsx)(y.HtmlInCanvasFallback,{label:"Transition is not visible",style:{position:"absolute",inset:0,visibility:t?"visible":"hidden"},children:r.children})}return(0,Y.jsx)(_r,{...r})},me=r=>{let e=t=>{let{passedProps:n,...s}=t,{effects:l,effectsOutputSize:f,...m}=t.passedProps;return(0,Y.jsx)(Rr,{shader:r,passedProps:m,effects:l??null,effectsOutputSize:f??null,...s})};return t=>({component:e,props:t})},W=(r,e)=>{r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,e)},wr="from-left",xr=.5;var Ar=`#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
	v_uv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
	gl_Position = vec4(a_pos, 0.0, 1.0);
}`,Pe=32,br=`#version 300 es
precision highp float;

uniform sampler2D u_prev;
uniform sampler2D u_next;
uniform float u_progress;
uniform vec2 u_direction;
uniform float u_blur_length;

in vec2 v_uv;
out vec4 outColor;

const int SAMPLES = ${Pe};

void main() {
	// Both scenes travel together; the exiting scene wraps around the edges
	// while the entering scene takes over through a crossfade in the middle.
	vec2 slidUv = v_uv - u_direction * u_progress;
	float mixFactor = smoothstep(0.3, 0.7, u_progress);

	vec4 color = vec4(0.0);
	for (int i = 0; i < SAMPLES; i++) {
		float t = (float(i) / float(SAMPLES - 1) - 0.5) * u_blur_length;
		vec2 uv = slidUv + u_direction * t;
		color += mix(texture(u_prev, uv), texture(u_next, uv), mixFactor);
	}

	outColor = color / float(SAMPLES);
}`,gr=`#version 300 es
precision highp float;

uniform sampler2D u_source;
uniform vec2 u_direction;
uniform float u_blur_length;

in vec2 v_uv;
out vec4 outColor;

const int SAMPLES = ${Pe};

void main() {
	vec4 color = vec4(0.0);
	for (int i = 0; i < SAMPLES; i++) {
		float t = ((float(i) + 0.5) / float(SAMPLES) - 0.5) * u_blur_length;
		vec2 uv = v_uv + u_direction * t;
		// The framebuffer texture is stored bottom-up, so flip Y when sampling it.
		color += texture(u_source, vec2(uv.x, 1.0 - uv.y));
	}

	outColor = color / float(SAMPLES);
}`,Ge=(r,e,t)=>{let n=r.createShader(t);if(!n)throw new Error("Failed to create shader");if(r.shaderSource(n,e),r.compileShader(n),!r.getShaderParameter(n,r.COMPILE_STATUS)){let s=r.getShaderInfoLog(n);throw r.deleteShader(n),new Error(`Failed to compile shader: ${s}`)}return n},qe=(r,e)=>{let t=r.createProgram();if(!t)throw new Error("Failed to create WebGL program");let n=Ge(r,Ar,r.VERTEX_SHADER),s=Ge(r,e,r.FRAGMENT_SHADER);if(r.attachShader(t,n),r.attachShader(t,s),r.linkProgram(t),!r.getProgramParameter(t,r.LINK_STATUS)){let l=r.getProgramInfoLog(t);throw r.deleteProgram(t),new Error(`Failed to link program: ${l}`)}return t},xe=r=>{let e=r.createTexture();if(!e)throw new Error("Failed to create texture");return r.bindTexture(r.TEXTURE_2D,e),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.REPEAT),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.REPEAT),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,new Uint8Array([0,0,0,0])),e},yr=r=>{switch(r){case"from-left":return[1,0];case"from-right":return[-1,0];case"from-top":return[0,1];case"from-bottom":return[0,-1];default:throw new Error(`Invalid direction: ${r}`)}};var Fr=r=>{let e=r.getContext("webgl2",{premultipliedAlpha:!0});if(!e)throw new Error("Failed to create WebGL2 context");let t=qe(e,br),n=qe(e,gr),s=xe(e),l=xe(e),f=xe(e),m=e.createFramebuffer();if(!m)throw new Error("Failed to create framebuffer");e.bindFramebuffer(e.FRAMEBUFFER,m),e.framebufferTexture2D(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,f,0),e.bindFramebuffer(e.FRAMEBUFFER,null);let S=1,C=1,_=e.createVertexArray();e.bindVertexArray(_);let A=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,A),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);let O=e.getAttribLocation(t,"a_pos");e.enableVertexAttribArray(O),e.vertexAttribPointer(O,2,e.FLOAT,!1,0,0);let V=e.getUniformLocation(t,"u_prev"),E=e.getUniformLocation(t,"u_next"),i=e.getUniformLocation(t,"u_progress"),a=e.getUniformLocation(t,"u_direction"),o=e.getUniformLocation(t,"u_blur_length"),v=e.getUniformLocation(n,"u_source"),L=e.getUniformLocation(n,"u_direction"),F=e.getUniformLocation(n,"u_blur_length");return{clear:()=>{e.bindFramebuffer(e.FRAMEBUFFER,null),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)},cleanup:()=>{e.deleteProgram(t),e.deleteProgram(n),e.deleteTexture(s),e.deleteTexture(l),e.deleteTexture(f),e.deleteFramebuffer(m),e.deleteBuffer(A),e.deleteVertexArray(_)},draw:({prevImage:R,nextImage:g,width:P,height:N,time:te,passedProps:ne})=>{let{direction:D=wr,blur:c=xr}=ne;if(!R&&!g||R&&(R.width===0||R.height===0)||g&&(g.width===0||g.height===0))return;let h=1-(R?g?te:1:0),d=h*h*h*(h*(h*6-15)+10),u=c*2*Math.min(d,1-d),T=u/(Pe-1),[M,U]=yr(D);e.bindVertexArray(_),(S!==P||C!==N)&&(e.bindTexture(e.TEXTURE_2D,f),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,P,N,0,e.RGBA,e.UNSIGNED_BYTE,null),S=P,C=N),e.bindFramebuffer(e.FRAMEBUFFER,m),e.viewport(0,0,P,N),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.useProgram(t),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,s),R&&W(e,R),e.uniform1i(V,0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,l),g&&W(e,g),e.uniform1i(E,1),e.uniform1f(i,d),e.uniform2f(a,M,U),e.uniform1f(o,u),e.drawArrays(e.TRIANGLE_STRIP,0,4),e.bindFramebuffer(e.FRAMEBUFFER,null),e.viewport(0,0,P,N),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.useProgram(n),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,f),e.uniform1i(v,0),e.uniform2f(L,M,U),e.uniform1f(F,T),e.drawArrays(e.TRIANGLE_STRIP,0,4)}}},st=me(Fr);var Pr=.4,Dr=`#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
	v_uv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
	gl_Position = vec4(a_pos, 0.0, 1.0);
}`,Ur=`#version 300 es
precision highp float;

uniform sampler2D u_prev;
uniform sampler2D u_next;
uniform float u_time;
uniform float u_strength;

in vec2 v_uv;
out vec4 outColor;

const float PI = 3.141592653589793;

float linearEase(float begin, float change, float duration, float time) {
	return change * time / duration + begin;
}

float exponentialEaseInOut(float begin, float change, float duration, float time) {
	if (time == 0.0) {
		return begin;
	}

	if (time == duration) {
		return begin + change;
	}

	float t = time / (duration / 2.0);
	if (t < 1.0) {
		return change / 2.0 * pow(2.0, 10.0 * (t - 1.0)) + begin;
	}

	return change / 2.0 * (-pow(2.0, -10.0 * (t - 1.0)) + 2.0) + begin;
}

float sinusoidalEaseInOut(float begin, float change, float duration, float time) {
	return -change / 2.0 * (cos(PI * time / duration) - 1.0) + begin;
}

float random(vec2 co) {
	return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);
}

vec4 crossFade(vec2 uv, float dissolve) {
	return mix(texture(u_prev, uv), texture(u_next, uv), dissolve);
}

vec4 transition(vec2 uv, float progress) {
	vec2 center = vec2(linearEase(0.25, 0.5, 1.0, progress), 0.5);
	float dissolve = exponentialEaseInOut(0.0, 1.0, 1.0, progress);
	float strength = sinusoidalEaseInOut(0.0, u_strength, 0.5, progress);

	vec4 color = vec4(0.0);
	float total = 0.0;
	vec2 toCenter = center - uv;
	float offset = random(uv);

	for (int i = 0; i <= 40; i++) {
		float percent = (float(i) + offset) / 40.0;
		float weight = 4.0 * (percent - percent * percent);
		color += crossFade(uv + toCenter * percent * strength, dissolve) * weight;
		total += weight;
	}

	return color / total;
}

void main() {
	float progress = 1.0 - u_time;
	outColor = transition(v_uv, progress);
}`,Ve=(r,e,t)=>{let n=r.createShader(t);if(!n)throw new Error("Failed to create shader");if(r.shaderSource(n,e),r.compileShader(n),!r.getShaderParameter(n,r.COMPILE_STATUS)){let s=r.getShaderInfoLog(n);throw r.deleteShader(n),new Error(`Failed to compile shader: ${s}`)}return n},Ir=r=>{let e=r.createProgram();if(!e)throw new Error("Failed to create WebGL program");let t=Ve(r,Dr,r.VERTEX_SHADER),n=Ve(r,Ur,r.FRAGMENT_SHADER);if(r.attachShader(e,t),r.attachShader(e,n),r.linkProgram(e),!r.getProgramParameter(e,r.LINK_STATUS)){let s=r.getProgramInfoLog(e);throw r.deleteProgram(e),new Error(`Failed to link program: ${s}`)}return e},We=r=>{let e=r.createTexture();if(!e)throw new Error("Failed to create texture");return r.bindTexture(r.TEXTURE_2D,e),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,new Uint8Array([0,0,0,0])),e},Lr=r=>{let e=r.getContext("webgl2",{premultipliedAlpha:!0});if(!e)throw new Error("Failed to create WebGL2 context");let t=Ir(e),n=We(e),s=We(e),l=e.createVertexArray();e.bindVertexArray(l);let f=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,f),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);let m=e.getAttribLocation(t,"a_pos");e.enableVertexAttribArray(m),e.vertexAttribPointer(m,2,e.FLOAT,!1,0,0);let S=e.getUniformLocation(t,"u_time"),C=e.getUniformLocation(t,"u_prev"),_=e.getUniformLocation(t,"u_next"),A=e.getUniformLocation(t,"u_strength");return{clear:()=>{e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)},cleanup:()=>{e.deleteProgram(t),e.deleteTexture(n),e.deleteTexture(s)},draw:({prevImage:i,nextImage:a,width:o,height:v,time:L,passedProps:F})=>{let{strength:X=Pr}=F;if(!i&&!a||i&&(i.width===0||i.height===0)||a&&(a.width===0||a.height===0))return;let x=i?a?L:1:0;e.viewport(0,0,o,v),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.useProgram(t),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,n),i&&W(e,i),e.uniform1i(C,0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,s),a&&W(e,a),e.uniform1i(_,1),e.uniform1f(S,x),e.uniform1f(A,X),e.drawArrays(e.TRIANGLE_STRIP,0,4)}}},ct=me(Lr),Cr=6,Or=1.2,Nr=`#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
	v_uv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
	gl_Position = vec4(a_pos, 0.0, 1.0);
}`,Xr=`#version 300 es
precision highp float;

uniform sampler2D u_prev;
uniform sampler2D u_next;
uniform float u_time;
uniform float u_rotation;
uniform float u_scale;
uniform float u_ratio;

in vec2 v_uv;
out vec4 outColor;

const float DEG2RAD = 0.03926990816987241548078304229099;

vec4 transition(vec2 uv, float progress) {
	float phase = progress < 0.5 ? progress * 2.0 : (progress - 0.5) * 2.0;
	float angleOffset = progress < 0.5 ? mix(0.0, u_rotation * DEG2RAD, phase) : mix(-u_rotation * DEG2RAD, 0.0, phase);
	float newScale = progress < 0.5 ? mix(1.0, u_scale, phase) : mix(u_scale, 1.0, phase);

	vec2 center = vec2(0.0, 0.0);
	vec2 p = (uv.xy - vec2(0.5, 0.5)) / newScale * vec2(u_ratio, 1.0);
	float angle = atan(p.y, p.x) + angleOffset;
	float dist = distance(center, p);

	p.x = cos(angle) * dist / u_ratio + 0.5;
	p.y = sin(angle) * dist + 0.5;

	vec4 c = progress < 0.5 ? texture(u_prev, p) : texture(u_next, p);
	return c + (progress < 0.5 ? mix(0.0, 1.0, phase) : mix(1.0, 0.0, phase));
}

void main() {
	float progress = 1.0 - u_time;
	outColor = transition(v_uv, progress);
}`,He=(r,e,t)=>{let n=r.createShader(t);if(!n)throw new Error("Failed to create shader");if(r.shaderSource(n,e),r.compileShader(n),!r.getShaderParameter(n,r.COMPILE_STATUS)){let s=r.getShaderInfoLog(n);throw r.deleteShader(n),new Error(`Failed to compile shader: ${s}`)}return n},Br=r=>{let e=r.createProgram();if(!e)throw new Error("Failed to create WebGL program");let t=He(r,Nr,r.VERTEX_SHADER),n=He(r,Xr,r.FRAGMENT_SHADER);if(r.attachShader(e,t),r.attachShader(e,n),r.linkProgram(e),!r.getProgramParameter(e,r.LINK_STATUS)){let s=r.getProgramInfoLog(e);throw r.deleteProgram(e),new Error(`Failed to link program: ${s}`)}return e},ke=r=>{let e=r.createTexture();if(!e)throw new Error("Failed to create texture");return r.bindTexture(r.TEXTURE_2D,e),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,new Uint8Array([0,0,0,0])),e},Mr=r=>{let e=r.getContext("webgl2",{premultipliedAlpha:!0});if(!e)throw new Error("Failed to create WebGL2 context");let t=Br(e),n=ke(e),s=ke(e),l=e.createVertexArray();e.bindVertexArray(l);let f=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,f),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);let m=e.getAttribLocation(t,"a_pos");e.enableVertexAttribArray(m),e.vertexAttribPointer(m,2,e.FLOAT,!1,0,0);let S=e.getUniformLocation(t,"u_time"),C=e.getUniformLocation(t,"u_prev"),_=e.getUniformLocation(t,"u_next"),A=e.getUniformLocation(t,"u_rotation"),O=e.getUniformLocation(t,"u_scale"),V=e.getUniformLocation(t,"u_ratio");return{clear:()=>{e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)},cleanup:()=>{e.deleteProgram(t),e.deleteTexture(n),e.deleteTexture(s)},draw:({prevImage:o,nextImage:v,width:L,height:F,time:X,passedProps:x})=>{let{rotation:Z=Cr,scale:R=Or}=x;if(!o&&!v||o&&(o.width===0||o.height===0)||v&&(v.width===0||v.height===0))return;let g=o?v?X:1:0;e.viewport(0,0,L,F),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.useProgram(t),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,n),o&&W(e,o),e.uniform1i(C,0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,s),v&&W(e,v),e.uniform1i(_,1),e.uniform1f(S,g),e.uniform1f(A,Z),e.uniform1f(O,R),e.uniform1f(V,L/F),e.drawArrays(e.TRIANGLE_STRIP,0,4)}}},ut=me(Mr),$r=2.31,Gr=`#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
	v_uv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
	gl_Position = vec4(a_pos, 0.0, 1.0);
}`,qr=`#version 300 es
precision highp float;

uniform sampler2D u_prev;
uniform sampler2D u_next;
uniform float u_time;
uniform float u_seed;

in vec2 v_uv;
out vec4 outColor;

#define PI 3.14159265358979323
#define CLAMPS(x) clamp(x, 0.0, 1.0)
#define REPEATS 50.0

float sigmoid(float x, float a) {
	float b = pow(x * 2.0, a) / 2.0;
	if (x > 0.5) {
		b = 1.0 - pow(2.0 - (x * 2.0), a) / 2.0;
	}
	return b;
}

float rand(float co) {
	return fract(sin((co * 24.9898) + u_seed) * 43758.5453);
}

float rand(vec2 co) {
	return fract(sin(dot(co.xy, vec2(12.9898, 78.233))) * 43758.5453);
}

float apow(float a, float b) {
	return pow(abs(a), b) * sign(b);
}

vec3 pow3(vec3 a, vec3 b) {
	return vec3(apow(a.r, b.r), apow(a.g, b.g), apow(a.b, b.b));
}

float smoothMix(float a, float b, float c) {
	return mix(a, b, sigmoid(c, 2.0));
}

float random(vec2 co, float shft) {
	co += 10.0;
	return smoothMix(
		fract(
			sin(
				dot(
					co.xy,
					vec2(12.9898 + (floor(shft) * 0.5), 78.233 + u_seed)
				)
			) * 43758.5453
		),
		fract(
			sin(
				dot(
					co.xy,
					vec2(12.9898 + (floor(shft + 1.0) * 0.5), 78.233 + u_seed)
				)
			) * 43758.5453
		),
		fract(shft)
	);
}

float smoothRandom(vec2 co, float shft) {
	return smoothMix(
		smoothMix(
			random(floor(co), shft),
			random(floor(co + vec2(1.0, 0.0)), shft),
			fract(co.x)
		),
		smoothMix(
			random(floor(co + vec2(0.0, 1.0)), shft),
			random(floor(co + vec2(1.0, 1.0)), shft),
			fract(co.x)
		),
		fract(co.y)
	);
}

vec4 sampleTexture(vec2 p, float progress) {
	return mix(texture(u_prev, p), texture(u_next, p), sigmoid(progress, 10.0));
}

vec4 transition(vec2 p, float progress) {
	vec3 f = vec3(0.0);
	for (float i = 0.0; i < 13.0; i++) {
		f += sin(((p.x * rand(i) * 6.0) + (progress * 8.0)) + rand(i + 1.43)) *
			sin(
				((p.y * rand(i + 4.4) * 6.0) + (progress * 6.0)) +
					rand(i + 2.4)
			);
		f += 1.0 - CLAMPS(
			length(
				p -
					vec2(
						smoothRandom(vec2(progress * 1.3), i + 1.0),
						smoothRandom(vec2(progress * 0.5), i + 6.25)
					)
			) * mix(20.0, 70.0, rand(i))
		);
	}

	f += 4.0;
	f /= 11.0;
	f = pow3(
		f * vec3(1.0, 0.7, 0.6),
		vec3(1.0, 2.0 - sin(progress * PI), 1.3)
	);
	f *= sin(progress * PI);

	p -= 0.5;
	p *= 1.0 + (smoothRandom(vec2(progress * 5.0), 6.3) * sin(progress * PI) * 0.05);
	p += 0.5;

	vec4 blurredImage = vec4(0.0);
	float blurAmount = sin(progress * PI) * 0.03;
	for (float i = 0.0; i < REPEATS; i++) {
		vec2 q = vec2(
			cos(degrees((i / REPEATS) * 360.0)),
			sin(degrees((i / REPEATS) * 360.0))
		) * (rand(vec2(i, p.x + p.y)) + blurAmount);
		vec2 uv2 = p + (q * blurAmount);
		blurredImage += sampleTexture(uv2, progress);
	}

	blurredImage /= REPEATS;
	return blurredImage + vec4(f, 0.0);
}

void main() {
	float progress = 1.0 - u_time;
	outColor = transition(v_uv, progress);
}`,Ye=(r,e,t)=>{let n=r.createShader(t);if(!n)throw new Error("Failed to create shader");if(r.shaderSource(n,e),r.compileShader(n),!r.getShaderParameter(n,r.COMPILE_STATUS)){let s=r.getShaderInfoLog(n);throw r.deleteShader(n),new Error(`Failed to compile shader: ${s}`)}return n},Vr=r=>{let e=r.createProgram();if(!e)throw new Error("Failed to create WebGL program");let t=Ye(r,Gr,r.VERTEX_SHADER),n=Ye(r,qr,r.FRAGMENT_SHADER);if(r.attachShader(e,t),r.attachShader(e,n),r.linkProgram(e),!r.getProgramParameter(e,r.LINK_STATUS)){let s=r.getProgramInfoLog(e);throw r.deleteProgram(e),new Error(`Failed to link program: ${s}`)}return e},je=r=>{let e=r.createTexture();if(!e)throw new Error("Failed to create texture");return r.bindTexture(r.TEXTURE_2D,e),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,new Uint8Array([0,0,0,0])),e},Wr=r=>{let e=r.getContext("webgl2",{premultipliedAlpha:!0});if(!e)throw new Error("Failed to create WebGL2 context");let t=Vr(e),n=je(e),s=je(e),l=e.createVertexArray();e.bindVertexArray(l);let f=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,f),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);let m=e.getAttribLocation(t,"a_pos");e.enableVertexAttribArray(m),e.vertexAttribPointer(m,2,e.FLOAT,!1,0,0);let S=e.getUniformLocation(t,"u_time"),C=e.getUniformLocation(t,"u_prev"),_=e.getUniformLocation(t,"u_next"),A=e.getUniformLocation(t,"u_seed");return{clear:()=>{e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)},cleanup:()=>{e.deleteProgram(t),e.deleteTexture(n),e.deleteTexture(s)},draw:({prevImage:i,nextImage:a,width:o,height:v,time:L,passedProps:F})=>{let{seed:X=$r}=F;if(!i&&!a||i&&(i.width===0||i.height===0)||a&&(a.width===0||a.height===0))return;let x=i?a?L:1:0;e.viewport(0,0,o,v),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.useProgram(t),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,n),i&&W(e,i),e.uniform1i(C,0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,s),a&&W(e,a),e.uniform1i(_,1),e.uniform1f(S,x),e.uniform1f(A,X),e.drawArrays(e.TRIANGLE_STRIP,0,4)}}},lt=me(Wr),Hr=`#version 300 es
in vec2 a_pos;
out vec2 v_uv;
void main() {
	v_uv = vec2(a_pos.x * 0.5 + 0.5, 0.5 - a_pos.y * 0.5);
	gl_Position = vec4(a_pos, 0.0, 1.0);
}`,kr=`#version 300 es
precision highp float;

uniform sampler2D u_prev;
uniform sampler2D u_next;
uniform float u_time;
uniform float u_intensity;

in vec2 v_uv;
out vec4 outColor;

const int PASSES = 20;

vec4 transition(vec2 uv, float progress) {
	vec4 c1 = vec4(0.0);
	vec4 c2 = vec4(0.0);

	float disp = u_intensity * (0.5 - distance(0.5, progress));
	for (int xi = 0; xi < PASSES; xi++) {
		float x = float(xi) / float(PASSES) - 0.5;
		for (int yi = 0; yi < PASSES; yi++) {
			float y = float(yi) / float(PASSES) - 0.5;
			vec2 v = vec2(x, y);
			c1 += texture(u_prev, uv + disp * v);
			c2 += texture(u_next, uv + disp * v);
		}
	}

	c1 /= float(PASSES * PASSES);
	c2 /= float(PASSES * PASSES);
	return mix(c1, c2, progress);
}

void main() {
	float progress = 1.0 - u_time;
	outColor = transition(v_uv, progress);
}`,ze=(r,e,t)=>{let n=r.createShader(t);if(!n)throw new Error("Failed to create shader");if(r.shaderSource(n,e),r.compileShader(n),!r.getShaderParameter(n,r.COMPILE_STATUS)){let s=r.getShaderInfoLog(n);throw r.deleteShader(n),new Error(`Failed to compile shader: ${s}`)}return n},Yr=r=>{let e=r.createProgram();if(!e)throw new Error("Failed to create WebGL program");let t=ze(r,Hr,r.VERTEX_SHADER),n=ze(r,kr,r.FRAGMENT_SHADER);if(r.attachShader(e,t),r.attachShader(e,n),r.linkProgram(e),!r.getProgramParameter(e,r.LINK_STATUS)){let s=r.getProgramInfoLog(e);throw r.deleteProgram(e),new Error(`Failed to link program: ${s}`)}return e},Ke=r=>{let e=r.createTexture();if(!e)throw new Error("Failed to create texture");return r.bindTexture(r.TEXTURE_2D,e),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MAG_FILTER,r.LINEAR),r.texImage2D(r.TEXTURE_2D,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,new Uint8Array([0,0,0,0])),e},jr=r=>{let e=r.getContext("webgl2",{premultipliedAlpha:!0});if(!e)throw new Error("Failed to create WebGL2 context");let t=Yr(e),n=Ke(e),s=Ke(e),l=e.createVertexArray();e.bindVertexArray(l);let f=e.createBuffer();e.bindBuffer(e.ARRAY_BUFFER,f),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),e.STATIC_DRAW);let m=e.getAttribLocation(t,"a_pos");e.enableVertexAttribArray(m),e.vertexAttribPointer(m,2,e.FLOAT,!1,0,0);let S=e.getUniformLocation(t,"u_time"),C=e.getUniformLocation(t,"u_prev"),_=e.getUniformLocation(t,"u_next"),A=e.getUniformLocation(t,"u_intensity");return{clear:()=>{e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT)},cleanup:()=>{e.deleteProgram(t),e.deleteTexture(n),e.deleteTexture(s)},draw:({prevImage:i,nextImage:a,width:o,height:v,time:L,passedProps:F})=>{let{intensity:X=.1}=F;if(!i&&!a||i&&(i.width===0||i.height===0)||a&&(a.width===0||a.height===0))return;let x=i?a?L:1:0;e.viewport(0,0,o,v),e.clearColor(0,0,0,0),e.clear(e.COLOR_BUFFER_BIT),e.useProgram(t),e.activeTexture(e.TEXTURE0),e.bindTexture(e.TEXTURE_2D,n),i&&W(e,i),e.uniform1i(C,0),e.activeTexture(e.TEXTURE1),e.bindTexture(e.TEXTURE_2D,s),a&&W(e,a),e.uniform1i(_,1),e.uniform1f(S,x),e.uniform1f(A,X),e.drawArrays(e.TRIANGLE_STRIP,0,4)}}},ft=me(jr);export{et as a,Fe as b};
