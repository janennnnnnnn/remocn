import{a as ae,b as ue}from"/remocn/library/chunks/chunk-3PP2WLZD.js";import{b as ne,c as oe}from"/remocn/library/chunks/chunk-RCKRDZ45.js";import{a as ve,d as re,e as Y}from"/remocn/library/chunks/chunk-2UHRMXD6.js";import{a as te}from"/remocn/library/chunks/chunk-7MP3QLC7.js";import{b as $}from"/remocn/library/chunks/chunk-W4CUVND5.js";var h=$(ve());var W="gone before you look",X=7,se=4,U=12,C=3;function z(t){let e=t.trim().split(/\s+/).filter(Boolean);return e.length>0?e:W.split(" ")}function K(t=U,e=C){return X+se+Math.max(t,1)+Math.max(e,0)}var k=({phrase:t=W,restDuration:e=U,peakHoldDuration:o=C},{length:u})=>{let a=z(t),s=Math.max(e,1),i=Math.max(o,0),l=i/2,c=K(s,i),f=l+X+s/2,m=Math.max(1,Math.ceil((Math.max(u,0)+f)/c)+1);return Array.from({length:m},(r,n)=>({id:`cycle:${n}`,lane:"Words",label:a[n%a.length],start:n*c-f,length:c,follows:n>0?`cycle:${n-1}`:void 0,beats:{hold:l,arrive:X,rest:s,leave:se}}))};var I=$(te()),j=W,He=.04,Me=1.6,Ue=28,Ce=.85,Ie=.38,Be=.55,xe=.55,Te=.5,Le=3.2,Fe=3.5,De=.95,Ge=1.75,We=1.57,Oe=1,Ne=.42,$e=.16,Ye=.55,Xe=.6,ze=.26,Ke=-.9,N=.9,ke=.07,Se=1,Qe=5,qe=.16,je=3,Ve=.12,Ze=.7,Je=.035,et=.14,be=.028,ie=2.6,ce=.34,tt=1.2,le=.35,rt=.5,nt=[1,.557,.121,.049,.014,0],ot=[0,.08,.8,1],at=[0,.5,.82,.95,1,1],ut=[0,.05,.14,.38,1],fe=[-1,.7,-.45,1],me=Math.PI-N;function he(t,e){let o=t.trim().replace(/^#/,""),u=o.length===3?o.replace(/./g,a=>a+a):o;return/^[0-9a-f]{6}$/i.test(u)?[Number.parseInt(u.slice(0,2),16)/255,Number.parseInt(u.slice(2,4),16)/255,Number.parseInt(u.slice(4,6),16)/255]:[e[0],e[1],e[2]]}function ge(t,e){return(t%e+e)%e}function O(t,e){let o=t.length-1,u=Math.min(Math.max(e,0),1)*o,a=Math.min(Math.floor(u),o-1);return t[a]+(t[a+1]-t[a])*(u-a)}var V=z,st=K;function it({phrase:t=j,restDuration:e=U,peakHoldDuration:o=C}={}){return Math.round(V(t).length*st(e,o))}var vt=it();function ct(t=1){let e=Math.max(t,0);return[.62**e,1,.34**e]}function lt(t,e){let o=0;for(let u=1;u<e.length;u++)e[u].start<=t&&(o=u);return o}function Q(t,e,o){let u=Math.max(Math.floor(o),1),a=lt(t,e),s=e[a],i=s.beat("hold"),l=s.beat("arrive"),c=s.beat("leave"),f=i+l,m=f+s.beat("rest"),r=m+c,n=t-s.start,d=ge(a,u);if(n<i)return{phase:"hang",p:1,psi:N*(n/Math.max(i,1e-6)),cycle:a,wordIndex:d};if(n<f){let R=(n-i)/l;return{phase:"arrive",p:O(nt,R),psi:N+me*O(at,R),cycle:a,wordIndex:d}}if(n<m)return{phase:"rest",p:0,psi:Math.PI,cycle:a,wordIndex:d};if(n<r){let R=(n-m)/c;return{phase:"depart",p:O(ot,R),psi:Math.PI+me*O(ut,R),cycle:a,wordIndex:d}}let y=Math.min(1,(n-r)/Math.max(i,1e-6));return{phase:"hang",p:1,psi:2*Math.PI-N*(1-y),cycle:a,wordIndex:d}}function we({frame:t,fps:e,wordCount:o,chromaticSpread:u,cycles:a}){let s=He*Math.max(e,1),i=s/2,l=Q(t-i,a,o),c=Q(t,a,o),f=Q(t+i,a,o),m=a[c.cycle],r=Math.min(t-m.start,m.end-t),d=o>1&&f.cycle>l.cycle?(a[f.cycle].start-t)/s:2,y=o>1?Math.max(0,1-(2*r)**2/s**2):0;return{before:l,here:c,after:f,swapU:d,swapAmount:y,shutterRatios:ct(u)}}function Ht({frame:t,fps:e=30,phrase:o=j,restDuration:u=U,peakHoldDuration:a=C,chromaticSpread:s=1,speed:i=1},l){let c=V(o),f=t*Math.max(i,0),m=l??ae(k({phrase:o,restDuration:u,peakHoldDuration:a},{length:f+1})),r=we({frame:f,fps:e,wordCount:c.length,chromaticSpread:s,cycles:m.elements}),n=r.here.p;return{phase:r.here.phase,wordIndex:r.here.wordIndex,beforeWordIndex:r.before.wordIndex,afterWordIndex:r.after.wordIndex,cycle:r.here.cycle,motion:n,isResting:r.here.phase==="rest"&&r.before.p===0&&r.after.p===0,swapAmount:r.swapAmount,shutterRatios:r.shutterRatios,thinAmount:xe*n,bloomAmount:Te*n,crtAmount:Se*n,groundAmount:be*n}}function de(t,e,o){let u=Math.sin(o);return e*(Math.sin(t-o)-u)/(1+Math.abs(u))}var ft=`
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = aPos * 0.5 + 0.5;
  gl_Position = vec4(aPos, 0.0, 1.0);
}
`,mt=`
precision highp float;
varying vec2 vUv;

uniform sampler2D uText;
uniform vec2 uRes;
uniform vec2 uHalfPx;
uniform float uAtlasRows;
uniform float uSx;
uniform vec3 uSyQ;
uniform float uCenterY;
uniform float uSwapU;
uniform float uHalfA;
uniform float uHalfB;
uniform vec3 uK;
uniform vec2 uSwapScl;
uniform float uShape;
uniform float uRoll;
uniform float uLag;
uniform float uThin;
uniform float uBloom;
uniform float uGain;
uniform float uExp;
uniform float uFocal;
uniform vec3 uPos;
uniform vec4 uRot;
uniform float uCrt;
uniform float uTime;
uniform vec4 uGlow;
uniform float uGlowAmp;
uniform vec3 uColor;
uniform vec3 uBg;

#define SAMPLES ${Ue}
#define BLOOM_TAPS 4
#define BLOOM_SPREAD ${Le.toFixed(3)}
#define BLOOM_BIAS ${Fe.toFixed(3)}
#define TAU 6.2831853
#define CRT_PITCH ${Qe.toFixed(3)}
#define CRT_MASK ${qe.toFixed(4)}
#define CRT_SCAN_PITCH ${je.toFixed(3)}
#define CRT_SCAN ${Ve.toFixed(4)}
#define CRT_BEAM ${Ze.toFixed(4)}
#define CRT_HUM ${Je.toFixed(4)}
#define CRT_HUM_SPEED ${et.toFixed(4)}

vec2 atlasUv(float sy, float halfIdx, vec2 wordPoint, out float inside) {
  float sx = max(uSx, 1e-4);
  float sv = max(abs(sy), 1e-4);
  vec2 q = vec2(
    (wordPoint.x / sx + uHalfPx.x * 0.5) / uHalfPx.x,
    (wordPoint.y / sv + uHalfPx.y * 0.5) / uHalfPx.y
  );
  inside = step(0.0, q.x) * step(q.x, 1.0) * step(0.0, q.y) * step(q.y, 1.0);
  return vec2(
    clamp(q.x, 0.0, 1.0),
    (clamp(q.y, 0.0, 1.0) + halfIdx) / uAtlasRows
  );
}

float tap(float sy, float halfIdx, vec2 wordPoint, float front) {
  float inside;
  vec2 texturePoint = atlasUv(sy, halfIdx, wordPoint, inside);
  float value = texture2D(uText, texturePoint).r * inside * front;
  return value * mix(1.0, value, uThin);
}

float tapBlur(float sy, float halfIdx, vec2 wordPoint, float front) {
  float inside;
  vec2 texturePoint = atlasUv(sy, halfIdx, wordPoint, inside);
  return texture2D(uText, texturePoint, BLOOM_BIAS).r * inside * front;
}

void main() {
  vec2 pixel = vUv * uRes;
  vec2 center = vec2(uRes.x * 0.5, uRes.y * uCenterY);
  vec2 screenPoint = pixel - center;

  float sinYaw = uRot.x;
  float cosYaw = uRot.y;
  float sinPitch = uRot.z;
  float cosPitch = uRot.w;
  float a1 = -(screenPoint.x * sinYaw + uFocal * cosYaw);
  float b1 = sinPitch * (screenPoint.x * cosYaw - uFocal * sinYaw);
  float c1 = uFocal * uPos.x - screenPoint.x * uPos.z;
  float a2 = -screenPoint.y * sinYaw;
  float b2 = screenPoint.y * sinPitch * cosYaw - uFocal * cosPitch;
  float c2 = uFocal * uPos.y - screenPoint.y * uPos.z;
  float determinant = a1 * b2 - a2 * b1;
  float inverse = 1.0 / (abs(determinant) < 1e-4 ? 1e-4 : determinant);
  float a = (c1 * b2 - c2 * b1) * inverse;
  float b = (a1 * c2 - a2 * c1) * inverse;
  float cameraZ = uPos.z - a * sinYaw + b * sinPitch * cosYaw;
  vec2 wordPoint = vec2(a, b);
  float front = step(uFocal * 0.05, cameraZ);
  vec3 accumulated = vec3(0.0);

  if (abs(uSyQ.y) + abs(uSyQ.z) < 1e-5) {
    accumulated = vec3(tap(uSyQ.x, uHalfA, wordPoint, front));
  } else {
    float offset =
      uLag * (wordPoint.x / uRes.x) - uRoll * (screenPoint.y / uRes.y);
    float weightSum = 0.0;

    for (int i = 0; i < SAMPLES; i++) {
      float u = float(i) / float(SAMPLES - 1) - 0.5;
      float weight = 1.0 - uShape * abs(u) * 2.0;
      weightSum += weight;
      float shiftedU = u + offset;
      vec3 shutterU = shiftedU * uK;
      vec3 sy = uSyQ.x + uSyQ.y * shutterU + uSyQ.z * shutterU * shutterU;
      accumulated.r += weight * tap(
        sy.r * (shutterU.r < uSwapU ? uSwapScl.x : uSwapScl.y),
        shutterU.r < uSwapU ? uHalfA : uHalfB,
        wordPoint,
        front
      );
      accumulated.g += weight * tap(
        sy.g * (shutterU.g < uSwapU ? uSwapScl.x : uSwapScl.y),
        shutterU.g < uSwapU ? uHalfA : uHalfB,
        wordPoint,
        front
      );
      accumulated.b += weight * tap(
        sy.b * (shutterU.b < uSwapU ? uSwapScl.x : uSwapScl.y),
        shutterU.b < uSwapU ? uHalfA : uHalfB,
        wordPoint,
        front
      );
    }

    accumulated /= max(weightSum, 1e-4);

    vec3 halo = vec3(0.0);
    for (int j = 0; j < BLOOM_TAPS; j++) {
      float u =
        (float(j) / float(BLOOM_TAPS - 1) - 0.5) * BLOOM_SPREAD + offset;
      vec3 shutterU = u * uK;
      vec3 sy = uSyQ.x + uSyQ.y * shutterU + uSyQ.z * shutterU * shutterU;
      halo.r += tapBlur(
        sy.r * (shutterU.r < uSwapU ? uSwapScl.x : uSwapScl.y),
        shutterU.r < uSwapU ? uHalfA : uHalfB,
        wordPoint,
        front
      );
      halo.g += tapBlur(
        sy.g * (shutterU.g < uSwapU ? uSwapScl.x : uSwapScl.y),
        shutterU.g < uSwapU ? uHalfA : uHalfB,
        wordPoint,
        front
      );
      halo.b += tapBlur(
        sy.b * (shutterU.b < uSwapU ? uSwapScl.x : uSwapScl.y),
        shutterU.b < uSwapU ? uHalfA : uHalfB,
        wordPoint,
        front
      );
    }
    accumulated += halo * (uBloom / float(BLOOM_TAPS));
    accumulated *= uGain;
  }

  accumulated =
    (1.0 - exp(-accumulated * uExp)) / (1.0 - exp(-uExp));

  vec2 glowDistance =
    (pixel - uGlow.xy) / max(uGlow.zw, vec2(1.0));
  float ground =
    uGlowAmp * (1.0 - smoothstep(0.0, 1.0, length(glowDistance)));
  accumulated += ground * (1.0 - accumulated);

  if (uCrt > 0.0) {
    float luminance = max(max(accumulated.r, accumulated.g), accumulated.b);
    vec3 maskWave = 0.5 + 0.5 * cos(
      TAU * (pixel.x / CRT_PITCH - vec3(0.0, 0.33333, 0.66667))
    );
    vec3 mask = mix(vec3(1.0), maskWave * 2.0, CRT_MASK * uCrt);
    float scanWave = 0.5 + 0.5 * cos(TAU * pixel.y / CRT_SCAN_PITCH);
    float scan =
      1.0 - CRT_SCAN * uCrt * (1.0 - CRT_BEAM * luminance) * (1.0 - scanWave);
    float bar = 0.5 + 0.5 * cos(
      TAU * (pixel.y / uRes.y - uTime * CRT_HUM_SPEED)
    );
    float hum = 1.0 + CRT_HUM * uCrt * (bar * 2.0 - 1.0);
    accumulated *= mask * scan * hum;
  }

  gl_FragColor = vec4(uBg + (uColor - uBg) * accumulated, 1.0);
}
`,ht=["uText","uRes","uHalfPx","uAtlasRows","uSx","uSyQ","uCenterY","uSwapU","uHalfA","uHalfB","uK","uSwapScl","uShape","uRoll","uLag","uThin","uBloom","uGain","uExp","uFocal","uPos","uRot","uCrt","uTime","uGlow","uGlowAmp","uColor","uBg"];function pe(t,e,o){let u=t.createShader(e);if(!u)throw new Error("RushType could not create a WebGL shader");if(t.shaderSource(u,o),t.compileShader(u),!t.getShaderParameter(u,t.COMPILE_STATUS)){let a=t.getShaderInfoLog(u)??"Unknown shader error";throw t.deleteShader(u),new Error(`RushType shader compilation failed: ${a}`)}return u}function dt(t){let e=t.getContext("webgl",{alpha:!1,antialias:!1,depth:!1,stencil:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"});if(!e)return null;let o=pe(e,e.VERTEX_SHADER,ft),u=pe(e,e.FRAGMENT_SHADER,mt),a=e.createProgram();if(!a)throw new Error("RushType could not create a WebGL program");if(e.attachShader(a,o),e.attachShader(a,u),e.bindAttribLocation(a,0,"aPos"),e.linkProgram(a),e.deleteShader(o),e.deleteShader(u),!e.getProgramParameter(a,e.LINK_STATUS)){let n=e.getProgramInfoLog(a)??"Unknown link error";throw e.deleteProgram(a),new Error(`RushType shader linking failed: ${n}`)}let s=e.createBuffer(),i=e.createTexture();if(!s||!i)throw new Error("RushType could not allocate WebGL resources");e.bindBuffer(e.ARRAY_BUFFER,s),e.bufferData(e.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),e.STATIC_DRAW);let l=t.width>=1800?4096:2048,c=l/4,f=Math.round(c*.64);e.bindTexture(e.TEXTURE_2D,i),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,e.LINEAR);let m=document.createElement("canvas");m.width=l,m.height=c;let r=Object.fromEntries(ht.map(n=>[n,e.getUniformLocation(a,n)]));return e.clearColor(0,0,0,1),{gl:e,program:a,buffer:s,texture:i,uniforms:r,atlasWidth:l,halfHeight:c,textureCapHeight:f,maxTextureSize:e.getParameter(e.MAX_TEXTURE_SIZE),scratch:m,atlasKey:"",atlasRows:2,wordHalfWidths:[],wordHalfWidth:1}}function pt(t){if(typeof document>"u")return t;let e=document.createElement("span");e.style.cssText="position:absolute;visibility:hidden;pointer-events:none",e.style.fontFamily=t,e.textContent="Ag",document.body.appendChild(e);let o=getComputedStyle(e).fontFamily;return e.remove(),o||t}function q(t,e,o,u,a){let s=t.scratch.getContext("2d");if(!s)return 1;s.fillStyle="#000",s.fillRect(0,0,t.atlasWidth,t.halfHeight);let i=t.textureCapHeight*1.4;s.font=`${a} ${i}px ${u}`;let l=s.measureText("H").actualBoundingBoxAscent||i*.72;i*=t.textureCapHeight/l,s.font=`${a} ${i}px ${u}`;let c=t.atlasWidth*.92,f=s.measureText(e).width;f>c&&(i*=c/f,s.font=`${a} ${i}px ${u}`),s.fillStyle="#fff",s.textAlign="center",s.textBaseline="alphabetic",s.fillText(e,t.atlasWidth/2,t.halfHeight/2+t.textureCapHeight/2);let m=s.measureText(e).width/2,{gl:r}=t;return r.bindTexture(r.TEXTURE_2D,t.texture),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!0),r.texSubImage2D(r.TEXTURE_2D,0,0,o*t.halfHeight,r.RGBA,r.UNSIGNED_BYTE,t.scratch),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),m}function Rt(t){return 2**Math.ceil(Math.log2(Math.max(t,2)))}function xt({wordCount:t,rowHeight:e,maxTextureSize:o}){let u=Rt(t);return e*u<=o?u:null}function Re(t,e){let{gl:o}=t;o.bindTexture(o.TEXTURE_2D,t.texture),o.texImage2D(o.TEXTURE_2D,0,o.RGBA,t.atlasWidth,t.halfHeight*e,0,o.RGBA,o.UNSIGNED_BYTE,null),t.atlasRows=e}function Tt(t,e,o,u,a,s){let i=xt({wordCount:e.length,rowHeight:t.halfHeight,maxTextureSize:t.maxTextureSize});if(i!==null){let m=`phrase\0${a}\0${s}\0${e.join("\0")}`;return t.atlasKey!==m&&(Re(t,i),t.wordHalfWidths=e.map((r,n)=>q(t,r,n,a,s)),t.gl.generateMipmap(t.gl.TEXTURE_2D),t.atlasKey=m),t.wordHalfWidth=Math.max(t.wordHalfWidths[o]??1,t.wordHalfWidths[u]??1),{firstRow:o,secondRow:u}}let l=e[o]??e[0],c=e[u]??e[0],f=`pair\0${a}\0${s}\0${l}\0${c}`;if(t.atlasKey!==f){Re(t,2);let m=q(t,l,0,a,s),r=q(t,c,1,a,s);t.gl.generateMipmap(t.gl.TEXTURE_2D),t.wordHalfWidths=[m,r],t.atlasKey=f}return t.wordHalfWidth=Math.max(...t.wordHalfWidths,1),{firstRow:0,secondRow:1}}function St(t){let{gl:e}=t;e.deleteProgram(t.program),e.deleteBuffer(t.buffer),e.deleteTexture(t.texture)}function bt({state:t,computed:e,words:o,fontSize:u,fontFamily:a,fontWeight:s,verticalStretch:i,textColor:l,backgroundColor:c,frame:f,fps:m}){let{gl:r,uniforms:n}=t,{firstRow:d,secondRow:y}=Tt(t,o,e.before.wordIndex,e.after.wordIndex,a,s),R=Math.max(u,1)/t.textureCapHeight,v=_e=>R*(1+_e.p*(Math.max(i,1)-1)),B=v(e.before),A=v(e.here),S=v(e.after),L=A,F=2*(S+B-2*A),x=S-B,H=Me*e.here.p*A,E=Math.sqrt(x*x+H*H),_=x<0?-E:E,g=R*(1+e.here.p*(We-1)),M=fe[ge(e.here.cycle,fe.length)]??1,P=e.here.psi*Math.sign(M||1),D=Math.abs(M),T=t.scratch.height>0?t.gl.drawingBufferHeight*Oe:1,w=T*(1-Ne*(1+Math.cos(P))*.5),G=0,p=T*$e*D*Math.sin(P),b=de(P,Ye,Xe),Z=de(P,ze,Ke),J=ke*e.here.p,ee=T/w,ye=r.drawingBufferWidth/2+T*G/w,Ae=r.drawingBufferHeight*(.5+J)+T*p/w,Ee=t.wordHalfWidth*g*ee,Pe=t.textureCapHeight*A*ee;r.viewport(0,0,r.drawingBufferWidth,r.drawingBufferHeight),r.useProgram(t.program),r.bindBuffer(r.ARRAY_BUFFER,t.buffer),r.enableVertexAttribArray(0),r.vertexAttribPointer(0,2,r.FLOAT,!1,0,0),r.activeTexture(r.TEXTURE0),r.bindTexture(r.TEXTURE_2D,t.texture),r.uniform1i(n.uText,0),r.uniform2f(n.uRes,r.drawingBufferWidth,r.drawingBufferHeight),r.uniform2f(n.uHalfPx,t.atlasWidth,t.halfHeight),r.uniform1f(n.uAtlasRows,t.atlasRows),r.uniform1f(n.uSx,g),r.uniform3f(n.uSyQ,L,_,F),r.uniform1f(n.uCenterY,.5+J),r.uniform1f(n.uSwapU,e.swapU),r.uniform1f(n.uHalfA,d),r.uniform1f(n.uHalfB,y),r.uniform3f(n.uK,e.shutterRatios[0],e.shutterRatios[1],e.shutterRatios[2]),r.uniform2f(n.uSwapScl,1+le*e.swapAmount,1-le*e.swapAmount),r.uniform1f(n.uShape,Ce),r.uniform1f(n.uRoll,Ie),r.uniform1f(n.uLag,Be),r.uniform1f(n.uThin,xe*e.here.p),r.uniform1f(n.uBloom,Te*e.here.p),r.uniform1f(n.uGain,(1+De*e.here.p)*(1+rt*e.swapAmount)),r.uniform1f(n.uExp,Ge),r.uniform1f(n.uFocal,T),r.uniform3f(n.uPos,G,p,w),r.uniform4f(n.uRot,Math.sin(b),Math.cos(b),Math.sin(Z),Math.cos(Z)),r.uniform1f(n.uCrt,Se*e.here.p),r.uniform1f(n.uTime,f/Math.max(m,1)),r.uniform4f(n.uGlow,ye,Ae,Math.max(Ee*ie,r.drawingBufferWidth*ce),Math.min(Math.max(Pe*ie,r.drawingBufferHeight*ce),r.drawingBufferHeight*tt)),r.uniform1f(n.uGlowAmp,be*e.here.p),r.uniform3f(n.uColor,l[0],l[1],l[2]),r.uniform3f(n.uBg,c[0],c[1],c[2]),r.clearColor(c[0],c[1],c[2],1),r.clear(r.COLOR_BUFFER_BIT),r.drawArrays(r.TRIANGLES,0,3)}function Mt(t){let{phrase:e=j,fontSize:o=68,fontFamily:u="Arial, Helvetica, sans-serif",fontWeight:a=400,color:s="#ffffff",backgroundColor:i="#000000",verticalStretch:l=7,chromaticSpread:c=1,speed:f=1,timing:m,className:r}=t,n=ne(),{fps:d,width:y,height:R,durationInFrames:v}=oe(),B=ue(k,t,v*Math.max(f,0),m),A=(0,h.useRef)(null),S=(0,h.useRef)(null),[L,F]=(0,h.useState)(!1),[x,H]=(0,h.useState)(!1),[E]=(0,h.useState)(()=>re("rush-type: first frame")),_=(0,h.useRef)(!1),g=(0,h.useMemo)(()=>V(e),[e]),M=(0,h.useMemo)(()=>pt(u),[u]),P=(0,h.useMemo)(()=>he(s,[1,1,1]),[s]),D=(0,h.useMemo)(()=>he(i,[0,0,0]),[i]),T=n*Math.max(f,0),w=we({frame:T,fps:d,wordCount:g.length,chromaticSpread:c,cycles:B.elements});(0,h.useEffect)(()=>{let p=!1;F(!1);let b=()=>{p||F(!0)};return typeof document>"u"||!document.fonts?(b(),()=>{p=!0}):(document.fonts.load(`${Number(a)||400} ${Math.max(o,1)}px ${u}`).then(b,b),()=>{p=!0})},[u,o,a]),(0,h.useLayoutEffect)(()=>{let p=A.current;if(!(!p||S.current||x)){try{let b=dt(p);if(!b){H(!0);return}S.current=b}catch{H(!0)}return()=>{S.current&&St(S.current),S.current=null}}},[x]),(0,h.useLayoutEffect)(()=>{let p=S.current;!p||!L||(bt({state:p,computed:w,words:g,fontSize:o,fontFamily:M,fontWeight:Number(a)||400,verticalStretch:l,textColor:P,backgroundColor:D,frame:T,fps:d}),_.current||(_.current=!0,Y(E)))},[w,T,L,o,a,d,D,E,M,P,l,g]),(0,h.useEffect)(()=>{!x||_.current||(_.current=!0,Y(E))},[E,x]);let G=g[w.here.wordIndex]??g[0];return(0,I.jsxs)("div",{className:r,role:"img","aria-label":`${e}: words stretching into vertical motion blur`,style:{position:"absolute",inset:0,overflow:"hidden",backgroundColor:i},children:[(0,I.jsx)("canvas",{ref:A,width:y,height:R,style:{display:x?"none":"block",width:"100%",height:"100%"}}),x?(0,I.jsx)("div",{style:{position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",color:s,fontFamily:u,fontSize:o,fontWeight:a},children:G}):null]})}export{j as a,V as b,st as c,it as d,vt as e,ct as f,Ht as g,xt as h,Mt as i};
