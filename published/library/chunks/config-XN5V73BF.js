import"/remocn/library/chunks/chunk-W4CUVND5.js";var t={componentName:"softFocusDissolve",importPath:"@/components/remocn/soft-focus-dissolve",controls:{transitionFrames:{type:"number",default:9,min:3,max:45,step:.3,description:"Transition duration (f)",hiddenFromList:!1},blur:{type:"number",default:24,min:0,max:60,step:1,description:"Blur",hiddenFromList:!1}},fps:60,durationInFrames:138,compositionWidth:1280,compositionHeight:720,previewBackdrop:{type:"color",value:"#f8f8f8"},getDurationInFrames:o=>{let n=typeof o.speed=="number"?o.speed:1,e=typeof o.transitionFrames=="number"?o.transitionFrames:9;return Math.round(48/n)+Math.round(72/n)+Math.max(1,Math.round(e*2/n))},snippet:o=>`import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { softFocusDissolve } from "@/components/remocn/soft-focus-dissolve";

// Place this between your two TransitionSeries.Sequence scenes.
<TransitionSeries.Transition
  timing={linearTiming({ durationInFrames: ${Math.round(Number(o.transitionFrames??9)*2/Number(o.speed??1))} })}
  presentation={softFocusDissolve({ blur: ${o.blur??24} })}
/>`};export{t as config};
