(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var E=class extends Error{code;name=`WaterError`;constructor(e,t,n){super(t,n),this.code=e}},ee=class{#e;#t;#n=!1;#r=!1;#i=0;#a=null;constructor(e,t){this.#e=t,this.#t=new IntersectionObserver(e=>{this.#r=e.at(-1)?.isIntersecting??!1,this.#o()}),this.#t.observe(e)}get running(){return this.#n}set running(e){this.#n=e,this.#o()}destroy(){this.#t.disconnect(),this.running=!1}#o(){let e=this.#n&&this.#r;e&&!this.#i?(this.#a=null,this.#i=requestAnimationFrame(this.#s)):!e&&this.#i&&(cancelAnimationFrame(this.#i),this.#i=0)}#s=e=>{this.#i=requestAnimationFrame(this.#s);let t=this.#a===null?0:(e-this.#a)/1e3;this.#a=e,this.#e(t)}},ut=new WeakMap,dt=class{label;#e;#t=null;constructor(e,t,n,r){this.label=t,this.#e=n,ut.get(e)?.push(r().then(e=>{this.#t??=e}))}get handle(){return this.#t??=this.#e()}},i=class{#e;#t=null;constructor(e){this.#e=e}get handle(){return this.#t??=this.#e()}};function a(e,t){let n=[];ut.set(e,n);try{return{result:t(),compiled:Promise.all(n)}}finally{ut.delete(e)}}async function o(e=[]){let t=globalThis.navigator?.gpu;if(!t)throw new E(`unsupported`,`WebGPU is not available in this browser`);let n=await t.requestAdapter({powerPreference:`high-performance`});if(!n)throw new E(`unsupported`,`No compatible GPU was found`);try{return await n.requestDevice({label:`webgpu-water-physics`,requiredFeatures:e.filter(e=>n.features.has(e)),requiredLimits:{maxBufferSize:n.limits.maxBufferSize,maxStorageBufferBindingSize:n.limits.maxStorageBufferBindingSize}})}catch(e){throw new E(`unsupported`,`The GPU device could not be created`,{cause:e})}}var s=[`validation`,`internal`,`out-of-memory`];async function c(e,t){for(let t of s)e.pushErrorScope(t);let n,r;try{n=a(e,t)}finally{r=s.map(()=>e.popErrorScope())}let i=n.compiled.then(()=>null,e=>e),o=[...await Promise.all(r),await i].find(e=>e!==null);if(o)throw new E(`gpu-error`,o.message);return n.result}var l=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],u=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],d=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],f=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],p=e=>Math.sqrt(f(e,e)),m=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];function h(e){let t=p(e);if(t===0)throw RangeError(`Cannot normalize a zero-length vector`);return d(e,1/t)}var g=.35,_=.14,v=6,y=class{#e;#t;#n;#r;#i=new AbortController;#a=null;constructor(e,t,n,r){if(this.#e=e,this.#t=t,this.#n=n,this.#r=r,!r.stir&&!r.orbit)return;e.style.touchAction=`pan-y`;let{signal:i}=this.#i;e.addEventListener(`pointerdown`,e=>this.#o(e),{signal:i}),e.addEventListener(`pointermove`,e=>this.#s(e),{signal:i}),e.addEventListener(`pointerup`,e=>this.#c(e),{signal:i}),e.addEventListener(`pointercancel`,e=>this.#c(e),{signal:i}),r.orbit&&e.addEventListener(`contextmenu`,e=>e.preventDefault(),{signal:i})}stir(e){let t=this.#a;if(t?.mode!==`stir`||e<=0)return null;let n=this.#u(t.x,t.y),{target:r,position:i,forward:a}=this.#l(),o=((e,t)=>l(e.origin,d(e.direction,t)))(n,f(u(r,i),a)/f(n.direction,a)),s=d(u(o,t.previousPoint??o),1/e);t.previousPoint=o;let c=Math.sqrt(f(s,s)),{min:p,max:m}=this.#n();return{...n,velocity:c>v?d(s,v/c):s,radius:(m[1]-p[1])*_}}destroy(){this.#i.abort(),this.#a=null}#o(e){if(this.#a)return;let{min:t,max:n}=this.#n(),r=function(e,t,n){let r=0,i=1/0;for(let a of[0,1,2]){let o=1/e.direction[a],s=(t[a]-e.origin[a])*o,c=(n[a]-e.origin[a])*o;r=Math.max(r,Math.min(s,c)),i=Math.min(i,Math.max(s,c))}return r<=i}(this.#u(e.clientX,e.clientY),t,n),i=this.#r.stir&&r&&e.button===0?`stir`:`orbit`;(i!==`orbit`||this.#r.orbit)&&(this.#a={mode:i,pointerId:e.pointerId,x:e.clientX,y:e.clientY,previousPoint:null},this.#e.setPointerCapture(e.pointerId))}#s(e){let t=this.#a;t?.pointerId===e.pointerId&&(t.mode===`orbit`&&(this.#t.azimuth-=(e.clientX-t.x)*g,this.#t.elevation+=(e.clientY-t.y)*g),t.x=e.clientX,t.y=e.clientY)}#c(e){this.#a?.pointerId===e.pointerId&&(this.#a=null)}#l(){let{position:e,forward:t}=this.#t.frame(this.#d());return{position:e,forward:t,target:this.#t.target}}#u(e,t){let n=this.#e.getBoundingClientRect(),r=(e-n.left)/n.width*2-1,i=1-(t-n.top)/n.height*2;return this.#t.ray(r,i,this.#d())}#d(){return this.#e.clientWidth/this.#e.clientHeight}};function b(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}var x=[0,0,0,1];function S(e,t){let n=t*Math.PI/360,[r,i,a]=h(e),o=Math.sin(n);return[r*o,i*o,a*o,Math.cos(n)]}function C(e,t){let[n,r,i,a]=e,[o,s,c,l]=t;return[a*o+n*l+r*c-i*s,a*s-n*c+r*l+i*o,a*c+n*s-r*o+i*l,a*l-n*o-r*s-i*c]}var w=([e,t,n,r])=>[-e,-t,-n,r];function T([e,t,n,r],i){let a=[e,t,n],o=d(m(a,i),2);return l(l(i,d(o,r)),m(a,o))}var e={stepSize:.5,maxWaterDepth:`tank`,compactParticles:!1,keepSwirls:!0,maxFoam:2**18,liveFoamOnly:!0,rippleDetail:4,sortInterval:16,skipHiddenParticles:!0,largestDrop:6,smoothMotion:!0,surfaceScale:1,causticsInterval:1,reflections:!0,targetFps:0,minPixelRatio:.75},t={...e,stepSize:.6,compactParticles:!0,causticsInterval:2},D={quality:e,balanced:t,speed:{...t,stepSize:.65,maxWaterDepth:`water`,maxFoam:2**15,keepSwirls:!1,surfaceScale:.5,reflections:!1,targetFps:30}},O={stepSize:[.1,.7],maxFoam:[1,2**22],rippleDetail:[0,8],sortInterval:[0,1/0],surfaceScale:[.25,1],largestDrop:[0,1/0],causticsInterval:[1,1/0],targetFps:[0,1/0],minPixelRatio:[.1,1/0]};function te(e={}){let{preset:t=`quality`,...n}=typeof e==`string`?{preset:e}:e;if(!(t in D))throw new E(`invalid-option`,`Unknown performance preset "${String(t)}"`);return ne(D[t],n)}function ne(e,t){let n=Object.entries(t).filter(([,e])=>e!==void 0),r={...e,...Object.fromEntries(n)};for(let[e,[t,n]]of Object.entries(O)){let i=r[e];if(!(i>=t&&i<=n))throw new E(`invalid-option`,`${e} must be between ${t} and ${n}`)}if(typeof r.maxWaterDepth==`number`&&!(r.maxWaterDepth>0))throw new E(`invalid-option`,`maxWaterDepth must be greater than 0`);return r}function k(e){let t=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e)?.[1];if(!t)throw new E(`invalid-option`,`"${e}" is not a #rgb or #rrggbb color`);let n=t.length===3?t.replace(/./g,`$&$&`):t,r=e=>{let t=parseInt(n.slice(e,e+2),16)/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4};return[r(0),r(2),r(4)]}var re=.3;function ie(e,t){let{waterColor:n=`#5aa9b8`,clarity:r=t*1.8,floorColor:i=`#d3dcdb`,floorDepth:a=0,colliderColor:o=`#e2572b`,foam:s=1,foamSpeed:c=1,background:l=`transparent`,haze:u}=e,d=l!==`transparent`&&l!==`sky`,f=k(n),p=e=>-Math.log(Math.max(e,.001))/r;return{absorption:[p(f[0]),p(f[1]),p(f[2])],scatter:[f[0]*re,f[1]*re,f[2]*re],floor:i===null?null:k(i),floorDepth:Math.max(a,0),solid:k(o),foam:Math.max(s,0),foamSpeed:Math.max(c,.01),background:d?[...k(l),1]:[0,0,0,0],showsSky:l===`sky`,haze:u===void 0?null:Math.max(u,0)}}function ae(e,t,n,r){let i=1/Math.tan(e/2),a=r/(n-r);return[i/t,0,0,0,0,i,0,0,0,0,a,-1,0,0,n*a,0]}function oe(e,t,n=[0,1,0]){let r=h(u(e,t)),i=h(m(n,r)),a=m(r,i);return[i[0],a[0],r[0],0,i[1],a[1],r[1],0,i[2],a[2],r[2],0,-f(i,e),-f(a,e),-f(r,e),1]}var se=30*Math.PI/180,ce=2,le=88,ue=Math.PI/180,de=60,fe=.12,pe=1.06,me=class{azimuth;zoom;#e;target;eye=null;#t;#n;#r;constructor(e,t,n={},r={}){this.#r=r.viewDistance,this.#t=d(l(e,t),.5),this.target=this.#t,this.#n=d(u(t,e),.5),this.azimuth=n.azimuth??28,this.zoom=n.zoom??1,this.#e=0,this.elevation=n.elevation??22}get elevation(){return this.#e}set elevation(e){this.#e=Math.min(Math.max(e,ce),le)}frame(e,t=[0,0,0]){if(this.eye)return this.#i(this.eye,e,t);let n=Math.tan(se/2),r=n*e,i=this.azimuth*ue,a=this.#e*ue,o=[-Math.sin(i)*Math.cos(a),-Math.sin(a),-Math.cos(i)*Math.cos(a)],s=h(m(o,[0,1,0])),c=m(s,o),l=this.#a(o,s,c,r,n)*pe/this.zoom,f=u(this.target,t),g=u(f,d(o,l)),_=this.#r??p(this.#n)*1.5+p(u(this.target,this.#t)),v=Math.max(l-_,l*.01);return{position:g,forward:o,right:d(s,r),up:d(c,n),view:oe(g,f),projection:ae(se,e,v,l+_)}}#i(e,t,n){let r=(e.fieldOfView??de)*ue,i=Math.tan(r/2),a=h(e.direction),o=h(m(a,e.up??[0,1,0])),s=m(o,a),c=u(e.position,n),f=this.#r??p(this.#n)*2+p(u(e.position,this.#t));return{position:c,forward:a,right:d(o,i*t),up:d(s,i),view:oe(c,l(c,a),s),projection:ae(r,t,fe,f)}}#a(e,t,n,r,i){let[a,o,s]=this.#n,c=0;for(let l of[-a,a])for(let a of[-o,o])for(let o of[-s,s]){let s=[l,a,o],u=Math.abs(f(s,t))/r,d=Math.abs(f(s,n))/i;c=Math.max(c,Math.max(u,d)-f(s,e))}return c}ray(e,t,n){let{position:r,forward:i,right:a,up:o}=this.frame(n);return{origin:r,direction:h(l(i,l(d(a,e),d(o,t))))}}},he=.75,ge=.25,_e=5,et=.92,tt=.85,nt=.6,rt=1.04,it=30,at=1,ot=class{scale=1;#e=0;#t=0;#n=0;#r=0;#i=3;#a=null;update(e,t,n){if(t===0)return this.#l(1);if(e<=0||e>at)return!1;let r=1/(t*et);this.#e+=e,this.#r+=e,this.#t++,e>r&&this.#n++;let i=this.#n>this.#t/2,a=i?ge:he;if(this.#e<a||this.#t<_e)return!1;let o=this.#t/this.#e;return this.#c(),this.#o(o,t,!i,Math.min(n,1))}#o(e,t,n,r){let i=this.#a;if(this.#a=null,n)return this.scale===1||this.#r<this.#i?!1:(this.#a={fps:e,scale:this.scale},this.#l(Math.min(this.scale/tt,1)));if(i&&i.scale<this.scale)return this.#s(),this.#l(i.scale);if(i&&i.scale>this.scale&&e<i.fps*rt)return this.#s(),this.#l(i.scale),this.#r=-this.#i,!0;if(this.#r<0)return!1;let a=Math.sqrt(e/t),o=this.scale*Math.min(Math.max(a,nt),tt);return this.#a={fps:e,scale:this.scale},this.#l(Math.max(o,r))}#s(){this.#i=Math.min(this.#i*2,it)}#c(){this.#e=this.#t=this.#n=0}#l(e){return e!==this.scale&&(this.scale=e,this.#r=0,this.#c(),!0)}},st={f32:{size:4,align:4},u32:{size:4,align:4},vec2f:{size:8,align:8},vec3f:{size:12,align:16},vec2u:{size:8,align:8},vec2i:{size:8,align:8},vec3u:{size:12,align:16},vec3i:{size:12,align:16},vec4f:{size:16,align:16},vec4u:{size:16,align:16},mat3x3f:{size:48,align:16},mat4x4f:{size:64,align:16}},ct=new Set([`u32`,`vec2u`,`vec2i`,`vec3u`,`vec3i`,`vec4u`]),lt=(e,t)=>Math.ceil(e/t)*t;function n(e,t){let n={},r=[],i=0;for(let[e,a]of Object.entries(t)){let{size:t,align:o}=st[a];i=lt(i,o),n[e]=i,r.push(`  ${r.length===0?`@align(16) `:``}${e}: ${a},`),i+=t}return{name:e,fields:t,offsets:n,size:lt(i,16),wgsl:`struct ${e} {
${r.join(`
`)}
}
`}}function r({name:e,fields:t},n){return`fn load${e}(index: u32) -> ${e} {
  var item: ${e};
${Object.keys(t).map(e=>`  item.${e} = ${n}[index].${e};
`).join(``)}  return item;
}
`}function ft({name:e,fields:t},n){return`fn store${e}(index: u32, item: ${e}) {
${Object.keys(t).map(e=>`  ${n}[index].${e} = item.${e};
`).join(``)}}
`}var A=class{layout;length;data;#e;#t;constructor(e,t=1){this.layout=e,this.length=t,this.data=new ArrayBuffer(e.size*t),this.#e=new Float32Array(this.data),this.#t=new Uint32Array(this.data)}set(e,t){if(e<0||e>=this.length)throw RangeError(`Struct index ${e} is invalid`);for(let n of Object.keys(t)){let r=t[n],i=this.layout.fields[n];if(r===void 0||i===void 0)continue;let a=ct.has(i)?this.#t:this.#e,o=(e*this.layout.size+this.layout.offsets[n])/4;typeof r==`number`?a[o]=r:a.set(r,o)}}},j=n(`Frame`,{view:`mat4x4f`,projection:`mat4x4f`,cameraPosition:`vec3f`,particleRadius:`f32`,cameraForward:`vec3f`,cellSize:`f32`,cameraRight:`vec3f`,thicknessScale:`f32`,cameraUp:`vec3f`,tankMin:`vec3f`,tileSize:`f32`,tankMax:`vec3f`,floorThickness:`f32`,absorption:`vec3f`,scatter:`vec3f`,floorColor:`vec3f`,background:`vec4f`,resolution:`vec2f`,foamAmount:`f32`,ahead:`f32`,usesSurfaceList:`u32`,seaDepth:`f32`,windowMin:`vec2f`,windowMax:`vec2f`,boundsMin:`vec3f`,boundsMax:`vec3f`,driftCells:`vec2i`,seabedCorner:`vec2f`,seabedScale:`f32`,haze:`f32`,showsSky:`u32`,machineCount:`u32`,reflectionSteps:`u32`,rippleCells:`vec2f`,splitReach:`f32`});function M(e,t){let{label:n,geometry:r,depthFormat:i,constants:a}=t,o=e.createShaderModule({label:n,code:t.code.join(`
`)}),s={label:n,layout:`auto`,vertex:{module:o,entryPoint:r===`quads`?`vertexMain`:`fullscreenVertex`,...a&&r===`quads`&&{constants:a}},fragment:{module:o,entryPoint:`fragmentMain`,targets:[t.target],...a&&{constants:a}},primitive:{topology:r===`quads`?`triangle-strip`:`triangle-list`},...i&&{depthStencil:{format:i,depthCompare:`less`,depthWriteEnabled:!0}}};return new dt(e,n,()=>e.createRenderPipeline(s),()=>e.createRenderPipelineAsync(s))}function N(e,t,n){return new i(()=>e.createBindGroup({layout:t.handle.getBindGroupLayout(0),entries:n.map((e,t)=>({binding:t,resource:e}))}))}function P(e,{target:t,depth:n},...r){let i=e.beginRenderPass({label:r[0]?.pipeline.label,colorAttachments:[{view:t,loadOp:`clear`,storeOp:`store`}],...n&&{depthStencilAttachment:{view:n,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`discard`}}});for(let{pipeline:e,bindings:t,quads:n}of r)i.setPipeline(e.handle),i.setBindGroup(0,t.handle),n===void 0?i.draw(3):typeof n==`number`?i.draw(4,n):i.drawIndirect(n,0);i.end()}var pt=class{device;width;height;#e=[];constructor(e,t,n){this.device=e,this.width=t,this.height=n}createView(e,t,n=1){let r=this.device.createTexture({label:e,format:t,size:[Math.ceil(this.width/n),Math.ceil(this.height/n)],usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});return this.#e.push(r),r.createView()}destroy(){for(let e of this.#e)e.destroy()}},mt=[[1,0],[.77,.66],[.49,1],[.18,.83],[.03,.2]],ht={sphere:1,box:2,workboat:3,dinghy:4,freighter:5,bucket:7,container:8,catamaran:9},gt={dinghy:.3,workboat:.36,freighter:.41,catamaran:.23},_t=({model:e=`workboat`})=>e,en=e=>e.shape===`bucket`||e.shape===`box`&&e.hollow===!0;function tn({position:e,rotation:t,size:n},r){let i=u(r,e),[a,o,s,c]=t??x;return T([-a,-o,-s,c],i).every((e,t)=>Math.abs(e)<n[t]/2)}function nn(e){if(e.shape===`sphere`)return[e.radius,e.radius,e.radius];let[t,n,r]=e.size;return[t/2,n/2,r/2]}var rn={depth:.7,aft:.21},an=n(`SimulationParams`,{gridSize:`vec3u`,particleCount:`u32`,gravity:`vec3f`,restDensity:`f32`,stiffness:`f32`,viscosity:`f32`,stirOrigin:`vec3f`,stirRadius:`f32`,stirDirection:`vec3f`,stirStrength:`f32`,stirVelocity:`vec3f`,timeStep:`f32`,cellSize:`f32`,substeps:`u32`,densityCorrection:`f32`,isLooped:`u32`,streamSpeed:`f32`,streamStrength:`f32`,streamReach:`f32`,hasSea:`u32`,worldSize:`vec3f`,waterDepth:`f32`,windowOrigin:`vec3i`,edgeWidth:`f32`,previousOrigin:`vec3i`,openSides:`vec4f`,previousOpenSides:`vec4f`,drawnOrigin:`vec2f`,drawnInset:`f32`,isFresh:`u32`,foamSpeed:`f32`,unsquashedDepth:`f32`,tilt:`vec2f`,isEndless:`u32`,shift:`vec3i`,gridOffset:`vec3u`,seaOffset:`vec2u`,hasSeabed:`u32`,seabedCorner:`vec2f`,seabedScale:`f32`,colliderCount:`u32`,machineCount:`u32`,frame:`u32`}),on=n(`SwellWave`,{slope:`vec2f`,phase:`f32`,frequency:`f32`,amplitude:`f32`,steepness:`f32`}),F=n(`FoamParticle`,{position:`vec3f`,life:`f32`,velocity:`vec3f`,wetness:`f32`}),I=n(`Collider`,{center:`vec3f`,shape:`u32`,extent:`vec3f`,radius:`f32`,velocity:`vec3f`,inverseMass:`f32`,angularVelocity:`vec3f`,steady:`f32`,keelGap:`f32`,rotation:`vec4f`,inverseInertia:`vec3f`,ballast:`vec3f`,push:`vec3f`,twist:`vec3f`,lift:`vec3f`,rise:`vec3f`,stillness:`f32`,lastVelocity:`vec3f`}),sn=F.wgsl+r(F,`foam`),cn=ft(F,`foam`),ln=mt.map(([e,t])=>`vec2f(${e}, ${t})`).join(`, `),L=I.wgsl+r(I,`colliders`)+`const MAX_COLLIDERS = 24;
var<private> BUCKET_PROFILE: array<vec2f, ${mt.length}> = array(${ln});
`,un=`${on.wgsl}const MAX_SWELLS = 8u;
`,dn=ft(I,`colliders`),R=`// Shapes of the solids. Used by the solver to push water and by the renderer to draw them.

const SHAPE_NONE = 0u;
const SHAPE_SPHERE = 1u;
const SHAPE_BOX = 2u;
const SHAPE_WORKBOAT = 3u;
const SHAPE_DINGHY = 4u;
const SHAPE_FREIGHTER = 5u;
// 6 is the track of webgpu-solids-physics, which shares these numbers.
const SHAPE_BUCKET = 7u;
const SHAPE_CONTAINER = 8u;
const SHAPE_CATAMARAN = 9u;

struct Surface {
  // Negative inside the solid.
  distance: f32,
  normal: vec3f,
}

fn rotate(rotation: vec4f, v: vec3f) -> vec3f {
  let t = 2.0 * cross(rotation.xyz, v);
  return v + rotation.w * t + cross(rotation.xyz, t);
}

fn unrotate(rotation: vec4f, v: vec3f) -> vec3f {
  return rotate(vec4f(-rotation.xyz, rotation.w), v);
}

// \`rotation\`, then turned by a small angle around \`by\`.
fn turned(rotation: vec4f, by: vec3f) -> vec4f {
  let change = vec4f(
    rotation.w * by + cross(by, rotation.xyz),
    -dot(by, rotation.xyz),
  );
  return normalize(rotation + 0.5 * change);
}

fn colliderVelocityAt(collider: Collider, point: vec3f) -> vec3f {
  return collider.velocity + cross(collider.angularVelocity, point - collider.center);
}

fn isBoat(shape: u32) -> bool {
  return (shape >= SHAPE_WORKBOAT && shape <= SHAPE_FREIGHTER) || shape == SHAPE_CATAMARAN;
}

fn boxDistance(point: vec3f, extent: vec3f) -> f32 {
  let q = abs(point) - extent;
  return length(max(q, vec3f(0.0))) + min(max(q.x, max(q.y, q.z)), 0.0);
}

// A catamaran has two hulls. Half the width of each, and how far their middles are to the sides.
const TWIN_WIDTH = 0.24;
const TWIN_OFFSET = 0.76;

// Outline of the boat's hull at one point along its length and height.
struct HullSection {
  halfWidth: f32,
  // From the middle of the boat to that of a hull. 0 for boats with a single one.
  offset: f32,
  // Height of the deck, which rises towards both ends.
  deck: f32,
}

fn hullSection(shape: u32, point: vec3f, extent: vec3f) -> HullSection {
  let isTwin = shape == SHAPE_CATAMARAN;
  let rise = clamp((point.y + extent.y) / (1.2 * extent.y), 0.0, 1.0);
  // The bow leans forward: the hull is shorter at the keel than at the deck.
  let along = point.x / (extent.x * mix(0.8, 1.0, rise));
  let bow = clamp(along, 0.0, 1.0);
  let stern = clamp(-along, 0.0, 1.0);

  let outline = 1.0 - bow * bow * mix(1.0, bow, 0.4) - 0.18 * stern * stern;
  // Round bilges in the middle, turning into a sharp V at the bow.
  let round = 1.0 - (1.0 - rise) * (1.0 - rise);
  let fullness = mix(mix(0.4, 1.0, round), mix(0.1, 1.0, rise), bow);
  return HullSection(
    extent.z * outline * fullness * select(1.0, TWIN_WIDTH, isTwin),
    select(0.0, extent.z * TWIN_OFFSET, isTwin),
    extent.y * (0.02 + 0.3 * bow * bow + 0.08 * stern * stern),
  );
}

// Metres or cells from the side of the nearest hull, negative inside of it.
fn besideHull(point: vec3f, section: HullSection) -> f32 {
  return abs(abs(point.z) - section.offset) - section.halfWidth;
}

// Roughly the distance to the hull below the height \`top\`. Too large where the sides slope.
fn hullDistance(point: vec3f, extent: vec3f, section: HullSection, top: f32) -> f32 {
  return max(
    besideHull(point, section),
    max(abs(point.x) - extent.x, max(point.y - top, -extent.y - point.y)),
  );
}

// The solid that the water feels: a hull with a flat deck and what stands on it. The renderer draws
// a more detailed boat with the same outline, see boat.wgsl.
fn boatDistance(shape: u32, point: vec3f, extent: vec3f) -> f32 {
  let section = hullSection(shape, point, extent);
  let hull = hullDistance(point, extent, section, section.deck);
  if (shape == SHAPE_DINGHY) {
    return hull;
  }
  if (shape == SHAPE_CATAMARAN) {
    // What holds the hulls together, high enough for the water to run through below it.
    let wing = boxDistance(
      point - extent * vec3f(-0.3, 0.1, 0.0),
      extent * vec3f(0.55, 0.14, TWIN_OFFSET),
    );
    let cockpit = boxDistance(
      point - extent * vec3f(-0.3, 0.4, 0.0),
      extent * vec3f(0.36, 0.3, 0.3),
    );
    return min(hull, min(wing, cockpit));
  }
  if (shape == SHAPE_FREIGHTER) {
    let bridge = boxDistance(
      point - extent * vec3f(-0.7, 0.45, 0.0),
      extent * vec3f(0.16, 0.5, 0.6),
    );
    let cargo = boxDistance(
      point - extent * vec3f(0.04, 0.24, 0.0),
      extent * vec3f(0.48, 0.24, 0.6),
    );
    return min(hull, min(bridge, cargo));
  }
  let cabin = boxDistance(
    point - extent * vec3f(-0.3, 0.45, 0.0),
    extent * vec3f(0.26, 0.5, 0.5),
  );
  return min(hull, cabin);
}

fn boxSurface(point: vec3f, extent: vec3f) -> Surface {
  let q = abs(point) - extent;
  let side = select(vec3f(-1.0), vec3f(1.0), point >= vec3f(0.0));
  let outside = max(q, vec3f(0.0));
  let outsideLength = length(outside);
  if (outsideLength > 0.0) {
    return Surface(outsideLength, side * outside / outsideLength);
  }
  // Inside: the nearest face is the one with the smallest penetration.
  let nearest = max(q.x, max(q.y, q.z));
  let axis = vec3f(q >= vec3f(nearest));
  return Surface(nearest, normalize(side * axis));
}

// Thickness of the walls of a bucket in cells. Anything thinner than a cell leaks.
const BUCKET_WALL = 1.5;
// Share of the wall from which water is pushed back into the bucket and not out of it.
// It has to be more than a cell, or some places have no grid node that holds the water.
const BUCKET_HOLD = 0.7;

// An open shell between two side plates. The outline, seen from the side, is in BUCKET_PROFILE.
fn bucketSurface(point: vec3f, extent: vec3f) -> Surface {
  let scale = 2.0 * extent.xy;
  let place = point.xy + extent.xy;
  var nearest = vec2f(0.0);
  var gap = 1e9;
  // Largest distance beyond any piece of the shell. Negative on the inside.
  var beyond = -1e9;
  for (var i = 0; i < 4; i++) {
    let a = BUCKET_PROFILE[i] * scale;
    let along = BUCKET_PROFILE[i + 1] * scale - a;
    let share = clamp(dot(place - a, along) / dot(along, along), 0.0, 1.0);
    let on = a + along * share;
    let distance = length(place - on);
    if (distance < gap) {
      gap = distance;
      nearest = on;
    }
    let outward = vec2f(along.y, -along.x) / length(along);
    beyond = max(beyond, dot(place - a, outward));
  }
  let tip = BUCKET_PROFILE[0] * scale;
  let mouth = BUCKET_PROFILE[4] * scale - tip;
  // Positive in front of the opening.
  let ahead = dot(place - tip, vec2f(-mouth.y, mouth.x) / length(mouth));
  let away = vec3f((place - nearest) / max(gap, 1e-6), 0.0);
  let side = vec3f(0.0, 0.0, select(-1.0, 1.0, point.z >= 0.0));
  let beside = abs(point.z) - extent.z;

  if (beside < 0.0) {
    if (beyond < 0.0) {
      // In the bucket or in front of it.
      if (ahead < 0.0 && -beside < gap) {
        return Surface(-beside, -side);
      }
      return Surface(gap, away);
    }
    if (gap < BUCKET_HOLD * BUCKET_WALL) {
      return Surface(-gap, -away);
    }
    return Surface(gap - BUCKET_WALL, away);
  }
  // Level with a side plate, or past it.
  let around = max(select(-1e9, gap - BUCKET_WALL, beyond > 0.0), ahead);
  if (around >= 0.0) {
    return Surface(
      max(around, beside - BUCKET_WALL),
      select(away, vec3f(normalize(vec2f(-mouth.y, mouth.x)), 0.0), ahead >= around),
    );
  }
  if (beside < BUCKET_HOLD * BUCKET_WALL) {
    return Surface(-beside, -side);
  }
  return Surface(beside - BUCKET_WALL, side);
}

// Thickness of the walls and the floor of a container in cells.
const CONTAINER_WALL = 2.0;
// Share of a wall from which water is pushed back into the container.
const CONTAINER_HOLD = 0.6;

// A box that is open at the top. \`extent\` is that of its outside.
fn containerSurface(point: vec3f, extent: vec3f) -> Surface {
  let side = select(vec3f(-1.0), vec3f(1.0), point >= vec3f(0.0));
  // How far beyond each wall and the floor, seen from the room inside.
  let past = vec3f(abs(point.xz) - (extent.xz - CONTAINER_WALL), CONTAINER_WALL - extent.y - point.y);
  let deepest = max(past.x, max(past.y, past.z));
  var inwards = vec3f(0.0, 1.0, 0.0);
  if (deepest == past.x) {
    inwards = vec3f(-side.x, 0.0, 0.0);
  } else if (deepest == past.y) {
    inwards = vec3f(0.0, 0.0, -side.z);
  }
  let isBelowRim = point.y < extent.y;
  if (deepest < 0.0) {
    // Above the rim, the walls are no longer beside it but below.
    let rise = max(point.y - extent.y, 0.0);
    return Surface(length(vec2f(deepest, rise)), inwards);
  }
  let isOutside = any(abs(point.xz) > extent.xz) || point.y < -extent.y;
  if (isBelowRim && !isOutside && deepest < CONTAINER_HOLD * CONTAINER_WALL) {
    return Surface(-deepest, inwards);
  }
  return boxSurface(point, extent);
}

fn boatSurface(shape: u32, point: vec3f, extent: vec3f) -> Surface {
  let step = vec2f(1.0, -1.0) * 0.01 * extent.y;
  let gradient = step.xyy * boatDistance(shape, point + step.xyy, extent) +
    step.yyx * boatDistance(shape, point + step.yyx, extent) +
    step.yxy * boatDistance(shape, point + step.yxy, extent) +
    step.xxx * boatDistance(shape, point + step.xxx, extent);
  // Dividing by the slope turns the rough distance into a good one near the surface.
  let slope = max(length(gradient) / (4.0 * step.x), 1e-3);
  return Surface(
    boatDistance(shape, point, extent) / max(slope, 1.0),
    normalize(gradient + vec3f(0.0, 1e-9, 0.0)),
  );
}

fn colliderSurface(collider: Collider, point: vec3f) -> Surface {
  let offset = point - collider.center;
  let fromCenter = length(offset);
  if (collider.shape == SHAPE_SPHERE) {
    return Surface(fromCenter - collider.extent.x, offset / max(fromCenter, 1e-6));
  }
  // Skip the exact shape when the point is outside the bounding sphere.
  if (fromCenter > collider.radius + 1.0) {
    return Surface(fromCenter - collider.radius, offset / fromCenter);
  }
  let local = unrotate(collider.rotation, offset);
  // The same for the box around long hulls, whose exact shape takes many steps.
  if (isBoat(collider.shape)) {
    let beyond = boxDistance(local, collider.extent);
    if (beyond > 1.0) {
      return Surface(beyond, offset / fromCenter);
    }
  }
  var surface: Surface;
  if (collider.shape == SHAPE_BOX) {
    surface = boxSurface(local, collider.extent);
  } else if (collider.shape == SHAPE_BUCKET) {
    surface = bucketSurface(local, collider.extent);
  } else if (collider.shape == SHAPE_CONTAINER) {
    surface = containerSurface(local, collider.extent);
  } else {
    surface = boatSurface(collider.shape, local, collider.extent);
    let belowGap = collider.keelGap - collider.extent.y - local.y;
    if (collider.keelGap > 0.0 && belowGap > surface.distance) {
      surface = Surface(belowGap, vec3f(0.0, -1.0, 0.0));
    }
  }
  return Surface(surface.distance, rotate(collider.rotation, surface.normal));
}
`,fn=`// Waves that cross the whole sea. They are an exact solution on their own, so they are simply added to
// whatever the sea and the particles do. Needs \`swells\`.

// Cells above the water at rest, and the change per substep. \`position\` is in cells.
fn swellAt(position: vec2f) -> vec2f {
  var sum = vec2f(0.0);
  for (var i = 0u; i < MAX_SWELLS; i++) {
    let amplitude = swells[i].amplitude;
    if (amplitude == 0.0) {
      continue;
    }
    let angle = dot(swells[i].slope, position) + swells[i].phase;
    let steepness = swells[i].steepness;
    // The second term makes crests sharper than troughs (Stokes, 1847).
    sum += amplitude * vec2f(
      cos(angle) + 0.5 * steepness * cos(2.0 * angle),
      swells[i].frequency * (sin(angle) + steepness * sin(2.0 * angle)),
    );
  }
  return sum;
}
`,pn=`// Between the four nearest pixels, since this format cannot be sampled. \`place\` is in pixels. Outside of
// it there is open sea.
fn seabedAt(seabed: texture_2d<f32>, place: vec2f) -> vec2f {
  let size = vec2i(textureDimensions(seabed));
  if (any(place < vec2f(0.0)) || any(place > vec2f(size))) {
    return vec2f(0.0, 1.0);
  }
  let low = floor(place - 0.5);
  let f = place - 0.5 - low;
  let corner = vec2i(low);
  let last = size - 1;
  let a = textureLoad(seabed, clamp(corner, vec2i(0), last), 0).xy;
  let b = textureLoad(seabed, clamp(corner + vec2i(1, 0), vec2i(0), last), 0).xy;
  let c = textureLoad(seabed, clamp(corner + vec2i(0, 1), vec2i(0), last), 0).xy;
  let d = textureLoad(seabed, clamp(corner + vec2i(1, 1), vec2i(0), last), 0).xy;
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}
`,mn=`// How the picture turns from the sea into the particles.
//
// Where one surface comes up through the other they never quite meet, and the ridge there would draw the
// outline of the window. The map of the sea knows both, so light follows that map around the ridge.

// The smoothed surface of the particles is a little below the water they stand for. In cells.
const SURFACE_OFFSET = -0.2;
// Shares of the particles between which light turns from the map to what is drawn.
const MERGING = vec2f(0.5, 1.0);

// Cells above the sea between which water turns into loose spray.
const SPRAY_HEIGHT = vec2f(1.8, 3.0);

fn trustInDrawing(share: f32) -> f32 {
  return smoothstep(MERGING.x, MERGING.y, share);
}
`,hn=`// The sea outside the window of the particles, as one quad per cell. More quads along the walls of
// the tank close its sides. In an endless sea, rings of ever larger quads lead to the horizon instead.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var seaMap: texture_2d<f32>;
@group(0) @binding(2) var seaSampler: sampler;
@group(0) @binding(3) var<uniform> swells: array<SwellWave, MAX_SWELLS>;
@group(0) @binding(4) var seabed: texture_2d<f32>;
@group(0) @binding(5) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;

// 1 to look straight down, for the caustics.
override fromAbove = false;
override outerRings = 0;
// Cells that all rings together cover.
override outerReach = 0.0;

// The sea starts below the surface of the particles and comes up through it, while they dive under it on
// the way out. In cells.
const DIVE = 1.5;
// Share of the particles from which there is no sea.
const ONLY_PARTICLES = 0.98;

struct SeaVertex {
  @builtin(position) clip: vec4f,
  // Distance from the camera, or height above the floor from above.
  @location(0) value: f32,
  // In pixels of the picture of the seabed.
  @location(1) place: vec2f,
  @location(2) world: vec3f,
}

// Which corner of the grid this vertex is at, and whether it is at the bottom of a side.
struct Corner {
  cell: vec2i,
  point: vec2i,
  isBottom: bool,
}

fn cornerOf(vertex: u32, instance: u32, seaSize: vec2u) -> Corner {
  let corner = vec2u(vertex & 1u, vertex >> 1u);
  let size = seaSize + 2u * u32(outerRings);
  let cells = size.x * size.y;
  if (instance < cells) {
    let cell = vec2i(vec2u(instance % size.x, instance / size.x)) - outerRings;
    return Corner(cell, cell + vec2i(corner), false);
  }
  var along = instance - cells;
  let isBottom = corner.y == 1u;
  if (along < 2u * size.x) {
    let isFar = along >= size.x;
    let x = along % size.x;
    let z = select(0u, size.y - 1u, isFar);
    return Corner(vec2i(vec2u(x, z)), vec2i(vec2u(x + corner.x, z + u32(isFar))), isBottom);
  }
  along -= 2u * size.x;
  let isFar = along >= size.y;
  let z = along % size.y;
  let x = select(0u, size.x - 1u, isFar);
  return Corner(vec2i(vec2u(x, z)), vec2i(vec2u(x + u32(isFar), z + corner.x)), isBottom);
}

// How many cells the rings add. They start as wide as a cell and then grow.
fn stretch(rings: vec2f) -> vec2f {
  if (outerRings == 0) {
    return vec2f(0.0);
  }
  let share = rings / f32(outerRings);
  return outerReach * share * share * share;
}

@vertex
fn vertexMain(
  @builtin(vertex_index) vertex: u32,
  @builtin(instance_index) instance: u32,
) -> SeaVertex {
  let size = textureDimensions(seaMap);
  let corner = cornerOf(vertex, instance, size);
  let last = vec2i(size) - 1;
  if (textureLoad(seaMap, clamp(corner.cell, vec2i(0), last), 0).a > ONLY_PARTICLES) {
    // Outside the view, so nothing is drawn.
    return SeaVertex(vec4f(2.0, 2.0, 2.0, 1.0), 0.0, vec2f(0.0), vec3f(0.0));
  }

  let uv = vec2f(corner.point) / vec2f(size);
  let point = vec2f(corner.point);
  let beyond = max(point - vec2f(size), vec2f(0.0)) - max(-point, vec2f(0.0));
  let position = point + sign(beyond) * stretch(abs(beyond));
  // Height and its change per substep. Out there, nothing is left but the swell.
  let here = textureSampleLevel(seaMap, seaSampler, uv, 0.0);
  var sea = here.gb;
  let place = position * frame.seabedScale + frame.seabedCorner;
  if (any(beyond != vec2f(0.0))) {
    sea = seabedAt(seabed, place).y * swellAt(position);
  }
  // From the corner and not from the quad, so that neighbours meet.
  let xz = frame.tankMin.xz + position * frame.cellSize;
  let dive = DIVE * smoothstep(0.5, 1.0, here.a);
  let waves = sea.x + sea.y * frame.ahead + SURFACE_OFFSET - dive;
  let height = frame.seaDepth + waves * frame.cellSize;
  if (fromAbove) {
    // Higher water is nearer, like for particles.
    let depth = clamp(1.0 - height / (frame.tankMax.y - frame.tankMin.y), 0.0, 1.0);
    return SeaVertex(vec4f(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0, depth, 1.0), height, place, vec3f(0.0));
  }
  let y = frame.tankMin.y + select(height, 0.0, corner.isBottom);
  let world = vec3f(xz.x, y, xz.y);
  let view = frame.view * vec4f(world, 1.0);
  return SeaVertex(frame.projection * view, -view.z, place, world);
}

// Metres above the sea at which land is surely dry. Hollows can be drawn there that go down below it.
const DRY = 0.5;

// The sea is one sheet, but an open hold keeps it out.
fn isInHold(world: vec3f) -> bool {
  let point = (world - frame.tankMin) / frame.cellSize;
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
    if (colliders[i].shape != SHAPE_CONTAINER ||
      distance(point, colliders[i].center) > colliders[i].radius) {
      continue;
    }
    let local = unrotate(colliders[i].rotation, point - colliders[i].center);
    if (all(abs(local) < colliders[i].extent)) {
      return true;
    }
  }
  return false;
}

@fragment
fn fragmentMain(in: SeaVertex) -> @location(0) f32 {
  if (seabedAt(seabed, in.place).x > frame.seaDepth + DRY) {
    discard;
  }
  if (!fromAbove && isInHold(in.world)) {
    discard;
  }
  return in.value;
}
`,gn=48,_n=({sea:e})=>e?.horizon??0;function er({device:e,config:t,sea:n,seabed:r,colliders:i},a,o,{format:s,depthFormat:c,fromAbove:l}){if(!n)return null;let u=t.sea?.isEndless&&!l?gn:0,[d,,f]=t.worldSize,p=M(e,{label:`sea surface`,code:[j.wgsl,un,fn,pn,mn,L,R,hn],geometry:`quads`,target:{format:s},depthFormat:c,constants:{fromAbove:Number(l),outerRings:u,outerReach:_n(t)/t.cellSize-Math.max(d,f)/2}}),m=(d+2*u)*(f+2*u),h=u>0?0:2*(d+f);return{pipeline:p,bindings:N(e,p,[{buffer:a},o.map,o.sampler,{buffer:n.swells},r.texture.createView(),{buffer:i.buffer}]),quads:m+h}}var tr={low:4e4,medium:9e4,high:2e5,ultra:4e5},nr=4,rr=3,ir=1e3,ar=7,or=2.5,sr=.5,cr=4194240,lr=4,ur=65500,dr=1.005,fr=9.81,pr=2.5,mr=1;function hr(e,t){let[n,r,i]=t(e).map(e=>Math.ceil(e/lr));return n*r*i>ur?hr(e*dr,t):e}function gr({stiffness:e},t,n){let r=4*n/e;if(r<=0)return t;let i=1-1/ar;return((1+r*t)**i-1)/(r*i)}function z(e,t){if(!(t>0&&Number.isFinite(t)))throw new E(`invalid-option`,`${e} must be a positive number`)}function _r({cellSize:e}){return ir*e**3/4}function ei(e){return e.timeStep**2/(_r(e)*e.cellSize)}var ti=`// Propellers and fins of floating solids. They act on the water around them, which acts back.
//
// Nothing here knows how a boat should move. A propeller out of the water does nothing, one that starts
// to move gets less grip, and a rudder works better in the stream of the propeller in front of it.
//
// They push the solid directly. What the particles do to its hull counts for less near the edge of the
// window, see move-colliders.wgsl, but a propeller there works as well as anywhere else.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<uniform> machines: array<Machine, MAX_MACHINES>;
@group(0) @binding(2) var<storage, read_write> colliders: array<Collider, MAX_COLLIDERS>;
// xyz is velocity, w is mass.
@group(0) @binding(3) var<storage, read_write> grid: array<vec4f>;

const WORKERS = 64u;
// Cells. Smaller machines still act on this much water, because the grid cannot do less.
const SMALLEST_REACH = 1.5;
const LARGEST_REACH = 4.0;
// Push for every bit of angle to the flow right at a fin, from the theory of thin wings: 2 pi. The usual
// formulas for a short fin have less, because it turns the water around it. Here the grid does that.
const FIN_LIFT = 6.28;
// How much of that it loses towards a right angle, where water no longer follows its surface.
const FIN_STALL = 2.1;

// What the workers measured: momentum and mass of the water, and the sum of weight² times mass.
var<workgroup> momenta: array<vec4f, WORKERS>;
var<workgroup> spreads: array<f32, WORKERS>;
// Change of the water's velocity in the middle of the machine.
var<workgroup> change: vec3f;

struct Reach {
  center: vec3f,
  radius: f32,
  low: vec3i,
  size: vec3i,
}

fn reachOf(machine: Machine) -> Reach {
  let center = colliders[machine.collider].center + rotate(colliders[machine.collider].rotation, machine.position);
  let radius = clamp(sqrt(machine.area / 3.1416), SMALLEST_REACH, LARGEST_REACH);
  // Nodes sit in the middle of cells.
  var low = vec3i(ceil(center - radius - 0.5));
  var high = vec3i(floor(center + radius - 0.5));
  low.y = max(low.y, 0);
  high.y = min(high.y, i32(params.gridSize.y) - 1);
  return Reach(center, radius, low, max(high - low + 1, vec3i(0)));
}

fn nodeOf(reach: Reach, item: u32) -> vec3i {
  let size = vec3u(reach.size);
  return reach.low + vec3i(vec3u(item % size.x, item / size.x % size.y, item / (size.x * size.y)));
}

// Fades out towards the edge.
fn weightOf(reach: Reach, node: vec3i) -> f32 {
  let offset = (vec3f(node) + 0.5 - reach.center) / reach.radius;
  return max(1.0 - dot(offset, offset), 0.0);
}

fn isInside(node: vec3i) -> bool {
  let cell = node.xz - params.windowOrigin.xz;
  return all(cell >= vec2i(0)) && all(cell < vec2i(params.gridSize.xz));
}

// Velocity and mass of the water at a node. A ship can be longer than the window, and past its open
// sides the sea counts as still.
fn waterAt(node: vec3i) -> vec4f {
  if (isInside(node)) {
    return grid[cellIndex(storedCell(node))];
  }
  let sides = sideDistances(vec2f(node.xz) + 0.5, params.windowOrigin);
  let isSea = any((sides < vec4f(0.0)) & (params.openSides == vec4f(1.0)));
  return vec4f(0.0, 0.0, 0.0, select(0.0, params.restDensity, isSea && f32(node.y) + 0.5 < params.waterDepth));
}

fn pushSolid(index: u32, arm: vec3f, momentum: vec3f) {
  let rotation = colliders[index].rotation;
  let turn = unrotate(rotation, cross(arm, momentum)) * colliders[index].inverseInertia;
  colliders[index].velocity += momentum * colliders[index].inverseMass;
  colliders[index].angularVelocity += rotate(rotation, turn);
}

// Momentum per substep that a propeller gives to the water behind it.
fn propellerPush(machine: Machine, axis: vec3f, flow: vec3f, density: f32) -> vec3f {
  // An engine has a certain power. The faster the water already goes through, the less push that gives.
  let forwards = sign(machine.thrust);
  let atRest = sqrt(abs(machine.thrust) / (2.0 * params.restDensity * machine.area));
  let through = max(-dot(flow, axis) * forwards, atRest);
  let grip = min(density / params.restDensity, 1.0);
  return -axis * machine.thrust * atRest / max(through, 1e-6) * grip;
}

// Momentum per substep that a fin takes out of the water that flows against it.
fn finPush(machine: Machine, normal: vec3f, flow: vec3f, density: f32) -> vec3f {
  let speed = length(flow);
  let across = dot(flow, normal);
  let steepness = abs(across) / max(speed, 1e-6);
  let lift = FIN_LIFT / (1.0 + FIN_STALL * steepness);
  return -normal * 0.5 * density * machine.area * lift * speed * across;
}

// Works out what one machine does, from what all workers found.
fn act(machine: Machine, reach: Reach, total: f32) -> vec3f {
  var measured = vec4f(0.0);
  var spread = 0.0;
  for (var i = 0u; i < WORKERS; i++) {
    measured += momenta[i];
    spread += spreads[i];
  }
  if (measured.w <= 0.0) {
    return vec3f(0.0);
  }
  let index = machine.collider;
  let axis = rotate(colliders[index].rotation, machine.direction);
  let arm = reach.center - colliders[index].center;
  let speed = colliders[index].velocity + cross(colliders[index].angularVelocity, arm);
  let flow = measured.xyz / measured.w - speed;
  let density = measured.w / total;

  if (machine.kind == PROPELLER) {
    let push = propellerPush(machine, axis, flow, density);
    pushSolid(index, arm, -push);
    return push / measured.w;
  }
  var push = finPush(machine, axis, flow, density);
  // Never more than what stops the flow through the fin. That could make it swing back and forth.
  let water = measured.w * measured.w / spread;
  let lever = unrotate(colliders[index].rotation, cross(arm, axis));
  let solid = colliders[index].inverseMass + dot(lever, lever * colliders[index].inverseInertia);
  let most = abs(dot(flow, axis)) / (1.0 / water + solid);
  push *= min(1.0, most / max(length(push), 1e-9));
  pushSolid(index, arm, -push);
  return push / measured.w;
}

@compute @workgroup_size(WORKERS)
fn main(@builtin(local_invocation_index) worker: u32) {
  for (var i = 0u; i < params.machineCount; i++) {
    let machine = machines[i];
    let reach = reachOf(machine);
    let count = u32(reach.size.x * reach.size.y * reach.size.z);

    var momentum = vec4f(0.0);
    var spread = 0.0;
    for (var item = worker; item < count; item += WORKERS) {
      let node = nodeOf(reach, item);
      let weight = weightOf(reach, node);
      let value = waterAt(node);
      momentum += weight * value.w * vec4f(value.xyz, 1.0);
      spread += weight * weight * value.w;
    }
    momenta[worker] = momentum;
    spreads[worker] = spread;
    workgroupBarrier();

    if (worker == 0u) {
      // Sum of all weights, for whole cells.
      let total = 8.0 / 15.0 * 3.1416 * pow(reach.radius, 3.0);
      change = act(machine, reach, total);
    }
    let push = workgroupUniformLoad(&change);

    for (var item = worker; item < count; item += WORKERS) {
      let node = nodeOf(reach, item);
      if (!isInside(node)) {
        continue;
      }
      let index = cellIndex(storedCell(node));
      let value = grid[index];
      if (value.w > 0.0) {
        grid[index] = vec4f(value.xyz + push * weightOf(reach, node), value.w);
      }
    }
    // The next machine may be in the same water.
    storageBarrier();
  }
}
`,B=`// The grid is a window onto the tank. Usually it covers all of it and starts at zero.
//
// When the window moves, cells stay where they are in memory. What leaves on one side makes room for
// what enters on the other, so nothing has to be copied. The same goes for a tank that moves through an
// endless sea, which is what \`gridOffset\` is for.

// Where a cell of the tank is stored. It has to be inside the window.
fn storedCell(cell: vec3i) -> vec3u {
  return (vec3u(cell) + params.gridOffset) % params.gridSize;
}

fn cellIndex(stored: vec3u) -> u32 {
  return stored.x + params.gridSize.x * (stored.y + params.gridSize.y * stored.z);
}

// The opposite: which cell of the tank is stored at an index.
fn cellAt(index: u32) -> vec3i {
  let size = params.gridSize;
  let stored = vec3u(index % size.x, (index / size.x) % size.y, index / (size.x * size.y));
  let origin = vec3u(params.windowOrigin);
  let first = (origin + params.gridOffset) % size;
  return vec3i(origin + (stored + size - first) % size);
}

// Cells to each side of a window, in the order of \`openSides\`. Negative outside.
fn sideDistances(position: vec2f, origin: vec3i) -> vec4f {
  let low = position - vec2f(origin.xz);
  return vec4f(low, vec2f(params.gridSize.xz) - low);
}

// Share of the water at \`position\` that belongs to the particles, 0 to 1. The sea has the rest.
fn particleShare(position: vec2f, origin: vec3i, openSides: vec4f) -> f32 {
  let ramp = smoothstep(vec4f(1.0), vec4f(params.edgeWidth), sideDistances(position, origin));
  let shares = mix(vec4f(1.0), ramp, openSides);
  return shares.x * shares.y * shares.z * shares.w;
}

// The same as it is drawn. The window itself moves in steps, which one would see.
fn drawnShare(position: vec2f) -> f32 {
  let low = position - params.drawnOrigin;
  let size = vec2f(params.gridSize.xz) - 2.0 * params.drawnInset;
  let ramp = smoothstep(vec4f(1.0), vec4f(params.edgeWidth), vec4f(low, size - low));
  let shares = mix(vec4f(1.0), ramp, params.openSides);
  return shares.x * shares.y * shares.z * shares.w;
}

// Share of the velocity taken from particles per substep, so that waves end at the open sides.
const EDGE_DAMPING = 0.12;

fn edgeDamping(position: vec2f) -> f32 {
  let inside = clamp(sideDistances(position, params.windowOrigin) / params.edgeWidth, vec4f(0.0), vec4f(1.0));
  let outer = (1.0 - inside) * (1.0 - inside) * params.openSides;
  return EDGE_DAMPING * max(max(outer.x, outer.y), max(outer.z, outer.w));
}

// Share of a solid that is outside the window, where there are no particles.
fn shareAtSea(center: vec2f, radius: f32) -> f32 {
  let sides = sideDistances(center, params.windowOrigin);
  let open = select(vec4f(1e6), sides, params.openSides == vec4f(1.0));
  let inside = min(min(open.x, open.y), min(open.z, open.w));
  return clamp(0.5 - 0.5 * inside / max(radius, 1e-3), 0.0, 1.0);
}
`,ni=64;function V(e,t,n,r){return ii(e,ri(e,t,n),r)}function ri(e,t,n){let r=[an.wgsl,...n].join(`
`),i={label:t,layout:`auto`,compute:{module:e.createShaderModule({label:t,code:r})}};return new dt(e,t,()=>e.createComputePipeline(i),()=>e.createComputePipelineAsync(i))}function ii(e,t,n){return{pipeline:t,bindings:new i(()=>e.createBindGroup({label:t.label,layout:t.handle.getBindGroupLayout(0),entries:n.map((e,t)=>({binding:t,resource:`mapAsync`in e?{buffer:e}:e}))}))}}function H(e,t,n=1){e.setPipeline(t.pipeline.handle),e.setBindGroup(0,t.bindings.handle),e.dispatchWorkgroups(Math.ceil(n/ni))}var ai=n(`Machine`,{position:`vec3f`,collider:`u32`,direction:`vec3f`,kind:`u32`,thrust:`f32`,area:`f32`,angle:`f32`,isOutboard:`u32`}),oi=[1,0,0],si=0,ci=1,li=`${ai.wgsl}
const MAX_MACHINES = 96;
const PROPELLER = ${si}u;
`,ui=3.2,di=class{count=0;#e;#t;#n=new A(ai,96);buffer;#r;#i=new WeakMap;constructor(e,t,n){this.#e=e,this.#t=t,this.buffer=e.createBuffer({label:`machines`,size:ai.size*96,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.#r=V(e,`run machinery`,[li,L,R,B,ti],[n.params,this.buffer,n.colliders,n.grid])}update(e,t){if(this.count=0,e.forEach((e,n)=>{if(e?.density!==void 0){for(let r of e.propellers??[]){let{position:e,direction:i=oi,radius:a,thrust:o,mount:s}=r;this.#a(n,si,e,i,Math.PI*a**2,{thrust:o*ei(this.#t),angle:this.#o(r,t),isOutboard:+(s===`outboard`)})}for(let{position:t,normal:r,area:i}of e.fins??[])this.#a(n,ci,t,r,i)}}),this.count===0)return;let{data:n}=this.#n;this.#e.queue.writeBuffer(this.buffer,0,n,0,this.count*ai.size)}step(e){this.count>0&&H(e,this.#r)}destroy(){this.buffer.destroy()}#a(e,t,n,r,i,{thrust:a=0,angle:o=0,isOutboard:s=0}={}){if(this.count===96)return;let{cellSize:c}=this.#t;this.#n.set(this.count++,{position:d(n,1/c),collider:e,direction:h(r),kind:t,thrust:a,area:i/c**2,angle:o,isOutboard:s})}#o(e,t){let{radius:n,thrust:r}=e,i=Math.sqrt(2*Math.abs(r)/(ir*Math.PI*n**2)),a=Math.sign(r)*2*Math.PI*i/(ui*n),o=((this.#i.get(e)??0)+a*t)%(2*Math.PI);return this.#i.set(e,o),o}},fi=`// Gaussian blur along one axis that skips dry pixels.

@group(0) @binding(0) var source: texture_2d<f32>;

override directionX: i32;
override directionY: i32;

const RADIUS = 6;

@fragment
fn fragmentMain(@builtin(position) position: vec4f) -> @location(0) f32 {
  let center = vec2i(position.xy);
  if (textureLoad(source, center, 0).x == 0.0) {
    return 0.0;
  }
  let last = vec2i(textureDimensions(source)) - 1;
  var total = 0.0;
  var totalWeight = 0.0;
  for (var i = -RADIUS; i <= RADIUS; i++) {
    let pixel = clamp(center + vec2i(directionX, directionY) * i, vec2i(0), last);
    let height = textureLoad(source, pixel, 0).x;
    let weight = select(0.0, exp(-f32(i * i) * 4.0 / f32(RADIUS * RADIUS)), height > 0.0);
    total += height * weight;
    totalWeight += weight;
  }
  return total / totalWeight;
}
`,pi=`// How much the water surface concentrates sunlight on the floor below it.
//
// A ray entering at x lands near x + bend * height * gradient(height). Light is conserved, so the
// brightness is one over the determinant of that mapping's Jacobian.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var heights: texture_2d<f32>;

// 1 - 1 / 1.333, the share of the surface slope that a refracted ray turns by.
const BEND = 0.25;
// Pixels between samples. Wider ignores more of the remaining particle noise.
const STEP = 2;
const MAX_BRIGHTNESS = 3.5;

fn heightAt(pixel: vec2i, fallback: f32) -> f32 {
  let last = vec2i(textureDimensions(heights)) - 1;
  let height = textureLoad(heights, clamp(pixel, vec2i(0), last), 0).x;
  return select(fallback, height, height > 0.0);
}

// Red is the brightness, green the height of the water.
@fragment
fn fragmentMain(@builtin(position) position: vec4f) -> @location(0) vec4f {
  let pixel = vec2i(position.xy);
  let height = heightAt(pixel, 0.0);
  if (height == 0.0) {
    return vec4f(1.0, 0.0, 0.0, 0.0);
  }

  let x = vec2i(STEP, 0);
  let y = vec2i(0, STEP);
  let texel = (frame.tankMax.xz - frame.tankMin.xz) / vec2f(textureDimensions(heights));
  let spacing = texel * f32(STEP);
  let xx = heightAt(pixel + x, height) + heightAt(pixel - x, height) - 2.0 * height;
  let yy = heightAt(pixel + y, height) + heightAt(pixel - y, height) - 2.0 * height;
  let xy = heightAt(pixel + x + y, height) + heightAt(pixel - x - y, height) -
    heightAt(pixel + x - y, height) - heightAt(pixel - x + y, height);

  let reach = BEND * height;
  let jacobian = mat2x2f(
    1.0 + reach * xx / (spacing.x * spacing.x),
    reach * xy / (4.0 * spacing.x * spacing.y),
    reach * xy / (4.0 * spacing.x * spacing.y),
    1.0 + reach * yy / (spacing.y * spacing.y),
  );
  let brightness = 1.0 / max(abs(determinant(jacobian)), 1.0 / MAX_BRIGHTNESS);
  return vec4f(brightness, height, 0.0, 0.0);
}
`,U=`@vertex
fn fullscreenVertex(@builtin(vertex_index) vertex: u32) -> @builtin(position) vec4f {
  // One triangle that covers the screen.
  let corner = vec2f(f32((vertex << 1u) & 2u), f32(vertex & 2u));
  return vec4f(corner * 2.0 - 1.0, 0.0, 1.0);
}
`,mi=`// Takes the height of the water from the map of the sea where the particles end, see merging.wgsl.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var heights: texture_2d<f32>;
@group(0) @binding(2) var seaMap: texture_2d<f32>;
@group(0) @binding(3) var seaSampler: sampler;

// The map of the sea as a cubic spline, from four samples (Sigg and Hadwiger, 2005). The light depends on
// how the water curves, and straight lines between the pixels would draw a stripe at each of them.
fn seaAt(uv: vec2f) -> vec4f {
  let size = vec2f(textureDimensions(seaMap));
  let position = uv * size - 0.5;
  let low = floor(position);
  let t = position - low;
  let w0 = (1.0 - t) * (1.0 - t) * (1.0 - t) / 6.0;
  let w1 = (4.0 - 6.0 * t * t + 3.0 * t * t * t) / 6.0;
  let w3 = t * t * t / 6.0;
  let w2 = 1.0 - w0 - w1 - w3;
  let before = (low - 0.5 + w1 / (w0 + w1)) / size;
  let after = (low + 1.5 + w3 / (w2 + w3)) / size;
  let share = w2 + w3;
  let top = mix(seaSample(before), seaSample(vec2f(after.x, before.y)), share.x);
  let bottom = mix(seaSample(vec2f(before.x, after.y)), seaSample(after), share.x);
  return mix(top, bottom, share.y);
}

fn seaSample(uv: vec2f) -> vec4f {
  return textureSampleLevel(seaMap, seaSampler, uv, 0.0);
}

@fragment
fn fragmentMain(@builtin(position) position: vec4f) -> @location(0) f32 {
  let height = textureLoad(heights, vec2i(position.xy), 0).x;
  if (height <= 0.0) {
    return 0.0;
  }
  let sea = seaAt(position.xy / vec2f(textureDimensions(heights)));
  let level = frame.seaDepth + (sea.g + SURFACE_OFFSET) * frame.cellSize;
  return mix(level, height, trustInDrawing(sea.a));
}
`,hi=`// Looks straight down and records the height of the water, in metres above the floor.

struct HeightVertex {
  @builtin(position) clip: vec4f,
  @location(0) corner: vec2f,
  @location(1) @interpolate(flat) height: f32,
}

@vertex
fn vertexMain(
  @builtin(vertex_index) vertex: u32,
  @builtin(instance_index) instance: u32,
) -> HeightVertex {
  let corner = vec2f(f32(vertex & 1u), f32(vertex >> 1u)) * 2.0 - 1.0;
  let entry = drawnEntry(instance);
  let index = entry & INDEX_MASK;
  // The pieces of a particle are all in the same place here, so one is enough.
  if (entry >> PIECE_SHIFT > 1u || isParked(index) || isUnderSea(particlePosition(index))) {
    return HeightVertex(vec4f(2.0, 2.0, 2.0, 1.0), vec2f(0.0), 0.0);
  }
  let center = drawnWaterPosition(particlePosition(index), particleVelocity(index)) - frame.tankMin;
  // Spray would show up as spikes, so only water that belongs to a body counts.
  let isBody = particleDensity(index) > 0.6 * PARTICLES_PER_CELL;
  let radius = select(0.0, frame.particleRadius, isBody);
  let size = frame.tankMax - frame.tankMin;
  let uv = (center.xz + corner * radius) / size.xz;
  // Higher water is nearer, so the depth test keeps the top layer.
  let depth = clamp(1.0 - center.y / size.y, 0.0, 1.0);
  return HeightVertex(vec4f(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0, depth, 1.0), corner, center.y);
}

@fragment
fn fragmentMain(in: HeightVertex) -> @location(0) f32 {
  let squared = dot(in.corner, in.corner);
  if (squared > 1.0) {
    discard;
  }
  return in.height + sqrt(1.0 - squared) * frame.particleRadius;
}
`,gi=3,_i=1536,W=`r32float`,ea=`depth32float`,ta=`rg16float`,na=class{output;#e;#t;#n;constructor(e,t,n,r,i,a){let{device:o,config:s}=e,[c,,l]=s.worldSize,u=Math.min(gi,_i/Math.max(c,l));this.#e=new pt(o,Math.ceil(c*u),Math.ceil(l*u));let d=this.#e.createView(`surface height`,W),f=this.#e.createView(`surface height scratch`,W),p=this.#e.createView(`surface height depth`,ea);this.output=this.#e.createView(`caustics`,ta);let m=M(o,{label:`surface height`,code:[...r.modules,hi],geometry:`quads`,target:{format:W},depthFormat:ea}),h=(e,t)=>M(o,{label:`blur height`,code:[U,fi],geometry:`fullscreen`,target:{format:W},constants:{directionX:e,directionY:t}}),g=h(1,0),_=h(0,1),v=M(o,{label:`merge heights`,code:[n,U,mn,mi],geometry:`fullscreen`,target:{format:W}}),y=M(o,{label:`caustics`,code:[n,U,pi],geometry:`fullscreen`,target:{format:ta}}),b={buffer:t},x=N(o,m,r.resources),S=(e,t,n)=>{let r=N(o,e,t);return t=>P(t,{target:n},{pipeline:e,bindings:r})};this.#t=(e,t)=>{P(e,{target:d,depth:p},{pipeline:m,bindings:x,quads:t},...a?[a]:[])},this.#n=[S(g,[d],f),S(_,[f],d),...a?[S(v,[b,d,i.map,i.sampler],f)]:[],S(y,[b,a?f:d],this.output)]}render(e,t){this.#t(e,t);for(let t of this.#n)t(e)}destroy(){this.#e.destroy()}},ra=`// Water at rest stays at rest until something disturbs it.
//
// Water that comes into the window is never quite in balance, least of all on a slope or around a hull,
// and would ripple for a long time while the sea around the window is flat. So it is held back until a
// wave or a solid gets there, see \`unrest\` in sum-columns.wgsl.
//
// Without any land, water comes in well enough balanced. Then all of it counts as disturbed.

@group(0) @binding(5) var<storage, read> columns: array<Column>;

// Share of the velocity that still water loses per substep.
const HOLD = 0.06;

// How disturbed the water is there, 0 to 1.
fn unrestAt(cell: vec2i) -> f32 {
  if (params.hasSeabed == 0u) {
    return 1.0;
  }
  // What is stored for a column that just came in is about the one that left.
  if (!isInWindow(cell, params.previousOrigin)) {
    return 0.0;
  }
  return columns[columnIndex(cell)].unrest;
}

fn holdBack(cell: vec3i) -> f32 {
  // Leaves out spray, which has to fall.
  if (f32(cell.y) > params.waterDepth + 1.0) {
    return 0.0;
  }
  let still = 1.0 - unrestAt(cell.xz);
  return HOLD * still * still;
}
`,ia=`// Quadratic B-spline kernel over the 3x3x3 nodes around a particle. Nodes sit at cell centres.

// Each axis on its own: the entry [i].x is for the node i along x.
struct Nodes {
  cells: array<vec3u, 3>,
  mirrors: array<vec3f, 3>,
}

struct AxisNodes {
  cell: vec3u,
  mirror: vec3f,
}

// Walls are mirrors: a node outside the grid stands for its reflection inside, with the velocity
// through the wall reversed. Flow through the wall cancels out exactly, and water next to it sees
// the density it would see in the open. A looped tank has no walls along x, so nodes past one end are
// the ones at the other end.
fn nodesAt(requested: vec3i) -> AxisNodes {
  let size = vec3i(params.gridSize);
  let low = params.windowOrigin;
  let high = low + size;
  var cell = requested;
  if (params.isLooped == 1) {
    cell.x = (cell.x + size.x) % size.x;
  }
  let below = cell < low;
  let above = cell >= high;
  cell = select(select(cell, 2 * low - 1 - cell, below), 2 * high - 1 - cell, above);
  return AxisNodes(storedCell(cell), select(vec3f(1.0), vec3f(-1.0), below | above));
}

// The nodes around a particle in \`cell\`.
fn nodesAround(cell: vec3i) -> Nodes {
  let a = nodesAt(cell - 1);
  let b = nodesAt(cell);
  let c = nodesAt(cell + 1);
  return Nodes(array(a.cell, b.cell, c.cell), array(a.mirror, b.mirror, c.mirror));
}

fn nodeIndex(nodes: Nodes, x: i32, y: i32, z: i32) -> u32 {
  return cellIndex(vec3u(nodes.cells[x].x, nodes.cells[y].y, nodes.cells[z].z));
}

// Multiply velocities by this when writing to or reading from the node.
fn nodeMirror(nodes: Nodes, x: i32, y: i32, z: i32) -> vec3f {
  return vec3f(nodes.mirrors[x].x, nodes.mirrors[y].y, nodes.mirrors[z].z);
}

// From the centre of the particle's cell to the particle.
fn fractionAt(position: vec3f) -> vec3f {
  return position - floor(position) - 0.5;
}

// Again with each axis on its own.
fn weightsAt(f: vec3f) -> array<vec3f, 3> {
  return array(0.5 * (0.5 - f) * (0.5 - f), 0.75 - f * f, 0.5 * (0.5 + f) * (0.5 + f));
}
`,aa=`// Moves the foam with the water. Runs once per frame, so velocities cover several substeps.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> foam: array<FoamParticle>;
// xyz is velocity, w is mass.
@group(0) @binding(2) var<storage, read> grid: array<vec4f>;
@group(0) @binding(3) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;
@group(0) @binding(4) var<storage, read_write> list: FoamList;
// Speeds between the cells of the sea, see sea-flows.wgsl. Empty without a sea.
@group(0) @binding(5) var<storage, read> flows: array<vec2f>;

// Share of full water around a bubble. Below the first value it flies, above the second it is held
// by the water. The surface itself is near one half.
const IN_WATER = vec2f(0.1, 0.35);
const SURFACE = 0.55;
// How fast bubbles come up, in m/s.
const RISE_SPEED = 0.5;
const WALL_MARGIN = 0.01;
// Cells from a point to the furthest grid node that it reads.
const STENCIL_REACH = 1.5;

// The water around a bubble.
struct Surroundings {
  velocity: vec3f,
  // Share of full water.
  wetness: f32,
}

fn particlesAt(position: vec3f) -> Surroundings {
  let sides = sideDistances(position.xz, params.windowOrigin);
  if (params.hasSea == 1 && min(min(sides.x, sides.y), min(sides.z, sides.w)) < 1.0) {
    // Out at sea there are no particles, only a surface.
    return Surroundings(vec3f(0.0), clamp(0.5 + 0.6 * (params.waterDepth - position.y), 0.0, 1.0));
  }
  let weights = weightsAt(fractionAt(position));
  let nodes = nodesAround(vec3i(floor(position)));
  var momentum = vec3f(0.0);
  var mass = 0.0;
  for (var z = 0; z < 3; z++) {
    for (var y = 0; y < 3; y++) {
      for (var x = 0; x < 3; x++) {
        let weight = weights[x].x * weights[y].y * weights[z].z;
        let value = grid[nodeIndex(nodes, x, y, z)];
        momentum += value.xyz * nodeMirror(nodes, x, y, z) * value.w * weight;
        mass += value.w * weight;
      }
    }
  }
  return Surroundings(momentum / max(mass, 1e-6), mass / params.restDensity);
}

fn seaFlowAt(position: vec2f) -> vec2f {
  // Flows along x are known at the west side of a cell and those along z at the north side.
  let x = position - vec2f(0.0, 0.5);
  let z = position - vec2f(0.5, 0.0);
  let cellX = vec2i(floor(x));
  let cellZ = vec2i(floor(z));
  var flow = vec2f(0.0);
  for (var i = 0; i < 4; i++) {
    let step = vec2i(i & 1, i >> 1);
    let weightX = mix(1.0 - fract(x), fract(x), vec2f(step));
    let weightZ = mix(1.0 - fract(z), fract(z), vec2f(step));
    flow.x += weightX.x * weightX.y * flows[seaIndex(cellX + step)].x;
    flow.y += weightZ.x * weightZ.y * flows[seaIndex(cellZ + step)].y;
  }
  return flow;
}

// The particles slow down towards the sea, which carries on with what they lose. Foam that only followed
// the particles would pile up along the edge.
fn waterAt(position: vec3f) -> Surroundings {
  var water = particlesAt(position);
  if (params.hasSea == 1) {
    let flow = seaFlowAt(position.xz);
    water.velocity *= particleShare(position.xz, params.windowOrigin, params.openSides);
    water.velocity += vec3f(flow.x, 0.0, flow.y);
  }
  return water;
}

// Whether a bubble is in an open container without any water where it is. The walls are thin, so
// what is measured next to one also counts the water on its other side. Further in, it does not.
fn isInDryHold(collider: Collider, position: vec3f) -> bool {
  if (collider.shape != SHAPE_CONTAINER) {
    return false;
  }
  let local = unrotate(collider.rotation, position - collider.center);
  let room = collider.extent.xz - CONTAINER_WALL;
  if (any(abs(local.xz) > room) || abs(local.y) > collider.extent.y) {
    return false;
  }
  let reach = max(room - STENCIL_REACH, vec2f(0.0));
  let inner = clamp(local.xz, -reach, reach);
  let place = collider.center + rotate(collider.rotation, vec3f(inner.x, local.y, inner.y));
  return waterAt(place).wetness < IN_WATER.x;
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= select(CAPACITY, list.previousCount, LIVE_ONLY)) {
    return;
  }
  let place = select(id.x, list.places[list.previousStart + id.x], LIVE_ONLY);
  var bubble = loadFoamParticle(place);
  if (bubble.life <= 0.0) {
    return;
  }
  let steps = f32(params.substeps);

  let water = waterAt(bubble.position);
  let wetness = water.wetness;
  let held = smoothstep(IN_WATER.x, IN_WATER.y, wetness);
  let flying = bubble.velocity + params.gravity * steps;
  var carried = water.velocity;
  // Bubbles rise until they reach the surface, then stay there.
  let rise = clamp((wetness - SURFACE) * 4.0, -0.5, 1.0) * RISE_SPEED;
  carried.y += rise * params.timeStep / params.cellSize;
  bubble.velocity = mix(flying, carried, held);
  bubble.position += bubble.velocity * steps;

  for (var i = 0u; i < params.colliderCount; i++) {
    if (colliders[i].shape == SHAPE_NONE) {
      continue;
    }
    let collider = loadCollider(i);
    let surface = colliderSurface(collider, bubble.position);
    if (surface.distance < 0.0) {
      bubble.position -= surface.normal * surface.distance;
      // Spray that lands on something dry is gone.
      bubble.life *= held;
    }
    if (isInDryHold(collider, bubble.position)) {
      bubble.life = 0.0;
    }
  }

  let size = params.worldSize;
  if (params.isLooped == 1) {
    bubble.position.x -= size.x * floor(bubble.position.x / size.x);
  }
  // Spray over the edge of the tank falls back along the wall. The top is open.
  let limit = vec3f(size.x, 1e6, size.z) - WALL_MARGIN;
  // An endless sea has no walls to stop at. What the tank leaves behind is gone.
  if (params.isEndless == 1 && any(bubble.position.xz != clamp(bubble.position.xz, vec2f(0.0), size.xz))) {
    bubble.life = 0.0;
  }
  bubble.position = clamp(bubble.position, vec3f(WALL_MARGIN), limit);

  // Under water, bubbles cannot pop.
  let submerged = smoothstep(0.7, 0.95, wetness);
  bubble.wetness = wetness;
  bubble.life -= params.timeStep * steps * (1.0 - 0.8 * submerged);
  storeFoamParticle(place, bubble);
  if (bubble.life > 0.0) {
    list.places[list.start + atomicAdd(&list.count, 1u)] = place;
  }
}
`,oa=`// Without a sea there is no window that water could come into, see calm.wgsl.
fn unrestAt(cell: vec2i) -> f32 {
  return 1.0;
}

fn holdBack(cell: vec3i) -> f32 {
  return 0.0;
}
`,G=`// Water outside the window: a height for every cell of the tank, and the flow between them.
//
// Inside the window the water is the sum of what the particles do and what the sea does. The particles
// know nothing about the sea. Their share of the sum goes from 1 to 0 towards the open sides, and the
// sea takes over exactly what they lose, so a wave crosses over without a seam.

struct SeaHeight {
  // Cells above the water at rest.
  value: f32,
  // Change per substep.
  rate: f32,
}

// One column of cells of the window, as the particles fill it.
struct Column {
  // Cells above the water at rest.
  height: f32,
  // Average of the velocity along x and z.
  flowX: f32,
  flowZ: f32,
  // What \`height\` was measured from, relative to the level of the sea. Particles cannot fill a slope or
  // the room around a hull exactly, so at rest they stand a little higher or lower.
  rest: f32,
  // From 0 for water that nothing has disturbed to 1, see calm.wgsl.
  unrest: f32,
}

// Cells of water below which there is no sea.
const SHALLOWEST = 1.0;

// How deep the water is between two cells with land at these heights, or 0 for none.
fn depthOver(a: vec2f, b: vec2f) -> f32 {
  let depth = params.waterDepth - max(a.x, b.x);
  return select(0.0, depth, depth >= SHALLOWEST);
}

fn seaSize() -> vec2i {
  return vec2i(params.worldSize.xz);
}

fn seaIndex(cell: vec2i) -> u32 {
  let inside = vec2u(clamp(cell, vec2i(0), seaSize() - 1));
  let stored = (inside + params.seaOffset) % vec2u(seaSize());
  return stored.x + stored.y * u32(seaSize().x);
}

fn seaCell(index: u32) -> vec2i {
  let size = vec2u(seaSize());
  let stored = vec2u(index % size.x, index / size.x);
  return vec2i((stored + size - params.seaOffset) % size);
}

// Share of the waves kept per substep. An endless sea has no walls, so waves have to end before they
// reach the edge of what is simulated, or they would come back.
const CALM_CELLS = 32.0;
const CALMING = 0.06;

fn calming(cell: vec2i) -> f32 {
  let toEdge = min(cell, seaSize() - 1 - cell);
  let outer = 1.0 - min(f32(min(toEdge.x, toEdge.y)) / CALM_CELLS, 1.0);
  return select(1.0, 1.0 - CALMING * outer * outer, params.isEndless == 1);
}

fn isInWindow(cell: vec2i, origin: vec3i) -> bool {
  let inside = cell - origin.xz;
  return all(inside >= vec2i(0)) && all(inside < vec2i(params.gridSize.xz));
}

fn columnIndex(cell: vec2i) -> u32 {
  let stored = (vec2u(cell) + params.gridOffset.xz) % params.gridSize.xz;
  return stored.x + stored.y * params.gridSize.x;
}

// \`particleShare\` in the middle of a cell.
fn cellShare(cell: vec2i, origin: vec3i, openSides: vec4f) -> f32 {
  if (!isInWindow(cell, origin)) {
    return 0.0;
  }
  return particleShare(vec2f(cell) + 0.5, origin, openSides);
}
`,sa=`// Water that is torn or folded at the surface takes in air. Runs once per frame.
//
// Follows the idea of Ihmsen et al. (2012): foam comes from water that is both turbulent and fast.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> particles: array<ParticleRow>;
@group(0) @binding(2) var<storage, read_write> foam: array<FoamParticle>;
// Total number spawned so far. Its remainder is the next place in the ring.
@group(0) @binding(3) var<storage, read_write> cursor: atomic<u32>;
@group(0) @binding(4) var<storage, read_write> list: FoamList;

// Share of full water. Above the second value, a particle is not at the surface.
const SURFACE_DENSITY = vec2f(0.75, 0.95);
// Bubbles per second from one particle of the wildest water.
const SPAWN_RATE = 45.0;
const MAX_PER_FRAME = 6u;
// Difference in speed across one cell, in m/s. Gentle waves stay below the first value.
const TURBULENCE = vec2f(0.35, 1.3);
// m/s
const SPEED = vec2f(0.4, 1.6);
// Unrest between which water starts to foam, see calm.wgsl.
const AWAKE = vec2f(0.2, 0.5);
// Seconds. Most bubbles pop early and a few last, which leaves thin trails.
const LIFETIME = vec2f(0.6, 6.0);

// PCG hash (Jarzynski and Olano, 2020).
fn hash(input: vec3u) -> vec3u {
  var v = input * 1664525u + 1013904223u;
  v.x += v.y * v.z;
  v.y += v.z * v.x;
  v.z += v.x * v.y;
  v ^= v >> vec3u(16u);
  v.x += v.y * v.z;
  v.y += v.z * v.x;
  v.z += v.x * v.y;
  return v;
}

fn random(seed: vec3u) -> vec3f {
  return vec3f(hash(seed)) / 4294967296.0;
}

fn airTaken(particle: Particle) -> f32 {
  let gradient = particle.affine;
  let toMetres = params.cellSize / params.timeStep;
  let shear = toMetres * sqrt(
    dot(gradient[0], gradient[0]) + dot(gradient[1], gradient[1]) + dot(gradient[2], gradient[2]),
  );
  let calm = max(params.foamSpeed, 0.01);
  let speed = toMetres * length(particle.velocity);
  let nearSurface = 1.0 - smoothstep(SURFACE_DENSITY.x, SURFACE_DENSITY.y, particle.density / params.restDensity);
  return nearSurface *
    smoothstep(TURBULENCE.x, TURBULENCE.y, shear / calm) *
    smoothstep(SPEED.x, SPEED.y, speed / calm);
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= params.particleCount || isParked(id.x)) {
    return;
  }
  // Most particles are deep in the water. Do not even load those.
  if (particleDensity(id.x) >= SURFACE_DENSITY.y * params.restDensity) {
    return;
  }
  let particle = loadParticle(id.x);
  let seconds = params.timeStep * f32(params.substeps);
  let awake = smoothstep(AWAKE.x, AWAKE.y, unrestAt(vec2i(floor(particle.position.xz))));
  let expected = SPAWN_RATE * airTaken(particle) * awake * seconds;
  if (expected <= 0.0) {
    return;
  }
  // The position changes all the time, so it doubles as a random seed.
  let seed = bitcast<vec3u>(particle.position) + vec3u(id.x, 0u, 0u);
  let count = min(min(u32(expected + random(seed).x), MAX_PER_FRAME), CAPACITY);
  if (count == 0u) {
    return;
  }

  let first = atomicAdd(&cursor, count);
  for (var i = 0u; i < count; i++) {
    let offset = random(seed + vec3u(0u, i + 1u, 0u)) - 0.5;
    let luck = random(seed + vec3u(0u, i + 1u, 7u)).x;
    let place = (first + i) % CAPACITY;
    // What still lives there is in the list already.
    if (foam[place].life <= 0.0) {
      list.places[list.start + atomicAdd(&list.count, 1u)] = place;
    }
    storeFoamParticle(place, FoamParticle(
      clamp(particle.position + offset, vec3f(0.0), params.worldSize),
      mix(LIFETIME.x, LIFETIME.y, luck * luck * luck),
      particle.velocity + particle.affine * offset,
      particle.density / params.restDensity,
    ));
  }
}
`,ca=`// Turns the list of foam that the last frame made into the one that this frame goes through, and
// starts an empty one.

@group(0) @binding(0) var<storage, read_write> list: FoamList;
@group(0) @binding(1) var<storage, read_write> moveArguments: array<u32, 3>;

@compute @workgroup_size(1)
fn main() {
  let count = atomicLoad(&list.count);
  list.previousCount = count;
  list.previousStart = list.start;
  list.start = CAPACITY - list.start;
  atomicStore(&list.count, 0u);
  moveArguments[0] = (count + 63u) / 64u;
  moveArguments[1] = 1u;
  moveArguments[2] = 1u;
}
`,la=new Uint32Array([4,0,0,0,0,0,0]),ua=e=>`
struct FoamList {
  vertexCount: u32,
  count: ${e},
  firstVertex: u32,
  firstInstance: u32,
  start: u32,
  previousStart: u32,
  previousCount: u32,
  places: array<u32>,
}
`,da=ua(`u32`),fa=class{buffer;capacity;liveOnly;list;spawns=!0;#e=!0;#t;#n;#r;#i;#a;#o;#s;constructor(e,t){this.#t=e,this.capacity=t.capacity,this.liveOnly=t.liveOnly;let{STORAGE:n,INDIRECT:r,COPY_DST:i,COPY_SRC:a}=GPUBufferUsage,o=(t,r,o)=>e.createBuffer({label:t,size:r,usage:o|n|i|a});this.buffer=o(`foam`,this.capacity*F.size,0),this.list=o(`foam list`,la.byteLength+2*this.capacity*4,r),this.#n=o(`foam cursor`,4,0),this.#r=o(`foam move arguments`,12,r),this.#i=o(`no sea flows`,8,0),this.#c();let s=`const CAPACITY = ${this.capacity}u;
const LIVE_ONLY = ${this.liveOnly};
`+ua(`atomic<u32>`);this.#a=V(e,`start foam list`,[s,ca],[this.list,this.#r]);let c=t.sea?.columns;this.#o=V(e,`spawn foam`,[s,t.format.wgsl,...c?[B,G,ra]:[oa],sn,cn,sa],[t.params,t.particles,this.buffer,this.#n,this.list,...c?[c]:[]]),this.#s=V(e,`move foam`,[s,L,R,sn,cn,B,G,ia,aa],[t.params,this.buffer,t.grid,t.colliders,this.list,t.sea?.flows??this.#i])}get enabled(){return this.#e}set enabled(e){this.#e&&!e&&this.clear(),this.#e=e}step(e,t){this.#e&&(H(e,this.#a),this.liveOnly?function(e,t,n){e.setPipeline(t.pipeline.handle),e.setBindGroup(0,t.bindings.handle),e.dispatchWorkgroupsIndirect(n,0)}(e,this.#s,this.#r):H(e,this.#s,this.capacity),this.spawns&&H(e,this.#o,t))}clear(){this.#c();let e=this.#t.createCommandEncoder({label:`clear foam`});e.clearBuffer(this.buffer),this.#t.queue.submit([e.finish()])}destroy(){this.buffer.destroy(),this.list.destroy(),this.#n.destroy(),this.#r.destroy(),this.#i.destroy()}#c(){this.#t.queue.writeBuffer(this.list,0,la)}},K=128,q=9;function pa(e,t,n){let r=e=>(e+q)%q,i=1/0,a=1/0;for(let o=-1;o<=1;o++)for(let s=-1;s<=1;s++){let c=Math.floor(t)+s,l=Math.floor(n)+o,[u,d]=e[r(l)*q+r(c)],f=Math.hypot(c+u-t,l+d-n);f<i?[i,a]=[f,i]:f<a&&(a=f)}return[i,a]}function ma(e,t){let n=t/2,r=new Float32Array(Math.floor(n)**2);for(let i=0;i<Math.floor(n);i++)for(let a=0;a<n;a++){let o=2*(i*t+a);r[i*n+a]=(e[o]+e[o+1]+e[o+t]+e[o+t+1])/4}return r}var ha=`// Unnormalised ray whose length along the camera axis is 1, so \`depth * ray\` is a position.
fn cameraRay(pixel: vec2f) -> vec3f {
  let screen = pixel / frame.resolution * vec2f(2.0, -2.0) + vec2f(-1.0, 1.0);
  return frame.cameraForward + frame.cameraRight * screen.x + frame.cameraUp * screen.y;
}
`,ga=`// Where things are drawn, which is not exactly where the solver has them.

// Moves a point of the water ahead to the time of the frame, and up with the waves of the sea. In
// cells, with the depth of the water that the solver knows about in \`seaMap\`.
fn drawnPosition(position: vec3f, velocity: vec3f) -> vec3f {
  var world = (position + velocity * frame.ahead) * frame.cellSize + frame.tankMin;
  world = vec3f(
    clamp(world.x, frame.tankMin.x, frame.tankMax.x),
    max(world.y, frame.tankMin.y),
    clamp(world.z, frame.tankMin.z, frame.tankMax.z),
  );
  if (frame.seaDepth > 0.0) {
    let uv = (world.xz - frame.tankMin.xz) / (frame.tankMax.xz - frame.tankMin.xz);
    let sea = textureSampleLevel(seaMap, seaSampler, uv, 0.0);
    // The floor stays where it is.
    let share = clamp((world.y - frame.tankMin.y) / frame.seaDepth, 0.0, 1.0);
    world.y += share * (sea.r + sea.b * frame.ahead) * frame.cellSize;
  }
  return world;
}

// Whether a particle is in water that is drawn as sea, below its surface. Nobody would see it.
fn isUnderSea(position: vec3f) -> bool {
  let depth = frame.seaDepth / frame.cellSize;
  if (depth == 0.0 || position.y > depth + 1.0) {
    return false;
  }
  let uv = position.xz * frame.cellSize / (frame.tankMax.xz - frame.tankMin.xz);
  return textureSampleLevel(seaMap, seaSampler, uv, 0.0).a == 0.0;
}

// Cells by which particles sink at the very edge of the window.
const SINK = 1.5;

// The same for particles. Towards the sea they dive under its surface, see sea-surface.wgsl.
fn drawnWaterPosition(position: vec3f, velocity: vec3f) -> vec3f {
  var world = drawnPosition(position, velocity);
  if (frame.seaDepth > 0.0) {
    let uv = (world.xz - frame.tankMin.xz) / (frame.tankMax.xz - frame.tankMin.xz);
    let share = textureSampleLevel(seaMap, seaSampler, uv, 0.0).a;
    world.y -= SINK * (1.0 - smoothstep(0.0, 0.5, share)) * frame.cellSize;
  }
  return world;
}
`,_a=`// Adds up the foam in each pixel, at a lower resolution than the canvas. Every channel is a sum:
//   red    density of foam on the water
//   green  density times lace, so green / red is the lace where patches overlap
//   blue   spray
//   alpha  distance times red + blue
//
// Foam on the water is painted onto the surface as soft patches. Spray is drawn as tiny dots.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<storage, read> foam: array<FoamParticle>;
@group(0) @binding(2) var surface: texture_2d<f32>;
@group(0) @binding(3) var lace: texture_2d<f32>;
@group(0) @binding(4) var laceSampler: sampler;
@group(0) @binding(5) var<storage, read> list: FoamList;
@group(0) @binding(6) var seaMap: texture_2d<f32>;
@group(0) @binding(7) var seaSampler: sampler;

struct FoamVertex {
  @builtin(position) clip: vec4f,
  @location(0) corner: vec2f,
  @location(1) @interpolate(flat) center: vec3f,
  @location(2) @interpolate(flat) distance: f32,
  @location(3) @interpolate(flat) radius: f32,
  @location(4) @interpolate(flat) strength: f32,
  // 1 when new, 0 when gone.
  @location(5) @interpolate(flat) freshness: f32,
  // Random per patch.
  @location(6) @interpolate(flat) turn: vec2f,
  @location(7) @interpolate(flat) isSpray: u32,
}

// In cells.
const SPRAY_RADIUS = 0.05;
const PATCH_RADIUS = 1.2;
// Width of the lace texture.
const LACE_WIDTH = 7.0;
// Smaller dots than this would flicker, so they are drawn at this size but fainter.
const MIN_RADIUS_PIXELS = 0.8;
// Below this much water around it, foam counts as spray.
const SPRAY_WETNESS = 0.25;
// Seconds over which old foam opens up and disappears.
const FADE_TIME = 1.8;

override downscale: f32;

fn pixelsPerMetre(distance: f32) -> f32 {
  return 0.5 * frame.resolution.y / downscale * frame.projection[1].y / max(distance, 1e-3);
}

@vertex
fn vertexMain(
  @builtin(vertex_index) vertex: u32,
  @builtin(instance_index) instance: u32,
) -> FoamVertex {
  var out: FoamVertex;
  let place = select(instance, list.places[list.start + instance], LIVE_ONLY);
  let bubble = loadFoamParticle(place);
  if (bubble.life <= 0.0) {
    // Outside the view, so nothing is drawn.
    out.clip = vec4f(2.0, 2.0, 2.0, 1.0);
    return out;
  }
  let random = fract(vec2f(f32(place)) * vec2f(0.7548777, 0.5698403));
  let isSpray = bubble.wetness < SPRAY_WETNESS;
  out.corner = vec2f(f32(vertex & 1u), f32(vertex >> 1u)) * 2.0 - 1.0;
  out.center = drawnPosition(bubble.position, bubble.velocity);
  let viewCenter = (frame.view * vec4f(out.center, 1.0)).xyz;
  out.distance = -viewCenter.z;
  out.freshness = min(1.0, bubble.life / FADE_TIME);

  let size = select(PATCH_RADIUS, SPRAY_RADIUS, isSpray) * mix(0.6, 1.3, random.x);
  let radius = size * frame.cellSize;
  out.radius = max(radius, MIN_RADIUS_PIXELS / pixelsPerMetre(out.distance));
  out.strength = (radius / out.radius) * (radius / out.radius);
  out.turn = vec2f(cos(random.y * 6.283), sin(random.y * 6.283));
  out.isSpray = u32(isSpray);
  out.clip = frame.projection * vec4f(viewCenter + vec3f(out.corner * out.radius, 0.0), 1.0);
  return out;
}

fn sprayDensity(in: FoamVertex, front: f32) -> f32 {
  let isHidden = front > 0.0 && in.distance > front + 0.5 * frame.cellSize;
  return select(1.4 * max(1.0 - dot(in.corner, in.corner), 0.0), 0.0, isHidden);
}

fn laceAt(in: FoamVertex, offset: vec3f, front: f32) -> f32 {
  // Mostly seen from above. The bit of height keeps it from smearing on steep water.
  let flat = offset.xz + offset.y * vec2f(0.5, 0.7);
  let turned = vec2f(dot(flat, in.turn), dot(flat, vec2f(-in.turn.y, in.turn.x)));
  let width = LACE_WIDTH * frame.cellSize;
  let texelsPerPixel = f32(textureDimensions(lace).x) / (width * pixelsPerMetre(front));
  let uv = turned * in.radius / width + in.turn * 7.3;
  return textureSampleLevel(lace, laceSampler, uv, log2(max(texelsPerPixel, 1.0))).x;
}

@fragment
fn fragmentMain(in: FoamVertex) -> @location(0) vec4f {
  let pixel = in.clip.xy * downscale;
  let front = surfaceDepth(pixel);
  if (in.isSpray == 1u) {
    let spray = sprayDensity(in, front) * in.strength;
    return vec4f(0.0, 0.0, spray, spray * in.distance);
  }

  let point = frame.cameraPosition + cameraRay(pixel) * front;
  let offset = (point - in.center) / in.radius;
  // Distance in space, not on screen, so patches fade when they sink and never stick to something
  // in front of them.
  let falloff = 1.0 - dot(offset, offset);
  if (front == 0.0 || falloff <= 0.0) {
    discard;
  }
  let density = in.strength * in.freshness * falloff * falloff;
  return vec4f(density, density * laceAt(in, offset, front), 0.0, density * front);
}
`,eo=`// Reads the water surface, which may have a lower resolution than the canvas.

// Distance to the water at a point of the canvas, or 0 without any. Mixes the nearest four pixels, but
// only those of the same piece of water, so that outlines stay sharp.
fn surfaceDepth(position: vec2f) -> f32 {
  let size = vec2f(textureDimensions(surface));
  if (all(size == frame.resolution)) {
    return textureLoad(surface, vec2i(position), 0).x;
  }
  let place = position / frame.resolution * size - 0.5;
  let corner = floor(place);
  let f = place - corner;
  let last = vec2i(size) - 1;
  let depths = vec4f(
    textureLoad(surface, clamp(vec2i(corner), vec2i(0), last), 0).x,
    textureLoad(surface, clamp(vec2i(corner) + vec2i(1, 0), vec2i(0), last), 0).x,
    textureLoad(surface, clamp(vec2i(corner) + vec2i(0, 1), vec2i(0), last), 0).x,
    textureLoad(surface, clamp(vec2i(corner) + vec2i(1, 1), vec2i(0), last), 0).x,
  );
  let isWater = vec4f(depths > vec4f(0.0));
  let weights = isWater *
    vec4f((1.0 - f.x) * (1.0 - f.y), f.x * (1.0 - f.y), (1.0 - f.x) * f.y, f.x * f.y);
  if (dot(weights, vec4f(1.0)) < 0.5) {
    return 0.0;
  }
  let largest = max(max(weights.x, weights.y), max(weights.z, weights.w));
  let main = max(
    max(select(0.0, depths.x, weights.x == largest), select(0.0, depths.y, weights.y == largest)),
    max(select(0.0, depths.z, weights.z == largest), select(0.0, depths.w, weights.w == largest)),
  );
  // Seen at a low angle, far water differs a lot from one pixel to the next.
  let reach = 2.0 * frame.cellSize + 0.015 * main;
  let same = weights * vec4f(abs(depths - main) < vec4f(reach));
  return dot(same, depths) / dot(same, vec4f(1.0));
}
`,to=`rgba16float`,no=class{#e;#t;#n;#r;#i;#a;#o;constructor(e,t,n){let{device:r}=e;this.#e=r,this.#t=e,this.#n=t,this.#o=n,this.#i=function(e){let t=Math.log2(K)+1,n=e.createTexture({label:`foam lace`,size:[K,K],format:`r8unorm`,mipLevelCount:t,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),r=function(){let e=b(7),t=Array.from({length:81},()=>[e(),e()]),n=new Float32Array(16384);for(let e=0;e<K;e++)for(let r=0;r<K;r++){let[i,a]=pa(t,r/K*q,e/K*q);n[e*K+r]=Math.min(1,Math.max(0,1-1.4*(a-i)))}return n}();for(let i=0,a=K;i<t;i++,a/=2){let t=Uint8Array.from(r,e=>Math.round(e*255));e.queue.writeTexture({texture:n,mipLevel:i},t,{bytesPerRow:a},[a,a]),r=ma(r,a)}return n}(r),this.#a=r.createSampler({addressModeU:`repeat`,addressModeV:`repeat`,magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`});let i={srcFactor:`one`,dstFactor:`one`};this.#r=M(r,{label:`foam`,code:[j.wgsl,`const LIVE_ONLY = ${e.foam.liveOnly};
`,sn,da,ga,ha,eo,_a],geometry:`quads`,target:{format:to,blend:{color:i,alpha:i}},constants:{downscale:2}})}bind(e){return N(this.#e,this.#r,[{buffer:this.#n},{buffer:this.#t.foam.buffer},e,this.#i.createView(),this.#a,{buffer:this.#t.foam.list},this.#o.map,this.#o.sampler])}render(e,t,n){let{liveOnly:r,list:i,capacity:a}=this.#t.foam,o=r?i:a;P(e,{target:n},{pipeline:this.#r,bindings:t,quads:o})}destroy(){this.#i.destroy()}},ro=`// The list of particles to draw. Close to the camera, a loose one is in it several times: once for each of
// the pieces that it is drawn as.
//
// The solver only knows particles of one size, and up close a splash of them would be made of balls. The
// pieces start out in the place of their particle and spread as the camera comes closer, so none of them pop
// up. They only exist in the picture.

const PIECES = 8u;
// An entry is the index of a particle, above that how loose it is, and above that the number of the piece
// plus 1, or 0 for all of it.
const LOOSENESS_SHIFT = 24u;
const PIECE_SHIFT = 28u;
const INDEX_MASK = (1u << LOOSENESS_SHIFT) - 1u;
const MOST_LOOSE = 15u;

fn pieceEntry(index: u32, piece: u32, looseness: f32) -> u32 {
  let level = u32(round(looseness * f32(MOST_LOOSE)));
  return index | (level << LOOSENESS_SHIFT) | ((piece + 1u) << PIECE_SHIFT);
}

fn loosenessOf(entry: u32) -> f32 {
  return f32((entry >> LOOSENESS_SHIFT) & MOST_LOOSE) / f32(MOST_LOOSE);
}

// How far a particle is on its way from one drop to pieces, 0 to 1. \`reach\` is the distance from the
// camera at which that starts.
fn splitShare(looseness: f32, distance: f32, reach: f32) -> f32 {
  if (distance >= reach) {
    return 0.0;
  }
  return looseness * (1.0 - smoothstep(0.7, 1.0, distance / reach));
}
`,io=`struct SurfaceList {
  header: array<vec4u, 2>,
  particles: array<u32>,
}

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<storage, read> particles: array<ParticleRow>;
@group(0) @binding(2) var<storage, read> surfaceList: SurfaceList;
@group(0) @binding(3) var seaMap: texture_2d<f32>;
@group(0) @binding(4) var seaSampler: sampler;

// The thickness of the water is the sum of all particles, also the hidden ones.
override drawsHidden = false;

// An entry of the list, see surface-list.wgsl.
fn drawnEntry(instance: u32) -> u32 {
  if (drawsHidden || frame.usesSurfaceList == 0) {
    return instance;
  }
  return surfaceList.particles[instance];
}
`,ao=`// The boats as they are drawn. They share their hull outline with the solver's solids in
// collider.wgsl. Details here are too fine for the water to feel.
//
// Points are relative to the boat's centre. Sizes are shares of \`extent\`, half the boat's size.

// The workboat's mast is the highest part, in half heights above the centre.
const BOAT_TOP = 1.9;

const PART_HULL = 0u;
const PART_DECK = 1u;
const PART_CABIN = 2u;
const PART_ROOF = 3u;
const PART_FUNNEL = 4u;
const PART_METAL = 5u;
const PART_LIFEBUOY = 6u;
const PART_BRIDGE = 7u;
const PART_CARGO = 8u;

struct BoatPart {
  distance: f32,
  part: u32,
}

struct Material {
  albedo: vec3f,
  // Share of light reflected like a mirror when looking straight at it.
  gloss: f32,
}

fn nearer(a: BoatPart, b: BoatPart) -> BoatPart {
  if (b.distance < a.distance) {
    return b;
  }
  return a;
}

fn uprightCylinder(point: vec3f, radius: f32, halfHeight: f32) -> f32 {
  return max(length(point.xz) - radius, abs(point.y) - halfHeight);
}

// The hull, open at the top down to the height \`floor\`.
fn hullParts(point: vec3f, extent: vec3f, section: HullSection, floor: f32) -> BoatPart {

  // The sides continue above the deck as a low wall.
  let railHeight = 0.2 * extent.y;
  let wall = 0.07 * extent.z * select(1.0, TWIN_WIDTH, section.offset > 0.0);
  let hull = hullDistance(point, extent, section, section.deck + railHeight);
  let inside = max(
    max(besideHull(point, section) + wall, abs(point.x) - extent.x + 1.5 * wall),
    floor - point.y,
  );
  var nearest = BoatPart(max(hull, -inside), PART_HULL);
  if (inside < wall * 0.5 && point.y < floor + 0.02 * extent.y) {
    nearest.part = PART_DECK;
  }
  return nearest;
}

fn boatParts(shape: u32, point: vec3f, extent: vec3f) -> BoatPart {
  let section = hullSection(shape, point, extent);
  switch shape {
    case SHAPE_DINGHY: {
      return dinghyParts(point, extent, section);
    }
    case SHAPE_FREIGHTER: {
      return freighterParts(point, extent, section);
    }
    case SHAPE_CATAMARAN: {
      return catamaranParts(point, extent, section);
    }
    default: {
      return workboatParts(point, extent, section);
    }
  }
}

// An open boat with benches and an outboard motor.
fn dinghyParts(point: vec3f, extent: vec3f, section: HullSection) -> BoatPart {
  var nearest = hullParts(point, extent, section, section.deck - 0.35 * extent.y);

  let front = boxDistance(point - extent * vec3f(0.3, 0.06, 0.0), extent * vec3f(0.07, 0.035, 1.0));
  let back = boxDistance(point - extent * vec3f(-0.3, 0.06, 0.0), extent * vec3f(0.07, 0.035, 1.0));
  let benches = max(min(front, back), abs(point.z) - section.halfWidth + 0.03 * extent.z);
  nearest = nearer(nearest, BoatPart(benches, PART_DECK));

  let motor = boxDistance(
    point - extent * vec3f(-0.89, 0.42, 0.0),
    extent * vec3f(0.07, 0.2, 0.13),
  ) - 0.03 * extent.y;
  let tiller = boxDistance(
    point - extent * vec3f(-0.7, 0.42, 0.0),
    extent * vec3f(0.14, 0.025, 0.02),
  );
  return nearer(nearest, BoatPart(min(motor, tiller), PART_METAL));
}

// Two slim hulls with a wing between them, a low cockpit and an engine on each stern.
fn catamaranParts(point: vec3f, extent: vec3f, section: HullSection) -> BoatPart {
  var nearest = hullParts(point, extent, section, section.deck);
  let wing = boxDistance(
    point - extent * vec3f(-0.3, 0.1, 0.0),
    extent * vec3f(0.55, 0.1, TWIN_OFFSET),
  );
  nearest = nearer(nearest, BoatPart(wing, PART_ROOF));
  let cockpit = boxDistance(
    point - extent * vec3f(-0.3, 0.4, 0.0),
    extent * vec3f(0.34, 0.24, 0.24),
  ) - 0.06 * extent.y;
  nearest = nearer(nearest, BoatPart(cockpit, PART_METAL));
  let motor = boxDistance(
    vec3f(point.xy, abs(point.z)) - extent * vec3f(-0.93, 0.5, TWIN_OFFSET),
    extent * vec3f(0.05, 0.28, 0.09),
  ) - 0.03 * extent.y;
  return nearer(nearest, BoatPart(motor, PART_FUNNEL));
}

const BAYS = 4;
const FIRST_BAY = -0.32;
const BAY_LENGTH = 0.24;
// Containers stacked in each bay, from stern to bow.
const BAY_TIERS = vec4f(2.0, 2.0, 1.0, 2.0);
const TIER_HEIGHT = 0.24;

// A cargo ship with its bridge at the stern and containers in front of it.
fn freighterParts(point: vec3f, extent: vec3f, section: HullSection) -> BoatPart {
  var nearest = hullParts(point, extent, section, section.deck);

  for (var bay = 0; bay < BAYS; bay++) {
    let halfHeight = 0.5 * TIER_HEIGHT * BAY_TIERS[bay];
    let center = vec3f(FIRST_BAY + BAY_LENGTH * f32(bay), halfHeight, 0.0);
    let stack = boxDistance(
      point - extent * center,
      extent * vec3f(0.47 * BAY_LENGTH, halfHeight, 0.6),
    );
    nearest = nearer(nearest, BoatPart(stack, PART_CARGO));
  }

  let bridge = boxDistance(
    point - extent * vec3f(-0.7, 0.42, 0.0),
    extent * vec3f(0.15, 0.46, 0.56),
  );
  nearest = nearer(nearest, BoatPart(bridge, PART_BRIDGE));
  // The roof reaches out to both sides, to see past the cargo.
  let roof = boxDistance(
    point - extent * vec3f(-0.69, 0.91, 0.0),
    extent * vec3f(0.17, 0.04, 0.78),
  );
  nearest = nearer(nearest, BoatPart(roof, PART_ROOF));

  let funnel = uprightCylinder(
    point - extent * vec3f(-0.76, 1.08, 0.0),
    0.15 * extent.z,
    0.2 * extent.y,
  );
  nearest = nearer(nearest, BoatPart(funnel, PART_FUNNEL));

  let mast = uprightCylinder(
    point - extent * vec3f(-0.6, 1.2, 0.0),
    0.03 * extent.y,
    0.3 * extent.y,
  );
  let radar = boxDistance(
    point - extent * vec3f(-0.6, 1.4, 0.0),
    extent * vec3f(0.01, 0.03, 0.28),
  );
  let bowMast = uprightCylinder(
    point - extent * vec3f(0.78, 0.5, 0.0),
    0.03 * extent.y,
    0.4 * extent.y,
  );
  return nearer(nearest, BoatPart(min(min(mast, radar), bowMast), PART_METAL));
}

fn workboatParts(point: vec3f, extent: vec3f, section: HullSection) -> BoatPart {
  var nearest = hullParts(point, extent, section, section.deck);

  let cabinCenter = extent * vec3f(-0.3, 0.42, 0.0);
  let cabinExtent = extent * vec3f(0.25, 0.46, 0.48);
  let cabin = boxDistance(point - cabinCenter, cabinExtent);
  nearest = nearer(nearest, BoatPart(cabin, PART_CABIN));
  let roof = boxDistance(
    point - extent * vec3f(-0.28, 0.92, 0.0),
    extent * vec3f(0.32, 0.045, 0.58),
  );
  nearest = nearer(nearest, BoatPart(roof, PART_ROOF));

  let hatch = boxDistance(point - extent * vec3f(0.32, 0.12, 0.0), extent * vec3f(0.11, 0.12, 0.26));
  nearest = nearer(nearest, BoatPart(hatch, PART_ROOF));

  let funnel = uprightCylinder(
    point - extent * vec3f(-0.68, 0.45, 0.0),
    0.2 * extent.z,
    0.42 * extent.y,
  );
  nearest = nearer(nearest, BoatPart(funnel, PART_FUNNEL));

  let mast = uprightCylinder(
    point - extent * vec3f(-0.34, 1.4, 0.0),
    0.045 * extent.y,
    0.48 * extent.y,
  );
  let yard = boxDistance(
    point - extent * vec3f(-0.34, 1.55, 0.0),
    extent * vec3f(0.012, 0.03, 0.36),
  );
  nearest = nearer(nearest, BoatPart(min(mast, yard), PART_METAL));

  // One lifebuoy on each side of the cabin.
  let ring = vec3f(point.x, point.y, abs(point.z)) - extent * vec3f(-0.44, 0.34, 0.5);
  let lifebuoy = length(vec2f(length(ring.xy) - 0.15 * extent.y, ring.z)) - 0.045 * extent.y;
  return nearer(nearest, BoatPart(lifebuoy, PART_LIFEBUOY));
}

fn boatNormal(shape: u32, point: vec3f, extent: vec3f) -> vec3f {
  let step = vec2f(1.0, -1.0) * 0.004 * extent.y;
  return normalize(
    step.xyy * boatParts(shape, point + step.xyy, extent).distance +
      step.yyx * boatParts(shape, point + step.yyx, extent).distance +
      step.yxy * boatParts(shape, point + step.yxy, extent).distance +
      step.xxx * boatParts(shape, point + step.xxx, extent).distance,
  );
}

// Walks along the ray by the distance to the surface until it gets there.
fn marchBoat(
  shape: u32,
  origin: vec3f,
  direction: vec3f,
  extent: vec3f,
  start: f32,
  end: f32,
) -> f32 {
  var distance = start;
  for (var i = 0; i < 90 && distance < end; i++) {
    let gap = boatParts(shape, origin + direction * distance, extent).distance;
    if (gap < 0.003 * extent.y) {
      return distance;
    }
    // Shorter steps, because the hull distance is too large where the sides slope.
    distance += 0.6 * gap;
  }
  return NO_HIT;
}

fn isWindow(point: vec3f, extent: vec3f) -> bool {
  let local = (point - extent * vec3f(-0.3, 0.42, 0.0)) / (extent * vec3f(0.25, 0.46, 0.48));
  if (local.y < 0.12 || local.y > 0.72) {
    return false;
  }
  let onSide = abs(local.z) > 0.97;
  let across = select(local.z * 1.5, local.x, onSide);
  let pane = abs(fract(across + 0.5) - 0.5);
  return pane < 0.4 && abs(select(local.z, local.x, onSide)) < 0.9;
}

// A band of windows right below the roof.
fn isBridgeWindow(point: vec3f, extent: vec3f) -> bool {
  let local = (point - extent * vec3f(-0.7, 0.42, 0.0)) / (extent * vec3f(0.15, 0.46, 0.56));
  if (local.y < 0.5 || local.y > 0.85) {
    return false;
  }
  let onSide = abs(local.z) > 0.97;
  let across = select(local.z * 3.0, local.x * 1.5, onSide);
  return abs(fract(across + 0.5) - 0.5) < 0.42;
}

fn containerColor(point: vec3f, extent: vec3f) -> vec3f {
  let local = point / extent;
  let along = (local.x - FIRST_BAY) / BAY_LENGTH + 0.5;
  let across = local.z / 0.4 + 1.5;
  // Just inside the faces, so a top or a side never counts as the next container.
  let up = clamp(local.y / TIER_HEIGHT, 0.0, 1.98);
  let bay = clamp(i32(floor(along)), 0, BAYS - 1);
  let tier = i32(min(up, BAY_TIERS[bay] - 0.02));
  let row = clamp(i32(floor(across)), 0, 2);

  var colors = array(
    vec3f(0.42, 0.08, 0.04),
    vec3f(0.05, 0.17, 0.30),
    vec3f(0.55, 0.30, 0.05),
    vec3f(0.09, 0.24, 0.15),
    vec3f(0.50, 0.49, 0.45),
  );
  let color = colors[(bay * 3 + row * 2 + tier * 4) % 5];
  let toSeam = min(
    abs(fract(across + 0.5) - 0.5) * 0.4 * extent.z,
    abs(fract(up + 0.5) - 0.5) * TIER_HEIGHT * extent.y,
  );
  let isSeam = toSeam < 0.012 * extent.y && up < BAY_TIERS[bay] - 0.1 && up > 0.1;
  return color * select(1.0, 0.35, isSeam);
}

fn boatMaterial(shape: u32, point: vec3f, extent: vec3f, paint: vec3f) -> Material {
  let white = vec3f(0.80, 0.79, 0.74);
  let height = point.y / extent.y;
  switch boatParts(shape, point, extent).part {
    case PART_HULL: {
      let rail = hullSection(shape, point, extent).deck / extent.y + 0.2;
      if (height > rail - 0.07) {
        return Material(vec3f(0.20, 0.11, 0.06), 0.03);
      }
      // Dark red below the waterline, then a white line, then the paint.
      if (height < -0.42) {
        return Material(vec3f(0.23, 0.035, 0.025), 0.03);
      }
      return Material(select(paint, white, height < -0.35), 0.05);
    }
    case PART_DECK: {
      let plank = abs(fract(point.z / extent.z * 7.0) - 0.5);
      return Material(vec3f(0.46, 0.29, 0.15) * select(1.0, 0.6, plank > 0.44), 0.02);
    }
    case PART_CABIN: {
      if (isWindow(point, extent)) {
        return Material(vec3f(0.02, 0.035, 0.045), 0.25);
      }
      return Material(white, 0.04);
    }
    case PART_BRIDGE: {
      if (isBridgeWindow(point, extent)) {
        return Material(vec3f(0.02, 0.035, 0.045), 0.25);
      }
      return Material(white, 0.04);
    }
    case PART_CARGO: {
      return Material(containerColor(point, extent), 0.03);
    }
    case PART_ROOF: {
      return Material(vec3f(0.42, 0.44, 0.43), 0.03);
    }
    case PART_FUNNEL: {
      let blackFrom = select(0.68, 1.16, shape == SHAPE_FREIGHTER);
      return Material(select(vec3f(0.62, 0.30, 0.03), vec3f(0.03), height > blackFrom), 0.04);
    }
    case PART_LIFEBUOY: {
      return Material(vec3f(0.80, 0.13, 0.02), 0.04);
    }
    default: {
      return Material(vec3f(0.12, 0.12, 0.12), 0.1);
    }
  }
}
`,oo=`// Draws the propellers and fins of floating solids, from the same list that the solver works with. What
// you see is where the water is pushed.

@group(0) @binding(11) var<uniform> machines: array<Machine, MAX_MACHINES>;

struct MachineHit {
  // Or NO_HIT.
  distance: f32,
  normal: vec3f,
  material: Material,
}

const BLADES = 3.0;
const TURN = 6.2832;
// Metres that a blade would screw itself forward in one turn, relative to its radius.
const BLADE_PITCH = 3.2;

// The nearest machine of a solid along a ray, up to \`limit\`.
fn intersectMachines(
  owner: u32,
  collider: Collider,
  origin: vec3f,
  direction: vec3f,
  limit: f32,
) -> MachineHit {
  var result = MachineHit(NO_HIT, vec3f(0.0), Material(vec3f(0.0), 0.0));
  // From here on, everything is relative to the solid and along its axes.
  let eye = unrotate(collider.rotation, origin - collider.center);
  let ray = unrotate(collider.rotation, direction);
  for (var i = 0u; i < frame.machineCount; i++) {
    if (machines[i].collider != owner) {
      continue;
    }
    let offset = eye - machines[i].position * frame.cellSize;
    var hit: MachineHit;
    if (machines[i].kind == PROPELLER) {
      hit = intersectPropeller(machines[i], offset, ray);
    } else {
      hit = intersectFin(machines[i], offset, ray);
    }
    if (hit.distance < min(result.distance, limit)) {
      result = hit;
    }
  }
  result.normal = rotate(collider.rotation, result.normal);
  return result;
}

fn intersectPlate(origin: vec3f, ray: vec3f, axes: mat3x3f, center: vec3f, size: vec3f) -> MachineHit {
  // Multiplying from the left goes to the plate's own axes.
  let hit = intersectBox((origin - center) * axes, ray * axes, -size, size);
  let isHit = hit.near < hit.far && hit.near > 0.0;
  let steel = Material(vec3f(0.23, 0.035, 0.025), 0.04);
  return MachineHit(select(NO_HIT, hit.near, isHit), axes * hit.normal, steel);
}

fn nearerMachine(a: MachineHit, b: MachineHit) -> MachineHit {
  if (b.distance < a.distance) {
    return b;
  }
  return a;
}

// Two directions at a right angle to \`axis\`: the first as far up as possible.
fn axesAround(axis: vec3f) -> mat3x3f {
  let guide = select(vec3f(0.0, 1.0, 0.0), vec3f(1.0, 0.0, 0.0), abs(axis.y) > 0.99);
  let up = normalize(guide - axis * dot(guide, axis));
  return mat3x3f(cross(up, axis), up, axis);
}

// A plate as large as the area that the solver uses, on a stock that goes up into the hull.
fn intersectFin(fin: Machine, origin: vec3f, ray: vec3f) -> MachineHit {
  let axes = axesAround(fin.direction);
  let side = sqrt(fin.area) * frame.cellSize;
  let size = side * vec3f(0.42, 0.6, 0.04);
  // The stock is towards the bow, so that the water helps to hold the rudder.
  let bow = select(-1.0, 1.0, axes[0].x > 0.0);
  let stock = axes * vec3f(bow * 0.5 * size.x, 1.3 * size.y, 0.0);
  return nearerMachine(
    intersectPlate(origin, ray, axes, vec3f(0.0), size),
    intersectPlate(origin, ray, axes, stock, vec3f(size.z, 0.4 * size.y, size.z)),
  );
}

// Distance to the blades and the hub. The axis is z, and everything is relative to the radius.
fn propellerDistance(point: vec3f) -> f32 {
  let radius = length(point.xy);
  let hub = max(radius - 0.17, abs(point.z) - 0.24);
  // All blades are the same, so look at the nearest one.
  let sector = TURN / BLADES;
  let angle = (fract(atan2(point.y, point.x) / sector + 0.5) - 0.5) * sector;
  // Blades are steeper near the hub, where they move slower.
  let twist = normalize(vec2f(TURN * max(radius, 0.15), BLADE_PITCH));
  let place = vec2f(angle * radius, point.z);
  let along = dot(place, twist);
  let across = dot(place, vec2f(-twist.y, twist.x));
  let fromMiddle = (radius - 0.58) / 0.42;
  let chord = 0.36 * sqrt(max(1.0 - fromMiddle * fromMiddle, 0.0));
  let blade = max(max(abs(along) - chord, abs(across) - 0.025), radius - 1.0);
  return min(hub, blade);
}

fn intersectPropeller(propeller: Machine, origin: vec3f, ray: vec3f) -> MachineHit {
  let radius = sqrt(propeller.area / 3.1416) * frame.cellSize;
  let axes = axesAround(propeller.direction);

  // What holds it: a shaft along its axis, or the leg of an outboard motor.
  let thin = 0.07 * radius;
  var mount: MachineHit;
  if (propeller.isOutboard == 1) {
    let leg = axes * vec3f(0.0, 1.5 * radius, 0.0);
    mount = intersectPlate(origin, ray, axes, leg, vec3f(thin, 1.5 * radius, 3.0 * thin));
  } else {
    let shaft = axes * vec3f(0.0, 0.0, 1.2 * radius);
    mount = intersectPlate(origin, ray, axes, shaft, vec3f(thin, thin, 1.2 * radius));
  }
  mount.material = Material(vec3f(0.12), 0.1);

  // Turned back to where the blades started, in radii.
  let c = cos(propeller.angle);
  let s = sin(propeller.angle);
  let turned = axes * mat3x3f(vec3f(c, s, 0.0), vec3f(-s, c, 0.0), vec3f(0.0, 0.0, 1.0));
  let eye = origin * turned / radius;
  let along = ray * turned;
  let b = dot(eye, along);
  let inside = b * b - dot(eye, eye) + 1.05;
  if (inside <= 0.0) {
    return mount;
  }
  let end = -b + sqrt(inside);
  var distance = max(-b - sqrt(inside), 0.0);
  for (var i = 0; i < 48 && distance < end; i++) {
    let gap = propellerDistance(eye + along * distance);
    if (gap < 0.004) {
      let bronze = Material(vec3f(0.62, 0.36, 0.10), 0.15);
      let normal = propellerNormal(eye + along * distance);
      return nearerMachine(mount, MachineHit(distance * radius, turned * normal, bronze));
    }
    // Shorter steps, because the blades are curved.
    distance += 0.6 * gap;
  }
  return mount;
}

fn propellerNormal(point: vec3f) -> vec3f {
  let step = vec2f(1.0, -1.0) * 0.006;
  return normalize(
    step.xyy * propellerDistance(point + step.xyy) +
      step.yyx * propellerDistance(point + step.yyx) +
      step.yxy * propellerDistance(point + step.yxy) +
      step.xxx * propellerDistance(point + step.xxx),
  );
}
`,so=`// What the water mirrors: solids, what an extension drew, and the sky behind them.
//
// Solids are traced like everything else in scene.wgsl. An extension only hands over a picture, so the
// ray is followed across that. What is not in the picture cannot be found there, and is sky.

// Pixels between two looks at the picture, at most \`frame.reflectionSteps\` of them.
const REFLECTION_STRIDE = 7.0;
const REFINEMENTS = 5;
// Cells above the water at which rays start, so that they do not hit what is right below it.
const REFLECTION_LIFT = 0.1;
// Metres that a ray is followed.
const REFLECTION_REACH = 80.0;
// Metres that things in the picture are thick at least, and how much more for every metre away.
const THICKNESS = 0.5;
const THICKNESS_GROWTH = 0.03;
// Share of the picture along its edges where reflections fade out.
const REFLECTION_EDGE = 0.08;

// Pixels in xy and 1 / depth in z. All three change evenly along a line on the screen.
fn screenPlace(point: vec3f) -> vec3f {
  let clip = frame.projection * frame.view * vec4f(point, 1.0);
  return vec3f((clip.xy / clip.w * vec2f(0.5, -0.5) + 0.5) * frame.resolution, 1.0 / clip.w);
}

// How far behind the picture a place is, in metres of depth. Negative in front of it.
fn depthBehind(place: vec3f) -> f32 {
  let pixel = vec2i(place.xy);
  let drawn = textureLoad(backdropDistance, pixel, 0).x;
  if (drawn <= 0.0) {
    return -NO_HIT;
  }
  return 1.0 / place.z - drawn / length(cameraRay(vec2f(pixel) + 0.5));
}

// The picture where a ray meets it, faded towards its edges. Transparent if it never does.
fn mirrorBackdrop(origin: vec3f, direction: vec3f) -> vec4f {
  // Stop short of the plane of the camera, where nothing has a place on the screen.
  let depth = dot(origin - frame.cameraPosition, frame.cameraForward);
  let approach = -dot(direction, frame.cameraForward);
  let reach = min(REFLECTION_REACH, select(NO_HIT, 0.9 * depth / approach, approach > 0.0));
  let start = screenPlace(origin);
  let way = screenPlace(origin + direction * reach) - start;
  // Up to the edge of the screen.
  let limits = select(-start.xy, frame.resolution - 1.0 - start.xy, way.xy > vec2f(0.0));
  let shares = select(vec2f(1.0), limits / way.xy, abs(way.xy) > vec2f(1e-3));
  let end = clamp(min(shares.x, shares.y), 0.0, 1.0);
  let pixels = end * length(way.xy);
  let count = min(ceil(pixels / REFLECTION_STRIDE), f32(frame.reflectionSteps));
  var before = 0.0;
  for (var i = 1.0; i <= count; i += 1.0) {
    // Closer together near the water, where reflections touch what they are of.
    let share = i / count;
    let here = end * mix(share, share * share, 0.6);
    let place = start + way * here;
    let behind = depthBehind(place);
    let step = abs(1.0 / place.z - 1.0 / (start.z + way.z * before));
    if (behind > 0.0 && behind < step + THICKNESS + THICKNESS_GROWTH / place.z) {
      var low = before;
      var high = here;
      for (var j = 0; j < REFINEMENTS; j++) {
        let middle = 0.5 * (low + high);
        if (depthBehind(start + way * middle) > 0.0) {
          high = middle;
        } else {
          low = middle;
        }
      }
      let found = (start + way * high).xy;
      let edges = min(found, frame.resolution - found) / (REFLECTION_EDGE * frame.resolution);
      let color = textureLoad(backdropColor, vec2i(found), 0);
      return color * clamp(min(edges.x, edges.y), 0.0, 1.0);
    }
    before = here;
  }
  return vec4f(0.0);
}

// A steep wave can send a ray down, but the water there would send it up again.
fn mirrorRay(direction: vec3f, normal: vec3f) -> vec3f {
  let mirrored = reflect(direction, normal);
  return normalize(vec3f(mirrored.x, max(abs(mirrored.y), 0.01), mirrored.z));
}

// \`solid\` is what the ray hits of the scene, if it was traced.
fn reflectionOf(point: vec3f, ray: vec3f, solid: vec4f, gloss: f32) -> vec3f {
  if (solid.a > 0.0) {
    return solid.rgb;
  }
  let sky = environment(ray, gloss);
  if (frame.reflectionSteps == 0u) {
    return sky;
  }
  let picture = mirrorBackdrop(point + vec3f(0.0, REFLECTION_LIFT * frame.cellSize, 0.0), ray);
  return picture.rgb + sky * (1.0 - picture.a);
}
`,co=`// Final image: shades the water surface and everything seen through it.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;
@group(0) @binding(2) var surface: texture_2d<f32>;
@group(0) @binding(3) var thickness: texture_2d<f32>;
@group(0) @binding(4) var linearSampler: sampler;
@group(0) @binding(5) var caustics: texture_2d<f32>;
@group(0) @binding(6) var<uniform> colliderColors: array<vec4f, MAX_COLLIDERS>;
@group(0) @binding(7) var foam: texture_2d<f32>;
@group(0) @binding(8) var seaMap: texture_2d<f32>;
// Solid things drawn by an extension, and how far away they are along the ray. 0 is nothing there.
@group(0) @binding(9) var backdropColor: texture_2d<f32>;
@group(0) @binding(10) var backdropDistance: texture_2d<f32>;
@group(0) @binding(12) var ripples: texture_2d<f32>;
@group(0) @binding(13) var wrapping: sampler;

const AIR_TO_WATER = 1.0 / 1.333;
const REFLECTANCE_AT_NORMAL = 0.02;
// Average brightness of the lace texture.
const LACE_MEAN = 0.62;
const FOAM_COLOR = vec3f(0.93, 0.96, 0.98);
// Droplets gather light from all around, so they look like mist and not like windows to the floor.
const SPRAY_COLOR = vec3f(0.72, 0.80, 0.85);

fn surfaceOffset(position: vec2f) -> vec4f {
  let depth = surfaceDepth(position);
  return vec4f(cameraRay(position) * depth, depth);
}

// Slope from the neighbour with the most similar depth, so normals do not bleed across edges.
fn surfaceSlope(center: vec4f, position: vec2f, step: vec2f) -> vec3f {
  let before = surfaceOffset(position - step);
  let after = surfaceOffset(position + step);
  let useAfter = after.w > 0.0 &&
    (before.w == 0.0 || abs(after.w - center.w) < abs(before.w - center.w));
  return select(center.xyz - before.xyz, after.xyz - center.xyz, useAfter);
}

fn surfaceNormal(position: vec2f, center: vec4f) -> vec3f {
  let step = frame.resolution / vec2f(textureDimensions(surface));
  let right = surfaceSlope(center, position, vec2f(step.x, 0.0));
  let down = surfaceSlope(center, position, vec2f(0.0, step.y));
  return normalize(cross(down, right));
}

// Metres from the particles at which the slope is that of what is drawn again.
const MERGED_REACH = 4.0;

struct Merged {
  normal: vec3f,
  // Share of the particles in how the surface looks. 1 without a sea.
  particles: f32,
}

// Takes the slope from the map of the sea where the particles end, see merging.wgsl.
fn mergeWithSea(normal: vec3f, point: vec3f) -> Merged {
  if (frame.seaDepth == 0.0) {
    return Merged(normal, 1.0);
  }
  let outside = distance(point.xz, clamp(point.xz, frame.windowMin, frame.windowMax));
  if (outside > MERGED_REACH) {
    return Merged(normal, 0.0);
  }
  let place = (point.xz - frame.tankMin.xz) / (frame.tankMax.xz - frame.tankMin.xz);
  let cell = 1.0 / vec2f(textureDimensions(seaMap));
  let west = textureSampleLevel(seaMap, linearSampler, place - vec2f(cell.x, 0.0), 0.0);
  let east = textureSampleLevel(seaMap, linearSampler, place + vec2f(cell.x, 0.0), 0.0);
  let north = textureSampleLevel(seaMap, linearSampler, place - vec2f(0.0, cell.y), 0.0);
  let south = textureSampleLevel(seaMap, linearSampler, place + vec2f(0.0, cell.y), 0.0);
  let slope = 0.5 * vec2f(east.g - west.g, south.g - north.g);
  let particles = trustInDrawing(0.25 * (west.a + east.a + north.a + south.a));
  let trust = max(particles, smoothstep(0.0, MERGED_REACH, outside));
  let merged = normalize(vec3f(-slope.x, 1.0, -slope.y));
  return Merged(normalize(mix(merged, normal, trust)), particles);
}

// Adds the slope of waves that are too short for the particles, see move-ripples.wgsl.
fn withRipples(normal: vec3f, point: vec3f, rayLength: f32) -> vec3f {
  let nearParticles = all(point.xz > frame.windowMin) && all(point.xz < frame.windowMax);
  if (frame.rippleCells.x == 0.0 || !nearParticles || normal.y < 0.2) {
    return normal;
  }
  let cell = (point.xz - frame.tankMin.xz) / frame.cellSize + vec2f(frame.driftCells);
  let slope = textureSampleLevel(ripples, wrapping, cell / frame.rippleCells, 0.0).zw;
  // Far away they are smaller than a pixel, and would only flicker.
  let pixel = 2.0 * rayLength * length(frame.cameraUp) / frame.resolution.y;
  let texel = frame.cellSize * frame.rippleCells.x / f32(textureDimensions(ripples).x);
  let share = 1.0 - smoothstep(0.7, 2.5, pixel / texel);
  return normalize(normal - share * vec3f(slope.x, 0.0, slope.y));
}

// Water pressed against a wall is flat, but its particles are not. Use the wall's own normal there.
fn flattenAgainstWalls(normal: vec3f, point: vec3f) -> vec3f {
  let facing = sign(frame.cameraPosition - 0.5 * (frame.boundsMin + frame.boundsMax));
  let wall = select(frame.boundsMin, frame.boundsMax, facing > vec3f(0.0));
  let gap = abs(point - wall) / frame.cellSize;
  let contact = (1.0 - smoothstep(vec2f(0.3), vec2f(1.0), gap.xz)) *
    smoothstep(vec2f(0.2), vec2f(0.6), normal.xz * facing.xz);
  let flattened = mix(normal, vec3f(facing.x, 0.0, 0.0), contact.x);
  return normalize(mix(flattened, vec3f(0.0, 0.0, facing.z), contact.y));
}

fn over(front: vec4f, back: vec4f) -> vec4f {
  return front + back * (1.0 - front.a);
}

fn foamAt(uv: vec2f) -> vec4f {
  return textureSampleLevel(foam, linearSampler, uv, 0.0);
}

// Thin foam is only the threads of the lace. The denser it gets, the more its holes close.
fn foamCover(amounts: vec4f) -> f32 {
  let density = 1.0 - exp(-0.3 * amounts.r * frame.foamAmount);
  // Averaging many patches flattens the lace, so put the lost contrast back.
  let average = amounts.g / max(amounts.r, 1e-4);
  let lace = LACE_MEAN + (average - LACE_MEAN) * sqrt(1.0 + 3.0 * amounts.r);
  let hole = mix(0.8, -0.35, density);
  let threads = smoothstep(hole, hole + 0.55, lace);
  let film = threads * smoothstep(0.0, 0.3, density) * mix(0.6, 1.0, density);
  let spray = 1.0 - exp(-amounts.b * frame.foamAmount);
  return 1.0 - (1.0 - 0.95 * film) * (1.0 - spray);
}

// Foam and spray in front of \`distance\`. \`normal\` is that of the water below, or zero without any.
fn shadeFoam(uv: vec2f, distance: f32, rayLength: f32, normal: vec3f) -> vec4f {
  let amounts = foamAt(uv);
  let total = amounts.r + amounts.b;
  if (total <= 0.0 || amounts.a / total * rayLength > distance) {
    return vec4f(0.0);
  }
  let cover = foamCover(amounts);
  let sun = normalize(SUN_DIRECTION);
  let towardsSun = normalize(vec2f(dot(sun, frame.cameraRight), -dot(sun, frame.cameraUp)));
  let shift = 2.0 * towardsSun / frame.resolution;
  // Foam that is higher than what lies between it and the sun catches more light.
  let relief = foamCover(foamAt(uv - shift)) - foamCover(foamAt(uv + shift));
  let slope = select(0.0, dot(normal, sun) - sun.y, any(normal != vec3f(0.0)));
  let light = clamp(0.86 - 0.2 * relief + 0.45 * slope, 0.45, 1.0);
  return vec4f(FOAM_COLOR * light, 1.0) * cover;
}

// How much of the water at \`point\` is loose spray above the sea, 0 to 1. Always 0 without a sea.
fn sprayAt(point: vec3f) -> f32 {
  let nearParticles = all(point.xz > frame.windowMin) && all(point.xz < frame.windowMax);
  if (frame.seaDepth == 0.0 || !nearParticles) {
    return 0.0;
  }
  let place = (point.xz - frame.tankMin.xz) / (frame.tankMax.xz - frame.tankMin.xz);
  let level = textureSampleLevel(seaMap, linearSampler, place, 0.0).g;
  let above = (point.y - frame.tankMin.y - frame.seaDepth) / frame.cellSize - level;
  // The water next to a hollow is a little higher than the average there, too.
  return smoothstep(SPRAY_HEIGHT.x, SPRAY_HEIGHT.y, above);
}

// The water between the particles and the floor, if that is lower. See \`floorDepth\`.
fn intersectStillWater(origin: vec3f, direction: vec3f) -> BoxHit {
  // Overlaps the particles a bit, or there would be a seam.
  let top = vec3f(frame.boundsMax.x, 0.5 * frame.cellSize, frame.boundsMax.z);
  return intersectBox(origin, direction, frame.boundsMin, top);
}

// Metres of water along a ray that enters it at \`point\`.
fn waterBehind(uv: vec2f, point: vec3f, direction: vec3f, spray: f32) -> f32 {
  let drawn = textureSampleLevel(thickness, linearSampler, uv, 0.0).x;
  if (frame.seaDepth == 0.0) {
    if (frame.boundsMin.y == 0.0) {
      return drawn;
    }
    let below = intersectStillWater(point, direction);
    return drawn + max(below.far - max(below.near, 0.0), 0.0);
  }
  // The sea is not made of particles that could be added up. But it is full of water up to its surface,
  // so only spray above that needs the sum. That includes the sea behind the spray, so limit it.
  let toWall = intersectBox(point, direction, frame.boundsMin, frame.boundsMax).far;
  return mix(max(toWall, 0.0), min(drawn, frame.cellSize), spray);
}

// The backdrop at a pixel, or a miss.
fn backdropAt(pixel: vec2i) -> SceneHit {
  let size = vec2i(textureDimensions(backdropDistance));
  let distance = textureLoad(backdropDistance, clamp(pixel, vec2i(0), size - 1), 0).x;
  if (distance <= 0.0) {
    return SceneHit(NO_HIT, vec4f(0.0));
  }
  return SceneHit(distance, textureLoad(backdropColor, clamp(pixel, vec2i(0), size - 1), 0));
}

fn pixelOf(point: vec3f) -> vec2i {
  let clip = frame.projection * frame.view * vec4f(point, 1.0);
  return vec2i((clip.xy / clip.w * vec2f(0.5, -0.5) + 0.5) * frame.resolution);
}

// Nothing is known of what lies beyond the edges of the screen. Repeating the last pixel would draw
// streaks, so look back inside instead.
fn mirrored(pixel: vec2i) -> vec2i {
  let last = vec2i(frame.resolution) - 1;
  return last - abs(last - abs(pixel));
}

// Metres to a place in the backdrop, \`straight\` metres further on in the picture. A ray that got bent
// goes down more steeply, so it gets as deep as that sooner.
fn bentDepth(point: vec3f, place: vec3f, refracted: vec3f, straight: f32) -> f32 {
  let drop = point.y - place.y;
  if (drop <= 0.0 || refracted.y > -0.05) {
    return straight;
  }
  return min(straight, drop / -refracted.y);
}

// What a refracted ray sees of the backdrop. It is only an image, so the ray first guesses how far
// away it is from what lies straight ahead, and then looks where that would be on the screen.
fn traceBackdrop(pixel: vec2i, point: vec3f, refracted: vec3f, distance: f32) -> SceneHit {
  let ahead = backdropAt(pixel);
  if (ahead.distance >= NO_HIT || ahead.distance <= distance) {
    return SceneHit(NO_HIT, vec4f(0.0));
  }
  var hit = ahead;
  var place = frame.cameraPosition + normalize(cameraRay(vec2f(pixel) + 0.5)) * ahead.distance;
  var depth = bentDepth(point, place, refracted, ahead.distance - distance);
  let bent = mirrored(pixelOf(point + refracted * depth));
  let there = backdropAt(bent);
  // Straight ahead is the foot of a wall, but the bent ray gets to the floor before that.
  if (there.distance >= NO_HIT) {
    return there;
  }
  // Anything nearer than the water is in front of it and cannot be seen through it.
  if (there.distance > distance) {
    hit = there;
    place = frame.cameraPosition + normalize(cameraRay(vec2f(bent) + 0.5)) * hit.distance;
    depth = bentDepth(point, place, refracted, hit.distance - distance);
  }

  // Sunlight that was focused and tinted on its way down, like on the tank floor.
  let size = frame.tankMax.xz - frame.tankMin.xz;
  let uv = (place.xz - frame.tankMin.xz) / size;
  let light = textureSampleLevel(caustics, linearSampler, uv, 0.0);
  let above = max(light.g - place.y, 0.0);
  let focused = mix(1.0, light.r, 0.55 * smoothstep(0.0, 4.0 * frame.cellSize, above));
  let sun = focused * exp(-frame.absorption * above);
  return SceneHit(depth, vec4f(hit.color.rgb * mix(vec3f(1.0), sun, 0.7), 1.0));
}

// Where a pixel meets the water.
struct WaterHit {
  // Along the ray from the camera, or 0 without water.
  distance: f32,
  normal: vec3f,
  // See \`environment\`.
  gloss: f32,
}

// \`below\` and \`above\` are what the refracted and the mirrored ray hit of the scene.
fn shadeWater(pixel: vec2i, uv: vec2f, direction: vec3f, water: WaterHit, below: SceneHit, above: SceneHit) -> vec4f {
  let normal = water.normal;
  let distance = water.distance;
  let point = frame.cameraPosition + direction * distance;

  let facing = clamp(dot(normal, -direction), 0.0, 1.0);
  let fresnel = REFLECTANCE_AT_NORMAL + (1.0 - REFLECTANCE_AT_NORMAL) * pow(1.0 - facing, 5.0);
  let reflected = reflectionOf(point, mirrorRay(direction, normal), above.color, water.gloss);

  let refracted = refract(direction, normal, AIR_TO_WATER);
  let spray = sprayAt(point);
  let amount = waterBehind(uv, point, refracted, spray);
  var behind = below;
  let bed = traceBackdrop(pixel, point, refracted, distance);
  if (bed.distance < behind.distance) {
    behind = bed;
  }
  behind.color = mix(behind.color, vec4f(SPRAY_COLOR, 1.0), spray);
  let path = min(amount, behind.distance);
  let transmittance = exp(-frame.absorption * path);
  // The canvas has a single alpha, so it cannot tint the page per channel. Let through what every
  // channel transmits, and add the rest as if the page behind were white.
  let clear = min(transmittance.r, min(transmittance.g, transmittance.b));
  let open = 1.0 - behind.color.a;
  let body = vec4f(
    behind.color.rgb * transmittance +
      (transmittance - clear) * open +
      frame.scatter * (1.0 - transmittance),
    1.0 - clear * open,
  );
  let color = mix(body, vec4f(reflected, 1.0), fresnel);

  // Let the thinnest films and droplet edges fade instead of ending in a hard outline.
  return color * smoothstep(0.0, 0.1 * frame.cellSize, amount);
}

fn encodeSrgb(linear: vec3f) -> vec3f {
  let clamped = clamp(linear, vec3f(0.0), vec3f(1.0));
  let curved = 1.055 * pow(clamped, vec3f(1.0 / 2.4)) - 0.055;
  return select(curved, clamped * 12.92, clamped <= vec3f(0.0031308));
}

fn waterAt(position: vec2f, ray: vec3f, direction: vec3f) -> WaterHit {
  let drawn = surfaceDepth(position) * length(ray);
  // Still water shows its sides. Its top is under the particles.
  let still = intersectStillWater(frame.cameraPosition, direction);
  let isStill = frame.boundsMin.y < 0.0 && still.near > 0.0 && still.near < still.far &&
    still.normal.y == 0.0 && (drawn == 0.0 || still.near < drawn);
  if (isStill) {
    return WaterHit(still.near, still.normal, 1.0);
  }
  if (drawn == 0.0) {
    return WaterHit(0.0, vec3f(0.0), 1.0);
  }
  let point = frame.cameraPosition + direction * drawn;
  let merged = mergeWithSea(surfaceNormal(position, surfaceOffset(position)), point);
  let normal = flattenAgainstWalls(merged.normal, point);
  return WaterHit(drawn, withRipples(normal, point, drawn), merged.particles);
}

// The ray from the camera, and the two that it splits into at the water.
const SEEN = 0;
const BELOW = 1;
const ABOVE = 2;

@fragment
fn fragmentMain(@builtin(position) position: vec4f) -> @location(0) vec4f {
  let pixel = vec2i(position.xy);
  let ray = cameraRay(position.xy);
  let direction = normalize(ray);
  let water = waterAt(position.xy, ray, direction);
  let point = frame.cameraPosition + direction * water.distance;

  // In a loop, because compilers copy a function that is called in three places three times.
  var hits: array<SceneHit, 3>;
  let last = select(BELOW, ABOVE, frame.reflectionSteps > 0u);
  for (var i = SEEN; i <= last; i++) {
    var origin = frame.cameraPosition;
    var along = direction;
    if (i == BELOW) {
      origin = point;
      along = refract(direction, water.normal, AIR_TO_WATER);
    } else if (i == ABOVE) {
      origin = point + vec3f(0.0, REFLECTION_LIFT * frame.cellSize, 0.0);
      along = mirrorRay(direction, water.normal);
    }
    hits[i] = traceScene(origin, along, select(0.0, water.distance, i == BELOW));
    if (i == SEEN) {
      let drawn = backdropAt(pixel);
      if (drawn.distance < hits[SEEN].distance) {
        hits[SEEN] = drawn;
      }
      if (water.distance == 0.0 || water.distance >= hits[SEEN].distance) {
        break;
      }
    }
  }
  let scene = hits[SEEN];
  var color = scene.color;
  let waterDistance = water.distance;
  var normal = vec3f(0.0);
  if (waterDistance > 0.0 && waterDistance < scene.distance) {
    normal = water.normal;
    let shaded = shadeWater(pixel, position.xy / frame.resolution, direction, water, hits[BELOW], hits[ABOVE]);
    color = over(shaded, scene.color);
  }
  color = over(shadeFoam(position.xy / frame.resolution, scene.distance, length(ray), normal), color);
  let behind = backdrop(direction);
  let distance = select(scene.distance, min(waterDistance, scene.distance), waterDistance > 0.0);
  color = mix(over(color, behind), behind, hazeAt(distance));

  // The browser blends the canvas with the page in sRGB, so encode before premultiplying.
  return vec4f(encodeSrgb(color.rgb / max(color.a, 1e-4)) * color.a, color.a);
}
`,lo=`// Distance from the camera plane to the front of the nearest particle.

struct DepthOutput {
  @location(0) distance: f32,
  @builtin(frag_depth) depth: f32,
}

@fragment
fn fragmentMain(in: QuadVertex) -> DepthOutput {
  let viewZ = in.viewCenter.z + sphereHeight(in.corner) * in.radius;
  let clip = frame.projection * vec4f(0.0, 0.0, viewZ, 1.0);
  return DepthOutput(-viewZ, clip.z / clip.w);
}
`,uo=`// Draws each particle as a camera-facing quad that the fragment stage treats as a sphere.

struct QuadVertex {
  @builtin(position) clip: vec4f,
  // -1 to 1 across the quad.
  @location(0) corner: vec2f,
  @location(1) viewCenter: vec3f,
  @location(2) @interpolate(flat) radius: f32,
  // How much denser than the spheres the water in them is, so that each stands for the right amount.
  @location(3) @interpolate(flat) volume: f32,
}

// Loose droplets are drawn smaller than particles that are part of a body of water.
const DROPLET_SCALE = 0.45;
// Particles are large next to a boat at sea. The foam draws finer spray there.
const DROPLET_SCALE_AT_SEA = 0.2;

// The thickness pass draws larger, thinner spheres, which blurs them together.
override radiusScale = 1.0;
// Leaves out what is not above the sea, for a pass that only spray matters to.
override onlySpray = false;
// Cells that a particle reaches at most, in that pass.
const WIDEST = 1.0;

// Cells between particles in still water.
const SPACING = 0.63;
// Substeps over which the flow around a particle has pulled its pieces apart.
const STRETCH_STEPS = 4.0;
// Substeps of its way along which they are strewn, like a trail.
const TRAIL_STEPS = 1.5;
// Smaller than this and drops would flicker.
const LEAST_PIXELS = 0.7;

// Outside of the view.
const NOT_DRAWN = QuadVertex(vec4f(2.0, 2.0, 2.0, 1.0), vec2f(0.0), vec3f(0.0), 0.0, 0.0);

fn hashed(seed: u32) -> vec4f {
  var v = vec4u(seed) * vec4u(1664525u, 747796405u, 2891336453u, 277803737u) + 1013904223u;
  v ^= v >> vec4u(15u);
  v *= vec4u(2654435769u, 3266489917u, 668265263u, 374761393u);
  v ^= v >> vec4u(13u);
  return vec4f(v >> vec4u(8u)) / 16777216.0;
}

// Where a piece is around its particle, in cells. They fill the water that it stands for, which the flow
// stretches.
fn pieceOffset(index: u32, piece: u32, chance: vec4f) -> vec3f {
  let particle = loadParticle(index);
  let corner = vec3f(vec3u(piece, piece >> 1u, piece >> 2u) & vec3u(1u)) - 0.5;
  let place = SPACING * (corner + 0.9 * (chance.xyz - 0.5));
  let pulled = STRETCH_STEPS * (particle.affine * place);
  let trail = particle.velocity * TRAIL_STEPS * (chance.w - 0.5);
  return place + pulled * min(1.0, 1.0 / max(length(pulled), 1e-6)) + trail;
}

@vertex
fn vertexMain(
  @builtin(vertex_index) vertex: u32,
  @builtin(instance_index) instance: u32,
) -> QuadVertex {
  let entry = drawnEntry(instance);
  let index = entry & INDEX_MASK;
  let position = particlePosition(index);
  if (isParked(index) || isUnderSea(position)) {
    return NOT_DRAWN;
  }
  let corner = vec2f(f32(vertex & 1u), f32(vertex >> 1u)) * 2.0 - 1.0;
  let velocity = particleVelocity(index);
  let density = particleDensity(index) / PARTICLES_PER_CELL;
  let crowding = smoothstep(0.3, 0.8, density);
  let droplet = select(DROPLET_SCALE, DROPLET_SCALE_AT_SEA, frame.seaDepth > 0.0);
  let whole = frame.particleRadius * mix(droplet, 1.0, crowding);
  var world = drawnWaterPosition(position, velocity);
  if (onlySpray) {
    let uv = (world.xz - frame.tankMin.xz) / (frame.tankMax.xz - frame.tankMin.xz);
    let level = textureSampleLevel(seaMap, seaSampler, uv, 0.0).g;
    let above = (world.y - frame.tankMin.y - frame.seaDepth) / frame.cellSize - level;
    if (above < SPRAY_HEIGHT.x - WIDEST) {
      return NOT_DRAWN;
    }
  }
  var radius = whole;
  var volume = 1.0;
  if (entry >> PIECE_SHIFT > 0u) {
    let piece = (entry >> PIECE_SHIFT) - 1u;
    let away = distance(world, frame.cameraPosition);
    let looseness = loosenessOf(entry);
    let share = splitShare(looseness, away, frame.splitReach);
    let chance = hashed(particleId(index) * PIECES + piece);
    world = drawnWaterPosition(position + share * pieceOffset(index, piece, chance), velocity);
    let pixel = 2.0 * away / (frame.resolution.y * frame.projection[1].y);
    // Spray is many fine drops and a few larger ones. Where the water is still packed, equal pieces leave no holes.
    let fine = mix(0.16, 0.5, chance.y * chance.y);
    radius *= mix(1.0, mix(0.5, fine, looseness), share);
    radius = max(radius, min(LEAST_PIXELS * pixel, whole));
    // Together they are as much water as the particle.
    volume = pow(whole / radius, 3.0) / f32(PIECES);
  }
  let center = (frame.view * vec4f(world, 1.0)).xyz;
  radius *= radiusScale;
  let clip = frame.projection * vec4f(center + vec3f(corner * radius, 0.0), 1.0);
  return QuadVertex(clip, corner, center, radius, volume);
}

// Height of the unit sphere above the quad. Discards pixels outside it.
fn sphereHeight(corner: vec2f) -> f32 {
  let squared = dot(corner, corner);
  if (squared > 1.0) {
    discard;
  }
  return sqrt(1.0 - squared);
}
`,fo=`// Adds up how much water lies behind each pixel, in metres.

@fragment
fn fragmentMain(in: QuadVertex) -> @location(0) f32 {
  // Dividing by the scale cubed keeps the volume of each sphere the same.
  let volumeScale = frame.thicknessScale / (radiusScale * radiusScale * radiusScale);
  return 2.0 * sphereHeight(in.corner) * in.radius * volumeScale * in.volume;
}
`,po=`// The solid world around the water, traced analytically. Because it is a function of a ray and not
// an image, refracted rays see the correct part of the floor and of submerged objects.

const SUN_DIRECTION = vec3f(0.42, 0.82, 0.38);
const SUN_COLOR = vec3f(1.0, 0.97, 0.92);
const NO_HIT = 1e9;

// Solids to look for. 0 while none is drawn, which leaves out most of this file and makes it a lot faster.
override solidSlots: u32 = MAX_COLLIDERS;

struct SceneHit {
  distance: f32,
  // Premultiplied. Transparent where the ray leaves the scene.
  color: vec4f,
}

struct BoxHit {
  near: f32,
  far: f32,
  normal: vec3f,
}

fn intersectBox(origin: vec3f, direction: vec3f, low: vec3f, high: vec3f) -> BoxHit {
  let a = (low - origin) / direction;
  let b = (high - origin) / direction;
  let entry = min(a, b);
  let exit = max(a, b);
  let near = max(entry.x, max(entry.y, entry.z));
  let far = min(exit.x, min(exit.y, exit.z));
  return BoxHit(near, far, -sign(direction) * vec3f(entry >= vec3f(near)));
}

// The solver's copy of a collider, converted from cells to world space.
fn worldCollider(index: u32) -> Collider {
  var collider = loadCollider(index);
  if (collider.inverseMass > 0.0) {
    // Like the water, ahead to the time of the frame and up with the waves of the sea.
    let lift = collider.lift + collider.rise * frame.ahead;
    let slope = vec3f(-lift.z, 0.0, lift.y);
    collider.center += collider.velocity * frame.ahead + vec3f(0.0, lift.x, 0.0);
    collider.rotation = turned(collider.rotation, collider.angularVelocity * frame.ahead + slope);
  }
  collider.center = collider.center * frame.cellSize + frame.tankMin;
  collider.extent *= frame.cellSize;
  collider.radius *= frame.cellSize;
  if (isBoat(collider.shape)) {
    // Make room for the mast.
    collider.radius = length(collider.extent * vec3f(1.0, BOAT_TOP, 1.0));
  }
  return collider;
}

// Whether a ray may hit a collider. Quick, because most rays miss most of them.
fn mayHit(index: u32, origin: vec3f, direction: vec3f) -> bool {
  if (colliders[index].shape == SHAPE_NONE || colliderColors[index].a > 0.0) {
    return false;
  }
  let center = colliders[index].center * frame.cellSize + frame.tankMin;
  // Enough for the mast, for waves and for movement since the last substep.
  let reach = 2.0 * colliders[index].radius * frame.cellSize + abs(colliders[index].lift.x) * frame.cellSize;
  let offset = center - origin;
  let along = max(dot(offset, direction), 0.0);
  let miss = offset - direction * along;
  return dot(miss, miss) < reach * reach;
}

// Distance to a collider's surface, or NO_HIT.
fn intersectCollider(collider: Collider, origin: vec3f, direction: vec3f) -> f32 {
  let offset = origin - collider.center;
  let b = dot(offset, direction);
  let discriminant = b * b - dot(offset, offset) + collider.radius * collider.radius;
  if (collider.shape == SHAPE_NONE || discriminant <= 0.0) {
    return NO_HIT;
  }
  if (collider.shape == SHAPE_SPHERE) {
    let c = dot(offset, offset) - collider.extent.x * collider.extent.x;
    let distance = -b - sqrt(max(b * b - c, 0.0));
    return select(NO_HIT, distance, b * b > c && distance > 0.0);
  }

  let localOrigin = unrotate(collider.rotation, offset);
  let localDirection = unrotate(collider.rotation, direction);
  var top = collider.extent;
  if (isBoat(collider.shape)) {
    top.y *= BOAT_TOP;
  }
  let hit = intersectBox(localOrigin, localDirection, -collider.extent, top);
  if (hit.near >= hit.far || hit.far <= 0.0) {
    return NO_HIT;
  }
  if (!isBoat(collider.shape)) {
    // Containers and buckets are drawn as the box around them.
    return select(NO_HIT, hit.near, hit.near > 0.0);
  }
  return marchBoat(
    collider.shape,
    localOrigin,
    localDirection,
    collider.extent,
    max(hit.near, 0.0),
    hit.far,
  );
}

fn colliderNormal(collider: Collider, point: vec3f) -> vec3f {
  if (collider.shape == SHAPE_SPHERE) {
    return colliderSurface(collider, point).normal;
  }
  if (!isBoat(collider.shape)) {
    let place = unrotate(collider.rotation, point - collider.center);
    return rotate(collider.rotation, boxSurface(place, collider.extent).normal);
  }
  let local = unrotate(collider.rotation, point - collider.center);
  return rotate(collider.rotation, boatNormal(collider.shape, local, collider.extent));
}

fn colliderMaterial(index: u32, collider: Collider, point: vec3f) -> Material {
  let color = colliderColors[index].rgb;
  if (!isBoat(collider.shape)) {
    return Material(color, 0.0);
  }
  let local = unrotate(collider.rotation, point - collider.center);
  return boatMaterial(collider.shape, local, collider.extent, color);
}

fn shadeMaterial(
  material: Material,
  point: vec3f,
  normal: vec3f,
  direction: vec3f,
  sunColor: vec3f,
) -> vec4f {
  let diffuse = shadeSolid(material.albedo, point, normal, sunColor);
  if (material.gloss == 0.0) {
    return diffuse;
  }
  let facing = clamp(dot(normal, -direction), 0.0, 1.0);
  let mirror = material.gloss + (1.0 - material.gloss) * 0.6 * pow(1.0 - facing, 5.0);
  return mix(diffuse, vec4f(environment(reflect(direction, normal), 1.0), 1.0), mirror);
}

fn sunlight(point: vec3f, normal: vec3f) -> f32 {
  let sun = normalize(SUN_DIRECTION);
  let origin = point + normal * frame.cellSize * 0.05;
  for (var i = 0u; i < solidSlots; i++) {
    if (mayHit(i, origin, sun) && intersectCollider(worldCollider(i), origin, sun) < NO_HIT) {
      return 0.0;
    }
  }
  return max(dot(normal, sun), 0.0);
}

fn shadeSolid(albedo: vec3f, point: vec3f, normal: vec3f, sunColor: vec3f) -> vec4f {
  let ambient = mix(0.28, 0.5, normal.y * 0.5 + 0.5);
  return vec4f(albedo * (ambient + 0.65 * sunlight(point, normal) * sunColor), 1.0);
}

// Sunlight that reaches the tank floor after the water has focused and tinted it.
fn sunThroughWater(point: vec3f) -> vec3f {
  let size = frame.tankMax.xz - frame.tankMin.xz;
  let above = textureSampleLevel(caustics, linearSampler, (point.xz - frame.tankMin.xz) / size, 0.0);
  // The sun is not overhead: step back along the refracted ray to where this light came in.
  let ray = refract(-normalize(SUN_DIRECTION), vec3f(0.0, 1.0, 0.0), 1.0 / 1.333);
  let stillDepth = -frame.boundsMin.y;
  let entry = point.xz - ray.xz / -ray.y * (above.g + stillDepth);
  let light = textureSampleLevel(caustics, linearSampler, (entry - frame.tankMin.xz) / size, 0.0);
  return SUN_COLOR * light.r * exp(-frame.absorption * (light.g + stillDepth));
}

// Darkens the joints between tiles, fading them out before they get thinner than a pixel.
fn tileShade(point: vec2f, rayLength: f32) -> f32 {
  if (frame.tileSize == 0.0) {
    return 1.0;
  }
  let pixel = rayLength * 2.0 * length(frame.cameraUp) / (frame.resolution.y * frame.tileSize);
  let toJoint = 0.5 - abs(fract(point / frame.tileSize) - 0.5);
  let joint = smoothstep(vec2f(0.02), vec2f(0.03 + pixel), toJoint);
  return mix(0.72, 1.0, joint.x * joint.y);
}

// \`travelled\` is how far the light already went before \`origin\`.
fn traceScene(origin: vec3f, direction: vec3f, travelled: f32) -> SceneHit {
  var result = SceneHit(NO_HIT, vec4f(0.0));
  // What was hit. Shading once, after the search, keeps the shadow loop out of the others. Some
  // compilers unroll both and take half a minute.
  var material = Material(vec3f(0.0), 0.0);
  var normal = vec3f(0.0);
  var sunColor = SUN_COLOR;

  if (frame.floorThickness > 0.0) {
    let low = frame.boundsMin - vec3f(0.0, frame.floorThickness, 0.0);
    let high = vec3f(frame.boundsMax.x, frame.boundsMin.y, frame.boundsMax.z);
    let hit = intersectBox(origin, direction, low, high);
    if (hit.near < hit.far && hit.far > 0.0) {
      result.distance = max(hit.near, 0.0);
      material.albedo = frame.floorColor;
      normal = hit.normal;
      if (hit.normal.y > 0.5) {
        let point = origin + direction * result.distance;
        material.albedo *= tileShade(point.xz - frame.tankMin.xz, travelled + result.distance);
        sunColor = sunThroughWater(point);
      }
    }
  }

  // Solids are cut off at the tank walls and the floor, and show a flat face there.
  let tank = intersectBox(
    origin,
    direction,
    frame.boundsMin,
    vec3f(frame.boundsMax.x, NO_HIT, frame.boundsMax.z),
  );
  let start = max(tank.near, 0.0);
  let entry = origin + direction * start;
  var nearest: u32 = MAX_COLLIDERS;
  var isFlat = false;
  for (var i = 0u; i < select(0u, solidSlots, tank.far > start); i++) {
    if (!mayHit(i, origin, direction)) {
      continue;
    }
    let collider = worldCollider(i);
    let isCut = tank.near > 0.0 && colliderSurface(collider, entry).distance < 0.0;
    let distance = select(intersectCollider(collider, origin, direction), start, isCut);
    if (distance >= start && distance <= tank.far && distance < result.distance) {
      result.distance = distance;
      nearest = i;
      isFlat = isCut;
    }
    let machine = intersectMachines(i, collider, origin, direction, min(result.distance, tank.far));
    if (machine.distance < NO_HIT && machine.distance >= start) {
      result.distance = machine.distance;
      nearest = MAX_COLLIDERS;
      material = machine.material;
      normal = machine.normal;
      sunColor = SUN_COLOR;
    }
  }
  let point = origin + direction * result.distance;
  if (nearest < MAX_COLLIDERS) {
    let collider = worldCollider(nearest);
    normal = select(colliderNormal(collider, point), tank.normal, isFlat);
    material = colliderMaterial(nearest, collider, point);
    sunColor = SUN_COLOR;
  }
  if (result.distance < NO_HIT) {
    result.color = shadeMaterial(material, point, normal, direction, sunColor);
  }
  return result;
}

// What the water reflects: a sky that is brightest at the horizon, and the sun. Without a visible sky
// it is a bright room, which suits a tank on a page.
//
// \`gloss\` is 1 for a mirror. At 0 there are ripples too small to draw, like those of the sea, which
// spread the same sunlight over more of the water.
fn environment(direction: vec3f, gloss: f32) -> vec3f {
  let isSky = frame.showsSky == 1;
  let horizon = select(vec3f(1.55, 1.60, 1.65), vec3f(0.72, 0.84, 0.94), isSky);
  let zenith = select(vec3f(0.35, 0.52, 0.74), vec3f(0.10, 0.27, 0.58), isSky);
  let ground = vec3f(0.34, 0.36, 0.37);
  let sky = mix(horizon, zenith, pow(max(direction.y, 0.0), 0.6));
  let base = mix(ground, sky, smoothstep(-0.25, 0.05, direction.y));

  let toSun = max(dot(direction, normalize(SUN_DIRECTION)), 0.0);
  let sharpness = mix(60.0, 500.0, gloss);
  return base + SUN_COLOR * (0.5 * pow(toSun, 10.0) + 0.06 * sharpness * pow(toSun, sharpness));
}

// What is behind everything. Premultiplied.
fn backdrop(direction: vec3f) -> vec4f {
  if (frame.showsSky == 0) {
    return frame.background;
  }
  // Below the horizon there is only haze.
  let upwards = normalize(vec3f(direction.x, max(direction.y, 0.02), direction.z));
  return vec4f(environment(upwards, 1.0), 1.0);
}

// Share of the light from \`distance\` metres away that is lost on the way.
fn hazeAt(distance: f32) -> f32 {
  if (frame.haze == 0.0) {
    return 0.0;
  }
  let far = distance / frame.haze;
  return 1.0 - exp(-3.0 * far * far);
}
`,mo=`// Melts the separate spheres into one surface.
//
// Narrow-range filter (Truong and Yuksel, 2018): a Gaussian blur of the depth that ignores samples
// far in front of the surface and clamps those behind it, so silhouettes stay sharp.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var source: texture_2d<f32>;

// Set per pipeline: (1, 0) for the horizontal pass, (0, 1) for the vertical one.
override directionX: i32;
override directionY: i32;
// Skips pixels where the blur is wide. Good enough for all but the last pass, which evens out what that leaves.
override isQuick: bool;

// Wide enough for particles right in front of the camera.
const MAX_RADIUS_PIXELS = 120.0;
// On each side.
const MOST_QUICK_SAMPLES = 12.0;
const MOST_SAMPLES = 24.0;
// In particle radii.
const BLUR_RADIUS = 3.0;
const DEPTH_RANGE = 4.0;
const CLAMP_OFFSET = 1.0;
// Steepest surface to smooth, as depth over screen distance. Pairs steeper than this are separate
// droplets that happen to overlap on screen.
const MAX_SLOPE = 4.0;

@fragment
fn fragmentMain(@builtin(position) pixel: vec4f) -> @location(0) f32 {
  let center = vec2i(pixel.xy);
  let depth = textureLoad(source, center, 0).x;
  if (depth == 0.0) {
    return 0.0;
  }

  let size = vec2i(textureDimensions(source));
  let pixelsPerMetre = 0.5 * f32(size.y) * frame.projection[1].y / depth;
  let blurPixels = BLUR_RADIUS * frame.particleRadius * pixelsPerMetre;
  let radius = clamp(blurPixels, 1.0, MAX_RADIUS_PIXELS);
  // Particles far away are only a few pixels wide and need all of them.
  let skips = isQuick && radius >= 8.0;
  let samples = min(floor(radius), select(MOST_SAMPLES, MOST_QUICK_SAMPLES, skips));
  let stride = select(1.0, radius / samples, skips);
  let reach = samples * stride;
  let falloff = 2.0 / (reach * reach);
  let range = DEPTH_RANGE * frame.particleRadius;

  var total = depth;
  var totalWeight = 1.0;
  for (var i = 1; i <= i32(samples); i++) {
    let away = round(f32(i) * stride);
    let offset = vec2i(directionX, directionY) * i32(away);
    let gaussian = exp(-away * away * falloff);
    // Samples count in opposite pairs. On a slope their average equals the centre, so only real
    // bumps and edges trigger the range checks below.
    let a = center - offset;
    let b = center + offset;
    if (any(a < vec2i(0)) || any(b >= size)) {
      break;
    }
    let depthA = textureLoad(source, a, 0).x;
    let depthB = textureLoad(source, b, 0).x;
    if (depthA == 0.0 || depthB == 0.0) {
      break;
    }
    let maxDifference = MAX_SLOPE * 2.0 * away / pixelsPerMetre + frame.particleRadius;
    let average = 0.5 * (depthA + depthB);
    if (average < depth - range || abs(depthA - depthB) > maxDifference) {
      continue;
    }
    total += 2.0 * gaussian * min(average, depth + CLAMP_OFFSET * frame.particleRadius);
    totalWeight += 2.0 * gaussian;
  }
  return total / totalWeight;
}
`,ho=.85,go=3,_o=2,es=1.8,ts=8,ns=1e4,rs=.05,J=`r32float`,is=`r16float`,as=`depth32float`,os=40,ss=class{#e;#t;#n;#r=new A(j);#i=new Float32Array(96);#a;#o;#s;#c;#l;#u;#d;#f;#p;#m;#h;#g;#_;#v;#y=null;#b;#x=0;#S=[0,0,0];#C=[0,0,0];constructor(e,t,n,r,i){let{device:a}=n;this.#e=a,this.#t=e,this.#n=n,this.#b=i;let o=(e,t)=>a.createBuffer({label:e,size:t,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});this.#a=o(`frame`,j.size),this.#o=o(`collider colors`,this.#i.byteLength),this.#u=a.createSampler({magFilter:`linear`,minFilter:`linear`}),this.#d=a.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`repeat`,addressModeV:`repeat`}),this.#w(),this.setAppearance(r),this.#s=a.createTexture({label:`no texture`,size:[1,1],format:`rgba16float`,usage:GPUTextureUsage.TEXTURE_BINDING}),this.#c=(n.sea?.map??this.#s).createView();let s={map:this.#c,sampler:this.#u},c=function(e,t,n){return{modules:[j.wgsl,e.format.wgsl,`const PARTICLES_PER_CELL = 4.0;
`,ro,io,ga,mn],resources:[{buffer:t},{buffer:e.particleBuffer},{buffer:e.surface.buffer},n.map,n.sampler]}}(n,this.#a,s);this.#f=function(e,t,n,r){let i=[...n.modules,uo],a={srcFactor:`one`,dstFactor:`one`},o=(t,n,r)=>M(e,{label:`smooth depth`,code:[j.wgsl,U,mo],geometry:`fullscreen`,target:{format:J},constants:{directionX:t,directionY:n,isQuick:r}}),s=(n={})=>M(e,{label:`composite`,code:[j.wgsl,L,R,U,ha,eo,ao,li,oo,po,mn,so,co],geometry:`fullscreen`,target:{format:t},constants:n});return{depth:M(e,{label:`particle depth`,code:[...i,lo],geometry:`quads`,target:{format:J},depthFormat:as}),thickness:M(e,{label:`particle thickness`,code:[...i,fo],geometry:`quads`,target:{format:is,blend:{color:a,alpha:a}},constants:{radiusScale:es,drawsHidden:+!r,onlySpray:+!!r}}),smooth:[o(1,0,0),o(0,1,0)],smoothQuickly:[o(1,0,1),o(0,1,1)],composite:s(),compositeWithoutSolids:s({solidSlots:0})}}(a,t,c,n.sea!==null),this.#p=N(a,this.#f.depth,c.resources),this.#m=N(a,this.#f.thickness,c.resources),this.#l=er(n,this.#a,s,{format:J,depthFormat:as,fromAbove:!1}),this.#_=new pt(a,1,1),this.#v={color:this.#_.createView(`empty backdrop`,`rgba16float`),distance:this.#_.createView(`empty backdrop distance`,J)},this.#g=new no(n,this.#a,s);let l=er(n,this.#a,s,{format:J,depthFormat:as,fromAbove:!0});this.#h=new na(n,this.#a,j.wgsl,c,s,l)}set performance(e){this.#b=e}render(e,t,n,r=this.#v){let i=this.#t.getCurrentTexture(),a=this.#E(i.width,i.height,r);this.#T(t,i,n);let{particleCount:o,surface:s,surfaceIsCurrent:c,foam:l,drift:u}=this.#n,d=c?s.buffer:o,f=u.some((e,t)=>e!==this.#S[t]);(this.#x--<=0||f)&&(this.#S=u,this.#x=this.#b.causticsInterval-1,this.#h.render(e,d));let p=this.#f;P(e,{target:a.surface,depth:a.depth},{pipeline:p.depth,bindings:this.#p,quads:d},...this.#l?[this.#l]:[]),P(e,{target:a.thickness},{pipeline:p.thickness,bindings:this.#m,quads:this.#l?d:o});for(let t=1;t<=go;t++){let[n,r]=t===go?a.smooth:a.smoothQuickly;P(e,{target:a.scratch},n),P(e,{target:a.surface},r)}l.enabled&&this.#g.render(e,a.foamBindings,a.foam);let{slots:m}=this.#n.colliders,h=m.some(e=>e&&e.visible!==!1)?`composite`:`compositeWithoutSolids`;P(e,{target:i.createView()},{pipeline:p[h],bindings:a[h][this.#n.ripples?.current??0]})}destroy(){this.#a.destroy(),this.#o.destroy(),this.#s.destroy(),this.#h.destroy(),this.#g.destroy(),this.#_.destroy(),this.#y?.textures.destroy(),this.#y=null}setAppearance(e){let{config:t}=this.#n,{tank:n,tankOrigin:r,sea:i}=t,[a,,o]=i?.isEndless?[-1e4,0,-1e4]:r,s=i?.isEndless?_n(t):0;this.#C=e.solid,this.#r.set(0,{floorThickness:e.floor?n.height*rs:0,boundsMin:[a,-e.floorDepth,o],floorColor:e.floor??[0,0,0],absorption:e.absorption,scatter:e.scatter,background:e.background,foamAmount:e.foam,haze:e.haze??s,showsSky:+!!e.showsSky})}#w(){let{tank:e,tankOrigin:t,cellSize:n,gridSize:r,particleSpacing:i,sea:a}=this.#n.config,o=[e.width/2,e.height,e.depth/2],s=a?.isEndless??!1,c=i*ho;this.#r.set(0,{particleRadius:c,rippleCells:this.#n.ripples?[r[0],r[2]]:[0,0],cellSize:n,thicknessScale:i**3/(4/3*Math.PI*c**3),tankMin:t,tankMax:o,boundsMax:s?[ns,e.height,ns]:o,tileSize:s?0:Math.max(e.width,e.depth)/ts})}#T(e,t,n){let{drawnArea:r,drift:i,config:a,seabed:o}=this.#n,{min:s,max:c}=r,{largestDrop:l}=this.#b,f=a.particleSpacing*ho,p=l>0?f*t.height*e.projection[5]/l:0;this.#n.surface.setViewer(d(u(e.position,a.tankOrigin),1/a.cellSize),p/a.cellSize),this.#r.set(0,{view:e.view,projection:e.projection,cameraPosition:e.position,cameraForward:e.forward,cameraRight:e.right,cameraUp:e.up,resolution:[t.width,t.height],ahead:n,splitReach:p,machineCount:this.#n.machinery.count,reflectionSteps:this.#b.reflections?os:0,seaDepth:this.#n.sea?this.#n.waterDepth:0,usesSurfaceList:+!!this.#n.surfaceIsCurrent,windowMin:[s[0]-i[0],s[1]-i[2]],windowMax:[c[0]-i[0],c[1]-i[2]],driftCells:[Math.round(i[0]/a.cellSize),Math.round(i[2]/a.cellSize)],seabedCorner:o.pixelAt(a.tankOrigin[0]+i[0],a.tankOrigin[2]+i[2]),seabedScale:a.cellSize/o.pixel}),this.#e.queue.writeBuffer(this.#a,0,this.#r.data),this.#n.colliders.slots.forEach((e,t)=>{let n=e?.color?k(e.color):this.#C;this.#i.set(n,t*4),this.#i[t*4+3]=+(e?.visible===!1)}),this.#e.queue.writeBuffer(this.#o,0,this.#i)}#E(e,t,n){let r=this.#y,{surfaceScale:i}=this.#b;if(r?.textures.width===e&&r.textures.height===t&&r.surfaceScale===i&&r.backdrop.color===n.color)return r;r?.textures.destroy();let a=new pt(this.#e,e,t),o=a.createView(`surface`,J,1/i),s=a.createView(`surface scratch`,J,1/i),c=a.createView(`depth`,as,1/i),l=a.createView(`thickness`,is,_o),u=a.createView(`foam`,to,2),d={buffer:this.#a},{composite:f,compositeWithoutSolids:p,smooth:m,smoothQuickly:h}=this.#f,g=([e,t])=>[{pipeline:e,bindings:N(this.#e,e,[d,o])},{pipeline:t,bindings:N(this.#e,t,[d,s])}],{ripples:_}=this.#n,v=(e,t)=>N(this.#e,e,[d,{buffer:this.#n.colliders.buffer},o,l,this.#u,this.#h.output,{buffer:this.#o},u,this.#c,n.color,n.distance,{buffer:this.#n.machinery.buffer},(_?.textures[t]??this.#s).createView(),this.#d]);return this.#y={textures:a,surfaceScale:i,backdrop:n,surface:o,scratch:s,depth:c,thickness:l,foam:u,foamBindings:this.#g.bind(o),smooth:g(m),smoothQuickly:g(h),composite:[v(f,0),v(f,1)],compositeWithoutSolids:[v(p,0),v(p,1)]},this.#y}},cs=Math.PI*(3-Math.sqrt(5)),ls=class{#e=new WeakMap;emit(e,t,n){let r=p(e.velocity);if(e.enabled===!1||r===0)return new Float32Array;let i=this.#e.get(e)??{remainder:0,emitted:0};this.#e.set(e,i);let a=r*t,o=Math.PI*e.radius**2*a/n**3+i.remainder,s=Math.floor(o);i.remainder=o-s;let c=h(e.velocity),u=h(m(c,Math.abs(c[1])<.9?[0,1,0]:[1,0,0])),f=m(u,c),g=new Float32Array(s*3);for(let t=0;t<s;t++){let n=i.emitted++,r=n*cs,o=e.radius*Math.sqrt(n*.754877666%1),p=l(d(c,(t+.5)/s*a),l(d(u,Math.cos(r)*o),d(f,Math.sin(r)*o)));g.set(l(e.position,p),t*3)}return g}},us=class{timeStep;maxFrameSeconds;#e=0;constructor(e,t){this.timeStep=e,this.maxFrameSeconds=t}get ahead(){return this.#e/this.timeStep}due(e){return Math.min(Math.max(e,0),this.maxFrameSeconds)+this.#e}advance(e){let t=this.due(e),n=Math.floor(t/this.timeStep);return this.#e=t-n*this.timeStep,n}},ds=4,fs=class{#e;#t;#n;#r=null;constructor(e,t,n){this.#e=n;let r=n.reduce((e,t)=>e+t.size,0);this.#n=Array.from({length:ds},()=>e.createBuffer({label:`${t} readback`,size:r,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST})),this.#t=[...this.#n]}record(e){if(this.#r??=this.#t.pop()??null,!this.#r)return;let t=0;for(let{buffer:n,size:r}of this.#e)e.copyBufferToBuffer(n,0,this.#r,t,r),t+=r}finish(e){let t=this.#r;t&&(this.#r=null,t.mapAsync(GPUMapMode.READ).then(()=>{let n=new Float32Array(t.getMappedRange().slice(0));t.unmap(),this.#t.push(t),e(n)},()=>void 0))}destroy(){for(let e of this.#n)e.destroy()}},ps=.15;function ms({position:e,rotation:t=x},{motion:n,time:r},i){let a=Math.min(Math.max(i-r,0),ps),o=d(n.spin,a),s=p(o);return{position:l(e,d(n.velocity,a)),rotation:s<1e-6?t:C(S(o,s*180/Math.PI),t)}}var Y=[0,0,0],hs=1.4,gs=class{buffer;#e;#t;#n;#r=Array.from({length:24},()=>null);#i=Y;#a=0;constructor(e,t){this.#e=e,this.#t=t;let n=I.size*24,{STORAGE:r,COPY_DST:i,COPY_SRC:a}=GPUBufferUsage;this.buffer=e.createBuffer({label:`colliders`,size:n,usage:r|i|a}),this.#n=new fs(e,`colliders`,[{buffer:this.buffer,size:n}])}get slots(){return this.#r.map(e=>e?.collider??null)}get count(){return this.#r.findLastIndex(e=>e!==null)+1}update(e,t){let n=new Set(e);this.#r.forEach((e,t)=>{e&&!n.has(e.collider)&&(this.#r[t]=null,this.#e.queue.writeBuffer(this.buffer,t*I.size,ec))});let r=new Set(this.#r.map(e=>e?.collider));for(let e of n){if(r.has(e))continue;let t=this.#r.indexOf(null);if(t===-1)break;let{position:n,rotation:i=x}=e;this.#r[t]={collider:e,position:n,rotation:i,startPosition:n,startRotation:i,force:e.force??Y,torque:e.torque??Y,lift:0,tilt:x,moving:!1,velocity:Y,spin:Y,changedAt:0,seen:null},this.#l(t,[0,0,0],[0,0,0])}this.#r.forEach((e,n)=>{e&&(this.#o(e,n,t),this.#s(e,n))})}set drift(e){this.#i=e}jump(e){this.#i=e,this.#r.forEach((e,t)=>this.#l(t,Y,Y))}reset(){this.#r.forEach((e,t)=>{e?.collider.density!==void 0&&(e.collider.position=e.position=e.startPosition,e.collider.rotation=e.rotation=e.startRotation,e.lift=0,e.tilt=x,this.#l(t,[0,0,0],[0,0,0]))})}recordRead(e){this.#r.some(e=>e?.collider.density!==void 0)&&this.#n.record(e)}finishRead(e){let t=this.#i,n=++this.#a;this.#n.finish(r=>this.#u(r,{drift:t,read:n,time:e}))}poseAt(e,t){let n=this.#r.find(t=>t?.collider===e);return!n?.seen||e.position!==n.position?null:ms(e,n.seen,t)}destroy(){this.buffer.destroy(),this.#n.destroy()}#o(e,t,n){let{position:r,rotation:i=x,density:a}=e.collider,o=r!==e.position||i!==e.rotation;if(!o&&!e.moving)return;let{cellSize:s,timeStep:c}=this.#t,l=u(r,e.position),f=p(l)*c>hs*s*n,m=a===void 0&&o&&!f&&n>0;m?(e.velocity=d(l,1/n),e.spin=function(e,t,n){if(n<=0)return[0,0,0];let[r,i,a,o]=t,[s,c,l,u]=[-e[0],-e[1],-e[2],e[3]],d=o*s+r*u+i*l-a*c,f=o*c-r*l+i*u+a*s,p=o*l+r*c-i*s+a*u,m=o*u-r*s-i*c-a*l,h=Math.hypot(d,f,p);if(h<1e-9)return[0,0,0];let g=2*Math.atan2(h,Math.abs(m))*Math.sign(m||1)/h/n;return[d*g,f*g,p*g]}(e.rotation,i,n)):(a===void 0||f||!e.moving)&&(e.velocity=e.spin=Y);let{velocity:h,spin:g}=e;e.position=r,e.rotation=i,e.moving=m,this.#l(t,h,g)}#s(e,t){let{force:n=Y,torque:r=Y}=e.collider;if(n===e.force&&r===e.torque)return;e.force=n,e.torque=r;let{offsets:i,size:a}=I,o=new A(I);o.set(0,this.#c(e)),this.#e.queue.writeBuffer(this.buffer,t*a+i.push,o.data,i.push,i.lift-i.push)}#c({force:e,torque:t}){let n=ei(this.#t);return{push:d(e,n),twist:d(t,n/this.#t.cellSize)}}#l(e,t,n){var r;let i=this.#r[e];if(!i)return;i.changedAt=this.#a,i.seen=null;let{collider:a}=i;a.motion&&={velocity:t,spin:n};let o=C(w(i.tilt),i.rotation),s=u(i.position,[0,i.lift,0]),{cellSize:c,timeStep:f,tankOrigin:m}=this.#t,h=d(nn(a),1/c),g=function(e){let{density:t}=e;if(t===void 0)return null;if(!(t>0))throw new E(`invalid-option`,`density must be greater than 0`);if(e.shape===`sphere`){let n=4/3*t*Math.PI*e.radius**3,r=.4*n*e.radius**2;return{mass:n,inertia:[r,r,r]}}let[n,r,i]=e.size,a=t*n*r*i*(e.shape===`boat`?gt[_t(e)]:1);return{mass:a,inertia:[a*(r*r+i*i)/12,a*(n*n+i*i)/12,a*(n*n+r*r)/12]}}(a),_=_r(this.#t),v=e=>_*c**2/e,y=new A(I);y.set(0,{center:d(u(s,l(m,this.#i)),1/c),shape:(r=a).shape===`boat`?ht[_t(r)]:r.shape===`box`&&r.hollow?ht.container:ht[r.shape],extent:h,radius:p(h),velocity:d(t,f/c),lastVelocity:d(t,f/c),inverseMass:g?_/g.mass:0,angularVelocity:d(n,f),steady:this.#t.sea?Math.min(Math.max(Number(a.steady??0),0),1):0,keelGap:a.shape===`boat`&&this.#t.sea?(a.keelGap??0)/c:0,rotation:o,ballast:d(function(e){if(e.ballast)return e.ballast;if(e.shape!==`boat`)return[0,0,0];let[t,n]=nn(e);return[-rn.aft*t,-rn.depth*n,0]}(a),1/c),inverseInertia:g?g.inertia.map(v):Y,...this.#c(i)}),this.#e.queue.writeBuffer(this.buffer,e*I.size,y.data)}#u(e,{drift:t,read:n,time:r}){let{cellSize:i,timeStep:a}=this.#t,o=l(this.#t.tankOrigin,t),{offsets:s,size:c}=I;this.#r.forEach((t,u)=>{if(t?.collider.density===void 0||t.changedAt>=n||t.collider.position!==t.position)return;let f=u*c/4,m=t=>e[f+t/4],{center:h,rotation:g,lift:_,rise:v}=s,y=e=>[m(e),m(e+4),m(e+8)],b=_s(y(_)),w=p(b);t.lift=m(_)*i,t.tilt=w>0?S(b,w*180/Math.PI):x,t.collider.position=t.position=[m(h)*i+o[0],m(h+4)*i+o[1]+t.lift,m(h+8)*i+o[2]],t.collider.rotation=t.rotation=C(t.tilt,[...y(g),m(g+12)]);let{velocity:T,angularVelocity:E}=s;t.collider.motion={velocity:d(l(y(T),[0,m(v),0]),i/a),spin:d(l(y(E),_s(y(v))),1/a)},t.seen={motion:t.collider.motion,time:r}})}},_s=([,e,t])=>[-t,0,e],ec=new ArrayBuffer(I.size),tc=`// Like shift-particles.wgsl, for solids.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> colliders: array<Collider, MAX_COLLIDERS>;

@compute @workgroup_size(MAX_COLLIDERS)
fn main(@builtin(global_invocation_id) id: vec3u) {
  colliders[id.x].center -= vec3f(params.shift);
}
`,nc=`// Like shift-particles.wgsl, for foam.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> foam: array<FoamParticle>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < arrayLength(&foam)) {
    foam[id.x].position -= vec3f(params.shift);
  }
}
`,rc=`// The tank moved through an endless sea: everything that stays in place gets a new position in it.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> particles: array<ParticleRow>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < params.particleCount) {
    placeParticle(id.x, particlePosition(id.x) - vec3f(params.shift));
  }
}
`,ic=`// The sea stays where it is in memory. Only the part that just came into the tank starts out flat.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> heights: array<SeaHeight>;
@group(0) @binding(2) var<storage, read_write> flows: array<vec2f>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&heights)) {
    return;
  }
  let before = seaCell(id.x) + params.shift.xz;
  if (any(before < vec2i(0)) || any(before >= seaSize())) {
    heights[id.x].value = 0.0;
    heights[id.x].rate = 0.0;
    flows[id.x] = vec2f(0.0);
  }
}
`,ac=16,oc=class{#e;#t;#n;#r;constructor(e,t,n){let{params:r,particles:i,format:a,colliders:o,foam:s,sea:c}=n;this.#e=t,this.#t=s.size/F.size,this.#n=t.worldSize[0]*t.worldSize[2],this.#r={particles:V(e,`shift particles`,[a.wgsl,a.storeWgsl,rc],[r,i]),foam:V(e,`shift foam`,[F.wgsl,nc],[r,s]),colliders:V(e,`shift colliders`,[L,tc],[r,o]),sea:V(e,`shift sea`,[B,G,ic],[r,c.heights,c.flows])}}shiftTowards([e,t]){let{cellSize:n}=this.#e,r=e=>Math.trunc(e/n/ac)*ac;return[r(e),r(t)]}record(e,t){H(e,this.#r.particles,t),H(e,this.#r.foam,this.#t),H(e,this.#r.colliders),H(e,this.#r.sea,this.#n)}};function sc([e,t],n){let r=(e,t)=>(e%t+t)%t;return[r(e,n[0]),r(t,n[2])]}var cc=n(`Particle`,{position:`vec3f`,density:`f32`,velocity:`vec3f`,id:`u32`,affine:`mat3x3f`,twist:`mat3x3f`}),lc=(e,t,n)=>`
${cc.wgsl}
alias ParticleRow = vec4u;
// From one row of a particle to the next.
const ROW = ${t}u;
const PARTICLE_ROWS = ${e}u;
const HAS_TWIST = ${n};
const TWIST_ROW = ROW * (PARTICLE_ROWS - 1u);
fn particlePosition(index: u32) -> vec3f { return bitcast<vec3f>(particles[index].xyz); }
fn particleVelocity(index: u32) -> vec3f { return bitcast<vec3f>(particles[ROW + index].xyz); }
fn particleId(index: u32) -> u32 { return particles[ROW + index].w; }
// Has no place in the water right now, because there is land. See move-window.wgsl.
fn isParked(index: u32) -> bool { return particlePosition(index).y < 0.0; }
// The largest number, and the others relative to it in 8 bits. That is enough for a small correction.
fn loadTwist(index: u32) -> mat3x3f {
  if (!HAS_TWIST) {
    return mat3x3f();
  }
  let packed = particles[TWIST_ROW + index];
  return bitcast<f32>(packed.w) * mat3x3f(
    unpack4x8snorm(packed.x).xyz,
    unpack4x8snorm(packed.y).xyz,
    unpack4x8snorm(packed.z).xyz,
  );
}
`,uc=`
fn storeTwist(index: u32, twist: mat3x3f) {
  if (!HAS_TWIST) {
    return;
  }
  let sizes = max(max(abs(twist[0]), abs(twist[1])), abs(twist[2]));
  let largest = max(max(sizes.x, sizes.y), max(sizes.z, 1e-12));
  particles[TWIST_ROW + index] = vec4u(
    pack4x8snorm(vec4f(twist[0] / largest, 0.0)),
    pack4x8snorm(vec4f(twist[1] / largest, 0.0)),
    pack4x8snorm(vec4f(twist[2] / largest, 0.0)),
    bitcast<u32>(largest),
  );
}
fn placeParticle(index: u32, position: vec3f) {
  let bits = bitcast<vec3u>(position);
  particles[index].x = bits.x;
  particles[index].y = bits.y;
  particles[index].z = bits.z;
}
fn storeVelocity(index: u32, velocity: vec3f) {
  let bits = bitcast<vec3u>(velocity);
  particles[ROW + index].x = bits.x;
  particles[ROW + index].y = bits.y;
  particles[ROW + index].z = bits.z;
}
`,dc=(e,t)=>({rows:t?6:5,capacity:e,densityAtRest:new Uint32Array(new Float32Array([4]).buffer)[0],readDensity:e=>new Float32Array(new Uint32Array([e]).buffer)[0],wgsl:`${lc(t?6:5,e,t)}
fn particleDensity(index: u32) -> f32 { return bitcast<f32>(particles[index].w); }
fn loadParticle(index: u32) -> Particle {
  let affine = mat3x3f(
    bitcast<vec3f>(particles[2u * ROW + index].xyz),
    bitcast<vec3f>(particles[3u * ROW + index].xyz),
    bitcast<vec3f>(particles[4u * ROW + index].xyz),
  );
  return Particle(
    particlePosition(index),
    particleDensity(index),
    particleVelocity(index),
    particleId(index),
    affine,
    loadTwist(index),
  );
}
`,storeWgsl:`${uc}
fn storeParticle(index: u32, item: Particle) {
  particles[index] = bitcast<vec4u>(vec4f(item.position, item.density));
  storeVelocity(index, item.velocity);
  storeTwist(index, item.twist);
  particles[2u * ROW + index] = bitcast<vec4u>(vec4f(item.affine[0], 0.0));
  particles[3u * ROW + index] = bitcast<vec4u>(vec4f(item.affine[1], 0.0));
  particles[4u * ROW + index] = bitcast<vec4u>(vec4f(item.affine[2], 0.0));
}
`}),fc=(e,t)=>({rows:t?4:3,capacity:e,densityAtRest:0,readDensity:e=>4+new Float16Array(new Uint32Array([e]).buffer)[0],wgsl:`${lc(t?4:3,e,t)}
// Gradients are tiny, and 16 bit floats lose precision close to zero.
const GRADIENT_SCALE = 1024.0;
// For the same reason the density is counted from the one at rest. Rounding it would push still water around.
const REST = 4.0;
fn particleDensity(index: u32) -> f32 { return REST + unpack2x16float(particles[index].w).x; }
fn loadParticle(index: u32) -> Particle {
  let first = unpack2x16float(particles[index].w);
  let packed = particles[2u * ROW + index];
  let a = unpack2x16float(packed.x);
  let b = unpack2x16float(packed.y);
  let c = unpack2x16float(packed.z);
  let d = unpack2x16float(packed.w);
  let affine = mat3x3f(first.y, a.x, a.y, b.x, b.y, c.x, c.y, d.x, d.y) * (1.0 / GRADIENT_SCALE);
  return Particle(
    particlePosition(index),
    REST + first.x,
    particleVelocity(index),
    particleId(index),
    affine,
    loadTwist(index),
  );
}
`,storeWgsl:`${uc}
fn storeParticle(index: u32, item: Particle) {
  let m = item.affine * GRADIENT_SCALE;
  let densityAndGradient = pack2x16float(vec2f(item.density - REST, m[0].x));
  particles[index] = vec4u(bitcast<vec3u>(item.position), densityAndGradient);
  storeVelocity(index, item.velocity);
  storeTwist(index, item.twist);
  particles[2u * ROW + index] = vec4u(
    pack2x16float(m[0].yz),
    pack2x16float(m[1].xy),
    pack2x16float(vec2f(m[1].z, m[2].x)),
    pack2x16float(m[2].yz),
  );
}
`});function pc(e,t,n=!1){return e?fc(t,n):dc(t,n)}function mc({rows:e,capacity:t}){return e*t*16}var hc=`// Velocity and height of the water at its surface, for every column of the grid.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> grid: array<vec4f>;
// x and z are velocity. y is what falls onto the surface: the square of its speed times the share
// of a cell that is full of it, which is the momentum that it brings. w is the height in cells above the floor of the tank, or 0 without water.
@group(0) @binding(2) var<storage, read_write> surfaceFlow: array<vec4f>;

// Cells above the surface in which falling water counts. What is right above it is part of the surface.
const FALLING = vec2u(1u, 3u);
// Cells that it has to fall at least. Still water never quite stands still.
const LEAST_FALL = 1.0;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&surfaceFlow)) {
    return;
  }
  let size = params.gridSize;
  let column = vec2u(id.x % size.x, id.x / size.x);
  var found = vec4f(0.0);
  for (var i = 1u; i <= size.y; i++) {
    let y = size.y - i;
    let value = grid[cellIndex(vec3u(column.x, y, column.y))];
    // Less than half full is spray.
    if (value.w > 0.5 * params.restDensity) {
      var falling = 0.0;
      for (var above = y + FALLING.x; above <= min(y + FALLING.y, size.y - 1u); above++) {
        let spray = grid[cellIndex(vec3u(column.x, above, column.y))];
        let speed = max(-spray.y, 0.0);
        let real = max(speed * speed + 2.0 * LEAST_FALL * params.gravity.y, 0.0);
        falling = max(falling, real * spray.w / params.restDensity);
      }
      found = vec4f(value.x, falling, value.z, f32(y) + 0.5);
      break;
    }
  }
  surfaceFlow[id.x] = found;
}
`,gc=`// Waves too short for the grid, as heights on top of the surface of the particles.
//
// The water carries them along, and they spread by the wave equation. Three things start them: a hull that
// pushes water aside faster than the grid shows, eddies smaller than a cell, which lift and lower the
// surface where the flow shears, and drops that fall back in. Eddies and drops cannot be known one by one,
// only how strong they are.
//
// The picture wraps around like the grid, so nothing has to move when the window does.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> surfaceFlow: array<vec4f>;
@group(0) @binding(2) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;
// Height and its change per second in cells, then the slope along x and z.
@group(0) @binding(3) var before: texture_2d<f32>;
@group(0) @binding(4) var wrapping: sampler;
@group(0) @binding(5) var after: texture_storage_2d<rgba16float, write>;

// Length of the waves that are typical for it, in cells.
const WAVE_LENGTH = 1.5;
// Seconds until they are gone, mostly because longer waves in the particles tear them apart.
const LASTING_SECONDS = 1.8;
// Share of the change that spreads to the next texels per step. Takes out what is too short to draw.
const SMOOTHING = 0.06;
// The most of a texel that a wave may cross in a step.
const MOST_STABLE = 0.5;
// Cells around a hull in which it lifts the water, and how high for every cell that it moves.
const HULL_REACH = 0.8;
const HULL_LIFT = 0.35;
// Speed of small eddies for every bit of shear, and the share of the wave speed from which they lift the
// surface as fast as they turn. Weight holds it down against slower ones, by the square of their speed.
const EDDIES = 0.8;
const STRONG_EDDY = 0.2;
// Texels that an eddy covers.
const EDDY_SIZE = 3.0;
// Cells of water below the surface that a drop has to push down.
const HIT_DEPTH = 0.4;
// Steeper ones would break.
const HIGHEST = 0.2;
// Cells at the open sides of the window in which they fade out.
const FADE = 6.0;

fn flowAtCell(cell: vec2i) -> vec4f {
  let low = params.windowOrigin.xz;
  let inside = clamp(cell, low, low + vec2i(params.gridSize.xz) - 1);
  let stored = storedCell(vec3i(inside.x, 0, inside.y));
  return surfaceFlow[stored.x + params.gridSize.x * stored.z];
}

fn flowAt(position: vec2f) -> vec4f {
  let corner = floor(position - 0.5);
  let f = position - 0.5 - corner;
  let cell = vec2i(corner);
  return mix(
    mix(flowAtCell(cell), flowAtCell(cell + vec2i(1, 0)), f.x),
    mix(flowAtCell(cell + vec2i(0, 1)), flowAtCell(cell + vec2i(1, 1)), f.x),
    f.y,
  );
}

// Stays inside the window, so that waves come back from the walls of a tank.
fn sampleAt(position: vec2f) -> vec2f {
  let half = 0.5 * vec2f(params.gridSize.xz) / vec2f(textureDimensions(before));
  let low = vec2f(params.windowOrigin.xz) + half;
  let inside = clamp(position, low, low + vec2f(params.gridSize.xz) - 2.0 * half);
  let place = (inside + vec2f(params.gridOffset.xz)) / vec2f(params.gridSize.xz);
  return textureSampleLevel(before, wrapping, place, 0.0).xy;
}

// Catmull-Rom from nine samples. Straight lines between texels would flatten short waves within a few
// frames of being carried along.
fn sampleSharply(position: vec2f, texel: vec2f) -> vec2f {
  let place = position / texel;
  let middle = floor(place - 0.5) + 0.5;
  let f = place - middle;
  let w0 = f * (-0.5 + f * (1.0 - 0.5 * f));
  let w1 = 1.0 + f * f * (-2.5 + 1.5 * f);
  let w2 = f * (0.5 + f * (2.0 - 1.5 * f));
  let w3 = f * f * (-0.5 + 0.5 * f);
  let w12 = w1 + w2;
  let places = array(middle - 1.0, middle + w2 / w12, middle + 2.0);
  let weights = array(w0, w12, w3);
  var sum = vec2f(0.0);
  for (var i = 0; i < 9; i++) {
    let x = i % 3;
    let z = i / 3;
    sum += weights[x].x * weights[z].y * sampleAt(vec2f(places[x].x, places[z].y) * texel);
  }
  return sum;
}

fn random(place: vec2i) -> f32 {
  var h = (u32(place.x) * 0x9E3779B1u) ^ (u32(place.y) * 0x85EBCA77u) ^ (params.frame * 0xC2B2AE3Du);
  h = (h ^ (h >> 15u)) * 0x2C1B3C6Du;
  h = (h ^ (h >> 12u)) * 0x297A2D39u;
  return f32((h ^ (h >> 15u)) & 0xffffu) / 32767.5 - 1.0;
}

fn eddyAt(texel: vec2f) -> f32 {
  let corner = floor(texel / EDDY_SIZE);
  let f = smoothstep(vec2f(0.0), vec2f(1.0), texel / EDDY_SIZE - corner);
  let cell = vec2i(corner);
  return mix(
    mix(random(cell), random(cell + vec2i(1, 0)), f.x),
    mix(random(cell + vec2i(0, 1)), random(cell + vec2i(1, 1)), f.x),
    f.y,
  );
}

// How far hulls lift the water next to them in this frame. Negative inside of one.
fn hullLift(point: vec3f, flow: vec3f) -> f32 {
  var lift = 0.0;
  for (var i = 0u; i < params.colliderCount; i++) {
    if (colliders[i].shape == SHAPE_NONE ||
      distance(point, colliders[i].center) > colliders[i].radius + HULL_REACH) {
      continue;
    }
    let collider = loadCollider(i);
    let hull = colliderSurface(collider, point);
    if (hull.distance < 0.0) {
      return -1.0;
    }
    let speed = dot(colliderVelocityAt(collider, point).xz - flow.xz, hull.normal.xz);
    lift += abs(speed) * max(1.0 - hull.distance / HULL_REACH, 0.0);
  }
  return HULL_LIFT * lift * f32(params.substeps);
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let size = textureDimensions(before);
  if (any(id.xy >= size)) {
    return;
  }
  // In cells of the tank, like everything else.
  let texel = vec2f(params.gridSize.xz) / vec2f(size);
  let detail = size.x / params.gridSize.x;
  let stored = id.xy / detail;
  let cell = cellAt(cellIndex(vec3u(stored.x, 0u, stored.y))).xz;
  let place = vec2f(cell) + (vec2f(id.xy % detail) + 0.5) * texel;
  let flow = flowAt(place);
  if (flowAtCell(cell).w == 0.0 || !wasInside(cell)) {
    textureStore(after, id.xy, vec4f(0.0));
    return;
  }

  let elapsed = f32(params.substeps) * params.timeStep;
  let origin = place - flow.xz * f32(params.substeps);
  let here = sampleSharply(origin, texel);
  let west = sampleAt(origin - vec2f(texel.x, 0.0));
  let east = sampleAt(origin + vec2f(texel.x, 0.0));
  let north = sampleAt(origin - vec2f(0.0, texel.y));
  let south = sampleAt(origin + vec2f(0.0, texel.y));
  let around = 0.25 * (west + east + north + south) - here;

  // Speed of waves of that length in deep water, in cells per second.
  let gravity = -params.gravity.y / (params.timeStep * params.timeStep);
  let speed = sqrt(max(gravity, 0.0) * WAVE_LENGTH / 6.2832);
  let crossed = min(speed * elapsed / texel.x, MOST_STABLE);
  var height = here.x + SMOOTHING * around.x;
  var rate = here.y + SMOOTHING * around.y + 4.0 * crossed * crossed / elapsed * around.x;

  let shearX = flowAt(place + vec2f(1.0, 0.0)) - flowAt(place - vec2f(1.0, 0.0));
  let shearZ = flowAt(place + vec2f(0.0, 1.0)) - flowAt(place - vec2f(0.0, 1.0));
  // In cells per second.
  let eddies = EDDIES * 0.5 * length(vec4f(shearX.xz, shearZ.xz)) / params.timeStep;
  height += eddies * min(eddies / (STRONG_EDDY * speed), 1.0) * elapsed * eddyAt(vec2f(id.xy));

  // Drops give what they fall with to the water that they hit. What they push down comes up next to it, so all
  // of it together does not change the level.
  let share = eddyAt(vec2f(id.xy) + 0.5 * EDDY_SIZE);
  rate -= share * flow.y * f32(params.substeps) / params.timeStep / HIT_DEPTH;

  let lift = hullLift(vec3f(place.x, flow.w, place.y), flow.xyz);
  if (lift < 0.0) {
    textureStore(after, id.xy, vec4f(0.0));
    return;
  }
  height += lift;
  height += rate * elapsed;

  let sides = select(vec4f(FADE), sideDistances(place, params.windowOrigin), params.openSides == vec4f(1.0));
  let toEdge = min(min(sides.x, sides.y), min(sides.z, sides.w));
  let kept = exp(-elapsed / LASTING_SECONDS) * smoothstep(0.0, FADE, toEdge);
  // Of the last step, which nobody can see.
  let slope = vec2f(east.x - west.x, south.x - north.x) / (2.0 * texel);
  height = clamp(height * kept, -HIGHEST, HIGHEST);
  textureStore(after, id.xy, vec4f(height, clamp(rate * kept, -10.0, 10.0), slope));
}

// Cells that just came into the window still have the waves of those that left.
fn wasInside(cell: vec2i) -> bool {
  let place = cell - params.previousOrigin.xz;
  return all(place >= vec2i(0)) && all(place < vec2i(params.gridSize.xz));
}
`,_c=8,el=class{#e;#t;#n;#r;#i;#a;#o=0;constructor(e,{gridSize:t},n){this.#e=e;let[r,,i]=t;this.#a=r*i;let a=()=>e.createTexture({label:`ripples`,size:[r*n.detail,i*n.detail],format:`rgba16float`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.COPY_SRC});this.#t=[a(),a()],this.#n=e.createBuffer({label:`surface flow`,size:this.#a*16,usage:GPUBufferUsage.STORAGE}),this.#r=V(e,`find flow`,[B,hc],[n.params,n.grid,this.#n]);let o=ri(e,`move ripples`,[L,R,B,gc]),s=e.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`repeat`,addressModeV:`repeat`}),[c,l]=this.#t.map(e=>e.createView()),u=(t,r)=>ii(e,o,[n.params,this.#n,n.colliders,t,s,r]);this.#i=[u(c,l),u(l,c)]}get current(){return this.#o}get textures(){return this.#t}step(e){H(e,this.#r,this.#a);let{pipeline:t,bindings:n}=this.#i[this.#o],{width:r,height:i}=this.#t[0];e.setPipeline(t.handle),e.setBindGroup(0,n.handle),e.dispatchWorkgroups(Math.ceil(r/_c),Math.ceil(i/_c)),this.#o=+(this.#o===0)}clear(){for(let e of this.#t){let{width:t,height:n}=e,r=t*8;this.#e.queue.writeTexture({texture:e},new Uint8Array(r*n),{bytesPerRow:r},[t,n])}}destroy(){for(let e of this.#t)e.destroy();this.#n.destroy()}},tl=`// The way back: replaces every value by the sum of all values before it. \`sums\` already holds that
// for the start of each block.

@group(0) @binding(0) var<storage, read_write> values: array<u32>;
@group(0) @binding(1) var<storage, read> sums: array<u32>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&sums)) {
    return;
  }
  var sum = sums[id.x];
  let start = id.x * BLOCK_SIZE;
  let end = min(start + BLOCK_SIZE, arrayLength(&values));
  for (var i = start; i < end; i++) {
    let value = values[i];
    values[i] = sum;
    sum += value;
  }
}
`,nl=`// One level of a prefix sum: adds up every block of values.

@group(0) @binding(0) var<storage, read> values: array<u32>;
@group(0) @binding(1) var<storage, read_write> sums: array<u32>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&sums)) {
    return;
  }
  var sum = 0u;
  let start = id.x * BLOCK_SIZE;
  let end = min(start + BLOCK_SIZE, arrayLength(&values));
  for (var i = start; i < end; i++) {
    sum += values[i];
  }
  sums[id.x] = sum;
}
`,rl=64,il=class{#e=[];#t=[];constructor(e,t,n){let r=[],i=[],a=`const BLOCK_SIZE = ${rl}u;
`,o=t,s=n;do{s=Math.ceil(s/rl);let t=e.createBuffer({label:`prefix sums`,size:s*4,usage:GPUBufferUsage.STORAGE});if(this.#e.push(t),s>1){let n=V(e,`sum blocks`,[a,nl],[o,t]);r.push({stage:n,blocks:s})}let n=V(e,`spread sums`,[a,tl],[o,t]);i.unshift({stage:n,blocks:s}),o=t}while(s>1);this.#t=[...r,...i]}run(e){for(let{stage:t,blocks:n}of this.#t)H(e,t,n)}destroy(){for(let e of this.#e)e.destroy()}},al=`// Counts the particles with each sort key.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> particles: array<ParticleRow>;
@group(0) @binding(2) var<storage, read_write> counts: array<atomic<u32>>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= params.particleCount) {
    return;
  }
  atomicAdd(&counts[sortKey(particlePosition(id.x))], 1u);
}
`,ol=`// Copies every particle to its place among the sorted ones. Copies whole rows, so it does not matter
// how particles are stored.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> particles: array<ParticleRow>;
@group(0) @binding(2) var<storage, read_write> sorted: array<ParticleRow>;
// The next free place for a particle with each sort key.
@group(0) @binding(3) var<storage, read_write> places: array<atomic<u32>>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= params.particleCount) {
    return;
  }
  let place = atomicAdd(&places[sortKey(particlePosition(id.x))], 1u);
  for (var row = 0u; row < PARTICLE_ROWS; row++) {
    sorted[row * ROW + place] = particles[row * ROW + id.x];
  }
}
`,sl=`// Sorts into blocks of 4 x 4 x 4 cells, and inside of those into 4 bars along x. The 64 particles of a
// workgroup fill about one bar, which is what particles-to-grid.wgsl needs. Most of them start halfway
// through one, so each bar begins next to where the last one ended.
fn sortKey(position: vec3f) -> u32 {
  let blocks = (params.gridSize + 3u) / 4u;
  if (position.y < 0.0) {
    // Parked ones go last, out of the way of the others.
    return 64u * blocks.x * blocks.y * blocks.z - 1u;
  }
  // Counted from the corner of the window. A particle that the window left behind comes in on the other
  // side, see move-window.wgsl.
  let size = vec3i(params.gridSize);
  let cell = vec3u((vec3i(floor(position)) - params.windowOrigin + size) % size);
  let block = cell / 4u;
  let inside = cell % 4u;
  let half = inside.yz / 2u;
  let rest = inside.yz % 2u;
  let bar = 2u * half.y + (half.x ^ half.y);
  return 64u * (block.x + blocks.x * (block.y + blocks.y * block.z)) +
    16u * bar + 4u * inside.x + 2u * rest.y + rest.x;
}
`,cl=4,ll=class{#e;#t;#n;#r;#i;#a;#o;constructor(e,{params:t,particles:n,format:r,gridSize:i}){let{STORAGE:a,COPY_DST:o,COPY_SRC:s}=GPUBufferUsage,c=i.reduce((e,t)=>e*Math.ceil(t/cl)*cl,1);this.#e=n,this.#r=r,this.#t=e.createBuffer({label:`sorted particles`,size:n.size,usage:a|s}),this.#n=e.createBuffer({label:`particles per key`,size:c*4,usage:a|o}),this.#i=V(e,`count particles`,[B,sl,r.wgsl,al],[t,n,this.#n]),this.#a=new il(e,this.#n,c),this.#o=V(e,`scatter particles`,[B,sl,r.wgsl,ol],[t,n,this.#t,this.#n])}record(e,t){e.clearBuffer(this.#n);let n=e.beginComputePass({label:`sort particles`});H(n,this.#i,t),this.#a.run(n),H(n,this.#o,t),n.end();let{rows:r,capacity:i}=this.#r;for(let n=0;n<r;n++){let r=n*i*16,a=t*16;e.copyBufferToBuffer(this.#t,r,this.#e,r,a)}}destroy(){this.#t.destroy(),this.#n.destroy(),this.#a.destroy()}},ul=`// What sum-columns.wgsl hands to sea-columns.wgsl.
struct ColumnSum {
  // Along x and z.
  momentum: vec2f,
  mass: f32,
  // How much mass there would be in still water, in cells.
  still: f32,
  unrest: f32,
  // \`UNKNOWN\` for a column that just came into the window, or where a solid is in the way.
  rest: f32,
}

const UNKNOWN = 1e6;
`,X=`// Reads what sea-columns.wgsl measured.
fn columnAt(cell: vec2i, origin: vec3i) -> Column {
  if (!isInWindow(cell, origin)) {
    return Column(0.0, 0.0, 0.0, 0.0, 0.0);
  }
  let index = columnIndex(cell);
  return columns[index];
}
`,dl=`// Parked particles come up in the inlets if water is missing, and others are parked if there is too
// much. See plan-tide.wgsl.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> particles: array<ParticleRow>;
@group(0) @binding(2) var<storage, read> columns: array<Column>;
@group(0) @binding(3) var<storage, read_write> tide: Tide;
@group(0) @binding(4) var<storage, read> inlets: array<u32>;

fn hashOf(value: u32) -> u32 {
  var hash = value * 747796405u + 2891336453u;
  hash = ((hash >> ((hash >> 28u) + 4u)) ^ hash) * 277803737u;
  return (hash >> 22u) ^ hash;
}

// Neighbours in memory are neighbours in the water, so only a few of them may leave. Otherwise the first
// ones would all come from the same corner.
const SHARE_THAT_MAY_LEAVE = 0.02;

fn park(index: u32, chance: u32) {
  let position = particlePosition(index);
  if (position.y < params.waterDepth - 0.5 ||
    f32(chance >> 8u) / 16777216.0 > SHARE_THAT_MAY_LEAVE ||
    inlets[columnIndex(vec2i(floor(position.xz)))] == 0u ||
    atomicAdd(&tide.missing, 1) >= 0) {
    return;
  }
  var particle = loadParticle(index);
  particle.position.y = -params.waterDepth * f32(hashOf(index) >> 8u) / 16777216.0 - 0.01;
  particle.velocity = vec3f(0.0);
  particle.affine = mat3x3f();
  storeParticle(index, particle);
}

fn bringUp(index: u32, chance: u32) {
  let column = chance % arrayLength(&columns);
  if (inlets[column] == 0u || atomicSub(&tide.missing, 1) <= 0) {
    return;
  }
  let stored = vec3u(column % params.gridSize.x, 0u, column / params.gridSize.x);
  let cell = vec2f(cellAt(cellIndex(stored)).xz);
  let across = vec3f(vec3u(chance >> 8u, chance >> 16u, chance >> 24u) & vec3u(0xffu)) / 256.0;
  var particle = loadParticle(index);
  particle.position = vec3f(
    cell.x + across.x,
    params.waterDepth + min(columns[column].height + columns[column].rest, 0.0) + 0.5 * across.y - 0.25,
    cell.y + across.z,
  );
  particle.velocity = vec3f(0.0);
  particle.affine = mat3x3f();
  particle.density = params.restDensity;
  storeParticle(index, particle);
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let missing = atomicLoad(&tide.missing);
  if (id.x >= params.particleCount || missing == 0) {
    return;
  }
  // Different ones every frame.
  let chance = hashOf(id.x + tide.frame * 7919u);
  if (missing < 0 && !isParked(id.x)) {
    park(id.x, chance);
  } else if (missing > 0 && isParked(id.x)) {
    bringUp(id.x, chance);
  }
}
`,fl=`// Adds up the level of the particles along the open sides of the window, away from everything that
// would disturb it.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> columns: array<Column>;
@group(0) @binding(2) var<storage, read> beds: array<vec2f>;
@group(0) @binding(3) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;
@group(0) @binding(4) var<storage, read_write> tide: Tide;
// 1 for each column where the tide comes in and goes out.
@group(0) @binding(5) var<storage, read_write> inlets: array<u32>;

// In cells. Less water than this is a beach, where the level says little.
const DEEP_ENOUGH = 1.5;
// Cells. Closer to a wall or a hull, the level says how much room there is and not how much water.
const ROOM = 3;

fn isOpenWater(cell: vec2i) -> bool {
  for (var i = 0; i < (2 * ROOM + 1) * (2 * ROOM + 1); i++) {
    let other = cell + vec2i(i % (2 * ROOM + 1), i / (2 * ROOM + 1)) - ROOM;
    if (params.waterDepth - beds[seaIndex(other)].x <= DEEP_ENOUGH) {
      return false;
    }
  }
  let place = vec2f(cell) + 0.5;
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
    if (colliders[i].shape != SHAPE_NONE &&
      distance(place, colliders[i].center.xz) < colliders[i].radius + f32(ROOM)) {
      return false;
    }
  }
  return true;
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&columns)) {
    return;
  }
  let stored = vec3u(id.x % params.gridSize.x, 0u, id.x / params.gridSize.x);
  let cell = cellAt(cellIndex(stored)).xz;
  let sides = sideDistances(vec2f(cell) + 0.5, params.windowOrigin);
  let open = select(vec4f(1e6), sides, params.openSides == vec4f(1.0));
  let toEdge = min(min(open.x, open.y), min(open.z, open.w));
  let isInlet = toEdge < params.edgeWidth && isOpenWater(cell);
  inlets[id.x] = u32(isInlet);
  if (isInlet) {
    atomicAdd(&tide.sum, i32(round((columns[id.x].height + columns[id.x].rest) * TIDE_SCALE)));
    atomicAdd(&tide.columns, 1);
  }
}
`,pl=`// After the window moved: particles that it left behind come in on the other side, as still water.
//
// Together they always stand for a sea without any land. Those that would be inside of it, or inside of
// a hull, are parked: they keep their place, but with the height below zero, and every other stage
// leaves them out. That way nothing has to be added or removed when a coast or a boat comes into the
// window.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> particles: array<ParticleRow>;
@group(0) @binding(2) var<storage, read> beds: array<vec2f>;
@group(0) @binding(3) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;
// How many have come in since the window moved. Cleared before every move.
@group(0) @binding(4) var<storage, read_write> arrivals: atomic<u32>;

// Whether a solid takes up this place. Water put there would burst out of a hull and never leave a hold.
fn isTaken(position: vec3f) -> bool {
  for (var i = 0u; i < params.colliderCount; i++) {
    let shape = colliders[i].shape;
    if (shape == SHAPE_NONE || distance(position, colliders[i].center) > colliders[i].radius) {
      continue;
    }
    if (shape == SHAPE_CONTAINER || shape == SHAPE_BUCKET) {
      let local = unrotate(colliders[i].rotation, position - colliders[i].center);
      if (all(abs(local) < colliders[i].extent)) {
        return true;
      }
    } else if (colliderSurface(loadCollider(i), position).distance < 0.0) {
      return true;
    }
  }
  return false;
}

// From 0 to 1.
fn randomFrom(position: vec3f) -> f32 {
  let bits = bitcast<vec3u>(position);
  var hash = (bits.x ^ (bits.y * 1664525u) ^ (bits.z * 22695477u)) * 747796405u;
  hash = (hash ^ (hash >> 15u)) * 2891336453u;
  return f32(hash >> 8u) / 16777216.0;
}

// The nth of many places, from 0 to 1 along each side. Any number of them in a row is spread evenly: these
// are multiples of the powers of 1 / 1.2207, the root of x^4 = x + 1.
fn homeOf(id: u32) -> vec3f {
  return vec3f(id * vec3u(3518319155u, 2882110345u, 2360945575u)) / 4294967296.0;
}

// Cells between piles of particles, in which they lie one cell apart. With every other pile half a cell higher,
// that makes four of them per cell, evenly packed.
const PILE_WIDTH = 0.5;

// The numbers below \`count\` in another order, in which any few of them are spread over all.
fn shuffled(index: u32, count: u32) -> u32 {
  let mask = (2u << firstLeadingBit(count)) - 1u;
  var other = index;
  loop {
    other = (other * 2654435769u + 1u) & mask;
    if (other < count) {
      return other;
    }
  }
}

struct Arrival {
  place: vec3f,
  // There is no room for it.
  isSpare: bool,
}

// Where the next one comes in. The new part of the window is a strip along z, one along x, or both.
//
// Water slips down slopes, so along a coast more or fewer of them leave the window than what the new part
// holds, and always the same ones. If they kept their places, or had fixed ones, the water would get too
// dense in some of them and burst. So they take evenly packed places in the order they come, and those that
// are left when it is full wait below the floor. Places that are only spread evenly on average are not enough:
// every new strip would have the same bumps, and the sea would look like a grid.
fn arrive() -> Arrival {
  let low = vec2f(params.windowOrigin.xz);
  let size = vec2f(params.gridSize.xz);
  let moved = vec2f(params.windowOrigin.xz - params.previousOrigin.xz);
  let width = min(abs(moved), size);
  let first = width.x * size.y;
  let area = first + width.y * (size.x - width.x);
  let count = atomicAdd(&arrivals, 1u);
  let room = u32(f32(params.particleCount) * area / (size.x * size.y));
  if (count >= room) {
    let home = homeOf(count);
    return Arrival(vec3f(low.x + home.x * size.x, home.y, low.y + home.z * size.y), true);
  }
  // Piles of particles, one after the other, with one on top of the next. So every pile starts where the
  // last one ended, and all of them hold the same water even if its depth is no whole number of particles.
  let piles = area / (PILE_WIDTH * PILE_WIDTH);
  let along = (f32(shuffled(count, room)) + 0.5) / f32(room) * piles;
  let pile = u32(along);
  let across = vec2u(round(width / PILE_WIDTH));
  let firstPiles = u32(round(first / (PILE_WIDTH * PILE_WIDTH)));
  var row = vec2u(0u);
  if (pile < firstPiles) {
    row = vec2u(pile % across.x, pile / across.x);
  } else {
    let other = pile - firstPiles;
    row = vec2u(across.x + other / across.y, other % across.y);
  }
  // Distances from the side that is new, which is on the right if the window moved to the right.
  let inside = (vec2f(row) + 0.5) * PILE_WIDTH;
  let place = low + select(inside, size - inside, moved > vec2f(0.0));
  // Rows in line would show in the reflections.
  let seed = vec3f(place, fract(along));
  let shift = 0.2 * (vec2f(randomFrom(seed.xyz), randomFrom(seed.zxy)) - 0.5);
  let raised = 0.5 * f32((row.x + row.y) % 2u) * piles / f32(room);
  return Arrival(vec3f(place.x + shift.x, fract(along + raised), place.y + shift.y), false);
}

// Whether the window went somewhere else at once, instead of following something.
fn hasJumped() -> bool {
  let moved = abs(params.windowOrigin.xz - params.previousOrigin.xz);
  return f32(max(moved.x, moved.y)) > params.edgeWidth;
}

// How dense still water is at this height, under the weight of what is above it. The same equation as
// \`squashedDepth\` in config.ts.
fn settledDensity(height: f32) -> f32 {
  let load = params.restDensity * max(-params.gravity.y, 0.0) / params.stiffness;
  let depth = max(params.waterDepth - height, 0.0);
  return params.restDensity * pow(1.0 + 6.0 / 7.0 * load * depth, 1.0 / 6.0);
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= params.particleCount) {
    return;
  }
  let low = vec2f(params.windowOrigin.xz);
  let size = vec2f(params.gridSize.xz);
  let position = particlePosition(id.x);
  let turns = floor((position.xz - low) / size);
  // Then nothing of what was there is worth keeping, and all of the water starts afresh.
  let isAfresh = params.hasSeabed == 1u && params.isFresh == 0u && hasJumped();
  if (all(turns == vec2f(0.0)) && !isAfresh) {
    if (params.isFresh == 1u && position.y > 0.0 && isTaken(position)) {
      placeParticle(id.x, vec3f(position.x, -position.y, position.z));
    }
    return;
  }
  var particle = loadParticle(id.x);
  var inside = particle.position.xz - turns * size;
  var height = abs(particle.position.y);
  if (params.hasSeabed == 1u) {
    var isSpare = false;
    var home = homeOf(particle.id);
    if (isAfresh) {
      inside = low + home.xz * size;
    } else {
      let arrival = arrive();
      home = arrival.place;
      inside = home.xz;
      isSpare = arrival.isSpare;
    }
    height = params.waterDepth * home.y;
    let bed = beds[seaIndex(vec2i(floor(inside)))].x;
    height = max(height, 0.01);
    // Still water lies in layers. Without the spread, land that just reaches one would remove all of it.
    let layer = pow(params.restDensity, -1.0 / 3.0);
    let spread = layer * (randomFrom(particle.position.zxy) - 0.5);
    if (isSpare || (bed > 0.0 && height + spread < bed)) {
      height = -height;
    }
  }
  if (height > 0.0 && isTaken(vec3f(inside.x, height, inside.y))) {
    height = -max(height, 0.01);
  }
  particle.position = vec3f(inside.x, height, inside.y);
  particle.velocity = vec3f(0.0);
  particle.affine = mat3x3f();
  particle.density = settledDensity(height);
  storeParticle(id.x, particle);
}
`,ml=`// Works out how much water the window is missing, or has too much of. Somebody may have dug a canal in
// it, or filled in a part of the sea. The rest of the sea then has to flow in or out, but that has no
// particles.
//
// This must not see waves. Water added in every trough makes the next crest higher and the trough after
// it deeper, until the window overflows. So it only follows the average of all inlets, and slowly.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> tide: Tide;

// Seconds over which waves are averaged out.
const SMOOTHING_SECONDS = 0.5;
// Seconds to make up for most of a difference. Has to be a few times longer, or the level overshoots.
const CATCH_UP_SECONDS = 2.0;
// Cells. Smaller differences come from measuring with whole cells.
const TOLERANCE = 0.1;

@compute @workgroup_size(1)
fn main() {
  let sum = f32(atomicExchange(&tide.sum, 0)) / TIDE_SCALE;
  let columns = f32(atomicExchange(&tide.columns, 0));
  let elapsed = f32(params.substeps) * params.timeStep;
  tide.frame++;
  tide.level = mix(sum / max(columns, 1.0), tide.level, exp(-elapsed / SMOOTHING_SECONDS));
  let off = sign(tide.level) * max(abs(tide.level) - TOLERANCE, 0.0);
  let missing = -off * columns * params.restDensity * (1.0 - exp(-elapsed / CATCH_UP_SECONDS));
  atomicStore(&tide.missing, i32(round(missing)));
}
`,hl=`// Looks up the land below every cell of the sea: its height in cells, and the share of the swell there.
// Runs whenever the tank has moved.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> beds: array<vec2f>;
@group(0) @binding(2) var seabed: texture_2d<f32>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&beds)) {
    return;
  }
  if (params.hasSeabed == 0u) {
    beds[id.x] = vec2f(0.0, 1.0);
    return;
  }
  let place = (vec2f(seaCell(id.x)) + 0.5) * params.seabedScale + params.seabedCorner;
  beds[id.x] = seabedAt(seabed, place) * vec2f(1.0 / params.cellSize, 1.0);
}
`,gl=`// Turns the sums of sum-columns.wgsl into the height and flow of every column, with a small blur.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> sums: array<ColumnSum>;
@group(0) @binding(2) var<storage, read_write> columns: array<Column>;
@group(0) @binding(3) var<storage, read> beds: array<vec2f>;

// In cells. Water that fills a hole in the land is no wave.
const HIGHEST_COLUMN = 3.0;
// The most that water at rest can seem too high or low. More is a real difference.
const MOST_REST = 0.8;
// Unrest below which water is still finding its place. \`rest\` follows that and its flow does not count, or
// it would make waves in the sea.
const STILL = 0.2;
// Seconds for disturbed water to come to rest, and cells that a disturbance travels at most.
const CALM_SECONDS = 4.0;
const SPREAD_CELLS = 70.0;
// How many times faster than waves it travels, so that it is always there first. Any faster, and it would
// reach the edge of the window ahead of a boat and disturb the water that comes in.
const SPREAD_SPEED = 2.0;
// Somebody dug the ground away where this many cells of water should be, but less than this share of them is.
// Next to a slope, water at rest is also short of a few cells, so a little of it missing says nothing.
const HOLE = 3.0;
const EMPTY = 0.05;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&columns)) {
    return;
  }
  let stored = vec3u(id.x % params.gridSize.x, 0u, id.x / params.gridSize.x);
  let cell = cellAt(cellIndex(stored)).xz;
  let here = sums[id.x];
  var momentum = vec2f(0.0);
  // Mass, mass at rest and area.
  var total = vec3f(0.0);
  // Sum and number of the levels at rest next to it.
  var known = vec2f(0.0);
  var nextTo = here.unrest;
  for (var z = -1; z <= 1; z++) {
    for (var x = -1; x <= 1; x++) {
      let neighbor = cell + vec2i(x, z);
      if (!isInWindow(neighbor, params.windowOrigin)) {
        continue;
      }
      let weight = f32((2 - abs(x)) * (2 - abs(z)));
      let sum = sums[columnIndex(neighbor)];
      momentum += weight * sum.momentum;
      total += weight * vec3f(sum.mass, sum.still, 1.0);
      known += select(vec2f(0.0), weight * vec2f(sum.rest, 1.0), sum.rest != UNKNOWN);
      nextTo = max(nextTo, sum.unrest - length(vec2f(f32(x), f32(z))) / SPREAD_CELLS);
    }
  }
  let elapsed = f32(params.substeps) * params.timeStep;
  // By the same distance per second, however many frames that takes.
  let waveSpeed = sqrt(max(-params.gravity.y, 0.0) * params.waterDepth);
  let spread = min(SPREAD_SPEED * waveSpeed * f32(params.substeps), 1.0);
  var unrest = max(mix(here.unrest, nextTo, spread) - elapsed / CALM_SECONDS, 0.0);
  // Solids and columns that just came in have no \`rest\`, and say nothing about the ground.
  let isEmpty = total.x < EMPTY * total.y * params.restDensity && total.y > HOLE * total.z;
  if (isEmpty && known.y == total.z) {
    unrest = 1.0;
  }

  if (params.hasSeabed == 0u) {
    // See calm.wgsl.
    unrest = 1.0;
  }
  let awake = smoothstep(0.0, STILL, unrest);
  let flow = awake * momentum / max(total.x, 1e-6);
  let level = (total.x / params.restDensity - total.y) / total.z;
  let nearby = known.x / max(known.y, 1.0);
  if (params.hasSeabed == 1u && params.waterDepth - beds[seaIndex(cell)].x < SHALLOWEST) {
    // Too shallow to measure. The waterline follows the water next to it.
    columns[id.x] = Column(0.0, 0.0, 0.0, nearby, unrest);
    return;
  }
  let settled = clamp(select(here.rest, nearby, here.rest == UNKNOWN), -MOST_REST, MOST_REST);
  let rest = mix(level, settled, awake);
  let height = clamp(level - rest, -HIGHEST_COLUMN, HIGHEST_COLUMN);
  columns[id.x] = Column(height, flow.x, flow.y, rest, unrest);
}
`,_l=`// Water flows from high to low. \`flows[i]\` are the speeds into cell i from the cells before it.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> columns: array<Column>;
@group(0) @binding(2) var<storage, read> heights: array<SeaHeight>;
@group(0) @binding(3) var<storage, read_write> flows: array<vec2f>;
@group(0) @binding(4) var<storage, read> beds: array<vec2f>;

// Smooths short waves, in cells² per substep.
const SMOOTHING = 0.005;
// Share of the flow lost per second.
const DRAG = 0.05;

// What pushes water from one cell into the next. \`flow\` is that of the particles, along the way.
fn push(before: vec2i, after: vec2i, flowBefore: f32, flowAfter: f32) -> f32 {
  let a = seaIndex(before);
  let b = seaIndex(after);
  let origin = params.windowOrigin;
  let shareBefore = cellShare(before, origin, params.openSides);
  let shareAfter = cellShare(after, origin, params.openSides);
  let particleHeight = 0.5 * (columnAt(before, origin).height + columnAt(after, origin).height);

  let slope = heights[b].value - heights[a].value + particleHeight * (shareAfter - shareBefore);
  let smoothing = SMOOTHING / params.waterDepth * (heights[b].rate - heights[a].rate);
  // The damping at the open sides takes this from the particles.
  let handedOver = 0.25 * (shareBefore + shareAfter) * (flowBefore + flowAfter) *
    edgeDamping(0.5 * vec2f(before + after) + 0.5);
  return params.gravity.y * slope - smoothing + handedOver;
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&flows)) {
    return;
  }
  let cell = seaCell(id.x);
  let here = columnAt(cell, params.windowOrigin);
  var flow = flows[id.x];

  let west = cell - vec2i(1, 0);
  let north = cell - vec2i(0, 1);
  flow.x += params.tilt.x + push(west, cell, columnAt(west, params.windowOrigin).flowX, here.flowX);
  flow.y += params.tilt.y + push(north, cell, columnAt(north, params.windowOrigin).flowZ, here.flowZ);
  flow *= (1.0 - DRAG * params.timeStep) * calming(cell);

  let middle = vec3f(f32(cell.x) + 0.5, params.waterDepth, f32(cell.y) + 0.5);
  let stirred = stir(vec3f(flow.x, 0.0, flow.y), middle).xz;
  flow = mix(stirred, flow, cellShare(cell, params.windowOrigin, params.openSides));
  // Nor onto land.
  let bed = beds[id.x];
  flow *= vec2f(
    f32(depthOver(bed, beds[seaIndex(west)]) > 0.0),
    f32(depthOver(bed, beds[seaIndex(north)]) > 0.0),
  );
  // Nothing flows through the walls of the tank.
  flows[id.x] = select(flow, vec2f(0.0), cell == vec2i(0));
}
`,eu=`// Water that flows into a cell raises it.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> columns: array<Column>;
@group(0) @binding(2) var<storage, read> flows: array<vec2f>;
@group(0) @binding(3) var<storage, read_write> heights: array<SeaHeight>;
@group(0) @binding(4) var<storage, read> beds: array<vec2f>;

fn share(cell: vec2i) -> f32 {
  return cellShare(cell, params.windowOrigin, params.openSides);
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&heights)) {
    return;
  }
  let cell = seaCell(id.x);
  let x = vec2i(1, 0);
  let z = vec2i(0, 1);
  let into = flows[id.x];
  let isLast = cell == seaSize() - 1;
  let outX = select(flows[seaIndex(cell + x)].x, 0.0, isLast.x);
  let outZ = select(flows[seaIndex(cell + z)].y, 0.0, isLast.y);
  let bed = beds[id.x];
  var rate = -(outX * depthOver(bed, beds[seaIndex(cell + x)]) -
    into.x * depthOver(bed, beds[seaIndex(cell - x)]) +
    outZ * depthOver(bed, beds[seaIndex(cell + z)]) -
    into.y * depthOver(bed, beds[seaIndex(cell - z)]));

  // Where the share of the particles falls, the sea carries on with their flow.
  if (isInWindow(cell, params.windowOrigin)) {
    let column = columnAt(cell, params.windowOrigin);
    let shareSlope = 0.5 * vec2f(
      share(min(cell + x, seaSize() - 1)) - share(max(cell - x, vec2i(0))),
      share(min(cell + z, seaSize() - 1)) - share(max(cell - z, vec2i(0))),
    );
    rate -= depthOver(bed, bed) * dot(vec2f(column.flowX, column.flowZ), shareSlope);
  }
  heights[id.x].rate = rate;
  heights[id.x].value = (heights[id.x].value + rate) * calming(cell);
}
`,tu=`// Everything a renderer needs to know about the sea, in cells:
//   red    how far to raise what the particles draw
//   green  height of the water: that of the sea, and the particles as far as they count
//   blue   change of the height of the sea per substep
//   alpha  share of the particles in what is drawn. 0 outside the window, and in it where nothing has
//          disturbed the water. There it looks the same as outside, so nobody can tell where it starts

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> columns: array<Column>;
@group(0) @binding(2) var<storage, read> heights: array<SeaHeight>;
@group(0) @binding(3) var<uniform> swells: array<SwellWave, MAX_SWELLS>;
@group(0) @binding(4) var map: texture_storage_2d<rgba16float, write>;
@group(0) @binding(5) var<storage, read> beds: array<vec2f>;

// Unrest between which the particles take over.
const AWAKE = vec2f(0.1, 0.45);

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&heights)) {
    return;
  }
  let cell = seaCell(id.x);
  let sea = heights[id.x].value;
  var lift = sea;
  var height = sea;
  var drawn = 0.0;
  if (isInWindow(cell, params.windowOrigin)) {
    let share = cellShare(cell, params.windowOrigin, params.openSides);
    let column = columnAt(cell, params.windowOrigin);
    drawn = min(share, drawnShare(vec2f(cell) + 0.5)) * smoothstep(AWAKE.x, AWAKE.y, column.unrest);
    lift -= (1.0 - share) * column.height + column.rest;
    height += share * column.height;
  }
  let swell = beds[id.x].y * swellAt(vec2f(cell) + 0.5);
  textureStore(
    map,
    cell,
    vec4f(lift + swell.x, height + swell.x, heights[id.x].rate + swell.y, drawn),
  );
}
`,nu=`// Floating solids at sea. Outside the window there are no particles to carry them, so there they
// follow Archimedes. In the window, \`steady\` ones do so too, and all others until something disturbs the
// water. Otherwise a moored boat would bob whenever the window gets to it. Everywhere, this works out how the
// waves of the sea lift and tilt them.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> colliders: array<Collider, MAX_COLLIDERS>;
@group(0) @binding(2) var<storage, read> heights: array<SeaHeight>;
@group(0) @binding(3) var<uniform> swells: array<SwellWave, MAX_SWELLS>;
@group(0) @binding(4) var<storage, read> beds: array<vec2f>;
@group(0) @binding(5) var<storage, read> columns: array<Column>;

// Boxes and boats are cut into this many pieces along their length and height, on both sides.
const STATIONS = 9;
const LEVELS = 8;
// Height up to which the hull of a boat is counted, relative to half the height of the boat.
const HULL_TOP = 0.35;
// Share of the speed lost per second to the water around it.
const DRAG = 2.0;
// The faster a hull runs, the more water it meets every second, and the more firmly that stops it from bouncing. This
// is the share of its heave and pitch that is lost on the way over a distance as long as it is deep.
const HOLD = 0.3;
// For the part of a hull that no particles lift, relative to the pressure of the flow. Along the hull only friction
// on its skin counts. Across it, the whole side is in the way, and shallow water has no room to get past.
const SKIN_DRAG = 0.006;
const SIDE_DRAG = 2.0;
// Unrest around a solid between which the particles take over, and seconds in which they do.
const WAKING = vec2f(0.1, 0.5);
const WAKING_SECONDS = 0.7;

fn stillnessOf(collider: Collider) -> f32 {
  // These may have water inside, which only the particles know.
  if (collider.shape == SHAPE_CONTAINER || collider.shape == SHAPE_BUCKET) {
    return 0.0;
  }
  let along = rotate(collider.rotation, vec3f(0.7 * collider.extent.x, 0.0, 0.0)).xz;
  var unrest = 0.0;
  for (var i = -1.0; i < 2.0; i += 1.0) {
    let cell = vec2i(floor(collider.center.xz + i * along));
    unrest = max(unrest, columnAt(cell, params.windowOrigin).unrest);
  }
  let still = 1.0 - smoothstep(WAKING.x, WAKING.y, unrest);
  return mix(still, collider.stillness, exp(-params.timeStep / WAKING_SECONDS));
}

fn seaAt(cell: vec2i) -> vec2f {
  let height = heights[seaIndex(cell)];
  return vec2f(height.value, height.rate);
}

// Height of the waves, and its change per substep.
fn wavesAt(position: vec2f) -> vec2f {
  let corner = floor(position - 0.5);
  let f = position - 0.5 - corner;
  let cell = vec2i(corner);
  let near = mix(seaAt(cell), seaAt(cell + vec2i(1, 0)), f.x);
  let far = mix(seaAt(cell + vec2i(0, 1)), seaAt(cell + vec2i(1, 1)), f.x);
  return mix(near, far, f.y) + beds[seaIndex(cell)].y * swellAt(position);
}

struct Lift {
  // In the mass of so much water, only for the part at sea.
  displaced: f32,
  // The same times the way to it from the middle of the solid.
  moment: vec3f,
  // Volume that no particles lift although they are there, in cells. See \`steady\` and \`keelGap\`.
  unfelt: f32,
}

// Resistance of the part of a hull that no particles lift. Each station feels its own speed, so this slows a spin as well.
fn slowedByWater(collider: Collider, unfelt: f32) -> Collider {
  let ahead = rotate(collider.rotation, vec3f(1.0, 0.0, 0.0));
  let bow = normalize(ahead.xz);
  let aside = vec2f(-bow.y, bow.x);
  let hull = 2.0 * collider.extent.x;
  let piece = hull / f32(STATIONS);
  // Of a hull as wide as this one that holds as much water.
  let depth = unfelt / (hull * 2.0 * collider.extent.z);
  let skin = piece * 2.0 * (collider.extent.z + depth);
  let below = rotate(collider.rotation, vec3f(0.0, 0.5 * collider.keelGap - collider.extent.y, 0.0));
  var push = vec3f(0.0);
  var torque = vec3f(0.0);
  for (var station = 0; station < STATIONS; station++) {
    let along = (f32(station) + 0.5) * piece - collider.extent.x;
    let arm = along * ahead + below;
    let velocity = (collider.velocity + cross(collider.angularVelocity, arm)).xz;
    // Times the speed across or along, this is the usual square of it.
    let pressure = 0.5 * params.restDensity * length(velocity);
    let resistance = pressure * vec2f(SKIN_DRAG * skin, SIDE_DRAG * piece * depth) *
      vec2f(dot(velocity, bow), dot(velocity, aside));
    let level = -resistance.x * bow - resistance.y * aside;
    let force = vec3f(level.x, 0.0, level.y);
    push += force;
    torque += cross(arm, force);
  }
  var slowed = collider;
  slowed.velocity += push * collider.inverseMass;
  slowed.angularVelocity += rotate(
    collider.rotation,
    unrotate(collider.rotation, torque) * collider.inverseInertia,
  );
  return slowed;
}

// Adds up the water that each piece of a solid pushes away, so that long and wide ones stay level.
fn liftOf(collider: Collider) -> Lift {
  let extent = collider.extent;
  if (collider.shape == SHAPE_SPHERE) {
    let bottom = collider.center.y - extent.y;
    let submerged = smoothstep(0.0, 1.0, (params.waterDepth - bottom) / (2.0 * extent.y));
    let volume = 4.18879 * extent.x * extent.y * extent.z;
    let share = max(shareAtSea(collider.center.xz, collider.radius), max(collider.steady, collider.stillness));
    return Lift(params.restDensity * volume * submerged * share, vec3f(0.0), 0.0);
  }
  let isHull = isBoat(collider.shape);
  let top = select(1.0, HULL_TOP, isHull);
  let size = vec2f(2.0 * extent.x / f32(STATIONS), (1.0 + top) * extent.y / f32(LEVELS));
  let upright = max(abs(rotate(collider.rotation, vec3f(0.0, 1.0, 0.0)).y), 0.3);
  var lift = Lift(0.0, vec3f(0.0), 0.0);
  for (var station = 0; station < STATIONS; station++) {
    for (var level = 0; level < LEVELS; level++) {
      let place = vec3f((vec2f(vec2i(station, level)) + 0.5) * size - extent.xy, 0.0);
      // Of the solid on either side: half the width of a single hull, or all of the one that is there.
      var halfWidth = extent.z;
      var aside = 0.0;
      if (isHull) {
        let section = hullSection(collider.shape, place, extent);
        aside = section.offset;
        halfWidth = section.halfWidth * saturate((section.deck - place.y) / size.y + 0.5);
      }
      // No particles press on what is below the gap.
      let unfelt = select(0.0, saturate((collider.keelGap - extent.y - place.y) / size.y + 0.5),
        collider.keelGap > 0.0);
      let water = params.restDensity * size.x * size.y * halfWidth * select(1.0, 2.0, aside > 0.0);
      for (var side = -1.0; side < 2.0; side += 2.0) {
        // At this distance from the middle, it resists a tilt as much as the whole piece does.
        let arm = rotate(collider.rotation, vec3f(place.xy, side * length(vec2f(aside, 0.57735 * halfWidth))));
        let point = collider.center + arm;
        let submerged = saturate((params.waterDepth - point.y) / (size.y * upright) + 0.5);
        let calm = max(shareAtSea(point.xz, size.x), collider.stillness);
        let share = max(calm, max(collider.steady, unfelt));
        let displaced = water * submerged * share;
        lift.displaced += displaced;
        lift.moment += displaced * arm;
        lift.unfelt += water / params.restDensity * submerged * (share - calm);
      }
    }
  }
  return lift;
}

struct Waves {
  // Their height, then their slope along x and z.
  lift: vec3f,
  // Change of that per substep for something that moves across them.
  rise: vec3f,
  // The part of it that is there because it moves.
  climb: vec3f,
}

// The waves below a solid. Those shorter than itself do not move it much.
fn wavesBelow(collider: Collider) -> Waves {
  let reach = 0.6 * collider.radius;
  let step = collider.velocity.xz;
  // To the east, west, south and north: the height, its change in place, and its change along the way.
  var sides: array<vec3f, 4>;
  for (var i = 0u; i < 4u; i++) {
    let side = select(-reach, reach, i % 2u == 0u);
    let place = collider.center.xz + select(vec2f(0.0, side), vec2f(side, 0.0), i < 2u);
    let here = wavesAt(place);
    sides[i] = vec3f(here, wavesAt(place + step).x - here.x);
  }
  let height = 0.25 * (sides[0] + sides[1] + sides[2] + sides[3]);
  let slopeX = 0.5 * (sides[0] - sides[1]) / reach;
  let slopeZ = 0.5 * (sides[2] - sides[3]) / reach;
  let climb = vec3f(height.z, slopeX.z, slopeZ.z);
  return Waves(
    vec3f(height.x, slopeX.x, slopeZ.x),
    vec3f(height.y, slopeX.y, slopeZ.y) + climb,
    climb,
  );
}

// The turn that tilts something level by the slope in a \`lift\`.
fn slopeTurn(lift: vec3f) -> vec3f {
  return vec3f(-lift.z, 0.0, lift.y);
}

@compute @workgroup_size(MAX_COLLIDERS)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let index = id.x;
  var collider = loadCollider(index);
  if (collider.shape == SHAPE_NONE || collider.inverseMass == 0.0) {
    colliders[index].lift = vec3f(0.0);
    colliders[index].rise = vec3f(0.0);
    colliders[index].stillness = 0.0;
    return;
  }
  collider.stillness = stillnessOf(collider);
  colliders[index].stillness = collider.stillness;
  let waves = wavesBelow(collider);

  if (collider.steady > 0.0 || collider.stillness > 0.0 || collider.keelGap > 0.0 || shareAtSea(collider.center.xz, collider.radius) > 0.0) {
    let lift = liftOf(collider);
    let volume = 8.0 * collider.extent.x * collider.extent.y * collider.extent.z;
    let wet = lift.displaced / (params.restDensity * volume) - lift.unfelt / volume;
    collider = slowedByWater(collider, lift.unfelt);
    // Close to 1 for what floats.
    let carried = min(lift.displaced * collider.inverseMass, 1.0);
    let lost = DRAG * params.timeStep * vec2f(wet, carried);
    let draught = lift.displaced / (4.0 * params.restDensity * collider.extent.x * collider.extent.z);
    let run = length(collider.velocity.xz) / max(draught, 1.0);
    let held = min(lost.y + HOLD * run * carried, 0.5);
    // A hull that goes straight through a wave does not move up or down in the water, only its waterline does.
    let through = collider.velocity + vec3f(0.0, waves.climb.x, 0.0);
    colliders[index].velocity = collider.velocity - vec3f(lost.x, held, lost.x) * through -
      params.gravity * lift.displaced * collider.inverseMass;
    let torque = unrotate(collider.rotation, cross(lift.moment, -params.gravity));
    colliders[index].angularVelocity = collider.angularVelocity -
      vec3f(held, lost.y, held) * (collider.angularVelocity + slopeTurn(waves.climb)) +
      rotate(collider.rotation, torque * collider.inverseInertia);
  }

  colliders[index].lift = waves.lift;
  colliders[index].rise = waves.rise;
  // The water here is flat, and is raised and tilted as a whole when it is drawn. Seen from there, a solid is thrown
  // the other way whenever the waves speed up. That is its inertia: it goes on as it was until the water has pushed
  // it, so a heavy hull cuts through waves that a raft would ride on.
  let kick = waves.rise - collider.rise;
  colliders[index].velocity.y -= kick.x;
  colliders[index].angularVelocity -= slopeTurn(kick);
  // Nothing has pushed it for that, so its ballast must not feel it.
  colliders[index].lastVelocity.y -= kick.x;
}
`,ru=`// After the window moved: the sea takes over the water that particles gave up, and hands back what
// they now have a larger share of. The sum stays the same everywhere.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> columns: array<Column>;
@group(0) @binding(2) var<storage, read_write> heights: array<SeaHeight>;
@group(0) @binding(3) var<storage, read_write> flows: array<vec2f>;
@group(0) @binding(4) var<storage, read> beds: array<vec2f>;

// Height and flow that change hands in a cell.
fn takenOver(cell: vec2i) -> vec3f {
  if (!isInWindow(cell, params.previousOrigin) || depthOver(beds[seaIndex(cell)], vec2f(0.0)) == 0.0) {
    return vec3f(0.0);
  }
  let column = columnAt(cell, params.previousOrigin);
  let share = cellShare(cell, params.previousOrigin, params.previousOpenSides) -
    cellShare(cell, params.windowOrigin, params.openSides);
  return share * vec3f(column.height, column.flowX, column.flowZ);
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&heights)) {
    return;
  }
  let cell = seaCell(id.x);
  let here = takenOver(cell);
  heights[id.x].value += here.x;
  let flow = 0.5 * vec2f(
    here.y + takenOver(cell - vec2i(1, 0)).y,
    here.z + takenOver(cell - vec2i(0, 1)).z,
  );
  flows[id.x] += select(flow, vec2f(0.0), cell == vec2i(0));
}
`,iu=`// Pulls water near the pointer ray towards the pointer's velocity.
fn stir(velocity: vec3f, position: vec3f) -> vec3f {
  if (params.stirStrength == 0.0) {
    return velocity;
  }
  let offset = position - params.stirOrigin;
  let fromRay = offset - params.stirDirection * dot(offset, params.stirDirection);
  let falloff = 1.0 - smoothstep(0.3, 1.0, length(fromRay) / params.stirRadius);
  // Motion along the ray is left alone, since the pointer says nothing about it.
  let across = velocity - params.stirDirection * dot(velocity, params.stirDirection);
  return velocity + (params.stirVelocity - across) * falloff * params.stirStrength;
}
`,au=`// How far the level along the open sides of the window is from that of the sea.
struct Tide {
  // Of the heights of all inlets in this frame, in cells times \`TIDE_SCALE\`, and how many there are.
  sum: atomic<i32>,
  columns: atomic<i32>,
  // Particles still to add in this frame, or to take away if negative.
  missing: atomic<i32>,
  frame: u32,
  // Average height in cells, smoothed over time.
  level: f32,
}

const TIDE_SCALE = 256.0;
`,ou=`// Adds up the momentum and mass of the particles in every column of the window, and finds out where the
// water is disturbed.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> grid: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> sums: array<ColumnSum>;
@group(0) @binding(3) var<storage, read> beds: array<vec2f>;
@group(0) @binding(4) var<storage, read> columns: array<Column>;
@group(0) @binding(5) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;

// Speeds in m/s between which water, or a solid in it, counts as moving.
const MOVING = vec2f(0.15, 0.4);
// Unrest from which moving water stays disturbed. Below, it is only finding its place.
const DISTURBED = 0.1;
// Seconds in which that wakes it up all the way.
const WAKING_SECONDS = 1.0;
// Cells above the sea from which water disturbs what is below. Somebody poured it in.
const SPLASH = 2.0;
// Cells around a moving solid between which its effect fades. A fast one outruns the disturbance that it
// makes, and what is drawn must not change from one cell to the next.
const REACH = vec2f(4.0, 24.0);
// Cells around a solid in which it takes the place of water, so that the level says nothing.
const COVER = 4.0;
// Less than this in a node is spray.
const SPRAY = 1.0;

// Share of a particle at height 0 that its kernel gives to all nodes from \`distance\` below it.
fn shareBelow(distance: f32) -> f32 {
  if (distance >= 0.5) {
    return pow(max(1.5 - distance, 0.0), 3.0) / 6.0;
  }
  return 0.5 - 0.75 * distance + distance * distance * distance / 3.0;
}

// Cells of still water that the nodes from \`bottom\` up hold, above land at this height.
fn stillWater(bed: f32, bottom: i32) -> f32 {
  let depth = params.unsquashedDepth - max(bed, 0.0);
  if (bottom <= 0) {
    return max(depth, 0.0);
  }
  // Water right above the land also reaches nodes inside of it.
  let inside = bed - f32(bottom) + 0.5;
  return max(depth - shareBelow(inside) - shareBelow(inside + 1.0), 0.0);
}

struct Solids {
  // How much those that move here disturb the water, 0 to 1.
  disturbance: f32,
  isCovered: bool,
}

fn solidsAt(place: vec3f) -> Solids {
  var solids = Solids(0.0, false);
  for (var i = 0u; i < params.colliderCount; i++) {
    if (colliders[i].shape == SHAPE_NONE ||
      distance(place, colliders[i].center) > colliders[i].radius + REACH.y) {
      continue;
    }
    let collider = loadCollider(i);
    let away = boxDistance(unrotate(collider.rotation, place - collider.center), collider.extent);
    var velocity = colliderVelocityAt(collider, place);
    // What the sea carries already has the lift for the next substep, but not yet the weight.
    velocity.y -= clamp(velocity.y, 0.0, -params.gravity.y * f32(collider.inverseMass > 0.0));
    let speed = length(velocity) * params.cellSize / params.timeStep;
    solids.disturbance = max(
      solids.disturbance,
      smoothstep(MOVING.x, MOVING.y, speed) * (1.0 - smoothstep(REACH.x, REACH.y, away)),
    );
    solids.isCovered |= away < COVER;
  }
  return solids;
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&sums)) {
    return;
  }
  let size = params.gridSize;
  let stored = vec2u(id.x % size.x, id.x / size.x);
  let cell = cellAt(cellIndex(vec3u(stored.x, 0u, stored.y))).xz;
  // An extension can squeeze the water inside of its land, so do not count that.
  let bed = beds[seaIndex(cell)].x;
  let bottom = i32(ceil(bed - 0.5));
  var sum = vec3f(0.0);
  var fastest = 0.0;
  var splash = 0.0;
  for (var y = u32(max(bottom, 0)); y < size.y; y++) {
    let value = grid[cellIndex(vec3u(stored.x, y, stored.y))];
    sum += vec3f(value.xz, 1.0) * value.w;
    if (value.w > SPRAY) {
      fastest = max(fastest, length(value.xyz));
      splash = select(splash, 1.0, f32(y) > params.waterDepth + SPLASH);
    }
  }
  let still = stillWater(bed, bottom);
  if (!isInWindow(cell, params.previousOrigin)) {
    // What is stored is about the column that left.
    sums[id.x] = ColumnSum(sum.xy, sum.z, still, 0.0, UNKNOWN);
    return;
  }
  let before = columns[id.x];
  let moving = smoothstep(MOVING.x, MOVING.y, fastest * params.cellSize / params.timeStep);
  let place = vec3f(f32(cell.x) + 0.5, params.waterDepth, f32(cell.y) + 0.5);
  let solids = solidsAt(place);
  let elapsed = f32(params.substeps) * params.timeStep;
  let waking = select(0.0, min(moving, before.unrest + elapsed / WAKING_SECONDS), before.unrest > DISTURBED);
  let unrest = max(max(before.unrest, waking), max(splash, solids.disturbance));
  sums[id.x] = ColumnSum(sum.xy, sum.z, still, unrest, select(before.rest, UNKNOWN, solids.isCovered));
}
`,su=8,cu=8,lu=24,uu=20,du=8,fu=20,pu=class{map;#e;#t;#n;heights;#r;columns;flows;swells;#i;#a=!1;#o=!0;#s;#c;#l;#u;#d;#f;#p;#m;#h;#g;#_;constructor(e,t,n){let{worldSize:r,gridSize:i}=t,{params:a,particles:o,format:s,grid:c,colliders:l,seabed:u}=n;this.#e=e,this.#t=r[0]*r[2],this.#n=i[0]*i[2];let d=(t,n)=>e.createBuffer({label:t,size:n,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC});this.#r=d(`column sums`,this.#n*lu),this.columns=d(`water columns`,this.#n*uu),this.heights=d(`sea heights`,this.#t*su),this.flows=d(`sea flows`,this.#t*cu),this.#l=d(`arrivals`,Uint32Array.BYTES_PER_ELEMENT),this.#i=d(`sea beds`,this.#t*du),this.swells=e.createBuffer({label:`swells`,size:on.size*8,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.map=e.createTexture({label:`sea map`,size:[r[0],r[2]],format:`rgba16float`,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING});let f=[B,G],p=un+fn,m=this.#i;if(this.#s=V(e,`sea beds`,[...f,pn,hl],[a,m,u.createView()]),this.#c=V(e,`move window`,[...f,s.wgsl,s.storeWgsl,L,R,pl],[a,o,m,l,this.#l]),this.#u=V(e,`sea takes over`,[...f,X,ru],[a,this.columns,this.heights,this.flows,m]),this.#d=V(e,`sea flows`,[...f,X,iu,_l],[a,this.columns,this.heights,this.flows,m]),this.#f=V(e,`sea heights`,[...f,X,eu],[a,this.columns,this.flows,this.heights,m]),this.#p=V(e,`sea solids`,[...f,X,p,L,R,nu],[a,l,this.heights,this.swells,m,this.columns]),n.hasSeabed){let t=d(`tide`,fu),n=d(`inlets`,this.#n*Uint32Array.BYTES_PER_ELEMENT);this.#h={buffer:t,inlets:n,measure:V(e,`measure tide`,[...f,L,R,au,fl],[a,this.columns,m,l,t,n]),plan:V(e,`plan tide`,[au,ml],[a,t]),follow:V(e,`follow tide`,[...f,s.wgsl,s.storeWgsl,au,dl],[a,o,this.columns,t,n])}}else this.#h=null;this.#m=V(e,`sum columns`,[...f,L,R,ul,ou],[a,c,this.#r,m,this.columns,l]),this.#g=V(e,`sea columns`,[...f,ul,gl],[a,this.#r,this.columns,m]),this.#_=V(e,`sea map`,[...f,X,p,tu],[a,this.columns,this.heights,this.swells,this.map.createView(),m])}markBedsOld(){this.#o=!0}noticeSeabed(){this.#o=this.#a=!0}prepare(e){this.#o&&H(e,this.#s,this.#t),this.#o=!1}expectArrivals(e){e.clearBuffer(this.#l)}moveWindow(e,t){H(e,this.#u,this.#t),H(e,this.#c,t)}leaveHulls(e,t){H(e,this.#c,t)}substep(e){H(e,this.#d,this.#t),H(e,this.#f,this.#t),H(e,this.#p)}finish(e,t){H(e,this.#m,this.#n),H(e,this.#g,this.#n),this.#h&&this.#a&&(H(e,this.#h.measure,this.#n),H(e,this.#h.plan),H(e,this.#h.follow,t)),H(e,this.#_,this.#t)}clear(){let e=this.#e.createCommandEncoder({label:`clear sea`});for(let t of[this.columns,this.heights,this.flows])e.clearBuffer(t);this.#h&&e.clearBuffer(this.#h.buffer),this.#e.queue.submit([e.finish()])}destroy(){let{heights:e,flows:t}=this;for(let n of[this.#r,this.columns,e,t,this.#i,this.#l])n.destroy();this.#h?.buffer.destroy(),this.#h?.inlets.destroy(),this.swells.destroy(),this.map.destroy()}},mu=.4,hu=1024,gu=class{texture;pixel;#e;#t;#n;constructor(e,t){let{width:n,depth:r}=t??{width:mu,depth:mu};this.pixel=Math.max(mu,Math.max(n,r)/hu);let[i,a]=[Math.ceil(n/this.pixel),Math.ceil(r/this.pixel)];this.#e=[i*this.pixel,a*this.pixel],this.texture=e.createTexture({label:`seabed`,size:[i,a],format:`rg32float`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.COPY_DST});let o=new Float32Array(i*a*2);for(let e=0;e<a;e++)for(let n=0;n<i;n++){let r=(n+.5)*this.pixel-this.#e[0]/2,a=(e+.5)*this.pixel-this.#e[1]/2,s=(e*i+n)*2;o[s]=t?.height(r,a)??0,o[s+1]=t?.exposure?.(r,a)??1}this.#t=e,this.#n=o,this.restore()}get corner(){return[-this.#e[0]/2,-this.#e[1]/2]}restore(){let{width:e,height:t}=this.texture,n={bytesPerRow:e*8};this.#t.queue.writeTexture({texture:this.texture},this.#n,n,[e,t])}pixelAt(e,t){return[(e+this.#e[0]/2)/this.pixel,(t+this.#e[1]/2)/this.pixel]}destroy(){this.texture.destroy()}},_u=`// WGSL has no floating point atomics, so particles add to the grid in fixed point.
// This scale keeps rounding error near 1e-7 and overflows only past 500 particles in one cell.
const FIXED_POINT_SCALE = 4194304.0;

struct AccumulatorCell {
  momentumX: atomic<i32>,
  momentumY: atomic<i32>,
  momentumZ: atomic<i32>,
  mass: atomic<i32>,
}

fn toFixed(value: f32) -> i32 {
  return i32(round(value * FIXED_POINT_SCALE));
}

fn fromFixed(value: i32) -> f32 {
  return f32(value) / FIXED_POINT_SCALE;
}
`,ed=`// Step 4 of 4: particles read the new velocity back from the grid and move.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> particles: array<ParticleRow>;
@group(0) @binding(2) var<storage, read> grid: array<vec4f>;
@group(0) @binding(3) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;

// In cells. Solids farther away than this take no part of the kernel. With 4 it is off by only 0.01%,
// but that already changes how still water settles, while 6 gives the same as no limit.
const SHARE_REACH = 6.0;

// Density is measured with a smooth kernel that reaches into solids, where there is no water. It
// reads too low there, so water would pack against the solid and lift it less than it should. This
// is the share of the kernel outside a flat solid at the given distance. The exact form is an erf.
fn openShare(position: vec3f) -> f32 {
  var share = 1.0;
  for (var i = 0u; i < params.colliderCount; i++) {
    if (colliders[i].shape != SHAPE_NONE &&
      distance(position, colliders[i].center) < colliders[i].radius + SHARE_REACH) {
      share *= 0.5 + 0.5 * tanh(1.2 * colliderSurface(loadCollider(i), position).distance);
    }
  }
  return max(share, 0.3);
}

const WALL_MARGIN = 0.001;
// Half the distance between particles, in cells. Each stands for that much water around it, which has
// to stay out of solids too. Otherwise they displace too little water, and float too low.
const PARTICLE_RADIUS = 0.315;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= params.particleCount || isParked(id.x)) {
    return;
  }
  var position = particlePosition(id.x);
  let fraction = fractionAt(position);
  let weights = weightsAt(fraction);
  let nodes = nodesAround(vec3i(floor(position)));

  var velocity = vec3f(0.0);
  var affine = mat3x3f();
  var density = 0.0;
  var twist = mat3x3f();
  for (var z = 0; z < 3; z++) {
    for (var y = 0; y < 3; y++) {
      for (var x = 0; x < 3; x++) {
        let weight = weights[x].x * weights[y].y * weights[z].z;
        let toNode = vec3f(vec3i(x, y, z) - 1) - fraction;
        let value = grid[nodeIndex(nodes, x, y, z)];
        let weighted = value.xyz * nodeMirror(nodes, x, y, z) * weight;
        velocity += weighted;
        affine += mat3x3f(weighted * toNode.x, weighted * toNode.y, weighted * toNode.z);
        density += value.w * weight;
        if (HAS_TWIST) {
          let crossed = toNode * toNode.yzx;
          twist += mat3x3f(weighted * crossed.x, weighted * crossed.y, weighted * crossed.z);
        }
      }
    }
  }
  affine *= 4.0;
  twist *= 16.0;
  density /= openShare(position);

  // Pressure must not react to noise in the measured density, or still water starts to boil. So each
  // particle follows its own density through the flow, and the measurement only corrects the drift.
  let divergence = affine[0].x + affine[1].y + affine[2].z;
  let advected = particleDensity(id.x) * clamp(1.0 - divergence, 0.5, 1.5);
  density = mix(advected, density, params.densityCorrection);

  position += velocity;
  for (var i = 0u; i < params.colliderCount; i++) {
    // Loading a whole collider costs more than this, and most are far away.
    if (colliders[i].shape == SHAPE_NONE ||
      distance(position, colliders[i].center) > colliders[i].radius + PARTICLE_RADIUS) {
      continue;
    }
    let surface = colliderSurface(loadCollider(i), position);
    position -= surface.normal * min(surface.distance - PARTICLE_RADIUS, 0.0);
  }
  if (params.isLooped == 1) {
    let width = f32(params.gridSize.x);
    position.x -= width * floor(position.x / width);
  }
  let low = vec3f(params.windowOrigin);
  let high = low + vec3f(params.gridSize);
  position = clamp(position, low + WALL_MARGIN, high - WALL_MARGIN);

  storeParticle(id.x, Particle(position, density, velocity, 0u, affine, twist));
}
`,td=`// Step 3 of 4: floating solids react to the water, fall, turn and bounce off the tank, if it has walls.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> colliders: array<Collider, MAX_COLLIDERS>;
@group(0) @binding(2) var<storage, read_write> reactions: array<Reaction, MAX_COLLIDERS>;

const BOUNCE = 0.2;
// Share of the spin kept per substep. Removes the last bit of jitter at rest.
const SPIN_KEPT = 0.9995;
// Cells per step. A little more than the water can do: a racing boat outruns the water that it throws up.
const MAX_SPEED = 1.4;

// How hard a solid can be pushed for its ballast to feel all of it, relative to gravity. More is a crash.
const HARDEST_PUSH = 5.0;

// Weight low in the keel turns a tilted boat upright again. It also lags behind when the boat is pushed around, so
// that a turn does not tip it over and its engine does not lift its bow. The solid still turns around its centre.
fn ballastTorque(collider: Collider) -> vec3f {
  let change = collider.velocity - collider.lastVelocity;
  let most = HARDEST_PUSH * length(params.gravity);
  let felt = change * min(1.0, most / max(length(change), 1e-9));
  return cross(rotate(collider.rotation, collider.ballast), (params.gravity - felt) / collider.inverseMass);
}

// Reading also empties them for the next substep.
fn takeForce(index: u32) -> vec3f {
  return vec3f(vec3i(
    atomicExchange(&reactions[index].force[0], 0),
    atomicExchange(&reactions[index].force[1], 0),
    atomicExchange(&reactions[index].force[2], 0),
  )) / REACTION_SCALE;
}

fn takeTorque(index: u32) -> vec3f {
  return vec3f(vec3i(
    atomicExchange(&reactions[index].torque[0], 0),
    atomicExchange(&reactions[index].torque[1], 0),
    atomicExchange(&reactions[index].torque[2], 0),
  )) / REACTION_SCALE;
}

// Half the size of the axis-aligned box around the rotated solid.
fn reach(collider: Collider) -> vec3f {
  if (collider.shape == SHAPE_SPHERE) {
    return collider.extent;
  }
  let x = rotate(collider.rotation, vec3f(collider.extent.x, 0.0, 0.0));
  let y = rotate(collider.rotation, vec3f(0.0, collider.extent.y, 0.0));
  let z = rotate(collider.rotation, vec3f(0.0, 0.0, collider.extent.z));
  if (isBoat(collider.shape)) {
    // Hulls are round, without the corners of a box that would touch the floor when they tilt.
    return sqrt(x * x + y * y + z * z);
  }
  return abs(x) + abs(y) + abs(z);
}

// The floor pushes a hull up at its lowest point, so a stern that hits it is lifted and the boat levels
// out. A push in the middle would leave the boat standing on its end.
fn pushedByFloor(collider: Collider) -> Collider {
  // Around the boat's own axes, for a hull as round as \`reach\` says.
  let up = unrotate(collider.rotation, vec3f(0.0, 1.0, 0.0));
  let lowest = -collider.extent * collider.extent * up / length(collider.extent * up);
  let contact = collider.center + rotate(collider.rotation, lowest);
  let speed = colliderVelocityAt(collider, contact).y;
  if (speed >= 0.0) {
    return collider;
  }
  let lever = cross(lowest, up);
  let turning = lever * collider.inverseInertia;
  let momentum = -(1.0 + BOUNCE) * speed / (collider.inverseMass + dot(lever, turning));

  var pushed = collider;
  pushed.velocity.y += momentum * collider.inverseMass;
  pushed.angularVelocity += rotate(collider.rotation, turning * momentum);
  return pushed;
}

@compute @workgroup_size(MAX_COLLIDERS)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let index = id.x;
  var collider = loadCollider(index);
  if (collider.shape == SHAPE_NONE || collider.inverseMass == 0.0) {
    return;
  }
  // At the edge of the window, particles press on one side only. Take just the lift from them there,
  // and how it tilts the solid: the sea lifts the rest of it, see sea-solids.wgsl.
  let balance = saturate(1.0 - 2.0 * shareAtSea(collider.center.xz, collider.radius));
  let carried = 1.0 - max(collider.steady, collider.stillness);
  // Water at rest presses the same on all sides, also while its particles are still finding their place.
  let sideways = balance * (1.0 - collider.stillness);
  let force = takeForce(index) * vec3f(sideways, carried, sideways);
  let torque = collider.radius * takeTorque(index) * vec3f(carried, sideways, carried);

  collider.velocity += (force + collider.push) * collider.inverseMass + params.gravity;
  // The last part is the outward pull of a spin, which keeps a boat flat while it turns.
  let localSpin = unrotate(collider.rotation, collider.angularVelocity);
  let localTorque = unrotate(
    collider.rotation,
    torque + collider.twist + ballastTorque(collider),
  ) - cross(localSpin, localSpin / collider.inverseInertia);
  collider.angularVelocity += rotate(collider.rotation, localTorque * collider.inverseInertia);
  collider.angularVelocity *= SPIN_KEPT;
  // Up and down on its own, or a boat at full speed would hold on to its height.
  let ahead = min(1.0, MAX_SPEED / max(length(collider.velocity.xz), 1e-6));
  let upwards = min(1.0, MAX_SPEED / max(abs(collider.velocity.y), 1e-6));
  collider.velocity *= vec3f(ahead, upwards, ahead);

  collider.center += collider.velocity;
  collider.rotation = turned(collider.rotation, collider.angularVelocity);

  collider.lastVelocity = collider.velocity;
  // An endless sea has no bottom for solids either, so nothing floating can run aground.
  if (params.isEndless == 1) {
    storeCollider(index, collider);
    return;
  }
  let size = params.worldSize;
  let margin = min(reach(collider), 0.5 * size);
  if (isBoat(collider.shape) && collider.center.y < margin.y) {
    collider = pushedByFloor(collider);
  }
  let inside = clamp(collider.center, margin, size - margin);
  let hit = inside != collider.center;
  let inwards = (inside - collider.center) * collider.velocity > vec3f(0.0);
  collider.velocity = select(collider.velocity, -BOUNCE * collider.velocity, hit & !inwards);
  collider.center = inside;
  collider.lastVelocity = collider.velocity;

  storeCollider(index, collider);
}
`,nd=`// Step 1 of 4: every particle adds its mass, momentum and internal forces to nearby grid nodes.
//
// Many particles add to the same nodes, and adding in main memory is slow. Particles are sorted, so
// the 64 of a workgroup are close together. They first add up their shares in a box of nodes in the
// fast memory of the workgroup, and then only the sums go to the grid.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> particles: array<ParticleRow>;
@group(0) @binding(2) var<storage, read_write> accumulator: array<AccumulatorCell>;

const BULK_VISCOSITY = 0.3;

// Nodes. Fits the particles of a workgroup, see sort-key.wgsl, with room to drift until the next sort.
const BOX = vec3i(8, 6, 6);
const BOX_NODES = 288u;
// Further than any cell.
const FAR = 1 << 20;

// In fixed point: first the momentum of every node along x, then y, then z, then the mass. In that order
// the particles do not get in each other's way, because they mostly add to different memory banks.
var<workgroup> box: array<atomic<i32>, 4 * BOX_NODES>;
// Lowest node of the box.
var<workgroup> sharedCorner: vec3i;
// Where the particles are: how many, the sum of their cells, the highest one, and FAR minus the lowest one.
// Workgroup memory starts at zero, which is why the last one is turned around.
var<workgroup> count: atomic<i32>;
var<workgroup> sum: array<atomic<i32>, 3>;
var<workgroup> highest: array<atomic<i32>, 3>;
var<workgroup> lowest: array<atomic<i32>, 3>;

// Tait equation of state.
fn pressureAt(density: f32) -> f32 {
  let ratio = density / params.restDensity;
  let ratio2 = ratio * ratio;
  return params.stiffness * (ratio2 * ratio2 * ratio2 * ratio - 1.0);
}

// Velocity gradient of the momentum that a particle hands out.
fn affineMomentum(particle: Particle) -> mat3x3f {
  let density = max(particle.density, 1e-3);

  // Bulk viscosity resists only compression and expansion. It stops the pool from ringing like a
  // spring and leaves waves and swirls alone.
  let divergence = particle.affine[0].x + particle.affine[1].y + particle.affine[2].z;
  let damping = BULK_VISCOSITY * density * divergence;
  // Negative pressure is dropped, so water splits instead of pulling itself together.
  let pressure = max(0.0, pressureAt(density) - damping);

  let identity = mat3x3f(1, 0, 0, 0, 1, 0, 0, 0, 1);
  let strain = particle.affine + transpose(particle.affine);
  let stress = strain * (params.viscosity * density) - identity * pressure;

  // MLS-MPM: the stress term joins the affine velocity, so one matrix carries both.
  // The 4 is the inverse inertia of the quadratic kernel. Particles have unit mass.
  return particle.affine - stress * (4.0 / density);
}

// Momentum and mass that a particle gives to a node, in fixed point.
//
// With only a gradient, a particle hands out its velocity as a straight slope. Whatever curves inside of the
// kernel is lost in every substep, and swirls soon stop. The twist gives back the part that grows with xy, yz
// and zx, and adds up to nothing over all nodes. The part with xx, yy and zz would keep even more, but with it
// a deep pool never came to rest.
fn shareOf(particle: Particle, gradient: mat3x3f, fraction: vec3f, step: vec3i, weight: f32) -> vec4i {
  let toNode = vec3f(step - 1) - fraction;
  var velocity = particle.velocity + gradient * toNode;
  if (HAS_TWIST) {
    velocity += particle.twist * (toNode * toNode.yzx);
  }
  let momentum = weight * velocity;
  return vec4i(round(vec4f(momentum, weight) * FIXED_POINT_SCALE));
}

fn addToGrid(node: vec3i, share: vec4i) {
  let place = nodesAt(node);
  let index = cellIndex(place.cell);
  let mirrored = share.xyz * vec3i(place.mirror);
  atomicAdd(&accumulator[index].momentumX, mirrored.x);
  atomicAdd(&accumulator[index].momentumY, mirrored.y);
  atomicAdd(&accumulator[index].momentumZ, mirrored.z);
  atomicAdd(&accumulator[index].mass, share.w);
}

fn measureGroup(cell: vec3i) {
  atomicAdd(&count, 1);
  for (var axis = 0; axis < 3; axis++) {
    atomicAdd(&sum[axis], cell[axis]);
    atomicMax(&highest[axis], cell[axis]);
    atomicMax(&lowest[axis], FAR - cell[axis]);
  }
}

// Fits all particles if that is possible. Otherwise the box is around the average, so that a single droplet
// far away does not move it off the others.
fn placeBox() -> vec3i {
  var corner: vec3i;
  for (var axis = 0; axis < 3; axis++) {
    let average = atomicLoad(&sum[axis]) / max(atomicLoad(&count), 1);
    let middle = average - (BOX[axis] - 1) / 2;
    let least = atomicLoad(&highest[axis]) + 2 - BOX[axis];
    let most = FAR - atomicLoad(&lowest[axis]) - 1;
    corner[axis] = select(middle, clamp(middle, least, most), least <= most);
  }
  return corner;
}

fn scatter(particle: Particle, corner: vec3i) {
  let fraction = fractionAt(particle.position);
  let weights = weightsAt(fraction);
  let gradient = affineMomentum(particle);
  let first = vec3i(floor(particle.position)) - 1;
  let inBox = first - corner;
  let fits = all(inBox >= vec3i(0)) && all(inBox + 2 < BOX);
  let start = u32(inBox.x + BOX.x * (inBox.y + BOX.y * inBox.z));

  // Two loops, because compilers cannot unroll one that does both.
  if (!fits) {
    // Spray that has left its neighbours.
    for (var z = 0; z < 3; z++) {
      for (var y = 0; y < 3; y++) {
        for (var x = 0; x < 3; x++) {
          let step = vec3i(x, y, z);
          let weight = weights[x].x * weights[y].y * weights[z].z;
          addToGrid(first + step, shareOf(particle, gradient, fraction, step, weight));
        }
      }
    }
    return;
  }
  for (var z = 0; z < 3; z++) {
    for (var y = 0; y < 3; y++) {
      for (var x = 0; x < 3; x++) {
        let step = vec3i(x, y, z);
        let weight = weights[x].x * weights[y].y * weights[z].z;
        let share = shareOf(particle, gradient, fraction, step, weight);
        let node = start + u32(x + BOX.x * (y + BOX.y * z));
        atomicAdd(&box[node], share.x);
        atomicAdd(&box[node + BOX_NODES], share.y);
        atomicAdd(&box[node + 2u * BOX_NODES], share.z);
        atomicAdd(&box[node + 3u * BOX_NODES], share.w);
      }
    }
  }
}

@compute @workgroup_size(64)
fn main(
  @builtin(global_invocation_id) id: vec3u,
  @builtin(local_invocation_index) invocation: u32,
) {
  let exists = id.x < params.particleCount && !isParked(id.x);
  if (exists) {
    measureGroup(vec3i(floor(particlePosition(id.x))));
  }
  workgroupBarrier();
  if (invocation == 0u) {
    sharedCorner = placeBox();
  }
  let corner = workgroupUniformLoad(&sharedCorner);

  if (exists) {
    scatter(loadParticle(id.x), corner);
  }
  workgroupBarrier();

  for (var i = invocation; i < BOX_NODES; i += 64u) {
    let mass = atomicLoad(&box[i + 3u * BOX_NODES]);
    if (mass == 0) {
      continue;
    }
    let momentum = vec3i(
      atomicLoad(&box[i]),
      atomicLoad(&box[i + BOX_NODES]),
      atomicLoad(&box[i + 2u * BOX_NODES]),
    );
    let node = vec3i(i32(i) % BOX.x, i32(i) / BOX.x % BOX.y, i32(i) / (BOX.x * BOX.y));
    addToGrid(corner + node, vec4i(momentum, mass));
  }
}
`,rd=`// Gives a floating solid momentum at a point that is \`arm\` away from its centre. What it takes from the
// water this way is what makes things float.
fn react(index: u32, arm: vec3f, momentum: vec3f) {
  let torque = cross(arm, momentum) / colliders[index].radius;
  for (var axis = 0; axis < 3; axis++) {
    atomicAdd(&reactions[index].force[axis], i32(round(momentum[axis] * REACTION_SCALE)));
    atomicAdd(&reactions[index].torque[axis], i32(round(torque[axis] * REACTION_SCALE)));
  }
}
`,id=`// What the water did to each floating solid during a substep, in fixed point.
//
// Torque is divided by the solid's radius, so it stays in the same range as the force.
const REACTION_SCALE = 16384.0;

struct Reaction {
  force: array<atomic<i32>, 3>,
  torque: array<atomic<i32>, 3>,
}
`,ad=`// Replaces the oldest particles by new ones. Only needed once sorting has mixed up the order.

struct Incoming {
  // Id of the first particle to replace.
  first: u32,
  count: u32,
  // Rows are laid out as in the buffer of all particles, but only \`count\` apart.
  @align(16) rows: array<vec4u>,
}

@group(0) @binding(0) var<storage, read> incoming: Incoming;
@group(0) @binding(1) var<storage, read_write> particles: array<ParticleRow>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  // Ids go up to the capacity and then start again at zero.
  if (id.x >= ROW) {
    return;
  }
  let place = (particleId(id.x) + ROW - incoming.first) % ROW;
  if (place >= incoming.count) {
    return;
  }
  for (var row = 0u; row < PARTICLE_ROWS; row++) {
    particles[row * ROW + id.x] = incoming.rows[row * incoming.count + place];
  }
}
`,od=`// Step 2 of 4: turn accumulated momentum into velocity, then apply gravity, stirring and solids.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> accumulator: array<AccumulatorCell>;
// xyz is velocity, w is mass.
@group(0) @binding(2) var<storage, read_write> grid: array<vec4f>;
@group(0) @binding(3) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;
@group(0) @binding(4) var<storage, read_write> reactions: array<Reaction, MAX_COLLIDERS>;

// Cells per substep. Only reached by stray droplets and very fast colliders.
const MAX_SPEED = 0.9;
// Half a cell. Solids stop the water in every cell that they reach into.
const CELL_REACH = 0.5;

// Sets the pace of a looped tank around the seam, and calms waves there so that a wake does not come
// back around. The rest of the tank is left to the physics.
fn drive(velocity: vec3f, position: vec3f) -> vec3f {
  if (params.isLooped == 0) {
    return velocity;
  }
  let fromSeam = min(position.x, f32(params.gridSize.x) - position.x);
  let falloff = 1.0 - smoothstep(0.0, params.streamReach, fromSeam);
  let stream = vec3f(params.streamSpeed, 0.0, 0.0);
  return mix(velocity, stream, falloff * params.streamStrength);
}

// Free-slip solids: water can slide along or leave them, but not enter.
fn collideWithSolids(velocity: vec3f, position: vec3f, mass: f32) -> vec3f {
  var result = velocity;
  for (var i = 0u; i < params.colliderCount; i++) {
    // Loading a whole collider costs more than this, and most are far away.
    if (colliders[i].shape == SHAPE_NONE ||
      distance(position, colliders[i].center) > colliders[i].radius + CELL_REACH) {
      continue;
    }
    let collider = loadCollider(i);
    let surface = colliderSurface(collider, position);
    if (surface.distance >= CELL_REACH) {
      continue;
    }
    let approach = dot(result - colliderVelocityAt(collider, position), surface.normal);
    let push = -surface.normal * min(approach, 0.0);
    result += push;
    if (collider.inverseMass > 0.0) {
      react(i, position - collider.center, -push * mass);
    }
  }
  return result;
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let index = id.x;
  if (index >= arrayLength(&grid)) {
    return;
  }
  // Reading also empties the accumulator for the next substep. Do it before any early return.
  let mass = fromFixed(atomicExchange(&accumulator[index].mass, 0));
  let momentum = vec3f(
    fromFixed(atomicExchange(&accumulator[index].momentumX, 0)),
    fromFixed(atomicExchange(&accumulator[index].momentumY, 0)),
    fromFixed(atomicExchange(&accumulator[index].momentumZ, 0)),
  );
  if (mass <= 0.0) {
    grid[index] = vec4f(0.0);
    return;
  }

  let cell = cellAt(index);
  let position = vec3f(cell) + 0.5;

  var velocity = momentum / mass + params.gravity;
  velocity = drive(velocity, position);
  velocity *= (1.0 - edgeDamping(position.xz)) * (1.0 - holdBack(cell));
  velocity = stir(velocity, position);
  velocity = collideWithSolids(velocity, position, mass);
  velocity *= min(1.0, MAX_SPEED / max(length(velocity), 1e-6));
  grid[index] = vec4f(velocity, mass);
}
`,sd=`// Lists the particles that can be seen: those without full cells all around them.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> particles: array<ParticleRow>;
@group(0) @binding(2) var<storage, read> grid: array<vec4f>;
@group(0) @binding(3) var<storage, read_write> surface: SurfaceList;
struct Viewer {
  // In cells, like the particles.
  position: vec3f,
  // Cells from it up to which loose particles are drawn in pieces. 0 is never.
  reach: f32,
}
@group(0) @binding(4) var<uniform> viewer: Viewer;

// Share of full water from which a cell hides what is behind it.
const FULL = 0.75;

// Share of the density at rest between which a particle counts as loose. Others melt into one surface.
const LOOSE = vec2f(0.75, 1.0);

const SIDES = array(
  vec3i(0, 1, 0),
  vec3i(1, 0, 0),
  vec3i(-1, 0, 0),
  vec3i(0, 0, 1),
  vec3i(0, 0, -1),
  vec3i(0, -1, 0),
);

// How much water is in a cell, as a share of what fits in.
fn fullness(cell: vec3i) -> f32 {
  // Nobody looks up through the floor.
  if (cell.y < 0) {
    return 1.0;
  }
  let inside = cell - params.windowOrigin;
  if (any(inside < vec3i(0)) || any(inside >= vec3i(params.gridSize))) {
    return 0.0;
  }
  return grid[cellIndex(storedCell(cell))].w / params.restDensity;
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= params.particleCount || isParked(id.x)) {
    return;
  }
  let cell = vec3i(particlePosition(id.x));
  var emptiest = 1.0;
  var fullest = fullness(cell);
  var sides = SIDES;
  for (var i = 0; i < 6; i++) {
    let full = fullness(cell + sides[i]);
    emptiest = min(emptiest, full);
    fullest = max(fullest, full);
  }
  if (emptiest > FULL) {
    return;
  }
  // Its own density follows slowly, so what is thrown up would count as packed for a while. In that case the
  // cells around it tell.
  let density = min(particleDensity(id.x) / params.restDensity, fullest);
  let looseness = 1.0 - smoothstep(LOOSE.x, LOOSE.y, density);
  let away = distance(particlePosition(id.x), viewer.position);
  let share = splitShare(looseness, away, viewer.reach);
  if (share > 0.0 && atomicAdd(&surface.splitCount, 1u) < MOST_SPLIT) {
    let first = atomicAdd(&surface.count, PIECES);
    for (var i = 0u; i < PIECES; i++) {
      surface.particles[first + i] = pieceEntry(id.x, i, looseness);
    }
    return;
  }
  surface.particles[atomicAdd(&surface.count, 1u)] = id.x;
}
`,cd=2**16,ld=8,ud=`
const MOST_SPLIT = ${cd}u;
struct SurfaceList {
  vertexCount: u32,
  count: atomic<u32>,
  firstVertex: u32,
  firstInstance: u32,
  splitCount: atomic<u32>,
  padding: array<u32, 3>,
  particles: array<u32>,
}
`,dd=new Uint32Array([4,0,0,0,0,0,0,0]),fd=class{buffer;#e;#t;#n;constructor(e,{params:t,particles:n,grid:r,format:i,maxParticles:a}){this.#e=e;let{STORAGE:o,INDIRECT:s,COPY_DST:c,COPY_SRC:l}=GPUBufferUsage;this.buffer=e.createBuffer({label:`surface particles`,size:dd.byteLength+(a+cd*ld)*4,usage:o|s|c|l}),this.#t=e.createBuffer({label:`viewer`,size:16,usage:GPUBufferUsage.UNIFORM|c}),this.#n=V(e,`find surface`,[B,i.wgsl,ro,ud,sd],[t,n,r,this.buffer,this.#t])}setViewer(e,t){this.#e.queue.writeBuffer(this.#t,0,new Float32Array([...e,t]))}reset(){this.#e.queue.writeBuffer(this.buffer,0,dd)}step(e,t){H(e,this.#n,t)}destroy(){this.buffer.destroy(),this.#t.destroy()}};function pd(e,{cellSize:t,timeStep:n},{time:r,corner:i,depth:a,gravity:o}){let s=new A(on,8);return e.slice(0,8).forEach(({height:e,length:c,direction:l},u)=>{let d=Math.hypot(...l);if(!(e>0&&c>0&&d>0))return;let f=l[0]/d,p=l[1]/d,m=2*Math.PI/c,h=Math.sqrt(Math.max(o,0)*m*Math.tanh(m*a)),g=m*(f*i[0]+p*i[2])-h*r;s.set(u,{slope:[f*m*t,p*m*t],phase:g%(2*Math.PI),frequency:h*n,amplitude:e/2/t,steepness:m*e/2})}),s.data}var md=({sea:e})=>e?.isSmooth?e.windowStep/2:0;function hd({gridSize:e,worldSize:t,tankOrigin:n,cellSize:r,sea:i},a){let o=(a,o)=>{let s=i?.windowStep??1,c=(o-n[a])/r-e[a]/2,l=Math.round(c/s)*s;return Math.min(Math.max(l,0),t[a]-e[a])},s=(i,a)=>{let o=(a-n[i])/r-e[i]/2;return Math.min(Math.max(o,0),t[i]-e[i])},c=o(0,a[0]),l=o(2,a[1]),u=e=>e||i?.isEndless?1:0;return{origin:[c,0,l],smoothOrigin:i?.isSmooth?[s(0,a[0]),s(2,a[1])]:[c,l],openSides:[u(c>0),u(l>0),u(c+e[0]<t[0]),u(l+e[2]<t[2])]}}var gd=2**18,_d=L+R,ef=id,tf=16,nf=16,rf=24,af=.02,of=.08,sf=.12,cf=.15,lf=class{device;config;particleBuffer;colliders;foam;ripples;format;surface;sea;sortInterval=0;findsSurface=!1;gridBuffer;reactionBuffer;coupled=[];#e=new A(an);#t;#n;#r;#i;#a;#o;#s;machinery;#c=null;#l=0;#u=!1;#d=0;#f=0;#p=null;#m=0;#h=!1;#g=!1;#_;#v=[0,0];#y;#b=[0,0];#x=null;seabed;#S;#C=[];#w=null;#T=0;#E=0;constructor(e,t,n={}){this.device=e,this.config=t;let{gridSize:r,maxParticles:i}=t;this.format=pc(n.compactParticles??!1,i,n.keepSwirls??!1),this.#_=hd(t,this.#v),this.#S=n.seabed!==void 0,this.seabed=new gu(e,n.seabed??null),this.#r=r[0]*r[1]*r[2];let a=(t,n,r)=>e.createBuffer({label:t,size:n,usage:r}),{STORAGE:o,UNIFORM:s,COPY_DST:c,COPY_SRC:l}=GPUBufferUsage;this.particleBuffer=a(`particles`,mc(this.format),o|c|l),this.#n=a(`grid accumulator`,this.#r*tf,o),this.gridBuffer=a(`grid`,this.#r*nf,o),this.#t=a(`simulation params`,an.size,s|c),this.reactionBuffer=a(`collider reactions`,24*rf,o),this.colliders=new gs(e,t),this.#e.set(0,{gridSize:r,restDensity:4,stiffness:t.stiffness,timeStep:t.timeStep,cellSize:t.cellSize,densityCorrection:t.densityCorrection,isLooped:+!!t.isLooped,streamStrength:1-Math.exp(-t.timeStep/of),streamReach:r[0]*sf,hasSea:+!!t.sea,worldSize:t.worldSize,edgeWidth:t.sea?.edgeWidth??2,isEndless:+!!t.sea?.isEndless,hasSeabed:+!!this.#S,seabedScale:t.cellSize/this.seabed.pixel}),this.setViscosity(t.viscosity),this.setFoamSpeed(1);let u={params:this.#t,particles:this.particleBuffer,format:this.format,grid:this.gridBuffer,colliders:this.colliders.buffer};this.sea=t.sea&&new pu(e,t,{...u,seabed:this.seabed.texture,hasSeabed:this.#S});let d=[L,R];this.#i=V(e,`particles to grid`,[B,this.format.wgsl,ia,_u,nd],[this.#t,this.particleBuffer,this.#n]),this.#a=V(e,`update grid`,[...d,B,iu,_u,id,rd,...this.sea?[G,ra]:[oa],od],[this.#t,this.#n,this.gridBuffer,this.colliders.buffer,this.reactionBuffer,...this.sea?[this.sea.columns]:[]]),this.#o=V(e,`move colliders`,[...d,B,dn,id,td],[this.#t,this.colliders.buffer,this.reactionBuffer]),this.#s=V(e,`grid to particles`,[...d,B,this.format.wgsl,this.format.storeWgsl,ia,ed],[this.#t,this.particleBuffer,this.gridBuffer,this.colliders.buffer]),this.machinery=new di(e,t,u),this.foam=new fa(e,{...u,sea:this.sea,capacity:Math.min(n.maxFoam??gd,i),liveOnly:n.liveFoamOnly??!0});let f=n.rippleDetail??0;this.ripples=f>0?new el(e,t,{...u,detail:f}):null,this.surface=new fd(e,{...u,maxParticles:i}),this.#y=this.sea&&t.sea?.isEndless?new oc(e,t,{...u,foam:this.foam.buffer,sea:this.sea}):null}get particleCount(){return this.#l}get surfaceIsCurrent(){return this.#g}get coveredArea(){let{cellSize:e,gridSize:t}=this.config,n=l(this.#D,d(this.#_.origin,e));return{min:n,max:l(n,d(t,e))}}get drawnArea(){let{cellSize:e,gridSize:t}=this.config,n=md(this.config),[r,i]=this.#_.smoothOrigin,a=this.#D,o=[a[0]+(r+n)*e,a[2]+(i+n)*e];return{min:o,max:[o[0]+(t[0]-2*n)*e,o[1]+(t[2]-2*n)*e]}}get drift(){let[e,t]=this.#b;return[e*this.config.cellSize,0,t*this.config.cellSize]}get gridStart(){let{origin:e}=this.#_;return[e[0]+this.#b[0],e[2]+this.#b[1]]}get driftCells(){return this.#b}get#D(){return l(this.config.tankOrigin,this.drift)}get waterDepth(){return gr(this.config,this.#O,this.#f)*this.config.cellSize}settledHeight(e,t){let{cellSize:n}=this.config,r=e=>gr(this.config,e/n,this.#f)*n;return r(t)-r(Math.max(t-e,0))}get#O(){let{gridSize:e}=this.config;return this.#l/(4*e[0]*e[2])}moveWindow(e){this.#v=e,this.#l>0||(this.#j().some(e=>e!==0)&&this.colliders.jump(this.drift),this.sea?.markBedsOld())}noticeSeabed(){this.sea?.noticeSeabed()}setSwells(e){this.#C=e}leaveHulls(){this.#u=!0}addParticles(e,t=[0,0,0]){let{maxParticles:n}=this.config,r=Math.min(e.length/3,n);if(r===0)return;let i=this.#P(e,r,t);this.#h&&this.#l===n?this.#I(i,r):this.#F(i,r),this.#d=(this.#d+r)%n,this.#l=Math.min(this.#l+r,n),this.#g=!1}clear(){this.#x=null,this.#l=0,this.#d=0,this.#h=!1,this.#m=0,this.#g=!1,this.foam.clear(),this.ripples?.clear(),this.sea?.clear()}setGravity(e){let{timeStep:t,cellSize:n}=this.config,[r,i,a]=d(e,t**2/n);this.#f=-i,this.#y?this.#e.set(0,{gravity:[0,i,0]}):this.#e.set(0,this.sea?{gravity:[0,i,0],tilt:[r,a]}:{gravity:[r,i,a]})}setViscosity(e){let{timeStep:t,cellSize:n}=this.config,r=e*t/n**2;this.#e.set(0,{viscosity:Math.min(r,cf)})}setStream(e){this.#e.set(0,{streamSpeed:this.#L([e,0,0])[0]})}setFoamSpeed(e){this.#e.set(0,{foamSpeed:e})}setStir(e){this.#w=e}#k(){let e=this.#w;e?this.#e.set(0,{stirOrigin:function(e,t){let{tankOrigin:n,cellSize:r}=e;return[(t[0]-n[0])/r,(t[1]-n[1])/r,(t[2]-n[2])/r]}(this.config,u(e.origin,this.drift)),stirDirection:e.direction,stirRadius:e.radius/this.config.cellSize,stirVelocity:this.#L(e.velocity),stirStrength:1-Math.exp(-this.config.timeStep/af)}):this.#e.set(0,{stirStrength:0})}setColliders(e,t){this.colliders.update(e,t),this.machinery.update(this.colliders.slots,t)}placeGrid(e){if(this.#x||!this.#A(e))return;let t=this.#_;this.#x={previous:t,shift:this.#j()}}get isJumping(){let{sea:e}=this.config;if(!e||!this.#x)return!1;let{previous:t,shift:n}=this.#x,{origin:r}=this.#_,i=Math.abs(r[0]+n[0]-t.origin[0]),a=Math.abs(r[2]+n[1]-t.origin[2]);return Math.max(i,a)>e.edgeWidth}#A(e){return e>0&&(this.#l>0||this.coupled.length>0)}step(e,t){let n=this.#l>0;if(!this.#A(t))return;this.placeGrid(t);let{previous:r,shift:i}=this.#x;this.#x=null;let[a,o]=i,s=a!==0||o!==0,c=u(r.origin,[a,0,o]),l=sc(this.#b,this.config.gridSize);s&&(this.colliders.drift=this.drift,this.sea?.markBedsOld()),this.#k(),this.#M(t);let d=md(this.config);if(this.#e.set(0,{particleCount:this.#l,substeps:t,frame:this.#E++,waterDepth:this.waterDepth/this.config.cellSize,unsquashedDepth:this.#O,windowOrigin:this.#_.origin,openSides:this.#_.openSides,previousOrigin:c,previousOpenSides:r.openSides,drawnOrigin:this.#_.smoothOrigin.map(e=>e+d),drawnInset:d,isFresh:+!!this.#u,shift:[a,0,o],gridOffset:[l[0],0,l[1]],colliderCount:this.colliders.count,machineCount:this.machinery.count,seaOffset:sc(this.#b,this.config.worldSize),seabedCorner:this.seabed.pixelAt(this.#D[0],this.#D[2])}),this.device.queue.writeBuffer(this.#t,0,this.#e.data),s){let t=e.beginComputePass({label:`drift`});this.#y?.record(t,this.#l),t.end()}this.#N(e);let f=this.#_.origin.some((e,t)=>e!==c[t]);f&&this.sea?.expectArrivals(e);let p=e.beginComputePass({label:`fluid simulation`});this.sea?.prepare(p),f?this.sea?.moveWindow(p,this.#l):this.#u&&this.sea?.leaveHulls(p,this.#l),this.#u=!1;for(let e=0;e<t;e++){n&&H(p,this.#i,this.#l),H(p,this.#a,this.#r),this.machinery.step(p);for(let e of this.coupled)e(p);H(p,this.#o),this.sea?.substep(p),n&&H(p,this.#s,this.#l)}n&&(this.foam.step(p,this.#l),this.ripples?.step(p)),this.sea?.finish(p,this.#l),this.findsSurface&&n&&(this.surface.reset(),this.surface.step(p,this.#l)),this.#g=this.findsSurface&&n,p.end()}destroy(){this.particleBuffer.destroy(),this.#n.destroy(),this.gridBuffer.destroy(),this.#t.destroy(),this.reactionBuffer.destroy(),this.colliders.destroy(),this.machinery.destroy(),this.foam.destroy(),this.ripples?.destroy(),this.surface.destroy(),this.sea?.destroy(),this.seabed.destroy(),this.#p?.destroy()}#j(){let{cellSize:e}=this.config,t=()=>[this.#v[0]-this.#b[0]*e,this.#v[1]-this.#b[1]*e],n=this.#y?.shiftTowards(t())??[0,0];return this.#b=[this.#b[0]+n[0],this.#b[1]+n[1]],this.#_=hd(this.config,t()),n}#M(e){let{timeStep:t,cellSize:n}=this.config;if(this.#T+=e*t,!this.sea)return;let r=pd(this.#C,this.config,{time:this.#T,corner:this.#D,depth:this.waterDepth,gravity:this.#f*n/t**2});this.device.queue.writeBuffer(this.sea.swells,0,r)}#N(e){this.sortInterval<=0||this.#m-->0||(this.#m=this.sortInterval-1,this.#p??=new ll(this.device,{params:this.#t,particles:this.particleBuffer,format:this.format,gridSize:this.config.gridSize}),this.#p.record(e,this.#l),this.#h=!0)}#P(e,t,n){let{rows:r,densityAtRest:i}=this.format,{cellSize:a,maxParticles:o}=this.config,s=this.#D,c=new Uint32Array(t*r*16/4),l=new Float32Array(c.buffer),u=this.#L(n);for(let n=0;n<t;n++){let r=4*n;for(let t=0;t<3;t++){let i=e[n*3+t];l[r+t]=(i-s[t])/a}c[r+3]=i;let d=4*(t+n);l.set(u,d),c[d+3]=(this.#d+n)%o}return c}#F(e,t){let{rows:n,capacity:r}=this.format,{queue:i}=this.device,a=Math.min(t,r-this.#d);for(let o=0;o<n;o++){let n=o*t*16,s=o*r*16,c=a*16,l=s+this.#d*16;if(i.writeBuffer(this.particleBuffer,l,e.buffer,n,c),a<t){let r=t*16-c;i.writeBuffer(this.particleBuffer,s,e.buffer,n+c,r)}}}#I(e,t){let n=new Uint32Array([this.#d,t,0,0]),r=this.device.createBuffer({label:`incoming particles`,size:n.byteLength+e.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});this.device.queue.writeBuffer(r,0,n),this.device.queue.writeBuffer(r,n.byteLength,e),this.#c??=ri(this.device,`recycle particles`,[this.format.wgsl,ad]);let i=ii(this.device,this.#c,[r,this.particleBuffer]),a=this.device.createCommandEncoder({label:`recycle particles`}),o=a.beginComputePass({label:`recycle particles`});H(o,i,this.#l),o.end(),this.device.queue.submit([a.finish()]),r.destroy()}#L(e){return d(e,this.config.timeStep/this.config.cellSize)}},uf=.25;function df(e,t,n){let r=n=>Math.max(0,Math.floor((e.max[n]-e.min[n])/t+1e-6)),[i,a,o]=[r(0),r(1),r(2)],s=(t,n)=>(e.max[t]-e.min[t])/Math.max(n,1),[c,l]=[s(0,i),s(2,o)],u=new Float32Array(i*a*o*3),d=()=>.5+(n()-.5)*uf,f=0;for(let n=0;n<a;n++)for(let r=0;r<o;r++)for(let a=0;a<i;a++)u[f++]=e.min[0]+(a+d())*c,u[f++]=e.min[1]+(n+d())*t,u[f++]=e.min[2]+(r+d())*l;return u}var ff={width:2,height:1,depth:1},pf=.4,mf=.6,hf=58,gf=[1.5,2],_f=1,ep=.18,tp=4;async function np(e,t={}){let n=await o();try{let r=await c(n,()=>new rp(n,e,t));return await r.show(),(t.autoplay??!0)&&r.play(),r}catch(e){throw n.destroy(),e}}var rp=class{tank;colliders;emitters;camera;#e;#t;#n;#r;#i;#a;#o=new ls;#s;#c;#l;#u=new Set;#d;#f;#p;#m;#h;#g=new ot;#_;#v;#y;#b;#x;#S;#C=0;#w=0;#T=0;#E=!1;constructor(e,t,n){let{fill:r=pf,gravity:i=[0,-9.81,0]}=n;if(typeof r==`number`&&!(r>=0&&r<=1))throw new E(`invalid-option`,`fill must be between 0 and 1`);let{realTimeFps:a=hf}=n;if(!(a>0))throw new E(`invalid-option`,`realTimeFps must be greater than 0`);if(n.endless&&!n.detailArea)throw new E(`invalid-option`,`endless needs a detailArea`);if(n.seabed&&!n.endless)throw new E(`invalid-option`,`seabed needs endless`);if(n.swell?.length&&!n.detailArea)throw new E(`invalid-option`,`swell needs a detailArea`);let o=n.tank??ff,s=te(n.performance),c=ip(n,o,r),l=function(e){let{tank:t,cells:n,gravity:r,viscosity:i,maxFill:a}=e;if(z(`tank.width`,t.width),z(`tank.height`,t.height),z(`tank.depth`,t.depth),z(`cells`,n),!(a>0&&a<=1))throw new E(`invalid-option`,`maxFill must be greater than 0 and at most 1`);if(!(i>=0))throw new E(`invalid-option`,`viscosity cannot be negative`);let{window:o,stepSize:s=sr}=e;o&&(z(`detailArea.width`,o.width),z(`detailArea.depth`,o.depth),z(`detailArea.edge`,o.edge));let c={width:Math.min(o?.width??1/0,t.width),depth:Math.min(o?.depth??1/0,t.depth)},l=c.width*t.height*c.depth,{windowStep:u=1}=e,f=e=>o?Math.max(Math.round(e/u),1)*u:e,m=(e,t)=>Math.max(nr,Math.round(e/t)),h=e=>[f(m(c.width,e)),m(t.height,e),f(m(c.depth,e))],g=hr(Math.cbrt(l/n),h),_=e=>m(e,g),v=h(g),y=o!==void 0&&(e.isEndless??!1),b=y?80:0,x=[Math.max(f(_(t.width)),v[0]+b),v[1],Math.max(f(_(t.depth)),v[2]+b)],[S,C,w]=d(x,g),T={width:S,height:C,depth:w},ee=Math.max(p(r),fr),D=Math.min(e.maxWaterDepth??T.height,T.height);z(`maxWaterDepth`,D);let O=or*Math.sqrt(ee*D),te=s*g/O,ne=Math.min(e.fillDepth??D,D)/O;return{tank:T,tankOrigin:[-T.width/2,0,-T.depth/2],cellSize:g,particleSpacing:g/Math.cbrt(4),timeStep:te,gridSize:v,worldSize:x,sea:o?{edgeWidth:Math.max(o.edge/g,rr),isEndless:y,windowStep:u,isSmooth:e.smoothWindow??!0,horizon:Math.max(e.horizon??pr*Math.max(S,w),S,w)}:null,maxParticles:Math.min(Math.ceil(v[0]*v[1]*v[2]*4*a),cr),stiffness:4*s**2/ar,viscosity:i,isLooped:e.isLooped??!1,densityCorrection:1-Math.exp(-te/(mr*ne))}}({tank:o,window:c,isEndless:n.endless??!1,smoothWindow:n.detailArea?.smooth,horizon:n.horizon,windowStep:n.extensions?.length?tp:1,cells:op(n,{...o,...c},r),stepSize:s.stepSize,maxWaterDepth:function(e,t,n){return e===`water`?ap(t,n):e===`tank`?void 0:e}(s.maxWaterDepth,o,r),fillDepth:ap(o,r),gravity:i,viscosity:n.viscosity??1e-6,isLooped:n.stream!==void 0,maxFill:n.maxFill??Math.max(mf,typeof r==`number`?r:0)});if(mc(pc(s.compactParticles,l.maxParticles,s.keepSwirls))>e.limits.maxStorageBufferBindingSize)throw new E(`invalid-option`,`This GPU cannot hold that many particles`);this.#_=s,this.#h=this.#v=n.detailArea?.center??[0,0],this.#y=n.swell??[],this.#b=n.appearance??{};let u=ie(this.#b,l.tank.height),f=t.getContext(`webgpu`);if(!f)throw new E(`unsupported`,`The canvas already has a different kind of context`);let m=navigator.gpu.getPreferredCanvasFormat();f.configure({device:e,format:m,alphaMode:`premultiplied`}),this.#e=e,this.#t=t,this.#n=f,this.#x=i,this.#S=n.stream??null,this.#p=n.pixelRatio??Math.min(Math.max(devicePixelRatio,gf[0]),gf[1]),this.tank=l.tank,this.colliders=n.colliders??[],this.emitters=n.emitters??[];let{width:h,height:g,depth:_}=l.tank,v=l.tankOrigin,b=[h/2,g,_/2];this.#d=typeof r==`number`?r:r.map(e=>function(e,t,n){let r=e=>[Math.min(Math.max(e[0],t[0]),n[0]),Math.min(Math.max(e[1],t[1]),n[1]),Math.min(Math.max(e[2],t[2]),n[2])];return{min:r(e.min),max:r(e.max)}}(e,v,b)),this.#r=new lf(e,l,{...s,seabed:n.seabed}),this.#m=n.seabed??null,this.#r.moveWindow(this.#v);let x=l.sea?.isEndless??!1,S=x?this.#r.coveredArea:{min:v,max:b};this.camera=new me(S.min,S.max,n.camera,x?{viewDistance:2*_n(l)}:{}),this.#r.foam.enabled=u.foam>0,this.#r.setFoamSpeed(u.foamSpeed),this.#i=new ss(f,m,this.#r,u,s),this.#O();let{gridBuffer:C,reactionBuffer:w,colliders:T}=this.#r;this.#f=(n.extensions??[]).map(t=>t.attach({device:e,tank:l.tank,tankOrigin:l.tankOrigin,cellSize:l.cellSize,timeStep:l.timeStep,gridSize:l.gridSize,isLooped:l.isLooped,isEndless:l.sea?.isEndless??!1,gravity:i,gridBuffer:C,colliderBuffer:T.buffer,reactionBuffer:w,colliderWgsl:_d,reactionWgsl:ef,seabed:n.seabed?{texture:this.#r.seabed.texture,corner:this.#r.seabed.corner,pixel:this.#r.seabed.pixel,changed:()=>this.#r.noticeSeabed()}:null}));for(let e of this.#f)this.#r.coupled.push(t=>e.substep(t));this.#a=new us(l.timeStep,1/a);let D=()=>x?this.#r.coveredArea:S;this.#s=new y(t,this.camera,D,{stir:n.interaction?.stir??!0,orbit:n.interaction?.orbit??!0}),this.reset();let O=e=>{this.#E||(this.destroy(),n.onError?.(e))};e.lost.then(e=>{e.reason!==`destroyed`&&O(new E(`device-lost`,e.message))}),e.addEventListener(`uncapturederror`,({error:e})=>{O(new E(`gpu-error`,e.message))}),this.#c=new ee(t,e=>this.#A(e)),this.#l=new ResizeObserver(()=>this.#M())}async show(){await Promise.all(this.#f.map(async({ready:e})=>e)),this.#l.observe(this.#t)}get gravity(){return this.#x}set gravity(e){this.#x=e}get stream(){return this.#S}set stream(e){if(this.#S===null)throw new E(`invalid-option`,`Pass the stream option to createWater first`);this.#S=e}set viscosity(e){this.#r.setViscosity(e)}setAppearance(e){this.#b={...this.#b,...e};let t=ie(this.#b,this.tank.height);this.#r.foam.enabled=t.foam>0,this.#r.setFoamSpeed(t.foamSpeed),this.#i.setAppearance(t)}get performance(){return this.#_}setPerformance(e){this.#_=ne(this.#_,e),this.#i.performance=this.#_,this.#O()}get detailCenter(){return this.#v}set detailCenter(e){this.#v=e,this.#r.moveWindow(e)}get swell(){return this.#y}set swell(e){this.#y=e}get particleCount(){return this.#r.particleCount}get time(){return this.#C}get pictureTime(){return this.#w}poseOf(e){let{position:t,rotation:n=x}=e;return this.#r.colliders.poseAt(e,this.#w)??{position:t,rotation:n}}get playing(){return this.#c.running}play(){this.#E||(this.#c.running=!0)}pause(){this.#c.running=!1}reset(){let e=b(1);this.#T=this.#C,this.#r.clear(),this.#r.setGravity(this.#x),this.detailCenter=this.#h,this.#r.colliders.reset(),this.#m&&this.#r.seabed.restore();for(let e of this.#f)e.reset();for(let t of this.#D()){let n=df(t,this.#r.config.particleSpacing,e);this.#r.addParticles(this.#k(n),[this.#S??0,0,0])}this.#r.leaveHulls(),this.#r.setColliders(this.colliders,0)}onFrame(e){return this.#u.add(e),()=>this.#u.delete(e)}destroy(){if(!this.#E){this.#E=!0,this.#c.destroy(),this.#l.disconnect(),this.#s.destroy(),this.#i.destroy();for(let e of this.#f)e.destroy();this.#r.destroy(),this.#n.unconfigure(),this.#e.destroy()}}#D(){if(typeof this.#d!=`number`)return this.#d;let{min:e,max:t}=this.#r.coveredArea;return[{min:e,max:[t[0],this.tank.height*this.#d,t[2]]}]}#O(){this.#r.sortInterval=this.#_.sortInterval,this.#r.findsSurface=this.#_.skipHiddenParticles}#k(e){let t=this.colliders.filter(en),n=this.#m;if(this.#f.length===0&&t.length===0&&!n)return e;let r=(e,r,i)=>n&&r<function(e,t,n){return Math.abs(t)<e.width/2&&Math.abs(n)<e.depth/2?e.height(t,n):0}(n,e,i)||this.#f.some(t=>t.occupies(e,r,i))||t.some(t=>tn(t,[e,r,i]));if(n){let t=typeof this.#d==`number`?this.tank.height*this.#d:0;for(let n=0;n<e.length;n+=3){let i=e[n+1];if(!r(e[n],i,e[n+2]))continue;let a=i<t?this.#r.settledHeight(i,t):i;e[n+1]=-Math.max(a,.001)}return e}let i=0;for(let t=0;t<e.length;t+=3){let[n,a,o]=[e[t],e[t+1],e[t+2]];r(n,a,o)||(e.copyWithin(i,t,t+3),i+=3)}return e.subarray(0,i)}#A(e){this.#w=this.#C+this.#j(e);for(let t of this.#u)t(e);let{targetFps:t,minPixelRatio:n}=this.#_;this.#g.update(e,t,n/this.#p)&&this.#N();let{config:r}=this.#r,i=this.#a.advance(e),a=i*r.timeStep;this.#C+=a,this.#r.setGravity(this.#x),this.#r.setSwells(this.#y),this.#r.setStream(this.#S??0);let o=this.#s.stir(e);this.#r.setStir(o),this.#r.setColliders(this.colliders,e);for(let e of this.emitters){let t=this.#o.emit(e,a,r.particleSpacing);this.#r.addParticles(t,e.velocity)}let{colliders:s}=this;this.#r.placeGrid(i),this.#r.isJumping&&(this.#T=this.#C);let c=this.#C-this.#T>_f;this.#r.foam.spawns=c||typeof this.#d!=`number`;let{gridStart:l,driftCells:u}=this.#r;this.#F(t=>{for(let n of this.#f)n.beginFrame(t,{elapsed:e,substeps:i,gravity:this.#x,stir:o,colliders:s,slots:this.#r.colliders.slots,gridStart:l,driftCells:u});this.#r.step(t,i),this.#r.colliders.recordRead(t),this.#P(t)}),this.#r.colliders.finishRead(this.#C)}#j(e){let t=this.#a.due(e),{timeStep:n}=this.#a;return this.#_.smoothMotion?t:Math.floor(t/n)*n}#M(){this.#N()&&this.#F(e=>this.#P(e))}#N(){let{clientWidth:e,clientHeight:t}=this.#t;if(e===0||t===0)return!1;let n=this.#e.limits.maxTextureDimension2D,r=this.#p*this.#g.scale;return this.#t.width=Math.min(Math.round(e*r),n),this.#t.height=Math.min(Math.round(t*r),n),!0}#P(e){let{width:t,height:n}=this.#t,r=this.camera.frame(t/n,this.#r.drift),i=this.#_.smoothMotion?this.#a.ahead:0,a=this.camera.frame(t/n),o=this.#f[0]?.render(e,a,{width:t,height:n},i);this.#i.render(e,r,i,o)}#F(e){let t=this.#e.createCommandEncoder({label:`water frame`});e(t),this.#e.queue.submit([t.finish()])}};function ip({detailArea:e,stream:t,extensions:n,endless:r},i,a){if(!e)return;if(typeof a!=`number`)throw new E(`invalid-option`,`detailArea needs fill to be a number`);if(n?.length&&!r)throw new E(`invalid-option`,`detailArea only works with extensions if it is endless`);if(t!==void 0)throw new E(`invalid-option`,`detailArea does not work with stream`);let{width:o,depth:s,edge:c=ep*Math.min(o,s)}=e;return{width:Math.min(o,i.width),depth:Math.min(s,i.depth),edge:c}}function ap(e,t){let n=typeof t==`number`?e.height*t:Math.max(...t.map(({max:e})=>e[1]));return n>0?n:void 0}function op({quality:e=`medium`,particles:t},n,r){if(t===void 0){if(!(e in tr))throw new E(`invalid-option`,`Unknown quality "${String(e)}"`);return tr[e]}if(!(t>0))throw new E(`invalid-option`,`particles must be greater than 0`);let i=typeof r==`number`?r:r.reduce((e,{min:t,max:n})=>e+(n[0]-t[0])*(n[1]-t[1])*(n[2]-t[2]),0)/(n.width*n.height*n.depth);if(!(i>0))throw new E(`invalid-option`,`particles needs some starting water to size the grid`);return t/(4*i)}var sp={dinghy:{model:`dinghy`,size:[1.1,.52,.5],density:460,color:`#a5402d`,thrust:160,steering:`outboard`,propellers:1,propellerRadius:.13,rudderArea:0,keelArea:.02},workboat:{model:`workboat`,size:[1.6,.66,.62],density:500,color:`#1f4e6b`,thrust:330,steering:`rudder`,propellers:1,propellerRadius:.18,rudderArea:.08,keelArea:.03},freighter:{model:`freighter`,size:[2.8,.8,.92],density:320,color:`#2b3a42`,thrust:640,steering:`rudder`,propellers:2,propellerRadius:.15,rudderArea:.13,keelArea:.06}},cp=.18;function lp({model:e,size:t,density:n,color:r},[i,a,o],s=0){return{shape:`boat`,model:e,position:[i,a+cp*t[1],o],rotation:[0,Math.sin(s/2),0,Math.cos(s/2)],size:t,density:n,color:r}}function up(e,t){let n=[...e];for(let e of n)e.addEventListener(`click`,()=>{for(let t of n)t.ariaPressed=String(t===e);t(e)})}var dp={ArrowUp:`forward`,KeyW:`forward`,ArrowDown:`back`,KeyS:`back`,ArrowLeft:`left`,KeyA:`left`,ArrowRight:`right`,KeyD:`right`},fp={slow:.45,normal:1,fast:1.9},pp=.7,mp=.35,hp=class{#e=new Map;#t=null;#n=fp.normal;#r=0;#i=0;constructor(e,t){up(t,e=>this.#n=fp[e.dataset.speed]),addEventListener(`keydown`,e=>this.#a(e)),addEventListener(`keyup`,e=>this.#e.delete(e.code)),addEventListener(`blur`,()=>this.#e.clear());for(let t of e){let e=t.dataset.command;t.addEventListener(`pointerdown`,n=>{t.setPointerCapture(n.pointerId),this.#e.set(`pointer ${n.pointerId}`,e)}),t.addEventListener(`lostpointercapture`,e=>{this.#e.delete(`pointer ${e.pointerId}`)}),t.addEventListener(`contextmenu`,e=>e.preventDefault())}}takeOver(e){this.#t=e,this.#r=0,this.#i=0}update(e){if(!this.#t||e<=0)return;let t=1-Math.exp(-e/mp);this.#r+=(this.#o(`forward`,`back`)-this.#r)*t,this.#i+=(this.#o(`left`,`right`)-this.#i)*t;let n=this.#r*this.#n*(this.#r<0?pp:1);this.#t.set(n,this.#i)}#a(e){let t=dp[e.code];!t||e.ctrlKey||e.metaKey||e.altKey||e.target instanceof HTMLInputElement&&e.code.startsWith(`Arrow`)||(e.preventDefault(),this.#e.set(e.code,t))}#o(e,t){let n=[...this.#e.values()];return Number(n.includes(e))-Number(n.includes(t))}},gp=.6,_p=.08,em=.18,tm=.22,nm=.4,rm=.25,im=[0,0,1];function am(e,t){let[n,r,i]=e.size,a=t.steering===`outboard`,o=a?_p:0,s=t.propellers===1?[0]:[-.22*i,tm*i],c=(e,t)=>[-.44*n-e,-.6*r,t],l=s.map(e=>({position:c(o,e),radius:t.propellerRadius,thrust:0,direction:om(0),mount:a?`outboard`:`shaft`})),u=(a?[]:s).map(e=>({position:c(em,e),normal:im,area:t.rudderArea/s.length})),d={position:[0,-.32*r,0],normal:im,area:t.keelArea};return e.propellers=l,e.fins=[d,...u],{set(e,n){let r=n*gp,i=nm*Math.max(1-Math.abs(e)/nm,0);for(let o of l)o.thrust=(e+n*i*Math.sign(o.position[2]))*t.thrust/l.length,a&&(o.direction=om(r));for(let e of u)e.normal=[-Math.sin(r),0,Math.cos(r)]}}}function om(e){let t=Math.cos(rm);return[t*Math.cos(e),Math.sin(rm),t*Math.sin(e)]}var sm=.4,cm=20,lm=class{#e;#t=sp.workboat;#n=null;#r=0;#i=0;#a=lp(this.#t,[0,0,0]);constructor(e){let t=t=>e.querySelectorAll(`[data-${t}]`);this.#e=new hp(t(`command`),t(`speed`)),up(t(`boat`),e=>{this.#t=sp[e.dataset.boat],this.#o()})}get boat(){return this.#a}board(e,t){this.#n=e,this.#i=e.time,this.#r=t,this.#a=lp(this.#t,[0,t,0]),e.colliders.push(this.#a),this.#e.takeOver(am(this.#a,this.#t))}update(){if(!this.#n)return;let{time:e}=this.#n;this.#e.update(e-this.#i),this.#i=e;let[t,,n]=this.#n.poseOf(this.#a).position;this.#n.detailCenter=[t,n]}follow(e,t){let{camera:n}=e,[r,,i]=e.poseOf(this.#a).position,[a,o,s]=n.target,c=Math.hypot(r-a,i-s)>cm?1:1-Math.exp(-t/sm);n.target=[a+(r-a)*c,o,s+(i-s)*c]}#o(){if(!this.#n)return;let{colliders:e}=this.#n,[t,,n]=this.#a.position,r=[t,this.#r,n],i=lp(this.#t,r,um(this.#a));e.splice(e.indexOf(this.#a),1,i),this.#a=i,this.#e.takeOver(am(i,this.#t))}};function um({rotation:e=[0,0,0,1]}){let[t,,n]=T(e,[1,0,0]);return Math.atan2(-n,t)}var dm=matchMedia(`(pointer: coarse)`).matches&&Math.min(screen.width,screen.height)<600,fm=document.querySelector(`.loading`);function pm(){fm&&(fm.hidden=!0)}function Z(e,t={}){return Object.assign(document.createElement(e),t)}function mm(e,...t){let n=Z(`label`,{className:`field`});return n.append(Z(`span`,{textContent:e}),...t),n}var hm=[[`Quality`,`quality`],[`Balanced`,`balanced`],[`Speed`,`speed`]],Q=[[`On`,!0],[`Off`,!1]],gm=[{key:`stepSize`,label:`Physics steps`,options:[[`Short`,.4],[`Normal`,.5],[`Long`,.6],[`Longest`,.65]],restarts:!0},{key:`maxWaterDepth`,label:`Steps sized for`,options:[[`Tank height`,`tank`],[`Water depth`,`water`]],restarts:!0},{key:`compactParticles`,label:`Compact particles`,options:Q,restarts:!0},{key:`keepSwirls`,label:`Longer wakes`,options:Q,restarts:!0},{key:`liveFoamOnly`,label:`Skip unused foam`,options:Q,restarts:!0},{key:`maxFoam`,label:`Most foam`,options:[[`8k`,8192],[`32k`,2**15],[`262k`,2**18]],restarts:!0},{key:`rippleDetail`,label:`Ripples`,options:[[`None`,0],[`Coarse`,2],[`Fine`,4]],restarts:!0},{key:`sortInterval`,label:`Sort particles`,options:[[`Never`,0],[`Every 4 frames`,4],[`Every 16 frames`,16],[`Every 60 frames`,60]]},{key:`skipHiddenParticles`,label:`Skip hidden particles`,options:Q},{key:`smoothMotion`,label:`Smooth motion`,options:Q},{key:`surfaceScale`,label:`Water resolution`,options:[[`Full`,1],[`Three quarters`,.75],[`Half`,.5]]},{key:`causticsInterval`,label:`Light patterns`,options:[[`Every frame`,1],[`Every 2 frames`,2],[`Every 4 frames`,4]]},{key:`reflections`,label:`Reflections`,options:Q},{key:`targetFps`,label:`Lower resolution below`,options:[[`Never`,0],[`30 fps`,30],[`60 fps`,60]]}],_m=class{root=Z(`details`,{className:`performance`});#e;#t=new Map;#n;#r=null;#i=null;constructor(e,t){this.#e=e,this.root.append(Z(`summary`,{textContent:`Performance`})),this.#n=eh(hm,n=>{e.options={preset:n},this.#a(te(e.options)),t()}),this.root.append(mm(`Preset`,this.#n)),e.detailArea!==void 0&&(this.#r=eh([[`Whole sea`,!1],[`Around the boat`,!0]],n=>{e.detailArea=n,t()}),this.root.append(mm(`Particles in`,this.#r)));for(let n of gm){let r=eh(n.options,r=>{let i={[n.key]:r};e.options={...e.options,...i},n.restarts?t():this.#i?.setPerformance(i)});this.#t.set(n,r),this.root.append(mm(n.label,r))}}watch(e){this.#i=e;let{preset:t=`quality`}=this.#e.options;this.#n.selectedIndex=hm.findIndex(([,e])=>e===t),this.#r&&(this.#r.selectedIndex=Number(this.#e.detailArea)),this.#a(e.performance)}#a(e){for(let[{key:t,options:n},r]of this.#t)r.selectedIndex=n.findIndex(([,n])=>n===e[t])}};function eh(e,t){let n=Z(`select`);for(let[t]of e)n.append(Z(`option`,{textContent:t}));return n.addEventListener(`change`,()=>t(e[n.selectedIndex][1])),n}var th=[{key:`particles`,label:`Particles`,min:2e4,max:2e6,logarithmic:!0,format:function(e){return e>=1e6?`${(e/1e6).toFixed(2)}M`:`${Math.round(e/1e3)}k`}},{key:`gravity`,label:`Gravity`,min:0,max:15,format:e=>`${e.toFixed(1)} m/s²`},{key:`viscosity`,label:`Viscosity`,min:1e-6,max:.03,logarithmic:!0,format:e=>`${(e*1e6).toLocaleString(`en`,{maximumSignificantDigits:2})}× water`},{key:`clarity`,label:`Clarity`,min:.3,max:12,format:e=>`${e.toFixed(1)} m`},{key:`foam`,label:`Foam`,min:0,max:2,format:e=>`${Math.round(e*100)}%`}],nh=[`GPU`,`Frame rate`,`Frame time`,`Speed`,`Particles`],rh=500,ih=1e3,ah=class{settings;#e;#t=new Map;#n=[];#r;#i;#a=!1;#o=null;#s=0;#c=performance.now();#l=0;constructor(e,t){this.#e=e,this.settings={...e,performance:{...e.performance}};let n=Z(`details`,{className:`panel`,open:innerWidth>900});n.append(Z(`summary`,{textContent:`Stats and settings`}));let r=Z(`dl`);for(let e of nh){let t=Z(`dd`,{textContent:`…`});this.#t.set(e,t),r.append(Z(`dt`,{textContent:e}),t)}this.#t.get(`GPU`).textContent=function(){let e=document.createElement(`canvas`).getContext(`webgl2`),t=e?.getExtension(`WEBGL_debug_renderer_info`);if(!e||!t)return`Unknown`;let n=String(e.getParameter(t.UNMASKED_RENDERER_WEBGL));return e.getExtension(`WEBGL_lose_context`)?.loseContext(),/^ANGLE \([^,]+, (.+?)(?: \(0x| Direct3D|, |\)$)/.exec(n)?.[1]??n}(),n.append(r);for(let e of th)n.append(this.#f(e,t.onChange));n.append(this.#p(t.onChange)),this.#r=new _m(this.settings.performance,()=>{this.#i.disabled=!1}),n.append(this.#r.root),this.#i=Z(`button`,{type:`button`,className:`apply`,textContent:`Apply`,disabled:!0}),this.#i.addEventListener(`click`,()=>{this.#i.disabled=!0,t.onChange(this.settings,this.#a?`particles`:`performance`),this.#a=!1}),n.append(this.#i);let i=Z(`button`,{type:`button`,textContent:`Reset settings`});i.addEventListener(`click`,()=>{let{performance:e,...n}=this.#e;Object.assign(this.settings,n),Object.assign(this.settings.performance,e),this.#n.forEach(e=>e()),this.#i.disabled=!0,this.#a=!1,t.onChange(this.settings,null)});let a=Z(`button`,{type:`button`,textContent:`Restart water`});a.addEventListener(`click`,t.onRestart);let o=Z(`div`,{className:`actions`});o.append(a,i),n.append(o),document.body.append(n)}get isWaiting(){return!this.#i.disabled}watch(e){this.#o=e,this.#r.watch(e),this.#u(),e.onFrame(()=>this.#d())}setParticles(e){this.settings.particles=e,this.#n.forEach(e=>e())}#u(){this.#s=0,this.#c=performance.now(),this.#l=this.#o?.time??0}#d(){this.#s++;let e=performance.now()-this.#c;if(e<rh||!this.#o)return;let t=(e,t)=>{this.#t.get(e).textContent=t},n=(this.#o.time-this.#l)*1e3/e;t(`Frame rate`,`${Math.round(this.#s*1e3/e)} fps`),t(`Frame time`,`${(e/this.#s).toFixed(1)} ms`),t(`Speed`,`${Math.min(100,Math.round(n*100))}% of real time`),t(`Particles`,this.#o.particleCount.toLocaleString(`en`)),this.#u()}#f(e,t){let{key:n,min:r,max:i,logarithmic:a}=e,o=Z(`input`,{type:`range`,min:`0`,max:String(ih)}),s=Z(`output`),c=()=>{o.value=String((e=>a?Math.log(e/r)/Math.log(i/r):(e-r)/(i-r))(this.settings[n])*ih),s.textContent=e.format(this.settings[n])};return c(),this.#n.push(c),o.addEventListener(`input`,()=>{this.settings[n]=(e=>a?r*(i/r)**e:r+(i-r)*e)(Number(o.value)/ih),s.textContent=e.format(this.settings[n]),n===`particles`?(this.#a=!0,this.#i.disabled=!1):t(this.settings,n)}),mm(e.label,s,o)}#p(e){let t=Z(`input`,{type:`color`}),n=()=>t.value=this.settings.color;return n(),this.#n.push(n),t.addEventListener(`input`,()=>{this.settings.color=t.value,e(this.settings,`color`)}),mm(`Water color`,t)}};function oh(e){console.error(e),pm();let t=document.createElement(`p`);t.className=`error`,t.textContent=e instanceof E&&e.code===`unsupported`?`This demo needs WebGPU. Try a recent version of Chrome, Edge or Safari.`:`The simulation could not start: ${e instanceof Error?e.message:String(e)}`,document.querySelector(`canvas`)?.replaceWith(t)}var sh={pixelRatio:1.25,realTimeFps:28};function ch(e,t){e.gravity=[0,-t.gravity,0],e.viscosity=t.viscosity,e.setAppearance({waterColor:t.color,clarity:t.clarity,foam:t.foam})}var lh=8,uh=400;function dh(e){return{shape:`sphere`,position:e,radius:.16,density:300,color:`#e8b13a`}}function fh(e,t,n){let[r,,i]=e.position,a=(t[0]-r)*lh,o=(t[2]-i)*lh,[s,,c]=n.size,[l,,u]=T(n.rotation??[0,0,0,1],[1,0,0]),d=(s-c)/2,f=r-n.position[0],p=i-n.position[2],m=Math.min(Math.max(f*l+p*u,-d),d),h=f-l*m,g=p-u*m,_=Math.hypot(h,g),v=c/2+e.radius-_;v>0&&_>0&&(a+=h/_*v*uh,o+=g/_*v*uh),e.force=[a,0,o]}var ph=13,mh=2,hh=12,gh=class{#e=new Map;#t;#n;constructor(e,t){this.#t=e,this.#n=t}update(e){let t=this.#r(e.position);for(let[e,{buoy:n}]of this.#e)t.has(e)||(this.#t.colliders.splice(this.#t.colliders.indexOf(n),1),this.#e.delete(e));for(let[e,n]of t){if(this.#e.has(e))continue;let t=dh(n);this.#t.colliders.push(t),this.#e.set(e,{buoy:t,anchor:n})}for(let{buoy:t,anchor:n}of this.#e.values())fh(t,n,e)}#r([e,,t]){let n=Math.floor(e/ph),r=Math.floor(t/ph),i=[];for(let a=n-mh;a<=n+mh;a++)for(let n=r-mh;n<=r+mh;n++){let r=[(a+.15+.7*_h(a,n))*ph,this.#n,(n+.15+.7*_h(n,a+.5))*ph],o=Math.hypot(r[0]-e,r[2]-t);i.push({square:`${a},${n}`,anchor:r,distance:o})}return i.sort((e,t)=>e.distance-t.distance),new Map(i.slice(0,hh).map(({square:e,anchor:t})=>[e,t]))}};function _h(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}var eg=[{height:.24,length:7.3,direction:[1,.35]},{height:.13,length:4.6,direction:[.8,-.45]},{height:.07,length:2.9,direction:[.6,1]},{height:.035,length:1.7,direction:[1,.1]}],tg={calm:.12,gentle:.45,rough:1},ng=2,rg=class{#e=tg.gentle;#t=this.#e;constructor(e){up(e,e=>this.#e=tg[e.dataset.waves])}update(e,t){this.#t+=(this.#e-this.#t)*(1-Math.exp(-t/ng)),e.swell=eg.map(e=>({...e,height:e.height*this.#t}))}},ig=.5,ag=class{root=Z(`dl`,{className:`trip`});#e=this.#i(`From the start`);#t=this.#i(`Speed`);#n=0;#r=[0,0,0];update([e,t,n],r){if(this.#n+=r,this.#n<ig)return;let i=Math.hypot(e-this.#r[0],n-this.#r[2])/this.#n;this.#r=[e,t,n],this.#n=0;let a=Math.hypot(e,n);this.#e.textContent=a<1e3?`${Math.round(a)} m`:`${(a/1e3).toFixed(2)} km`,this.#t.textContent=`${i.toFixed(1)} m/s`}#i(e){let t=Z(`dd`,{textContent:`…`});return this.root.append(Z(`dt`,{textContent:e}),t),t}},og=1.2,sg=.6,cg={width:8,depth:6.5},lg=.07;document.body.insertAdjacentHTML(`beforeend`,`<section class="controls">
  <p id="boat-label">Boat</p>
  <div class="choice" role="group" aria-labelledby="boat-label">
    <button type="button" data-boat="dinghy" aria-pressed="false">Dinghy</button>
    <button type="button" data-boat="workboat" aria-pressed="true">Workboat</button>
    <button type="button" data-boat="freighter" aria-pressed="false">Freighter</button>
  </div>
  <p id="waves-label">Waves</p>
  <div class="choice" role="group" aria-labelledby="waves-label">
    <button type="button" data-waves="calm" aria-pressed="true">Calm</button>
    <button type="button" data-waves="gentle" aria-pressed="false">Gentle</button>
    <button type="button" data-waves="rough" aria-pressed="false">Rough</button>
  </div>
  <p id="speed-label">Boat speed</p>
  <div class="choice" role="group" aria-labelledby="speed-label">
    <button type="button" data-speed="slow" aria-pressed="false">Slow</button>
    <button type="button" data-speed="normal" aria-pressed="true">Normal</button>
    <button type="button" data-speed="fast" aria-pressed="false">Fast</button>
  </div>
  <p id="helm-label">Drive<span class="keys"> with WASD or arrow keys</span></p>
  <div class="helm" role="group" aria-labelledby="helm-label">
    <button type="button" data-command="forward" aria-label="Forward" style="grid-area: forward">
      ↑
    </button>
    <button type="button" data-command="left" aria-label="Turn left" style="grid-area: left">
      ←
    </button>
    <button type="button" data-command="back" aria-label="Reverse" style="grid-area: back">
      ↓
    </button>
    <button type="button" data-command="right" aria-label="Turn right" style="grid-area: right">
      →
    </button>
  </div>
</section>
`);var $=new lm(document),ug=new rg(document.querySelectorAll(`[data-waves]`)),dg=new ag;document.querySelector(`.controls`).prepend(dg.root),document.querySelector(`[data-waves="gentle"]`).click(),await async function(e){var t;let n=document.querySelector(`canvas`),r=null,i=!1,{detailArea:a}=e,o=async t=>{fm&&(fm.hidden=!1),r?.destroy(),r=null,r=await np(n,{...e.options(t.particles,t.performance.detailArea?a:void 0),particles:t.particles,performance:t.performance.options,...dm&&sh,onError:oh}),ch(r,t),e.onStart?.(r),function(e){let t=!1,n=e.onFrame(()=>{t&&(pm(),n()),t=!0})}(r),l.watch(r),i||function(e,t,n){if(t<=2e4)return;let r=3,i=0,a=0,o=e.onFrame(e=>{if(!document.hasFocus()||r-->0||e>4||(i++,(a+=e)<2))return;o();let s=i/a;s<20&&n(Math.max(Math.round(t*s/30),2e4))})}(r,t.particles,e=>{i||l.isWaiting||(l.setParticles(e),c())})},s=Promise.resolve(),c=()=>s=s.then(()=>o(l.settings)).catch(oh),l=new ah({particles:(t=e.particles,dm?Math.min(t,6e4):t),gravity:9.81,viscosity:1e-6,clarity:e.clarity??1.8,foam:1,color:e.color??`#5aa9b8`,performance:{options:dm?{preset:`speed`}:e.performance??{preset:`quality`},...a&&{detailArea:dm}}},{onRestart:()=>r?.reset(),onChange:(e,t)=>{t===`particles`&&(i=!0),t===null&&(i=!1),t===`particles`||t===`performance`||t===null?c():r&&ch(r,e)}});await c()}({particles:16e4,performance:{preset:`speed`,surfaceScale:.75,reflections:!0},clarity:.5,color:`#2f7f95`,options:e=>{let t=cg.width*cg.depth*sg,n=Math.min(Math.sqrt(e*lg**3/t),1);return{endless:!0,tank:{width:32,height:og,depth:32},fill:sg/og,detailArea:{width:cg.width*n,depth:cg.depth*n},camera:{azimuth:-62,elevation:13,zoom:1.5*n},appearance:{background:`sky`,floorColor:`#12303c`,floorDepth:2.4},interaction:{stir:!1}}},onStart:e=>{$.board(e,sg);let t=new gh(e,sg);e.onFrame(n=>{$.update(),$.follow(e,n),ug.update(e,n),t.update($.boat),dg.update($.boat.position,n)})}});