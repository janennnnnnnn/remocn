import"/remocn/library/chunks/chunk-W4CUVND5.js";var n={componentName:"whiteZoomDissolve",importPath:"@/components/remocn/white-zoom-dissolve",controls:{transitionFrames:{type:"number",default:14.4,min:3,max:45,step:.3,description:"Transition duration (f)",hiddenFromList:!1},blur:{type:"number",default:24,min:0,max:60,step:1,description:"Blur",hiddenFromList:!1},zoom:{type:"number",default:3,min:1,max:6,step:.1,description:"Outgoing zoom",hiddenFromList:!1}},fps:60,durationInFrames:149,compositionWidth:1280,compositionHeight:720,previewBackdrop:{type:"color",value:"#f8f8f8"},getDurationInFrames:o=>{let e=typeof o.speed=="number"?o.speed:1,i=typeof o.transitionFrames=="number"?o.transitionFrames:14.4;return Math.round(48/e)+Math.round(72/e)+Math.max(1,Math.round(i*2/e))},snippet:o=>`import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { whiteZoomDissolve } from "@/components/remocn/white-zoom-dissolve";

// Place this between your two TransitionSeries.Sequence scenes.
<TransitionSeries.Transition
  timing={linearTiming({ durationInFrames: ${Math.round(Number(o.transitionFrames??14.4)*2/Number(o.speed??1))} })}
  presentation={whiteZoomDissolve({ blur: ${o.blur??24}, zoom: ${o.zoom??3} })}
/>`};export{n as config};
