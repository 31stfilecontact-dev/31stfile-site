(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,19115,a=>{"use strict";var b=a.i(60921),c=a.i(75814);let d=[["#061229","#071633","#091B3D","#0B1F44","#0D2450","#112D63","#071633","#091B3D","#0B1F44","#0E2654","#12326E","#19438F","#091B3D","#0B1F44","#0F295C","#15397D","#1E4FA3","#2A6BC4","#0B1F44","#0E2654","#143778","#1C4B9C","#2968BF","#4C92DE","#0A1E42","#0F295C","#18428C","#245EB0","#3B7ED1","#70B1F5","#081938","#0E2654","#153A7E","#1F54A3","#3678CC","#8CC4FF","#07142E","#0B1F44","#112E63","#1A458F","#2B66BA","#64A6ED"],["#081938","#0B1F44","#102C61","#173F87","#2156AD","#2E71CC","#071530","#0A1E42","#0F2A5E","#194491","#2865BD","#488EDB","#061229","#091B3D","#0E2654","#163C82","#2660B5","#60A2EA","#071530","#0B1F44","#112F66","#1A4796","#2E6EC7","#8CC4FF","#091B3D","#0E2654","#14387A","#1E4FA3","#3273CC","#6EB0F5","#0B1F44","#0F2A5E","#153B80","#1D4C9E","#2863BA","#4B90DC","#07142E","#0A1E42","#0F2859","#15397D","#1E4DA1","#3170C7"],["#07142E","#091C40","#0D2450","#12316B","#1A458F","#245CB0","#091C40","#0C234D","#12326E","#1B4A99","#2866BD","#448AD9","#0B1F44","#102B5E","#18428C","#255FB2","#3A7DD1","#75B5F7","#0A1E42","#0F2A5E","#194594","#2968BF","#4C92DE","#8CC4FF","#081836","#0D2450","#143778","#2055A6","#3576C9","#5FA1E8","#061229","#0B1F44","#102C61","#18428C","#245EB0","#3D80D4","#061229","#091B3D","#0D2450","#133470","#1C4996","#2A68BF"],["#0A1E42","#0E2654","#133470","#194491","#2054A3","#2A68BF","#081938","#0C224A","#112E63","#1A4796","#2661B8","#3F82D6","#071530","#0B1F44","#102B5E","#1B4A99","#2F70C9","#69ABF2","#061229","#0A1E42","#12326E","#1F54A3","#3B7ED1","#8CC4FF","#07142E","#0C224A","#153A7E","#245FB2","#478DDA","#7AB9FA","#091B3D","#0E2654","#163C82","#225AA8","#3678CC","#5C9EE6","#0B1F44","#0E2654","#133573","#1B4A99","#2763BA","#4185D9"]],e=[{eyebrow:"DIRECT TAX",title:"Litigation",value:"01",footer:"31stFile",ctaLabel:"Learn more →",detail:"ring",numeral:["#FFFFFF","#8CC4FF"],accent:"#8CC4FF",glow:"#8CC4FF",mesh:d[0]},{eyebrow:"DIRECT TAX",title:"Advisory",value:"02",footer:"31stFile",ctaLabel:"Learn more →",detail:"cross",numeral:["#FFFFFF","#8CC4FF"],accent:"#8CC4FF",glow:"#5DA3EE",mesh:d[1]},{eyebrow:"DIRECT TAX",title:"Compliance\nsupport",value:"03",footer:"31stFile",ctaLabel:"Learn more →",detail:"slider",numeral:["#FFFFFF","#8CC4FF"],accent:"#8CC4FF",glow:"#8CC4FF",mesh:d[2]},{eyebrow:"DIRECT TAX",title:"Tax audit",value:"04",footer:"31stFile",ctaLabel:"Learn more →",detail:"wave",numeral:["#FFFFFF","#8CC4FF"],accent:"#8CC4FF",glow:"#5DA3EE",mesh:d[3]}],f=[0,3,6,8,10,11,12,13,14,16,18,21,25,30,36,45,55,70,88,110],g=[0,.02175,.12069,.22549,.35493,.43254,.51436,.5952,.6751,.83199,.9709,1.12669,1.27958,1.40975,1.53561,1.68385,1.79183,1.89191,1.95233,2],h=(()=>{let a=f.length,b=f.slice(1).map((a,b)=>a-f[b]),c=b.map((a,b)=>(g[b+1]-g[b])/a),d=Array(a).fill(0);for(let e=1;e<a-1;e++)if(c[e-1]*c[e]<=0)d[e]=0;else{let a=2*b[e]+b[e-1],f=b[e]+2*b[e-1];d[e]=(a+f)/(a/c[e-1]+f/c[e])}let e=(c[0]+c[a-2])/2;return d[0]=e,d[a-1]=e,d})();function i(a){if(a<=0)return 0;if(a>=110)return 1;let b=0;for(;b<f.length-2&&a>f[b+1];)b++;let c=f[b+1]-f[b],d=(a-f[b])/c;return((2*d**3-3*d**2+1)*g[b]+(d**3-2*d**2+d)*c*h[b]+(-2*d**3+3*d**2)*g[b+1]+(d**3-d**2)*c*h[b+1])/2}function j(a,b){return b<=110.5?i(110*a/Math.max(1,b)):a<=80?i(a):i(80+(a-80)*30/(b-80))}let k=(110-81.828)/30;function l(a,b=[0,0,0]){let c=(a||"").trim(),d=/^#([0-9a-f]{3,8})$/i.exec(c);if(d){let a=d[1];a.length<=4&&(a=a.split("").map(a=>a+a).join(""));let b=parseInt(a.slice(0,6),16);return[b>>16&255,b>>8&255,255&b]}if(d=/^rgba?\(([^)]+)\)$/i.exec(c)){let a=d[1].split(/[ ,/]+/).filter(Boolean).map(a=>parseFloat(a));return[a[0]||0,a[1]||0,a[2]||0]}if("u">typeof document&&c){let a=document.createElement("canvas");a.width=a.height=1;let b=a.getContext("2d");if(b){b.fillStyle=c,b.fillRect(0,0,1,1);let a=b.getImageData(0,0,1,1).data;return[a[0],a[1],a[2]]}}return b}function m(a,b){return`rgba(${a[0]}, ${a[1]}, ${a[2]}, ${b})`}function n(a,b){let c=1-a;b[0]=c*c*c/6,b[1]=(3*a*a*a-6*a*a+4)/6,b[2]=(-3*a*a*a+3*a*a+3*a+1)/6,b[3]=a*a*a/6}function o(a,b,c){return`${a} ${b}px ${c}`}function p(a,b,c,d,e="0"){return a.font=o(b,100,c),d/(a.measureText(e).actualBoundingBoxAscent||71)*100}function q(a){let[b,c,d]=a,e=Math.cos(d),f=Math.sin(d);if(e<=.02)return[0,1,0];let g=734.103+c,h=g-128*Math.abs(f),i=0,j=0,k=0;for(let a=-360;a<=360;a+=3){let c=Math.exp(-((Math.abs(a-9)/138)**4));if(c<.003)continue;let d=a/1.8/734.103,l=f*d-e;if(1e-4>Math.abs(l))continue;let m=(b-g*d)/l,n=g+m*f;if(n<4||a/1.8/734.103*n*f-n*e>=0)continue;let o=Math.max(0,Math.min(1,(128-Math.abs(m))/(Math.min(2.2*Math.abs((g*e-b*f)/(l*l)/734.103),40)+.5)+.5));if(o<=0)continue;let p=Math.min(1,734.103/n),q=o*p*p*Math.exp(-((Math.max(n-h,0)/36)**1.5))*e*c;i+=q,j+=q*a,k+=q*a*a}if(i<.5)return[0,1,0];let l=j/i,m=Math.max(6,Math.sqrt(Math.max(1,k/i-l*l))/.581);return[l,m,3*i/(1.813*m)]}let r=`#version 300 es
in vec2 aPos;
void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }`,s=`#version 300 es
precision highp float;
precision highp sampler2DArray;
uniform sampler2DArray uTex;
uniform vec2 uRes;
uniform float uUnit;
uniform vec4 uPose[8];
uniform vec3 uGlowCol[8];
uniform vec3 uGlowShape[8];
uniform vec3 uBg;
uniform float uWarp;
uniform float uMix;
out vec4 outColor;

const float F = 734.10;
const float CW = 256.0;
const float CH = 320.0;
const float CR = 10.0;

// horizontal lens: output |u| -> source |u|. Past the start of the flare the slope collapses and then
// turns back, so the outer flare is a hugely stretched (and folded) strip of the card just past |u| = 232
float lensH(float a){
  if (a <= 232.0) return a;
  float k[9] = float[9](232.0, 238.0, 245.0, 253.0, 262.0, 275.0, 295.0, 325.0, 360.0);
  float d[9] = float[9](1.1759, 1.0671, 1.0156, 1.0965, 0.6487, 0.2700, -0.1991, -0.4782, -0.0318);
  float s = 232.0;
  for (int i = 0; i < 8; i++){
    if (a <= k[i]) break;
    float x = min(a, k[i+1]);
    float t = (x - k[i]) / (k[i+1] - k[i]);
    s += (x - k[i]) * mix(1.0, mix(d[i], d[i+1], t * 0.5), uWarp);
  }
  if (a > 360.0) s += (a - 360.0) * mix(1.0, d[8], uWarp);
  return s;
}
float lensS(float a){
  float t = clamp((a - 262.0) / 93.0, 0.0, 2.0);
  return 1.0 + uWarp * (0.42 * pow(t, 1.5) + 0.045 * smoothstep(320.0, 360.0, a));
}

float sdRound(vec2 p, vec2 b, float r){
  vec2 q = abs(p) - b + r;
  return min(max(q.x, q.y), 0.0) + length(max(q, 0.0)) - r;
}

// premultiplied colour of one card along a source ray
vec4 shadeCard(vec4 pose, vec2 ps, float fx, float fy, out float depth){
  depth = 1e9;
  if (pose.w < 0.0) return vec4(0.0);
  float k = ps.x / F;
  float c = cos(pose.z), sn = sin(pose.z);
  float den = sn * k - c;
  if (abs(den) < 1e-5) return vec4(0.0);
  float A = pose.x, B = F + pose.y;
  float s = (A - B * k) / den;
  float t = B + s * sn;
  if (t < 4.0) return vec4(0.0);
  float y = t * ps.y / F;
  float dsdk = (B * c - A * sn) / (den * den);
  float fs = min(abs(dsdk / F) * fx, 48.0);
  float fyc = min(t / F * fy, 48.0);
  vec2 p = vec2(s, y);
  float d = sdRound(p, vec2(CW, CH) * 0.5, CR);
  vec2 q = abs(p) - vec2(CW, CH) * 0.5 + CR;
  vec2 n = q.x > q.y ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  if (q.x > 0.0 && q.y > 0.0) n = normalize(q);
  float fp = length(vec2(fs * n.x, fyc * n.y)) + 1e-4;
  if (d > fp) return vec4(0.0);
  float cov = clamp(0.5 - d / fp, 0.0, 1.0);
  if (cov <= 0.0) return vec4(0.0);
  vec2 uv = vec2(s / CW + 0.5, 0.5 - y / CH);
  vec4 tex = textureGrad(uTex, vec3(uv, pose.w), vec2(fs / CW, 0.0), vec2(0.0, fyc / CH));
  depth = t;
  return vec4(tex.rgb, 1.0) * cov;
}

vec4 scene(vec2 ps, float fx, float fy, int base){
  vec4 col[4];
  float dep[4];
  for (int i = 0; i < 4; i++) col[i] = shadeCard(uPose[base + i], ps, fx, fy, dep[i]);
  // sort by depth (4 entries)
  for (int i = 0; i < 3; i++)
    for (int j = 0; j < 3; j++)
      if (j < 3 - i && dep[j] > dep[j+1]) {
        float td = dep[j]; dep[j] = dep[j+1]; dep[j+1] = td;
        vec4 tc = col[j]; col[j] = col[j+1]; col[j+1] = tc;
      }
  vec4 acc = vec4(0.0);
  for (int i = 0; i < 4; i++) acc += (1.0 - acc.a) * col[i];
  return acc;
}

// the top and bottom glows: every card that faces the viewer lays one whole soft ellipse of its glow
// colour (centre, half width and strength come from glowShape on the CPU), so during a turn the bands
// slide, narrow and cross-fade colour but are never cut off
vec4 glowAt(vec2 pu, float halfH, int base){
  vec4 sum = vec4(0.0);
  // the bands sit just inside the top and bottom of a 5:4 stage; taller stages keep them near the cards
  float gH = min(halfH, 288.0);
  float dy = min(abs((gH - 11.0) - pu.y), abs(pu.y + (gH - 12.0)));
  if (dy > 40.0) return sum;
  for (int i = 0; i < 4; i++){
    vec3 sh = uGlowShape[base + i];
    if (sh.z <= 0.0) continue;
    float E = exp(-pow(abs(pu.x - sh.x) / sh.y, 4.0));
    if (E < 0.002) continue;
    float v = exp(-pow(dy / (18.5 * (0.45 + 0.55 * sqrt(E))), 3.0));
    float w = sh.z * E * v;
    sum += vec4(uGlowCol[base + i] * w, w);
  }
  return sum;
}

vec3 stage(vec2 pu, float halfH, int base){
  vec4 g = glowAt(pu, halfH, base);
  if (g.a <= 0.0) return uBg;
  float I = clamp(g.a, 0.0, 1.0);
  vec3 drop = uBg - g.rgb / g.a;
  return uBg - drop * I;
}

vec3 render(vec2 pu, float halfH, int base){
  // stages wider than 5:4 simply run the outermost flare column on to the edge
  float au = min(abs(pu.x), 360.0);
  float px = 1.0 / uUnit;
  vec3 bg = stage(pu, halfH, base);
  if (au < 236.0 || uWarp <= 0.0) {
    vec4 c = scene(pu, px, px, base);
    return c.rgb + (1.0 - c.a) * bg;
  }
  // single-pass lens blur in pure navy/sky tones (no rainbow RGB channel splitting)
  float S0 = lensS(au);
  float sg = pu.x < 0.0 ? -1.0 : 1.0;
  float blur = 1.0 + 24.0 * pow(smoothstep(240.0, 340.0, au), 1.5) * uWarp;
  float fyb = 1.0 + 12.0 * smoothstep(280.0, 352.0, au) * uWarp;
  float gain = 1.0 + 0.12 * smoothstep(285.0, 350.0, au) * uWarp;
  float h = lensH(au);
  float h0 = lensH(au - 0.5);
  float h1 = lensH(au + 0.5);
  float fx = px * max(abs(h1 - h0), 0.02) * blur;
  vec4 c = scene(vec2(sg * h, pu.y / S0), fx, px / S0 * fyb, base);
  c.rgb = min(c.rgb * gain, vec3(c.a));
  return c.rgb + (1.0 - c.a) * bg;
}

void main(){
  vec2 fc = gl_FragCoord.xy;
  vec2 pu = (fc - 0.5 * uRes) / uUnit;
  float halfH = 0.5 * uRes.y / uUnit;
  vec3 col = render(pu, halfH, 0);
  if (uMix > 0.0) col = mix(col, render(pu, halfH, 4), uMix);
  outColor = vec4(col, 1.0);
}`;function t(a){let b=a.getContext("webgl2",{antialias:!1,alpha:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1});if(!b)return null;let c=(a,c)=>{let d=b.createShader(a);return(b.shaderSource(d,c),b.compileShader(d),b.getShaderParameter(d,b.COMPILE_STATUS))?d:(console.warn(b.getShaderInfoLog(d)),null)},d=c(b.VERTEX_SHADER,r),e=c(b.FRAGMENT_SHADER,s);if(!d||!e)return null;let f=b.createProgram();if(b.attachShader(f,d),b.attachShader(f,e),b.bindAttribLocation(f,0,"aPos"),b.linkProgram(f),!b.getProgramParameter(f,b.LINK_STATUS))return console.warn(b.getProgramInfoLog(f)),null;let g=b.createBuffer();b.bindBuffer(b.ARRAY_BUFFER,g),b.bufferData(b.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),b.STATIC_DRAW),b.enableVertexAttribArray(0),b.vertexAttribPointer(0,2,b.FLOAT,!1,0,0);let h=b.createTexture(),i={};for(let a of["uTex","uRes","uUnit","uPose","uGlowCol","uGlowShape","uBg","uWarp","uMix"])i[a]=b.getUniformLocation(f,a);return h.aniso=b.getExtension("EXT_texture_filter_anisotropic"),{gl:b,prog:f,tex:h,loc:i,layers:0,texW:0}}function u(a,b,c,d,e,f,g,h){a.setTransform(1,0,0,1,0,0),a.fillStyle=g,a.fillRect(0,0,b,c);let i=Math.min(c/2/d,288);for(let f of e){if(f.layer<0)continue;let[e,g,j]=q(f.pose),k=.9*Math.min(1,j);if(k<.01)continue;let l=1.35*g*d,m=h[f.layer]||[127,208,240],n=`${m[0]}, ${m[1]}, ${m[2]}`;for(let f of[c/2-(i-11)*d,c/2+(i-12)*d]){a.save(),a.translate(b/2+e*d,f),a.scale(1,20*d/l);let c=a.createRadialGradient(0,0,0,0,0,l);c.addColorStop(0,`rgba(${n}, ${k})`),c.addColorStop(.55,`rgba(${n}, ${.55*k})`),c.addColorStop(1,`rgba(${n}, 0)`),a.fillStyle=c,a.fillRect(-l,-l,2*l,2*l),a.restore()}}let j=(a,e,f)=>{let g=734.103+e;return[b/2+734.103*a/g*d,c/2-734.103*f/g*d]},k=e.filter(a=>a.layer>=0).map(a=>({...a,depth:a.pose[1]})).sort((a,b)=>b.depth-a.depth),l=1.5/Math.max(d,.25),m=a=>{let b=Math.abs(a)-118;return b<=0?160:150+Math.sqrt(Math.max(0,100-Math.min(b,10)**2))};for(let b of k){let[c,d,e]=b.pose,g=f[b.layer];if(!g)continue;let h=g.width/256,i=Math.cos(e),k=Math.sin(e),n=(a,b)=>j(c+a*i,d+a*k,b);for(let b=0;b<32;b++){let c=-128+256*b/32-(b>0?l:0),e=-128+256*(b+1)/32+(b<31?l:0);if(734.103+d+c*k<10||734.103+d+e*k<10)continue;let f=Math.abs(c)>117||Math.abs(e)>117?6:1;a.save(),a.beginPath();for(let b=0;b<=f;b++){let d=Math.max(-128,Math.min(128,c+(e-c)*b/f)),g=n(d,m(d));0===b?a.moveTo(g[0],g[1]):a.lineTo(g[0],g[1])}for(let b=f;b>=0;b--){let d=Math.max(-128,Math.min(128,c+(e-c)*b/f)),g=n(d,-m(d));a.lineTo(g[0],g[1])}a.closePath(),a.clip();let i=(c+e)/2,j=n(c,160),o=n(e,160),p=n(i,160),q=n(i,-160),r=(c+128)*h,s=(e-c)*h,t=(o[0]-j[0])/s,u=(o[1]-j[1])/s,v=(q[0]-p[0])/g.height*1.025,w=(q[1]-p[1])/g.height*1.025,x=(i+128)*h,y=(p[0]+q[0])/2-t*x-v*(g.height/2),z=(p[1]+q[1])/2-u*x-w*(g.height/2);a.setTransform(t,u,v,w,y,z);let A=Math.max(0,r-1),B=Math.min(g.width,r+s+1);a.drawImage(g,A,0,B-A,g.height,A,0,B-A,g.height),a.restore()}}}let v=(a,b)=>(a%b+b)%b;function w({cards:a=e,index:d,defaultIndex:f=0,onIndexChange:g,onCardClick:h,autoplay:r=!0,interval:s=3.6667,step:x=1,background:y="#0B1F44",glow:z,warp:A=1,font:B='var(--font-inter-tight), ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Helvetica Neue", Arial, sans-serif',seconds:C,ariaLabel:D="Service cards",className:E,style:F}){let G=c.useRef(null),H=c.useRef(null),I=function(){let[a,b]=c.useState(!1);return c.useEffect(()=>{if(!window.matchMedia)return;let a=window.matchMedia("(prefers-reduced-motion: reduce)"),c=()=>b(a.matches);return c(),a.addEventListener?.("change",c),()=>a.removeEventListener?.("change",c)},[]),a}(),J=c.useMemo(()=>{let b=a&&a.length?a:e,c=[];for(;c.length<4;)c.push(...b);return c},[a]),K=a&&a.length?a.length:e.length,L=J.length,M=Math.max(1,Math.round(x)),N=Math.max(.5,s),O=void 0!==d,[P,Q]=c.useState(f),R=O?d:P,S=c.useRef(R).current,T=c.useRef({P:R,from:R,to:R,t0:0,n:110,v:0,mode:"rest",nextAuto:1/0,autoPending:!1,fadeFrom:R,fadeT0:0,dragX:0,dragP:0,downX:0,moved:!1,lastT:0,visible:!0,hiddenAt:0,hovered:!1,focused:!1}),U=c.useRef({onIndexChange:g,onCardClick:h,controlled:O,autoplay:r,gap:N,stepN:M,seconds:C,reduced:I,realCount:K});c.useEffect(()=>{U.current={onIndexChange:g,onCardClick:h,controlled:O,autoplay:r,gap:N,stepN:M,seconds:C,reduced:I,realCount:K}});let V=c.useRef({kick:()=>{},draw:()=>{}}),W=c.useRef(R),X=c.useCallback(a=>{let b=U.current;b.onIndexChange&&b.onIndexChange(v(a,b.realCount)),b.controlled||Q(a)},[]);c.useEffect(()=>{let a=T.current,b=W.current;if(W.current=R,b===R)return;let c=R-b;U.current.controlled&&Math.abs(c)>K/2&&(c-=Math.sign(c)*K);let d=performance.now()/1e3,e=a.autoPending;if(a.autoPending=!1,U.current.reduced)a.fadeFrom=a.P,a.P=Math.round(a.P)+c,a.mode="fade",a.fadeT0=d;else if("spring"!==a.mode){let b=Math.round(a.P-.06511)+c;a.from=a.P,a.to=b+.06511,a.t0=d,a.n=e?30*U.current.gap:110,a.mode="spin"}e||(a.nextAuto=d+U.current.gap),V.current.kick()},[R,K]),c.useEffect(()=>{let a=G.current,b=H.current;if(!a||!b)return;let c=t(b),d=null;c||(d=b.getContext("2d"));let e=[],f=0,g=0,h=!1,r=l(y,[11,31,68]),s=z?l(z):null,w=J.map(a=>s||l(a.glow||"#8CC4FF")),x=0,C=0,D=1,E=()=>{let d,g=a.getBoundingClientRect(),h=Math.min(window.devicePixelRatio||1,2);x=Math.max(2,Math.round(g.width*h)),C=Math.max(2,Math.round(g.height*h)),b.width!==x&&(b.width=x),b.height!==C&&(b.height=C);let i=g.width<640?540:720,j=Math.min(1024,Math.max(256,Math.round(256*(D=Math.min(x/i,C/410))*1.25)));j!==f&&(d=function(a,b){if(b&&!b.includes("var("))return b;let c=getComputedStyle(a),d=c.getPropertyValue("--font-inter-tight").trim(),e=c.fontFamily;return d?`${d}, ui-sans-serif, system-ui, sans-serif`:e||"ui-sans-serif, system-ui, sans-serif"}(a,B),e=J.map(a=>{let b=document.createElement("canvas");return b.width=j,b.height=Math.round(320*j/256),!function(a,b,c){let d=a.width,e=a.height,f=a.getContext("2d");if(!f)return;let g=d/256;f.setTransform(1,0,0,1,0,0),f.clearRect(0,0,d,e),function(a,b,c,d){let e=function(a){let b=(a&&a.length?a:["#1d1d3a","#3b2f8f","#2a6fd6","#0d0d24"]).map(a=>l(a)),c=[];for(let a=0;a<7;a++)for(let d=0;d<6;d++)if(42===b.length)c.push(b[6*a+d]);else{let e=Math.min(b.length-1,Math.round((6*a+d)/41*(b.length-1)));c.push(b[e])}return c}(d),f=a.createImageData(b,c),g=f.data,h=new Float32Array(4*b),i=new Int32Array(4*b),j=[0,0,0,0];for(let a=0;a<b;a++){let c=(a+.5)/b*5,d=Math.floor(c);n(c-d,j);for(let b=0;b<4;b++)h[4*a+b]=j[b],i[4*a+b]=Math.min(5,Math.max(0,d-1+b))}let k=new Float32Array(18),m=1234567;for(let a=0;a<c;a++){let d=(a+.5)/c*6,f=Math.floor(d);n(d-f,j),k.fill(0);for(let a=0;a<4;a++){let b=Math.min(6,Math.max(0,f-1+a)),c=j[a];for(let a=0;a<6;a++){let d=e[6*b+a];k[3*a]+=d[0]*c,k[3*a+1]+=d[1]*c,k[3*a+2]+=d[2]*c}}for(let c=0;c<b;c++){let d=0,e=0,f=0;for(let a=0;a<4;a++){let b=h[4*c+a],g=3*i[4*c+a];d+=k[g]*b,e+=k[g+1]*b,f+=k[g+2]*b}let j=((m=0x41c64e6d*m+12345&0x7fffffff)/0x7fffffff-.5)*1.6,l=(a*b+c)*4;g[l]=d+j,g[l+1]=e+j,g[l+2]=f+j,g[l+3]=255}}a.putImageData(f,0,0)}(f,d,e,b.mesh),f.setTransform(g,0,0,g,0,0),f.textBaseline="alphabetic";let h=[255,255,255],i=[140,196,255],j=l(b.accent||"#8CC4FF");f.strokeStyle=m(i,.24),f.lineWidth=1,f.beginPath(),f.roundRect(8,8,240,304,7),f.stroke(),f.fillStyle=m(i,.22),f.fillRect(20,50,216,.8);let k=b.detail||"none";if("ring"===k)for(let a=0;a<64;a++){let b=a/64*Math.PI*2;f.strokeStyle=m(j,.16),f.lineWidth=.8,f.beginPath(),f.moveTo(184+42*Math.cos(b),128+42*Math.sin(b)),f.lineTo(184+49*Math.cos(b),128+49*Math.sin(b)),f.stroke()}else if("wave"===k)for(let a=0;a<38;a++){let b=22+5.6*a,c=3+7*Math.abs(Math.sin(1.4*a)*Math.cos(.6*a));f.fillStyle=m(j,18===a?.36:.14),f.fillRect(b,232-c,1.4,2*c)}else"slider"===k?(f.fillStyle=m(j,.2),f.fillRect(20,234,216,1.2),f.fillStyle=m(h,.42),f.beginPath(),f.arc(168,234.6,3.6,0,2*Math.PI),f.fill()):"cross"===k&&(f.fillStyle=m(j,.16),f.fillRect(190,74,.8,128),f.fillRect(126,138,108,.8));if(b.eyebrow){let a=p(f,700,c,6.8,"H");f.font=o(700,a,c),f.fillStyle=m(i,.92),f.fillText(b.eyebrow.toUpperCase(),20,34)}let q=p(f,700,c,14,"0");f.font=o(700,q,c),f.fillStyle=m(h,.95),f.textAlign="right",f.fillText(b.value||"01",236,37),f.textAlign="left";let r=p(f,600,c,16.5,"H");f.font=o(600,r,c);let s=function(a,b){let c=(b||"").split("\n"),d=[];for(let b of c){let c=b.trim().split(/\s+/).filter(Boolean);if(0===c.length)continue;let e=c[0];for(let b=1;b<c.length;b++){let f=`${e} ${c[b]}`;a.measureText(f).width<=214?e=f:(d.push(e),e=c[b])}d.push(e)}return d.slice(0,3)}(f,b.title||""),t=1.22*r,u=166-(s.length-1)*t/2;if(f.fillStyle=m(h,.98),s.forEach((a,b)=>{f.fillText(a,20,u+b*t)}),b.footer){let a=p(f,500,c,6.8,"H");f.font=o(500,a,c),f.fillStyle=m(i,.72),f.fillText(b.footer.toUpperCase(),20,296)}let v=b.ctaLabel||"Learn more →",w=p(f,600,c,8.2,"H");f.font=o(600,w,c);let x=f.measureText(v).width;f.fillStyle=m(i,.16),f.beginPath(),f.roundRect(236-x-18,280,x+18,22,11),f.fill(),f.strokeStyle=m(i,.42),f.lineWidth=.8,f.stroke(),f.fillStyle=m(h,.98),f.textAlign="right",f.fillText(v,227,294.5),f.textAlign="left"}(b,a,d),b}),f=j,c&&function(a,b){let{gl:c,tex:d}=a,e=b[0].width,f=b[0].height;c.bindTexture(c.TEXTURE_2D_ARRAY,d),c.texImage3D(c.TEXTURE_2D_ARRAY,0,c.RGBA8,e,f,b.length,0,c.RGBA,c.UNSIGNED_BYTE,null),b.forEach((a,b)=>{c.texSubImage3D(c.TEXTURE_2D_ARRAY,0,0,0,b,e,f,1,c.RGBA,c.UNSIGNED_BYTE,a)}),c.generateMipmap(c.TEXTURE_2D_ARRAY),c.texParameteri(c.TEXTURE_2D_ARRAY,c.TEXTURE_MIN_FILTER,c.LINEAR_MIPMAP_LINEAR),c.texParameteri(c.TEXTURE_2D_ARRAY,c.TEXTURE_MAG_FILTER,c.LINEAR),c.texParameteri(c.TEXTURE_2D_ARRAY,c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE),c.texParameteri(c.TEXTURE_2D_ARRAY,c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE);let g=d.aniso;g&&c.texParameterf(c.TEXTURE_2D_ARRAY,g.TEXTURE_MAX_ANISOTROPY_EXT,8),a.layers=b.length,a.texW=e}(c,e))},F=a=>Array.from({length:L},(b,c)=>({c,q:v(c-a+L/2,L)-L/2})).sort((a,b)=>Math.abs(a.q)-Math.abs(b.q)).slice(0,4).map(({c:a,q:b})=>Math.abs(b)>2.05?{pose:[0,0,0],layer:-1}:{pose:function(a){let b,c,d=a;1>Math.abs(d)&&(d-=.01087*Math.sin(Math.PI*d)**2);let e=d<0?-1:1,f=Math.abs(d);if(f<=.46401){let a=f/.46401,b=-128+293.774*Math.pow(a,1.31454),c=1.44638*Math.pow(a,1.10948);return[e*(b+128*Math.cos(c)),35.354*a**4+128*Math.sin(c),e*c]}let g=1.44638*1.10948/.46401;if(f<=.74999){let a=.74999-.46401,d=(f-.46401)/(.74999-.46401),e=2*d**3-3*d**2+1,h=d**3-2*d**2+d,i=-2*d**3+3*d**2;b=197.54247180514218*e+h*(.74999-.46401)*(832.261533070408-254.02118848467325*g)*.69311+204.525*i+(d**3-d**2)*(.74999-.46401)*203.134*.04614,c=289.37518848467323*e+h*a*(141.416/.46401+31.768471805142184*g)*.69311+355.405*i}else{let a=f-.74999;b=204.525+203.134*a+229.26*a*a,c=355.405}let h=(e<0?1.07139:1.01828)-.46401,i=Math.min(1,(f-.46401)/h),j=(2*i**3-3*i**2+1)*1.44638+(i**3-2*i**2+i)*h*g*(e<0?1.0092:.99129)+(-2*i**3+3*i**2)*Math.PI;return[e*(b-128*Math.cos(j)),c-128*Math.sin(j),e*j]}(b),layer:a}),I=T.current,K=new Float32Array(32),M=new Float32Array(24),N=new Float32Array(24),O=(a,b)=>{a.forEach((a,c)=>{let d=b+c;K[4*d]=a.pose[0],K[4*d+1]=a.pose[1],K[4*d+2]=a.pose[2],K[4*d+3]=a.layer;let e=a.layer>=0?w[a.layer]:[255,255,255];M[3*d]=e[0]/255,M[3*d+1]=e[1]/255,M[3*d+2]=e[2]/255;let f=a.layer>=0?q(a.pose):[0,1,0];N[3*d]=f[0],N[3*d+1]=f[1],N[3*d+2]=f[2]})},P=a=>{if(h)return;let{P:b,Pb:f,mix:g}=(a=>{let b=U.current;if(void 0!==b.seconds)return b.reduced?{P:S+(b.seconds<k?0:Math.floor((b.seconds-k)/b.gap)+1)*b.stepN,Pb:0,mix:0}:{P:function(a,b,c,d){if(a<k)return b-c+.06511+c*i(81.828+30*a);let e=Math.floor((a-k)/d);return b+e*c+.06511+c*j((a-k-e*d)*30,30*d)}(b.seconds,S,b.stepN,b.gap),Pb:0,mix:0};if("spin"===I.mode){let b=(a-I.t0)*30;I.P=I.from+(I.to-I.from)*j(b,I.n),b>=I.n&&(I.mode="rest")}else if("spring"===I.mode){let b=Math.min(.034,Math.max(0,a-I.lastT));I.lastT=a;for(let a=0;a<4;a++){let a=-60*(I.P-I.to)-13*I.v;I.v+=a*b/4,I.P+=I.v*b/4}4e-4>Math.abs(I.P-I.to)&&.003>Math.abs(I.v)&&(I.P=I.to,I.v=0,I.mode="rest")}else if("fade"===I.mode){let b=Math.min(1,(a-I.fadeT0)/.45);return b>=1&&(I.mode="rest"),{P:I.P,Pb:I.fadeFrom,mix:1-b*b*(3-2*b)}}return{P:I.P,Pb:0,mix:0}})(a),l=F(b);if(c){let{gl:a,prog:b,loc:d}=c;a.viewport(0,0,x,C),a.useProgram(b),O(l,0),g>0&&O(F(f),4),a.activeTexture(a.TEXTURE0),a.bindTexture(a.TEXTURE_2D_ARRAY,c.tex),a.uniform1i(d.uTex,0),a.uniform2f(d.uRes,x,C),a.uniform1f(d.uUnit,D),a.uniform4fv(d.uPose,K),a.uniform3fv(d.uGlowCol,M),a.uniform3fv(d.uGlowShape,N),a.uniform3f(d.uBg,r[0]/255,r[1]/255,r[2]/255),a.uniform1f(d.uWarp,Math.max(0,Math.min(1,A))),a.uniform1f(d.uMix,g),a.drawArrays(a.TRIANGLES,0,3)}else if(d){let a=`rgb(${r[0]}, ${r[1]}, ${r[2]})`;u(d,x,C,D,l,e,a,w),g>0&&(d.globalAlpha=g,u(d,x,C,D,F(f),e,a,w),d.globalAlpha=1)}},Q=()=>{if(g=0,h||!I.visible)return;let a=performance.now()/1e3,b=U.current,c=void 0===b.seconds&&b.autoplay&&!b.reduced&&!I.hovered&&!I.focused&&"drag"!==I.mode&&"spring"!==I.mode;c&&a>=I.nextAuto?(I.nextAuto=Math.max(I.nextAuto+b.gap,a+.5*b.gap),I.autoPending=!0,X(W.current+b.stepN)):c||"rest"!==I.mode||(I.nextAuto=a+b.gap),P(a),void 0===b.seconds&&("rest"!==I.mode||c)&&(g=requestAnimationFrame(Q))},Y=()=>{g||h||!I.visible||(g=requestAnimationFrame(Q))};V.current={kick:Y,draw:()=>P(performance.now()/1e3)};let Z=performance.now()/1e3;U.current.autoplay&&!U.current.reduced&&void 0===U.current.seconds?(I.from=R-U.current.stepN+.06511,I.to=R+.06511,I.t0=Z-81.828/30,I.n=110,I.mode="spin",I.P=I.from+(I.to-I.from)*i(81.828),I.nextAuto=Z+k):I.nextAuto=Z+U.current.gap,E();let $=new ResizeObserver(()=>{E(),P(performance.now()/1e3)});$.observe(a);let _=a=>{let b=performance.now()/1e3;if(a!==I.visible){if(a){let a=b-I.hiddenAt;I.t0+=a,I.fadeT0+=a,I.nextAuto+=a,I.lastT=b}else I.hiddenAt=b;I.visible=a,a&&Y()}},aa=!0,ab=new IntersectionObserver(a=>{_((aa=a.some(a=>a.isIntersecting))&&"visible"===document.visibilityState)});ab.observe(a);let ac=()=>_(aa&&"visible"===document.visibilityState);document.addEventListener("visibilitychange",ac);let ad=!1,ae=a=>{a.preventDefault(),ad=!0},af=()=>{ad&&(ad=!1,c=t(b),f=0,E(),Y())};b.addEventListener("webglcontextlost",ae),b.addEventListener("webglcontextrestored",af);let ag=document.fonts,ah=()=>{h||(f=0,E(),P(performance.now()/1e3))};return ag?.addEventListener?.("loadingdone",ah),ag?.ready?.then(ah),P(Z),Y(),()=>{h=!0,g&&cancelAnimationFrame(g),$.disconnect(),ab.disconnect(),document.removeEventListener("visibilitychange",ac),b.removeEventListener("webglcontextlost",ae),b.removeEventListener("webglcontextrestored",af),ag?.removeEventListener?.("loadingdone",ah),c&&(c.gl.deleteTexture(c.tex),c.gl.deleteProgram(c.prog))}},[J,y,z,A,B,L]),c.useEffect(()=>{void 0!==C?V.current.draw():V.current.kick()},[C,r,I]);let Y=a=>{let b=T.current;if("drag"!==b.mode)return;let c=performance.now()/1e3;if(b.nextAuto=c+N,!b.moved){b.mode="rest";let c=G.current.getBoundingClientRect(),d=c.width<640?540:720,e=(a.clientX-c.left-c.width/2)/Math.min(c.width/d,c.height/410);if(e>168)X(W.current+1);else if(e<-168)X(W.current-1);else{let a=v(W.current,U.current.realCount),b=J[v(W.current,L)];b&&U.current.onCardClick&&U.current.onCardClick(b,a)}return}c-b.lastT>.08&&(b.v=0);let d=Math.round(b.P+.16*b.v),e=Math.round(b.dragP-.06511);b.to=d,b.mode="spring",b.lastT=c;let f=W.current+(d-e);if(f!==W.current){W.current=f;let a=U.current;a.onIndexChange&&a.onIndexChange(v(f,a.realCount)),a.controlled||Q(f)}V.current.kick()},Z=J[v(R,L)];return(0,b.jsxs)("div",{ref:G,className:E?`focus-visible:outline-2 focus-visible:outline-[#8CC4FF] focus-visible:outline-offset-4 ${E}`:"focus-visible:outline-2 focus-visible:outline-[#8CC4FF] focus-visible:outline-offset-4",role:"region","aria-roledescription":"carousel","aria-label":D,tabIndex:0,onPointerEnter:()=>{T.current.hovered=!0},onPointerLeave:()=>{T.current.hovered=!1,T.current.nextAuto=performance.now()/1e3+N,V.current.kick()},onFocus:()=>{T.current.focused=!0},onBlur:()=>{T.current.focused=!1,T.current.nextAuto=performance.now()/1e3+N,V.current.kick()},onPointerDown:a=>{if(void 0!==C||a.button>0)return;let b=T.current;a.currentTarget.setPointerCapture?.(a.pointerId),b.mode="drag",b.dragX=a.clientX,b.downX=a.clientX,b.dragP=b.P,b.v=0,b.moved=!1,b.lastT=performance.now()/1e3,V.current.kick()},onPointerMove:a=>{let b=T.current;if("drag"!==b.mode)return;let c=G.current.getBoundingClientRect(),d=c.width<640?540:720,e=Math.min(c.width/d,c.height/410),f=performance.now()/1e3,g=b.dragP-(a.clientX-b.dragX)/(300*e),h=Math.max(1/240,f-b.lastT);b.v=.6*b.v+.4*((g-b.P)/h),b.P=g,b.lastT=f,Math.abs(a.clientX-b.downX)>5&&(b.moved=!0),V.current.draw()},onPointerUp:Y,onPointerCancel:Y,onKeyDown:a=>{if("ArrowRight"===a.key||"ArrowLeft"===a.key)a.preventDefault(),X(W.current+("ArrowRight"===a.key?1:-1));else if("Enter"===a.key){let b=v(W.current,U.current.realCount),c=J[v(W.current,L)];c&&U.current.onCardClick&&(a.preventDefault(),U.current.onCardClick(c,b))}},style:{position:"relative",width:"100%",height:"100%",minHeight:300,aspectRatio:"5 / 4",overflow:"hidden",background:y,touchAction:"pan-y",userSelect:"none",cursor:"grab",...F},children:[(0,b.jsx)("canvas",{ref:H,"aria-hidden":"true",style:{position:"absolute",inset:0,width:"100%",height:"100%",display:"block"}}),(0,b.jsx)("div",{"aria-live":"polite",style:{position:"absolute",width:1,height:1,overflow:"hidden",clipPath:"inset(50%)"},children:Z?`${Z.title.replace("\n"," ")} (${Z.value}). ${Z.ctaLabel||"Learn more"}`:""})]})}a.s(["NAVY_SKY_MESHES",0,d,"WARP_CAROUSEL_CARDS",0,e,"WarpCarousel",0,w,"default",0,w])}]);