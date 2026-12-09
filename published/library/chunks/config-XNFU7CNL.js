import"/remocn/library/chunks/chunk-W4CUVND5.js";var t={componentName:"pairedFocusPull",importPath:"@/components/remocn/paired-focus-pull",controls:{transitionFrames:{type:"number",default:12,min:3,max:60,step:1,description:"Transition duration (f)",hiddenFromList:!1},blur:{type:"number",default:16,min:0,max:60,step:1,description:"Blur (px)",hiddenFromList:!1},zoom:{type:"number",default:2,min:1,max:4,step:.01,description:"Scale ratio",hiddenFromList:!1},anchorX:{type:"number",default:50,min:0,max:100,step:1,description:"anchorX (%)",hiddenFromList:!1},anchorY:{type:"number",default:50,min:0,max:100,step:1,description:"anchorY (%)",hiddenFromList:!1}},fps:60,durationInFrames:144,compositionWidth:1280,compositionHeight:720,previewBackdrop:{type:"color",value:"#f8f8f8"},getDurationInFrames:o=>{let n=typeof o.speed=="number"?Math.max(.25,o.speed):1;return Math.round(48/n)+Math.round(72/n)+Math.max(1,Math.round(Number(o.transitionFrames??12)*2/n))},snippet:o=>`import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { pairedFocusPull } from "@/components/remocn/paired-focus-pull";
// Put between two opaque scenes. Set fps to your composition's output frame rate.
const fps = 60;
<TransitionSeries.Transition
 timing={linearTiming({durationInFrames: Math.max(1, Math.round(${o.transitionFrames??12} * fps / 30 / ${o.speed??1}))})}
 presentation={pairedFocusPull({blur: ${JSON.stringify(o.blur??16)},zoom: ${JSON.stringify(o.zoom??2)},anchorX: ${JSON.stringify(o.anchorX??50)},anchorY: ${JSON.stringify(o.anchorY??50)}})}
/>`};export{t as config};
