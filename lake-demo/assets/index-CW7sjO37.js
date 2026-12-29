(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var x=class extends Error{code;name=`WaterError`;constructor(e,t,n){super(t,n),this.code=e}},S=class{#e;#t;#n=!1;#r=!1;#i=0;#a=null;constructor(e,t){this.#e=t,this.#t=new IntersectionObserver(e=>{this.#r=e.at(-1)?.isIntersecting??!1,this.#o()}),this.#t.observe(e)}get running(){return this.#n}set running(e){this.#n=e,this.#o()}destroy(){this.#t.disconnect(),this.running=!1}#o(){let e=this.#n&&this.#r;e&&!this.#i?(this.#a=null,this.#i=requestAnimationFrame(this.#s)):!e&&this.#i&&(cancelAnimationFrame(this.#i),this.#i=0)}#s=e=>{this.#i=requestAnimationFrame(this.#s);let t=this.#a===null?0:(e-this.#a)/1e3;this.#a=e,this.#e(t)}},_e=new WeakMap,ve=class{label;#e;#t=null;constructor(e,t,n,r){this.label=t,this.#e=n,_e.get(e)?.push(r().then(e=>{this.#t??=e}))}get handle(){return this.#t??=this.#e()}},i=class{#e;#t=null;constructor(e){this.#e=e}get handle(){return this.#t??=this.#e()}};function a(e,t){let n=[];_e.set(e,n);try{return{result:t(),compiled:Promise.all(n)}}finally{_e.delete(e)}}async function o(e=[]){let t=globalThis.navigator?.gpu;if(!t)throw new x(`unsupported`,`WebGPU is not available in this browser`);let n=await t.requestAdapter({powerPreference:`high-performance`});if(!n)throw new x(`unsupported`,`No compatible GPU was found`);try{return await n.requestDevice({label:`webgpu-water-physics`,requiredFeatures:e.filter(e=>n.features.has(e)),requiredLimits:{maxBufferSize:n.limits.maxBufferSize,maxStorageBufferBindingSize:n.limits.maxStorageBufferBindingSize}})}catch(e){throw new x(`unsupported`,`The GPU device could not be created`,{cause:e})}}var s=[`validation`,`internal`,`out-of-memory`];async function c(e,t){for(let t of s)e.pushErrorScope(t);let n,r;try{n=a(e,t)}finally{r=s.map(()=>e.popErrorScope())}let i=n.compiled.then(()=>null,e=>e),o=[...await Promise.all(r),await i].find(e=>e!==null);if(o)throw new x(`gpu-error`,o.message);return n.result}var l=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],u=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],d=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],f=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],p=e=>Math.sqrt(f(e,e)),m=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];function h(e){let t=p(e);if(t===0)throw RangeError(`Cannot normalize a zero-length vector`);return d(e,1/t)}var g=.35,_=.14,v=6,y=class{#e;#t;#n;#r;#i=new AbortController;#a=null;constructor(e,t,n,r){if(this.#e=e,this.#t=t,this.#n=n,this.#r=r,!r.stir&&!r.orbit)return;e.style.touchAction=`pan-y`;let{signal:i}=this.#i;e.addEventListener(`pointerdown`,e=>this.#o(e),{signal:i}),e.addEventListener(`pointermove`,e=>this.#s(e),{signal:i}),e.addEventListener(`pointerup`,e=>this.#c(e),{signal:i}),e.addEventListener(`pointercancel`,e=>this.#c(e),{signal:i}),r.orbit&&e.addEventListener(`contextmenu`,e=>e.preventDefault(),{signal:i})}stir(e){let t=this.#a;if(t?.mode!==`stir`||e<=0)return null;let n=this.#u(t.x,t.y),{target:r,position:i,forward:a}=this.#l(),o=((e,t)=>l(e.origin,d(e.direction,t)))(n,f(u(r,i),a)/f(n.direction,a)),s=d(u(o,t.previousPoint??o),1/e);t.previousPoint=o;let c=Math.sqrt(f(s,s)),{min:p,max:m}=this.#n();return{...n,velocity:c>v?d(s,v/c):s,radius:(m[1]-p[1])*_}}destroy(){this.#i.abort(),this.#a=null}#o(e){if(this.#a)return;let{min:t,max:n}=this.#n(),r=function(e,t,n){let r=0,i=1/0;for(let a of[0,1,2]){let o=1/e.direction[a],s=(t[a]-e.origin[a])*o,c=(n[a]-e.origin[a])*o;r=Math.max(r,Math.min(s,c)),i=Math.min(i,Math.max(s,c))}return r<=i}(this.#u(e.clientX,e.clientY),t,n),i=this.#r.stir&&r&&e.button===0?`stir`:`orbit`;(i!==`orbit`||this.#r.orbit)&&(this.#a={mode:i,pointerId:e.pointerId,x:e.clientX,y:e.clientY,previousPoint:null},this.#e.setPointerCapture(e.pointerId))}#s(e){let t=this.#a;t?.pointerId===e.pointerId&&(t.mode===`orbit`&&(this.#t.azimuth-=(e.clientX-t.x)*g,this.#t.elevation+=(e.clientY-t.y)*g),t.x=e.clientX,t.y=e.clientY)}#c(e){this.#a?.pointerId===e.pointerId&&(this.#a=null)}#l(){let{position:e,forward:t}=this.#t.frame(this.#d());return{position:e,forward:t,target:this.#t.target}}#u(e,t){let n=this.#e.getBoundingClientRect(),r=(e-n.left)/n.width*2-1,i=1-(t-n.top)/n.height*2;return this.#t.ray(r,i,this.#d())}#d(){return this.#e.clientWidth/this.#e.clientHeight}};function b(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}var e={stepSize:.5,maxWaterDepth:`tank`,compactParticles:!1,maxFoam:2**18,liveFoamOnly:!0,sortInterval:16,skipHiddenParticles:!0,smoothMotion:!0,surfaceScale:1,causticsInterval:1,targetFps:0,minPixelRatio:.75},t={...e,stepSize:.6,compactParticles:!0,causticsInterval:2},C={quality:e,balanced:t,speed:{...t,stepSize:.65,maxWaterDepth:`water`,maxFoam:2**15,surfaceScale:.5,targetFps:30}},w={stepSize:[.1,.7],maxFoam:[1,2**22],sortInterval:[0,1/0],surfaceScale:[.25,1],causticsInterval:[1,1/0],targetFps:[0,1/0],minPixelRatio:[.1,1/0]};function ee(e={}){let{preset:t=`quality`,...n}=typeof e==`string`?{preset:e}:e;if(!(t in C))throw new x(`invalid-option`,`Unknown performance preset "${String(t)}"`);return T(C[t],n)}function T(e,t){let n=Object.entries(t).filter(([,e])=>e!==void 0),r={...e,...Object.fromEntries(n)};for(let[e,[t,n]]of Object.entries(w)){let i=r[e];if(!(i>=t&&i<=n))throw new x(`invalid-option`,`${e} must be between ${t} and ${n}`)}if(typeof r.maxWaterDepth==`number`&&!(r.maxWaterDepth>0))throw new x(`invalid-option`,`maxWaterDepth must be greater than 0`);return r}function te(e){let t=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e)?.[1];if(!t)throw new x(`invalid-option`,`"${e}" is not a #rgb or #rrggbb color`);let n=t.length===3?t.replace(/./g,`$&$&`):t,r=e=>{let t=parseInt(n.slice(e,e+2),16)/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4};return[r(0),r(2),r(4)]}var ne=.3;function E(e,t){let{waterColor:n=`#5aa9b8`,clarity:r=t*1.8,floorColor:i=`#d3dcdb`,floorDepth:a=0,colliderColor:o=`#e2572b`,foam:s=1,foamSpeed:c=1,background:l=`transparent`,haze:u}=e,d=l!==`transparent`&&l!==`sky`,f=te(n),p=e=>-Math.log(Math.max(e,.001))/r;return{absorption:[p(f[0]),p(f[1]),p(f[2])],scatter:[f[0]*ne,f[1]*ne,f[2]*ne],floor:i===null?null:te(i),floorDepth:Math.max(a,0),solid:te(o),foam:Math.max(s,0),foamSpeed:Math.max(c,.01),background:d?[...te(l),1]:[0,0,0,0],showsSky:l===`sky`,haze:u===void 0?null:Math.max(u,0)}}var re=30*Math.PI/180,D=2,ie=88,ae=Math.PI/180,oe=1.06,se=class{azimuth;zoom;#e;target;#t;#n;#r;constructor(e,t,n={},r={}){this.#r=r.viewDistance,this.#t=d(l(e,t),.5),this.target=this.#t,this.#n=d(u(t,e),.5),this.azimuth=n.azimuth??28,this.zoom=n.zoom??1,this.#e=0,this.elevation=n.elevation??22}get elevation(){return this.#e}set elevation(e){this.#e=Math.min(Math.max(e,D),ie)}frame(e,t=[0,0,0]){let n=Math.tan(re/2),r=n*e,i=this.azimuth*ae,a=this.#e*ae,o=[-Math.sin(i)*Math.cos(a),-Math.sin(a),-Math.cos(i)*Math.cos(a)],s=h(m(o,[0,1,0])),c=m(s,o),l=this.#i(o,s,c,r,n)*oe/this.zoom,g=u(this.target,t),_=u(g,d(o,l)),v=this.#r??p(this.#n)*1.5+p(u(this.target,this.#t)),y=Math.max(l-v,l*.01);return{position:_,forward:o,right:d(s,r),up:d(c,n),view:function(e,t){let n=h(u(e,t)),r=h(m([0,1,0],n)),i=m(n,r);return[r[0],i[0],n[0],0,r[1],i[1],n[1],0,r[2],i[2],n[2],0,-f(r,e),-f(i,e),-f(n,e),1]}(_,g),projection:(function(e,t,n,r){let i=1/Math.tan(e/2),a=r/(n-r);return[i/t,0,0,0,0,i,0,0,0,0,a,-1,0,0,n*a,0]})(re,e,y,l+v)}}#i(e,t,n,r,i){let[a,o,s]=this.#n,c=0;for(let l of[-a,a])for(let a of[-o,o])for(let o of[-s,s]){let s=[l,a,o],u=Math.abs(f(s,t))/r,d=Math.abs(f(s,n))/i;c=Math.max(c,Math.max(u,d)-f(s,e))}return c}ray(e,t,n){let{position:r,forward:i,right:a,up:o}=this.frame(n);return{origin:r,direction:h(l(i,l(d(a,e),d(o,t))))}}},ce=.75,le=.92,ue=.8,de=1.04,fe=1,pe=class{scale=1;#e=0;#t=0;#n=0;#r=4;#i=null;update(e,t,n){if(t===0)return this.#o(1);if(e<=0||e>fe||(this.#e+=e,this.#n+=e,this.#t++,this.#e<ce))return!1;let r=this.#t/this.#e;return this.#e=0,this.#t=0,this.#a(r,r>=t*le,n)}#a(e,t,n){let r=this.#i;if(this.#i=null,r&&r.scale<this.scale&&!t)return this.#r*=2,this.#o(r.scale);if(r&&r.scale>this.scale&&!t&&e<r.fps*de)return this.#r*=2,this.#o(r.scale),this.#n=-this.#r,!0;let i=t?this.#n>this.#r?Math.min(this.scale/ue,1):this.scale:this.#n<0?this.scale:Math.max(this.scale*ue,Math.min(n,1));return i!==this.scale&&(this.#i={fps:e,scale:this.scale},this.#o(i))}#o(e){return e!==this.scale&&(this.scale=e,this.#n=0,!0)}},me={f32:{size:4,align:4},u32:{size:4,align:4},vec2f:{size:8,align:8},vec3f:{size:12,align:16},vec2u:{size:8,align:8},vec2i:{size:8,align:8},vec3u:{size:12,align:16},vec3i:{size:12,align:16},vec4f:{size:16,align:16},vec4u:{size:16,align:16},mat3x3f:{size:48,align:16},mat4x4f:{size:64,align:16}},he=new Set([`u32`,`vec2u`,`vec2i`,`vec3u`,`vec3i`,`vec4u`]),ge=(e,t)=>Math.ceil(e/t)*t;function n(e,t){let n={},r=[],i=0;for(let[e,a]of Object.entries(t)){let{size:t,align:o}=me[a];i=ge(i,o),n[e]=i,r.push(`  ${r.length===0?`@align(16) `:``}${e}: ${a},`),i+=t}return{name:e,fields:t,offsets:n,size:ge(i,16),wgsl:`struct ${e} {
${r.join(`
`)}
}
`}}function r({name:e,fields:t},n){return`fn load${e}(index: u32) -> ${e} {
  var item: ${e};
${Object.keys(t).map(e=>`  item.${e} = ${n}[index].${e};
`).join(``)}  return item;
}
`}function ye({name:e,fields:t},n){return`fn store${e}(index: u32, item: ${e}) {
${Object.keys(t).map(e=>`  ${n}[index].${e} = item.${e};
`).join(``)}}
`}var be=class{layout;length;data;#e;#t;constructor(e,t=1){this.layout=e,this.length=t,this.data=new ArrayBuffer(e.size*t),this.#e=new Float32Array(this.data),this.#t=new Uint32Array(this.data)}set(e,t){if(e<0||e>=this.length)throw RangeError(`Struct index ${e} is invalid`);for(let n of Object.keys(t)){let r=t[n],i=this.layout.fields[n];if(r===void 0||i===void 0)continue;let a=he.has(i)?this.#t:this.#e,o=(e*this.layout.size+this.layout.offsets[n])/4;typeof r==`number`?a[o]=r:a.set(r,o)}}},xe=n(`Frame`,{view:`mat4x4f`,projection:`mat4x4f`,cameraPosition:`vec3f`,particleRadius:`f32`,cameraForward:`vec3f`,cellSize:`f32`,cameraRight:`vec3f`,thicknessScale:`f32`,cameraUp:`vec3f`,tankMin:`vec3f`,tileSize:`f32`,tankMax:`vec3f`,floorThickness:`f32`,absorption:`vec3f`,scatter:`vec3f`,floorColor:`vec3f`,background:`vec4f`,resolution:`vec2f`,foamAmount:`f32`,ahead:`f32`,usesSurfaceList:`u32`,seaDepth:`f32`,windowMin:`vec2f`,windowMax:`vec2f`,boundsMin:`vec3f`,boundsMax:`vec3f`,driftCells:`vec2i`,seabedCorner:`vec2f`,seabedScale:`f32`,haze:`f32`,showsSky:`u32`,machineCount:`u32`});function Se(e,t){let{label:n,geometry:r,depthFormat:i,constants:a}=t,o=e.createShaderModule({label:n,code:t.code.join(`
`)}),s={label:n,layout:`auto`,vertex:{module:o,entryPoint:r===`quads`?`vertexMain`:`fullscreenVertex`,...a&&r===`quads`&&{constants:a}},fragment:{module:o,entryPoint:`fragmentMain`,targets:[t.target],...a&&{constants:a}},primitive:{topology:r===`quads`?`triangle-strip`:`triangle-list`},...i&&{depthStencil:{format:i,depthCompare:`less`,depthWriteEnabled:!0}}};return new ve(e,n,()=>e.createRenderPipeline(s),()=>e.createRenderPipelineAsync(s))}function Ce(e,t,n){return new i(()=>e.createBindGroup({layout:t.handle.getBindGroupLayout(0),entries:n.map((e,t)=>({binding:t,resource:e}))}))}function we(e,{target:t,depth:n},...r){let i=e.beginRenderPass({label:r[0]?.pipeline.label,colorAttachments:[{view:t,loadOp:`clear`,storeOp:`store`}],...n&&{depthStencilAttachment:{view:n,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`discard`}}});for(let{pipeline:e,bindings:t,quads:n}of r)i.setPipeline(e.handle),i.setBindGroup(0,t.handle),n===void 0?i.draw(3):typeof n==`number`?i.draw(4,n):i.drawIndirect(n,0);i.end()}var Te=class{device;width;height;#e=[];constructor(e,t,n){this.device=e,this.width=t,this.height=n}createView(e,t,n=1){let r=this.device.createTexture({label:e,format:t,size:[Math.ceil(this.width/n),Math.ceil(this.height/n)],usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});return this.#e.push(r),r.createView()}destroy(){for(let e of this.#e)e.destroy()}},Ee=[0,0,0,1];function et([e,t,n,r],i){let a=[e,t,n],o=d(m(a,i),2);return l(l(i,d(o,r)),m(a,o))}var tt=[[1,0],[.77,.66],[.49,1],[.18,.83],[.03,.2]],nt={sphere:1,box:2,workboat:3,dinghy:4,freighter:5,bucket:7,container:8},rt={dinghy:.3,workboat:.36,freighter:.41},it=({model:e=`workboat`})=>e,at=e=>e.shape===`bucket`||e.shape===`box`&&e.hollow===!0;function ot({position:e,rotation:t,size:n},r){let i=u(r,e),[a,o,s,c]=t??Ee;return et([-a,-o,-s,c],i).every((e,t)=>Math.abs(e)<n[t]/2)}var st=n(`SimulationParams`,{gridSize:`vec3u`,particleCount:`u32`,gravity:`vec3f`,restDensity:`f32`,stiffness:`f32`,viscosity:`f32`,stirOrigin:`vec3f`,stirRadius:`f32`,stirDirection:`vec3f`,stirStrength:`f32`,stirVelocity:`vec3f`,timeStep:`f32`,cellSize:`f32`,substeps:`u32`,densityCorrection:`f32`,isLooped:`u32`,streamSpeed:`f32`,streamStrength:`f32`,streamReach:`f32`,hasSea:`u32`,worldSize:`vec3f`,waterDepth:`f32`,windowOrigin:`vec3i`,edgeWidth:`f32`,previousOrigin:`vec3i`,openSides:`vec4f`,previousOpenSides:`vec4f`,drawnOrigin:`vec2f`,drawnInset:`f32`,isFresh:`u32`,foamSpeed:`f32`,unsquashedDepth:`f32`,tilt:`vec2f`,isEndless:`u32`,shift:`vec3i`,gridOffset:`vec3u`,seaOffset:`vec2u`,hasSeabed:`u32`,seabedCorner:`vec2f`,seabedScale:`f32`,colliderCount:`u32`,machineCount:`u32`}),ct=n(`SwellWave`,{slope:`vec2f`,phase:`f32`,frequency:`f32`,amplitude:`f32`,steepness:`f32`}),lt=n(`FoamParticle`,{position:`vec3f`,life:`f32`,velocity:`vec3f`,wetness:`f32`}),ut=n(`Collider`,{center:`vec3f`,shape:`u32`,extent:`vec3f`,radius:`f32`,velocity:`vec3f`,inverseMass:`f32`,angularVelocity:`vec3f`,steady:`f32`,keelGap:`f32`,rotation:`vec4f`,inverseInertia:`vec3f`,push:`vec3f`,twist:`vec3f`,lift:`vec3f`,rise:`vec3f`,stillness:`f32`}),dt=lt.wgsl+r(lt,`foam`),ft=ye(lt,`foam`),pt=tt.map(([e,t])=>`vec2f(${e}, ${t})`).join(`, `),mt=ut.wgsl+r(ut,`colliders`)+`const MAX_COLLIDERS = 16;
var<private> BUCKET_PROFILE: array<vec2f, ${tt.length}> = array(${pt});
`,ht=`${ct.wgsl}const MAX_SWELLS = 8u;
`,gt=ye(ut,`colliders`),_t=`// Shapes of the solids. Used by the solver to push water and by the renderer to draw them.

const SHAPE_NONE = 0u;
const SHAPE_SPHERE = 1u;
const SHAPE_BOX = 2u;
const SHAPE_WORKBOAT = 3u;
const SHAPE_DINGHY = 4u;
const SHAPE_FREIGHTER = 5u;
// 6 is the track of webgpu-solids-physics, which shares these numbers.
const SHAPE_BUCKET = 7u;
const SHAPE_CONTAINER = 8u;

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
  return shape >= SHAPE_WORKBOAT && shape <= SHAPE_FREIGHTER;
}

fn boxDistance(point: vec3f, extent: vec3f) -> f32 {
  let q = abs(point) - extent;
  return length(max(q, vec3f(0.0))) + min(max(q.x, max(q.y, q.z)), 0.0);
}

// Outline of the boat's hull at one point along its length and height.
struct HullSection {
  halfWidth: f32,
  // Height of the deck, which rises towards both ends.
  deck: f32,
}

fn hullSection(point: vec3f, extent: vec3f) -> HullSection {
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
    extent.z * outline * fullness,
    extent.y * (0.02 + 0.3 * bow * bow + 0.08 * stern * stern),
  );
}

// Roughly the distance to the hull below the height \`top\`. Too large where the sides slope.
fn hullDistance(point: vec3f, extent: vec3f, section: HullSection, top: f32) -> f32 {
  return max(
    abs(point.z) - section.halfWidth,
    max(abs(point.x) - extent.x, max(point.y - top, -extent.y - point.y)),
  );
}

// The solid that the water feels: a hull with a flat deck and what stands on it. The renderer draws
// a more detailed boat with the same outline, see boat.wgsl.
fn boatDistance(shape: u32, point: vec3f, extent: vec3f) -> f32 {
  let section = hullSection(point, extent);
  let hull = hullDistance(point, extent, section, section.deck);
  if (shape == SHAPE_DINGHY) {
    return hull;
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
`,vt=`// Waves that cross the whole sea. They are an exact solution on their own, so they are simply added to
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
`,yt=`// Between the four nearest pixels, since this format cannot be sampled. \`place\` is in pixels. Outside of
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
`,bt=`// How the picture turns from the sea into the particles.
//
// Where one surface comes up through the other they never quite meet, and the ridge there would draw the
// outline of the window. The map of the sea knows both, so light follows that map around the ridge.

// The smoothed surface of the particles is a little below the water they stand for. In cells.
const SURFACE_OFFSET = -0.2;
// Shares of the particles between which light turns from the map to what is drawn.
const MERGING = vec2f(0.5, 1.0);

fn trustInDrawing(share: f32) -> f32 {
  return smoothstep(MERGING.x, MERGING.y, share);
}
`,xt=`// The sea outside the window of the particles, as one quad per cell. More quads along the walls of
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
`,St=48,Ct=({sea:e})=>e?.horizon??0;function wt({device:e,config:t,sea:n,seabed:r,colliders:i},a,o,{format:s,depthFormat:c,fromAbove:l}){if(!n)return null;let u=t.sea?.isEndless&&!l?St:0,[d,,f]=t.worldSize,p=Se(e,{label:`sea surface`,code:[xe.wgsl,ht,vt,yt,bt,mt,_t,xt],geometry:`quads`,target:{format:s},depthFormat:c,constants:{fromAbove:Number(l),outerRings:u,outerReach:Ct(t)/t.cellSize-Math.max(d,f)/2}}),m=(d+2*u)*(f+2*u),h=u>0?0:2*(d+f);return{pipeline:p,bindings:Ce(e,p,[{buffer:a},o.map,o.sampler,{buffer:n.swells},r.texture.createView(),{buffer:i.buffer}]),quads:m+h}}var Tt={low:4e4,medium:9e4,high:2e5,ultra:4e5},Et=4,en=3,tn=1e3,nn=7,rn=2.5,an=.5,on=4194240,sn=4,cn=65500,ln=1.005,un=9.81,dn=2.5,fn=1;function pn(e,t){let[n,r,i]=t(e).map(e=>Math.ceil(e/sn));return n*r*i>cn?pn(e*ln,t):e}function mn({stiffness:e},t,n){let r=4*n/e;if(r<=0)return t;let i=1-1/nn;return((1+r*t)**i-1)/(r*i)}function hn(e,t){if(!(t>0&&Number.isFinite(t)))throw new x(`invalid-option`,`${e} must be a positive number`)}function gn({cellSize:e}){return tn*e**3/4}function _n(e){return e.timeStep**2/(gn(e)*e.cellSize)}var vn=`// Propellers and fins of floating solids. They act on the water around them, which acts back.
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
`,yn=`// The grid is a window onto the tank. Usually it covers all of it and starts at zero.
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
`,bn=64;function O(e,t,n,r){return Sn(e,xn(e,t,n),r)}function xn(e,t,n){let r=[st.wgsl,...n].join(`
`),i={label:t,layout:`auto`,compute:{module:e.createShaderModule({label:t,code:r})}};return new ve(e,t,()=>e.createComputePipeline(i),()=>e.createComputePipelineAsync(i))}function Sn(e,t,n){return{pipeline:t,bindings:new i(()=>e.createBindGroup({label:t.label,layout:t.handle.getBindGroupLayout(0),entries:n.map((e,t)=>({binding:t,resource:`mapAsync`in e?{buffer:e}:e}))}))}}function k(e,t,n=1){e.setPipeline(t.pipeline.handle),e.setBindGroup(0,t.bindings.handle),e.dispatchWorkgroups(Math.ceil(n/bn))}var Cn=n(`Machine`,{position:`vec3f`,collider:`u32`,direction:`vec3f`,kind:`u32`,thrust:`f32`,area:`f32`,angle:`f32`,isOutboard:`u32`}),wn=[1,0,0],Tn=0,En=1,er=`${Cn.wgsl}
const MAX_MACHINES = 32;
const PROPELLER = ${Tn}u;
`,tr=3.2,nr=class{count=0;#e;#t;#n=new be(Cn,32);buffer;#r;#i=new WeakMap;constructor(e,t,n){this.#e=e,this.#t=t,this.buffer=e.createBuffer({label:`machines`,size:Cn.size*32,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.#r=O(e,`run machinery`,[er,mt,_t,yn,vn],[n.params,this.buffer,n.colliders,n.grid])}update(e,t){if(this.count=0,e.forEach((e,n)=>{if(e?.density!==void 0){for(let r of e.propellers??[]){let{position:e,direction:i=wn,radius:a,thrust:o,mount:s}=r;this.#a(n,Tn,e,i,Math.PI*a**2,{thrust:o*_n(this.#t),angle:this.#o(r,t),isOutboard:+(s===`outboard`)})}for(let{position:t,normal:r,area:i}of e.fins??[])this.#a(n,En,t,r,i)}}),this.count===0)return;let{data:n}=this.#n;this.#e.queue.writeBuffer(this.buffer,0,n,0,this.count*Cn.size)}step(e){this.count>0&&k(e,this.#r)}destroy(){this.buffer.destroy()}#a(e,t,n,r,i,{thrust:a=0,angle:o=0,isOutboard:s=0}={}){if(this.count===32)return;let{cellSize:c}=this.#t;this.#n.set(this.count++,{position:d(n,1/c),collider:e,direction:h(r),kind:t,thrust:a,area:i/c**2,angle:o,isOutboard:s})}#o(e,t){let{radius:n,thrust:r}=e,i=Math.sqrt(2*Math.abs(r)/(tn*Math.PI*n**2)),a=Math.sign(r)*2*Math.PI*i/(tr*n),o=((this.#i.get(e)??0)+a*t)%(2*Math.PI);return this.#i.set(e,o),o}},rr=`// Gaussian blur along one axis that skips dry pixels.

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
`,ir=`// How much the water surface concentrates sunlight on the floor below it.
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
`,ar=`@vertex
fn fullscreenVertex(@builtin(vertex_index) vertex: u32) -> @builtin(position) vec4f {
  // One triangle that covers the screen.
  let corner = vec2f(f32((vertex << 1u) & 2u), f32(vertex & 2u));
  return vec4f(corner * 2.0 - 1.0, 0.0, 1.0);
}
`,or=`// Takes the height of the water from the map of the sea where the particles end, see merging.wgsl.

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
`,sr=`// Looks straight down and records the height of the water, in metres above the floor.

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
  let index = drawnParticle(instance);
  if (isParked(index) || isUnderSea(particlePosition(index))) {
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
`,cr=3,lr=1536,ur=`r32float`,dr=`depth32float`,fr=`rg16float`,pr=class{output;#e;#t;#n;constructor(e,t,n,r,i,a){let{device:o,config:s}=e,[c,,l]=s.worldSize,u=Math.min(cr,lr/Math.max(c,l));this.#e=new Te(o,Math.ceil(c*u),Math.ceil(l*u));let d=this.#e.createView(`surface height`,ur),f=this.#e.createView(`surface height scratch`,ur),p=this.#e.createView(`surface height depth`,dr);this.output=this.#e.createView(`caustics`,fr);let m=Se(o,{label:`surface height`,code:[...r.modules,sr],geometry:`quads`,target:{format:ur},depthFormat:dr}),h=(e,t)=>Se(o,{label:`blur height`,code:[ar,rr],geometry:`fullscreen`,target:{format:ur},constants:{directionX:e,directionY:t}}),g=h(1,0),_=h(0,1),v=Se(o,{label:`merge heights`,code:[n,ar,bt,or],geometry:`fullscreen`,target:{format:ur}}),y=Se(o,{label:`caustics`,code:[n,ar,ir],geometry:`fullscreen`,target:{format:fr}}),b={buffer:t},x=Ce(o,m,r.resources),S=(e,t,n)=>{let r=Ce(o,e,t);return t=>we(t,{target:n},{pipeline:e,bindings:r})};this.#t=(e,t)=>{we(e,{target:d,depth:p},{pipeline:m,bindings:x,quads:t},...a?[a]:[])},this.#n=[S(g,[d],f),S(_,[f],d),...a?[S(v,[b,d,i.map,i.sampler],f)]:[],S(y,[b,a?f:d],this.output)]}render(e,t){this.#t(e,t);for(let t of this.#n)t(e)}destroy(){this.#e.destroy()}},mr=`// Water at rest stays at rest until something disturbs it.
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
`,hr=`// Quadratic B-spline kernel over the 3x3x3 nodes around a particle. Nodes sit at cell centres.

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
`,gr=`// Moves the foam with the water. Runs once per frame, so velocities cover several substeps.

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
`,_r=`// Without a sea there is no window that water could come into, see calm.wgsl.
fn unrestAt(cell: vec2i) -> f32 {
  return 1.0;
}

fn holdBack(cell: vec3i) -> f32 {
  return 0.0;
}
`,vr=`// Water outside the window: a height for every cell of the tank, and the flow between them.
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
`,yr=`// Water that is torn or folded at the surface takes in air. Runs once per frame.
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
`,br=`// Turns the list of foam that the last frame made into the one that this frame goes through, and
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
`,xr=new Uint32Array([4,0,0,0,0,0,0]),Sr=e=>`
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
`,Cr=Sr(`u32`),wr=class{buffer;capacity;liveOnly;list;spawns=!0;#e=!0;#t;#n;#r;#i;#a;#o;#s;constructor(e,t){this.#t=e,this.capacity=t.capacity,this.liveOnly=t.liveOnly;let{STORAGE:n,INDIRECT:r,COPY_DST:i,COPY_SRC:a}=GPUBufferUsage,o=(t,r,o)=>e.createBuffer({label:t,size:r,usage:o|n|i|a});this.buffer=o(`foam`,this.capacity*lt.size,0),this.list=o(`foam list`,xr.byteLength+2*this.capacity*4,r),this.#n=o(`foam cursor`,4,0),this.#r=o(`foam move arguments`,12,r),this.#i=o(`no sea flows`,8,0),this.#c();let s=`const CAPACITY = ${this.capacity}u;
const LIVE_ONLY = ${this.liveOnly};
`+Sr(`atomic<u32>`);this.#a=O(e,`start foam list`,[s,br],[this.list,this.#r]);let c=t.sea?.columns;this.#o=O(e,`spawn foam`,[s,t.format.wgsl,...c?[yn,vr,mr]:[_r],dt,ft,yr],[t.params,t.particles,this.buffer,this.#n,this.list,...c?[c]:[]]),this.#s=O(e,`move foam`,[s,mt,_t,dt,ft,yn,vr,hr,gr],[t.params,this.buffer,t.grid,t.colliders,this.list,t.sea?.flows??this.#i])}get enabled(){return this.#e}set enabled(e){this.#e&&!e&&this.clear(),this.#e=e}step(e,t){this.#e&&(k(e,this.#a),this.liveOnly?function(e,t,n){e.setPipeline(t.pipeline.handle),e.setBindGroup(0,t.bindings.handle),e.dispatchWorkgroupsIndirect(n,0)}(e,this.#s,this.#r):k(e,this.#s,this.capacity),this.spawns&&k(e,this.#o,t))}clear(){this.#c();let e=this.#t.createCommandEncoder({label:`clear foam`});e.clearBuffer(this.buffer),this.#t.queue.submit([e.finish()])}destroy(){this.buffer.destroy(),this.list.destroy(),this.#n.destroy(),this.#r.destroy(),this.#i.destroy()}#c(){this.#t.queue.writeBuffer(this.list,0,xr)}},Tr=128,Er=9;function ei(e,t,n){let r=e=>(e+Er)%Er,i=1/0,a=1/0;for(let o=-1;o<=1;o++)for(let s=-1;s<=1;s++){let c=Math.floor(t)+s,l=Math.floor(n)+o,[u,d]=e[r(l)*Er+r(c)],f=Math.hypot(c+u-t,l+d-n);f<i?[i,a]=[f,i]:f<a&&(a=f)}return[i,a]}function ti(e,t){let n=t/2,r=new Float32Array(Math.floor(n)**2);for(let i=0;i<Math.floor(n);i++)for(let a=0;a<n;a++){let o=2*(i*t+a);r[i*n+a]=(e[o]+e[o+1]+e[o+t]+e[o+t+1])/4}return r}var ni=`// Unnormalised ray whose length along the camera axis is 1, so \`depth * ray\` is a position.
fn cameraRay(pixel: vec2f) -> vec3f {
  let screen = pixel / frame.resolution * vec2f(2.0, -2.0) + vec2f(-1.0, 1.0);
  return frame.cameraForward + frame.cameraRight * screen.x + frame.cameraUp * screen.y;
}
`,ri=`// Where things are drawn, which is not exactly where the solver has them.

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
`,ii=`// Adds up the foam in each pixel, at a lower resolution than the canvas. Every channel is a sum:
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
`,ai=`// Reads the water surface, which may have a lower resolution than the canvas.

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
`,oi=`rgba16float`,si=class{#e;#t;#n;#r;#i;#a;#o;constructor(e,t,n){let{device:r}=e;this.#e=r,this.#t=e,this.#n=t,this.#o=n,this.#i=function(e){let t=Math.log2(Tr)+1,n=e.createTexture({label:`foam lace`,size:[Tr,Tr],format:`r8unorm`,mipLevelCount:t,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),r=function(){let e=b(7),t=Array.from({length:81},()=>[e(),e()]),n=new Float32Array(16384);for(let e=0;e<Tr;e++)for(let r=0;r<Tr;r++){let[i,a]=ei(t,r/Tr*Er,e/Tr*Er);n[e*Tr+r]=Math.min(1,Math.max(0,1-1.4*(a-i)))}return n}();for(let i=0,a=Tr;i<t;i++,a/=2){let t=Uint8Array.from(r,e=>Math.round(e*255));e.queue.writeTexture({texture:n,mipLevel:i},t,{bytesPerRow:a},[a,a]),r=ti(r,a)}return n}(r),this.#a=r.createSampler({addressModeU:`repeat`,addressModeV:`repeat`,magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`});let i={srcFactor:`one`,dstFactor:`one`};this.#r=Se(r,{label:`foam`,code:[xe.wgsl,`const LIVE_ONLY = ${e.foam.liveOnly};
`,dt,Cr,ri,ni,ai,ii],geometry:`quads`,target:{format:oi,blend:{color:i,alpha:i}},constants:{downscale:2}})}bind(e){return Ce(this.#e,this.#r,[{buffer:this.#n},{buffer:this.#t.foam.buffer},e,this.#i.createView(),this.#a,{buffer:this.#t.foam.list},this.#o.map,this.#o.sampler])}render(e,t,n){let{liveOnly:r,list:i,capacity:a}=this.#t.foam,o=r?i:a;we(e,{target:n},{pipeline:this.#r,bindings:t,quads:o})}destroy(){this.#i.destroy()}},ci=`struct SurfaceList {
  header: vec4u,
  particles: array<u32>,
}

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<storage, read> particles: array<ParticleRow>;
@group(0) @binding(2) var<storage, read> surfaceList: SurfaceList;
@group(0) @binding(3) var seaMap: texture_2d<f32>;
@group(0) @binding(4) var seaSampler: sampler;

// The thickness of the water is the sum of all particles, also the hidden ones.
override drawsHidden = false;

fn drawnParticle(instance: u32) -> u32 {
  if (drawsHidden || frame.usesSurfaceList == 0) {
    return instance;
  }
  return surfaceList.particles[instance];
}
`,li=`// The boats as they are drawn. They share their hull outline with the solver's solids in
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
  let wall = 0.07 * extent.z;
  let hull = hullDistance(point, extent, section, section.deck + railHeight);
  let inside = max(
    max(abs(point.z) - section.halfWidth + wall, abs(point.x) - extent.x + 1.5 * wall),
    floor - point.y,
  );
  var nearest = BoatPart(max(hull, -inside), PART_HULL);
  if (inside < wall * 0.5 && point.y < floor + 0.02 * extent.y) {
    nearest.part = PART_DECK;
  }
  return nearest;
}

fn boatParts(shape: u32, point: vec3f, extent: vec3f) -> BoatPart {
  let section = hullSection(point, extent);
  switch shape {
    case SHAPE_DINGHY: {
      return dinghyParts(point, extent, section);
    }
    case SHAPE_FREIGHTER: {
      return freighterParts(point, extent, section);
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
      let rail = hullSection(point, extent).deck / extent.y + 0.2;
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
`,ui=`// Draws the propellers and fins of floating solids, from the same list that the solver works with. What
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
`,di=`// Final image: shades the water surface and everything seen through it.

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
  return smoothstep(1.8, 3.0, above);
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

fn shadeWater(pixel: vec2i, uv: vec2f, direction: vec3f, distance: f32, normal: vec3f, gloss: f32) -> vec4f {
  let point = frame.cameraPosition + direction * distance;

  let facing = clamp(dot(normal, -direction), 0.0, 1.0);
  let fresnel = REFLECTANCE_AT_NORMAL + (1.0 - REFLECTANCE_AT_NORMAL) * pow(1.0 - facing, 5.0);
  let reflected = environment(reflect(direction, normal), gloss);

  let refracted = refract(direction, normal, AIR_TO_WATER);
  let spray = sprayAt(point);
  let amount = waterBehind(uv, point, refracted, spray);
  var behind = traceScene(point, refracted, distance);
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

@fragment
fn fragmentMain(@builtin(position) position: vec4f) -> @location(0) vec4f {
  let pixel = vec2i(position.xy);
  let ray = cameraRay(position.xy);
  let direction = normalize(ray);

  var scene = traceScene(frame.cameraPosition, direction, 0.0);
  let drawn = backdropAt(pixel);
  if (drawn.distance < scene.distance) {
    scene = drawn;
  }
  var color = scene.color;
  var waterDistance = surfaceDepth(position.xy) * length(ray);
  // Still water shows its sides. Its top is under the particles.
  let still = intersectStillWater(frame.cameraPosition, direction);
  let isStill = frame.boundsMin.y < 0.0 && still.near > 0.0 && still.near < still.far &&
    still.normal.y == 0.0 && (waterDistance == 0.0 || still.near < waterDistance);
  waterDistance = select(waterDistance, still.near, isStill);
  var normal = vec3f(0.0);
  if (waterDistance > 0.0 && waterDistance < scene.distance) {
    let point = frame.cameraPosition + direction * waterDistance;
    var gloss = 1.0;
    normal = still.normal;
    if (!isStill) {
      let merged = mergeWithSea(surfaceNormal(position.xy, surfaceOffset(position.xy)), point);
      normal = flattenAgainstWalls(merged.normal, point);
      gloss = merged.particles;
    }
    let water = shadeWater(pixel, position.xy / frame.resolution, direction, waterDistance, normal, gloss);
    color = over(water, scene.color);
  }
  color = over(shadeFoam(position.xy / frame.resolution, scene.distance, length(ray), normal), color);
  let behind = backdrop(direction);
  let distance = select(scene.distance, min(waterDistance, scene.distance), waterDistance > 0.0);
  color = mix(over(color, behind), behind, hazeAt(distance));

  // The browser blends the canvas with the page in sRGB, so encode before premultiplying.
  return vec4f(encodeSrgb(color.rgb / max(color.a, 1e-4)) * color.a, color.a);
}
`,fi=`// Distance from the camera plane to the front of the nearest particle.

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
`,pi=`// Draws each particle as a camera-facing quad that the fragment stage treats as a sphere.

struct QuadVertex {
  @builtin(position) clip: vec4f,
  // -1 to 1 across the quad.
  @location(0) corner: vec2f,
  @location(1) viewCenter: vec3f,
  @location(2) @interpolate(flat) radius: f32,
}

// Loose droplets are drawn smaller than particles that are part of a body of water.
const DROPLET_SCALE = 0.45;
// Particles are large next to a boat at sea. The foam draws finer spray there.
const DROPLET_SCALE_AT_SEA = 0.2;

// The thickness pass draws larger, thinner spheres, which blurs them together.
override radiusScale = 1.0;

@vertex
fn vertexMain(
  @builtin(vertex_index) vertex: u32,
  @builtin(instance_index) instance: u32,
) -> QuadVertex {
  let index = drawnParticle(instance);
  if (isParked(index) || isUnderSea(particlePosition(index))) {
    return QuadVertex(vec4f(2.0, 2.0, 2.0, 1.0), vec2f(0.0), vec3f(0.0), 0.0);
  }
  let corner = vec2f(f32(vertex & 1u), f32(vertex >> 1u)) * 2.0 - 1.0;
  let world = drawnWaterPosition(particlePosition(index), particleVelocity(index));
  let center = (frame.view * vec4f(world, 1.0)).xyz;
  let crowding = smoothstep(0.3, 0.8, particleDensity(index) / PARTICLES_PER_CELL);
  let droplet = select(DROPLET_SCALE, DROPLET_SCALE_AT_SEA, frame.seaDepth > 0.0);
  let radius = radiusScale * frame.particleRadius * mix(droplet, 1.0, crowding);
  let clip = frame.projection * vec4f(center + vec3f(corner * radius, 0.0), 1.0);
  return QuadVertex(clip, corner, center, radius);
}

// Height of the unit sphere above the quad. Discards pixels outside it.
fn sphereHeight(corner: vec2f) -> f32 {
  let squared = dot(corner, corner);
  if (squared > 1.0) {
    discard;
  }
  return sqrt(1.0 - squared);
}
`,mi=`// Adds up how much water lies behind each pixel, in metres.

@fragment
fn fragmentMain(in: QuadVertex) -> @location(0) f32 {
  // Dividing by the scale cubed keeps the volume of each sphere the same.
  let volumeScale = frame.thicknessScale / (radiusScale * radiusScale * radiusScale);
  return 2.0 * sphereHeight(in.corner) * in.radius * volumeScale;
}
`,hi=`// The solid world around the water, traced analytically. Because it is a function of a ray and not
// an image, refracted rays see the correct part of the floor and of submerged objects.

const SUN_DIRECTION = vec3f(0.42, 0.82, 0.38);
const SUN_COLOR = vec3f(1.0, 0.97, 0.92);
const NO_HIT = 1e9;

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
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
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
  for (var i = 0u; i < select(0u, MAX_COLLIDERS, tank.far > start); i++) {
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
`,gi=`// Melts the separate spheres into one surface.
//
// Narrow-range filter (Truong and Yuksel, 2018): a Gaussian blur of the depth that ignores samples
// far in front of the surface and clamps those behind it, so silhouettes stay sharp.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var source: texture_2d<f32>;

// Set per pipeline: (1, 0) for the horizontal pass, (0, 1) for the vertical one.
override directionX: i32;
override directionY: i32;
// Looks at every second pixel. Good enough for all but the last pass, which evens out what that leaves.
override isQuick: bool;

const MAX_RADIUS_PIXELS = 24.0;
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
  let radius = i32(clamp(blurPixels, 1.0, MAX_RADIUS_PIXELS));
  let falloff = 2.0 / f32(radius * radius);
  let range = DEPTH_RANGE * frame.particleRadius;

  var total = depth;
  var totalWeight = 1.0;
  // Particles far away are only a few pixels wide and need all of them.
  let stride = select(1, 2, isQuick && radius >= 8);
  for (var i = stride; i <= radius; i += stride) {
    let offset = vec2i(directionX, directionY) * i;
    let gaussian = exp(-f32(i * i) * falloff);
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
    let maxDifference = MAX_SLOPE * 2.0 * f32(i) / pixelsPerMetre + frame.particleRadius;
    let average = 0.5 * (depthA + depthB);
    if (average < depth - range || abs(depthA - depthB) > maxDifference) {
      continue;
    }
    total += 2.0 * gaussian * min(average, depth + CLAMP_OFFSET * frame.particleRadius);
    totalWeight += 2.0 * gaussian;
  }
  return total / totalWeight;
}
`,_i=.85,vi=3,yi=2,bi=1.8,xi=8,Si=1e4,Ci=.05,wi=`r32float`,Ti=`r16float`,Ei=`depth32float`,ea=class{#e;#t;#n;#r=new be(xe);#i=new Float32Array(64);#a;#o;#s;#c;#l;#u;#d;#f;#p;#m;#h;#g;#_;#v=null;#y;#b=0;#x=[0,0,0];#S=[0,0,0];constructor(e,t,n,r,i){let{device:a}=n;this.#e=a,this.#t=e,this.#n=n,this.#y=i;let o=(e,t)=>a.createBuffer({label:e,size:t,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});this.#a=o(`frame`,xe.size),this.#o=o(`collider colors`,this.#i.byteLength),this.#u=a.createSampler({magFilter:`linear`,minFilter:`linear`}),this.#C(),this.setAppearance(r),this.#s=a.createTexture({label:`no sea`,size:[1,1],format:`rgba16float`,usage:GPUTextureUsage.TEXTURE_BINDING}),this.#c=(n.sea?.map??this.#s).createView();let s={map:this.#c,sampler:this.#u},c=(function(e,t,n){return{modules:[xe.wgsl,e.format.wgsl,`const PARTICLES_PER_CELL = 4.0;
`,ci,ri],resources:[{buffer:t},{buffer:e.particleBuffer},{buffer:e.surface.buffer},n.map,n.sampler]}})(n,this.#a,s);this.#d=function(e,t,n,r){let i=[...n.modules,pi],a={srcFactor:`one`,dstFactor:`one`},o=(t,n,r)=>Se(e,{label:`smooth depth`,code:[xe.wgsl,ar,gi],geometry:`fullscreen`,target:{format:wi},constants:{directionX:t,directionY:n,isQuick:r}});return{depth:Se(e,{label:`particle depth`,code:[...i,fi],geometry:`quads`,target:{format:wi},depthFormat:Ei}),thickness:Se(e,{label:`particle thickness`,code:[...i,mi],geometry:`quads`,target:{format:Ti,blend:{color:a,alpha:a}},constants:{radiusScale:bi,drawsHidden:+!r}}),smooth:[o(1,0,0),o(0,1,0)],smoothQuickly:[o(1,0,1),o(0,1,1)],composite:Se(e,{label:`composite`,code:[xe.wgsl,mt,_t,ar,ni,ai,li,er,ui,hi,bt,di],geometry:`fullscreen`,target:{format:t}})}}(a,t,c,n.sea!==null),this.#f=Ce(a,this.#d.depth,c.resources),this.#p=Ce(a,this.#d.thickness,c.resources),this.#l=wt(n,this.#a,s,{format:wi,depthFormat:Ei,fromAbove:!1}),this.#g=new Te(a,1,1),this.#_={color:this.#g.createView(`empty backdrop`,`rgba16float`),distance:this.#g.createView(`empty backdrop distance`,wi)},this.#h=new si(n,this.#a,s);let l=wt(n,this.#a,s,{format:wi,depthFormat:Ei,fromAbove:!0});this.#m=new pr(n,this.#a,xe.wgsl,c,s,l)}set performance(e){this.#y=e}render(e,t,n,r=this.#_){let i=this.#t.getCurrentTexture(),a=this.#T(i.width,i.height,r);this.#w(t,i,n);let{particleCount:o,surface:s,surfaceIsCurrent:c,foam:l,drift:u}=this.#n,d=c?s.buffer:o,f=u.some((e,t)=>e!==this.#x[t]);(this.#b--<=0||f)&&(this.#x=u,this.#b=this.#y.causticsInterval-1,this.#m.render(e,d));let p=this.#d;we(e,{target:a.surface,depth:a.depth},{pipeline:p.depth,bindings:this.#f,quads:d},...this.#l?[this.#l]:[]),we(e,{target:a.thickness},{pipeline:p.thickness,bindings:this.#p,quads:this.#l?d:o});for(let t=1;t<=vi;t++){let[n,r]=t===vi?a.smooth:a.smoothQuickly;we(e,{target:a.scratch},n),we(e,{target:a.surface},r)}l.enabled&&this.#h.render(e,a.foamBindings,a.foam),we(e,{target:i.createView()},{pipeline:p.composite,bindings:a.composite})}destroy(){this.#a.destroy(),this.#o.destroy(),this.#s.destroy(),this.#m.destroy(),this.#h.destroy(),this.#g.destroy(),this.#v?.textures.destroy(),this.#v=null}setAppearance(e){let{config:t}=this.#n,{tank:n,tankOrigin:r,sea:i}=t,[a,,o]=i?.isEndless?[-1e4,0,-1e4]:r,s=i?.isEndless?Ct(t):0;this.#S=e.solid,this.#r.set(0,{floorThickness:e.floor?n.height*Ci:0,boundsMin:[a,-e.floorDepth,o],floorColor:e.floor??[0,0,0],absorption:e.absorption,scatter:e.scatter,background:e.background,foamAmount:e.foam,haze:e.haze??s,showsSky:+!!e.showsSky})}#C(){let{tank:e,tankOrigin:t,cellSize:n,particleSpacing:r,sea:i}=this.#n.config,a=[e.width/2,e.height,e.depth/2],o=i?.isEndless??!1,s=r*_i;this.#r.set(0,{particleRadius:s,cellSize:n,thicknessScale:r**3/(4/3*Math.PI*s**3),tankMin:t,tankMax:a,boundsMax:o?[Si,e.height,Si]:a,tileSize:o?0:Math.max(e.width,e.depth)/xi})}#w(e,t,n){let{drawnArea:r,drift:i,config:a,seabed:o}=this.#n,{min:s,max:c}=r;this.#r.set(0,{view:e.view,projection:e.projection,cameraPosition:e.position,cameraForward:e.forward,cameraRight:e.right,cameraUp:e.up,resolution:[t.width,t.height],ahead:n,machineCount:this.#n.machinery.count,seaDepth:this.#n.sea?this.#n.waterDepth:0,usesSurfaceList:+!!this.#n.surfaceIsCurrent,windowMin:[s[0]-i[0],s[1]-i[2]],windowMax:[c[0]-i[0],c[1]-i[2]],driftCells:[Math.round(i[0]/a.cellSize),Math.round(i[2]/a.cellSize)],seabedCorner:o.pixelAt(a.tankOrigin[0]+i[0],a.tankOrigin[2]+i[2]),seabedScale:a.cellSize/o.pixel}),this.#e.queue.writeBuffer(this.#a,0,this.#r.data),this.#n.colliders.slots.forEach((e,t)=>{let n=e?.color?te(e.color):this.#S;this.#i.set(n,t*4),this.#i[t*4+3]=+(e?.visible===!1)}),this.#e.queue.writeBuffer(this.#o,0,this.#i)}#T(e,t,n){let r=this.#v,{surfaceScale:i}=this.#y;if(r?.textures.width===e&&r.textures.height===t&&r.surfaceScale===i&&r.backdrop.color===n.color)return r;r?.textures.destroy();let a=new Te(this.#e,e,t),o=a.createView(`surface`,wi,1/i),s=a.createView(`surface scratch`,wi,1/i),c=a.createView(`depth`,Ei,1/i),l=a.createView(`thickness`,Ti,yi),u=a.createView(`foam`,oi,2),d={buffer:this.#a},{composite:f,smooth:p,smoothQuickly:m}=this.#d,h=([e,t])=>[{pipeline:e,bindings:Ce(this.#e,e,[d,o])},{pipeline:t,bindings:Ce(this.#e,t,[d,s])}];return this.#v={textures:a,surfaceScale:i,backdrop:n,surface:o,scratch:s,depth:c,thickness:l,foam:u,foamBindings:this.#h.bind(o),smooth:h(p),smoothQuickly:h(m),composite:Ce(this.#e,f,[d,{buffer:this.#n.colliders.buffer},o,l,this.#u,this.#m.output,{buffer:this.#o},u,this.#c,n.color,n.distance,{buffer:this.#n.machinery.buffer}])},this.#v}},ta=Math.PI*(3-Math.sqrt(5)),na=class{#e=new WeakMap;emit(e,t,n){let r=p(e.velocity);if(e.enabled===!1||r===0)return new Float32Array;let i=this.#e.get(e)??{remainder:0,emitted:0};this.#e.set(e,i);let a=r*t,o=Math.PI*e.radius**2*a/n**3+i.remainder,s=Math.floor(o);i.remainder=o-s;let c=h(e.velocity),u=h(m(c,Math.abs(c[1])<.9?[0,1,0]:[1,0,0])),f=m(u,c),g=new Float32Array(s*3);for(let t=0;t<s;t++){let n=i.emitted++,r=n*ta,o=e.radius*Math.sqrt(n*.754877666%1),p=l(d(c,(t+.5)/s*a),l(d(u,Math.cos(r)*o),d(f,Math.sin(r)*o)));g.set(l(e.position,p),t*3)}return g}},ra=class{timeStep;maxFrameSeconds;#e=0;constructor(e,t){this.timeStep=e,this.maxFrameSeconds=t}get ahead(){return this.#e/this.timeStep}advance(e){let t=Math.min(Math.max(e,0),this.maxFrameSeconds)+this.#e,n=Math.floor(t/this.timeStep);return this.#e=t-n*this.timeStep,n}},ia=[0,0,0],aa=class{buffer;#e;#t;#n;#r=Array.from({length:16},()=>null);#i=!1;#a=ia;#o=new Set;constructor(e,t){this.#e=e,this.#t=t;let n=ut.size*16,{STORAGE:r,COPY_DST:i,COPY_SRC:a,MAP_READ:o}=GPUBufferUsage;this.buffer=e.createBuffer({label:`colliders`,size:n,usage:r|i|a}),this.#n=e.createBuffer({label:`collider readback`,size:n,usage:o|i})}get slots(){return this.#r.map(e=>e?.collider??null)}get count(){return this.#r.findLastIndex(e=>e!==null)+1}update(e,t){let n=new Set(e);this.#r.forEach((e,t)=>{e&&!n.has(e.collider)&&(this.#r[t]=null,this.#e.queue.writeBuffer(this.buffer,t*ut.size,oa))});let r=new Set(this.#r.map(e=>e?.collider));for(let e of n){if(r.has(e))continue;let t=this.#r.indexOf(null);if(t===-1)break;let{position:n,rotation:i=Ee}=e;this.#r[t]={collider:e,position:n,rotation:i,startPosition:n,startRotation:i,force:e.force??ia,torque:e.torque??ia,lift:0,moving:!1,velocity:ia,spin:ia},this.#u(t,[0,0,0],[0,0,0])}this.#r.forEach((e,n)=>{e&&(this.#s(e,n,t),this.#c(e,n))})}set drift(e){this.#a=e}jump(e){this.#a=e,this.#r.forEach((e,t)=>this.#u(t,ia,ia))}reset(){this.#r.forEach((e,t)=>{e?.collider.density!==void 0&&(e.collider.position=e.position=e.startPosition,e.collider.rotation=e.rotation=e.startRotation,e.lift=0,this.#u(t,[0,0,0],[0,0,0]))})}recordRead(e){this.#i||e.copyBufferToBuffer(this.buffer,0,this.#n,0)}finishRead(){if(this.#i||!this.#r.some(e=>e?.collider.density!==void 0))return;this.#i=!0;let e=this.#a;this.#o.clear(),this.#n.mapAsync(GPUMapMode.READ).then(()=>{let t=new Float32Array(this.#n.getMappedRange().slice(0));this.#n.unmap(),this.#i=!1,this.#d(t,e)},()=>void 0)}destroy(){this.buffer.destroy(),this.#n.destroy()}#s(e,t,n){let{position:r,rotation:i=Ee,density:a}=e.collider,o=r!==e.position||i!==e.rotation;if(!o&&!e.moving)return;let s=a===void 0&&o&&n>0;s?(e.velocity=d(u(r,e.position),1/n),e.spin=function(e,t,n){if(n<=0)return[0,0,0];let[r,i,a,o]=t,[s,c,l,u]=[-e[0],-e[1],-e[2],e[3]],d=o*s+r*u+i*l-a*c,f=o*c-r*l+i*u+a*s,p=o*l+r*c-i*s+a*u,m=o*u-r*s-i*c-a*l,h=Math.hypot(d,f,p);if(h<1e-9)return[0,0,0];let g=2*Math.atan2(h,Math.abs(m))*Math.sign(m||1)/h/n;return[d*g,f*g,p*g]}(e.rotation,i,n)):a!==void 0&&e.moving||(e.velocity=e.spin=ia);let{velocity:c,spin:l}=e;e.position=r,e.rotation=i,e.moving=s,this.#u(t,c,l)}#c(e,t){let{force:n=ia,torque:r=ia}=e.collider;if(n===e.force&&r===e.torque)return;e.force=n,e.torque=r;let{offsets:i,size:a}=ut,o=new be(ut);o.set(0,this.#l(e)),this.#e.queue.writeBuffer(this.buffer,t*a+i.push,o.data,i.push,i.lift-i.push)}#l({force:e,torque:t}){let n=_n(this.#t);return{push:d(e,n),twist:d(t,n/this.#t.cellSize)}}#u(e,t,n){var r;let i=this.#r[e];if(!i)return;this.#o.add(e);let{collider:a,rotation:o}=i,s=u(i.position,[0,i.lift,0]),{cellSize:c,timeStep:f,tankOrigin:m}=this.#t,h=d(function(e){if(e.shape===`sphere`)return[e.radius,e.radius,e.radius];let[t,n,r]=e.size;return[t/2,n/2,r/2]}(a),1/c),g=function(e){let{density:t}=e;if(t===void 0)return null;if(!(t>0))throw new x(`invalid-option`,`density must be greater than 0`);if(e.shape===`sphere`){let n=4/3*t*Math.PI*e.radius**3,r=.4*n*e.radius**2;return{mass:n,inertia:[r,r,r]}}let[n,r,i]=e.size,a=t*n*r*i*(e.shape===`boat`?rt[it(e)]:1);return{mass:a,inertia:[a*(r*r+i*i)/12,a*(n*n+i*i)/12,a*(n*n+r*r)/12]}}(a),_=gn(this.#t),v=e=>_*c**2/e,y=new be(ut);y.set(0,{center:d(u(s,l(m,this.#a)),1/c),shape:(r=a).shape===`boat`?nt[it(r)]:r.shape===`box`&&r.hollow?nt.container:nt[r.shape],extent:h,radius:p(h),velocity:d(t,f/c),inverseMass:g?_/g.mass:0,angularVelocity:d(n,f),steady:a.steady&&this.#t.sea?1:0,keelGap:a.shape===`boat`&&this.#t.sea?(a.keelGap??0)/c:0,rotation:o,inverseInertia:g?g.inertia.map(v):ia,...this.#l(i)}),this.#e.queue.writeBuffer(this.buffer,e*ut.size,y.data)}#d(e,t){let{cellSize:n}=this.#t,r=l(this.#t.tankOrigin,t),{offsets:i,size:a}=ut;this.#r.forEach((t,o)=>{if(this.#o.has(o)||t?.collider.density===void 0||t.collider.position!==t.position)return;let s=o*a/4,c=t=>e[s+t/4],{center:l,rotation:u,lift:d}=i;t.lift=c(d)*n,t.collider.position=t.position=[c(l)*n+r[0],c(l+4)*n+r[1]+t.lift,c(l+8)*n+r[2]],t.collider.rotation=t.rotation=[c(u),c(u+4),c(u+8),c(u+12)]})}},oa=new ArrayBuffer(ut.size),sa=`// Like shift-particles.wgsl, for solids.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> colliders: array<Collider, MAX_COLLIDERS>;

@compute @workgroup_size(MAX_COLLIDERS)
fn main(@builtin(global_invocation_id) id: vec3u) {
  colliders[id.x].center -= vec3f(params.shift);
}
`,ca=`// Like shift-particles.wgsl, for foam.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> foam: array<FoamParticle>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < arrayLength(&foam)) {
    foam[id.x].position -= vec3f(params.shift);
  }
}
`,la=`// The tank moved through an endless sea: everything that stays in place gets a new position in it.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> particles: array<ParticleRow>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < params.particleCount) {
    placeParticle(id.x, particlePosition(id.x) - vec3f(params.shift));
  }
}
`,ua=`// The sea stays where it is in memory. Only the part that just came into the tank starts out flat.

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
`,da=16,fa=class{#e;#t;#n;#r;constructor(e,t,n){let{params:r,particles:i,format:a,colliders:o,foam:s,sea:c}=n;this.#e=t,this.#t=s.size/lt.size,this.#n=t.worldSize[0]*t.worldSize[2],this.#r={particles:O(e,`shift particles`,[a.wgsl,a.storeWgsl,la],[r,i]),foam:O(e,`shift foam`,[lt.wgsl,ca],[r,s]),colliders:O(e,`shift colliders`,[mt,sa],[r,o]),sea:O(e,`shift sea`,[yn,vr,ua],[r,c.heights,c.flows])}}shiftTowards([e,t]){let{cellSize:n}=this.#e,r=e=>Math.trunc(e/n/da)*da;return[r(e),r(t)]}record(e,t){k(e,this.#r.particles,t),k(e,this.#r.foam,this.#t),k(e,this.#r.colliders),k(e,this.#r.sea,this.#n)}};function pa([e,t],n){let r=(e,t)=>(e%t+t)%t;return[r(e,n[0]),r(t,n[2])]}var ma=n(`Particle`,{position:`vec3f`,density:`f32`,velocity:`vec3f`,id:`u32`,affine:`mat3x3f`}),ha=(e,t)=>`
${ma.wgsl}
alias ParticleRow = vec4u;
// From one row of a particle to the next.
const ROW = ${t}u;
const PARTICLE_ROWS = ${e}u;
fn particlePosition(index: u32) -> vec3f { return bitcast<vec3f>(particles[index].xyz); }
fn particleVelocity(index: u32) -> vec3f { return bitcast<vec3f>(particles[ROW + index].xyz); }
fn particleId(index: u32) -> u32 { return particles[ROW + index].w; }
// Has no place in the water right now, because there is land. See move-window.wgsl.
fn isParked(index: u32) -> bool { return particlePosition(index).y < 0.0; }
`,ga=`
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
`,_a=e=>({rows:5,capacity:e,densityAtRest:new Uint32Array(new Float32Array([4]).buffer)[0],readDensity:e=>new Float32Array(new Uint32Array([e]).buffer)[0],wgsl:`${ha(5,e)}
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
  );
}
`,storeWgsl:`${ga}
fn storeParticle(index: u32, item: Particle) {
  particles[index] = bitcast<vec4u>(vec4f(item.position, item.density));
  storeVelocity(index, item.velocity);
  particles[2u * ROW + index] = bitcast<vec4u>(vec4f(item.affine[0], 0.0));
  particles[3u * ROW + index] = bitcast<vec4u>(vec4f(item.affine[1], 0.0));
  particles[4u * ROW + index] = bitcast<vec4u>(vec4f(item.affine[2], 0.0));
}
`}),va=e=>({rows:3,capacity:e,densityAtRest:function(e){let t=Math.floor(Math.log2(e)),n=Math.round((e/2**t-1)*1024);return(t+15<<10)+n}(4),readDensity:e=>new Float16Array(new Uint32Array([e]).buffer)[0],wgsl:`${ha(3,e)}
// Gradients are tiny, and 16 bit floats lose precision close to zero.
const GRADIENT_SCALE = 1024.0;
fn particleDensity(index: u32) -> f32 { return unpack2x16float(particles[index].w).x; }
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
    first.x,
    particleVelocity(index),
    particleId(index),
    affine,
  );
}
`,storeWgsl:`${ga}
fn storeParticle(index: u32, item: Particle) {
  let m = item.affine * GRADIENT_SCALE;
  let densityAndGradient = pack2x16float(vec2f(item.density, m[0].x));
  particles[index] = vec4u(bitcast<vec3u>(item.position), densityAndGradient);
  storeVelocity(index, item.velocity);
  particles[2u * ROW + index] = vec4u(
    pack2x16float(m[0].yz),
    pack2x16float(m[1].xy),
    pack2x16float(vec2f(m[1].z, m[2].x)),
    pack2x16float(m[2].yz),
  );
}
`});function ya(e,t){return e?va(t):_a(t)}function ba({rows:e,capacity:t}){return e*t*16}var xa=`// The way back: replaces every value by the sum of all values before it. \`sums\` already holds that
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
`,Sa=`// One level of a prefix sum: adds up every block of values.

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
`,Ca=64,wa=class{#e=[];#t=[];constructor(e,t,n){let r=[],i=[],a=`const BLOCK_SIZE = ${Ca}u;
`,o=t,s=n;do{s=Math.ceil(s/Ca);let t=e.createBuffer({label:`prefix sums`,size:s*4,usage:GPUBufferUsage.STORAGE});if(this.#e.push(t),s>1){let n=O(e,`sum blocks`,[a,Sa],[o,t]);r.push({stage:n,blocks:s})}let n=O(e,`spread sums`,[a,xa],[o,t]);i.unshift({stage:n,blocks:s}),o=t}while(s>1);this.#t=[...r,...i]}run(e){for(let{stage:t,blocks:n}of this.#t)k(e,t,n)}destroy(){for(let e of this.#e)e.destroy()}},Ta=`// Counts the particles with each sort key.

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
`,Ea=`// Copies every particle to its place among the sorted ones. Copies whole rows, so it does not matter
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
`,eo=`// Sorts into blocks of 4 x 4 x 4 cells, and inside of those into 4 bars along x. The 64 particles of a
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
`,to=4,no=class{#e;#t;#n;#r;#i;#a;#o;constructor(e,{params:t,particles:n,format:r,gridSize:i}){let{STORAGE:a,COPY_DST:o,COPY_SRC:s}=GPUBufferUsage,c=i.reduce((e,t)=>e*Math.ceil(t/to)*to,1);this.#e=n,this.#r=r,this.#t=e.createBuffer({label:`sorted particles`,size:n.size,usage:a|s}),this.#n=e.createBuffer({label:`particles per key`,size:c*4,usage:a|o}),this.#i=O(e,`count particles`,[yn,eo,r.wgsl,Ta],[t,n,this.#n]),this.#a=new wa(e,this.#n,c),this.#o=O(e,`scatter particles`,[yn,eo,r.wgsl,Ea],[t,n,this.#t,this.#n])}record(e,t){e.clearBuffer(this.#n);let n=e.beginComputePass({label:`sort particles`});k(n,this.#i,t),this.#a.run(n),k(n,this.#o,t),n.end();let{rows:r,capacity:i}=this.#r;for(let n=0;n<r;n++){let r=n*i*16,a=t*16;e.copyBufferToBuffer(this.#t,r,this.#e,r,a)}}destroy(){this.#t.destroy(),this.#n.destroy(),this.#a.destroy()}},ro=`// What sum-columns.wgsl hands to sea-columns.wgsl.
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
`,io=`// Reads what sea-columns.wgsl measured.
fn columnAt(cell: vec2i, origin: vec3i) -> Column {
  if (!isInWindow(cell, origin)) {
    return Column(0.0, 0.0, 0.0, 0.0, 0.0);
  }
  let index = columnIndex(cell);
  return columns[index];
}
`,ao=`// Parked particles come up in the inlets if water is missing, and others are parked if there is too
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
`,oo=`// Adds up the level of the particles along the open sides of the window, away from everything that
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
`,so=`// After the window moved: particles that it left behind come in on the other side, as still water.
//
// Together they always stand for a sea without any land. Those that would be inside of it, or inside of
// a hull, are parked: they keep their place, but with the height below zero, and every other stage
// leaves them out. That way nothing has to be added or removed when a coast or a boat comes into the
// window.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> particles: array<ParticleRow>;
@group(0) @binding(2) var<storage, read> beds: array<vec2f>;
@group(0) @binding(3) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;

// Places at which to look for land along a line across the window.
const SHORE_SAMPLES = 16u;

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

// A place of its own for every particle, from 0 to 1 along each side. Any number of them is spread evenly:
// these are multiples of the powers of 1 / 1.2207, the root of x^4 = x + 1.
fn homeOf(id: u32) -> vec3f {
  return vec3f(id * vec3u(3518319155u, 2882110345u, 2360945575u)) / 4294967296.0;
}

// Whether there is land somewhere on the line through this place that crosses the window, along x or z. That
// is the same for all of the water on that line, so it stays evenly spread whatever the answer.
fn crossesShore(place: vec2f, isAlongX: bool) -> bool {
  let low = vec2f(params.windowOrigin.xz);
  let size = vec2f(params.gridSize.xz);
  for (var i = 0u; i < SHORE_SAMPLES; i++) {
    let along = low + size * (f32(i) + 0.5) / f32(SHORE_SAMPLES);
    let point = select(vec2f(place.x, along.y), vec2f(along.x, place.y), isAlongX);
    if (beds[seaIndex(vec2i(floor(point)))].x > params.waterDepth) {
      return true;
    }
  }
  return false;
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
  if (all(turns == vec2f(0.0))) {
    if (params.isFresh == 1u && position.y > 0.0 && isTaken(position)) {
      placeParticle(id.x, vec3f(position.x, -position.y, position.z));
    }
    return;
  }
  var particle = loadParticle(id.x);
  var inside = particle.position.xz - turns * size;
  var height = abs(particle.position.y);
  if (params.hasSeabed == 1u) {
    if (height > params.waterDepth) {
      // Thrown up or washed ashore.
      height = params.waterDepth * randomFrom(particle.position);
    }
    if (crossesShore(inside, turns.y != 0.0)) {
      // Water slips down slopes. If it came back where it slipped to, a coast would slowly drain the window.
      let home = homeOf(particle.id);
      if (turns.y != 0.0) {
        inside.x = low.x + home.x * size.x;
      } else {
        // The corner that is new on both sides has its water already.
        let before = f32(params.previousOrigin.z);
        inside.y = max(low.y, before) + home.z * (size.y - abs(low.y - before));
      }
      height = params.waterDepth * home.y;
    }
    let bed = beds[seaIndex(vec2i(floor(inside)))].x;
    height = max(height, 0.01);
    // Still water lies in layers. Without the spread, land that just reaches one would remove all of it.
    let layer = pow(params.restDensity, -1.0 / 3.0);
    let spread = layer * (randomFrom(particle.position.zxy) - 0.5);
    if (bed > 0.0 && height + spread < bed) {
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
`,co=`// Works out how much water the window is missing, or has too much of. Somebody may have dug a canal in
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
`,lo=`// Looks up the land below every cell of the sea: its height in cells, and the share of the swell there.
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
`,uo=`// Turns the sums of sum-columns.wgsl into the height and flow of every column, with a small blur.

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
`,fo=`// Water flows from high to low. \`flows[i]\` are the speeds into cell i from the cells before it.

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
`,po=`// Water that flows into a cell raises it.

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
`,mo=`// Everything a renderer needs to know about the sea, in cells:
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
`,ho=`// Floating solids at sea. Outside the window there are no particles to carry them, so there they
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
      var halfWidth = extent.z;
      if (isHull) {
        let section = hullSection(place, extent);
        halfWidth = section.halfWidth * saturate((section.deck - place.y) / size.y + 0.5);
      }
      // No particles press on what is below the gap.
      let unfelt = select(0.0, saturate((collider.keelGap - extent.y - place.y) / size.y + 0.5),
        collider.keelGap > 0.0);
      let water = params.restDensity * size.x * size.y * halfWidth;
      for (var side = -1.0; side < 2.0; side += 2.0) {
        // At this distance from the middle, it resists a tilt as much as the whole piece does.
        let arm = rotate(collider.rotation, vec3f(place.xy, side * 0.57735 * halfWidth));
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

  if (collider.steady == 1.0 || collider.stillness > 0.0 || collider.keelGap > 0.0 || shareAtSea(collider.center.xz, collider.radius) > 0.0) {
    let lift = liftOf(collider);
    let volume = 8.0 * collider.extent.x * collider.extent.y * collider.extent.z;
    let wet = lift.displaced / (params.restDensity * volume) - lift.unfelt / volume;
    collider = slowedByWater(collider, lift.unfelt);
    // Close to 1 for what floats.
    let carried = min(lift.displaced * collider.inverseMass, 1.0);
    let kept = 1.0 - DRAG * params.timeStep * vec2f(wet, carried);
    colliders[index].velocity = kept.xyx * collider.velocity -
      params.gravity * lift.displaced * collider.inverseMass;
    let torque = unrotate(collider.rotation, cross(lift.moment, -params.gravity));
    colliders[index].angularVelocity = kept.y * collider.angularVelocity +
      rotate(collider.rotation, torque * collider.inverseInertia);
  }

  // Waves shorter than the solid do not move it much.
  let reach = 0.6 * collider.radius;
  let middle = collider.center.xz;
  let east = wavesAt(middle + vec2f(reach, 0.0));
  let west = wavesAt(middle - vec2f(reach, 0.0));
  let south = wavesAt(middle + vec2f(0.0, reach));
  let north = wavesAt(middle - vec2f(0.0, reach));
  let height = 0.25 * (east + west + south + north);
  let slopeX = 0.5 * (east - west) / reach;
  let slopeZ = 0.5 * (south - north) / reach;
  colliders[index].lift = vec3f(height.x, slopeX.x, slopeZ.x);
  // It also climbs the waves that it moves across.
  let climb = dot(collider.velocity.xz, vec2f(slopeX.x, slopeZ.x));
  colliders[index].rise = vec3f(height.y + climb, slopeX.y, slopeZ.y);
}
`,go=`// After the window moved: the sea takes over the water that particles gave up, and hands back what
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
`,_o=`// Pulls water near the pointer ray towards the pointer's velocity.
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
`,vo=`// How far the level along the open sides of the window is from that of the sea.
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
`,yo=`// Adds up the momentum and mass of the particles in every column of the window, and finds out where the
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
`,bo=8,xo=8,So=24,Co=20,wo=8,To=20,Eo=class{map;#e;#t;#n;heights;#r;columns;flows;swells;#i;#a=!1;#o=!0;#s;#c;#l;#u;#d;#f;#p;#m;#h;#g;constructor(e,t,n){let{worldSize:r,gridSize:i}=t,{params:a,particles:o,format:s,grid:c,colliders:l,seabed:u}=n;this.#e=e,this.#t=r[0]*r[2],this.#n=i[0]*i[2];let d=(t,n)=>e.createBuffer({label:t,size:n,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC});this.#r=d(`column sums`,this.#n*So),this.columns=d(`water columns`,this.#n*Co),this.heights=d(`sea heights`,this.#t*bo),this.flows=d(`sea flows`,this.#t*xo),this.#i=d(`sea beds`,this.#t*wo),this.swells=e.createBuffer({label:`swells`,size:ct.size*8,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.map=e.createTexture({label:`sea map`,size:[r[0],r[2]],format:`rgba16float`,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING});let f=[yn,vr],p=ht+vt,m=this.#i;if(this.#s=O(e,`sea beds`,[...f,yt,lo],[a,m,u.createView()]),this.#c=O(e,`move window`,[...f,s.wgsl,s.storeWgsl,mt,_t,so],[a,o,m,l]),this.#l=O(e,`sea takes over`,[...f,io,go],[a,this.columns,this.heights,this.flows,m]),this.#u=O(e,`sea flows`,[...f,io,_o,fo],[a,this.columns,this.heights,this.flows,m]),this.#d=O(e,`sea heights`,[...f,io,po],[a,this.columns,this.flows,this.heights,m]),this.#f=O(e,`sea solids`,[...f,io,p,mt,_t,ho],[a,l,this.heights,this.swells,m,this.columns]),n.hasSeabed){let t=d(`tide`,To),n=d(`inlets`,this.#n*Uint32Array.BYTES_PER_ELEMENT);this.#m={buffer:t,inlets:n,measure:O(e,`measure tide`,[...f,mt,_t,vo,oo],[a,this.columns,m,l,t,n]),plan:O(e,`plan tide`,[vo,co],[a,t]),follow:O(e,`follow tide`,[...f,s.wgsl,s.storeWgsl,vo,ao],[a,o,this.columns,t,n])}}else this.#m=null;this.#p=O(e,`sum columns`,[...f,mt,_t,ro,yo],[a,c,this.#r,m,this.columns,l]),this.#h=O(e,`sea columns`,[...f,ro,uo],[a,this.#r,this.columns,m]),this.#g=O(e,`sea map`,[...f,io,p,mo],[a,this.columns,this.heights,this.swells,this.map.createView(),m])}markBedsOld(){this.#o=!0}noticeSeabed(){this.#o=this.#a=!0}prepare(e){this.#o&&k(e,this.#s,this.#t),this.#o=!1}moveWindow(e,t){k(e,this.#l,this.#t),k(e,this.#c,t)}leaveHulls(e,t){k(e,this.#c,t)}substep(e){k(e,this.#u,this.#t),k(e,this.#d,this.#t),k(e,this.#f)}finish(e,t){k(e,this.#p,this.#n),k(e,this.#h,this.#n),this.#m&&this.#a&&(k(e,this.#m.measure,this.#n),k(e,this.#m.plan),k(e,this.#m.follow,t)),k(e,this.#g,this.#t)}clear(){let e=this.#e.createCommandEncoder({label:`clear sea`});for(let t of[this.columns,this.heights,this.flows])e.clearBuffer(t);this.#m&&e.clearBuffer(this.#m.buffer),this.#e.queue.submit([e.finish()])}destroy(){let{heights:e,flows:t}=this;for(let n of[this.#r,this.columns,e,t,this.#i])n.destroy();this.#m?.buffer.destroy(),this.#m?.inlets.destroy(),this.swells.destroy(),this.map.destroy()}},es=.4,ts=1024,ns=class{texture;pixel;#e;#t;#n;constructor(e,t){let{width:n,depth:r}=t??{width:es,depth:es};this.pixel=Math.max(es,Math.max(n,r)/ts);let[i,a]=[Math.ceil(n/this.pixel),Math.ceil(r/this.pixel)];this.#e=[i*this.pixel,a*this.pixel],this.texture=e.createTexture({label:`seabed`,size:[i,a],format:`rg32float`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.COPY_DST});let o=new Float32Array(i*a*2);for(let e=0;e<a;e++)for(let n=0;n<i;n++){let r=(n+.5)*this.pixel-this.#e[0]/2,a=(e+.5)*this.pixel-this.#e[1]/2,s=(e*i+n)*2;o[s]=t?.height(r,a)??0,o[s+1]=t?.exposure?.(r,a)??1}this.#t=e,this.#n=o,this.restore()}get corner(){return[-this.#e[0]/2,-this.#e[1]/2]}restore(){let{width:e,height:t}=this.texture,n={bytesPerRow:e*8};this.#t.queue.writeTexture({texture:this.texture},this.#n,n,[e,t])}pixelAt(e,t){return[(e+this.#e[0]/2)/this.pixel,(t+this.#e[1]/2)/this.pixel]}destroy(){this.texture.destroy()}},rs=`// WGSL has no floating point atomics, so particles add to the grid in fixed point.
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
`,is=`// Step 4 of 4: particles read the new velocity back from the grid and move.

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
      }
    }
  }
  affine *= 4.0;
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

  storeParticle(id.x, Particle(position, density, velocity, 0u, affine));
}
`,as=`// Step 3 of 4: floating solids react to the water, fall, turn and bounce off the tank, if it has walls.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> colliders: array<Collider, MAX_COLLIDERS>;
@group(0) @binding(2) var<storage, read_write> reactions: array<Reaction, MAX_COLLIDERS>;

const BOUNCE = 0.2;
// Share of the spin kept per substep. Removes the last bit of jitter at rest.
const SPIN_KEPT = 0.9995;
// Cells per step. A little less than the water can do, so that it can get out of the way.
const MAX_SPEED = 0.8;
// How far below its middle a boat keeps its weight, relative to half its height.
const BALLAST_DEPTH = 0.7;

// How far behind its middle, relative to half its length. The hull is fuller at the stern, so its
// lift acts there too. Weight in the middle would push the bow down.
const BALLAST_AFT = 0.21;

// Weight low in the keel turns a tilted boat upright again.
fn ballastTorque(collider: Collider) -> vec3f {
  if (!isBoat(collider.shape)) {
    return vec3f(0.0);
  }
  let keel = rotate(collider.rotation, collider.extent * -vec3f(BALLAST_AFT, BALLAST_DEPTH, 0.0));
  return cross(keel, params.gravity / collider.inverseMass);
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
  collider.velocity *= min(1.0, MAX_SPEED / max(length(collider.velocity), 1e-6));

  collider.center += collider.velocity;
  collider.rotation = turned(collider.rotation, collider.angularVelocity);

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

  storeCollider(index, collider);
}
`,os=`// Step 1 of 4: every particle adds its mass, momentum and internal forces to nearby grid nodes.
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
fn shareOf(velocity: vec3f, gradient: mat3x3f, toNode: vec3f, weight: f32) -> vec4i {
  let momentum = weight * (velocity + gradient * toNode);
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
          addToGrid(first + step, shareOf(particle.velocity, gradient, vec3f(step - 1) - fraction, weight));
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
        let share = shareOf(particle.velocity, gradient, vec3f(step - 1) - fraction, weight);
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
`,ss=`// Gives a floating solid momentum at a point that is \`arm\` away from its centre. What it takes from the
// water this way is what makes things float.
fn react(index: u32, arm: vec3f, momentum: vec3f) {
  let torque = cross(arm, momentum) / colliders[index].radius;
  for (var axis = 0; axis < 3; axis++) {
    atomicAdd(&reactions[index].force[axis], i32(round(momentum[axis] * REACTION_SCALE)));
    atomicAdd(&reactions[index].torque[axis], i32(round(torque[axis] * REACTION_SCALE)));
  }
}
`,cs=`// What the water did to each floating solid during a substep, in fixed point.
//
// Torque is divided by the solid's radius, so it stays in the same range as the force.
const REACTION_SCALE = 16384.0;

struct Reaction {
  force: array<atomic<i32>, 3>,
  torque: array<atomic<i32>, 3>,
}
`,ls=`// Replaces the oldest particles by new ones. Only needed once sorting has mixed up the order.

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
`,us=`// Step 2 of 4: turn accumulated momentum into velocity, then apply gravity, stirring and solids.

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
`,ds=`// Lists the particles that can be seen: those without full cells all around them.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> particles: array<ParticleRow>;
@group(0) @binding(2) var<storage, read> grid: array<vec4f>;
@group(0) @binding(3) var<storage, read_write> surface: SurfaceList;

// Share of full water from which a cell hides what is behind it.
const FULL = 0.75;

fn isFull(cell: vec3i) -> bool {
  // Nobody looks up through the floor.
  if (cell.y < 0) {
    return true;
  }
  let inside = cell - params.windowOrigin;
  if (any(inside < vec3i(0)) || any(inside >= vec3i(params.gridSize))) {
    return false;
  }
  return grid[cellIndex(storedCell(cell))].w > FULL * params.restDensity;
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= params.particleCount || isParked(id.x)) {
    return;
  }
  let cell = vec3i(particlePosition(id.x));
  let isHidden = isFull(cell + vec3i(0, 1, 0)) &&
    isFull(cell + vec3i(1, 0, 0)) &&
    isFull(cell - vec3i(1, 0, 0)) &&
    isFull(cell + vec3i(0, 0, 1)) &&
    isFull(cell - vec3i(0, 0, 1)) &&
    isFull(cell - vec3i(0, 1, 0));
  if (!isHidden) {
    surface.particles[atomicAdd(&surface.count, 1u)] = id.x;
  }
}
`,fs=`
struct SurfaceList {
  vertexCount: u32,
  count: atomic<u32>,
  firstVertex: u32,
  firstInstance: u32,
  particles: array<u32>,
}
`,ps=new Uint32Array([4,0,0,0]),ms=class{buffer;#e;#t;constructor(e,{params:t,particles:n,grid:r,format:i,maxParticles:a}){this.#e=e;let{STORAGE:o,INDIRECT:s,COPY_DST:c,COPY_SRC:l}=GPUBufferUsage;this.buffer=e.createBuffer({label:`surface particles`,size:ps.byteLength+a*4,usage:o|s|c|l}),this.#t=O(e,`find surface`,[yn,i.wgsl,fs,ds],[t,n,r,this.buffer])}reset(){this.#e.queue.writeBuffer(this.buffer,0,ps)}step(e,t){k(e,this.#t,t)}destroy(){this.buffer.destroy()}};function hs(e,{cellSize:t,timeStep:n},{time:r,corner:i,depth:a,gravity:o}){let s=new be(ct,8);return e.slice(0,8).forEach(({height:e,length:c,direction:l},u)=>{let d=Math.hypot(...l);if(!(e>0&&c>0&&d>0))return;let f=l[0]/d,p=l[1]/d,m=2*Math.PI/c,h=Math.sqrt(Math.max(o,0)*m*Math.tanh(m*a)),g=m*(f*i[0]+p*i[2])-h*r;s.set(u,{slope:[f*m*t,p*m*t],phase:g%(2*Math.PI),frequency:h*n,amplitude:e/2/t,steepness:m*e/2})}),s.data}var gs=({sea:e})=>e?.isSmooth?e.windowStep/2:0;function _s({gridSize:e,worldSize:t,tankOrigin:n,cellSize:r,sea:i},a){let o=(a,o)=>{let s=i?.windowStep??1,c=(o-n[a])/r-e[a]/2,l=Math.round(c/s)*s;return Math.min(Math.max(l,0),t[a]-e[a])},s=(i,a)=>{let o=(a-n[i])/r-e[i]/2;return Math.min(Math.max(o,0),t[i]-e[i])},c=o(0,a[0]),l=o(2,a[1]),u=e=>e||i?.isEndless?1:0;return{origin:[c,0,l],smoothOrigin:i?.isSmooth?[s(0,a[0]),s(2,a[1])]:[c,l],openSides:[u(c>0),u(l>0),u(c+e[0]<t[0]),u(l+e[2]<t[2])]}}var vs=2**18,ys=mt+_t,bs=cs,xs=16,Ss=16,Cs=24,ws=.02,Ts=.08,Es=.12,ec=.15,tc=class{device;config;particleBuffer;colliders;foam;format;surface;sea;sortInterval=0;findsSurface=!1;gridBuffer;reactionBuffer;coupled=[];#e=new be(st);#t;#n;#r;#i;#a;#o;#s;machinery;#c=null;#l=0;#u=!1;#d=0;#f=0;#p=null;#m=0;#h=!1;#g=!1;#_;#v=[0,0];#y;#b=[0,0];#x=null;seabed;#S;#C=[];#w=null;#T=0;constructor(e,t,n={}){this.device=e,this.config=t;let{gridSize:r,maxParticles:i}=t;this.format=ya(n.compactParticles??!1,i),this.#_=_s(t,this.#v),this.#S=n.seabed!==void 0,this.seabed=new ns(e,n.seabed??null),this.#r=r[0]*r[1]*r[2];let a=(t,n,r)=>e.createBuffer({label:t,size:n,usage:r}),{STORAGE:o,UNIFORM:s,COPY_DST:c,COPY_SRC:l}=GPUBufferUsage;this.particleBuffer=a(`particles`,ba(this.format),o|c|l),this.#n=a(`grid accumulator`,this.#r*xs,o),this.gridBuffer=a(`grid`,this.#r*Ss,o),this.#t=a(`simulation params`,st.size,s|c),this.reactionBuffer=a(`collider reactions`,16*Cs,o),this.colliders=new aa(e,t),this.#e.set(0,{gridSize:r,restDensity:4,stiffness:t.stiffness,timeStep:t.timeStep,cellSize:t.cellSize,densityCorrection:t.densityCorrection,isLooped:+!!t.isLooped,streamStrength:1-Math.exp(-t.timeStep/Ts),streamReach:r[0]*Es,hasSea:+!!t.sea,worldSize:t.worldSize,edgeWidth:t.sea?.edgeWidth??2,isEndless:+!!t.sea?.isEndless,hasSeabed:+!!this.#S,seabedScale:t.cellSize/this.seabed.pixel}),this.setViscosity(t.viscosity),this.setFoamSpeed(1);let u={params:this.#t,particles:this.particleBuffer,format:this.format,grid:this.gridBuffer,colliders:this.colliders.buffer};this.sea=t.sea&&new Eo(e,t,{...u,seabed:this.seabed.texture,hasSeabed:this.#S});let d=[mt,_t];this.#i=O(e,`particles to grid`,[yn,this.format.wgsl,hr,rs,os],[this.#t,this.particleBuffer,this.#n]),this.#a=O(e,`update grid`,[...d,yn,_o,rs,cs,ss,...this.sea?[vr,mr]:[_r],us],[this.#t,this.#n,this.gridBuffer,this.colliders.buffer,this.reactionBuffer,...this.sea?[this.sea.columns]:[]]),this.#o=O(e,`move colliders`,[...d,yn,gt,cs,as],[this.#t,this.colliders.buffer,this.reactionBuffer]),this.#s=O(e,`grid to particles`,[...d,yn,this.format.wgsl,this.format.storeWgsl,hr,is],[this.#t,this.particleBuffer,this.gridBuffer,this.colliders.buffer]),this.machinery=new nr(e,t,u),this.foam=new wr(e,{...u,sea:this.sea,capacity:Math.min(n.maxFoam??vs,i),liveOnly:n.liveFoamOnly??!0}),this.surface=new ms(e,{...u,maxParticles:i}),this.#y=this.sea&&t.sea?.isEndless?new fa(e,t,{...u,foam:this.foam.buffer,sea:this.sea}):null}get particleCount(){return this.#l}get surfaceIsCurrent(){return this.#g}get coveredArea(){let{cellSize:e,gridSize:t}=this.config,n=l(this.#E,d(this.#_.origin,e));return{min:n,max:l(n,d(t,e))}}get drawnArea(){let{cellSize:e,gridSize:t}=this.config,n=gs(this.config),[r,i]=this.#_.smoothOrigin,a=this.#E,o=[a[0]+(r+n)*e,a[2]+(i+n)*e];return{min:o,max:[o[0]+(t[0]-2*n)*e,o[1]+(t[2]-2*n)*e]}}get drift(){let[e,t]=this.#b;return[e*this.config.cellSize,0,t*this.config.cellSize]}get gridStart(){let{origin:e}=this.#_;return[e[0]+this.#b[0],e[2]+this.#b[1]]}get driftCells(){return this.#b}get#E(){return l(this.config.tankOrigin,this.drift)}get waterDepth(){return mn(this.config,this.#D,this.#f)*this.config.cellSize}settledHeight(e,t){let{cellSize:n}=this.config,r=e=>mn(this.config,e/n,this.#f)*n;return r(t)-r(Math.max(t-e,0))}get#D(){let{gridSize:e}=this.config;return this.#l/(4*e[0]*e[2])}moveWindow(e){this.#v=e,this.#l>0||(this.#A().some(e=>e!==0)&&this.colliders.jump(this.drift),this.sea?.markBedsOld())}noticeSeabed(){this.sea?.noticeSeabed()}setSwells(e){this.#C=e}leaveHulls(){this.#u=!0}addParticles(e,t=[0,0,0]){let{maxParticles:n}=this.config,r=Math.min(e.length/3,n);if(r===0)return;let i=this.#N(e,r,t);this.#h&&this.#l===n?this.#F(i,r):this.#P(i,r),this.#d=(this.#d+r)%n,this.#l=Math.min(this.#l+r,n),this.#g=!1}clear(){this.#x=null,this.#l=0,this.#d=0,this.#h=!1,this.#m=0,this.#g=!1,this.foam.clear(),this.sea?.clear()}setGravity(e){let{timeStep:t,cellSize:n}=this.config,[r,i,a]=d(e,t**2/n);this.#f=-i,this.#y?this.#e.set(0,{gravity:[0,i,0]}):this.#e.set(0,this.sea?{gravity:[0,i,0],tilt:[r,a]}:{gravity:[r,i,a]})}setViscosity(e){let{timeStep:t,cellSize:n}=this.config,r=e*t/n**2;this.#e.set(0,{viscosity:Math.min(r,ec)})}setStream(e){this.#e.set(0,{streamSpeed:this.#I([e,0,0])[0]})}setFoamSpeed(e){this.#e.set(0,{foamSpeed:e})}setStir(e){this.#w=e}#O(){let e=this.#w;e?this.#e.set(0,{stirOrigin:function(e,t){let{tankOrigin:n,cellSize:r}=e;return[(t[0]-n[0])/r,(t[1]-n[1])/r,(t[2]-n[2])/r]}(this.config,u(e.origin,this.drift)),stirDirection:e.direction,stirRadius:e.radius/this.config.cellSize,stirVelocity:this.#I(e.velocity),stirStrength:1-Math.exp(-this.config.timeStep/ws)}):this.#e.set(0,{stirStrength:0})}setColliders(e,t){this.colliders.update(e,t),this.machinery.update(this.colliders.slots,t)}placeGrid(e){if(this.#x||!this.#k(e))return;let t=this.#_;this.#x={previous:t,shift:this.#A()}}get isJumping(){let{sea:e}=this.config;if(!e||!this.#x)return!1;let{previous:t,shift:n}=this.#x,{origin:r}=this.#_,i=Math.abs(r[0]+n[0]-t.origin[0]),a=Math.abs(r[2]+n[1]-t.origin[2]);return Math.max(i,a)>e.edgeWidth}#k(e){return e>0&&(this.#l>0||this.coupled.length>0)}step(e,t){let n=this.#l>0;if(!this.#k(t))return;this.placeGrid(t);let{previous:r,shift:i}=this.#x;this.#x=null;let[a,o]=i,s=a!==0||o!==0,c=u(r.origin,[a,0,o]),l=pa(this.#b,this.config.gridSize);s&&(this.colliders.drift=this.drift,this.sea?.markBedsOld()),this.#O(),this.#j(t);let d=gs(this.config);if(this.#e.set(0,{particleCount:this.#l,substeps:t,waterDepth:this.waterDepth/this.config.cellSize,unsquashedDepth:this.#D,windowOrigin:this.#_.origin,openSides:this.#_.openSides,previousOrigin:c,previousOpenSides:r.openSides,drawnOrigin:this.#_.smoothOrigin.map(e=>e+d),drawnInset:d,isFresh:+!!this.#u,shift:[a,0,o],gridOffset:[l[0],0,l[1]],colliderCount:this.colliders.count,machineCount:this.machinery.count,seaOffset:pa(this.#b,this.config.worldSize),seabedCorner:this.seabed.pixelAt(this.#E[0],this.#E[2])}),this.device.queue.writeBuffer(this.#t,0,this.#e.data),s){let t=e.beginComputePass({label:`drift`});this.#y?.record(t,this.#l),t.end()}this.#M(e);let f=e.beginComputePass({label:`fluid simulation`});this.sea?.prepare(f),this.#_.origin.some((e,t)=>e!==c[t])?this.sea?.moveWindow(f,this.#l):this.#u&&this.sea?.leaveHulls(f,this.#l),this.#u=!1;for(let e=0;e<t;e++){n&&k(f,this.#i,this.#l),k(f,this.#a,this.#r),this.machinery.step(f);for(let e of this.coupled)e(f);k(f,this.#o),this.sea?.substep(f),n&&k(f,this.#s,this.#l)}n&&this.foam.step(f,this.#l),this.sea?.finish(f,this.#l),this.findsSurface&&n&&(this.surface.reset(),this.surface.step(f,this.#l)),this.#g=this.findsSurface&&n,f.end()}destroy(){this.particleBuffer.destroy(),this.#n.destroy(),this.gridBuffer.destroy(),this.#t.destroy(),this.reactionBuffer.destroy(),this.colliders.destroy(),this.machinery.destroy(),this.foam.destroy(),this.surface.destroy(),this.sea?.destroy(),this.seabed.destroy(),this.#p?.destroy()}#A(){let{cellSize:e}=this.config,t=()=>[this.#v[0]-this.#b[0]*e,this.#v[1]-this.#b[1]*e],n=this.#y?.shiftTowards(t())??[0,0];return this.#b=[this.#b[0]+n[0],this.#b[1]+n[1]],this.#_=_s(this.config,t()),n}#j(e){let{timeStep:t,cellSize:n}=this.config;if(this.#T+=e*t,!this.sea)return;let r=hs(this.#C,this.config,{time:this.#T,corner:this.#E,depth:this.waterDepth,gravity:this.#f*n/t**2});this.device.queue.writeBuffer(this.sea.swells,0,r)}#M(e){this.sortInterval<=0||this.#m-->0||(this.#m=this.sortInterval-1,this.#p??=new no(this.device,{params:this.#t,particles:this.particleBuffer,format:this.format,gridSize:this.config.gridSize}),this.#p.record(e,this.#l),this.#h=!0)}#N(e,t,n){let{rows:r,densityAtRest:i}=this.format,{cellSize:a,maxParticles:o}=this.config,s=this.#E,c=new Uint32Array(t*r*16/4),l=new Float32Array(c.buffer),u=this.#I(n);for(let n=0;n<t;n++){let r=4*n;for(let t=0;t<3;t++){let i=e[n*3+t];l[r+t]=(i-s[t])/a}c[r+3]=i;let d=4*(t+n);l.set(u,d),c[d+3]=(this.#d+n)%o}return c}#P(e,t){let{rows:n,capacity:r}=this.format,{queue:i}=this.device,a=Math.min(t,r-this.#d);for(let o=0;o<n;o++){let n=o*t*16,s=o*r*16,c=a*16,l=s+this.#d*16;if(i.writeBuffer(this.particleBuffer,l,e.buffer,n,c),a<t){let r=t*16-c;i.writeBuffer(this.particleBuffer,s,e.buffer,n+c,r)}}}#F(e,t){let n=new Uint32Array([this.#d,t,0,0]),r=this.device.createBuffer({label:`incoming particles`,size:n.byteLength+e.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});this.device.queue.writeBuffer(r,0,n),this.device.queue.writeBuffer(r,n.byteLength,e),this.#c??=xn(this.device,`recycle particles`,[this.format.wgsl,ls]);let i=Sn(this.device,this.#c,[r,this.particleBuffer]),a=this.device.createCommandEncoder({label:`recycle particles`}),o=a.beginComputePass({label:`recycle particles`});k(o,i,this.#l),o.end(),this.device.queue.submit([a.finish()]),r.destroy()}#I(e){return d(e,this.config.timeStep/this.config.cellSize)}},nc=.25;function rc(e,t,n){let r=n=>Math.max(0,Math.floor((e.max[n]-e.min[n])/t+1e-6)),[i,a,o]=[r(0),r(1),r(2)],s=(t,n)=>(e.max[t]-e.min[t])/Math.max(n,1),[c,l]=[s(0,i),s(2,o)],u=new Float32Array(i*a*o*3),d=()=>.5+(n()-.5)*nc,f=0;for(let n=0;n<a;n++)for(let r=0;r<o;r++)for(let a=0;a<i;a++)u[f++]=e.min[0]+(a+d())*c,u[f++]=e.min[1]+(n+d())*t,u[f++]=e.min[2]+(r+d())*l;return u}var ic={width:2,height:1,depth:1},ac=.4,oc=.6,sc=58,cc=[1.5,2],lc=1,uc=.18,dc=4;async function fc(e,t={}){let n=await o();try{let r=await c(n,()=>new pc(n,e,t));return await r.show(),(t.autoplay??!0)&&r.play(),r}catch(e){throw n.destroy(),e}}var pc=class{tank;colliders;emitters;camera;#e;#t;#n;#r;#i;#a;#o=new na;#s;#c;#l;#u=new Set;#d;#f;#p;#m;#h;#g=new pe;#_;#v;#y;#b;#x;#S;#C=0;#w=0;#T=!1;constructor(e,t,n){let{fill:r=ac,gravity:i=[0,-9.81,0]}=n;if(typeof r==`number`&&!(r>=0&&r<=1))throw new x(`invalid-option`,`fill must be between 0 and 1`);let{realTimeFps:a=sc}=n;if(!(a>0))throw new x(`invalid-option`,`realTimeFps must be greater than 0`);if(n.endless&&!n.detailArea)throw new x(`invalid-option`,`endless needs a detailArea`);if(n.seabed&&!n.endless)throw new x(`invalid-option`,`seabed needs endless`);if(n.swell?.length&&!n.detailArea)throw new x(`invalid-option`,`swell needs a detailArea`);let o=n.tank??ic,s=ee(n.performance),c=mc(n,o,r),l=function(e){let{tank:t,cells:n,gravity:r,viscosity:i,maxFill:a}=e;if(hn(`tank.width`,t.width),hn(`tank.height`,t.height),hn(`tank.depth`,t.depth),hn(`cells`,n),!(a>0&&a<=1))throw new x(`invalid-option`,`maxFill must be greater than 0 and at most 1`);if(!(i>=0))throw new x(`invalid-option`,`viscosity cannot be negative`);let{window:o,stepSize:s=an}=e;o&&(hn(`detailArea.width`,o.width),hn(`detailArea.depth`,o.depth),hn(`detailArea.edge`,o.edge));let c={width:Math.min(o?.width??1/0,t.width),depth:Math.min(o?.depth??1/0,t.depth)},l=c.width*t.height*c.depth,{windowStep:u=1}=e,f=e=>o?Math.max(Math.round(e/u),1)*u:e,m=(e,t)=>Math.max(Et,Math.round(e/t)),h=e=>[f(m(c.width,e)),m(t.height,e),f(m(c.depth,e))],g=pn(Math.cbrt(l/n),h),_=e=>m(e,g),v=h(g),y=o!==void 0&&(e.isEndless??!1),b=y?80:0,S=[Math.max(f(_(t.width)),v[0]+b),v[1],Math.max(f(_(t.depth)),v[2]+b)],[C,w,ee]=d(S,g),T={width:C,height:w,depth:ee},te=Math.max(p(r),un),ne=Math.min(e.maxWaterDepth??T.height,T.height);hn(`maxWaterDepth`,ne);let E=rn*Math.sqrt(te*ne),re=s*g/E,D=Math.min(e.fillDepth??ne,ne)/E;return{tank:T,tankOrigin:[-T.width/2,0,-T.depth/2],cellSize:g,particleSpacing:g/Math.cbrt(4),timeStep:re,gridSize:v,worldSize:S,sea:o?{edgeWidth:Math.max(o.edge/g,en),isEndless:y,windowStep:u,isSmooth:e.smoothWindow??!0,horizon:Math.max(e.horizon??dn*Math.max(C,ee),C,ee)}:null,maxParticles:Math.min(Math.ceil(v[0]*v[1]*v[2]*4*a),on),stiffness:4*s**2/nn,viscosity:i,isLooped:e.isLooped??!1,densityCorrection:1-Math.exp(-re/(fn*D))}}({tank:o,window:c,isEndless:n.endless??!1,smoothWindow:n.detailArea?.smooth,horizon:n.horizon,windowStep:n.extensions?.length?dc:1,cells:gc(n,{...o,...c},r),stepSize:s.stepSize,maxWaterDepth:function(e,t,n){return e===`water`?hc(t,n):e===`tank`?void 0:e}(s.maxWaterDepth,o,r),fillDepth:hc(o,r),gravity:i,viscosity:n.viscosity??1e-6,isLooped:n.stream!==void 0,maxFill:n.maxFill??Math.max(oc,typeof r==`number`?r:0)});if(ba(ya(s.compactParticles,l.maxParticles))>e.limits.maxStorageBufferBindingSize)throw new x(`invalid-option`,`This GPU cannot hold that many particles`);this.#_=s,this.#h=this.#v=n.detailArea?.center??[0,0],this.#y=n.swell??[],this.#b=n.appearance??{};let u=E(this.#b,l.tank.height),f=t.getContext(`webgpu`);if(!f)throw new x(`unsupported`,`The canvas already has a different kind of context`);let m=navigator.gpu.getPreferredCanvasFormat();f.configure({device:e,format:m,alphaMode:`premultiplied`}),this.#e=e,this.#t=t,this.#n=f,this.#x=i,this.#S=n.stream??null,this.#p=n.pixelRatio??Math.min(Math.max(devicePixelRatio,cc[0]),cc[1]),this.tank=l.tank,this.colliders=n.colliders??[],this.emitters=n.emitters??[];let{width:h,height:g,depth:_}=l.tank,v=l.tankOrigin,b=[h/2,g,_/2];this.#d=typeof r==`number`?r:r.map(e=>function(e,t,n){let r=e=>[Math.min(Math.max(e[0],t[0]),n[0]),Math.min(Math.max(e[1],t[1]),n[1]),Math.min(Math.max(e[2],t[2]),n[2])];return{min:r(e.min),max:r(e.max)}}(e,v,b)),this.#r=new tc(e,l,{...s,seabed:n.seabed}),this.#m=n.seabed??null,this.#r.moveWindow(this.#v);let C=l.sea?.isEndless??!1,w=C?this.#r.coveredArea:{min:v,max:b};this.camera=new se(w.min,w.max,n.camera,C?{viewDistance:2*Ct(l)}:{}),this.#r.foam.enabled=u.foam>0,this.#r.setFoamSpeed(u.foamSpeed),this.#i=new ea(f,m,this.#r,u,s),this.#D();let{gridBuffer:T,reactionBuffer:te,colliders:ne}=this.#r;this.#f=(n.extensions??[]).map(t=>t.attach({device:e,tank:l.tank,tankOrigin:l.tankOrigin,cellSize:l.cellSize,timeStep:l.timeStep,gridSize:l.gridSize,isLooped:l.isLooped,isEndless:l.sea?.isEndless??!1,gravity:i,gridBuffer:T,colliderBuffer:ne.buffer,reactionBuffer:te,colliderWgsl:ys,reactionWgsl:bs,seabed:n.seabed?{texture:this.#r.seabed.texture,corner:this.#r.seabed.corner,pixel:this.#r.seabed.pixel,changed:()=>this.#r.noticeSeabed()}:null}));for(let e of this.#f)this.#r.coupled.push(t=>e.substep(t));this.#a=new ra(l.timeStep,1/a);let re=()=>C?this.#r.coveredArea:w;this.#s=new y(t,this.camera,re,{stir:n.interaction?.stir??!0,orbit:n.interaction?.orbit??!0}),this.reset();let D=e=>{this.#T||(this.destroy(),n.onError?.(e))};e.lost.then(e=>{e.reason!==`destroyed`&&D(new x(`device-lost`,e.message))}),e.addEventListener(`uncapturederror`,({error:e})=>{D(new x(`gpu-error`,e.message))}),this.#c=new S(t,e=>this.#k(e)),this.#l=new ResizeObserver(()=>this.#A())}async show(){await Promise.all(this.#f.map(async({ready:e})=>e)),this.#l.observe(this.#t)}get gravity(){return this.#x}set gravity(e){this.#x=e}get stream(){return this.#S}set stream(e){if(this.#S===null)throw new x(`invalid-option`,`Pass the stream option to createWater first`);this.#S=e}set viscosity(e){this.#r.setViscosity(e)}setAppearance(e){this.#b={...this.#b,...e};let t=E(this.#b,this.tank.height);this.#r.foam.enabled=t.foam>0,this.#r.setFoamSpeed(t.foamSpeed),this.#i.setAppearance(t)}get performance(){return this.#_}setPerformance(e){this.#_=T(this.#_,e),this.#i.performance=this.#_,this.#D()}get detailCenter(){return this.#v}set detailCenter(e){this.#v=e,this.#r.moveWindow(e)}get swell(){return this.#y}set swell(e){this.#y=e}get particleCount(){return this.#r.particleCount}get time(){return this.#C}get playing(){return this.#c.running}play(){this.#T||(this.#c.running=!0)}pause(){this.#c.running=!1}reset(){let e=b(1);this.#w=this.#C,this.#r.clear(),this.#r.setGravity(this.#x),this.detailCenter=this.#h,this.#r.colliders.reset(),this.#m&&this.#r.seabed.restore();for(let e of this.#f)e.reset();for(let t of this.#E()){let n=rc(t,this.#r.config.particleSpacing,e);this.#r.addParticles(this.#O(n),[this.#S??0,0,0])}this.#r.leaveHulls(),this.#r.setColliders(this.colliders,0)}onFrame(e){return this.#u.add(e),()=>this.#u.delete(e)}destroy(){if(!this.#T){this.#T=!0,this.#c.destroy(),this.#l.disconnect(),this.#s.destroy(),this.#i.destroy();for(let e of this.#f)e.destroy();this.#r.destroy(),this.#n.unconfigure(),this.#e.destroy()}}#E(){if(typeof this.#d!=`number`)return this.#d;let{min:e,max:t}=this.#r.coveredArea;return[{min:e,max:[t[0],this.tank.height*this.#d,t[2]]}]}#D(){this.#r.sortInterval=this.#_.sortInterval,this.#r.findsSurface=this.#_.skipHiddenParticles}#O(e){let t=this.colliders.filter(at),n=this.#m;if(this.#f.length===0&&t.length===0&&!n)return e;let r=(e,r,i)=>n&&r<function(e,t,n){return Math.abs(t)<e.width/2&&Math.abs(n)<e.depth/2?e.height(t,n):0}(n,e,i)||this.#f.some(t=>t.occupies(e,r,i))||t.some(t=>ot(t,[e,r,i]));if(n){let t=typeof this.#d==`number`?this.tank.height*this.#d:0;for(let n=0;n<e.length;n+=3){let i=e[n+1];if(!r(e[n],i,e[n+2]))continue;let a=i<t?this.#r.settledHeight(i,t):i;e[n+1]=-Math.max(a,.001)}return e}let i=0;for(let t=0;t<e.length;t+=3){let[n,a,o]=[e[t],e[t+1],e[t+2]];r(n,a,o)||(e.copyWithin(i,t,t+3),i+=3)}return e.subarray(0,i)}#k(e){for(let t of this.#u)t(e);let{targetFps:t,minPixelRatio:n}=this.#_;this.#g.update(e,t,n/this.#p)&&this.#j();let{config:r}=this.#r,i=this.#a.advance(e),a=i*r.timeStep;this.#C+=a,this.#r.setGravity(this.#x),this.#r.setSwells(this.#y),this.#r.setStream(this.#S??0);let o=this.#s.stir(e);this.#r.setStir(o),this.#r.setColliders(this.colliders,e);for(let e of this.emitters){let t=this.#o.emit(e,a,r.particleSpacing);this.#r.addParticles(t,e.velocity)}let{colliders:s}=this;this.#r.placeGrid(i),this.#r.isJumping&&(this.#w=this.#C);let c=this.#C-this.#w>lc;this.#r.foam.spawns=c||typeof this.#d!=`number`;let{gridStart:l,driftCells:u}=this.#r;this.#N(t=>{for(let n of this.#f)n.beginFrame(t,{elapsed:e,substeps:i,gravity:this.#x,stir:o,colliders:s,slots:this.#r.colliders.slots,gridStart:l,driftCells:u});this.#r.step(t,i),this.#r.colliders.recordRead(t),this.#M(t)}),this.#r.colliders.finishRead()}#A(){this.#j()&&this.#N(e=>this.#M(e))}#j(){let{clientWidth:e,clientHeight:t}=this.#t;if(e===0||t===0)return!1;let n=this.#e.limits.maxTextureDimension2D,r=this.#p*this.#g.scale;return this.#t.width=Math.min(Math.round(e*r),n),this.#t.height=Math.min(Math.round(t*r),n),!0}#M(e){let{width:t,height:n}=this.#t,r=this.camera.frame(t/n,this.#r.drift),i=this.#_.smoothMotion?this.#a.ahead:0,a=this.camera.frame(t/n),o=this.#f[0]?.render(e,a,{width:t,height:n},i);this.#i.render(e,r,i,o)}#N(e){let t=this.#e.createCommandEncoder({label:`water frame`});e(t),this.#e.queue.submit([t.finish()])}};function mc({detailArea:e,stream:t,extensions:n,endless:r},i,a){if(!e)return;if(typeof a!=`number`)throw new x(`invalid-option`,`detailArea needs fill to be a number`);if(n?.length&&!r)throw new x(`invalid-option`,`detailArea only works with extensions if it is endless`);if(t!==void 0)throw new x(`invalid-option`,`detailArea does not work with stream`);let{width:o,depth:s,edge:c=uc*Math.min(o,s)}=e;return{width:Math.min(o,i.width),depth:Math.min(s,i.depth),edge:c}}function hc(e,t){let n=typeof t==`number`?e.height*t:Math.max(...t.map(({max:e})=>e[1]));return n>0?n:void 0}function gc({quality:e=`medium`,particles:t},n,r){if(t===void 0){if(!(e in Tt))throw new x(`invalid-option`,`Unknown quality "${String(e)}"`);return Tt[e]}if(!(t>0))throw new x(`invalid-option`,`particles must be greater than 0`);let i=typeof r==`number`?r:r.reduce((e,{min:t,max:n})=>e+(n[0]-t[0])*(n[1]-t[1])*(n[2]-t[2]),0)/(n.width*n.height*n.depth);if(!(i>0))throw new x(`invalid-option`,`particles needs some starting water to size the grid`);return t/(4*i)}var _c=matchMedia(`(pointer: coarse)`).matches&&Math.min(screen.width,screen.height)<600,A=class extends Error{code;name=`SolidsError`;constructor(e,t,n){super(t,n),this.code=e}},vc=new WeakMap,yc=class{label;#e;#t=null;constructor(e,t,n,r){this.label=t,this.#e=n,vc.get(e)?.push(r().then(e=>{this.#t??=e}))}get handle(){return this.#t??=this.#e()}},bc=class{#e;#t=null;constructor(e){this.#e=e}get handle(){return this.#t??=this.#e()}},j=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],xc=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],M=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],Sc=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],Cc=e=>Math.sqrt(Sc(e,e)),wc=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];function Tc(e){let t=Cc(e);if(t===0)throw RangeError(`Cannot normalize a zero-length vector`);return M(e,1/t)}var Ec={f32:{size:4,align:4},u32:{size:4,align:4},vec2f:{size:8,align:8},vec2u:{size:8,align:8},vec3f:{size:12,align:16},vec3u:{size:12,align:16},vec4u:{size:16,align:16},vec4f:{size:16,align:16},mat3x3f:{size:48,align:16},mat4x4f:{size:64,align:16}},el=(e,t)=>Math.ceil(e/t)*t;function tl(e,t){let n={},r=[],i=0;for(let[e,a]of Object.entries(t)){let{size:t,align:o}=Ec[a];i=el(i,o),n[e]=i,r.push(`  ${r.length===0?`@align(16) `:``}${e}: ${a},`),i+=t}return{name:e,fields:t,offsets:n,size:el(i,16),wgsl:`struct ${e} {
${r.join(`
`)}
}
`}}function nl({name:e,fields:t},n){return`fn load${e}(index: u32) -> ${e} {
  var item: ${e};
${Object.keys(t).map(e=>`  item.${e} = ${n}[index].${e};
`).join(``)}  return item;
}
`}function rl({name:e,fields:t},n){return`fn store${e}(index: u32, item: ${e}) {
${Object.keys(t).map(e=>`  ${n}[index].${e} = item.${e};
`).join(``)}}
`}var il=class{layout;length;data;#e;#t;constructor(e,t=1){this.layout=e,this.length=t,this.data=new ArrayBuffer(e.size*t),this.#e=new Float32Array(this.data),this.#t=new Uint32Array(this.data)}set(e,t){if(e<0||e>=this.length)throw RangeError(`Struct index ${e} is invalid`);for(let n of Object.keys(t)){let r=t[n],i=this.layout.fields[n];if(r===void 0||i===void 0)continue;let a=i===`u32`||i===`vec2u`||i===`vec3u`||i===`vec4u`?this.#t:this.#e,o=(e*this.layout.size+this.layout.offsets[n])/4;typeof r==`number`?a[o]=r:a.set(r,o)}}},al=[[1,0],[.77,.66],[.49,1],[.18,.83],[.03,.2]],ol=({density:e,body:t})=>e!==void 0&&t===void 0,sl={sphere:1,box:2,track:6,bucket:7,container:8};function cl(e){let{density:t}=e;if(t===void 0)return null;if(!(t>0))throw new A(`invalid-option`,`density must be greater than 0`);if(e.shape===`sphere`){let n=4/3*t*Math.PI*e.radius**3,r=.4*n*e.radius**2;return{mass:n,inertia:[r,r,r]}}let[n,r,i]=e.size,a=t*n*r*i;return{mass:a,inertia:[a*(r*r+i*i)/12,a*(n*n+i*i)/12,a*(n*n+r*r)/12]}}var ll=`// A particle in 80 bytes instead of 112. Only values that are measured afresh every step go to half
// precision. Those that add up tiny changes, like the strain, would stop changing.
//
// It is split into rows. The buffer holds the first row of all particles, then the second row of all, and
// so on, so a stage that only needs positions reads nothing else.

// 0: position, then material and seed in the lower half and bond in the upper half
// 1: velocity, then affineZ.z and density as halves
// 2: strain, looseness
// 3: shear, wetness
// 4: the rest of the affine velocity as halves
alias StoredParticle = vec4u;

fn rowAt(index: u32, row: u32) -> u32 {
  return index + row * (arrayLength(&particles) / PARTICLE_ROWS);
}

fn particlePosition(index: u32) -> vec3f { return bitcast<vec3f>(particles[index].xyz); }
fn particleVelocity(index: u32) -> vec3f { return bitcast<vec3f>(particles[rowAt(index, 1u)].xyz); }
fn particleDensity(index: u32) -> f32 { return unpack2x16float(particles[rowAt(index, 1u)].w).y; }
fn particleWetness(index: u32) -> f32 { return bitcast<f32>(particles[rowAt(index, 3u)].w); }
fn particleKind(index: u32) -> u32 { return particles[index].w & 0xffffu; }

fn loadParticle(index: u32) -> Particle {
  let place = particles[index];
  let motion = particles[rowAt(index, 1u)];
  let strain = bitcast<vec4f>(particles[rowAt(index, 2u)]);
  let shear = bitcast<vec4f>(particles[rowAt(index, 3u)]);
  let affine = particles[rowAt(index, 4u)];
  let a = unpack2x16float(affine.x);
  let b = unpack2x16float(affine.y);
  let c = unpack2x16float(affine.z);
  let d = unpack2x16float(affine.w);
  let e = unpack2x16float(motion.w);
  var item: Particle;
  item.position = bitcast<vec3f>(place.xyz);
  item.kind = place.w & 0xffffu;
  item.bond = f32(place.w >> 16u) / 65535.0;
  item.velocity = bitcast<vec3f>(motion.xyz);
  item.strain = strain.xyz;
  item.looseness = strain.w;
  item.shear = shear.xyz;
  item.wetness = shear.w;
  item.affineX = vec3f(a, b.x);
  item.affineY = vec3f(b.y, c);
  item.affineZ = vec3f(d, e.x);
  item.density = e.y;
  return item;
}
// WRITE
fn storeParticle(index: u32, item: Particle) {
  let bond = u32(round(clamp(item.bond, 0.0, 1.0) * 65535.0));
  let last = pack2x16float(vec2f(item.affineZ.z, item.density));
  particles[index] = vec4u(bitcast<vec3u>(item.position), (item.kind & 0xffffu) | (bond << 16u));
  particles[rowAt(index, 1u)] = vec4u(bitcast<vec3u>(item.velocity), last);
  particles[rowAt(index, 2u)] = bitcast<vec4u>(vec4f(item.strain, item.looseness));
  particles[rowAt(index, 3u)] = bitcast<vec4u>(vec4f(item.shear, item.wetness));
  particles[rowAt(index, 4u)] = vec4u(
    pack2x16float(item.affineX.xy),
    pack2x16float(vec2f(item.affineX.z, item.affineY.x)),
    pack2x16float(item.affineY.yz),
    pack2x16float(item.affineZ.xy),
  );
}
`,ul=tl(`SimulationParams`,{gridSize:`vec3u`,particleCount:`u32`,gravity:`vec3f`,stiffness:`f32`,stirOrigin:`vec3f`,stirRadius:`f32`,stirDirection:`vec3f`,stirStrength:`f32`,stirVelocity:`vec3f`,timeStep:`f32`,cellSize:`f32`,isLooped:`u32`,isFloorRough:`u32`,colliderFriction:`f32`,blockCount:`vec3u`,sleepSpeed:`f32`,settling:`f32`,sleepDelay:`u32`,drying:`f32`,drag:`f32`,erosionSpeed:`f32`,worldSize:`vec3u`,windowOrigin:`vec3u`,previousOrigin:`vec3u`,borrowedShift:`vec3f`,ownColliders:`u32`,borrowedColliders:`u32`}),dl=tl(`Particle`,{position:`vec3f`,density:`f32`,velocity:`vec3f`,looseness:`f32`,strain:`vec3f`,wetness:`f32`,shear:`vec3f`,bond:`f32`,affineX:`vec3f`,kind:`u32`,affineY:`vec3f`,affineZ:`vec3f`}),fl={rows:1,rowWords:dl.size/4,offsets:{velocity:dl.offsets.velocity/4,strain:dl.offsets.strain/4,wetness:dl.offsets.wetness/4,density:dl.offsets.density/4}},pl={rows:5,rowWords:4,offsets:{velocity:4,strain:8,wetness:15,density:7}},ml=e=>e?pl:fl;function hl({rowWords:e},t,n,r){return(Math.floor(r/e)*t+n)*e+r%e}var gl=tl(`Material`,{color:`vec3f`,grainSize:`f32`,density:`f32`,frictionSlope:`f32`,tension:`f32`,dampTension:`f32`,brittleness:`f32`,healing:`f32`,viscosity:`f32`,variation:`f32`,springiness:`f32`}),_l=tl(`Collider`,{center:`vec3f`,shape:`u32`,extent:`vec3f`,radius:`f32`,velocity:`vec3f`,inverseMass:`f32`,angularVelocity:`vec3f`,rotation:`vec4f`,inverseInertia:`vec3f`,push:`vec3f`,twist:`vec3f`}),vl=tl(`Attachment`,{offset:`vec3f`,body:`u32`,rotation:`vec4f`,friction:`f32`,belt:`f32`,measured:`u32`,digs:`f32`,moveRate:`f32`,turnRate:`f32`,heldOffset:`vec3f`,heldRotation:`vec4f`,force:`vec3f`,torque:`vec3f`}),yl=tl(`Body`,{position:`vec3f`,rotation:`vec4f`,velocity:`vec3f`,spin:`vec3f`,centerOfMass:`vec3f`,inverseMass:`f32`,inverseInertia:`mat3x3f`,push:`vec3f`,twist:`vec3f`,guided:`u32`,goal:`vec3f`,goalRotation:`vec4f`,lift:`vec3f`}),bl=`${gl.wgsl}const MAX_MATERIALS = 8;
`,xl=`alias StoredParticle = Particle;
fn particlePosition(index: u32) -> vec3f { return particles[index].position; }
fn particleVelocity(index: u32) -> vec3f { return particles[index].velocity; }
fn particleDensity(index: u32) -> f32 { return particles[index].density; }
fn particleWetness(index: u32) -> f32 { return particles[index].wetness; }
fn particleKind(index: u32) -> u32 { return particles[index].kind; }
`;function Sl(e,t=!1){let[n,r=``]=ll.split(`// WRITE
`),i=e?`const PARTICLE_ROWS = ${pl.rows}u;
`+n+(t?r:``):xl+nl(dl,`particles`)+(t?rl(dl,`particles`):``);return dl.wgsl+i}function Cl(e){let{rows:t,rowWords:n}=ml(e);return t*n*4}var wl=al.map(([e,t])=>`vec2f(${e}, ${t})`).join(`, `),Tl=_l.wgsl+nl(_l,`colliders`)+`const MAX_COLLIDERS = 48;
const FIRST_BORROWED = 32u;
var<private> BUCKET_PROFILE: array<vec2f, 5> = array(${wl});
`,El=rl(_l,`colliders`),eu=_l.wgsl.replace(`struct Collider`,`struct GrainCollider`),tu=vl.wgsl,nu=`${yl.wgsl}const MAX_BODIES = 8;
`,ru=tl(`Land`,{focus:`vec2f`,reach:`f32`,release:`f32`,blend:`f32`,seaLevel:`f32`,give:`f32`,holdCount:`u32`,capacity:`u32`,nextOrigin:`vec3u`,pavement:`u32`,edgeLine:`f32`,seabedCorner:`vec2f`,seabedFirst:`vec2u`,seabedSize:`vec2u`,seabedPixel:`f32`,surveyPixel:`f32`,surveyCorner:`vec2f`,surveySize:`vec2u`,wetnessLow:`vec4f`,wetnessHigh:`vec4f`}),iu=tl(`Hold`,{low:`vec3f`,collider:`u32`,high:`vec3f`}),au=`${iu.wgsl}const MAX_HOLDS = 8;
`,ou=2.5,su=.5,cu=[.1,.7],lu=1/3,uu=4194240,du=9.81;function fu(e,t,n=su){if(!(t>0&&t<=1))throw new A(`invalid-option`,`maxFill must be greater than 0 and at most 1`);let[r,i,a]=e.gridSize;return{...e,isLooped:e.isLooped??!1,worldSize:e.worldSize??e.gridSize,isWindowed:e.worldSize!==void 0,particleSpacing:e.cellSize/Math.cbrt(4),maxParticles:Math.min(Math.ceil(r*i*a*4*t),uu),stiffness:pu(n)**2}}function pu(e=su){let[t,n]=cu;if(!(e>=t&&e<=n))throw new A(`invalid-option`,`stepMargin must be between ${t} and ${n}`);return e}var mu={targetFps:50,minScale:.5},hu={sleep:!0,sleepSpeed:.01,activeLists:!0,sortEvery:12,packParticles:!0,cullHidden:!0,stepMargin:su,stepHeight:`tank`,firmness:1,smoothMotion:!0,halfSurface:!1,lightEvery:1,autoResolution:null,focus:void 0,timings:!1},gu={quality:hu,balanced:{...hu,sleepSpeed:.02,stepHeight:`fill`,lightEvery:2},fast:{...hu,sleepSpeed:.03,stepHeight:`fill`,stepMargin:.65,halfSurface:!0,lightEvery:3,autoResolution:mu}};function _u(e={}){let{preset:t=`balanced`,...n}=typeof e==`string`?{preset:e}:e;if(!(t in gu))throw new A(`invalid-option`,`Unknown performance preset "${String(t)}"`);let{autoResolution:r,...i}=n,a=Object.fromEntries(Object.entries(i).filter(([,e])=>e!==void 0)),o={...gu[t],...a};if(!(o.sortEvery>=0&&o.lightEvery>=1&&o.sleepSpeed>0))throw new A(`invalid-option`,`sortEvery must be at least 0, lightEvery at least 1 and sleepSpeed above 0`);return{...o,sortEvery:Math.round(o.sortEvery),...r!==void 0&&{autoResolution:r?{...mu,...r===!0?{}:r}:null}}}var vu=`// Where cells and blocks of cells are in their buffers.
//
// Usually the grid covers the whole tank. With \`WINDOWED\`, it is a window onto a much larger one. Cells
// then stay where they are in memory when the window moves: what leaves on one side makes room for what
// enters on the other. A cell is counted from the corner of the tank, and stored at its place modulo the
// size of the grid.

const ASLEEP = 0u;
// Next to moving material: still pushes on it, but does not move itself.
const BORDER = 1u;
const AWAKE = 2u;

fn storedCell(cell: vec3u) -> vec3u {
  if (WINDOWED) {
    return cell % params.gridSize;
  }
  return cell;
}

// The opposite: which cell of the tank is stored there.
fn cellStoredAt(stored: vec3u) -> vec3u {
  if (WINDOWED) {
    let size = params.gridSize;
    return params.windowOrigin + (stored + size - params.windowOrigin % size) % size;
  }
  return stored;
}

fn cellIndex(cell: vec3u) -> u32 {
  let stored = storedCell(cell);
  return stored.x + params.gridSize.x * (stored.y + params.gridSize.y * stored.z);
}

// Of a column of cells, as in \`ground\`.
fn columnIndex(column: vec2u) -> u32 {
  let stored = storedCell(vec3u(column.x, 0u, column.y));
  return stored.x + params.gridSize.x * stored.z;
}

fn cellAt(position: vec3f) -> vec3u {
  return min(vec3u(max(position, vec3f(0.0))), params.worldSize - 1u);
}

// Whether the grid covers a cell. What is outside does not move.
fn isCovered(cell: vec3u) -> bool {
  // Below the origin, the difference wraps around to something large.
  return !WINDOWED || all(cell - params.windowOrigin < params.gridSize);
}

fn blockIndex(block: vec3u) -> u32 {
  return block.x + params.blockCount.x * (block.y + params.blockCount.y * block.z);
}

fn blockOf(cell: vec3u) -> u32 {
  return blockIndex(storedCell(cell) / BLOCK_SIZE);
}

// Places in the order of \`sortKey\` for particles outside of the grid, and for those that are not in use.
fn outsideKey() -> u32 {
  return params.blockCount.x * params.blockCount.y * params.blockCount.z *
    BLOCK_SIZE * BLOCK_SIZE * BLOCK_SIZE;
}

// Orders cells block by block. Particles that are next to each other in memory then mostly share
// a block, and sleep and wake up together.
fn sortKey(position: vec3f) -> u32 {
  if (LIVING && position.x <= 0.0) {
    return outsideKey() + 1u;
  }
  let cell = cellAt(position);
  if (!isCovered(cell)) {
    return outsideKey();
  }
  let local = cell % BLOCK_SIZE;
  return blockOf(cell) * BLOCK_SIZE * BLOCK_SIZE * BLOCK_SIZE +
    local.x + BLOCK_SIZE * (local.y + BLOCK_SIZE * local.z);
}
`,yu=`// Lists the blocks of the grid that anything can happen in. Around them is one more layer, which
// collects what the outermost particles add.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> blockStates: array<u32>;
@group(0) @binding(2) var<storage, read_write> list: array<u32>;
@group(0) @binding(3) var<storage, read_write> work: ActiveWork;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let count = vec3i(params.blockCount);
  if (id.x >= arrayLength(&blockStates)) {
    return;
  }
  let index = i32(id.x);
  let block = vec3i(index % count.x, (index / count.x) % count.y, index / (count.x * count.y));
  for (var i = 0; i < 27; i++) {
    var other = block + vec3i(i % 3, (i / 3) % 3, i / 9) - 1;
    if (params.isLooped == 1) {
      other.x = (other.x + count.x) % count.x;
    }
    if (WINDOWED) {
      // Those on the other side of the window sleep, so it does not matter that they are far away.
      other = vec3i((other.x + count.x) % count.x, other.y, (other.z + count.z) % count.z);
    }
    if (any(other < vec3i(0)) || any(other >= count)) {
      continue;
    }
    if (blockStates[blockIndex(vec3u(other))] != ASLEEP) {
      list[atomicAdd(&work.blocks, 1u)] = id.x;
      return;
    }
  }
}
`,bu=`// Lists the groups of 64 particles, side by side in memory, in which any is awake. Whole groups keep
// the order that sorting gave them, which matters more than leaving out a few more particles.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> particles: array<StoredParticle>;
@group(0) @binding(2) var<storage, read> blockStates: array<u32>;
@group(0) @binding(3) var<storage, read_write> list: array<u32>;
@group(0) @binding(4) var<storage, read_write> work: ActiveWork;

var<workgroup> isAwake: atomic<u32>;

@compute @workgroup_size(64)
fn main(
  @builtin(global_invocation_id) id: vec3u,
  @builtin(local_invocation_index) local: u32,
  @builtin(workgroup_id) group: vec3u,
) {
  if (id.x < params.particleCount) {
    let cell = cellAt(particlePosition(id.x));
    if (blockStates[blockOf(cell)] != ASLEEP && isCovered(cell)) {
      atomicStore(&isAwake, 1u);
    }
  }
  workgroupBarrier();
  if (local == 0u && atomicLoad(&isAwake) == 1u) {
    list[atomicAdd(&work.particles, 1u)] = group.x;
  }
}
`,xu=`// Before the lists are made it decides whether they have to be, and empties them. Afterwards it works
// out how much there is to do for the solver.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> work: ActiveWork;
@group(0) @binding(2) var<storage, read_write> listing: Listing;

override isStart: bool;
// Makes new lists even when every block is still in the same state.
override isForced: bool;

fn groupsFor(items: u32) -> vec3u {
  return vec3u((items + 63u) / 64u, 1u, 1u);
}

@compute @workgroup_size(1)
fn main() {
  if (!isStart) {
    work.blockGroups = vec3u(atomicLoad(&work.blocks), 1u, 1u);
    work.particleGroups = vec3u(atomicLoad(&work.particles), 1u, 1u);
    return;
  }
  let changed = atomicExchange(&listing.changed, 0u) == 1u;
  if (!changed && !isForced) {
    listing.blockGroups = vec3u(0u);
    listing.particleGroups = vec3u(0u);
    return;
  }
  atomicStore(&work.blocks, 0u);
  atomicStore(&work.particles, 0u);
  let blocks = params.blockCount;
  listing.blockGroups = groupsFor(blocks.x * blocks.y * blocks.z);
  listing.particleGroups = groupsFor(params.particleCount);
}
`,Su=64;function N(e,t,n,r,i){let a={label:t,layout:`auto`,compute:{module:e.createShaderModule({label:t,code:[ul.wgsl,...n].join(`
`)}),...i&&{constants:i}}},o=new yc(e,t,()=>e.createComputePipeline(a),()=>e.createComputePipelineAsync(a));return{pipeline:o,bindings:new bc(()=>e.createBindGroup({label:t,layout:o.handle.getBindGroupLayout(0),entries:r.map((e,t)=>({binding:t,resource:`mapAsync`in e?{buffer:e}:e}))}))}}function P(e,t,n=1){Cu(e,t,Math.ceil(n/Su))}function Cu(e,t,n){e.setPipeline(t.pipeline.handle),e.setBindGroup(0,t.bindings.handle),e.dispatchWorkgroups(n)}function wu(e,t,n,r){e.setPipeline(t.pipeline.handle),e.setBindGroup(0,t.bindings.handle),e.dispatchWorkgroupsIndirect(n,r)}var Tu=0,Eu=16,ed=32,td=`struct ActiveWork {
  blockGroups: vec3u,
  blocks: atomic<u32>,
  particleGroups: vec3u,
  particles: atomic<u32>,
}
`,nd=`struct Listing {
  blockGroups: vec3u,
  // 1 when a block fell asleep or woke up.
  changed: atomic<u32>,
  particleGroups: vec3u,
}
`,rd=class{blockList;particleList;#e;listing;#t;#n;#r;#i;constructor(e,t){let{params:n,particles:r,blockStates:i,packed:a,maxParticles:o,blocks:s,constants:c}=t,{STORAGE:l,INDIRECT:u}=GPUBufferUsage,d=(t,n,r)=>e.createBuffer({label:t,size:n,usage:r});this.blockList=d(`active blocks`,s*4,l),this.particleList=d(`active particles`,Math.ceil(o/64)*4,l),this.#e=d(`active work`,ed,l|u),this.listing=d(`listing`,32,l|u);let f=(t,r)=>N(e,`size work`,[td,nd,xu],[n,this.#e,this.listing],{isStart:t,isForced:r});this.#t={always:f(1,1),"if changed":f(1,0)},this.#i=f(0,0),this.#n=N(e,`list blocks`,[c,vu,td,yu],[n,i,this.blockList,this.#e]),this.#r=N(e,`list particles`,[c,vu,Sl(a),td,bu],[n,r,i,this.particleList,this.#e])}update(e,t){P(e,this.#t[t]),wu(e,this.#n,this.listing,Tu),wu(e,this.#r,this.listing,Eu),P(e,this.#i)}runBlocks(e,t){wu(e,t,this.#e,Tu)}runParticles(e,t){wu(e,t,this.#e,Eu)}destroy(){for(let e of[this.blockList,this.particleList,this.#e,this.listing])e.destroy()}},id=`// Counts the particles in each cell.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> particles: array<StoredParticle>;
@group(0) @binding(2) var<storage, read_write> counts: array<atomic<u32>>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < params.particleCount) {
    atomicAdd(&counts[sortKey(particlePosition(id.x))], 1u);
  }
}
`,ad=`// Copies every particle to its place in the order of \`sortKey\`. The words are copied as they are, so this works
// for both sizes of particle.

@group(0) @binding(0) var<uniform> params: SimulationParams;
// Position is the first member in both.
@group(0) @binding(1) var<storage, read> source: array<u32>;
@group(0) @binding(2) var<storage, read_write> places: array<atomic<u32>>;
@group(0) @binding(3) var<storage, read_write> sorted: array<u32>;

fn wordAt(index: u32, row: u32, word: u32) -> u32 {
  let capacity = arrayLength(&source) / (ROWS * ROW_WORDS);
  return (row * capacity + index) * ROW_WORDS + word;
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= params.particleCount) {
    return;
  }
  let position = bitcast<vec3f>(vec3u(source[wordAt(id.x, 0u, 0u)], source[wordAt(id.x, 0u, 1u)], source[wordAt(id.x, 0u, 2u)]));
  let place = atomicAdd(&places[sortKey(position)], 1u);
  for (var row = 0u; row < ROWS; row++) {
    for (var word = 0u; word < ROW_WORDS; word++) {
      sorted[wordAt(place, row, word)] = source[wordAt(id.x, row, word)];
    }
  }
}
`,od=`// Prefix sum, going down: adds what came before each run to every number in it.

@group(0) @binding(0) var<storage, read_write> values: array<u32>;
@group(0) @binding(1) var<storage, read> totals: array<u32>;

const RUN = 64u;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < arrayLength(&values)) {
    values[id.x] += totals[id.x / RUN];
  }
}
`,sd=`// Prefix sum, going up: replaces each run of 64 numbers by their running total, without the number
// itself, and passes the total of the run to the next level.

@group(0) @binding(0) var<storage, read_write> values: array<u32>;
@group(0) @binding(1) var<storage, read_write> totals: array<u32>;

const RUN = 64u;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let start = id.x * RUN;
  if (start >= arrayLength(&values)) {
    return;
  }
  let end = min(start + RUN, arrayLength(&values));
  var total = 0u;
  for (var i = start; i < end; i++) {
    let value = values[i];
    values[i] = total;
    total += value;
  }
  totals[id.x] = total;
}
`,cd=64,ld=class{#e;#t;#n=[];#r;#i=[];#a=[];#o;#s;constructor(e,t){let{params:n,particles:r,packed:i,blocks:a,constants:o}=t;this.#e=r,this.#s=ml(i);let{STORAGE:s,COPY_SRC:c,COPY_DST:l}=GPUBufferUsage;this.#t=e.createBuffer({label:`sorted particles`,size:r.size,usage:s|c});let u=[a*64+2];for(;u.at(-1)>1;)u.push(Math.ceil(u.at(-1)/cd));for(let t of u)this.#n.push(e.createBuffer({label:`cell sums`,size:Math.max(t*4,16),usage:s|l}));this.#r=N(e,`count particles`,[o,Sl(i),vu,id],[n,r,this.#n[0]]);for(let t=0;t+1<u.length;t++){let n=[this.#n[t],this.#n[t+1]];this.#i.push({stage:N(e,`sum cells`,[sd],n),items:u[t+1]}),t+2<u.length&&this.#a.unshift({stage:N(e,`spread sums`,[od],n),items:u[t]})}this.#o=N(e,`place particles`,[o,`const ROWS = ${this.#s.rows}u;
const ROW_WORDS = ${this.#s.rowWords}u;
`,vu,ad],[n,r,this.#n[0],this.#t])}record(e,t,n){for(let t of this.#n)e.clearBuffer(t);let r=e.beginComputePass({label:`sort particles`,...n});P(r,this.#r,t);for(let{stage:e,items:t}of this.#i)P(r,e,t);for(let{stage:e,items:t}of this.#a)P(r,e,t);P(r,this.#o,t),r.end();let{rows:i,rowWords:a}=this.#s;for(let n=0;n<i;n++){let r=n*this.#e.size/i,o=t*a*4;e.copyBufferToBuffer(this.#t,r,this.#e,r,o)}}destroy(){this.#t.destroy();for(let e of this.#n)e.destroy()}},ud=[0,0,0,1];function F(e,t){let n=t*Math.PI/360,[r,i,a]=Tc(e),o=Math.sin(n);return[r*o,i*o,a*o,Math.cos(n)]}function dd(e,t){let[n,r,i,a]=e,[o,s,c,l]=t;return[a*o+n*l+r*c-i*s,a*s-n*c+r*l+i*o,a*c+n*s-r*o+i*l,a*l-n*o-r*s-i*c]}function I([e,t,n,r],i){let a=[e,t,n],o=M(wc(a,i),2);return j(j(i,M(o,r)),wc(a,o))}function fd(e,t,n){if(n<=0)return[0,0,0];let[r,i,a,o]=t,[s,c,l,u]=[-e[0],-e[1],-e[2],e[3]],d=o*s+r*u+i*l-a*c,f=o*c-r*l+i*u+a*s,p=o*l+r*c-i*s+a*u,m=o*u-r*s-i*c-a*l,h=Math.hypot(d,f,p);if(h<1e-9)return[0,0,0];let g=2*Math.atan2(h,Math.abs(m))*Math.sign(m||1)/h/n;return[d*g,f*g,p*g]}var pd=[0,0,0],md=vl.size*48,hd=yl.size*8,gd=1,_d=1e-6,vd=class{attachmentBuffer;bodyBuffer;#e;#t;#n;#r=Array.from({length:48},()=>null);#i=Array.from({length:8},()=>null);#a=[];#o=new WeakMap;#s=!1;#c=!1;#l=!1;#u=0;constructor(e,t){this.#e=e,this.#t=t;let{STORAGE:n,COPY_DST:r,COPY_SRC:i,MAP_READ:a}=GPUBufferUsage,o=n|r|i;this.attachmentBuffer=e.createBuffer({label:`attachments`,size:md,usage:o}),this.bodyBuffer=e.createBuffer({label:`bodies`,size:hd+yl.size*16,usage:o}),this.#n=e.createBuffer({label:`body readback`,size:md+hd,usage:a|r})}get active(){return this.#s}indexOf(e){let t=this.#i.findIndex(t=>t?.body===e);if(t!==-1)return t;let n=this.#a.indexOf(e);return n===-1?-1:8+n}update(e,t){let n=new Map;for(let t of e){if(!t?.body)continue;let e=n.get(t.body);e?e.push(t):n.set(t.body,[t])}this.#i.forEach((e,t)=>{e&&!n.has(e.body)&&(this.#i[t]=null)});for(let[e,r]of n)this.#f(e,r,t);e.forEach((e,n)=>this.#g(e,n,t)),this.#s=this.#r.some(e=>e!==null),this.#c=!1}reset(){this.#c=!0;for(let e of this.#i)e&&(e.body.position=e.position=e.startPosition,e.body.rotation=e.rotation=e.startRotation,this.#m(e))}get#d(){return this.#s||this.#a.length>0}borrow(e){this.#a=e,e.forEach((e,t)=>{e&&this.#h(8+t,e.position,e.rotation)})}loadOn(e){return this.#o.get(e)}recordRead(e){this.#l||!this.#d||(e.copyBufferToBuffer(this.attachmentBuffer,0,this.#n,0,md),e.copyBufferToBuffer(this.bodyBuffer,0,this.#n,md,hd))}finishRead(){if(this.#l||!this.#d)return;this.#l=!0;let e=this.#u;this.#n.mapAsync(GPUMapMode.READ).then(()=>{let t=new Float32Array(this.#n.getMappedRange().slice(0));this.#n.unmap(),this.#l=!1,this.#_(t),e===this.#u&&this.#v(t)},()=>void 0)}destroy(){this.attachmentBuffer.destroy(),this.bodyBuffer.destroy(),this.#n.destroy()}#f(e,t,n){let r=this.indexOf(e);if(r===-1){if((r=this.#i.indexOf(null))===-1)throw new A(`invalid-option`,`At most 8 bodies can be used`);let{position:t,rotation:n=ud}=e,i={body:e,position:t,rotation:n,startPosition:t,startRotation:n,isGuided:!1};this.#i[r]=i,this.#m(i)}let i=this.#i[r],{position:a,rotation:o=ud,force:s=pd,torque:c=pd}=e,l=e.guided===!0&&!e.parked,u={position:i.position,rotation:i.rotation};if(a!==i.position||o!==i.rotation){i.position=a,i.rotation=o;let e=Cc(xc(a,u.position))>gd;(!l||e)&&this.#m(i),e&&(i.isGuided=!1)}let{cellSize:d,timeStep:f}=this.#t,{mass:p,centerOfMass:m,inverseInertia:h}=function(e){let t=e.flatMap(e=>{let t=cl(e);return t?[{...t,part:e}]:[]}),n=t.reduce((e,t)=>e+t.mass,0);if(!(n>0))throw new A(`invalid-option`,`A body needs a collider with a density`);let r=[0,0,0];for(let{part:e,mass:i}of t)r=j(r,M(e.position,i/n));let i=[0,0,0,0,0,0];for(let{part:e,mass:n,inertia:a}of t){let t=e.rotation??ud,o=[I(t,[1,0,0]),I(t,[0,1,0]),I(t,[0,0,1])],[s,c,l]=xc(e.position,r),u=[c*c+l*l,s*s+l*l,s*s+c*c,-s*c,-s*l,-c*l],d=(e,t)=>a[0]*o[0][e]*o[0][t]+a[1]*o[1][e]*o[1][t]+a[2]*o[2][e]*o[2][t];i[0]+=d(0,0)+n*u[0],i[1]+=d(1,1)+n*u[1],i[2]+=d(2,2)+n*u[2],i[3]+=d(0,1)+n*u[3],i[4]+=d(0,2)+n*u[4],i[5]+=d(1,2)+n*u[5]}let[a,o,s,c,l,u]=i,d=o*s-u*u,f=l*u-c*s,p=c*u-l*o,m=a*d+c*f+l*p,h=(a*s-l*l)/m,g=(c*l-a*u)/m,_=(a*o-c*c)/m;return{mass:n,centerOfMass:r,inverseInertia:[[d/m,f/m,p/m],[f/m,h,g],[p/m,g,_]]}}(t),g=this.#b(),_=f**2/(g*d),v=new il(yl);v.set(0,{centerOfMass:M(m,1/d),inverseMass:e.parked||l?0:g/p,inverseInertia:h.flatMap(e=>[...M(e,g*d**2),0]),push:M(s,_),twist:M(c,_/d),...l&&this.#p(i.isGuided?u:i,i,n)}),i.isGuided=l;let{offsets:y,size:b}=yl,x=y.centerOfMass;this.#y(this.bodyBuffer,r*b+x,v.data,x,b-x)}#p(e,t,n){let{cellSize:r,timeStep:i,tankOrigin:a}=this.#t,o=n>0?i/n:0;return{guided:1,goal:M(xc(e.position,a),1/r),goalRotation:e.rotation,push:M(xc(t.position,e.position),o/r),twist:M(fd(e.rotation,t.rotation,1),o)}}#m(e){this.#u++,this.#h(this.#i.indexOf(e),e.position,e.rotation)}#h(e,t,n=ud){let{cellSize:r,tankOrigin:i}=this.#t,a=new il(yl);a.set(0,{position:M(xc(t,i),1/r),rotation:n});let{offsets:o,size:s}=yl;this.#y(this.bodyBuffer,e*s,a.data,0,o.centerOfMass)}#g(e,t,n){let{size:r,offsets:i}=vl,a=e&&!ol(e)&&yd(e)?e:null,o=this.#r[t]??null;if(!a){o&&this.#y(this.attachmentBuffer,t*r,new ArrayBuffer(r)),this.#r[t]=null;return}let{position:s,rotation:c=ud,body:l,belt:u=0,friction:d,measureLoad:f,digs:p=0}=a,m=o?.collider!==a||this.#c;(m||!o)&&(o={collider:a,position:s,rotation:c},this.#r[t]=o);let{cellSize:h,timeStep:g}=this.#t,_=n>0?g/n:0,v=fd(o.rotation,c,1),y=new il(vl),b=M(s,1/h);y.set(0,{offset:b,body:l?this.indexOf(l)+1:0,rotation:c,friction:d===void 0?0:Math.max(d,_d),belt:u*g/h,measured:l&&!l.parked||f?1:0,digs:Math.min(Math.max(p,0),1),moveRate:Cc(xc(s,o.position))/h*_,turnRate:Cc(v)*_,heldOffset:b,heldRotation:c}),o.position=s,o.rotation=c;let x=m?r:i.heldOffset;this.#y(this.attachmentBuffer,t*r,y.data,0,x)}#_(e){let{cellSize:t,timeStep:n}=this.#t,{offsets:r,size:i}=vl,a=this.#b()*t/n**2,o=n=>{let o=(t,r)=>M(bd(e,(n*i+t)/4),r);return{force:o(r.force,a),torque:o(r.torque,a*t)}};this.#r.forEach((e,t)=>{e&&(e.collider.load=o(t))}),this.#a.forEach((e,t)=>{e&&this.#o.set(e,o(32+t))})}#v(e){let{cellSize:t,tankOrigin:n}=this.#t,{offsets:r,size:i}=yl;this.#i.forEach((a,o)=>{if(!a||a.body.guided||a.body.position!==a.position)return;let s=(md+o*i)/4,[c,l,u]=M(bd(e,s+r.position/4),t),d=s+r.rotation/4;a.body.position=a.position=[c+n[0],l+n[1],u+n[2]],a.body.rotation=a.rotation=[e[d],e[d+1],e[d+2],e[d+3]]})}#y(e,t,n,r=0,i=n.byteLength){this.#e.queue.writeBuffer(e,t,n,r,i)}#b(){return 1e3*this.#t.cellSize**3/4}},yd=({body:e,belt:t,friction:n,measureLoad:r})=>e!==void 0||t!==void 0||n!==void 0||r===!0,bd=(e,t)=>[e[t],e[t+1],e[t+2]],xd=1e3,Sd=[0,0,0],Cd=class{capacity;buffer;bodies;#e;#t;#n;#r;#i=!1;#a=new Set;constructor(e,t,n=48){this.capacity=n,this.#e=e,this.#r=Array.from({length:n},()=>null),this.#t=t,this.bodies=new vd(e,t);let r=_l.size*48,{STORAGE:i,COPY_DST:a,COPY_SRC:o,MAP_READ:s}=GPUBufferUsage;this.buffer=e.createBuffer({label:`colliders`,size:r,usage:i|a|o}),this.#n=e.createBuffer({label:`collider readback`,size:r,usage:s|a})}get slots(){return this.#r.map(e=>e?.collider??null)}update(e,t){let n=new Set(e);this.#r.forEach((e,t)=>{e&&!n.has(e.collider)&&(this.#r[t]=null,this.#e.queue.writeBuffer(this.buffer,t*_l.size,Td))});let r=new Set(this.#r.map(e=>e?.collider));for(let e of n){if(r.has(e))continue;let t=this.#r.indexOf(null);if(t===-1)break;let{position:n,rotation:i=ud}=e;this.#r[t]={collider:e,position:n,rotation:i,startPosition:n,startRotation:i,force:e.force??Sd,torque:e.torque??Sd,moving:!1},this.#u(t,[0,0,0],[0,0,0])}this.#r.forEach((e,n)=>{e&&(this.#o(e,n,t),this.#s(e,n))}),this.bodies.update(this.slots,t)}reset(){this.bodies.reset(),this.#r.forEach((e,t)=>{e&&ol(e.collider)&&(e.collider.position=e.position=e.startPosition,e.collider.rotation=e.rotation=e.startRotation,this.#u(t,[0,0,0],[0,0,0]))})}recordRead(e){this.bodies.recordRead(e),this.#i||e.copyBufferToBuffer(this.buffer,0,this.#n,0)}finishRead(){this.bodies.finishRead(),this.#i||!this.#r.some(e=>e&&ol(e.collider))||(this.#i=!0,this.#a.clear(),this.#n.mapAsync(GPUMapMode.READ).then(()=>{let e=new Float32Array(this.#n.getMappedRange().slice(0));this.#n.unmap(),this.#i=!1,this.#d(e)},()=>void 0))}destroy(){this.bodies.destroy(),this.buffer.destroy(),this.#n.destroy()}#o(e,t,n){if(e.collider.body)return;let{position:r,rotation:i=ud,density:a}=e.collider,o=r!==e.position||i!==e.rotation;if(!o&&!e.moving)return;let s=a===void 0&&o&&n>0,c=s?M(xc(r,e.position),1/n):[0,0,0],l=s?fd(e.rotation,i,n):[0,0,0];e.position=r,e.rotation=i,e.moving=s,this.#u(t,c,l)}#s(e,t){let{force:n=Sd,torque:r=Sd}=e.collider;if(n===e.force&&r===e.torque)return;e.force=n,e.torque=r;let{offsets:i,size:a}=_l,o=new il(_l);o.set(0,this.#c(e)),this.#e.queue.writeBuffer(this.buffer,t*a+i.push,o.data,i.push,a-i.push)}#c({force:e,torque:t}){let{cellSize:n,timeStep:r}=this.#t,i=r**2/(this.#l()*n);return{push:M(e,i),twist:M(t,i/n)}}#l(){return xd*this.#t.cellSize**3/4}#u(e,t,n){let r=this.#r[e];if(!r)return;this.#a.add(e);let{collider:i}=r,{position:a,rotation:o}=wd(r),{cellSize:s,timeStep:c,tankOrigin:l}=this.#t,u=M(function(e){if(e.shape===`sphere`)return[e.radius,e.radius,e.radius];let[t,n,r]=e.size;return[t/2,n/2,r/2]}(i),1/s),d=ol(i)?cl(i):null,f=this.#l(),p=e=>f*s**2/e,m=new il(_l);m.set(0,{center:M(xc(a,l),1/s),shape:function(e){return sl[e.shape]}(i),extent:u,radius:function(e,t){return Cc(t)+(e.shape===`bucket`?1.7:0)}(i,u),velocity:M(t,c/s),inverseMass:d?f/d.mass:0,angularVelocity:M(n,c),rotation:o,inverseInertia:d?d.inertia.map(p):Sd,...this.#c(r)}),this.#e.queue.writeBuffer(this.buffer,e*_l.size,m.data)}#d(e){let{cellSize:t,tankOrigin:n}=this.#t,{offsets:r,size:i}=_l;this.#r.forEach((a,o)=>{if(this.#a.has(o)||!a||!ol(a.collider)||a.collider.position!==a.position)return;let s=o*i/4,c=t=>e[s+t/4],{center:l,rotation:u}=r;a.collider.position=a.position=[c(l)*t+n[0],c(l+4)*t+n[1],c(l+8)*t+n[2]],a.collider.rotation=a.rotation=[c(u),c(u+4),c(u+8),c(u+12)]})}};function wd({collider:e,position:t,rotation:n}){let{body:r}=e;if(!r)return{position:t,rotation:n};let i=r.rotation??ud;return{position:j(r.position,I(i,t)),rotation:dd(i,n)}}var Td=new ArrayBuffer(_l.size),Ed=`// Shapes of the solids. Used by the solver to push grains and by the renderer to draw them.
// Kept the same as in webgpu-water-physics, boats included, though only that engine draws those. Only
// this one has tracks, buckets and containers.

const SHAPE_NONE = 0u;
const SHAPE_SPHERE = 1u;
const SHAPE_BOX = 2u;
const SHAPE_WORKBOAT = 3u;
const SHAPE_DINGHY = 4u;
const SHAPE_FREIGHTER = 5u;
const SHAPE_TRACK = 6u;
const SHAPE_BUCKET = 7u;
const SHAPE_CONTAINER = 8u;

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

fn colliderVelocityAt(collider: Collider, point: vec3f) -> vec3f {
  return collider.velocity + cross(collider.angularVelocity, point - collider.center);
}

fn isBoat(shape: u32) -> bool {
  return shape >= SHAPE_WORKBOAT && shape <= SHAPE_FREIGHTER;
}

fn boxDistance(point: vec3f, extent: vec3f) -> f32 {
  let q = abs(point) - extent;
  return length(max(q, vec3f(0.0))) + min(max(q.x, max(q.y, q.z)), 0.0);
}

// Outline of the boat's hull at one point along its length and height.
struct HullSection {
  halfWidth: f32,
  // Height of the deck, which rises towards both ends.
  deck: f32,
}

fn hullSection(point: vec3f, extent: vec3f) -> HullSection {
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
    extent.z * outline * fullness,
    extent.y * (0.02 + 0.3 * bow * bow + 0.08 * stern * stern),
  );
}

// Roughly the distance to the hull below the height \`top\`. Too large where the sides slope.
fn hullDistance(point: vec3f, extent: vec3f, section: HullSection, top: f32) -> f32 {
  return max(
    abs(point.z) - section.halfWidth,
    max(abs(point.x) - extent.x, max(point.y - top, -extent.y - point.y)),
  );
}

// The solid that the water feels: a hull with a flat deck and what stands on it. The renderer draws
// a more detailed boat with the same outline, see boat.wgsl.
fn boatDistance(shape: u32, point: vec3f, extent: vec3f) -> f32 {
  let section = hullSection(point, extent);
  let hull = hullDistance(point, extent, section, section.deck);
  if (shape == SHAPE_DINGHY) {
    return hull;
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

// A box with a round front and back, like the track of a digger.
fn trackSurface(point: vec3f, extent: vec3f) -> Surface {
  let flat = max(extent.x - extent.y, 0.0);
  let spoke = vec2f(point.x - clamp(point.x, -flat, flat), point.y);
  let reach = length(spoke);
  let around = reach - extent.y;
  let beside = abs(point.z) - extent.z;
  let outward = vec3f(spoke / max(reach, 1e-6), 0.0);
  let sideways = vec3f(0.0, 0.0, select(-1.0, 1.0, point.z >= 0.0));
  if (around > 0.0 && beside > 0.0) {
    let distance = length(vec2f(around, beside));
    return Surface(distance, (outward * around + sideways * beside) / distance);
  }
  if (around > beside) {
    return Surface(around, outward);
  }
  return Surface(beside, sideways);
}

// Thickness of the walls of a bucket in cells. Anything thinner than a cell leaks.
const BUCKET_WALL = 1.5;
// Share of the wall from which grains are pushed back into the bucket and not out of it.
// It has to be more than a cell, or some places have no grid node that holds the grains.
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
// Share of a wall from which grains are pushed back into the container.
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
  } else if (collider.shape == SHAPE_TRACK) {
    surface = trackSurface(local, collider.extent);
  } else if (collider.shape == SHAPE_BUCKET) {
    surface = bucketSurface(local, collider.extent);
  } else if (collider.shape == SHAPE_CONTAINER) {
    surface = containerSurface(local, collider.extent);
  } else {
    surface = boatSurface(collider.shape, local, collider.extent);
  }
  return Surface(surface.distance, rotate(collider.rotation, surface.normal));
}
`,ef=`// Tells the water where there is land now. Hollows that the sea does not get to count as land.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<uniform> area: Land;
@group(0) @binding(2) var<storage, read> land: array<LandColumn>;
@group(0) @binding(3) var seabed: texture_storage_2d<rg32float, write>;

// Metres that a dry hollow is above the sea in this picture.
const DRY = 0.7;

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (any(id.xy >= area.seabedSize)) {
    return;
  }
  let pixel = area.seabedFirst + id.xy;
  let place = area.seabedCorner + (vec2f(pixel) + 0.5) * area.seabedPixel;
  let column = vec2u(clamp(place, vec2f(0.0), vec2f(params.worldSize.xz) - 1.0));
  let index = landIndex(column);
  let state = land[index].state;
  var height = land[index].height * params.cellSize;
  if ((state & WET) == 0u && land[index].height < area.seaLevel) {
    height = area.seaLevel * params.cellSize + DRY;
  }
  textureStore(seabed, vec2i(pixel), vec4f(height, f32(state & 0xffu) / 255.0, 0.0, 0.0));
}
`,tf=`// Boxes that travel with a machine: a bucket, a bed or the hold of a ship. What is in them belongs to the
// machine and never becomes part of the ground.

fn isHeld(position: vec3f) -> bool {
  for (var i = 0u; i < area.holdCount; i++) {
    let index = holds[i].collider;
    let place = unrotate(colliders[index].rotation, position - colliders[index].center);
    if (all(place > holds[i].low) && all(place < holds[i].high)) {
      return true;
    }
  }
  return false;
}
`,nf=`// The ground of a whole world: one column for every column of cells. Near the machine at work, its loose
// part is made of grains. Everywhere else it is firm, and this is all there is of it.

struct LandColumn {
  // Of the surface, in cells above the floor.
  height: f32,
  // Bits 0-15: height of the bedrock, in steps of BED_STEP. Then 4 bits each for the soil, for what lies
  // on top of it, and for what covers it until somebody disturbs it.
  layers: u32,
  // Bits 0-7: share of the swell that gets here. 8-15: how much lies on top, in eighths of a cell. Then
  // the flags below. 24-31: how far away the pavement is.
  state: u32,
}

const BED_STEP = 1.0 / 512.0;
// Made of grains right now.
const LOOSE = 0x10000u;
// Belongs to the sea, and is not just a hollow that is deeper than its surface.
const WET = 0x20000u;
// The cover is gone.
const BARE = 0x40000u;
// The surface is no longer the one that the grains started with.
const CHANGED = 0x80000u;
// Grains moved here since the last survey.
const STIRRED = 0x100000u;
// Waits for its grains.
const SEED = 0x200000u;
// A wheel or a belt went over it.
const PRESSED = 0x400000u;

// Metres to the pavement, negative on it.
const PAVEMENT_RANGE = vec2f(-5.0, 2.5);

fn pavementGap(state: u32) -> f32 {
  return mix(PAVEMENT_RANGE.x, PAVEMENT_RANGE.y, f32(state >> 24u) / 255.0);
}

// Numbers per column that the survey adds up: grains of loose ground, those that ended up on firm
// ground, and how much there is of each material. In \`SUM_SCALE\` per cell of height.
const SUM_WORDS = 10u;
const SUM_SCALE = 65536.0;

// Free places in the list of particles have all zeros for a position.
fn isFree(position: vec3f) -> bool {
  return position.x <= 0.0;
}

fn bedOf(layers: u32) -> f32 {
  return f32(layers & 0xffffu) * BED_STEP;
}

fn soilOf(layers: u32) -> u32 {
  return (layers >> 16u) & 15u;
}

fn topOf(layers: u32) -> u32 {
  return (layers >> 20u) & 15u;
}

fn coverOf(layers: u32) -> u32 {
  return (layers >> 24u) & 15u;
}

// Cells of \`topOf\` above the soil.
fn crustOf(state: u32) -> f32 {
  return f32((state >> 8u) & 0xffu) / 8.0;
}
`,rf=`fn landIndex(column: vec2u) -> u32 {
  return column.x + params.worldSize.x * column.y;
}
`,af=`// Survey, part 2: how high the grains reach in every column. Firm ground next to them counts as if it was
// made of grains as well, so nothing bulges or sinks along its edge.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> land: array<LandColumn>;
@group(0) @binding(2) var<storage, read> sums: array<u32>;
// The new height, and how much it differs from the old one.
@group(0) @binding(3) var<storage, read_write> measured: array<vec2f>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&measured)) {
    return;
  }
  let size = params.gridSize;
  let column = vec2i(cellStoredAt(vec3u(id.x % size.x, 0u, id.x / size.x)).xz);
  let last = vec2i(params.worldSize.xz) - 1;
  var height = f32(sums[id.x * SUM_WORDS]) / SUM_SCALE;
  var before = 0.0;
  for (var i = 0; i < 9; i++) {
    let offset = vec2i(i % 3, i / 3) - 1;
    let weight = select(1.0 / 6.0, 2.0 / 3.0, offset.x == 0) * select(1.0 / 6.0, 2.0 / 3.0, offset.y == 0);
    let other = landIndex(vec2u(clamp(column + offset, vec2i(0), last)));
    let isLoose = (land[other].state & LOOSE) != 0u;
    height += weight * select(land[other].height, bedOf(land[other].layers), isLoose);
    before += weight * land[other].height;
  }
  measured[id.x] = vec2f(height, height - before);
}
`,of=`// Survey, part 4: grains of firm ground are not needed any more. Sorting moves them to the end of the
// list, where new ones take their place.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<uniform> area: Land;
@group(0) @binding(2) var<uniform> holds: array<Hold, MAX_HOLDS>;
@group(0) @binding(3) var<storage, read_write> particles: array<StoredParticle>;
@group(0) @binding(4) var<storage, read> land: array<LandColumn>;
@group(0) @binding(5) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;
// How many are left.
@group(0) @binding(6) var<storage, read_write> count: atomic<u32>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= params.particleCount) {
    return;
  }
  let position = particlePosition(id.x);
  if (isFree(position)) {
    return;
  }
  let cell = cellAt(position);
  let isLoose = isCovered(cell) && (land[landIndex(cell.xz)].state & LOOSE) != 0u;
  if (isLoose || isHeld(position)) {
    atomicAdd(&count, 1u);
    return;
  }
  var gone: Particle;
  storeParticle(id.x, gone);
}
`,sf=`// Survey, part 5: fills ground that has just become loose with grains, already under the strain that
// carries what is above them.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<uniform> area: Land;
@group(0) @binding(2) var<uniform> materials: array<Material, MAX_MATERIALS>;
@group(0) @binding(3) var<storage, read_write> particles: array<StoredParticle>;
@group(0) @binding(4) var<storage, read_write> land: array<LandColumn>;
@group(0) @binding(5) var<storage, read_write> count: atomic<u32>;

// Share of their weight that the solids of a bed have under water.
const UNDER_WATER = 0.62;

fn randomFrom(seed: u32) -> f32 {
  var hash = seed * 747796405u + 2891336453u;
  hash = ((hash >> ((hash >> 28u) + 4u)) ^ hash) * 277803737u;
  return f32(((hash >> 22u) ^ hash) >> 8u) / 16777216.0;
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let size = params.gridSize;
  if (id.x >= size.x * size.z) {
    return;
  }
  let column = cellStoredAt(vec3u(id.x % size.x, 0u, id.x / size.x)).xz;
  let index = landIndex(column);
  let state = land[index].state;
  if ((state & SEED) == 0u) {
    return;
  }
  land[index].state = state & ~SEED;
  let layers = land[index].layers;
  let height = land[index].height;
  let bed = bedOf(layers);
  let seed = column.x * 7919u + column.y * 104729u;
  let amount = u32(max((height - bed) * PARTICLES_PER_CELL + randomFrom(seed), 0.0));
  if (amount == 0u) {
    return;
  }
  let first = atomicAdd(&count, amount);
  let start = vec2f(randomFrom(seed + 1u), randomFrom(seed + 2u));
  let shear = params.stiffness * SHEAR_SHARE;
  let crust = crustOf(state);
  for (var i = 0u; i < amount; i++) {
    if (first + i >= area.capacity) {
      return;
    }
    let chance = randomFrom(seed + 3u + i);
    let depth = (f32(i) + 0.5 + 0.3 * (chance - 0.5)) * (height - bed) / f32(amount);
    let y = height - depth;
    let kind = select(soilOf(layers), topOf(layers), depth < crust);
    // Spread evenly over the column, whatever the number (Roberts, 2018).
    let across = fract(start + f32(i) * vec2f(0.7548777, 0.5698403));

    let sine = materials[kind].frictionSlope * 0.848528;
    let wet = select(0.0, clamp(area.seaLevel - y, 0.0, depth), (state & WET) != 0u);
    let pressure = (depth - wet * (1.0 - UNDER_WATER)) * -params.gravity.y;
    let sideways = pressure * (1.0 - sine);
    let trace = -(pressure + 2.0 * sideways) / (5.0 * shear);

    var grain: Particle;
    grain.position = vec3f(f32(column.x) + across.x, y, f32(column.y) + across.y);
    grain.density = 1.0;
    grain.bond = 1.0;
    grain.strain = vec3f(-sideways - shear * trace, -pressure - shear * trace, -sideways - shear * trace) /
      (2.0 * shear);
    grain.wetness = select(select(area.wetnessLow[kind % 4u], area.wetnessHigh[kind % 4u], kind >= 4u), 1.0, wet > 0.0);
    grain.kind = kind | (u32(randomFrom(seed + 77u + i) * 4095.0) << 4u);
    storeParticle(first + i, grain);
  }
}
`,cf=`// Survey, part 3: writes down what changed, and decides which ground is loose from now on.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<uniform> area: Land;
@group(0) @binding(2) var<storage, read> sums: array<u32>;
@group(0) @binding(3) var<storage, read> measured: array<vec2f>;
@group(0) @binding(4) var<storage, read_write> land: array<LandColumn>;
@group(0) @binding(5) var<storage, read_write> ground: array<vec2f>;
// Height of the surface, or -1 where the grains themselves are drawn, and of what machines stand on.
@group(0) @binding(6) var<storage, read_write> cover: array<vec2f>;
@group(0) @binding(7) var<storage, read_write> grid: array<vec4f>;
@group(0) @binding(8) var<storage, read> waterGrid: array<vec4f>;
@group(0) @binding(9) var<storage, read_write> restlessness: array<u32>;

// Cells by which the surface has to differ, on average around a column or in it alone. Less is just the
// unevenness of the grains.
const NOTICEABLE = 0.3;
const NOTICEABLE_ALONE = 0.9;
// Blocks that stay firm along the sides of the window, where nothing moves.
const FIRM_BLOCKS = 3.0;

fn isDisturbed(stored: vec2u) -> bool {
  let size = params.gridSize.xz;
  var total = 0.0;
  for (var i = 0u; i < 25u; i++) {
    let other = (stored + size + vec2u(i % 5u, i / 5u) - 2u) % size;
    total += measured[other.x + size.x * other.y].y;
  }
  return abs(total) > 25.0 * NOTICEABLE || abs(measured[stored.x + size.x * stored.y].y) > NOTICEABLE_ALONE;
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&measured)) {
    return;
  }
  let size = params.gridSize;
  let stored = vec3u(id.x % size.x, 0u, id.x / size.x);
  let column = cellStoredAt(stored).xz;
  let index = landIndex(column);
  var height = land[index].height;
  var layers = land[index].layers;
  var state = land[index].state;
  let bed = bedOf(layers);
  let wasLoose = (state & LOOSE) != 0u;

  // The most common of what is not the soil that was always here.
  let soil = soilOf(layers);
  var other = 0.0;
  var most = 0u;
  var top = topOf(layers);
  for (var kind = 0u; kind < 8u; kind++) {
    let amount = sums[id.x * SUM_WORDS + 2u + kind];
    if (kind == soil) {
      continue;
    }
    other += f32(amount) / SUM_SCALE;
    if (amount > most) {
      most = amount;
      top = kind;
    }
  }
  var crust = crustOf(state);
  if (wasLoose) {
    if ((state & STIRRED) != 0u && ((state & CHANGED) != 0u || isDisturbed(stored.xz))) {
      state |= CHANGED | BARE;
      height = max(measured[id.x].x, bed);
    }
    if ((state & CHANGED) != 0u) {
      crust = min(other, height - bed);
    }
  } else {
    let strays = f32(sums[id.x * SUM_WORDS + 1u]) / SUM_SCALE;
    if (strays > 0.0) {
      height += strays;
      crust += other;
      state = select(state, state | BARE, strays > 0.1);
    }
  }
  layers = (layers & ~(15u << 20u)) | (top << 20u);
  state = (state & ~(0xff00u | STIRRED)) | (min(u32(round(crust * 8.0)), 255u) << 8u);

  // Less than a cell below the sea there may be no particles, so a beach stays as it was. Otherwise the
  // waterline would jump wherever the window gets to it.
  if (height >= area.seaLevel) {
    state &= ~WET;
  } else if (height < area.seaLevel - 1.0) {
    // Hollows stay dry until water gets in.
    let middle = u32(max(mix(height, area.seaLevel, 0.3), height + 0.7));
    let water = waterGrid[stored.x + size.x * (middle + size.y * stored.z)].w;
    state = select(state, state | WET, water > 0.5 * PARTICLES_PER_CELL);
  }

  // Whole blocks, since those fall asleep together.
  let middle = (vec2f(column / BLOCK_SIZE) + 0.5) * f32(BLOCK_SIZE);
  let away = abs(middle - area.focus);
  let fromSide = min(
    middle - vec2f(max(params.windowOrigin.xz, area.nextOrigin.xz)),
    vec2f(min(params.windowOrigin.xz, area.nextOrigin.xz) + size.xz) - middle,
  );
  // Just before the window moves, no more of it comes loose, and what is about to leave settles.
  let isLeaving = any(params.windowOrigin != area.nextOrigin);
  let isLoose = max(away.x, away.y) < select(area.reach, area.release, wasLoose) &&
    min(fromSide.x, fromSide.y) > FIRM_BLOCKS * f32(BLOCK_SIZE) && (wasLoose || !isLeaving);
  if (isLoose != wasLoose) {
    state = select(state & ~(LOOSE | SEED | CHANGED), (state | LOOSE | SEED) & ~CHANGED, isLoose);
    for (var y = 0u; y < size.y; y++) {
      grid[stored.x + size.x * (y + size.y * stored.z)] = vec4f(0.0);
    }
    if (all(column % BLOCK_SIZE == vec2u(0u))) {
      for (var y = 0u; y < params.blockCount.y; y++) {
        restlessness[blockIndex(vec3u(stored.x / BLOCK_SIZE, y, stored.z / BLOCK_SIZE))] = ENTERING * 2u;
      }
    }
  }
  land[index].height = height;
  land[index].layers = layers;
  land[index].state = state;
  ground[id.x] = vec2f(select(height, bed, isLoose), f32(soil));
  cover[id.x] = vec2f(
    select(height, -1.0, (state & CHANGED) != 0u),
    select(height, max(height - area.give, bed), isLoose),
  );
}
`,lf=`// Fills in the whole world from a coarse survey, at the start and after a restart.

struct SurveyPoint {
  // Cells.
  height: f32,
  bed: f32,
  // Metres from the edge of the pavement, negative on it.
  pavement: f32,
  // Soil in bits 0-3, cover in 4-7, share of the swell in 8-15.
  look: u32,
}

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<uniform> area: Land;
@group(0) @binding(2) var<storage, read> survey: array<SurveyPoint>;
@group(0) @binding(3) var<storage, read_write> land: array<LandColumn>;

// Cells. Less loose ground than this would be a few single grains.
const THINNEST = 1.5;

fn surveyIndex(point: vec2i) -> u32 {
  let inside = vec2u(clamp(point, vec2i(0), vec2i(area.surveySize) - 1));
  return inside.x + area.surveySize.x * inside.y;
}

fn chanceAt(column: vec2u) -> vec2f {
  var hash = (column.x * 1664525u + 1013904223u) ^ (column.y * 22695477u + 1u);
  hash = (hash ^ (hash >> 15u)) * 747796405u;
  hash = (hash ^ (hash >> 13u)) * 2891336453u;
  return vec2f(f32(hash >> 16u), f32(hash & 0xffffu)) / 65535.0;
}

@compute @workgroup_size(8, 8)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let column = id.xy;
  if (any(column >= params.worldSize.xz)) {
    return;
  }
  let place = (vec2f(column) + 0.5 - area.surveyCorner) / area.surveyPixel;
  let low = floor(place);
  let f = place - low;
  let corner = vec2i(low);
  let points = array(
    surveyIndex(corner),
    surveyIndex(corner + vec2i(1, 0)),
    surveyIndex(corner + vec2i(0, 1)),
    surveyIndex(corner + vec2i(1, 1)),
  );
  let shares = vec4f((1.0 - f.x) * (1.0 - f.y), f.x * (1.0 - f.y), (1.0 - f.x) * f.y, f.x * f.y);
  var height = 0.0;
  var bed = 0.0;
  var pavement = 0.0;
  var isDry = false;
  for (var i = 0u; i < 4u; i++) {
    height += shares[i] * survey[points[i]].height;
    bed += shares[i] * survey[points[i]].bed;
    pavement += shares[i] * survey[points[i]].pavement;
    isDry = isDry || ((survey[points[i]].look >> 16u) & 1u) == 1u;
  }
  // Soils mix a little where they meet.
  let nearby = vec2i(round(place + 1.6 * (chanceAt(column) - 0.5)));
  let look = survey[surveyIndex(nearby)].look;
  var cover = (look >> 4u) & 15u;
  if (pavement < 0.0) {
    cover = area.pavement;
    bed = height;
  } else {
    // Its foundation gets out of the way over a metre.
    bed = min(mix(height, bed, min(pavement, 1.0)), height);
  }
  if (height - bed < THINNEST) {
    bed = height;
  }
  let soil = look & 15u;
  let layers = min(u32(max(bed, 0.0) / BED_STEP), 0xffffu);
  let isSea = height < area.seaLevel && !isDry;
  let index = landIndex(column);
  // Never below its bed, however that was rounded.
  land[index].height = max(height, f32(layers) * BED_STEP);
  land[index].layers = layers | (soil << 16u) | (soil << 20u) | (cover << 24u);
  let gap = (pavement - PAVEMENT_RANGE.x) / (PAVEMENT_RANGE.y - PAVEMENT_RANGE.x);
  land[index].state = ((look >> 8u) & 0xffu) | select(0u, WET, isSea) |
    (u32(round(clamp(gap, 0.0, 1.0) * 255.0)) << 24u);
}
`,uf=`// Notes in which columns grains are moving, and where wheels and belts press on the ground. One invocation for each column of blocks.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> restlessness: array<u32>;
@group(0) @binding(2) var<storage, read_write> land: array<LandColumn>;
@group(0) @binding(3) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;

// Cells between a belt and the ground that it still presses on.
const CLOSE = 0.6;

fn isUnderBelt(position: vec3f) -> bool {
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
    if (colliders[i].shape != SHAPE_TRACK) {
      continue;
    }
    let collider = loadCollider(i);
    let place = unrotate(collider.rotation, position - collider.center);
    if (all(abs(place) < collider.extent + vec3f(0.0, CLOSE, 0.0)) && place.y < 0.0) {
      return true;
    }
  }
  return false;
}


@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let blocks = params.blockCount;
  if (id.x >= blocks.x * blocks.z) {
    return;
  }
  let stored = vec3u(id.x % blocks.x, 0u, id.x / blocks.x);
  var isMoving = false;
  for (var y = 0u; y < blocks.y; y++) {
    isMoving = isMoving || (restlessness[blockIndex(vec3u(stored.x, y, stored.z))] & RESTLESS) != 0u;
  }
  let corner = cellStoredAt(stored * BLOCK_SIZE).xz;
  for (var i = 0u; i < BLOCK_SIZE * BLOCK_SIZE; i++) {
    let column = corner + vec2u(i % BLOCK_SIZE, i / BLOCK_SIZE);
    if (all(column < params.worldSize.xz)) {
      let index = landIndex(column);
      let isPressed = isUnderBelt(vec3f(f32(column.x) + 0.5, land[index].height, f32(column.y) + 0.5));
      land[index].state |= select(0u, STIRRED, isMoving) | select(0u, BARE | PRESSED, isPressed);
    }
  }
}
`,df=`// Survey, part 1: adds up the grains of every column of the grid.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<uniform> area: Land;
@group(0) @binding(2) var<uniform> holds: array<Hold, MAX_HOLDS>;
@group(0) @binding(3) var<storage, read> particles: array<StoredParticle>;
@group(0) @binding(4) var<storage, read> land: array<LandColumn>;
@group(0) @binding(5) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;
@group(0) @binding(6) var<storage, read_write> sums: array<atomic<u32>>;

// Grains in the air this thin and this many cells up are not part of the ground.
const FLYING_DENSITY = 0.35;
const FLYING_HEIGHT = 1.0;

fn share(offset: f32) -> vec3f {
  let near = 0.5 - offset;
  let far = 0.5 + offset;
  return vec3f(0.5 * near * near, 0.75 - offset * offset, 0.5 * far * far);
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= params.particleCount) {
    return;
  }
  let position = particlePosition(id.x);
  let cell = cellAt(position);
  if (isFree(position) || !isCovered(cell) || isHeld(position)) {
    return;
  }
  let own = land[landIndex(cell.xz)];
  let sum = columnIndex(cell.xz) * SUM_WORDS;
  // Height of the column that one grain fills.
  let volume = SUM_SCALE / PARTICLES_PER_CELL;
  if ((own.state & LOOSE) == 0u) {
    atomicAdd(&sums[sum + 1u], u32(volume));
  } else {
    if (particleDensity(id.x) < FLYING_DENSITY && position.y > own.height + FLYING_HEIGHT) {
      return;
    }
    let offset = fract(position.xz) - 0.5;
    let sharesX = share(offset.x);
    let sharesZ = share(offset.y);
    for (var i = 0u; i < 9u; i++) {
      let column = cell.xz + vec2u(i % 3u, i / 3u) - 1u;
      let weight = sharesX[i % 3u] * sharesZ[i / 3u];
      atomicAdd(&sums[columnIndex(column) * SUM_WORDS], u32(round(volume * weight)));
    }
  }
  atomicAdd(&sums[sum + 2u + (particleKind(id.x) & 7u)], u32(volume));
}
`,ff=12,pf=4,mf=40,hf=3,gf=class{device;config;options;sources;columns;cover;settings;#e=new il(ru);#t=new il(iu,8);#n;#r;#i;#a;#o;#s;#c;#l=[0,0];#u=!0;#d;#f=`free`;#p=0;constructor(e,t,n,r){this.device=e,this.config=t,this.options=n,this.sources=r;let{worldSize:i,gridSize:a,cellSize:o}=t,{params:s,particles:c,colliders:l,seabed:u,constants:d,packed:f}=r,{STORAGE:p,UNIFORM:m,COPY_DST:h,COPY_SRC:g}=GPUBufferUsage,_=(t,n,r)=>e.createBuffer({label:t,size:n,usage:r}),v=a[0]*a[2];this.columns=_(`land`,i[0]*i[2]*ff,p|g),this.cover=_(`cover`,v*8,p|g),this.settings=_(`land settings`,ru.size,m|h),this.#n=_(`holds`,this.#t.data.byteLength,m|h),this.#i=_(`land sums`,v*mf,p|h),this.#a=_(`grain count`,4,p|h|g),this.#d=_(`grain tally`,4,GPUBufferUsage.MAP_READ|h),this.#o=_(`measured land`,v*8,p),this.#r=this.#h();let y=[...n.wetness,...Array(8).fill(0)];this.#e.set(0,{reach:n.reach/o,release:n.reach/o+hf*4,blend:n.blend/o,seaLevel:n.seaLevel/o,give:n.give/o,capacity:r.capacity,pavement:n.pavement,edgeLine:n.edgeLine,wetnessLow:y.slice(0,4),wetnessHigh:y.slice(4,8)});let{settings:b,columns:x,cover:S}=this,[C,w,ee,T]=[this.#i,this.#a,this.#o,this.#n],te=[d,vu,ru.wgsl,nf,rf],ne=[Tl,Ed,au,tf],E=(t,n,r)=>N(e,t,[...te,...n],r);this.#s={start:E(`survey land`,[lf],[s,b,this.#r,x]),touch:E(`touch land`,[Tl,Ed,uf],[s,r.restlessness,x,l]),weigh:E(`weigh land`,[Sl(f),...ne,df],[s,b,T,c,x,l,C]),measure:E(`measure land`,[af],[s,x,C,ee]),settle:E(`settle land`,[cf],[s,b,C,ee,x,r.ground,S,r.grid,r.waterGrid,r.restlessness]),remove:E(`remove grains`,[Sl(f,!0),...ne,of],[s,b,T,c,x,l,w]),seed:E(`seed grains`,[Sl(f,!0),bl,sf],[s,b,r.materials,c,x,w])},this.#c=u?E(`draw seabed`,[ef],[s,b,x,u.texture.createView()]):null}get isNew(){return this.#u}get grainCount(){return this.#p}get countBuffer(){return this.#a}update(e,t){this.#f===`copied`&&this.#m();let{cellSize:n,tankOrigin:r}=this.config;t.slice(0,8).forEach(({collider:e,min:t,max:r},i)=>{let a=e=>e.map(e=>e/n);this.#t.set(i,{collider:e,low:a(t),high:a(r)})}),this.device.queue.writeBuffer(this.#n,0,this.#t.data),this.#e.set(0,{focus:[(e[0]-r[0])/n,(e[1]-r[2])/n],holdCount:Math.min(t.length,8)}),this.device.queue.writeBuffer(this.settings,0,this.#e.data)}prepare(e){let{cellSize:t,tankOrigin:n,gridSize:r}=this.config,{seabed:i}=this.sources;if(this.#e.set(0,{nextOrigin:e}),i){let{corner:a,pixel:o,texture:s}=i,c=[a[0]-n[0],a[1]-n[2]],l=(n,i)=>{let a=[e[n*2],e[n*2]+r[n*2]],s=e=>(e*t-c[n])/o,l=Math.min(Math.max(Math.floor(s(a[0])),0),i);return[l,Math.min(Math.max(Math.ceil(s(a[1])),l),i)-l]},[u,d]=[l(0,s.width),l(1,s.height)];this.#l=[u[1],d[1]],this.#e.set(0,{seabedCorner:[c[0]/t,c[1]/t],seabedPixel:o/t,seabedFirst:[u[0],d[0]],seabedSize:this.#l})}this.device.queue.writeBuffer(this.settings,0,this.#e.data)}survey(e){let{worldSize:t,gridSize:n,isWindowed:r}=this.config;e.clearBuffer(this.#i),e.clearBuffer(this.#a),this.#u&&e.clearBuffer(this.sources.particles);let i=n[0]*n[2],a=e.beginComputePass({label:`survey`});this.#u&&=(a.setPipeline(this.#s.start.pipeline.handle),a.setBindGroup(0,this.#s.start.bindings.handle),a.dispatchWorkgroups(Math.ceil(t[0]/8),Math.ceil(t[2]/8)),!1),P(a,this.#s.touch,i/16),P(a,this.#s.weigh,this.sources.capacity),P(a,this.#s.measure,i),P(a,this.#s.settle,i),P(a,this.#s.remove,this.sources.capacity),this.#c&&r&&this.#l[0]*this.#l[1]>0&&(a.setPipeline(this.#c.pipeline.handle),a.setBindGroup(0,this.#c.bindings.handle),a.dispatchWorkgroups(...this.#l.map(e=>Math.ceil(e/8))),this.sources.seabed.changed()),a.end()}seed(e){let t=e.beginComputePass({label:`seed grains`});P(t,this.#s.seed,this.config.gridSize[0]*this.config.gridSize[2]),t.end(),this.#f===`free`&&(e.copyBufferToBuffer(this.#a,0,this.#d,0,4),this.#f=`copied`)}reset(){this.#u=!0}destroy(){for(let e of[this.columns,this.cover,this.settings,this.#n,this.#r,this.#i,this.#a,this.#o,this.#d])e.destroy()}async#m(){this.#f=`reading`;try{await this.#d.mapAsync(GPUMapMode.READ)}catch{return}let[e=0]=new Uint32Array(this.#d.getMappedRange());this.#p=Math.min(e,this.sources.capacity),this.#d.unmap(),this.#f=`free`}#h(){let{worldSize:e,tankOrigin:t,cellSize:n}=this.config,{resolution:r,pointAt:i}=this.options,[a,o]=[0,2].map(t=>Math.ceil(e[t]*n/r)+1),s=new Float32Array(a*o*pf),c=new Uint32Array(s.buffer);for(let e=0;e<o;e++)for(let o=0;o<a;o++){let l=i(t[0]+o*r,t[2]+e*r),u=(e*a+o)*pf;s[u]=l.height/n,s[u+1]=l.bed/n,s[u+2]=l.pavement,c[u+3]=l.material|l.cover<<4|Math.round(l.exposure*255)<<8|!!l.isDry<<16}this.#e.set(0,{surveyCorner:[0,0],surveyPixel:r/n,surveySize:[a,o]});let l=this.device.createBuffer({label:`land survey`,size:s.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return this.device.queue.writeBuffer(l,0,s),l}};function _f(e){let t=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e)?.[1];if(!t)throw new A(`invalid-option`,`"${e}" is not a #rgb or #rrggbb color`);let n=t.length===3?t.replace(/./g,`$&$&`):t,r=e=>{let t=parseInt(n.slice(e,e+2),16)/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4};return[r(0),r(2),r(4)]}var vf={sand:{density:1600,friction:34,cohesion:0,dampCohesion:900,brittleness:12,healing:.5,viscosity:0,springiness:0,wetness:0,color:`#d9b77e`,variation:.3,grainSize:.004},dampSand:{density:1750,friction:36,cohesion:300,dampCohesion:900,brittleness:8,healing:1,viscosity:0,springiness:0,wetness:.35,color:`#d9b77e`,variation:.26,grainSize:.004},gravel:{density:1700,friction:42,cohesion:0,dampCohesion:0,brittleness:20,healing:0,viscosity:0,springiness:0,wetness:0,color:`#8d8a85`,variation:.6,grainSize:.014},dirt:{density:1350,friction:33,cohesion:350,dampCohesion:1100,brittleness:6,healing:.5,viscosity:0,springiness:0,wetness:.1,color:`#6f4e34`,variation:.5,grainSize:.007},clay:{density:1800,friction:18,cohesion:2500,dampCohesion:1500,brittleness:.8,healing:3,viscosity:.002,springiness:0,wetness:.25,color:`#b56f4a`,variation:.1,grainSize:.005},mud:{density:1700,friction:6,cohesion:60,dampCohesion:60,brittleness:0,healing:5,viscosity:.008,springiness:0,wetness:.8,color:`#7d6148`,variation:.12,grainSize:.005},snow:{density:350,friction:32,cohesion:450,dampCohesion:700,brittleness:3,healing:2,viscosity:0,springiness:0,wetness:0,color:`#cfd6de`,variation:.07,grainSize:.004}},yf=1e3,bf=.4,xf=.1,Sf=`// WGSL has no floating point atomics, so particles add to the grid in fixed point.\r
// This scale keeps rounding error near 1e-7 and overflows only past the mass of 500 water\r
// particles in one cell.\r
const FIXED_POINT_SCALE = 4194304.0;\r
\r
struct AccumulatorCell {\r
  momentumX: atomic<i32>,\r
  momentumY: atomic<i32>,\r
  momentumZ: atomic<i32>,\r
  mass: atomic<i32>,\r
}\r
\r
fn toFixed(value: f32) -> i32 {\r
  return i32(round(value * FIXED_POINT_SCALE));\r
}\r
\r
fn fromFixed(value: i32) -> f32 {\r
  return f32(value) / FIXED_POINT_SCALE;\r
}\r
`,Cf=`// Speed of a belt that runs around a solid, like the track of a digger, where its surface faces
// \`normal\`. Forwards means that the solid drives towards its own x axis.
fn beltVelocity(speed: f32, rotation: vec4f, normal: vec3f) -> vec3f {
  return -speed * cross(rotate(rotation, vec3f(0.0, 0.0, 1.0)), normal);
}
`,wf=`// Copies the solids of the water engine to where the grains look for theirs. Runs before each substep
// of the grains, of which there can be several in one of the water.

// Of the water. In cells, and in its own longer substeps.
@group(0) @binding(0) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;
// What each one is for the grains. See \`BORROWED_AS\` in granular-simulation.ts.
@group(0) @binding(1) var<storage, read> roles: array<u32, MAX_COLLIDERS>;
@group(0) @binding(2) var<storage, read_write> grainColliders: array<GrainCollider>;
// Poses for the models that move with them.
@group(0) @binding(3) var<storage, read_write> bodies: array<Body>;
@group(0) @binding(4) var<storage, read_write> turn: u32;
@group(0) @binding(5) var<uniform> params: SimulationParams;

// Substeps of the grains in one of the water.
override steps: u32 = 1;

@compute @workgroup_size(1)
fn main() {
  let done = f32(turn) / f32(steps);
  turn = (turn + 1u) % steps;
  let pace = 1.0 / f32(steps);
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
    let own = FIRST_BORROWED + i;
    let role = roles[i];
    let collider = loadCollider(i);
    let center = collider.center + params.borrowedShift + collider.velocity * done;
    bodies[MAX_BODIES + i].position = center;
    bodies[MAX_BODIES + i].rotation = collider.rotation;
    bodies[MAX_BODIES + i].velocity = collider.velocity * pace;
    bodies[MAX_BODIES + i].lift = collider.lift;
    grainColliders[own].shape = select(role, collider.shape, role == ROLE_SAME);
    grainColliders[own].center = center;
    grainColliders[own].extent = collider.extent;
    grainColliders[own].radius = collider.radius;
    grainColliders[own].velocity = collider.velocity * pace;
    grainColliders[own].inverseMass = collider.inverseMass;
    grainColliders[own].angularVelocity = collider.angularVelocity * pace;
    grainColliders[own].rotation = collider.rotation;
  }
}
`,Tf=`// Water and grains push each other. Runs between the grid update and the particle update of both
// engines, whose grids line up node by node.
//
// Follows the mixture idea of Tampubolon et al. (2017): two materials in the same place, each with
// its own velocity, joined by drag.

@group(0) @binding(0) var<uniform> params: SimulationParams;
// Both grids hold velocity in xyz and mass in w.
@group(0) @binding(1) var<storage, read_write> waterGrid: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> grid: array<vec4f>;
@group(0) @binding(3) var<storage, read_write> moisture: array<f32>;
@group(0) @binding(4) var<storage, read> blockStates: array<u32>;
@group(0) @binding(5) var<storage, read_write> restlessness: array<atomic<u32>>;
@group(0) @binding(6) var<storage, read> ground: array<vec2f>;
@group(0) @binding(7) var<storage, read> activeBlocks: array<u32>;

// Substeps of the grains in one of the water. Each engine measures speed in its own.
override steps: f32 = 1.0;
// The last of these. Only then does all of the water have its turn, and else just what is around
// grains that are awake.
override isLast: bool = true;

// Mass of a solid grain relative to water, without the air around it.
const GRAIN_DENSITY = 2.65;
const MOST_SOLID = 0.65;
// Share of solid in a resting bed, where \`params.drag\` holds.
const PACKED = 0.6;

// \`cell\` is where it is stored, which is the same in both grids.
fn couple(cell: vec3u) {
  let index = cell.x + params.gridSize.x * (cell.y + params.gridSize.y * cell.z);
  var water = waterGrid[index];
  let wet = min(water.w / PARTICLES_PER_CELL, 1.0);
  moisture[index] = wet;
  if (water.w <= 1e-4) {
    return;
  }
  if (f32(cell.y) + 0.5 < ground[cell.x + params.gridSize.x * cell.z].x) {
    if (isLast) {
      waterGrid[index] = vec4f(0.0, 0.0, 0.0, water.w / (1.0 - MOST_SOLID));
    }
    return;
  }
  var grains = grid[index];
  if (grains.w <= 1e-4) {
    return;
  }

  let solid = min(grains.w / (PARTICLES_PER_CELL * GRAIN_DENSITY), MOST_SOLID);
  // Water squeezes slowly through a bed but hardly notices a few loose grains. Without this, the
  // thin edge of a bed would stop the water that runs over it.
  let drag = params.drag * pow(solid / PACKED, 3.0);
  let block = blockIndex(cell / BLOCK_SIZE);
  if (blockStates[block] == ASLEEP) {
    if (!isLast) {
      return;
    }
    // A resting bed holds the water back and takes no notice, until the flow is strong enough.
    if (length(water.xyz) > params.erosionSpeed) {
      atomicMax(&restlessness[block], params.sleepDelay);
    }
    water = vec4f(water.xyz * exp(-drag * steps), water.w);
  } else {
    water = vec4f(water.xyz / steps, water.w);
    // Grains lose the weight of the water they displace, and the water carries it instead.
    let lift = -params.gravity * solid * PARTICLES_PER_CELL * min(wet / (1.0 - solid), 1.0);
    grains += vec4f(lift / max(grains.w, 0.1), 0.0);
    water -= vec4f(lift / max(water.w, 0.1), 0.0);

    let sharedMass = grains.w * water.w / (grains.w + water.w);
    let exchange = (water.xyz - grains.xyz) * sharedMass * (1.0 - exp(-drag));
    grains += vec4f(exchange / grains.w, 0.0);
    water -= vec4f(exchange / water.w, 0.0);
    grid[index] = grains;
    water = vec4f(water.xyz * steps, water.w);
  }
  // The water solver measures its density here. Telling it that there is less room between the
  // grains makes the level rise when they fall in, and keeps water from hiding inside the bed.
  waterGrid[index] = vec4f(water.xyz, select(water.w, water.w / (1.0 - solid), isLast));
}

@compute @workgroup_size(4, 4, 4)
fn main(
  @builtin(workgroup_id) group: vec3u,
  @builtin(local_invocation_id) local: vec3u,
) {
  var block = group.x;
  if (!isLast) {
    block = activeBlocks[block];
  }
  let blocks = params.blockCount;
  let corner = vec3u(block % blocks.x, (block / blocks.x) % blocks.y, block / (blocks.x * blocks.y));
  let cell = corner * BLOCK_SIZE + local;
  if (all(cell < params.gridSize)) {
    couple(cell);
  }
}
`,Ef=`// After the window moved: what is stored for the blocks that it left behind is not about the ones that
// came in. Those get a moment in which their material adds its mass to the grid without moving, and
// then sleep on.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> restlessness: array<u32>;
@group(0) @binding(2) var<storage, read_write> grid: array<vec4f>;
@group(0) @binding(3) var<storage, read_write> moisture: array<f32>;

@compute @workgroup_size(4, 4, 4)
fn main(
  @builtin(workgroup_id) group: vec3u,
  @builtin(local_invocation_id) local: vec3u,
  @builtin(local_invocation_index) index: u32,
) {
  let blocks = params.blockCount;
  let block = vec3u(
    group.x % blocks.x,
    (group.x / blocks.x) % blocks.y,
    group.x / (blocks.x * blocks.y),
  );
  // Those along the edge never move, see sleep-blocks.wgsl, so they start over too.
  if (blocksToEdge(block, params.previousOrigin) >= 1 &&
    blocksToEdge(block, params.windowOrigin) >= 1) {
    return;
  }
  let cell = block * BLOCK_SIZE + local;
  if (all(cell < params.gridSize)) {
    let stored = cell.x + params.gridSize.x * (cell.y + params.gridSize.y * cell.z);
    grid[stored] = vec4f(0.0);
    moisture[stored] = 0.0;
  }
  if (index == 0u) {
    restlessness[group.x] = ENTERING * 2u;
  }
}
`,ep=`// Sleep, part 1: blocks calm down by themselves, and anything that pushes them wakes them up.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> restlessness: array<atomic<u32>>;
@group(0) @binding(2) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;
@group(0) @binding(3) var<storage, read> attachments: array<Attachment, MAX_COLLIDERS>;
@group(0) @binding(4) var<storage, read> grid: array<vec4f>;

// The grid also remembers the mass of grains that sleep.
fn hasGrains(corner: vec3u) -> bool {
  for (var i = 0u; i < BLOCK_SIZE * BLOCK_SIZE * BLOCK_SIZE; i++) {
    let place = vec3u(i % BLOCK_SIZE, (i / BLOCK_SIZE) % BLOCK_SIZE, i / (BLOCK_SIZE * BLOCK_SIZE));
    let cell = corner + place;
    if (all(cell < params.gridSize) &&
      grid[cell.x + params.gridSize.x * (cell.y + params.gridSize.y * cell.z)].w > 0.0) {
      return true;
    }
  }
  return false;
}

fn isDisturbed(center: vec3f) -> bool {
  let reach = f32(BLOCK_SIZE);
  if (params.stirStrength > 0.0) {
    let offset = center - params.stirOrigin;
    let fromRay = offset - params.stirDirection * dot(offset, params.stirDirection);
    if (length(fromRay) < params.stirRadius + reach) {
      return true;
    }
  }
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
    if (colliders[i].shape == SHAPE_NONE) {
      continue;
    }
    let collider = loadCollider(i);
    let isMoving = collider.inverseMass > 0.0 || any(collider.velocity != vec3f(0.0)) ||
      any(collider.angularVelocity != vec3f(0.0)) ||
      // Sleeping grains push on nothing, which would read as no load.
      attachments[i].measured == 1u;
    if (isMoving && colliderSurface(collider, center).distance < reach) {
      return true;
    }
  }
  return false;
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let count = params.blockCount;
  if (id.x >= arrayLength(&restlessness)) {
    return;
  }
  let block = vec3u(id.x % count.x, (id.x / count.x) % count.y, id.x / (count.x * count.y));
  let center = vec3f(cellStoredAt(block * BLOCK_SIZE)) + 0.5 * f32(BLOCK_SIZE);
  let before = atomicLoad(&restlessness[id.x]);
  let left = before & RESTLESS;
  let entering = (before / ENTERING) & 3u;
  // A hull reaches into many blocks that hold nothing but water.
  let isTouched = isDisturbed(center) && hasGrains(block * BLOCK_SIZE);
  let touch = select(0u, TOUCHED, isTouched);
  atomicStore(&restlessness[id.x], (max(left, 1u) - 1u) | ((max(entering, 1u) - 1u) * ENTERING) | touch);
}
`,tp=`// Step 4 of 4: particles read the new velocity back from the grid, move, and yield where the load
// is more than friction can hold.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> particles: array<StoredParticle>;
@group(0) @binding(2) var<storage, read> grid: array<vec4f>;
@group(0) @binding(3) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;
@group(0) @binding(4) var<storage, read> blockStates: array<u32>;
@group(0) @binding(5) var<storage, read> ground: array<vec2f>;
// Water around each node, from 0 to 1.
@group(0) @binding(6) var<storage, read> moisture: array<f32>;
@group(0) @binding(7) var<uniform> materials: array<Material, MAX_MATERIALS>;
// Checks left until each block falls asleep.
@group(0) @binding(8) var<storage, read_write> restlessness: array<atomic<u32>>;
@group(0) @binding(9) var<storage, read> activeGroups: array<u32>;

// Without the list, all particles have their turn.
override usesList: bool = false;

const WALL_MARGIN = 0.001;
const MAX_LOOSENESS = 0.7;
// Share per substep of the drift between strain and measured density that is taken back.
const DENSITY_CORRECTION = 0.01;
// Log density where grains clearly overlap. Past the second value it is a heavier material nearby.
const OVERLAP = vec2f(0.2, 0.5);
// Largest stretch that cohesion holds. More would let grains hang in the air.
const MAX_STRETCH = 0.04;
// How much faster stress fades than it built up, when bent material without springiness lets go.
const REBOUND_LOSS = 4.0;
// Share of its change of speed that firm material without springiness loses.
const FIRM_DAMPING = 0.4;
// Share of a grain's water that arrives per substep.
const SOAKING = 0.05;

// Damp grains stick together best. Soaked ones hardly do.
fn tensionLimit(material: Material, wetness: f32, bond: f32) -> f32 {
  let damp = mix(material.tension, material.dampTension, smoothstep(0.0, 0.3, wetness));
  return bond * damp * (1.0 - 0.85 * smoothstep(0.6, 1.0, wetness));
}

// Share of its resting density from which material under water counts as a bed. Its topmost grains
// measure little, with nothing above them.
const PACKED_BED = 0.2;
// How many times faster than \`sleepSpeed\` such a bed may also move and still fall asleep.
const ROCKING = 5.0;

// Drucker-Prager plasticity after Klar et al. (2016). They need the singular values of the
// deformation. Steps are small enough here to follow the strain tensor itself, which is cheaper.
fn deform(particle: ptr<function, Particle>, material: Material) {
  let gradX = (*particle).affineX;
  let gradY = (*particle).affineY;
  let gradZ = (*particle).affineZ;
  let d = (*particle).strain;
  let s = (*particle).shear;

  // Turn the strain with the material: W e - e W, where W is the spin.
  let wxy = 0.5 * (gradY.x - gradX.y);
  let wxz = 0.5 * (gradZ.x - gradX.z);
  let wyz = 0.5 * (gradZ.y - gradY.z);
  var diagonal = d + vec3f(gradX.x, gradY.y, gradZ.z) + 2.0 * vec3f(
    wxy * s.x + wxz * s.y,
    -wxy * s.x + wyz * s.z,
    -wxz * s.y - wyz * s.z,
  );
  var shear = s + 0.5 * vec3f(gradY.x + gradX.y, gradZ.x + gradX.z, gradZ.y + gradY.z) + vec3f(
    wxy * (d.y - d.x) + wxz * s.z + wyz * s.y,
    wxz * (d.z - d.x) + wxy * s.z - wyz * s.x,
    wyz * (d.z - d.y) - wxy * s.y - wxz * s.x,
  );

  // Grains that drifted apart have to close the gap before they push again.
  let crowding = log(max((*particle).density, 0.05));
  let gap = max(-crowding, 0.0);
  var looseness = (*particle).looseness;
  looseness -= DENSITY_CORRECTION * max(looseness - gap, 0.0);
  let trace = dot(diagonal, vec3f(1.0));
  var volume = trace + looseness;
  if (crowding > OVERLAP.x && crowding < OVERLAP.y) {
    volume -= DENSITY_CORRECTION * max(crowding - OVERLAP.x + volume, 0.0);
  }

  var bond = (*particle).bond;
  let limit = tensionLimit(material, (*particle).wetness, bond);
  // Cohesion counts in full against sliding, but holds only a little against pulling apart.
  let stretch = min(limit, MAX_STRETCH);
  looseness = clamp(volume - stretch, 0.0, MAX_LOOSENESS);
  bond *= exp(-material.brittleness * looseness);
  volume = min(volume, stretch);

  var deviator = diagonal - trace / 3.0;
  var size = sqrt(dot(deviator, deviator) + 2.0 * dot(shear, shear));
  // Real ground stays bent. The solver's is far too soft, so it would swing back like jelly.
  let earlier = d - dot(d, vec3f(1.0)) / 3.0;
  let released = sqrt(dot(earlier, earlier) + 2.0 * dot(s, s)) - size;
  if (released > 0.0) {
    let loss = REBOUND_LOSS * (1.0 - material.springiness) * released;
    let kept = max(1.0 - loss / max(size, 1e-9), 0.0);
    deviator *= kept;
    shear *= kept;
    size *= kept;
  }
  let contact = 1.0 - smoothstep(0.0, 0.3, looseness);
  let allowed = material.frictionSlope * (limit - volume) * contact;
  if (size > allowed) {
    // Sliding: friction holds what it can and the rest becomes flow.
    deviator *= allowed / size;
    shear *= allowed / size;
    bond *= exp(-material.brittleness * (size - allowed));
  }
  bond += (1.0 - bond) * material.healing * select(0.0, 1.0, volume < 0.0);
  (*particle).looseness = looseness;
  (*particle).strain = deviator + volume / 3.0;
  (*particle).shear = shear;
  (*particle).bond = bond;
}

// Takes the swing out of lumps that hold together, at any size of lump. Viscosity strong enough for
// that would need far shorter steps. Free fall and steady motion are left alone.
fn settle(particle: ptr<function, Particle>, material: Material, change: vec3f) {
  let strain = (*particle).strain;
  let shear = (*particle).shear;
  let load = sqrt(dot(strain, strain) + 2.0 * dot(shear, shear));
  let hold = tensionLimit(material, (*particle).wetness, (*particle).bond);
  let firmness = smoothstep(0.0, 0.03, hold) * smoothstep(0.0, 0.005, load);
  let push = min(length(change), length(change - params.gravity));
  let loss = FIRM_DAMPING * (1.0 - material.springiness) * firmness * push;
  let kept = 1.0 - min(loss / max(length((*particle).velocity), 1e-9), 1.0);
  (*particle).velocity *= kept;
  (*particle).affineX *= kept;
  (*particle).affineY *= kept;
  (*particle).affineZ *= kept;
}

// Cells.
const WALL_HEIGHT = 1.5;

fn groundAt(position: vec3f) -> f32 {
  let last = vec2f(params.worldSize.xz) - 1.0;
  let p = clamp(position.xz - 0.5, vec2f(0.0), last);
  let low = vec2u(p);
  let high = min(low + 1u, vec2u(last));
  let f = p - vec2f(low);
  var heights = vec4f(
    ground[columnIndex(low)].x,
    ground[columnIndex(vec2u(high.x, low.y))].x,
    ground[columnIndex(vec2u(low.x, high.y))].x,
    ground[columnIndex(high)].x,
  );
  if (LIVING) {
    // Firm ground can stand next to loose ground like a wall, which nothing slides up.
    let own = ground[columnIndex(cellAt(position).xz)].x;
    heights = select(heights, vec4f(own), heights > vec4f(own + WALL_HEIGHT));
  }
  return mix(mix(heights.x, heights.y, f.x), mix(heights.z, heights.w, f.x), f.y);
}

// Cells from a wall up to which its nodes are among those that a grain reads.
const WALL_REACH = 2.0;

// The slot of the nth collider. Slots in use start at two places.
fn colliderSlot(n: u32) -> u32 {
  return select(n, n - params.ownColliders + FIRST_BORROWED, n >= params.ownColliders);
}

struct ThinWall {
  collider: u32,
  // Away from the wall, on the side of the grain.
  normal: vec3f,
}

// The nearest bucket or container, or MAX_COLLIDERS for none.
fn wallAt(position: vec3f) -> ThinWall {
  var wall = ThinWall(MAX_COLLIDERS, vec3f(0.0));
  var nearest = WALL_REACH;
  for (var n = 0u; n < params.ownColliders + params.borrowedColliders; n++) {
    let i = colliderSlot(n);
    let shape = colliders[i].shape;
    if (shape != SHAPE_BUCKET && shape != SHAPE_CONTAINER) {
      continue;
    }
    if (distance(position, colliders[i].center) > colliders[i].radius + WALL_REACH) {
      continue;
    }
    let surface = colliderSurface(loadCollider(i), position);
    if (surface.distance < nearest) {
      nearest = surface.distance;
      wall = ThinWall(i, surface.normal);
    }
  }
  return wall;
}

struct Motion {
  velocity: vec3f,
  affine: mat3x3f,
}

// What the grid says without the nodes in a wall that hold the material on its other side. Otherwise
// a bucket would carry along the soil below it. Those nodes count as moving like the rest.
fn motionBeside(wall: ThinWall, kernel: Kernel, position: vec3f, free: vec3f) -> Motion {
  let collider = loadCollider(wall.collider);
  let base = vec3f(kernel.base) + 0.5;
  var velocity = vec3f(0.0);
  var affine = mat3x3f();
  var share = 0.0;
  var lever = vec3f(0.0);
  for (var i = 0; i < 27; i++) {
    let place = vec3i(i % 3, (i / 3) % 3, i / 9);
    let weight = kernel.weights[place.x].x * kernel.weights[place.y].y * kernel.weights[place.z].z;
    let toNode = vec3f(place - 1) - kernel.fraction;
    let surface = colliderSurface(collider, base + vec3f(place));
    if (surface.distance < 0.0 && dot(surface.normal, wall.normal) < 0.0) {
      lever += weight * toNode;
      continue;
    }
    let node = nodeAt(kernel.base + place);
    let weighted = grid[node.index].xyz * node.mirror * weight;
    velocity += weighted;
    affine += mat3x3f(weighted * toNode.x, weighted * toNode.y, weighted * toNode.z);
    share += weight;
  }
  velocity = select(free, velocity / max(share, 1e-6), share > 0.02);
  affine += mat3x3f(velocity * lever.x, velocity * lever.y, velocity * lever.z);
  return Motion(velocity, affine);
}

@compute @workgroup_size(64)
fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) local: u32) {
  var index = group.x;
  if (usesList) {
    index = activeGroups[index];
  }
  index = index * 64u + local;
  if (index >= params.particleCount) {
    return;
  }
  let cell = cellAt(particlePosition(index));
  let block = blockOf(cell);
  if (blockStates[block] != AWAKE || !isCovered(cell)) {
    return;
  }
  var particle = loadParticle(index);
  let material = materials[particle.kind & 15u];
  let kernel = kernelAt(particle.position);

  var velocity = vec3f(0.0);
  var affine = mat3x3f();
  var mass = 0.0;
  var water = 0.0;
  for (var z = 0; z < 3; z++) {
    for (var y = 0; y < 3; y++) {
      for (var x = 0; x < 3; x++) {
        let weight = kernel.weights[x].x * kernel.weights[y].y * kernel.weights[z].z;
        let toNode = vec3f(vec3i(x, y, z) - 1) - kernel.fraction;
        let node = nodeAt(kernel.base + vec3i(x, y, z));
        let value = grid[node.index];
        let weighted = value.xyz * node.mirror * weight;
        velocity += weighted;
        affine += mat3x3f(weighted * toNode.x, weighted * toNode.y, weighted * toNode.z);
        mass += value.w * weight;
        water += moisture[node.index] * weight;
      }
    }
  }
  let oldVelocity = particle.velocity;
  let wall = wallAt(particle.position);
  if (wall.collider < MAX_COLLIDERS) {
    let motion = motionBeside(wall, kernel, particle.position, oldVelocity + params.gravity);
    velocity = motion.velocity;
    affine = motion.affine;
  }
  affine *= 4.0;
  particle.velocity = velocity;
  particle.affineX = affine[0];
  particle.affineY = affine[1];
  particle.affineZ = affine[2];
  particle.density = mass / (PARTICLES_PER_CELL * material.density);
  let soaked = min(water, 1.0);
  // Passing waves rock a bed under water without taking it anywhere. A flow that does wakes it up.
  let isBed = particle.density > PACKED_BED;
  let restingSpeed = params.sleepSpeed * select(1.0, 1.0 + ROCKING * soaked, isBed);
  if (length(velocity) > restingSpeed) {
    let restless = atomicLoad(&restlessness[block]);
    if ((restless & RESTLESS) < params.sleepDelay) {
      atomicStore(&restlessness[block], (restless & TOUCHED) | params.sleepDelay);
    }
  }
  particle.wetness = max(
    particle.wetness * (1.0 - params.drying),
    mix(particle.wetness, soaked, SOAKING),
  );
  deform(&particle, material);
  settle(&particle, material, velocity - oldVelocity);

  var position = particle.position + velocity;
  for (var n = 0u; n < params.ownColliders + params.borrowedColliders; n++) {
    let i = colliderSlot(n);
    // Loading a whole collider costs more than this, and most are far away.
    if (colliders[i].shape == SHAPE_NONE ||
      distance(position, colliders[i].center) > colliders[i].radius) {
      continue;
    }
    let surface = colliderSurface(loadCollider(i), position);
    position -= surface.normal * min(surface.distance, 0.0);
  }
  if (params.isLooped == 1) {
    let width = f32(params.gridSize.x);
    position.x -= width * floor(position.x / width);
  }
  if (LIVING && ground[columnIndex(cellAt(position).xz)].x > position.y + WALL_HEIGHT) {
    position = vec3f(particle.position.x, position.y, particle.position.z);
  }
  position.y = max(position.y, groundAt(position));
  particle.position = clamp(position, vec3f(WALL_MARGIN), vec3f(params.worldSize) - WALL_MARGIN);
  storeParticle(index, particle);
}
`,np=`// Quadratic B-spline kernel over the 3x3x3 nodes around a particle. Nodes sit at cell centres.\r
\r
struct Kernel {\r
  // Lowest of the 27 nodes.\r
  base: vec3i,\r
  // From the particle's cell centre to the particle.\r
  fraction: vec3f,\r
  weights: array<vec3f, 3>,\r
}\r
\r
fn kernelAt(position: vec3f) -> Kernel {\r
  let cell = floor(position);\r
  let f = position - cell - 0.5;\r
  return Kernel(\r
    vec3i(cell) - 1,\r
    f,\r
    array(0.5 * (0.5 - f) * (0.5 - f), 0.75 - f * f, 0.5 * (0.5 + f) * (0.5 + f)),\r
  );\r
}\r
\r
struct Node {\r
  index: u32,\r
  // Multiply velocities by this when writing to or reading from the node.\r
  mirror: vec3f,\r
}\r
\r
// Tank walls are mirrors: a node outside the grid stands for its reflection inside, with the\r
// velocity through the wall reversed. Flow through the wall cancels out exactly, and material next\r
// to it sees the density it would see in the open. A rough floor reverses the whole velocity, which\r
// also cancels the flow along it. A looped tank has no walls along x, so nodes past one end are the\r
// ones at the other end.\r
fn nodeAt(requested: vec3i) -> Node {\r
  let size = vec3i(params.worldSize);\r
  var cell = requested;\r
  if (params.isLooped == 1) {\r
    cell.x = (cell.x + size.x) % size.x;\r
  }\r
  let below = cell < vec3i(0);\r
  let above = cell >= size;\r
  let inside = vec3u(select(select(cell, -1 - cell, below), 2 * size - 1 - cell, above));\r
  let sticks = params.isFloorRough == 1 && below.y;\r
  return Node(\r
    cellIndex(inside),\r
    select(select(vec3f(1.0), vec3f(-1.0), below | above), vec3f(-1.0), sticks),\r
  );\r
}\r
`,rp=`// Step 3b of 4: machines made of several solids. All forces on the parts add up on the body. It
// moves, stands on the solid ground, and takes its parts along.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> colliders: array<Collider, MAX_COLLIDERS>;
@group(0) @binding(2) var<storage, read_write> reactions: array<Reaction, MAX_COLLIDERS>;
@group(0) @binding(3) var<storage, read_write> attachments: array<Attachment, MAX_COLLIDERS>;
@group(0) @binding(4) var<storage, read_write> bodies: array<Body, MAX_BODIES>;
// What most parts stand on, and in x of the other one the firm ground below what can be dug.
@group(0) @binding(5) var<storage, read> ground: array<vec2f>;
@group(0) @binding(6) var<storage, read> firmGround: array<vec2f>;

// Seconds over which the loads that are read back are averaged.
const LOAD_SECONDS = 0.05;
const CONTACT_ROUNDS = 3;
// Share per substep of an overlap with the ground that is pushed out, and the most of it in cells.
const PUSH_OUT = 0.1;
const MAX_PUSH_OUT = 0.03;
const GROUND_FRICTION = 0.8;
// Cells and radians per substep.
const MAX_BODY_SPEED = 0.4;
const MAX_BODY_SPIN = 0.05;
// How far from its origin a body touches the ground, in metres.
const BODY_REACH = 2.5;

// Share per substep of what a guided body is off its way that it catches up.
const CATCH_UP = 0.08;

// Motion of the body, at its centre of mass. That of a guided one is at its origin.
var<private> center: vec3f;
var<private> velocity: vec3f;
var<private> spin: vec3f;
var<private> orientation: vec4f;
// Speeds that each part has within the body, in world directions.
var<private> partVelocity: array<vec3f, MAX_COLLIDERS>;
var<private> partSpin: array<vec3f, MAX_COLLIDERS>;
// Slots of the solids that this body is made of.
var<private> parts: array<u32, MAX_COLLIDERS>;
var<private> partCount: u32;
var<private> forces: array<vec3f, MAX_COLLIDERS>;
var<private> torques: array<vec3f, MAX_COLLIDERS>;

fn multiply(a: vec4f, b: vec4f) -> vec4f {
  return vec4f(a.w * b.xyz + b.w * a.xyz + cross(a.xyz, b.xyz), a.w * b.w - dot(a.xyz, b.xyz));
}

fn turn(rotation: vec4f, by: vec3f) -> vec4f {
  return normalize(rotation + 0.5 * multiply(vec4f(by, 0.0), rotation));
}

fn applyInverseInertia(body: u32, torque: vec3f) -> vec3f {
  let own = unrotate(orientation, torque);
  return rotate(orientation, bodies[body].inverseInertia * own);
}

fn heightOf(column: vec2u, digs: bool) -> f32 {
  let index = columnIndex(column);
  return select(ground[index][BODY_GROUND], firmGround[index].x, digs);
}

fn groundAt(position: vec3f, digs: bool) -> f32 {
  let last = vec2f(params.worldSize.xz) - 1.0;
  let p = clamp(position.xz - 0.5, vec2f(0.0), last);
  let low = vec2u(p);
  let high = min(low + 1u, vec2u(last));
  let f = p - vec2f(low);
  return mix(
    mix(heightOf(low, digs), heightOf(vec2u(high.x, low.y), digs), f.x),
    mix(heightOf(vec2u(low.x, high.y), digs), heightOf(high, digs), f.x),
    f.y,
  );
}

fn groundNormal(point: vec3f, digs: bool) -> vec3f {
  var rise = vec2f(0.0);
  for (var side = 0u; side < 4u; side++) {
    let axis = side / 2u;
    let sign = select(-1.0, 1.0, (side & 1u) == 0u);
    var step = vec3f(0.0);
    step[axis * 2u] = sign;
    rise[axis] += sign * groundAt(point - step, digs);
  }
  return normalize(vec3f(rise.x, 2.0, rise.y));
}

// Stops one point of a part at a surface that does not move, with friction.
fn stopAt(body: u32, part: u32, point: vec3f, normal: vec3f, depth: f32) {
  if (depth <= 0.0) {
    return;
  }
  let arm = point - center;
  let partCenter = colliders[part].center;
  let surface = beltVelocity(attachments[part].belt, colliders[part].rotation, -normal);
  let moving = velocity + cross(spin, arm) + partVelocity[part] +
    cross(partSpin[part], point - partCenter) + surface;
  let inverseMass = bodies[body].inverseMass;

  let across = cross(arm, normal);
  let give = inverseMass + dot(across, applyInverseInertia(body, across));
  let wanted = min(depth * PUSH_OUT, MAX_PUSH_OUT);
  let push = max(wanted - dot(moving, normal), 0.0) / give;
  var impulse = normal * push;

  let along = moving - normal * dot(moving, normal);
  let speed = length(along);
  if (speed > 1e-7) {
    let direction = along / speed;
    let lever = cross(arm, direction);
    let giveAlong = inverseMass + dot(lever, applyInverseInertia(body, lever));
    impulse -= direction * min(speed / giveAlong, GROUND_FRICTION * push);
  }
  velocity += impulse * inverseMass;
  spin += applyInverseInertia(body, cross(arm, impulse));
  forces[part] += impulse;
  torques[part] += cross(point - partCenter, impulse);
}

// The solid ground below the grains, and the walls of the tank.
fn standOnGround(body: u32, part: u32) {
  let middle = colliders[part].center;
  let digs = attachments[part].digs > 0.0;
  let radius = colliders[part].radius;
  let size = vec3f(params.worldSize);
  let isNearWall = any(middle.xz - radius < vec2f(0.0)) || any(middle.xz + radius > size.xz);
  // Slopes can be higher next to the middle than below it.
  if (!isNearWall && middle.y - 2.5 * radius > groundAt(middle, digs)) {
    return;
  }
  var extent = colliders[part].extent;
  if (colliders[part].shape == SHAPE_TRACK) {
    // Where its flat part ends.
    extent.x -= 0.8 * extent.y;
  }
  for (var corner = 0u; corner < 8u; corner++) {
    let side = vec3f(vec3u(corner & 1u, (corner >> 1u) & 1u, corner >> 2u)) * 2.0 - 1.0;
    let point = middle + rotate(colliders[part].rotation, side * extent);
    // First the ground, then the four walls. One call for all of them, because compilers paste the
    // function in at every call, and some then take many seconds.
    for (var surface = 0u; surface < select(1u, 5u, isNearWall); surface++) {
      var normal = vec3f(0.0);
      var depth = 0.0;
      if (surface == 0u) {
        let height = groundAt(point, digs);
        if (point.y >= height) {
          continue;
        }
        normal = groundNormal(point, digs);
        depth = (height - point.y) * normal.y;
      } else {
        let axis = ((surface - 1u) / 2u) * 2u;
        let isLow = (surface & 1u) == 1u;
        normal[axis] = select(-1.0, 1.0, isLow);
        depth = select(point[axis] - size[axis], -point[axis], isLow);
      }
      stopAt(body, part, point, normal, depth);
    }
  }
}

// Moves a part towards where it should be. Without a frame of catching up at the end, a late frame
// would make it jump.
fn advancePart(index: u32) {
  let offset = attachments[index].offset - attachments[index].heldOffset;
  let distance = length(offset);
  let moved = min(max(attachments[index].moveRate, 0.2 * distance), distance);
  let step = select(vec3f(0.0), offset / max(distance, 1e-9) * moved, distance > 1e-6);

  let held = attachments[index].heldRotation;
  var difference = multiply(attachments[index].rotation, vec4f(-held.xyz, held.w));
  difference *= select(-1.0, 1.0, difference.w >= 0.0);
  let sine = length(difference.xyz);
  let angle = 2.0 * atan2(sine, difference.w);
  let turned = min(max(attachments[index].turnRate, 0.2 * angle), angle);
  let around = select(vec3f(0.0), difference.xyz / max(sine, 1e-9) * turned, angle > 1e-6);

  attachments[index].heldOffset += step;
  attachments[index].heldRotation = turn(held, around);
  partVelocity[index] = rotate(orientation, step);
  partSpin[index] = rotate(orientation, around);
}

// Holds a body in place while it is parked or the window is elsewhere.
fn freezeBody(body: u32) {
  bodies[body].velocity = vec3f(0.0);
  bodies[body].spin = vec3f(0.0);
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
    if (attachments[i].body == body + 1u) {
      colliders[i].velocity = vec3f(0.0);
      colliders[i].angularVelocity = vec3f(0.0);
    }
  }
}

// Whether the grid covers a body and everything around it that could hold it up.
fn isBodyCovered(position: vec3f) -> bool {
  let margin = vec3f(f32(2u * BLOCK_SIZE) + BODY_REACH / params.cellSize, 0.0, 0.0);
  return isCovered(cellAt(position - margin)) && isCovered(cellAt(position + margin)) &&
    isCovered(cellAt(position - margin.yyx)) && isCovered(cellAt(position + margin.yyx));
}

fn moveBody(body: u32) {
  let massOffset = bodies[body].centerOfMass;
  orientation = bodies[body].rotation;
  center = bodies[body].position + rotate(orientation, massOffset);
  velocity = bodies[body].velocity;
  spin = bodies[body].spin;

  var force = bodies[body].push;
  var torque = bodies[body].twist;
  for (var n = 0u; n < partCount; n++) {
    let i = parts[n];
    force += forces[i];
    torque += torques[i] + cross(colliders[i].center - center, forces[i]);
    advancePart(i);
  }
  velocity += force * bodies[body].inverseMass + params.gravity;
  spin += applyInverseInertia(body, torque);

  for (var round = 0; round < CONTACT_ROUNDS; round++) {
    for (var n = 0u; n < partCount; n++) {
      let i = parts[n];
      standOnGround(body, i);
    }
  }
  velocity *= min(1.0, MAX_BODY_SPEED / max(length(velocity), 1e-9));
  spin *= min(1.0, MAX_BODY_SPIN / max(length(spin), 1e-9));

  center += velocity;
  orientation = turn(orientation, spin);
  let position = center - rotate(orientation, massOffset);
  bodies[body].position = position;
  bodies[body].rotation = orientation;
  bodies[body].velocity = velocity;
  bodies[body].spin = spin;

  takePartsAlong(position);
}

// Follows its goal whatever is in the way.
fn guideBody(body: u32) {
  let goal = bodies[body].goal;
  let goalRotation = bodies[body].goalRotation;
  orientation = bodies[body].rotation;
  velocity = bodies[body].push + (goal - bodies[body].position) * CATCH_UP;
  let off = multiply(goalRotation, vec4f(-orientation.xyz, orientation.w));
  spin = bodies[body].twist + 2.0 * off.xyz * select(-1.0, 1.0, off.w >= 0.0) * CATCH_UP;
  for (var n = 0u; n < partCount; n++) {
    let i = parts[n];
    advancePart(i);
  }

  center = bodies[body].position + velocity;
  orientation = turn(orientation, spin);
  bodies[body].position = center;
  bodies[body].rotation = orientation;
  bodies[body].velocity = velocity;
  bodies[body].spin = spin;
  bodies[body].goal = goal + bodies[body].push;
  bodies[body].goalRotation = turn(goalRotation, bodies[body].twist);
  takePartsAlong(center);
}

fn takePartsAlong(position: vec3f) {
  for (var n = 0u; n < partCount; n++) {
    let i = parts[n];
    let place = position + rotate(orientation, attachments[i].heldOffset);
    colliders[i].center = place;
    colliders[i].rotation = multiply(orientation, attachments[i].heldRotation);
    colliders[i].velocity = velocity + cross(spin, place - center) + partVelocity[i];
    colliders[i].angularVelocity = spin + partSpin[i];
  }
}

// Bodies do not touch each other here, so each has its own workgroup.
@compute @workgroup_size(1)
fn main(@builtin(workgroup_id) id: vec3u) {
  let body = id.x;
  // The first one also measures the solids that belong to no body.
  let loose = select(body + 1u, 0u, body == 0u);
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
    let owner = attachments[i].body;
    if (owner == body + 1u) {
      parts[partCount] = i;
      partCount++;
    }
    if (attachments[i].measured == 1u && (owner == body + 1u || owner == loose)) {
      forces[i] = takeForce(i);
      torques[i] = takeTorque(i) * colliders[i].radius;
    }
  }
  if (bodies[body].inverseMass > 0.0 && isBodyCovered(bodies[body].position)) {
    moveBody(body);
  } else if (bodies[body].guided == 1u) {
    guideBody(body);
  } else {
    freezeBody(body);
  }
  let share = 1.0 - exp(-params.timeStep / LOAD_SECONDS);
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
    let owner = attachments[i].body;
    if (attachments[i].measured == 1u && (owner == body + 1u || owner == loose)) {
      attachments[i].force += (forces[i] - attachments[i].force) * share;
      attachments[i].torque += (torques[i] - attachments[i].torque) * share;
    }
  }
}
`,ip=`// Step 3 of 4: loose solids react to the grains, fall, turn and bounce off the tank.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> colliders: array<Collider, MAX_COLLIDERS>;
@group(0) @binding(2) var<storage, read_write> reactions: array<Reaction, MAX_COLLIDERS>;

// Those from here on are moved by someone else.
override ownSlots: u32 = MAX_COLLIDERS;

const BOUNCE = 0.2;
// Share of the spin kept per substep. Removes the last bit of jitter at rest.
const SPIN_KEPT = 0.9995;

// How far below its middle a boat keeps its weight, relative to half its height.
const BALLAST_DEPTH = 0.7;

// How far behind its middle, relative to half its length. The hull is fuller at the stern, so its
// lift acts there too. Weight in the middle would push the bow down.
const BALLAST_AFT = 0.21;

// Weight low in the keel turns a tilted boat upright again.
fn ballastTorque(collider: Collider) -> vec3f {
  if (!isBoat(collider.shape)) {
    return vec3f(0.0);
  }
  let keel = rotate(collider.rotation, collider.extent * -vec3f(BALLAST_AFT, BALLAST_DEPTH, 0.0));
  return cross(keel, params.gravity / collider.inverseMass);
}

// Half the size of the axis-aligned box around the rotated solid.
fn reach(collider: Collider) -> vec3f {
  if (collider.shape == SHAPE_SPHERE) {
    return collider.extent;
  }
  return abs(rotate(collider.rotation, vec3f(collider.extent.x, 0.0, 0.0))) +
    abs(rotate(collider.rotation, vec3f(0.0, collider.extent.y, 0.0))) +
    abs(rotate(collider.rotation, vec3f(0.0, 0.0, collider.extent.z)));
}

fn turn(rotation: vec4f, spin: vec3f) -> vec4f {
  let change = vec4f(
    rotation.w * spin + cross(spin, rotation.xyz),
    -dot(spin, rotation.xyz),
  );
  return normalize(rotation + 0.5 * change);
}

@compute @workgroup_size(MAX_COLLIDERS)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let index = id.x;
  if (index >= ownSlots) {
    return;
  }
  var collider = loadCollider(index);
  if (collider.shape == SHAPE_NONE || collider.inverseMass == 0.0) {
    return;
  }
  if (!isCovered(cellAt(collider.center))) {
    // There is nothing to hold it up.
    colliders[index].velocity = vec3f(0.0);
    colliders[index].angularVelocity = vec3f(0.0);
    return;
  }
  let force = takeForce(index);
  let torque = collider.radius * takeTorque(index);

  collider.velocity += (force + collider.push) * collider.inverseMass + params.gravity;
  let localTorque = unrotate(
    collider.rotation,
    torque + collider.twist + ballastTorque(collider),
  );
  collider.angularVelocity += rotate(collider.rotation, localTorque * collider.inverseInertia);
  collider.angularVelocity *= SPIN_KEPT;
  collider.velocity = clamp(collider.velocity, vec3f(-0.5), vec3f(0.5));

  collider.center += collider.velocity;
  collider.rotation = turn(collider.rotation, collider.angularVelocity);

  let size = vec3f(params.worldSize);
  let margin = min(reach(collider), 0.5 * size);
  let inside = clamp(collider.center, margin, size - margin);
  let hit = inside != collider.center;
  let inwards = (inside - collider.center) * collider.velocity > vec3f(0.0);
  collider.velocity = select(collider.velocity, -BOUNCE * collider.velocity, hit & !inwards);
  collider.center = inside;

  storeCollider(index, collider);
}
`,ap=`// Step 1 of 4: every particle adds its mass, momentum and internal forces to nearby grid nodes.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> particles: array<StoredParticle>;
@group(0) @binding(2) var<storage, read_write> accumulator: array<AccumulatorCell>;
@group(0) @binding(3) var<storage, read> blockStates: array<u32>;
@group(0) @binding(4) var<uniform> materials: array<Material, MAX_MATERIALS>;
@group(0) @binding(5) var<storage, read> activeGroups: array<u32>;

// Without the list, all particles have their turn.
override usesList: bool = false;

// Resists only compression and expansion. It stops a pile from ringing like a spring, and leaves
// sliding to friction.
const BULK_VISCOSITY = 0.12;

// Particles that are next to each other in memory are mostly close in the pile. They add up what they
// give to the nodes around them in a box in here first, since many of them writing to the same place in
// a buffer have to wait for each other.
override usesBox: bool = false;
// Nodes.
const BOX = vec3i(8, 6, 6);
const BOX_NODES = 288u;
// Further than any cell.
const FAR = 1 << 20;

// First the momentum of every node along x, then y, then z, then the mass. In that order the particles do
// not get in each other's way, because they mostly add to different memory banks.
var<workgroup> box: array<atomic<i32>, 4 * BOX_NODES>;
// Lowest node of the box.
var<workgroup> sharedCorner: vec3i;
// Where the particles are: how many, the sum of their cells, the highest one, and FAR minus the lowest one.
// Workgroup memory starts at zero, which is why the last one is turned around.
var<workgroup> count: atomic<i32>;
var<workgroup> sum: array<atomic<i32>, 3>;
var<workgroup> highest: array<atomic<i32>, 3>;
var<workgroup> lowest: array<atomic<i32>, 3>;

fn measureGroup(cell: vec3i) {
  atomicAdd(&count, 1);
  for (var axis = 0; axis < 3; axis++) {
    atomicAdd(&sum[axis], cell[axis]);
    atomicMax(&highest[axis], cell[axis]);
    atomicMax(&lowest[axis], FAR - cell[axis]);
  }
}

// Fits all particles if that is possible. Otherwise the box is around the average, so that a single grain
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

@compute @workgroup_size(64)
fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) local: u32) {
  var first = group.x;
  if (usesList) {
    first = activeGroups[first];
  }
  let index = first * 64u + local;
  var state = ASLEEP;
  if (index < params.particleCount) {
    let cell = cellAt(particlePosition(index));
    if (isCovered(cell)) {
      state = blockStates[blockOf(cell)];
    }
    if (usesBox && state != ASLEEP) {
      measureGroup(vec3i(cell));
    }
  }
  if (!usesBox) {
    if (state != ASLEEP) {
      scatter(index, state, vec3i(-FAR));
    }
    return;
  }
  workgroupBarrier();
  if (local == 0u) {
    sharedCorner = placeBox();
  }
  let corner = workgroupUniformLoad(&sharedCorner);
  if (state != ASLEEP) {
    scatter(index, state, corner);
  }
  workgroupBarrier();
  for (var i = local; i < BOX_NODES; i += 64u) {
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

fn addToGrid(requested: vec3i, share: vec4i) {
  let node = nodeAt(requested);
  let mirrored = share.xyz * vec3i(node.mirror);
  atomicAdd(&accumulator[node.index].momentumX, mirrored.x);
  atomicAdd(&accumulator[node.index].momentumY, mirrored.y);
  atomicAdd(&accumulator[node.index].momentumZ, mirrored.z);
  atomicAdd(&accumulator[node.index].mass, share.w);
}

// Momentum and mass that a particle gives to a node, in fixed point.
fn shareOf(velocity: vec3f, gradient: mat3x3f, toNode: vec3f, mass: f32) -> vec4i {
  let momentum = mass * (velocity + gradient * toNode);
  return vec4i(round(vec4f(momentum, mass) * FIXED_POINT_SCALE));
}

fn scatter(index: u32, state: u32, corner: vec3i) {
  let particle = loadParticle(index);
  let material = materials[particle.kind & 15u];

  // Hooke's law on the logarithmic strain, with both Lamé constants equal. Per unit of density.
  let shearModulus = SHEAR_SHARE * params.stiffness;
  let s = particle.shear;
  let strain = mat3x3f(
    particle.strain.x, s.x, s.y,
    s.x, particle.strain.y, s.z,
    s.y, s.z, particle.strain.z,
  );
  let volumeStrain = dot(particle.strain, vec3f(1.0));
  let identity = mat3x3f(1, 0, 0, 0, 1, 0, 0, 0, 1);
  var affine = mat3x3f(particle.affineX, particle.affineY, particle.affineZ);
  var velocity = particle.velocity;
  if (state == BORDER) {
    affine = mat3x3f();
    velocity = vec3f(0.0);
  }
  let divergence = affine[0].x + affine[1].y + affine[2].z;
  let damping = select(0.0, BULK_VISCOSITY * divergence, volumeStrain < 0.0);
  let stress = strain * (2.0 * shearModulus) + identity * (shearModulus * volumeStrain + damping) +
    (affine + transpose(affine)) * material.viscosity;

  // MLS-MPM: the stress term joins the affine velocity, so one matrix carries both.
  // The 4 is the inverse inertia of the quadratic kernel.
  let affineMomentum = affine - stress * 4.0;

  let kernel = kernelAt(particle.position);
  let inBox = kernel.base - corner;
  let fits = usesBox && all(inBox >= vec3i(0)) && all(inBox + 2 < BOX);
  let start = u32(inBox.x + BOX.x * (inBox.y + BOX.y * inBox.z));

  // Two loops, because compilers cannot unroll one that does both.
  if (!fits) {
    for (var z = 0; z < 3; z++) {
      for (var y = 0; y < 3; y++) {
        for (var x = 0; x < 3; x++) {
          let step = vec3i(x, y, z);
          let mass = material.density * kernel.weights[x].x * kernel.weights[y].y * kernel.weights[z].z;
          let toNode = vec3f(step - 1) - kernel.fraction;
          addToGrid(kernel.base + step, shareOf(velocity, affineMomentum, toNode, mass));
        }
      }
    }
    return;
  }
  for (var z = 0; z < 3; z++) {
    for (var y = 0; y < 3; y++) {
      for (var x = 0; x < 3; x++) {
        let mass = material.density * kernel.weights[x].x * kernel.weights[y].y * kernel.weights[z].z;
        let toNode = vec3f(vec3i(x, y, z) - 1) - kernel.fraction;
        let share = shareOf(velocity, affineMomentum, toNode, mass);
        let node = start + u32(x + BOX.x * (y + BOX.y * z));
        atomicAdd(&box[node], share.x);
        atomicAdd(&box[node + BOX_NODES], share.y);
        atomicAdd(&box[node + 2u * BOX_NODES], share.z);
        atomicAdd(&box[node + 3u * BOX_NODES], share.w);
      }
    }
  }
}
`,op=`// What the grains did to each loose solid during a substep, in fixed point.\r
//\r
// Torque is divided by the solid's radius, so it stays in the same range as the force.\r
const REACTION_SCALE = 16384.0;\r
\r
struct Reaction {\r
  force: array<atomic<i32>, 3>,\r
  torque: array<atomic<i32>, 3>,\r
}\r
`,sp=`// Hands what the grains did to the solids of the water engine over to that engine, which moves them.

@group(0) @binding(0) var<storage, read_write> grainReactions: array<Reaction>;
@group(0) @binding(1) var<storage, read_write> reactions: array<Reaction, MAX_COLLIDERS>;
@group(0) @binding(2) var<storage, read_write> attachments: array<Attachment>;

override steps: f32 = 1.0;
// Share of each substep in the average that is read back.
override loadShare: f32 = 1.0;

@compute @workgroup_size(1)
fn main() {
  // A substep of the water is longer, so the same momentum is a larger number there.
  let scale = steps * REACTION_SCALE / GRAIN_REACTION_SCALE;
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
    let own = FIRST_BORROWED + i;
    var forces = vec3f(0.0);
    var torques = vec3f(0.0);
    for (var axis = 0; axis < 3; axis++) {
      let force = f32(atomicExchange(&grainReactions[own].force[axis], 0));
      let torque = f32(atomicExchange(&grainReactions[own].torque[axis], 0));
      atomicAdd(&reactions[i].force[axis], i32(round(force * scale)));
      atomicAdd(&reactions[i].torque[axis], i32(round(torque * scale)));
      forces[axis] = force / GRAIN_REACTION_SCALE;
      torques[axis] = torque / GRAIN_REACTION_SCALE;
    }
    attachments[own].force = mix(attachments[own].force, forces, loadShare);
    attachments[own].torque = mix(attachments[own].torque, torques, loadShare);
  }
}
`,cp=`// Sleep, part 2: blocks next to a restless one stay awake, and those around them keep pushing.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> restlessness: array<u32>;
@group(0) @binding(2) var<storage, read_write> blockStates: array<u32>;
@group(0) @binding(3) var<storage, read_write> listing: Listing;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let count = vec3i(params.blockCount);
  if (id.x >= arrayLength(&blockStates)) {
    return;
  }
  let index = i32(id.x);
  let block = vec3i(index % count.x, (index / count.x) % count.y, index / (count.x * count.y));
  var state = ASLEEP;
  for (var z = -2; z <= 2; z++) {
    for (var y = -2; y <= 2; y++) {
      for (var x = -2; x <= 2; x++) {
        var other = block + vec3i(x, y, z);
        if (params.isLooped == 1) {
          other.x = (other.x + count.x) % count.x;
        }
        if (WINDOWED) {
          // Those on the other side of the window sleep, so it does not matter that they are far away.
          other = vec3i((other.x + count.x) % count.x, other.y, (other.z + count.z) % count.z);
        }
        if (any(other < vec3i(0)) || any(other >= count)) {
          continue;
        }
        let restless = restlessness[blockIndex(vec3u(other))];
        let distance = max(abs(x), max(abs(y), abs(z)));
        if ((restless & RESTLESS) != 0u) {
          state = max(state, select(BORDER, AWAKE, distance <= 1));
        } else if ((restless & TOUCHED) != 0u && distance <= 1) {
          // Something rests on it. Those around it only have to move once its grains do.
          state = max(state, select(BORDER, AWAKE, distance == 0));
        }
      }
    }
  }
  if (WINDOWED) {
    if ((restlessness[id.x] & (3u * ENTERING)) != 0u) {
      state = max(state, BORDER);
    }
    // Nothing moves next to the edge of the window, where the grid ends.
    let toEdge = blocksToEdge(vec3u(block), params.windowOrigin);
    if (toEdge < 2) {
      state = select(min(state, BORDER), ASLEEP, toEdge < 1);
    }
  }
  if (blockStates[id.x] != state) {
    blockStates[id.x] = state;
    atomicStore(&listing.changed, 1u);
  }
}
`,lp=`// Reading what the grains did to a solid also empties it for the next substep.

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
`,up=`// Blocks between a stored block and the nearest side of a window that starts at \`origin\`, or -1 when
// the window does not cover the block of the tank that is stored there now.
fn blocksToEdge(stored: vec3u, origin: vec3u) -> i32 {
  let block = vec3i(cellStoredAt(stored * BLOCK_SIZE) / BLOCK_SIZE);
  let place = block.xz - vec2i(origin.xz / BLOCK_SIZE);
  let toEdge = min(place, vec2i(params.blockCount.xz) - 1 - place);
  return max(min(toEdge.x, toEdge.y), -1);
}
`,dp=`// Step 2 of 4: turn accumulated momentum into velocity, then apply gravity, stirring and solids.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> accumulator: array<AccumulatorCell>;
// xyz is velocity, w is mass.
@group(0) @binding(2) var<storage, read_write> grid: array<vec4f>;
@group(0) @binding(3) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;
@group(0) @binding(4) var<storage, read_write> reactions: array<Reaction, MAX_COLLIDERS>;
@group(0) @binding(5) var<storage, read> blockStates: array<u32>;
@group(0) @binding(6) var<storage, read> ground: array<vec2f>;
// All zero for solids without anything special.
@group(0) @binding(7) var<storage, read> attachments: array<Attachment, MAX_COLLIDERS>;
@group(0) @binding(8) var<storage, read> activeBlocks: array<u32>;

// Without it, all blocks have their turn.
override usesList: bool = false;

// Cells per substep. Only reached by stray grains and very fast colliders.
const MAX_SPEED = 0.9;
// Slope of the faces of a solid that look down.
const BELOW = -0.1;

// Pushes material near the pointer ray along with the pointer.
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

// Gives a loose solid the momentum it took from the grains. This is what holds it up.
fn react(index: u32, arm: vec3f, momentum: vec3f) {
  let torque = cross(arm, momentum) / colliders[index].radius;
  for (var axis = 0; axis < 3; axis++) {
    atomicAdd(&reactions[index].force[axis], i32(round(momentum[axis] * REACTION_SCALE)));
    atomicAdd(&reactions[index].torque[axis], i32(round(torque[axis] * REACTION_SCALE)));
  }
}

// One bit for each solid that reaches into this block, so that its cells can leave out all others.
var<workgroup> nearby: array<atomic<u32>, (MAX_COLLIDERS + 31u) / 32u>;

// Each of the 64 cells looks at one solid for the whole block.
fn findNearby(slot: u32, middle: vec3f) {
  if (slot < MAX_COLLIDERS && colliders[slot].shape != SHAPE_NONE &&
    distance(middle, colliders[slot].center) < colliders[slot].radius + f32(BLOCK_SIZE)) {
    atomicOr(&nearby[slot / 32u], 1u << (slot % 32u));
  }
}

// Grains can leave a solid but not enter it, and rub against it with Coulomb friction.
fn collideWithSolids(velocity: vec3f, position: vec3f, mass: f32) -> vec3f {
  var result = velocity;
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
    if ((atomicLoad(&nearby[i / 32u]) >> (i % 32u)) == 0u) {
      // Nothing else in this word.
      i |= 31u;
      continue;
    }
    if (((atomicLoad(&nearby[i / 32u]) >> (i % 32u)) & 1u) == 0u) {
      continue;
    }
    let collider = loadCollider(i);
    let surface = colliderSurface(collider, position);
    if (surface.distance >= 0.0) {
      continue;
    }
    let relative = result - colliderVelocityAt(collider, position) -
      beltVelocity(attachments[i].belt, collider.rotation, surface.normal);
    let approach = min(dot(relative, surface.normal), 0.0);
    let along = relative - surface.normal * dot(relative, surface.normal);
    let ownFriction = attachments[i].friction;
    let friction = select(params.colliderFriction, ownFriction, ownFriction > 0.0);
    let grip = min(friction * -approach / max(length(along), 1e-9), 1.0);
    let push = -surface.normal * approach - along * grip;
    result += push;
    if (collider.inverseMass > 0.0 || attachments[i].measured == 1u) {
      // A tool that digs is thinner than the grid allows, so the ground below hardly holds it up.
      let felt = select(1.0, 1.0 - attachments[i].digs, surface.normal.y < BELOW);
      react(i, position - collider.center, -push * mass * felt);
    }
  }
  return result;
}

// One workgroup for each block of 4³ cells.
@compute @workgroup_size(4, 4, 4)
fn main(
  @builtin(workgroup_id) group: vec3u,
  @builtin(local_invocation_id) local: vec3u,
  @builtin(local_invocation_index) order: u32,
) {
  var block = group.x;
  if (usesList) {
    block = activeBlocks[block];
  }
  let size = params.gridSize;
  let blocks = params.blockCount;
  let corner = vec3u(block % blocks.x, (block / blocks.x) % blocks.y, block / (blocks.x * blocks.y));
  let cell = corner * BLOCK_SIZE + local;
  let first = vec3f(cellStoredAt(corner * BLOCK_SIZE));
  findNearby(order, first + 0.5 * f32(BLOCK_SIZE));
  workgroupBarrier();
  if (any(cell >= size)) {
    return;
  }
  let index = cell.x + size.x * (cell.y + size.y * cell.z);
  // Reading also empties the accumulator for the next substep. Do it before any early return.
  var mass = fromFixed(atomicExchange(&accumulator[index].mass, 0));
  let momentum = vec3f(
    fromFixed(atomicExchange(&accumulator[index].momentumX, 0)),
    fromFixed(atomicExchange(&accumulator[index].momentumY, 0)),
    fromFixed(atomicExchange(&accumulator[index].momentumZ, 0)),
  );
  let state = blockStates[block];
  if (state == ASLEEP) {
    // Nothing arrived, but the resting mass is still there.
    grid[index] = vec4f(0.0, 0.0, 0.0, grid[index].w);
    return;
  }
  if (mass <= 0.0) {
    grid[index] = vec4f(0.0, 0.0, 0.0, select(0.0, grid[index].w, state == BORDER));
    return;
  }

  let position = vec3f(cellStoredAt(cell)) + 0.5;
  var velocity = momentum / mass + params.gravity;
  velocity = stir(velocity, position);
  velocity = collideWithSolids(velocity, position, mass);
  // The part of the ground that is not made of particles does not move.
  if (position.y < ground[cell.x + size.x * cell.z].x) {
    velocity = vec3f(0.0);
  }
  velocity *= min(1.0, MAX_SPEED / max(length(velocity), 1e-6));
  // Grains that hardly move rub to a halt, where an elastic solid would keep trembling.
  velocity *= 1.0 - params.settling * (1.0 - smoothstep(1.0, 2.0, length(velocity) / params.sleepSpeed));

  if (state == BORDER) {
    // Sleeping neighbours add nothing here, so do not forget the mass they had.
    mass = max(mass, grid[index].w);
  }
  grid[index] = vec4f(velocity, mass);
}
`,fp={nothing:0,itself:65535},pp=16,mp=16,hp=24,gp=16384,_p=.02,vp=4,yp=.5,bp=.4,xp=.02,Sp=0x80000000,Cp=268435456,wp=0xfffffff,Tp=.08,Ep=.3,em=64,tm=2,nm=15360,rm=class{device;config;particleBuffer;paramsBuffer;materialBuffer;groundBuffer;colliders;colliderBuffer;packed;hasGround;constantsWgsl;cellCount;blockTotal;materials;#e=new il(ul);#t=[];#n;#r;#i;#a;#o;#s;#c=!0;#l;#u;land;#d;#f;#p=null;#m;#h;#g=[0,0,0];#_=!1;#v=[0,0,0];#y=0;#b=[0,0];#x=!0;#S=[];#C=0;#w=0;#T=0;#E=[0,0,0];#D=[];#O=1;constructor(e,t,n){this.device=e,this.config=t;let{gridSize:r,maxParticles:i,cellSize:a,timeStep:o}=t,{shared:s,land:c}=n;if(c&&!s)throw new A(`invalid-option`,`Living ground needs water`);this.materials=n.materials,this.packed=n.packParticles??!0,this.hasGround=n.ground!==void 0||c!==void 0,this.#o=n.sleep??!0,this.#l=n.sortEvery??12,c&&this.#l<1&&(this.#l=12),this.cellCount=r[0]*r[1]*r[2],this.#i=r.map(e=>Math.ceil(e/4));let l=this.#i[0]*this.#i[1]*this.#i[2];this.blockTotal=l,this.#m=n.ground,this.#h=new Float32Array(r[0]*r[2]*2);let{STORAGE:u,UNIFORM:d,COPY_DST:f,COPY_SRC:p}=GPUBufferUsage,m=(t,n,r)=>{let i=e.createBuffer({label:t,size:n,usage:r});return this.#t.push(i),i};this.particleBuffer=m(`grains`,i*Cl(this.packed),u|f|p);let h=this.cellCount,g=m(`grain accumulator`,h*pp,u),_=m(`grain grid`,h*mp,u|f),v=m(`moisture`,h*4,u);this.paramsBuffer=m(`grain params`,ul.size,d|f),this.#d=m(`next grain params`,ul.size,p|f),this.materialBuffer=m(`materials`,gl.size*8,d|f),this.groundBuffer=m(`ground`,r[0]*r[2]*8,u|f),this.#n=m(`restlessness`,l*4,u|f),this.#r=m(`block states`,l*4,u|f|p),e.queue.writeBuffer(this.#r,0,new Uint32Array(l).fill(tm));let y=s?32:48;this.colliders=new Cd(e,t,y),this.colliderBuffer=this.colliders.buffer;let{attachmentBuffer:b,bodyBuffer:x}=this.colliders.bodies,S=m(`grain reactions`,48*hp,u);this.#a=Math.max(Math.round(bp/(o*vp)),2);let C=n.dryingTime??60,w=Math.max(n.seepage??.003,1e-6),ee=n.stepsPerWaterStep??1;this.#e.set(0,{gridSize:r,worldSize:t.worldSize,stiffness:t.stiffness,timeStep:o,cellSize:a,isLooped:+!!t.isLooped,isFloorRough:n.floor===`smooth`?0:1,colliderFriction:n.colliderFriction??.5,blockCount:this.#i,sleepSpeed:(n.sleepSpeed??xp)*o/a,settling:1-Math.exp(-o/Tp),sleepDelay:this.#a,drying:Number.isFinite(C)?1-Math.exp(-o/Math.max(C,.01)):0,drag:9.81/w*o,erosionSpeed:(n.erosionSpeed??.25)*o*ee/a}),this.#k(),this.#A(),this.constantsWgsl=[`const PARTICLES_PER_CELL = 4.0;`,`const SHEAR_SHARE = ${lu};`,`const BLOCK_SIZE = 4u;
`,`const TOUCHED = 0x${Sp.toString(16)}u;`,`const ENTERING = 0x${Cp.toString(16)}u;`,`const RESTLESS = 0x${wp.toString(16)}u;`,`const WINDOWED = ${t.isWindowed};`,`const LIVING = ${c!==void 0};`,`const BODY_GROUND = ${+!!c}u;
`].join(`
`),this.#s=this.#o&&(n.activeLists??!0)?new rd(e,{params:this.paramsBuffer,particles:this.particleBuffer,blockStates:this.#r,packed:this.packed,maxParticles:i,blocks:l,constants:this.constantsWgsl}):null,this.land=c&&s?new gf(e,t,c,{params:this.paramsBuffer,particles:this.particleBuffer,materials:this.materialBuffer,colliders:this.colliderBuffer,restlessness:this.#n,grid:_,waterGrid:s.gridBuffer,ground:this.groundBuffer,packed:this.packed,capacity:i,constants:this.constantsWgsl,seabed:n.seabed??null}):null,c&&(this.#C=i);let T=+!!this.#s,te=this.#s?null:m(`no list`,32,u),ne=this.#s?.blockList??te,E=this.#s?.particleList??te,re=this.#s?.listing??te,D=[this.constantsWgsl,vu],ie=[Tl,Ed],{paramsBuffer:ae,particleBuffer:oe,colliderBuffer:se,groundBuffer:ce,materialBuffer:le}=this;this.#f={particlesToGrid:N(e,`grains to grid`,[...D,Sl(this.packed),bl,np,Sf,ap],[ae,oe,g,this.#r,le,E],{usesList:T,usesBox:+(this.#l>0)}),updateGrid:N(e,`update grain grid`,[...D,...ie,tu,Cf,Sf,op,dp],[ae,g,_,se,S,this.#r,ce,b,ne],{usesList:T}),moveColliders:N(e,`move colliders`,[...D,...ie,El,op,lp,ip],[ae,se,S],{ownSlots:y}),moveBodies:N(e,`move bodies`,[...D,...ie,tu,nu,Cf,op,lp,rp],[ae,se,S,b,x,this.land?.cover??ce,ce]),coupling:s?function(e,t,n,r){let{base:i,params:a,grid:o,moisture:s,blockStates:c,restlessness:l,ground:u}=r,{activeBlocks:d,roles:f,colliders:p,bodies:m,turn:h,reactions:g,attachments:_,timeStep:v}=r,y=`const FIRST_BORROWED = 32u;
`,b=r=>N(e,`couple water`,[...i,Tf],[a,t.gridBuffer,o,s,c,l,u,d],{steps:n,isLast:r});return{borrowColliders:N(e,`borrow colliders`,[t.colliderWgsl,eu,nu,y,`const ROLE_SAME = ${fp.itself}u;
`,wf],[t.colliderBuffer,f,p,m,h,a],{steps:n}),coupleAwake:b(0),coupleAll:b(1),returnReactions:N(e,`return reactions`,[`const MAX_COLLIDERS = 16;
`,t.reactionWgsl,y,`const GRAIN_REACTION_SCALE = ${gp}.0;
`,vl.wgsl,sp],[g,t.reactionBuffer,_],{steps:n,loadShare:Math.min(v/yp,1)})}}(e,s,ee,{base:D,params:ae,grid:_,moisture:v,blockStates:this.#r,restlessness:this.#n,ground:ce,activeBlocks:ne,roles:this.#p=m(`roles`,64,u|f),colliders:se,bodies:x,turn:m(`turn`,4,u),reactions:S,attachments:b,timeStep:o}):null,gridToParticles:N(e,`grid to grains`,[...D,...ie,Sl(this.packed,!0),bl,np,tp],[ae,oe,_,se,this.#r,ce,v,le,this.#n,E],{usesList:T}),disturbBlocks:N(e,`disturb blocks`,[...D,...ie,tu,ep],[ae,this.#n,se,b,_]),sleepBlocks:N(e,`sleep blocks`,[...D,up,nd,cp],[ae,this.#n,this.#r,re]),enterBlocks:N(e,`enter blocks`,[...D,up,Ef],[ae,this.#n,_,v])},this.#u=this.#l>0?new ld(e,{params:ae,particles:oe,packed:this.packed,blocks:l,constants:this.constantsWgsl}):null,this.wake()}get particleCount(){return this.#C}get room(){return this.config.maxParticles-this.#C}get origin(){return this.#g}moveWindow(e){if(e.every((e,t)=>e===this.#g[t]))return;let t=this.#_?null:this.#g;t&&(this.#v=t),this.#g=e,this.#_=!0,this.#e.set(0,{windowOrigin:e,...t&&{previousOrigin:t}}),this.#A(t??void 0)}setFocus(e,t){this.land&&(this.land.update(e,t),Math.hypot(e[0]-this.#b[0],e[1]-this.#b[1])<4*this.config.cellSize||(this.#b=e,this.#x=!0))}setBorrowedShift(e){this.#e.set(0,{borrowedShift:e})}get blockStates(){return this.#r}addSeeds(e,t){this.addParticles({positions:e.positions,material:e.materials,wetness:e.wetness,strain:t})}addParticles(e){let{positions:t,material:n,wetness:r=0,velocity:i=[0,0,0],strain:a}=e,o=Math.min(t.length/3,this.room);if(o===0)return;let{tankOrigin:s,cellSize:c}=this.config,l=this.#M(i),u=ml(this.packed),d=u.offsets,f=(e,t)=>hl(u,o,e,t),p=new Float32Array(o*Cl(this.packed)/4),m=new Uint32Array(p.buffer),{offsets:h}=dl,g=new Set;for(let e=0;e<o;e++){let i=0,o=1;for(let n=0;n<3;n++){let r=(t[e*3+n]-s[n])/c;p[f(e,n)]=r,p[f(e,d.velocity+n)]=l[n],p[f(e,d.strain+n)]=a?.[e*3+n]??0;let u=this.#i[n],m=Math.ceil(this.config.worldSize[n]/4)-1,h=Math.min(Math.max(Math.floor(r/4),0),m)%u;i+=o*h,o*=u}g.size<=em&&g.add(i),p[f(e,d.wetness)]=typeof r==`number`?r:r[e];let u=(typeof n==`number`?n:n[e])|this.#j()<<4;this.packed?(m[f(e,d.density)]=nm<<16,m[f(e,3)]=u|-65536):(p[f(e,d.density)]=1,p[f(e,h.bond/4)]=1,m[f(e,h.kind/4)]=u)}let{rows:_,rowWords:v}=u;for(let e=0;e<_;e++){let t=hl(u,this.config.maxParticles,this.#C,e*v),n=e*o*v;this.device.queue.writeBuffer(this.particleBuffer,t*4,p,n,o*v)}if(this.#C+=o,this.#c=!0,g.size>em){this.wake();return}let y=new Uint32Array([this.#a]);for(let e of g)this.device.queue.writeBuffer(this.#n,e*4,y)}async readGrains(){let{config:e,device:t,particleBuffer:n,packed:r}=this,i=this.#C,a=ml(r),o=Math.max(i*a.rowWords*4,4),s=t.createBuffer({label:`grain copy`,size:o,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),c=t.createCommandEncoder();c.copyBufferToBuffer(n,0,s,0,o),t.queue.submit([c.finish()]),await s.mapAsync(GPUMapMode.READ);let l=new Float32Array(s.getMappedRange()),u=new Uint32Array(l.buffer),d=new Float32Array(i*3),f=new Uint8Array(i),p=r?3:dl.offsets.kind/4;for(let t=0;t<i;t++){let n=t*a.rowWords;for(let r=0;r<3;r++)d[t*3+r]=l[n+r]*e.cellSize+e.tankOrigin[r];f[t]=u[n+p]&15}return s.destroy(),{positions:d,materials:f}}clear(){this.land?.reset(),this.#x=!0,this.land||(this.#C=0),this.#O=1,this.#c=!0,this.wake()}wake(){let e=new Uint32Array(this.#n.size/4).fill(this.#a);this.device.queue.writeBuffer(this.#n,0,e)}setGravity(e){if(e.every((e,t)=>e===this.#E[t]))return;this.#E=e;let{timeStep:t,cellSize:n}=this.config;this.#e.set(0,{gravity:M(e,t**2/n)}),this.wake()}setStir(e){e?this.#e.set(0,{stirOrigin:function(e,t){let{tankOrigin:n,cellSize:r}=e;return[(t[0]-n[0])/r,(t[1]-n[1])/r,(t[2]-n[2])/r]}(this.config,e.origin),stirDirection:e.direction,stirRadius:e.radius/this.config.cellSize,stirVelocity:this.#M(e.velocity),stirStrength:1-Math.exp(-this.config.timeStep/_p)}):this.#e.set(0,{stirStrength:0})}setColliders(e,t){this.noticeColliders(e),this.colliders.update(e,t)}borrowColliders(e){if(e.length===this.#S.length&&e.every((e,t)=>e===this.#S[t])||!this.#p)return;this.#S=e,this.colliders.bodies.borrow(e);let t=e.map(e=>!e||e.waterOnly?fp.nothing:e.hollow?sl.container:fp.itself);this.device.queue.writeBuffer(this.#p,0,new Uint32Array(t)),this.wake()}noticeColliders(e){e.length===this.#D.length&&e.every((e,t)=>e===this.#D[t])||(this.#D=[...e],this.wake())}step(e,t,n){if(t===0)return;this.beginFrame(e,n);let r=e.beginComputePass({label:`granular simulation`,...n?.pass(`solver`)});for(let e=0;e<t;e++)this.substep(r);r.end()}beginFrame(e,t){this.#e.set(0,{particleCount:this.#C,ownColliders:im(this.colliders.slots),borrowedColliders:im(this.#S)});let{land:n}=this;if(n?.prepare(this.#g),this.#_&&n&&!n.isNew?(this.#e.set(0,{windowOrigin:this.#v}),this.device.queue.writeBuffer(this.paramsBuffer,0,this.#e.data),this.#e.set(0,{windowOrigin:this.#g}),this.device.queue.writeBuffer(this.#d,0,this.#e.data),n.survey(e),e.copyBufferToBuffer(this.#d,0,this.paramsBuffer,0,ul.size)):this.device.queue.writeBuffer(this.paramsBuffer,0,this.#e.data),this.#_){let t=e.beginComputePass({label:`enter blocks`});Cu(t,this.#f.enterBlocks,this.blockTotal),t.end(),this.#c=!0}let r=(this.#w-this.#y)*this.config.timeStep,i=this.#T++%this.#l===0||this.#_||n!==null&&(this.#x||r>Ep);this.#_=!1,this.#u&&this.#C!==0&&i&&(this.#x=!1,this.#y=this.#w,n?.survey(e),this.#u.record(e,this.#C,t?.pass(`sort`)),n?.seed(e),this.#c=!0)}substep(e,t=!0){let{coupling:n,...r}=this.#f;n&&P(e,n.borrowColliders);let i=this.#w++%vp===0&&this.#o;i&&(P(e,r.disturbBlocks,this.#n.size/4),P(e,r.sleepBlocks,this.#r.size/4));let a=this.#r.size/4;this.#s?(this.#c?this.#s.update(e,`always`):i&&this.#s.update(e,`if changed`),this.#c=!1,this.#s.runParticles(e,r.particlesToGrid),this.#s.runBlocks(e,r.updateGrid)):(this.#C>0&&P(e,r.particlesToGrid,this.#C),Cu(e,r.updateGrid,a)),n&&(t?Cu(e,n.coupleAll,a):this.#s?this.#s.runBlocks(e,n.coupleAwake):Cu(e,n.coupleAwake,a),P(e,n.returnReactions)),P(e,r.moveColliders),this.colliders.bodies.active&&Cu(e,r.moveBodies,8),this.#s?this.#s.runParticles(e,r.gridToParticles):this.#C>0&&P(e,r.gridToParticles,this.#C)}destroy(){for(let e of this.#t)e.destroy();this.#u?.destroy(),this.#s?.destroy(),this.land?.destroy(),this.colliders.destroy()}#k(){let e=new il(gl,8);this.materials.forEach((t,n)=>{e.set(n,{...function(e,t){let{cellSize:n,timeStep:r,stiffness:i}=t,a=Math.sin(e.friction*Math.PI/180),o=Math.SQRT2*a*(5/6),s=5/3*(i*lu),c=Math.max(a/Math.sqrt(1-a*a),.1),l=t=>{let i=t/e.density*(r/n)**2;return Math.min(i/c/s,bf)};return{density:e.density/yf,frictionSlope:o,tension:l(e.cohesion),dampTension:l(e.dampCohesion),brittleness:e.brittleness,healing:1-Math.exp(-e.healing*r),viscosity:Math.min(e.viscosity*r/n**2,xf),springiness:e.springiness,variation:e.variation,color:_f(e.color),grainSize:e.grainSize}}(t,this.config)})}),this.device.queue.writeBuffer(this.materialBuffer,0,e.data)}#A(e){if(!this.#m||this.land)return;let{gridSize:t,cellSize:n,tankOrigin:r}=this.config,[i,,a]=this.#g,o=(n,r)=>e&&n>=e[r]&&n<e[r]+t[r];for(let e=a;e<a+t[2];e++)for(let a=i;a<i+t[0];a++){if(o(a,0)&&o(e,2))continue;let{height:i,material:s}=this.#m(r[0]+(a+.5)*n,r[2]+(e+.5)*n),c=(a%t[0]+t[0]*(e%t[2]))*2;this.#h[c]=i/n,this.#h[c+1]=s}this.device.queue.writeBuffer(this.groundBuffer,0,this.#h)}#j(){return this.#O=Math.imul(this.#O,0x41c64e6d)+12345,this.#O>>>16&4095}#M(e){return M(e,this.config.timeStep/this.config.cellSize)}},im=e=>e.findLastIndex(e=>e!==null)+1,am=.25,om=.6,sm=.618034,cm=.754878,lm=(e,t)=>((e*sm+t*cm)%1-.5)*om,um=e=>typeof e==`number`?()=>e:e;function dm(e,t,n,r=0){let{wetness:i=r}=e,[a,o]=[n.width/2,n.depth/2],s=e=>Math.min(Math.max(e,0),n.height);if(`min`in e){let[n,r]=[s(e.min[1]),s(e.max[1])];return{material:t,wetness:i,min:[Math.max(e.min[0],-a),Math.max(e.min[2],-o)],max:[Math.min(e.max[0],a),Math.min(e.max[2],o)],base:()=>n,top:()=>r}}let c=um(e.base??0),l=um(e.height),{min:u=[-1/0,-1/0],max:d=[1/0,1/0]}=e.area??{};return{material:t,wetness:i,min:[Math.max(u[0],-a),Math.max(u[1],-o)],max:[Math.min(d[0],a),Math.min(d[1],o)],base:(e,t)=>s(c(e,t)),top:(e,t)=>s(l(e,t))}}var fm=({min:e,max:t},n,r)=>n>=e[0]&&n<=t[0]&&r>=e[1]&&r<=t[1];function pm(e,t,n,r){return e.some(e=>fm(e,t,r)&&n>=e.base(t,r)&&n<=e.top(t,r))}var mm=.35,hm=.3,gm=.6,_m=class{materials;layers;ground;height;share;#e;#t;#n;#r=null;constructor(e,t,n){let{fill:r=hm,material:i=`sand`,materials:a={},emitters:o=[]}=e;if(typeof r==`number`&&!(r>=0&&r<=1))throw new A(`invalid-option`,`fill must be between 0 and 1`);this.#t=e,this.#n=n;let s=typeof r==`number`?r>0?[{height:t.height*r}]:[]:r,c=[i,...s.map(e=>e.material??i)];for(let e of o)c.push(e.material??i);let l=new Set([...c,...Object.keys(a)]);if(l.size>8)throw new A(`invalid-option`,`At most 8 materials can be used`);this.#e=[...new Set([...l,...Object.keys(vf)])].slice(0,8),this.materials=this.#e.map(e=>function(e){let{base:t=`sand`,...n}=typeof e==`string`?{base:e}:e;if(!(t in vf))throw new A(`invalid-option`,`Unknown material "${String(t)}"`);let r=Object.entries(n).filter(([,e])=>e!==void 0),i={...vf[t],...Object.fromEntries(r)};if(!(i.density>0))throw new A(`invalid-option`,`density must be greater than 0`);if(!(i.friction>=0&&i.friction<80))throw new A(`invalid-option`,`friction must be between 0 and 80 degrees`);for(let e of[`cohesion`,`dampCohesion`,`brittleness`,`healing`,`viscosity`])if(!(i[e]>=0))throw new A(`invalid-option`,`${e} cannot be negative`);if(!(i.springiness>=0&&i.springiness<=1))throw new A(`invalid-option`,`springiness must be between 0 and 1`);if(!(i.grainSize>0))throw new A(`invalid-option`,`grainSize must be greater than 0`);return i}(a[e]??e)),this.layers=s.map(e=>{let n=this.materialIndex(e.material??i);return dm(e,n,t,this.materials[n].wetness)});let{volume:u,height:d}=function(e){let t=0,n=0;for(let{min:r,max:i,base:a,top:o}of e){let[e,s]=[i[0]-r[0],i[1]-r[1]];if(e<=0||s<=0)continue;let c=0;for(let t=0;t<48;t++)for(let i=0;i<48;i++){let l=r[0]+(t+.5)/48*e,u=r[1]+(i+.5)/48*s,[d,f]=[a(l,u),o(l,u)];if(Number.isNaN(d)||Number.isNaN(f))throw new A(`invalid-option`,`A fill height is not a number`);f<=d||(c+=f-d,n=Math.max(n,f))}t+=c/2304*e*s}return{volume:t,height:n}}(this.layers);this.height=d,this.share=u/(t.width*t.height*t.depth);let{ground:f}=e;this.ground=f?(e,t)=>{let{height:n,material:r}=f(e,t);return{height:n,material:this.materialIndex(r)}}:n.focus&&function(e,t){let{depth:n,center:r=[0,0],radius:i=1/0}=t;if(!(n>0))throw new A(`invalid-option`,`focus.depth must be greater than 0`);if(!(i>0))throw new A(`invalid-option`,`focus.radius must be greater than 0`);return(t,a)=>{let o=0,s=e.filter(e=>fm(e,t,a)).map(e=>({base:e.base(t,a),top:e.top(t,a),material:e.material})).sort((e,t)=>e.base-t.base);for(let e of s)if(!(e.top<=e.base||e.top<=o)){if(e.base>o+.001)break;o=e.top}let c=Math.hypot(t-r[0],a-r[1])/i,l=Math.min(Math.max((1-c)/mm,0),1),u=n*l*l*(3-2*l),d=Math.max(o-u,0);return{height:d,material:s.findLast(e=>e.base<d-.001&&e.top>e.base)?.material??0}}}(this.layers,n.focus)}get maxFill(){return this.#t.maxFill??gm}get materialNames(){return this.#e}materialIndex(e=this.#t.material??`sand`){let t=this.#e.indexOf(e);if(t===-1)throw new A(`invalid-option`,`Unknown material "${e}"`);return t}createSimulation(e,t,n,r={}){let{sleep:i,sleepSpeed:a,activeLists:o,sortEvery:s,packParticles:c}=this.#n,l=function(e,t,n,r){let i=1024,a=0,o=new Float32Array(i*3),s=new Uint8Array(i),c=new Float32Array(i),l=(e,t)=>(t.set(e),t),u=(e,t,n,r)=>{a===i&&(i*=2,o=l(o,new Float32Array(i*3)),s=l(s,new Uint8Array(i)),c=l(c,new Float32Array(i))),o.set([e,t,n],a*3),s[a]=r.material,c[a]=r.wetness,a++},d=()=>.5+(n()-.5)*am;for(let n of e){let{min:e,max:i}=n,a=n=>{let r=i[n]-e[n],a=r>0?Math.max(Math.round(r/t),1):0;return{steps:a,step:r/a}},[o,s]=[a(0),a(1)];for(let i=0;i<s.steps;i++)for(let a=0;a<o.steps;a++){let[c,l]=[e[0]+(a+.5)*o.step,e[1]+(i+.5)*s.step],f=n.top(c,l),p=r?.(c,l).height??0,m=Math.max(n.base(c,l),p),h=Math.round((f-m)/t);for(let t=0;t<h;t++)u(e[0]+(a+d()+lm(i,t))*o.step,m+(t+d())*(f-m)/h,e[1]+(i+d()+lm(a,t))*s.step,n)}}return{count:a,positions:o.subarray(0,a*3),materials:s.subarray(0,a),wetness:c.subarray(0,a)}}(this.layers,t.particleSpacing,function(e){let t=1;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}(1),this.ground);this.#r={seeds:l,strain:function(e,t,n,r){let i=new Float32Array(e.count*3),{worldSize:a,cellSize:o,tankOrigin:s,timeStep:c,stiffness:l}=n,u=-r[1]*(c**2/o);if(!(u>0))return i;let[d,f,p]=a,m=(t,n)=>{let r=(e.positions[t*3+n]-s[n])/o;return Math.min(Math.max(Math.floor(r),0),a[n]-1)},h=new Int32Array(d*p).fill(-1),g=0;for(let t=0;t<e.count;t++){let e=m(t,0)+d*m(t,2);h[e]===-1&&(h[e]=g++)}let _=new Float32Array(g*f),v=e=>h[m(e,0)+d*m(e,2)]*f+m(e,1),y=t.map(e=>e.density/1e3);for(let t=0;t<e.count;t++)_[v(t)]+=y[e.materials[t]];for(let e=0;e<g;e++){let t=0;for(let n=f-1;n>=0;n--){let r=_[e*f+n];_[e*f+n]=t+r/2,t+=r}}let b=l*lu;for(let n=0;n<e.count;n++){let r=t[e.materials[n]],a=(e.positions[n*3+1]-s[1])/o,c=v(n),l=a-Math.floor(a)-.5,d=4*(r.density/1e3),f=Math.max(_[c]-l*d,0)*u/d,p=f*(1-Math.sin(r.friction*Math.PI/180)),m=-(f+2*p)/(5*b),h=(-p-b*m)/(2*b);i[n*3]=h,i[n*3+1]=(-f-b*m)/(2*b),i[n*3+2]=h}return i}(l,this.materials,t,n)};let u={...t,maxParticles:Math.max(t.maxParticles,l.count)},d=u.maxParticles*Cl(c),{maxStorageBufferBindingSize:f,maxComputeWorkgroupsPerDimension:p}=e.limits;if(d>f||u.maxParticles>p*64)throw new A(`invalid-option`,`This GPU cannot hold that many particles`);let{floor:m,colliderFriction:h,dryingTime:g}=this.#t;return new rm(e,u,{materials:this.materials,ground:this.ground,floor:m,colliderFriction:h,dryingTime:g,sleep:i,sleepSpeed:a,activeLists:o,sortEvery:s,packParticles:c,...r})}pour(e){this.#r&&e.addSeeds(this.#r.seeds,this.#r.strain)}emit(e,t,n,r){for(let i of n){if(e.room===0)return;let n=this.materialIndex(i.material),a=t.emit(i,r,e.config.particleSpacing);e.addParticles({positions:a,material:n,wetness:i.wetness??this.materials[n].wetness,velocity:i.velocity})}}};function vm(e){let{floorColor:t=`#d3dcdb`,colliderColor:n=`#3f7fa6`,grain:r=1,background:i=`transparent`}=e;return{floor:t===null?null:_f(t),solid:_f(n),grain:Math.max(r,0),background:i===`transparent`?[0,0,0,0]:[..._f(i),1]}}var ym=tl(`Frame`,{view:`mat4x4f`,projection:`mat4x4f`,cameraPosition:`vec3f`,particleRadius:`f32`,cameraForward:`vec3f`,cellSize:`f32`,cameraRight:`vec3f`,lead:`f32`,cameraUp:`vec3f`,hasGround:`u32`,tankMin:`vec3f`,tileSize:`f32`,tankMax:`vec3f`,floorThickness:`f32`,floorColor:`vec3f`,grain:`f32`,background:`vec4f`,resolution:`vec2f`,speedUnit:`f32`,thinWalls:`vec4u`,windowMin:`vec2f`,windowMax:`vec2f`,gridSize:`vec2u`,isWindowed:`u32`});function bm(e,t){let{label:n,geometry:r,depthFormat:i,constants:a}=t,o=e.createShaderModule({label:n,code:t.code.join(`
`)}),s={label:n,layout:`auto`,vertex:{module:o,entryPoint:r===`quads`?`vertexMain`:`fullscreenVertex`,...a&&r===`quads`&&{constants:a}},fragment:{module:o,entryPoint:t.fragment??`fragmentMain`,targets:[...t.targets],...a&&{constants:a}},primitive:{topology:r===`quads`?`triangle-strip`:`triangle-list`},...i&&{depthStencil:{format:i,depthCompare:`less`,depthWriteEnabled:!0}}};return new yc(e,n,()=>e.createRenderPipeline(s),()=>e.createRenderPipelineAsync(s))}function xm(e,t,n){return new bc(()=>e.createBindGroup({layout:t.handle.getBindGroupLayout(0),entries:n.flatMap((e,t)=>e?[{binding:t,resource:e}]:[])}))}function Sm(e,t){let{pipeline:n,bindings:r,targets:i,depth:a,quads:o,timing:s}=t,c=e.beginRenderPass({label:n.label,colorAttachments:i.map(e=>({view:e,loadOp:`clear`,storeOp:`store`})),...s,...a&&{depthStencilAttachment:{view:a,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`discard`}}});c.setPipeline(n.handle),c.setBindGroup(0,r.handle),o===void 0?c.draw(3):c.drawIndirect(o,0),c.end()}var Cm=class{device;width;height;#e=[];constructor(e,t,n){this.device=e,this.width=t,this.height=n}createView(e,t,n=1){let r=this.device.createTexture({label:e,format:t,size:[Math.ceil(this.width/n),Math.ceil(this.height/n)],usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});return this.#e.push(r),r.createView()}destroy(){for(let e of this.#e)e.destroy()}},wm=`// Gaussian blur of the height along one axis. The first pass also puts the solid ground in.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var source: texture_2d<f32>;
@group(0) @binding(2) var<storage, read> ground: array<vec2f>;

override directionX: i32;
override directionY: i32;

const RADIUS = 3;

fn heightAt(pixel: vec2i, size: vec2i) -> f32 {
  let inside = clamp(pixel, vec2i(0), size - 1);
  let height = textureLoad(source, inside, 0).x;
  if (frame.hasGround == 0u || directionX == 0) {
    return height;
  }
  let across = frame.windowMax - frame.windowMin;
  let point = frame.windowMin + (vec2f(inside) + 0.5) / vec2f(size) * across;
  return max(height, groundHeight(point, gridSizeAcross()));
}

@fragment
fn fragmentMain(@builtin(position) position: vec4f) -> @location(0) f32 {
  let size = vec2i(textureDimensions(source));
  var total = 0.0;
  var totalWeight = 0.0;
  for (var i = -RADIUS; i <= RADIUS; i++) {
    let weight = exp(-f32(i * i) * 3.0 / f32(RADIUS * RADIUS));
    total += weight * heightAt(vec2i(position.xy) + vec2i(directionX, directionY) * i, size);
    totalWeight += weight;
  }
  return total / totalWeight;
}
`,Tm=`@vertex
fn fullscreenVertex(@builtin(vertex_index) vertex: u32) -> @builtin(position) vec4f {
  // One triangle that covers the screen.
  let corner = vec2f(f32((vertex << 1u) & 2u), f32(vertex & 2u));
  return vec4f(corner * 2.0 - 1.0, 0.0, 1.0);
}
`,Em=`// The solid ground under the particles. Needs \`ground\`, with heights in cells.

// See grid.wgsl for how a window is stored.
fn groundIndex(column: vec2u) -> u32 {
  let stored = column % frame.gridSize;
  return stored.x + frame.gridSize.x * stored.y;
}

fn groundHeight(point: vec2f, gridSize: vec2f) -> f32 {
  let p = clamp((point - frame.tankMin.xz) / frame.cellSize - 0.5, vec2f(0.0), gridSize - 1.0);
  let low = vec2u(p);
  let high = min(low + 1u, vec2u(gridSize) - 1u);
  let f = p - vec2f(low);
  return frame.cellSize * mix(
    mix(ground[groundIndex(low)].x, ground[groundIndex(vec2u(high.x, low.y))].x, f.x),
    mix(ground[groundIndex(vec2u(low.x, high.y))].x, ground[groundIndex(high)].x, f.x),
    f.y,
  );
}

fn gridSizeAcross() -> vec2f {
  return round((frame.tankMax.xz - frame.tankMin.xz) / frame.cellSize);
}
`,eh=`// How much light reaches each place, worked out from the height of the material seen from above.
// Red is the sun, green the open sky and blue the height in metres.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var heights: texture_2d<f32>;

const SHADOW_STEPS = 28;
const SKY_DIRECTIONS = 8;
const SKY_STEPS = 4;
// Tangent of the angle over which the edge of a shadow fades.
const SUN_SOFTNESS = 0.12;

fn heightAt(point: vec2f) -> f32 {
  let uv = (point - frame.windowMin) / (frame.windowMax - frame.windowMin);
  // Beyond the walls there is nothing to block the light, and nothing is known beyond a window.
  if (any(uv < vec2f(0.0)) || any(uv > vec2f(1.0))) {
    return 0.0;
  }
  let size = vec2f(textureDimensions(heights));
  let p = uv * size - 0.5;
  let low = vec2i(floor(p));
  let last = vec2i(size) - 1;
  let f = p - vec2f(low);
  let a = textureLoad(heights, clamp(low, vec2i(0), last), 0).x;
  let b = textureLoad(heights, clamp(low + vec2i(1, 0), vec2i(0), last), 0).x;
  let c = textureLoad(heights, clamp(low + vec2i(0, 1), vec2i(0), last), 0).x;
  let d = textureLoad(heights, clamp(low + vec2i(1, 1), vec2i(0), last), 0).x;
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

@fragment
fn fragmentMain(@builtin(position) position: vec4f) -> @location(0) vec4f {
  let size = frame.windowMax - frame.windowMin;
  let point = frame.windowMin + position.xy / vec2f(textureDimensions(heights)) * size;
  let height = heightAt(point);
  let start = height + 0.4 * frame.cellSize;

  let sun = normalize(SUN_DIRECTION);
  let rise = sun.y / length(sun.xz);
  let towards = normalize(sun.xz);
  let reach = (frame.tankMax.y - height) / rise;
  var open = 1.0;
  for (var i = 1; i <= SHADOW_STEPS; i++) {
    let share = f32(i) / f32(SHADOW_STEPS);
    // Smaller steps close by, where they matter most.
    let distance = reach * share * share + 0.5 * frame.cellSize;
    let clearance = start + distance * rise - heightAt(point + towards * distance);
    open = min(open, 0.5 + clearance / (distance * SUN_SOFTNESS * 2.0));
  }

  var sky = 0.0;
  for (var i = 0; i < SKY_DIRECTIONS; i++) {
    let angle = f32(i) * 6.2831853 / f32(SKY_DIRECTIONS);
    let direction = vec2f(cos(angle), sin(angle));
    var horizon = 0.0;
    for (var j = 1; j <= SKY_STEPS; j++) {
      let distance = frame.cellSize * 1.5 * f32(j * j);
      horizon = max(horizon, (heightAt(point + direction * distance) - height) / distance);
    }
    // Share of the sky above the horizon in this direction.
    sky += 1.0 - horizon / sqrt(1.0 + horizon * horizon);
  }
  return vec4f(smoothstep(0.0, 1.0, open), sky / f32(SKY_DIRECTIONS), height, 0.0);
}
`,th=`// The same light as in webgpu-water-physics, so both look right in one picture.

const SUN_DIRECTION = vec3f(0.42, 0.82, 0.38);
const SUN_COLOR = vec3f(1.0, 0.97, 0.92);
`,nh=`// Looks straight down and records the height of the material, in metres above the floor.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<storage, read> particles: array<StoredParticle>;
@group(0) @binding(2) var<storage, read> visible: array<u32>;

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
  let index = visible[instance];
  let corner = vec2f(f32(vertex & 1u), f32(vertex >> 1u)) * 2.0 - 1.0;
  let center = particlePosition(index) * frame.cellSize + frame.tankMin;
  // Flying grains would throw shadows as thick as walls.
  let radius = select(0.0, frame.particleRadius, particleDensity(index) > 0.35);
  let place = center.xz + corner * radius - frame.windowMin;
  let uv = place / (frame.windowMax - frame.windowMin);
  // Higher is nearer, so the depth test keeps the top layer.
  let depth = clamp(1.0 - (center.y - frame.tankMin.y) / (frame.tankMax.y - frame.tankMin.y), 0.0, 1.0);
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
`,rh=2,ih=`r32float`,ah=`depth32float`,oh=`rgba16float`,sh=class{output;#e;#t;constructor(e,t,n){let{device:r,config:i}=e;this.#e=new Cm(r,i.gridSize[0]*rh,i.gridSize[2]*rh);let a=this.#e.createView(`height`,ih),o=this.#e.createView(`height scratch`,ih),s=this.#e.createView(`height depth`,ah);this.output=this.#e.createView(`light map`,oh);let c=bm(r,{label:`height`,code:[ym.wgsl,Sl(e.packed),nh],geometry:`quads`,targets:[{format:ih}],depthFormat:ah}),l=(e,t)=>bm(r,{label:`blur height`,code:[ym.wgsl,Tm,Em,wm],geometry:`fullscreen`,targets:[{format:ih}],constants:{directionX:e,directionY:t}}),u=bm(r,{label:`light map`,code:[ym.wgsl,th,Tm,eh],geometry:`fullscreen`,targets:[{format:oh}]}),d={buffer:n},f={buffer:e.land?.cover??e.groundBuffer},p=(e,t,n)=>({pipeline:e,bindings:xm(r,e,t),targets:[n]});this.#t=[{pipeline:c,bindings:xm(r,c,[d,{buffer:e.particleBuffer},{buffer:t.list}]),targets:[a],depth:s,quads:t.draw},p(l(1,0),[d,a,f],o),p(l(0,1),[d,o,f],a),p(u,[d,a],this.output)]}render(e,t){for(let n of this.#t)Sm(e,{...n,timing:t?.pass(`light`)})}destroy(){this.#e.destroy()}},ch=`// The look of single grains. Far more of them are drawn than are simulated.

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

// The same for a cell of an endless grid.
fn randomAt(cell: vec3f) -> vec3f {
  return random(vec3u(vec3i(cell) + 1048576));
}
`,lh=`// Color and relief of the material at a place. One pattern runs through all of the ground, so nothing
// shows where one particle ends and the next begins.

struct GrainLook {
  // Multiplies the color of the material.
  tint: vec3f,
  // Added to the normal.
  tilt: vec3f,
}

// Clods of soil, relative to the size of a grain.
const CLOD_SIZE = 5.0;
const PATCH_SIZE = 23.0;

// Every pattern is laid out in cells. They are turned to an odd angle, a different one for each
// pattern, because along the axes they would line up with the ground and show as rows and columns.
const GRAIN_TURN = mat3x3f(
  0.7866, 0.6171, -0.0210,
  -0.3708, 0.4992, 0.7832,
  0.4938, -0.6082, 0.6214,
);
const LUMP_TURN = mat3x3f(
  0.7083, 0.2891, -0.6440,
  -0.4561, 0.8837, -0.1050,
  0.5388, 0.3681, 0.7578,
);

// Smooth noise from 0 to 1 in w, and its slope in xyz.
fn lumps(point: vec3f) -> vec4f {
  let place = LUMP_TURN * point;
  let low = floor(place);
  let f = place - low;
  let u = f * f * (3.0 - 2.0 * f);
  let du = 6.0 * f * (1.0 - f);
  let a = vec2f(randomAt(low).x, randomAt(low + vec3f(1, 0, 0)).x);
  let b = vec2f(randomAt(low + vec3f(0, 1, 0)).x, randomAt(low + vec3f(1, 1, 0)).x);
  let c = vec2f(randomAt(low + vec3f(0, 0, 1)).x, randomAt(low + vec3f(1, 0, 1)).x);
  let d = vec2f(randomAt(low + vec3f(0, 1, 1)).x, randomAt(low + vec3f(1, 1, 1)).x);
  let near = mix(a, b, u.y);
  let far = mix(c, d, u.y);
  let ends = mix(near, far, u.z);
  let slope = vec3f(
    ends.y - ends.x,
    mix(mix(b.x - a.x, b.y - a.y, u.x), mix(d.x - c.x, d.y - c.y, u.x), u.z),
    mix(far.x - near.x, far.y - near.y, u.x),
  );
  return vec4f((slope * du) * LUMP_TURN, mix(ends.x, ends.y, u.x));
}

struct Grain {
  // In grain sizes, like the place that was asked for.
  center: vec3f,
  chance: vec3f,
  // 0 on the border with the next one.
  inside: f32,
}

// The nearest of the points that are strewn through space decides which grain this is.
fn grainAt(point: vec3f) -> Grain {
  let place = GRAIN_TURN * point;
  let base = floor(place - 0.5);
  var first = 1e9;
  var second = 1e9;
  var grain: Grain;
  for (var i = 0u; i < 8u; i++) {
    let cell = base + vec3f(vec3u(i, i >> 1u, i >> 2u) & vec3u(1u));
    let chance = randomAt(cell);
    let center = cell + 0.15 + 0.7 * chance;
    let gap = distance(center, place);
    if (gap < first) {
      second = first;
      first = gap;
      grain = Grain(center, chance, 0.0);
    } else {
      second = min(second, gap);
    }
  }
  // Multiplying from the left turns back.
  grain.center = grain.center * GRAIN_TURN;
  grain.inside = second - first;
  return grain;
}

// \`place\` is in metres and \`pixel\` the size of a pixel there. What is smaller than that would only
// flicker, so it fades into its average.
fn grainLook(material: Material, place: vec3f, pixel: f32) -> GrainLook {
  let size = material.grainSize;
  let strength = material.variation * frame.grain;
  let sharp = smoothstep(0.7, 2.5, size / pixel);
  let blurry = smoothstep(0.7, 2.5, CLOD_SIZE * size / pixel);
  var brightness = 1.0;
  var warmth = 0.0;
  var tilt = vec3f(0.0);

  if (sharp > 0.0) {
    let scaled = place / size;
    let grain = grainAt(scaled);
    let other = fract(grain.chance.yzx * 57.31 + grain.chance * 13.7);
    let crack = 1.0 - smoothstep(0.0, 0.3, grain.inside);
    brightness += sharp * strength * (1.4 * (other.x - 0.5) - 0.45 * crack);
    warmth += sharp * strength * 0.25 * (other.y - 0.5);
    // Every grain has its own face towards the light, and is a little round.
    tilt += sharp * strength * (1.2 * (other.zxy - 0.5) + 0.9 * (scaled - grain.center));
  }
  if (blurry > 0.0) {
    let clods = lumps(place / (size * CLOD_SIZE));
    brightness += blurry * strength * 0.7 * (clods.w - 0.5);
    tilt -= blurry * strength * 0.5 * clods.xyz;
  }
  let patches = lumps(place / (size * PATCH_SIZE) + 7.7);
  brightness += strength * 0.45 * (patches.w - 0.5);
  tilt -= strength * 0.25 * patches.xyz;
  return GrainLook(max(brightness, 0.12) * (1.0 + warmth * vec3f(1.0, 0.0, -1.0)), tilt);
}
`,uh=`// Draws the living ground: rings of a grid around the camera, each with cells twice as large as the one
// inside of it. Where grains are moving there is a hole, with the bedrock below it.

const MAX_RINGS = 9u;

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<uniform> area: Land;
@group(0) @binding(2) var<uniform> materials: array<Material, MAX_MATERIALS>;
@group(0) @binding(3) var<uniform> rings: array<Ring, MAX_RINGS>;
@group(0) @binding(4) var<storage, read> land: array<LandColumn>;

struct LandVertex {
  @builtin(position) clip: vec4f,
  @location(0) world: vec3f,
  @location(1) distance: f32,
  @location(2) @interpolate(flat) isBed: u32,
}

struct LandOutput {
  @location(0) distance: f32,
  @location(1) color: vec4f,
  @location(2) normal: vec4f,
}

// Corners over which a ring turns into the coarser one around it.
const BLEND = 10.0;
const SEABED_COLOR = vec3f(0.16, 0.27, 0.24);
// A thin layer of something else does not count, in cells.
const DUST = 0.25;
const LINE_INSET = 0.22;
// Metres above the sea that are wet from the waves.
const SPLASH = 0.2;

fn worldCells() -> vec2f {
  return round((frame.tankMax.xz - frame.tankMin.xz) / frame.cellSize);
}

fn indexAt(column: vec2f) -> u32 {
  let size = worldCells();
  let inside = vec2u(clamp(column, vec2f(0.0), size - 1.0));
  return inside.x + u32(size.x) * inside.y;
}

// Heights are those in the middle of each column.
fn heightAt(place: vec2f, isBed: bool) -> f32 {
  let low = floor(place - 0.5);
  let f = place - 0.5 - low;
  var heights: vec4f;
  for (var i = 0u; i < 4u; i++) {
    let index = indexAt(low + vec2f(vec2u(i & 1u, i >> 1u)));
    heights[i] = select(land[index].height, bedOf(land[index].layers), isBed);
  }
  return mix(mix(heights.x, heights.y, f.x), mix(heights.z, heights.w, f.x), f.y);
}

// Cells by which the surface dives below the grains that are drawn there. Loose ground comes and goes in
// blocks, but this follows the focus evenly.
const DIVE = 1.5;
// Further out than this, the ground may already be firm again.
const LAG = 2.0 * f32(BLOCK_SIZE);

fn diveAt(place: vec2f) -> f32 {
  let away = abs(place - area.focus);
  let inwards = area.release - LAG - max(away.x, away.y);
  return select(1.0, saturate(inwards / max(area.blend, 1e-3)), area.blend > 0.0);
}

fn toPavement(place: vec2f) -> f32 {
  let low = floor(place - 0.5);
  let f = place - 0.5 - low;
  var gaps: vec4f;
  for (var i = 0u; i < 4u; i++) {
    gaps[i] = pavementGap(land[indexAt(low + vec2f(vec2u(i & 1u, i >> 1u)))].state);
  }
  return mix(mix(gaps.x, gaps.y, f.x), mix(gaps.z, gaps.w, f.x), f.y);
}

@vertex
fn vertexMain(@builtin(vertex_index) vertex: u32, @builtin(instance_index) index: u32) -> LandVertex {
  let across = rings[index].across;
  let half = rings[index].half;
  let spacing = rings[index].spacing;
  var corner = vec2f(vec2u(vertex % across, vertex / across));
  if (half > 0.0) {
    // Every second corner slides into the one before, until the edge is that of the next ring.
    let off = abs(corner - half);
    let turned = clamp((max(off.x, off.y) - half + BLEND + 1.0) / BLEND, 0.0, 1.0);
    corner -= fract(corner * 0.5) * 2.0 * turned;
  }
  let place = rings[index].corner + corner * spacing;
  let isBed = half == 0.0;
  let column = land[indexAt(place)].state;
  let isUnder = !isBed && (column & LOOSE) != 0u && (column & CHANGED) != 0u;
  let height = heightAt(place, isBed) - select(0.0, DIVE * diveAt(place), isUnder);
  let world = vec3f(place.x, height, place.y) * frame.cellSize + frame.tankMin;
  let view = frame.view * vec4f(world, 1.0);
  return LandVertex(frame.projection * view, world, -view.z, u32(isBed));
}

fn encodeSrgb(linear: vec3f) -> vec3f {
  let curved = 1.055 * pow(max(linear, vec3f(0.0)), vec3f(1.0 / 2.4)) - 0.055;
  return select(curved, linear * 12.92, linear <= vec3f(0.0031308));
}

@fragment
fn fragmentMain(in: LandVertex) -> LandOutput {
  let place = (in.world.xz - frame.tankMin.xz) / frame.cellSize;
  let size = worldCells();
  let own = land[indexAt(place)].state;
  let isLoose = (own & LOOSE) != 0u;
  // The bedrock goes on below the sides of a hole.
  let isCovered = !isLoose || (own & CHANGED) == 0u || diveAt(place) < 1.0;
  let isShown = select(isCovered, isLoose, in.isBed == 1u);
  // Under the sea, the ground goes on beyond the world as it is at the border.
  let isOutside = any(place < vec2f(0.0)) || any(place >= size);
  let isSunken = land[indexAt(place)].height < area.seaLevel;
  if ((isOutside && !isSunken) || !isShown) {
    discard;
  }
  let isBed = in.isBed == 1u;
  let pixel = in.distance * 2.0 * length(frame.cameraUp) / frame.resolution.y;
  let step = max(1.0, 0.75 * pixel / frame.cellSize);
  let normal = normalize(vec3f(
    heightAt(place - vec2f(step, 0.0), isBed) - heightAt(place + vec2f(step, 0.0), isBed),
    2.0 * step,
    heightAt(place - vec2f(0.0, step), isBed) - heightAt(place + vec2f(0.0, step), isBed),
  ));

  // Where two materials meet, each grain belongs to one or the other.
  let chance = randomAt(floor(in.world / max(0.025, 1.5 * pixel)));
  let index = indexAt(place + (chance.xy - 0.5) * 1.8);
  let layers = land[index].layers;
  let state = land[index].state;
  var kind = select(soilOf(layers), topOf(layers), crustOf(state) > DUST && !isBed);
  if ((state & BARE) == 0u && coverOf(layers) != area.pavement) {
    kind = coverOf(layers);
  }
  var paint = 0.0;
  if (area.pavement < MAX_MATERIALS) {
    let gap = toPavement(place);
    let here = indexAt(place);
    let isClear = land[here].height - bedOf(land[here].layers) < DUST || isBed;
    if (gap < 0.0 && isClear) {
      kind = area.pavement;
      let line = abs(-gap - LINE_INSET - 0.5 * area.edgeLine);
      paint = 0.85 * smoothstep(0.5 * area.edgeLine + pixel, 0.5 * area.edgeLine, line) *
        select(0.0, 1.0, area.edgeLine > 0.0) * (0.75 + 0.5 * chance.z);
    }
  }
  let material = materials[kind];
  // Nothing is the same all over.
  let far = lumps(vec3f(in.world.x, 0.0, in.world.z) / 13.0).w - 0.5;
  let near = lumps(vec3f(in.world.x, 0.0, in.world.z) / 3.1 + 5.3).w - 0.5;
  var color = material.color * (1.0 + 0.3 * far + 0.16 * near) *
    (1.0 + 0.1 * far * vec3f(1.0, 0.0, -1.0));
  if ((state & PRESSED) != 0u && kind != area.pavement) {
    color *= 0.72;
  }
  color = mix(color, vec3f(0.82, 0.81, 0.76), clamp(paint, 0.0, 1.0));

  let aboveSea = in.world.y - frame.tankMin.y - area.seaLevel * frame.cellSize;
  // Whatever lies on the floor of the sea is dull, and light has to get through the water twice.
  let sunken = smoothstep(0.25, 1.5, -aboveSea) * select(0.0, 1.0, (own & WET) != 0u);
  color = mix(color, SEABED_COLOR, 0.8 * sunken);
  let washed = 0.75 * (1.0 - smoothstep(0.3 * SPLASH, SPLASH, aboveSea + 0.05 * near));
  let wetness = select(area.wetnessLow[kind % 4u], area.wetnessHigh[kind % 4u], kind >= 4u);
  return LandOutput(
    in.distance,
    vec4f(encodeSrgb(color), max(wetness, washed)),
    vec4f(normal, material.grainSize),
  );
}
`,dh=tl(`Ring`,{corner:`vec2f`,spacing:`f32`,across:`u32`,half:`f32`}),fh=80,ph=161,mh=class{#e;#t;#n;#r=new il(dh,9);#i;#a;#o;#s;#c;#l=[];#u;#d;constructor(e,t,n,r){let{device:i,config:a}=e;this.#e=i,this.#t=e,this.#n=t;let{worldSize:o,gridSize:s}=a,c=2*Math.max(o[0],o[2])/fh;this.#i=Math.min(Math.ceil(Math.log2(c))+1,8);let{UNIFORM:l,COPY_DST:u,INDEX:d}=GPUBufferUsage;this.#a=i.createBuffer({label:`land rings`,size:this.#r.data.byteLength,usage:l|u});let f=[],p=(e,t,n)=>{let r=f.length;for(let r=0;r<t-1;r++)for(let t=0;t<e-1;t++){if(n(t,r))continue;let[i,a]=[r*e+t,(r+1)*e+t];f.push(i,a,i+1,i+1,a,a+1)}return{first:r,count:f.length-r}},m=(e,t)=>e>=fh/2+t&&e<fh*1.5+t;this.#s=[p(ph,ph,()=>!1),...[0,1,2,3].map(e=>p(ph,ph,(t,n)=>m(t,e&1)&&m(n,e>>1)))],this.#c=p(s[0],s[2],()=>!1);let h=new Uint32Array(f);this.#o=i.createBuffer({label:`land triangles`,size:h.byteLength,usage:d|u}),i.queue.writeBuffer(this.#o,0,h);let g=i.createShaderModule({label:`land surface`,code:[ym.wgsl,dh.wgsl,`const BLOCK_SIZE = 4u;`,ru.wgsl,bl,nf,ch,lh,uh].join(`
`)});this.#u=i.createRenderPipeline({label:`land surface`,layout:`auto`,vertex:{module:g,entryPoint:`vertexMain`},fragment:{module:g,entryPoint:`fragmentMain`,targets:r.targets.map(e=>({format:e}))},depthStencil:{format:r.depth,depthCompare:`less`,depthWriteEnabled:!0}}),this.#d=i.createBindGroup({layout:this.#u.getBindGroupLayout(0),entries:[n,t.settings,e.materialBuffer,this.#a,t.columns].map((e,t)=>({binding:t,resource:{buffer:e}}))})}place({position:e,forward:t}){let{config:n,origin:r}=this.#t,{cellSize:i,tankOrigin:a}=n,o=e[1]-a[1]-this.#n.options.seaLevel,s=Math.min(t[1]<-.05?o/-t[1]:1/0,fh*i*.7),c=[0,2].map(n=>(e[n]+t[n]*s-a[n])/i),l=[];for(let e=0;e<this.#i;e++){let t=2**e,n=c.map(e=>Math.floor(e/(2*t))*2*t),r=l.map((e,r)=>(e-n[r])/t);this.#l[e]=e===0?0:1+r[0]+2*r[1],l=n,this.#r.set(e,{corner:n.map(e=>e-fh*t),spacing:t,across:ph,half:fh})}this.#r.set(8,{corner:[r[0]+.5,r[2]+.5],spacing:1,across:n.gridSize[0],half:0}),this.#e.queue.writeBuffer(this.#a,0,this.#r.data)}draw(e){e.setPipeline(this.#u),e.setBindGroup(0,this.#d),e.setIndexBuffer(this.#o,`uint32`);let t=({first:t,count:n},r)=>e.drawIndexed(n,1,t,0,r);for(let e=0;e<this.#i;e++)t(this.#s[this.#l[e]],e);t(this.#c,8)}destroy(){this.#a.destroy(),this.#o.destroy()}},hh=`// Draws the models: triangles that move with a body or stand still.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<storage, read> instances: array<Instance>;
@group(0) @binding(2) var<storage, read> bodies: array<Body>;
@group(0) @binding(3) var<uniform> shadowFrame: ShadowFrame;

struct ModelVertex {
  @builtin(position) clip: vec4f,
  @location(0) normal: vec3f,
  // Red, green, blue and shine.
  @location(1) color: vec4f,
  // From the camera plane, in metres.
  @location(2) distance: f32,
  @location(3) @interpolate(flat) grain: f32,
}

struct ModelOutput {
  @location(0) distance: f32,
  @location(1) color: vec4f,
  @location(2) normal: vec4f,
}

fn turned(rotation: vec4f, v: vec3f) -> vec3f {
  let t = 2.0 * cross(rotation.xyz, v);
  return v + rotation.w * t + cross(rotation.xyz, t);
}

// How the waves of the sea tilt a body, as a turn around an axis.
fn tilt(lift: vec3f, v: vec3f) -> vec3f {
  return v + cross(vec3f(-lift.z, 0.0, lift.y), v);
}

fn worldPosition(index: u32, local: vec3f) -> vec3f {
  let position = instances[index].position + turned(instances[index].rotation, local);
  let body = instances[index].body;
  if (body == 0u) {
    return position;
  }
  // The GPU has the newest pose, so the parts never lag behind the grains around them.
  let lift = bodies[body - 1u].lift;
  let origin = bodies[body - 1u].position + bodies[body - 1u].velocity * frame.lead +
    vec3f(0.0, lift.x, 0.0);
  return origin * frame.cellSize + frame.tankMin +
    tilt(lift, turned(bodies[body - 1u].rotation, position));
}

fn worldNormal(index: u32, local: vec3f) -> vec3f {
  let normal = turned(instances[index].rotation, local);
  let body = instances[index].body;
  if (body == 0u) {
    return normal;
  }
  return normalize(tilt(bodies[body - 1u].lift, turned(bodies[body - 1u].rotation, normal)));
}

@vertex
fn vertexMain(
  @builtin(instance_index) index: u32,
  @location(0) position: vec3f,
  @location(1) normal: vec3f,
  @location(2) color: vec4f,
) -> ModelVertex {
  let view = frame.view * vec4f(worldPosition(index, position), 1.0);
  let grain = instances[index].grain;
  return ModelVertex(frame.projection * view, worldNormal(index, normal), color, -view.z, grain);
}

@fragment
fn fragmentMain(in: ModelVertex) -> ModelOutput {
  return ModelOutput(in.distance, in.color, vec4f(normalize(in.normal), in.grain));
}

@vertex
fn shadowMain(
  @builtin(instance_index) index: u32,
  @location(0) position: vec3f,
) -> @builtin(position) vec4f {
  return shadowFrame.projection * vec4f(worldPosition(index, position), 1.0);
}

@vertex
fn farShadowMain(
  @builtin(instance_index) index: u32,
  @location(0) position: vec3f,
) -> @builtin(position) vec4f {
  return shadowFrame.farProjection * vec4f(worldPosition(index, position), 1.0);
}
`,gh=1024,_h=2048,vh=26,yh=60,bh=Tc([.42,.82,.38]),xh=`r32float`,Sh=`rgba8unorm`,Ch=`rgba16float`,wh=`depth32float`,Th=tl(`Instance`,{position:`vec3f`,body:`u32`,rotation:`vec4f`,grain:`f32`}),Eh=tl(`ShadowFrame`,{projection:`mat4x4f`,pixel:`f32`,farProjection:`mat4x4f`,farPixel:`f32`}),eg=class{shadowBuffer;shadowMap;shadowSampler;#e;#t;#n=new il(Th,gh);#r=new il(Eh);#i;#a;#o;#s=new Map;#c=null;#l=[];#u;#d=[];#f=!0;#p;constructor(e,t){let{device:n}=e;this.#e=n,this.#t=e,this.#a=t,this.#p=e.land?new mh(e,e.land,t,{targets:[xh,Sh,Ch],depth:wh}):null;let{STORAGE:r,UNIFORM:i,COPY_DST:a}=GPUBufferUsage;this.#i=n.createBuffer({label:`models`,size:Th.size*gh,usage:r|a}),this.shadowBuffer=n.createBuffer({label:`model shadow frame`,size:Eh.size,usage:i|a}),this.#o=n.createTexture({label:`model shadows`,format:wh,size:[_h,_h,2],usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),this.shadowMap=this.#o.createView({dimension:`2d-array`}),this.#u=[0,1].map(e=>this.#o.createView({dimension:`2d`,baseArrayLayer:e,arrayLayerCount:1})),this.shadowSampler=n.createSampler({compare:`less`,magFilter:`linear`,minFilter:`linear`})}setModels(e){if(this.#l=e.filter(e=>e.visible!==!1),this.#l.length>gh)throw new A(`invalid-option`,`At most ${gh} models can be drawn`);let t=new Set(e.map(e=>e.mesh));for(let[e,{buffer:n}]of this.#s)t.has(e)||(n.destroy(),this.#s.delete(e));for(let e of t)this.#s.has(e)||this.#s.set(e,this.#v(e));if(this.#l.length===0)return;this.#l.forEach((e,t)=>{let n=e.body?this.#t.colliders.bodies.indexOf(e.body):-1;this.#n.set(t,{position:e.position??[0,0,0],rotation:e.rotation??ud,body:n+1,grain:e.mesh.grain??0})});let n=Th.size*this.#l.length;this.#e.queue.writeBuffer(this.#i,0,this.#n.data,0,n)}createImages(e){return{distance:e.createView(`model distance`,xh),color:e.createView(`model color`,Sh),normal:e.createView(`model normal`,Ch),depth:e.createView(`model depth`,wh)}}render(e,t,n,r){let i=this.#l.length>0;if(!i&&!this.#f&&!this.#p)return;this.#p?.place(n),this.#f=i;let a=this.#l.map(e=>this.#h(e)),o=this.#_(a),s=i?this.#c??=this.#y():null,c=e.beginRenderPass({label:`model shadows`,colorAttachments:[],depthStencilAttachment:{view:this.#u[0],depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`store`},...r?.pass(`models`)});s&&this.#g(c,s.shadow,s.shadowBindings,o),c.end(),s&&this.#m(e,s);let l=e.beginRenderPass({label:`models`,colorAttachments:[t.distance,t.color,t.normal].map(e=>({view:e,loadOp:`clear`,storeOp:`store`})),depthStencilAttachment:{view:t.depth,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`discard`},...r?.pass(`models`)});if(this.#p?.draw(l),s){let e=a.map(e=>rg(e,n));this.#g(l,s.image,s.imageBindings,e)}l.end()}invalidate(){this.#f=!0}destroy(){this.#i.destroy(),this.shadowBuffer.destroy(),this.#o.destroy(),this.#p?.destroy();for(let{buffer:e}of this.#s.values())e.destroy();this.#s.clear()}#m(e,t){if(!this.#t.config.isWindowed)return;let n=this.#l.filter(e=>e.still);if(n.length===this.#d.length&&n.every((e,t)=>e===this.#d[t]))return;this.#d=n;let r=e.beginRenderPass({label:`far model shadows`,colorAttachments:[],depthStencilAttachment:{view:this.#u[1],depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`store`}}),i=this.#l.map(e=>e.still===!0);this.#g(r,t.farShadow,t.farShadowBindings,i),r.end()}#h({mesh:e,body:t,position:n=[0,0,0]}){let{radius:r}=this.#s.get(e);if(!t)return{center:n,radius:r};let i=I(t.rotation??ud,n);return{center:j(t.position,i),radius:r+.5}}#g(e,t,n,r){e.setPipeline(t),e.setBindGroup(0,n),this.#l.forEach((t,n)=>{if(!r[n])return;let{buffer:i,vertices:a}=this.#s.get(t.mesh);e.setVertexBuffer(0,i),e.draw(a,1,0,n)})}#_(e){let{config:t,origin:n}=this.#t,r=e.map(()=>!0);if(e.length===0)this.#r.set(0,{pixel:0,farPixel:0});else if(t.isWindowed){let{gridSize:i,tankOrigin:a,cellSize:o}=t,s=j(a,M(j(n,[i[0]/2,0,i[2]/2]),o)),c=[s[0],t.tank.height/2,s[2]];this.#r.set(0,{projection:ng(c,vh,yh),pixel:52/_h}),r=e.map(e=>{let t=xc(e.center,c),n=Sc(t,bh);return Math.sqrt(Math.max(Sc(t,t)-n**2,0))<vh*Math.SQRT2+e.radius});let l=e.filter((e,t)=>this.#l[t].still);if(l.length>0){let{center:e,radius:t}=tg(l);this.#r.set(0,{farProjection:ng(e,t,0),farPixel:2*t/_h})}else this.#r.set(0,{farPixel:0})}else{let{center:t,radius:n}=tg(e);this.#r.set(0,{projection:ng(t,n,0),pixel:2*n/_h})}return this.#e.queue.writeBuffer(this.shadowBuffer,0,this.#r.data),r}#v({positions:e,normals:t,colors:n}){let r=e.length/3;if(r%3!=0||t.length!==e.length||n.length!==r*4)throw new A(`invalid-option`,`The arrays of a mesh do not have matching lengths`);let i=new Float32Array(r*10),a=0;for(let o=0;o<r;o++){let r=e.subarray(o*3,o*3+3);i.set(r,o*10),i.set(t.subarray(o*3,o*3+3),o*10+3),i.set(n.subarray(o*4,o*4+4),o*10+6),a=Math.max(a,Math.hypot(...r))}let o=this.#e.createBuffer({label:`mesh`,size:Math.max(i.byteLength,4),usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});return this.#e.queue.writeBuffer(o,0,i),{buffer:o,vertices:r,radius:a}}#y(){let e=this.#e,t=e.createShaderModule({label:`models`,code:[ym.wgsl,Th.wgsl,Eh.wgsl,nu,hh].join(`
`)}),n=[{arrayStride:40,attributes:[{shaderLocation:0,offset:0,format:`float32x3`},{shaderLocation:1,offset:12,format:`float32x3`},{shaderLocation:2,offset:24,format:`float32x4`}]}],r=e.createRenderPipeline({label:`models`,layout:`auto`,vertex:{module:t,entryPoint:`vertexMain`,buffers:n},fragment:{module:t,entryPoint:`fragmentMain`,targets:[{format:xh},{format:Sh},{format:Ch}]},primitive:{cullMode:`back`},depthStencil:{format:wh,depthCompare:`less`,depthWriteEnabled:!0}}),i=r=>e.createRenderPipeline({label:`model shadows`,layout:`auto`,vertex:{module:t,entryPoint:r,buffers:n},depthStencil:{format:wh,depthCompare:`less`,depthWriteEnabled:!0,depthBias:1,depthBiasSlopeScale:2}}),a=i(`shadowMain`),o=i(`farShadowMain`),s=this.#t.colliders.bodies.bodyBuffer,c=(t,n)=>e.createBindGroup({layout:t.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.#a}},{binding:1,resource:{buffer:this.#i}},{binding:2,resource:{buffer:s}},...n?[{binding:3,resource:{buffer:this.shadowBuffer}}]:[]]});return{image:r,shadow:a,farShadow:o,imageBindings:c(r,!1),shadowBindings:c(a,!0),farShadowBindings:c(o,!0)}}};function tg(e){let t=t=>[0,1,2].map(n=>e.reduce((e,{center:r,radius:i})=>t*Math.max(t*e,t*r[n]+i),-t*(1/0))),[n,r]=[t(-1),t(1)],i=Math.ceil(Cc(xc(r,n))/2+.5);return{center:M(j(n,r),.5),radius:i}}function ng(e,t,n){let r=2*t/_h,i=Tc(wc([0,1,0],bh)),a=wc(bh,i),o=t=>{let n=Sc(e,t);return M(t,Math.round(n/r)*r-n)},s=j(j(e,o(i)),o(a)),c=j(s,M(bh,t+n));return function(e,t){return Array.from({length:16},(n,r)=>{let[i,a]=[r%4,Math.floor(r/4)];return[0,1,2,3].reduce((n,r)=>n+e[i+4*r]*t[r+4*a],0)})}(function(e,t,n){let r=1/(t-n);return[1/e,0,0,0,0,1/e,0,0,0,0,r,0,0,0,t*r,1]}(t,0,2*t+n),function(e,t){let n=Tc(xc(e,t)),r=Tc(wc([0,1,0],n)),i=wc(n,r);return[r[0],i[0],n[0],0,r[1],i[1],n[1],0,r[2],i[2],n[2],0,-Sc(r,e),-Sc(i,e),-Sc(n,e),1]}(c,s))}function rg({center:e,radius:t},{position:n,forward:r,right:i,up:a}){let o=xc(e,n),s=Sc(o,r);return s<-t?!1:[i,a].every(e=>{let n=Cc(e);return Math.abs(Sc(o,e))/n<s*n+t*Math.hypot(1,n)})}var ig=`// Unnormalised ray whose length along the camera axis is 1, so \`depth * ray\` is a position.
fn cameraRay(pixel: vec2f) -> vec3f {
  let screen = pixel / frame.resolution * vec2f(2.0, -2.0) + vec2f(-1.0, 1.0);
  return frame.cameraForward + frame.cameraRight * screen.x + frame.cameraUp * screen.y;
}
`,ag=`// Final image: lights the grains and puts them in the scene.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;
// Distances from the camera plane, smoothed. May be smaller than the canvas.
@group(0) @binding(2) var surface: texture_2d<f32>;
// The same before smoothing, always at full size.
@group(0) @binding(3) var rawSurface: texture_2d<f32>;
// Index of the particle in front plus 1, or 0 for none.
@group(0) @binding(4) var particleImage: texture_2d<u32>;
@group(0) @binding(5) var lightMap: texture_2d<f32>;
@group(0) @binding(6) var linearSampler: sampler;
@group(0) @binding(7) var<uniform> materials: array<Material, MAX_MATERIALS>;
@group(0) @binding(8) var<storage, read> ground: array<vec2f>;
// Alpha is 1 for those that are not drawn.
@group(0) @binding(9) var<uniform> colliderColors: array<vec4f, MAX_COLLIDERS>;
@group(0) @binding(10) var<uniform> shadowFrame: ShadowFrame;
@group(0) @binding(11) var modelShadows: texture_depth_2d_array;
@group(0) @binding(12) var shadowSampler: sampler_comparison;
// From the camera plane, in metres. 0 where there is no model.
@group(0) @binding(13) var modelDistance: texture_2d<f32>;
@group(0) @binding(14) var modelColor: texture_2d<f32>;
@group(0) @binding(15) var modelNormal: texture_2d<f32>;
@group(0) @binding(16) var<storage, read> particles: array<StoredParticle>;

const GROUND_STEPS = 48;
const GROUND_REFINEMENTS = 5;
const LAND_VARIATION = 0.32;

struct Grains {
  // Along the ray, in metres. NO_HIT for none.
  distance: f32,
  color: vec3f,
}

// Smoothed distance at a full-size pixel. With a smaller image, only neighbours at about the same
// distance count, so edges stay sharp.
fn smoothDistance(pixel: vec2i) -> f32 {
  let raw = textureLoad(rawSurface, pixel, 0).x;
  let size = vec2i(textureDimensions(surface));
  let full = vec2i(textureDimensions(rawSurface));
  if (raw == 0.0) {
    return 0.0;
  }
  if (size.x == full.x) {
    return textureLoad(surface, pixel, 0).x;
  }
  let place = (vec2f(pixel) + 0.5) * vec2f(size) / vec2f(full) - 0.5;
  let low = vec2i(floor(place));
  let f = place - vec2f(low);
  var total = 0.0;
  var totalWeight = 0.0;
  for (var i = 0; i < 4; i++) {
    let corner = vec2i(i & 1, i >> 1);
    let depth = textureLoad(surface, clamp(low + corner, vec2i(0), size - 1), 0).x;
    let share = mix(1.0 - f, f, vec2f(corner));
    let near = 1.0 - smoothstep(1.0, 3.0, abs(depth - raw) / frame.particleRadius);
    let weight = (share.x * share.y + 1e-4) * near * select(0.0, 1.0, depth > 0.0);
    total += depth * weight;
    totalWeight += weight;
  }
  return select(raw, total / totalWeight, totalWeight > 1e-5);
}

fn surfaceOffset(pixel: vec2i) -> vec4f {
  let depth = smoothDistance(pixel);
  return vec4f(cameraRay(vec2f(pixel) + 0.5) * depth, depth);
}

// Slope from the neighbour with the most similar depth, so normals do not bleed across edges.
fn surfaceSlope(center: vec4f, pixel: vec2i, step: vec2i) -> vec3f {
  let before = surfaceOffset(pixel - step);
  let after = surfaceOffset(pixel + step);
  let useAfter = after.w > 0.0 &&
    (before.w == 0.0 || abs(after.w - center.w) < abs(before.w - center.w));
  return select(center.xyz - before.xyz, after.xyz - center.xyz, useAfter);
}

fn surfaceNormal(pixel: vec2i, center: vec4f) -> vec3f {
  let right = surfaceSlope(center, pixel, vec2i(1, 0));
  let down = surfaceSlope(center, pixel, vec2i(0, 1));
  return normalize(cross(down, right));
}

// Material pressed against a wall is flat, but its particles are not.
fn flattenAgainstWalls(normal: vec3f, point: vec3f) -> vec3f {
  let facing = sign(frame.cameraPosition - 0.5 * (frame.tankMin + frame.tankMax));
  let wall = select(frame.tankMin, frame.tankMax, facing > vec3f(0.0));
  let gap = abs(point - wall) / frame.cellSize;
  let contact = (1.0 - smoothstep(vec2f(0.3), vec2f(1.0), gap.xz)) *
    smoothstep(vec2f(0.2), vec2f(0.6), normal.xz * facing.xz);
  let flattened = mix(normal, vec3f(facing.x, 0.0, 0.0), contact.x);
  return normalize(mix(flattened, vec3f(0.0, 0.0, facing.z), contact.y));
}

fn shadeGrains(dry: vec3f, wetness: f32, point: vec3f, normal: vec3f, direction: vec3f) -> vec3f {
  let light = lightAt(point, normal);
  // Water fills the gaps between grains, which swallows light and leaves a sheen.
  let wet = smoothstep(0.0, 0.8, wetness);
  let color = dry * mix(1.0, 0.45, wet);
  let ambient = mix(vec3f(0.26, 0.24, 0.22), vec3f(0.46, 0.5, 0.56), normal.y * 0.5 + 0.5);
  // Rough surfaces stay brighter towards the edge than smooth ones.
  let sun = 0.85 * pow(light.sun, 0.8);
  let lit = color * (ambient * light.sky * light.sky + sun * SUN_COLOR);
  let halfway = normalize(normalize(SUN_DIRECTION) - direction);
  let sheen = wet * light.sun * 0.12 * pow(max(dot(normal, halfway), 0.0), 40.0);
  return lit + sheen * SUN_COLOR;
}

fn roughen(normal: vec3f, tilt: vec3f) -> vec3f {
  return normalize(normal + tilt - normal * dot(tilt, normal));
}

// Where two materials meet, each grain belongs to one or the other. Without this, the round edges of
// the particles would show. \`depth\` is the distance from the camera plane.
fn particleOfGrain(pixel: vec2i, point: vec3f, depth: f32, pixelSize: f32) -> u32 {
  let own = textureLoad(particleImage, pixel, 0).x;
  var size = materials[particleKind(own - 1u) & 15u].grainSize;
  var center = vec3f(0.0);
  var chance = vec3f(0.0);
  if (size > 1.5 * pixelSize) {
    let grain = grainAt(point / size);
    center = grain.center;
    chance = grain.chance;
  } else {
    size = 1.5 * pixelSize;
    let cell = floor(GRAIN_TURN * point / size);
    center = (cell + 0.5) * GRAIN_TURN;
    chance = randomAt(cell);
  }
  let offset = (chance - 0.5) * 1.6 * frame.particleRadius;
  let place = (frame.view * vec4f(center * size + offset, 1.0)).xyz;
  let clip = frame.projection * vec4f(place, 1.0);
  let uv = clip.xy / clip.w * vec2f(0.5, -0.5) + 0.5;
  let there = vec2i(uv * frame.resolution);
  if (any(there < vec2i(0)) || any(there >= vec2i(frame.resolution))) {
    return own - 1u;
  }
  let other = textureLoad(particleImage, there, 0).x;
  let gap = abs(textureLoad(rawSurface, there, 0).x - depth);
  return select(own, other, other > 0u && gap < 3.0 * frame.particleRadius) - 1u;
}

// The pattern stays in place under material that rests. Material that moves takes its own along.
fn lookOfParticle(index: u32, material: Material, point: vec3f, pixelSize: f32) -> GrainLook {
  let velocity = particleVelocity(index);
  let moving = smoothstep(0.06, 0.3, length(velocity) * frame.speedUnit);
  var look = GrainLook(vec3f(0.0), vec3f(0.0));
  if (moving < 1.0) {
    look = grainLook(material, point, pixelSize);
  }
  if (moving > 0.0) {
    let center = (particlePosition(index) + velocity * frame.lead) * frame.cellSize + frame.tankMin;
    let start = random(vec3u(particleKind(index) >> 4u, 5u, 9u)) * 97.0 * material.grainSize;
    let own = grainLook(material, point - center + start, pixelSize);
    look.tint = mix(look.tint, own.tint, moving);
    look.tilt = mix(look.tilt, own.tilt, moving);
  }
  return look;
}

fn traceGround(direction: vec3f, limit: f32) -> Grains {
  let miss = Grains(NO_HIT, vec3f(0.0));
  // Around a window, the land has to be drawn as a model.
  if (frame.hasGround == 0u || frame.isWindowed == 1u) {
    return miss;
  }
  let origin = frame.cameraPosition;
  let tank = intersectBox(origin, direction, frame.tankMin, frame.tankMax);
  let start = max(tank.near, 0.0);
  let end = min(tank.far, limit);
  if (end <= start) {
    return miss;
  }
  let grid = gridSizeAcross();
  let entry = origin + direction * start;
  var distance = start;
  var normal = tank.normal;
  if (entry.y >= groundHeight(entry.xz, grid)) {
    var above = start;
    var below = -1.0;
    for (var i = 1; i <= GROUND_STEPS; i++) {
      let next = mix(start, end, f32(i) / f32(GROUND_STEPS));
      let point = origin + direction * next;
      if (point.y < groundHeight(point.xz, grid)) {
        below = next;
        break;
      }
      above = next;
    }
    if (below < 0.0) {
      return miss;
    }
    for (var i = 0; i < GROUND_REFINEMENTS; i++) {
      let middle = 0.5 * (above + below);
      let point = origin + direction * middle;
      if (point.y < groundHeight(point.xz, grid)) {
        below = middle;
      } else {
        above = middle;
      }
    }
    distance = below;
    let point = (origin + direction * distance).xz;
    let step = vec2f(frame.cellSize, 0.0);
    normal = normalize(vec3f(
      groundHeight(point - step.xy, grid) - groundHeight(point + step.xy, grid),
      2.0 * frame.cellSize,
      groundHeight(point - step.yx, grid) - groundHeight(point + step.yx, grid),
    ));
  }
  let point = origin + direction * distance;
  // Without a layer of loose material there is no ground to see, just the floor.
  if (groundHeight(point.xz, grid) < 0.01 * frame.cellSize) {
    return miss;
  }
  let cell = vec2u(clamp((point.xz - frame.tankMin.xz) / frame.cellSize, vec2f(0.0), grid - 1.0));
  let material = materials[u32(ground[groundIndex(cell)].y)];
  let pixel = distance * 2.0 * length(frame.cameraUp) / frame.resolution.y;
  let look = grainLook(material, point, pixel);
  let rough = roughen(normal, look.tilt);
  return Grains(distance, shadeGrains(material.color * look.tint, 0.0, point, rough, direction));
}

// The nearest grains along a pixel's ray, no further than \`limit\`.
fn traceGrains(position: vec2f, limit: f32) -> Grains {
  let pixel = vec2i(position);
  let ray = cameraRay(position);
  let direction = normalize(ray);
  var distance = NO_HIT;
  var nearest = NO_HIT;
  let center = surfaceOffset(pixel);
  if (center.w > 0.0) {
    distance = center.w * length(ray);
    // Smoothing can push a thin layer into the ground.
    nearest = min(distance, textureLoad(rawSurface, pixel, 0).x * length(ray));
  }
  let below = traceGround(direction, min(limit, nearest));
  if (below.distance < nearest || distance >= limit) {
    return below;
  }
  let point = frame.cameraPosition + direction * distance;
  let normal = flattenAgainstWalls(surfaceNormal(pixel, center), point);
  let pixelSize = center.w * 2.0 / (frame.projection[1].y * frame.resolution.y);
  let index = particleOfGrain(pixel, point, center.w, pixelSize);
  let material = materials[particleKind(index) & 15u];
  let look = lookOfParticle(index, material, point, pixelSize);
  let rough = roughen(normal, look.tilt);
  let wetness = clamp(particleWetness(index), 0.0, 1.0);
  return Grains(distance, shadeGrains(material.color * look.tint, wetness, point, rough, direction));
}

fn decodeSrgb(color: vec3f) -> vec3f {
  return select(pow((color + 0.055) / 1.055, vec3f(2.4)), color / 12.92, color <= vec3f(0.04045));
}

// Paint, steel, rubber or glass, depending on how shiny it is.
fn shadeModel(pixel: vec2i, point: vec3f, direction: vec3f) -> vec3f {
  let look = textureLoad(modelColor, pixel, 0);
  let normal = normalize(textureLoad(modelNormal, pixel, 0).xyz);
  let albedo = decodeSrgb(look.rgb);
  let shine = look.a;
  let grain = textureLoad(modelNormal, pixel, 0).w;
  if (grain > 0.0) {
    // Land. What makes other things shine makes it wet.
    let size = distance(point, frame.cameraPosition) * 2.0 * length(frame.cameraUp) /
      frame.resolution.y;
    var material = materials[0];
    material.grainSize = grain;
    material.variation = LAND_VARIATION;
    let pattern = grainLook(material, point, size);
    return shadeGrains(albedo * pattern.tint, shine, point, roughen(normal, pattern.tilt), direction);
  }
  let light = lightAt(point, normal);
  let ambient = mix(vec3f(0.24, 0.22, 0.2), vec3f(0.46, 0.5, 0.56), normal.y * 0.5 + 0.5);
  let lit = albedo * (ambient * light.sky + 0.8 * light.sun * SUN_COLOR);
  let mirrored = reflect(direction, normal);
  let edge = pow(1.0 - max(dot(normal, -direction), 0.0), 5.0);
  let sky = mix(vec3f(0.2, 0.18, 0.16), vec3f(0.75, 0.85, 0.95), smoothstep(-0.2, 0.5, mirrored.y));
  let glint = pow(max(dot(mirrored, normalize(SUN_DIRECTION)), 0.0), mix(12.0, 180.0, shine));
  return lit + shine * (sky * (0.08 + 0.6 * edge) + 0.9 * glint * light.sun * SUN_COLOR);
}

fn encodeSrgb(linear: vec3f) -> vec3f {
  let clamped = clamp(linear, vec3f(0.0), vec3f(1.0));
  let curved = 1.055 * pow(clamped, vec3f(1.0 / 2.4)) - 0.055;
  return select(curved, clamped * 12.92, clamped <= vec3f(0.0031308));
}

@fragment
fn fragmentMain(@builtin(position) position: vec4f) -> @location(0) vec4f {
  let scene = traceScene(frame.cameraPosition, normalize(cameraRay(position.xy)));
  let grains = traceGrains(position.xy, scene.distance);
  var color = select(scene.color, vec4f(grains.color, 1.0), grains.distance < NO_HIT);
  let pixel = vec2i(position.xy);
  let ray = cameraRay(position.xy);
  let model = textureLoad(modelDistance, pixel, 0).x * length(ray);
  if (model > 0.0 && model < min(grains.distance, scene.distance)) {
    let direction = normalize(ray);
    color = vec4f(shadeModel(pixel, frame.cameraPosition + direction * model, direction), 1.0);
  }
  color += frame.background * (1.0 - color.a);
  // The browser blends the canvas with the page in sRGB, so encode before premultiplying.
  return vec4f(encodeSrgb(color.rgb / max(color.a, 1e-4)) * color.a, color.a);
}

struct LayerOutput {
  // Linear, with alpha 0 where there are no grains.
  @location(0) color: vec4f,
  // Along the ray, in metres. 0 for none.
  @location(1) distance: f32,
}

// Only the grains and models, for another renderer to put into its own scene.
@fragment
fn layerMain(@builtin(position) position: vec4f) -> LayerOutput {
  let pixel = vec2i(position.xy);
  let ray = cameraRay(position.xy);
  let model = textureLoad(modelDistance, pixel, 0).x * length(ray);
  let grains = traceGrains(position.xy, select(NO_HIT, model, model > 0.0));
  if (model > 0.0 && model < grains.distance) {
    let direction = normalize(ray);
    let color = shadeModel(pixel, frame.cameraPosition + direction * model, direction);
    return LayerOutput(vec4f(color, 1.0), model);
  }
  if (grains.distance >= NO_HIT) {
    return LayerOutput(vec4f(0.0), 0.0);
  }
  return LayerOutput(vec4f(grains.color, 1.0), grains.distance);
}
`,og=`// Finds which particle is in front at each pixel, and how far away. Particles are quads that face the
// camera and that the fragment stage treats as spheres. Everything about color comes later, once per
// pixel, since many particles overlap.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<storage, read> particles: array<StoredParticle>;
@group(0) @binding(2) var<storage, read> visible: array<u32>;
@group(0) @binding(3) var<uniform> materials: array<Material, MAX_MATERIALS>;
@group(0) @binding(4) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;
@group(0) @binding(5) var<storage, read> bodies: array<Body>;

struct QuadVertex {
  @builtin(position) clip: vec4f,
  // -1 to 1 across the particle.
  @location(0) corner: vec2f,
  @location(1) @interpolate(flat) viewZ: f32,
  @location(2) @interpolate(flat) radius: f32,
  @location(3) @interpolate(flat) index: u32,
  // Grains across the particle. Negative for a loose one, which is not more than those.
  @location(4) @interpolate(flat) grains: f32,
}

struct SurfaceOutput {
  // From the camera plane, in metres.
  @location(0) distance: f32,
  // Index of the particle plus 1, or 0 for none.
  @location(1) particle: u32,
  @builtin(frag_depth) depth: f32,
}

// Below this density a particle is drawn as the few grains that it stands for.
const LOOSE_DENSITY = 0.4;
const MOST_GRAINS = 6.0;
const TURN = 6.2831853;
// How far in the edge of a particle is frayed, so that heaps do not look like they are made of beads.
// With more than 0.3, there would be gaps between particles at rest.
const FRAY = 0.26;

// Particles are larger than the steel of a bucket is thick. Those that touch it from the inside are
// drawn a little further in, or they would show on the outside.
fn insideWalls(position: vec3f) -> vec3f {
  var place = position;
  let radius = frame.particleRadius / frame.cellSize;
  for (var i = 0u; i < 4u && frame.thinWalls[i] > 0u; i++) {
    var collider = loadCollider(frame.thinWalls[i] - 1u);
    collider.center += collider.velocity * frame.lead;
    // Twice, for the corners.
    for (var turn = 0; turn < 2; turn++) {
      let surface = colliderSurface(collider, place);
      place += surface.normal * clamp(radius - surface.distance, 0.0, 2.0 * radius);
    }
  }
  return place;
}

// Swell only moves what is drawn, so what lies in a boat has to go up and down with it.
fn liftedWithBoats(position: vec3f) -> vec3f {
  for (var i = 0u; i < 4u && frame.thinWalls[i] > 0u; i++) {
    let slot = frame.thinWalls[i] - 1u;
    if (slot < FIRST_BORROWED) {
      continue;
    }
    let lift = bodies[MAX_BODIES + slot - FIRST_BORROWED].lift;
    let collider = loadCollider(slot);
    let offset = position - collider.center;
    let place = unrotate(collider.rotation, offset);
    // As high as anything can be heaped up.
    let reach = collider.extent + vec3f(0.5, collider.extent.z, 0.5);
    if (place.y > -collider.extent.y && all(abs(place) < reach)) {
      return position + vec3f(0.0, lift.x + dot(lift.yz, offset.xz), 0.0);
    }
  }
  return position;
}

@vertex
fn vertexMain(
  @builtin(vertex_index) vertex: u32,
  @builtin(instance_index) instance: u32,
) -> QuadVertex {
  let index = visible[instance];
  let corner = vec2f(f32(vertex & 1u), f32(vertex >> 1u)) * 2.0 - 1.0;
  let ahead = particlePosition(index) + particleVelocity(index) * frame.lead;
  let position = liftedWithBoats(insideWalls(ahead));
  let center = (frame.view * vec4f(position * frame.cellSize + frame.tankMin, 1.0)).xyz;
  let radius = frame.particleRadius;
  let size = materials[particleKind(index) & 15u].grainSize;
  let pixels = radius * 0.5 * frame.resolution.y * frame.projection[1].y / max(-center.z, 1e-3);
  var grains = round(clamp(min(2.0 * radius / size, pixels), 2.0, 3.0 * MOST_GRAINS));
  if (particleDensity(index) < LOOSE_DENSITY) {
    grains = -clamp(round(0.5 * grains), 2.0, MOST_GRAINS);
  }
  // Leaves room to turn the square that loose grains are in.
  let reach = corner * select(1.0, sqrt(2.0), grains < 0.0);
  let clip = frame.projection * vec4f(center + vec3f(reach * radius, 0.0), 1.0);
  return QuadVertex(clip, reach, center.z, radius, index, grains);
}

fn turn(v: vec2f, angle: f32) -> vec2f {
  let c = cos(angle);
  let s = sin(angle);
  return vec2f(c * v.x - s * v.y, s * v.x + c * v.y);
}

@fragment
fn fragmentMain(in: QuadVertex) -> SurfaceOutput {
  var place = in.corner;
  var size = 1.0;
  if (in.grains < 0.0) {
    let across = -in.grains;
    let seed = particleKind(in.index) >> 4u;
    let turned = turn(in.corner, random(vec3u(seed, 1u, 2u)).x * TURN);
    if (any(abs(turned) >= vec2f(1.0))) {
      discard;
    }
    let scaled = (turned * 0.5 + 0.5) * across;
    let cell = floor(scaled);
    let chance = random(vec3u(vec2u(cell), seed));
    let radius = 0.26 + 0.24 * chance.z;
    // Not all of the same size, and never cut off by the edge of the cell.
    place = (scaled - cell - mix(vec2f(radius), vec2f(1.0 - radius), chance.xy)) / radius;
    size = 2.0 * radius / across;
    // Chips off the round, to get the corners of broken soil and stone.
    let cuts = random(vec3u(vec2u(cell), seed + 4096u));
    for (var i = 0u; i < 3u; i++) {
      let side = turn(vec2f(1.0, 0.0), (f32(i) + 0.8 * cuts[i]) * TURN / 3.0);
      if (dot(place, side) > 0.45 + 0.35 * cuts[(i + 1u) % 3u]) {
        discard;
      }
    }
  }
  let squared = dot(place, place);
  if (squared > 1.0) {
    discard;
  }
  if (in.grains > 0.0 && squared > 1.0 - FRAY) {
    let cell = vec2u((in.corner * 0.5 + 0.5) * in.grains);
    if (squared > 1.0 - FRAY * random(vec3u(cell, particleKind(in.index) >> 4u)).x) {
      discard;
    }
  }
  let viewZ = in.viewZ + sqrt(1.0 - squared) * size * in.radius;
  let clip = frame.projection * vec4f(0.0, 0.0, viewZ, 1.0);
  return SurfaceOutput(-viewZ, in.index + 1u, clip.z / clip.w);
}
`,sg=`// The solid world around the grains, traced analytically.

const NO_HIT = 1e9;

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
  collider.center = collider.center * frame.cellSize + frame.tankMin;
  collider.extent *= frame.cellSize;
  collider.radius *= frame.cellSize;
  return collider;
}

// Whether a ray may hit a collider that is drawn. Quick, because most rays miss most of them.
fn mayHit(index: u32, origin: vec3f, direction: vec3f) -> bool {
  if (colliders[index].shape == SHAPE_NONE || colliderColors[index].a > 0.0) {
    return false;
  }
  let offset = colliders[index].center * frame.cellSize + frame.tankMin - origin;
  // A bit more than it is, for rounding.
  let radius = colliders[index].radius * frame.cellSize * 1.01;
  let miss = offset - direction * max(dot(offset, direction), 0.0);
  return dot(miss, miss) < radius * radius;
}

// Distance to a collider's surface, or NO_HIT. Boats count as their bounding box, which is only
// used for the shadow they throw.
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
  let hit = intersectBox(
    unrotate(collider.rotation, offset),
    unrotate(collider.rotation, direction),
    -collider.extent,
    collider.extent,
  );
  return select(NO_HIT, hit.near, hit.near < hit.far && hit.near > 0.0);
}

// 1 where the sun shines and 0 in the shadow of a collider.
fn colliderShade(origin: vec3f) -> f32 {
  let sun = normalize(SUN_DIRECTION);
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
    if (mayHit(i, origin, sun) && intersectCollider(worldCollider(i), origin, sun) < NO_HIT) {
      return 0.0;
    }
  }
  return 1.0;
}

fn isOffShadowMap(place: vec3f) -> bool {
  return any(abs(place - vec3f(0.0, 0.0, 0.5)) > vec3f(0.99, 0.99, 0.5));
}

// Share of the sun that gets past the models.
fn modelShade(point: vec3f, normal: vec3f) -> f32 {
  if (shadowFrame.pixel == 0.0) {
    return 1.0;
  }
  var layer = 0;
  var place = shadowFrame.projection * vec4f(point + normal * 2.5 * shadowFrame.pixel, 1.0);
  if (isOffShadowMap(place.xyz)) {
    if (shadowFrame.farPixel == 0.0) {
      return 1.0;
    }
    layer = 1;
    place = shadowFrame.farProjection * vec4f(point + normal * 2.5 * shadowFrame.farPixel, 1.0);
    if (isOffShadowMap(place.xyz)) {
      return 1.0;
    }
  }
  let uv = place.xy * vec2f(0.5, -0.5) + 0.5;
  let texel = 1.4 / vec2f(textureDimensions(modelShadows));
  var open = 0.0;
  for (var i = 0; i < 9; i++) {
    let offset = vec2f(f32(i % 3) - 1.0, f32(i / 3) - 1.0) * texel;
    open += textureSampleCompareLevel(
      modelShadows,
      shadowSampler,
      uv + offset,
      layer,
      place.z - 0.0008,
    );
  }
  return open / 9.0;
}

struct Light {
  sun: f32,
  sky: f32,
}

// Light at a point on or above the material.
fn lightAt(point: vec3f, normal: vec3f) -> Light {
  // Steep faces hang over their own footprint, so look a little in front of them.
  let place = point.xz + normal.xz * 1.5 * frame.cellSize;
  let across = frame.windowMax - frame.windowMin;
  let uv = (place - frame.windowMin) / across;
  var sun = max(dot(normal, normalize(SUN_DIRECTION)), 0.0);
  var sky = 1.0;
  if (all(uv >= vec2f(0.0)) && all(uv <= vec2f(1.0))) {
    let light = textureSampleLevel(lightMap, linearSampler, uv, 0.0);
    // The map only knows the light on top of the pile. High above it, there is nothing in the way.
    var above = smoothstep(0.5, 4.0, (point.y - light.b) / frame.cellSize);
    if (frame.isWindowed == 1u) {
      // Fades out towards the edge, so that nothing shows where the window ends.
      let toEdge = min(uv, 1.0 - uv) * across;
      above = max(above, 1.0 - smoothstep(0.0, 2.0, min(toEdge.x, toEdge.y)));
    }
    sun *= mix(light.r, 1.0, above);
    sky = mix(light.g, 1.0, above);
  }
  if (sun > 0.0) {
    sun *= colliderShade(point + normal * frame.cellSize * 0.05);
    sun *= modelShade(point, normal);
  }
  return Light(sun, sky);
}

fn shadeSolid(albedo: vec3f, point: vec3f, normal: vec3f) -> vec4f {
  let light = lightAt(point, normal);
  let ambient = mix(0.28, 0.5, normal.y * 0.5 + 0.5) * light.sky;
  return vec4f(albedo * (ambient + 0.65 * light.sun * SUN_COLOR), 1.0);
}

// Darkens the joints between tiles, fading them out before they get thinner than a pixel.
fn tileShade(point: vec2f, rayLength: f32) -> f32 {
  let pixel = rayLength * 2.0 * length(frame.cameraUp) / (frame.resolution.y * frame.tileSize);
  let toJoint = 0.5 - abs(fract(point / frame.tileSize) - 0.5);
  let joint = smoothstep(vec2f(0.02), vec2f(0.03 + pixel), toJoint);
  return mix(0.72, 1.0, joint.x * joint.y);
}

fn traceScene(origin: vec3f, direction: vec3f) -> SceneHit {
  var result = SceneHit(NO_HIT, vec4f(0.0));

  if (frame.floorThickness > 0.0) {
    let low = vec3f(frame.tankMin.x, -frame.floorThickness, frame.tankMin.z);
    let high = vec3f(frame.tankMax.x, 0.0, frame.tankMax.z);
    let hit = intersectBox(origin, direction, low, high);
    if (hit.near < hit.far && hit.far > 0.0) {
      result.distance = max(hit.near, 0.0);
      let point = origin + direction * result.distance;
      var albedo = frame.floorColor;
      if (hit.normal.y > 0.5) {
        albedo *= tileShade(point.xz - frame.tankMin.xz, result.distance);
      }
      result.color = shadeSolid(albedo, point, hit.normal);
    }
  }

  // Solids are cut off at the tank walls and the floor, and show a flat face there.
  let tank = intersectBox(
    origin,
    direction,
    frame.tankMin,
    vec3f(frame.tankMax.x, NO_HIT, frame.tankMax.z),
  );
  let start = max(tank.near, 0.0);
  if (tank.far <= start) {
    return result;
  }
  let entry = origin + direction * start;
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
    if (!mayHit(i, origin, direction)) {
      continue;
    }
    let collider = worldCollider(i);
    let isCut = tank.near > 0.0 && colliderSurface(collider, entry).distance < 0.0;
    let distance = select(intersectCollider(collider, origin, direction), start, isCut);
    if (distance >= start && distance <= tank.far && distance < result.distance) {
      let point = origin + direction * distance;
      let normal = select(colliderSurface(collider, point).normal, tank.normal, isCut);
      result = SceneHit(distance, shadeSolid(colliderColors[i].rgb, point, normal));
    }
  }
  return result;
}
`,cg=`// Halves the size of the depth image. Keeps the nearest of four, since an average of near and far
// would be a surface that is not there.

@group(0) @binding(0) var source: texture_2d<f32>;

@fragment
fn fragmentMain(@builtin(position) position: vec4f) -> @location(0) f32 {
  let corner = vec2i(position.xy) * 2;
  let last = vec2i(textureDimensions(source)) - 1;
  var nearest = 0.0;
  for (var i = 0; i < 4; i++) {
    let depth = textureLoad(source, min(corner + vec2i(i & 1, i >> 1), last), 0).x;
    if (depth > 0.0 && (nearest == 0.0 || depth < nearest)) {
      nearest = depth;
    }
  }
  return nearest;
}
`,lg=`// Melts the separate spheres into one surface.
//
// Narrow-range filter (Truong and Yuksel, 2018): a Gaussian blur of the depth that ignores samples
// far in front of the surface and clamps those behind it, so silhouettes stay sharp.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var source: texture_2d<f32>;

// Set per pipeline: (1, 0) for the horizontal pass, (0, 1) for the vertical one.
override directionX: i32;
override directionY: i32;
// The first round is wide and skips pixels. The second one is not, and removes the pattern that leaves.
override skipsPixels: bool;

const MOST_SAMPLES = 14.0;
const MAX_RADIUS_PIXELS = 120.0;
// In particle radii.
const BLUR_RADIUS = 3.6;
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

  // The image may be smaller than the canvas.
  let size = vec2i(textureDimensions(source));
  let pixelsPerMetre = 0.5 * f32(size.y) * frame.projection[1].y / depth;
  let blurPixels = BLUR_RADIUS * frame.particleRadius * pixelsPerMetre;
  let radius = clamp(blurPixels, 1.0, MAX_RADIUS_PIXELS);
  let samples = min(floor(radius), MOST_SAMPLES);
  let stride = select(1.0, radius / samples, skipsPixels);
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
`,ug=`// Lists the particles worth drawing. Those behind full cells cannot be seen.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> particles: array<StoredParticle>;
@group(0) @binding(2) var<storage, read> counts: array<u32>;
@group(0) @binding(3) var<storage, read> ground: array<vec2f>;
@group(0) @binding(4) var<storage, read_write> visible: array<u32>;
// Arguments of an indirect draw. The second one is the number of instances.
@group(0) @binding(5) var<storage, read_write> draw: array<atomic<u32>, 4>;
@group(0) @binding(6) var<uniform> frame: Frame;

// Only with living ground.
@group(0) @binding(7) var<storage, read> cover: array<vec2f>;

override hidesBuried: bool = true;

// Fewer than this and there may be a hole to look through.
const FULL_CELL = 3u;

fn isFull(cell: vec3i) -> bool {
  // Nobody looks up through the floor, but the sides of the tank are glass.
  if (cell.y < 0) {
    return true;
  }
  if (any(cell < vec3i(0)) || any(cell >= vec3i(params.worldSize)) || !isCovered(vec3u(cell))) {
    return false;
  }
  let inside = vec3u(cell);
  return counts[sortKey(vec3f(inside) + 0.5)] >= FULL_CELL ||
    f32(cell.y) + 0.5 < ground[columnIndex(inside.xz)].x;
}

fn isBuried(position: vec3f) -> bool {
  let cell = vec3i(cellAt(position));
  // Only the sides that face the camera matter. The light map also looks at it from above.
  let camera = (frame.cameraPosition - frame.tankMin) / frame.cellSize;
  let towards = vec3i(select(vec3f(-1.0), vec3f(1.0), camera > vec3f(cell) + 0.5));
  return isFull(cell + vec3i(0, 1, 0)) && isFull(cell + vec3i(0, towards.y, 0)) &&
    isFull(cell + vec3i(towards.x, 0, 0)) && isFull(cell + vec3i(0, 0, towards.z));
}

// Everything in the grid is always drawn, since it throws shadows.
fn isInView(position: vec3f) -> bool {
  let place = frame.view * vec4f(position * frame.cellSize + frame.tankMin, 1.0);
  let clip = frame.projection * place;
  return clip.w > 0.0 && all(abs(clip.xy) < vec2f(clip.w + 2.0 * frame.particleRadius));
}

// Whether it is part of ground that is drawn as a surface. Next to a hole, its sides have to show.
fn isBelowSurface(position: vec3f) -> bool {
  let column = vec2i(cellAt(position).xz);
  for (var i = 0; i < 9; i++) {
    let other = vec3u(vec3i(column.x + 2 * (i % 3) - 2, 0, column.y + 2 * (i / 3) - 2));
    if (!isCovered(other) || cover[columnIndex(other.xz)].x < 0.0) {
      return false;
    }
  }
  return position.y < cover[columnIndex(vec2u(column))].x + SURFACE_MARGIN;
}
const SURFACE_MARGIN = 0.5;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= params.particleCount) {
    return;
  }
  if (LIVING && particlePosition(id.x).x <= 0.0) {
    return;
  }
  if (WINDOWED && !isCovered(cellAt(particlePosition(id.x))) &&
    !isInView(particlePosition(id.x))) {
    return;
  }
  if (LIVING && isBelowSurface(particlePosition(id.x))) {
    return;
  }
  if (hidesBuried && isBuried(particlePosition(id.x))) {
    return;
  }
  visible[atomicAdd(&draw[1], 1u)] = id.x;
}
`,dg=class{list;draw;#e;#t;#n;#r;constructor(e,t,n){let{device:r,config:i,paramsBuffer:a,particleBuffer:o,groundBuffer:s,packed:c}=e;this.#e=e;let{STORAGE:l,COPY_DST:u,COPY_SRC:d,INDIRECT:f}=GPUBufferUsage,p=(e,t,n)=>r.createBuffer({label:e,size:t,usage:n});this.list=p(`visible particles`,i.maxParticles*4,l),this.draw=p(`particle draw`,16,l|f|u|d),this.#t=p(`cell counts`,(e.blockTotal*64+2)*4,l|u);let m=[e.constantsWgsl,Sl(c),vu];this.#n=N(r,`count visible`,[...m,id],[a,o,this.#t]),this.#r=N(r,`select visible`,[...m,ym.wgsl,ug],[a,o,this.#t,s,this.list,this.draw,t,e.land?.cover??s],{hidesBuried:+!!n})}record(e,t){let{device:n,particleCount:r}=this.#e;if(n.queue.writeBuffer(this.draw,0,new Uint32Array([4,0,0,0])),r===0)return;e.clearBuffer(this.#t);let i=e.beginComputePass({label:`visible particles`,...t?.pass(`cull`)});P(i,this.#n,r),P(i,this.#r,r),i.end()}destroy(){this.list.destroy(),this.draw.destroy(),this.#t.destroy()}},fg=.85,pg=8,mg=.05,hg=`r32float`,gg=`r32uint`,_g=`depth32float`,vg=`rgba16float`,yg=`r32float`,bg=class{#e;#t;#n;#r;#i;#a=new il(ym);#o=new Float32Array(192);#s;#c;#l;#u;#d;#f;#p;#m;#h=null;#g=[0,0,0];#_=0;#v=null;#y=!1;constructor(e,t,n){let{device:r}=e;this.#e=r,this.#t=e,this.#n=t,this.#r=n.halfSurface??!1,this.#i=Math.max(Math.round(n.lightEvery??1),1);let i=(e,t)=>r.createBuffer({label:e,size:t,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});this.#s=i(`grain frame`,ym.size),this.#c=i(`collider colors`,this.#o.byteLength),this.#l=r.createSampler({magFilter:`linear`,minFilter:`linear`}),this.#b(),this.setAppearance(n.appearance),this.#u=new dg(e,this.#s,n.cullHidden??!0),this.#d=new sh(e,this.#u,this.#s),this.#f=new eg(e,this.#s),this.#p=function(e,t,n){let r=(t,n,r)=>bm(e,{label:`smooth grains`,code:[ym.wgsl,Tm,lg],geometry:`fullscreen`,targets:[{format:hg}],constants:{directionX:t,directionY:n,skipsPixels:r}});return{particles:bm(e,{label:`grains`,code:[ym.wgsl,bl,Sl(n),Tl,Ed,nu,ch,og],geometry:`quads`,targets:[{format:hg},{format:gg}],depthFormat:_g}),shrink:bm(e,{label:`shrink grains`,code:[Tm,cg],geometry:`fullscreen`,targets:[{format:hg}]}),smoothWide:[r(1,0,1),r(0,1,1)],smoothFine:[r(1,0,0),r(0,1,0)],composite:bm(e,{label:`grain composite`,code:[ym.wgsl,Eh.wgsl,Tl,Ed,bl,Sl(n),th,Tm,ig,ch,lh,Em,sg,ag],geometry:`fullscreen`,...t.kind===`canvas`?{targets:[{format:t.format}]}:{fragment:`layerMain`,targets:[{format:vg},{format:yg}]}})}}(r,t,e.packed),this.#m=xm(r,this.#p.particles,[{buffer:this.#s},{buffer:e.particleBuffer},{buffer:this.#u.list},{buffer:e.materialBuffer},{buffer:e.colliderBuffer},{buffer:e.colliders.bodies.bodyBuffer}])}render(e,t,n,r,i,a){let o=this.#C(n.width,n.height);this.#S(t,n,r),this.#u.record(e,a);let s=this.#_++%this.#i===0||this.#y;this.#y=!1,s&&this.#d.render(e,a);let c=this.#p;Sm(e,{pipeline:c.particles,bindings:this.#m,targets:[o.raw,o.particles],depth:o.depth,quads:this.#u.draw,timing:a?.pass(`grains`)}),o.shrink&&Sm(e,{pipeline:c.shrink,bindings:o.shrink,targets:[o.surface],timing:a?.pass(`smoothing`)}),[c.smoothWide,c.smoothFine].forEach((t,n)=>{t.forEach((t,r)=>{Sm(e,{pipeline:t,bindings:o.smooth[n][r],targets:[r===0?o.scratch:o.surface],timing:a?.pass(`smoothing`)})})}),this.#f.render(e,o.models,t,a);let l=i?[i]:o.layer;return Sm(e,{pipeline:c.composite,bindings:o.composite,targets:l,timing:a?.pass(`composite`)}),l}destroy(){this.#s.destroy(),this.#c.destroy(),this.#u.destroy(),this.#d.destroy(),this.#f.destroy(),this.#h?.textures.destroy(),this.#h=null}setAppearance(e){let{tank:t}=this.#t.config;this.#g=e.solid,this.#a.set(0,{floorThickness:e.floor?t.height*mg:0,floorColor:e.floor??[0,0,0],background:e.background,grain:e.grain})}setColliders(e,t=[]){let n=[...e,...t];n.forEach((e,t)=>{let n=e?.color?_f(e.color):this.#g;this.#o.set(n,t*4),this.#o[t*4+3]=+(e?.visible===!1)}),this.#e.queue.writeBuffer(this.#c,0,this.#o);let r=n.flatMap((e,t)=>!(!e||`waterOnly`in e&&e.waterOnly)&&(`hollow`in e&&e.hollow||`shape`in e&&(e.shape===`bucket`||e.shape===`container`))?[t+1]:[]);this.#a.set(0,{thinWalls:[0,1,2,3].map(e=>r[e]??0)})}setModels(e){this.#f.setModels(e)}#b(){let{config:e}=this.#t,{tank:t,tankOrigin:n,cellSize:r,particleSpacing:i,timeStep:a,gridSize:o,worldSize:s}=e;this.#a.set(0,{particleRadius:i*fg,cellSize:r,tankMin:n,tankMax:j(n,M(s,r)),gridSize:[o[0],o[2]],isWindowed:+!!e.isWindowed,tileSize:Math.max(t.width,t.depth)/pg,speedUnit:r/a,hasGround:+!!this.#t.hasGround})}#x(){let{origin:e,config:t}=this.#t;if(e===this.#v)return;this.#v=e,this.#y=!0;let n=j(t.tankOrigin,M(e,t.cellSize)),r=j(n,M(t.gridSize,t.cellSize));this.#a.set(0,{windowMin:[n[0],n[2]],windowMax:[r[0],r[2]]})}#S(e,t,n){this.#x(),this.#a.set(0,{view:e.view,projection:e.projection,cameraPosition:e.position,cameraForward:e.forward,cameraRight:e.right,cameraUp:e.up,resolution:[t.width,t.height],lead:n}),this.#e.queue.writeBuffer(this.#s,0,this.#a.data)}#C(e,t){let n=this.#h;if(n?.textures.width===e&&n.textures.height===t)return n;n?.textures.destroy();let r=this.#e,i=this.#n.kind===`layer`,a=this.#r?2:1,o=new Cm(r,e,t),s=o.createView(`raw surface`,hg),c=o.createView(`grain surface`,hg,a),l=o.createView(`grain surface scratch`,hg,a),u=o.createView(`front particles`,gg),d=o.createView(`grain depth`,_g),f=i?[o.createView(`grain layer color`,vg),o.createView(`grain layer distance`,yg)]:[],p=this.#f.createImages(o);this.#f.invalidate();let m={buffer:this.#s},{shrink:h,smoothWide:g,smoothFine:_,composite:v}=this.#p,y=this.#r?c:s;return this.#h={textures:o,raw:s,surface:c,scratch:l,particles:u,depth:d,layer:f,models:p,shrink:this.#r?xm(r,h,[s]):null,smooth:[g,_].map(([e,t],n)=>[xm(r,e,[m,n===0?y:c]),xm(r,t,[m,l])]),composite:xm(r,v,[m,{buffer:this.#t.colliderBuffer},c,s,u,this.#d.output,this.#l,{buffer:this.#t.materialBuffer},{buffer:this.#t.groundBuffer},{buffer:this.#c},{buffer:this.#f.shadowBuffer},this.#f.shadowMap,this.#f.shadowSampler,p.distance,p.color,p.normal,{buffer:this.#t.particleBuffer}])},this.#h}},xg=Math.PI*(3-Math.sqrt(5)),Sg=class{#e=new WeakMap;emit(e,t,n){let r=Cc(e.velocity);if(e.enabled===!1||r===0)return new Float32Array;let i=this.#e.get(e)??{remainder:0,emitted:0};this.#e.set(e,i);let a=r*t,o=Math.PI*e.radius**2*a/n**3+i.remainder,s=Math.floor(o);i.remainder=o-s;let c=Tc(e.velocity),l=Tc(wc(c,Math.abs(c[1])<.9?[0,1,0]:[1,0,0])),u=wc(l,c),d=new Float32Array(s*3);for(let t=0;t<s;t++){let n=i.emitted++,r=n*xg,o=e.radius*Math.sqrt(n*.754877666%1),f=j(M(c,(t+.5)/s*a),j(M(l,Math.cos(r)*o),M(u,Math.sin(r)*o)));d.set(j(e.position,f),t*3)}return d}},L={length:3.9,height:.84,width:.9,offset:1.18},Cg=[.5,.55],wg=[1.8,.62],Tg=2.1,Eg=[1.3,.72,1.25],e_=Eg[2],t_=al.map(([e,t])=>[e*Eg[0],t*Eg[1]]),n_=[1.7400000000000002,.02],r_=[-.146,.318],i_=.46,a_=([e,t],n)=>[e*Math.cos(n)-t*Math.sin(n),e*Math.sin(n)+t*Math.cos(n)],o_=(e,t)=>[e[0]+t[0],e[1]+t[1]];function s_({boom:e,stick:t,bucket:n}){let r=e+t,i=r+n,a=o_(Cg,a_([4,0],e)),o=o_(a,a_([Tg,0],r));return{boom:{at:Cg,angle:e},stick:{at:a,angle:r},bucket:{at:o,angle:i}}}var c_=({at:e,angle:t},n)=>o_(e,a_(n,t));function l_([e,t],n,r){let[i,a]=[Math.cos(r),Math.sin(r)];return[e*i+n*a,1+t,n*i-e*a]}var u_={drive:0,steer:0,swing:0,boom:0,stick:0,bucket:0},d_={swing:{min:-1/0,max:1/0,speed:.75,torque:6e4},boom:{min:-.75,max:1.05,speed:.42,torque:27e4,torqueBack:16e4},stick:{min:-2.65,max:-.55,speed:.7,torque:15e4},bucket:{min:-2.75,max:.6,speed:1.15,torque:105e3}},f_=[`swing`,`boom`,`stick`,`bucket`],p_=1;function m_(e,t,n){let r=t-e;return Math.abs(r)>p_?0:r/n}var h_={swing:0,boom:.62,stick:-1.75,bucket:-1.3},g_=1.3,__=.95,v_=.14,y_=.4,b_=.3,x_=.19,S_=.4,C_=.4,w_=.95,T_=5e5,E_=17e4,e1=class{gear;body;colliders;joints={...h_};travelled=[0,0];strain={swing:0,boom:0,stick:0,bucket:0};#e;#t;#n;#r;#i;#a={swing:0,boom:0,stick:0,bucket:0};#o=[0,0];constructor(e,t=[],n=1){this.gear=n,this.#e=e,this.#i=t,this.body={position:e};let{body:r}=this,i={body:r,visible:!1},a=e=>({...i,shape:`track`,position:[0,L.height/2,e],size:[L.length,L.height,L.width],density:850,friction:w_,belt:0});this.#t=[a(-L.offset),a(L.offset)];let o={...i,shape:`box`,position:[0,.68,0],size:[2.2,.4,1.5],density:1200},s=(e,t,n)=>({center:e,collider:{...i,shape:`box`,position:e,size:t,density:n}});this.#n=[s([-.35,.62,0],[2.3,1.05,2.3],250),s([-1.75,.62,0],[.6,1,2.3],2600)];let c=(e,[t,n],r,a,o)=>({on:e,center:[(t[0]+n[0])/2,(t[1]+n[1])/2],angle:Math.atan2(n[1]-t[1],n[0]-t[0]),collider:{...i,shape:`box`,position:[0,0,0],size:[Math.hypot(n[0]-t[0],n[1]-t[1]),r,a],density:o,friction:S_}}),l={on:`bucket`,center:[Eg[0]/2,Eg[1]/2],angle:0,collider:{...i,shape:`bucket`,position:[0,0,0],size:Eg,density:480,friction:S_,digs:C_}};this.#r=[c(`boom`,[[0,0],wg],.5,.42,900),c(`boom`,[wg,[4,0]],.45,.42,900),c(`stick`,[[-.4,.08],[Tg,0]],.38,.36,900),l],this.colliders=[...this.#t,o,...this.#n.map(e=>e.collider),...this.#r.map(e=>e.collider)],this.#f()}get payload(){let e=0;for(let{on:t,collider:n}of this.#r)t===`bucket`&&(e-=n.load?.force[1]??0);return Math.max(e/9.81,0)}get heading(){let[e,,t]=I(this.body.rotation??[0,0,0,1],[1,0,0]);return Math.atan2(-t,e)}reset(){Object.assign(this.joints,h_);for(let e of f_)this.#a[e]=this.strain[e]=0;this.#o.fill(0),this.body.position=this.#e,this.body.rotation=[0,0,0,1],this.#f()}place(e,t){for(let e of f_)this.#a[e]=0;this.#o.fill(0),this.body.position=e,this.body.rotation=F([0,1,0],t*180/Math.PI)}update(e,t){if(t<=0)return;let n=Math.min(t,.05);this.#s(e,n),this.#d();for(let t of f_){let{min:r,max:i,speed:a}=d_[t],o=1-Math.exp(-n/(t===`swing`?y_:v_)),s=-this.strain[t]*Math.sign(e[t]),c=Math.min(Math.max(1-s,0),1);this.#a[t]+=(e[t]*a*c-this.#a[t])*o;let l=this.joints[t],u=this.#l();this.joints[t]=Math.min(Math.max(l+this.#a[t]*n,r),i),this.#l()>u+1e-6&&(this.joints[t]=l,this.#a[t]=0)}this.#f()}get motion(){return[...f_.map(e=>this.joints[e]),...this.travelled]}follow(e,t){t<=0||(f_.forEach((t,n)=>{let{min:r,max:i}=d_[t];this.joints[t]=Math.min(Math.max(e[n],r),i),this.#a[t]=0}),this.#t.forEach((n,r)=>{let i=e[f_.length+r];n.belt=this.#o[r]=m_(this.travelled[r],i,t),this.travelled[r]=i}),this.#f())}#s({drive:e,steer:t},n){let r=1-Math.exp(-n/b_);[-1,1].forEach((i,a)=>{let o=e*g_+i*t*__,s=Math.min(Math.max(o,-1.3),g_)*this.gear;this.#o[a]+=(s-this.#o[a])*r,Math.abs(this.#o[a])<.001&&(this.#o[a]=0),this.#t[a].belt=this.#o[a],this.travelled[a]+=this.#o[a]*n}),this.body.force=this.#c()}#c(){let e=[0,0,0];for(let t of[-1,-.33,.33,1])for(let n of[-1,1]){let[r,i,a]=this.#u([t*L.length/2,.4,n*(L.offset+L.width/2)]);for(let t of this.#i){if(t.toLocal)continue;let{min:n,max:o}=t;if(i>o[1])continue;let s=[r-n[0],o[0]-r,a-n[2],o[2]-a],c=Math.min(...s);if(c<=0)continue;let l=Math.min(c*T_,E_)/2,u=s.indexOf(c);e[u<2?0:2]+=u%2==0?-l:l}}return e}#l(){let e=s_(this.joints),{swing:t}=this.joints,n=0,r=(e,r)=>{let i=this.#u(l_(e,r,t));for(let e of this.#i){let[t,r,a]=e.toLocal?.(i)??i;for(let{min:i,max:o}of e.walls){let e=Math.min(t-i[0],o[0]-t,r-i[1],o[1]-r,a-i[2],o[2]-a);n+=Math.max(e,0)}}};for(let t of t_)for(let n of[-.5,0,.5])r(c_(e.bucket,t),n*(e_+x_));for(let t of[.5,1,1.5])r(c_(e.stick,[t,-.15]),0);for(let t of[2.4,3.2])r(c_(e.boom,[t,0]),0);return n}#u(e){let{position:t,rotation:n=[0,0,0,1]}=this.body,[r,i,a]=I(n,e);return[r+t[0],i+t[1],a+t[2]]}#d(){let e=s_(this.joints),{swing:t}=this.joints,n=this.body.rotation??[0,0,0,1],r=I(n,[0,1,0]),i=I(n,[Math.sin(t),0,Math.cos(t)]),a={swing:[`boom`,`stick`,`bucket`],boom:[`boom`,`stick`,`bucket`],stick:[`stick`,`bucket`],bucket:[`bucket`]};for(let n of f_){let o=n===`swing`?[0,0]:e[n].at,s=this.#u(l_(o,0,t)),c=n===`swing`?r:i,l=0;for(let{on:e,collider:t}of this.#r){let{load:r}=t;if(!r||!a[n].includes(e))continue;let[i,o,u]=this.#u(t.position),d=[i-s[0],o-s[1],u-s[2]],[f,p,m]=r.force;l+=c[0]*(d[1]*m-d[2]*p+r.torque[0]),l+=c[1]*(d[2]*f-d[0]*m+r.torque[1]),l+=c[2]*(d[0]*p-d[1]*f+r.torque[2])}let{torque:u,torqueBack:d=u}=d_[n];this.strain[n]=l/(l>0?d:u)}}#f(){let{swing:e}=this.joints,t=s_(this.joints),n=F([0,1,0],e*180/Math.PI);for(let{collider:t,center:r}of this.#n)t.position=l_([r[0],r[1]],r[2],e),t.rotation=n;for(let{collider:r,on:i,center:a,angle:o}of this.#r)r.position=l_(c_(t[i],a),0,e),r.rotation=t1(n,t[i].angle+o)}},t1=(e,t)=>dd(e,F([0,0,1],t*180/Math.PI)),n1={KeyW:`drive+`,KeyS:`drive-`,KeyA:`steer+`,KeyD:`steer-`,ArrowLeft:`swing+`,ArrowRight:`swing-`,ArrowUp:`boom+`,ArrowDown:`boom-`,KeyR:`stick+`,KeyF:`stick-`,KeyQ:`bucket-`,KeyE:`bucket+`},r1=.12,i1=e=>({lever:e.slice(0,-1),direction:e.endsWith(`+`)?1:-1}),a1=class{#e=new Map;#t;constructor(e){this.#t=[...e],addEventListener(`keydown`,e=>this.#n(e)),addEventListener(`keyup`,e=>this.#i(e.code)),addEventListener(`blur`,()=>{this.#e.clear(),this.#a()});for(let e of this.#t)e.addEventListener(`pointerdown`,t=>{e.setPointerCapture(t.pointerId),this.#r(`pointer ${t.pointerId}`,e.dataset.lever)}),e.addEventListener(`lostpointercapture`,e=>{this.#i(`pointer ${e.pointerId}`)}),e.addEventListener(`contextmenu`,e=>e.preventDefault())}read(){let e={...u_};for(let t of new Set(this.#e.values())){let{lever:n,direction:r}=i1(t);e[n]+=r}let t=navigator.getGamepads().find(e=>e?.connected);if(t){let n=e=>{let n=t.axes[e]??0;return Math.abs(n)<r1?0:n},r=e=>t.buttons[e]?.value??0;e.swing-=n(0),e.stick-=n(1),e.bucket+=n(2),e.boom+=n(3),e.drive+=r(7)-r(6)+r(12)-r(13),e.steer+=r(4)-r(5)+r(14)-r(15)}for(let t of Object.keys(e))e[t]=Math.min(Math.max(e[t],-1),1);return e}#n(e){let t=n1[e.code];!t||e.ctrlKey||e.metaKey||e.altKey||e.target instanceof HTMLInputElement||e.target instanceof HTMLSelectElement||(e.preventDefault(),this.#r(e.code,t))}#r(e,t){this.#e.set(e,t),this.#a()}#i(e){this.#e.delete(e),this.#a()}#a(){let e=new Set(this.#e.values());for(let t of this.#t)t.classList.toggle(`held`,e.has(t.dataset.lever))}},o1=45,s1=.5;function c1({pose:e,halfLength:t,halfWidth:n}){let r=Math.max(t-n,0),i=Math.ceil(2*r/n)+1,[a,,o]=I(e.rotation??[0,0,0,1],[1,0,0]);return Array.from({length:i},(t,n)=>{let s=i===1?0:r*(2*n/(i-1)-1);return[e.position[0]+a*s,e.position[2]+o*s]})}function l1({pose:e},[t,n],[r,i]){let[a,o,s]=e.force??[0,0,0];e.force=[a+t,o,s+n];let[c,l,u]=e.torque??[0,0,0],[d,f]=[r-e.position[0],i-e.position[2]];e.torque=[c,l+f*t-d*n,u]}var u1=e=>Math.min(Math.max(e,0),1),R=(e,t,n)=>e+(t-e)*n;function d1(e,t,n){let r=u1((n-e)/(t-e));return r*r*(3-2*r)}function f1(e,t,[n,r],[i,a]){let o=Math.max(n-e,e-i),s=Math.max(r-t,t-a);return Math.max(o,s)<0?Math.max(o,s):Math.hypot(Math.max(o,0),Math.max(s,0))}function z(e,t,n){let r=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},[i,a]=[e/n,t/n],[o,s]=[Math.floor(i),Math.floor(a)],[c,l]=[d1(0,1,i-o),d1(0,1,a-s)];return 2*R(R(r(o,s),r(o+1,s),c),R(r(o,s+1),r(o+1,s+1),c),l)-1}var p1=.35,m1=.9,h1=16,g1=4e3,_1=[.6,2.6],v1=[.12,9],y1=class{goal=null;#e;#t;#n=-1/0;constructor(e,t=1){this.#e=e,this.#t=t}get zoom(){return this.#e.zoom/this.#t}set zoom(e){this.#e.zoom=e*this.#t}drag(){this.#n=performance.now()}scroll(e){this.goal=null;let t=this.zoom*Math.exp(-e*.0012);this.zoom=Math.min(Math.max(t,v1[0]),v1[1])}update(e,t,n){let r=this.#e,i=1-Math.exp(-e/p1),a=r.target;if(r.target=[0,1,2].map(e=>a[e]+(t[e]-a[e])*i),n&&this.#r(e,n),!this.goal)return;let{zoom:o=this.zoom,azimuth:s,elevation:c}=this.goal;this.zoom*=(o/this.zoom)**i,c!==void 0&&(r.elevation+=(c-r.elevation)*i),s!==void 0&&(r.azimuth+=b1(r.azimuth,s)*i),Math.abs(this.zoom/o-1)<.005&&(this.goal=null)}#r(e,{speed:t,heading:n}){if(n===void 0||performance.now()-this.#n<g1)return;let[r,i]=_1,a=u1((t-r)/(i-r))*(1-Math.exp(-e/m1));if(a===0)return;let o=Math.atan2(-Math.cos(n),Math.sin(n))*180/Math.PI;this.#e.azimuth+=b1(this.#e.azimuth,o+h1)*a}},b1=(e,t)=>((t-e)%360+540)%360-180,x1=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],S1=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],C1=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]},B=class{#e=[];#t=[];#n=[];face(e,t,n){let r=[0,0,0];for(let t=1;t+1<e.length;t++){let[n,i,a]=[e[0],e[t],e[t+1]];S1(x1(i,n),x1(a,n)).forEach((e,t)=>r[t]+=e)}let i=C1(r);for(let r=1;r+1<e.length;r++)for(let a of[0,r,r+1])this.#e.push(...e[a]),this.#t.push(...n?.[a]??i),this.#n.push(...w1(t[0]),t[1]);return this}slab(e,t,n,r){let i=([e,t],n)=>[e,t,n];return this.face(e.map(e=>i(e,n)),r),this.face(e.map(e=>i(e,t)).reverse(),r),e.forEach((a,o)=>{let s=e[(o+1)%e.length];this.face([i(a,t),i(s,t),i(s,n),i(a,n)],r)}),this}box([e,t,n],[r,i,a],o){let[s,c]=[r/2,i/2],l=[[e-s,t-c],[e+s,t-c],[e+s,t+c],[e-s,t+c]];return this.slab(l,n-a/2,n+a/2,o)}plate(e,t,n,r,i,a){let o=Math.hypot(t[0]-e[0],t[1]-e[1]),[s,c]=[(e[1]-t[1])/o*(n/2),(t[0]-e[0])/o*(n/2)],l=[[e[0]-s,e[1]-c],[t[0]-s,t[1]-c],[t[0]+s,t[1]+c],[e[0]+s,e[1]+c]];return this.slab(l,r,i,a)}cylinder(e,t,n,r,i=16){let a=C1(x1(t,e)),o=C1(S1(Math.abs(a[1])>.9?[1,0,0]:[0,1,0],a)),s=S1(a,o),c=e=>{let t=e/i*2*Math.PI,[n,r]=[Math.cos(t),Math.sin(t)];return[o[0]*n+s[0]*r,o[1]*n+s[1]*r,o[2]*n+s[2]*r]},l=(e,t)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],u=Array.from({length:i},(e,t)=>c(t));return u.forEach((n,a)=>{let o=u[(a+1)%i];this.face([l(e,n),l(e,o),l(t,o),l(t,n)],r,[n,o,o,n])}),this.face(u.map(e=>l(t,e)),r),this.face(u.map(t=>l(e,t)).reverse(),r),this}build(){return{positions:new Float32Array(this.#e),normals:new Float32Array(this.#t),colors:new Float32Array(this.#n)}}},w1=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),T1=.6,E1=.25,e0=1.4,t0=.45,n0=[-.35,.45],r0=[0,0,1];function i0(e,t,{reach:[n,r],bottom:i,waterline:a}){let{propellerRadius:o,rudderArea:s,keelArea:c}=t,l=s===0,u=t.propellers===1?[0]:[-.45*r,t0*r],d=Math.min(i,a-o-E1),f=u.map(e=>({position:[-.88*n,d,e],radius:o,thrust:0,direction:[1,0,0],mount:l?`outboard`:`shaft`})),p=(l?[]:u).map(e=>({position:[-.88*n-e0*o,d,e],normal:r0,area:s/u.length})),m=n0.map(e=>({position:[e*n,i,0],normal:r0,area:c/n0.length}));return e.propellers=f,e.fins=[...m,...p],{set(e,n){let r=n*T1,[i,a]=[Math.cos(r),Math.sin(r)];for(let n of f)n.thrust=e*t.thrust/f.length,l&&(n.direction=[i,0,a]);for(let e of p)e.normal=[-a,0,i]}}}var a0={topsoil:{base:`dirt`,cohesion:6e3,dampCohesion:6e3,brittleness:12,grainSize:.035},subsoil:{base:`clay`,cohesion:11e3,dampCohesion:11e3,friction:26,brittleness:10,healing:.5,grainSize:.04},sand:{base:`sand`,dampCohesion:1500,grainSize:.022},gravel:{base:`gravel`,grainSize:.075},mud:{base:`mud`,cohesion:350,dampCohesion:350,viscosity:.05,grainSize:.03}},o0=2.75,s0=3.1,c0=.4,l0=[-3.4,0],u0=[-2,-5.7],d0={from:-13,to:8.8,z:-3.6,thickness:.8,top:3.45},f0=d0.z+d0.thickness/2,p0={from:12.5,to:-7,z:5,floor:1.4,halfWidth:.9},m0={x:7.9,z:p0.z,top:2.85},h0=[-10.5,4.6],g0={inner:2.9,outer:4.2},_0=1.15,v0=[14.4,8],y0=e=>{let t=Math.min(Math.max(e,0),1);return t*t*(3-2*t)},b0=(e,t,n)=>e+(t-e)*n,x0={topsoil:a0.topsoil,subsoil:a0.subsoil,packed:{base:`dirt`,color:`#6b5848`,friction:45,cohesion:6e4,dampCohesion:6e4,brittleness:0,grainSize:.03},sand:{...a0.sand,dampCohesion:900},gravel:a0.gravel,castle:{base:`sand`,color:`#d8b277`,cohesion:25e3,dampCohesion:25e3,brittleness:1,healing:0,grainSize:.02}};((e,t,n,r)=>(i,a)=>r-(r-c0)*Math.hypot(i-e,a-t)/n-function(e,t){let n=function(e,t){let n=.09*Math.sin(e*.9+.6)*Math.cos(t*.8)+.05*Math.sin(e*2.1-t*1.7),r=s0+n*(1-y0(1.8-Math.hypot(e-l0[0],t-l0[1])/5)),i=b0(r,c0+.5*n,y0((e-7.2)/7.4)),a=b0(c0,r,y0((-8.4-e)/4.4));return e<d0.to?t<f0?a:i:b0(a,i,y0((t+6)/4.5))}(e,t);if(t<f0)return n;let r=Math.min(Math.max(e,p0.to),p0.from),i=Math.hypot(e-r,t-p0.z),a=p0.floor+Math.max(i-p0.halfWidth,0)*_0,o=Math.hypot(e-h0[0],t-h0[1]),s=p0.floor+Math.max(o-g0.outer,0)*_0,c=s0-Math.max(o-g0.inner+1.2,0)*_0,l=Math.abs(t-p0.z)<2.6?m0.top-Math.abs(e-m0.x)*.62:0;return Math.max(Math.min(n,a,s),Math.min(c,n),l)}(i,a))(v0[0],v0[1],4.4,3.3);var V=[8,1.5,3.2],S0=.36,C0=d0.z-d0.thickness/2,w0=2.39,[T0,E0]=[u0[0]-V[0]/2,u0[0]+V[0]/2];[{min:[-18,0,-11],max:[17.8,w0,C0]},{min:[-18,w0,-11],max:[T0,o0,C0]},{min:[E0,w0,-11],max:[17.8,o0,C0]},{min:[T0,w0,-11],max:[E0,o0,u0[1]-V[2]/2]},{min:[d0.to,0,C0],max:[17.8,o0,11]}].reduce((e,{min:t,max:n})=>e+(n[0]-t[0])*(n[1]-t[1])*(n[2]-t[2]),0);var ev=1e3*S0/V[1],tv=.38,H={x:-3.1,from:1.75,to:3.35,length:1.3},nv=9.81,rv=19e3,iv={propellers:1,propellerRadius:.5,rudderArea:1.4,keelArea:1.2},av=1500,ov=4,sv=6e4,cv=16e3,lv=6e4,uv=14e3,dv=.3,fv=.95,pv=1/60,mv=1.5,hv=1.6,gv=2,_v=class{collider;model;min=[-V[0]/2,-V[1]/2,-V[2]/2];max=[V[0]/2,V[1]/2,V[2]/2];walls;moored=!0;#e;#t;#n;#r=[0,0,0];#i=[0,0];#a=0;#o=0;#s=[0,0];#c=pv;constructor(e={berth:u0,seaLevel:o0}){let{berth:t,seaLevel:n,thrust:r=rv}=e;this.#e=e,this.collider={shape:`box`,position:[t[0],n-S0+V[1]/2,t[1]],rotation:[0,0,0,1],size:V,density:ev,hollow:!0,visible:!1},this.#t=i0(this.collider,{...iv,thrust:r},{reach:[V[0]/2,V[2]/2],bottom:-V[1]/2,waterline:S0-V[1]/2}),this.model={mesh:function(){let e=new B,[t,n,r]=[V[0]/2,V[1]/2,V[2]/2];e.box([0,-n+tv/2,0],[2*t,tv,2*r],xv);for(let i of[-1,1]){e.box([i*(t-tv/2),0,0],[tv,2*n,2*r],vv),e.box([0,0,i*(r-tv/2)],[2*t,2*n,tv],vv);for(let a=-t+.2;a<t;a+=.4)e.box([a,-.06,i*(r+.03)],[.2,2*n-.3,.08],yv);for(let a=-r+.2;a<r;a+=.4)e.box([i*(t+.03),-.06,a],[.08,2*n-.3,.2],yv);e.box([i*(t-.17),n+.03,0],[.5,.1,2*r+.14],bv),e.box([0,n+.03,i*(r-.17)],[2*t+.14,.1,.5],bv);for(let a of[-t+1.9,.4,t-.6])e.cylinder([a,n,i*(r-.18)],[a,n+.3,i*(r-.18)],.09,wv,10);for(let t of[H.x-.5,H.x+.5]){let a=i*(r-.2);e.cylinder([t,n,a],[t,H.from,a],.07,Sv,8)}}let i=(H.from+H.to)/2;return e.box([H.x,H.from,0],[H.length+.3,.12,2*r],wv),e.box([H.x,i,0],[H.length,H.to-H.from,2],Sv),e.box([H.x,i+.25,0],[H.length+.04,.6,1.7],Cv),e.box([H.x,i+.25,0],[H.length-.4,.6,2.04],Cv),e.box([H.x,H.to+.05,0],[H.length+.35,.12,2.3],vv),e.cylinder([H.x-.4,H.to,.5],[H.x-.4,H.to+.9,.5],.12,wv,12),e.cylinder([H.x,H.to,-.4],[H.x,H.to+1.3,-.4],.035,Sv,6),e.box([H.x,H.to+1.35,-.4],[.14,.14,.14],Tv),e.build()}(),body:this.collider},this.#n=this.collider.position;let[i,a,o]=this.max,s=(e,t)=>({min:e,max:t});this.walls=[s([-i,-a,-o],[i,-a+tv,o]),s([-i,-a,-o],[-i+tv,a,o]),s([i-tv,-a,-o],[i,a,o]),s([-i,-a,-o],[i,a,-o+tv]),s([-i,-a,o-tv],[i,a,o]),s([H.x-H.length/2,H.from,-o],[H.x+H.length/2,H.to,o])]}get heading(){let[e,,t]=I(this.#l,[1,0,0]);return Math.atan2(-t,e)}get speed(){return Math.hypot(this.#r[0],this.#r[2])}get cargo(){return this.#o}get#l(){return this.collider.rotation}toLocal(e){let[t,n,r]=this.collider.position,[i,a,o,s]=this.#l;return I([-i,-a,-o,s],[e[0]-t,e[1]-n,e[2]-r])}hold(e){e!==(this.collider.density===void 0)&&(this.collider.density=e?void 0:ev,this.collider.position=[...this.collider.position])}reset(){this.collider.density=ev,this.moored=!0,this.#o=this.#a=0,this.#r=[0,0,0],this.#i=[0,0],this.#n=this.collider.position}get motion(){return this.#s}follow([e=0,t=0],n,r){r<=0||(this.moored=!1,this.#u(e,t),this.#d(n,r))}#u(e,t){this.#s=[e,t],this.#t.set(e,t)}#d(e,t){let{position:n}=this.collider,r=1-Math.exp(-t/.15);this.#r=[0,1,2].map(e=>{let i=(n[e]-this.#n[e])/t;return this.#r[e]+(i-this.#r[e])*r}),this.#n=n;let i=Math.max(e/nv,0);this.#o+=(i-this.#o)*(1-Math.exp(-t/gv))}update({throttle:e,rudder:t},n,r){if(r<=0)return;let{position:i}=this.collider,{berth:a}=this.#e;this.#c+=(r-this.#c)*.1;let o=Math.min(pv/this.#c,1),s=o**2;this.#d(n,r);let c=e!==0||t!==0;this.#a=c?0:this.#a+r;let l=Math.hypot(i[0]-a[0],i[2]-a[1]);c?this.moored=!1:this.#a>mv&&l<hv&&Math.abs(this.heading)<.35&&(this.moored=!0);let u=I(this.#l,[1,0,0]),[d,,f]=this.#r,p=Math.max(1-this.#i[e<0?0:1],0);this.#u(this.moored?0:e*p,this.moored?0:t);let m=[0,0,0],h=0;this.moored&&(m=[(a[0]-i[0])*sv*s-d*cv*o,0,(a[1]-i[2])*sv*s-f*cv*o],h=-this.heading*6e4*s);let g=av*Math.min(Math.max(u[0]*d+u[2]*f,0),ov)**2,_=V[0]/2;m[1]+=g;let v=[-u[2]*_*g,h,u[0]*_*g],{ground:y}=this.#e;y?this.#f(y,m,v,s,o):v[1]+=this.#p(m,s,o),this.collider.force=m,this.collider.torque=v}#f(e,t,n,r,i){let[a,o,s]=this.collider.position;this.#i=[0,0];for(let c of[-1,-.4,.4,1])for(let l of[-1,1]){let u=I(this.#l,[c*V[0]/2,-V[1]/2,l*V[2]/2]),[d,f]=[a+u[0],s+u[2]],p=Math.min(e(d,f)-o-u[1],1);if(p<=0)continue;let m=c<0?0:1;this.#i[m]=Math.max(this.#i[m],p/dv);let h=(e(d+.8,f)-e(d-.8,f))/1.6,g=(e(d,f+.8)-e(d,f-.8))/1.6,_=Math.hypot(h,g)>fv,v=Math.hypot(h,+!_,g),y=[-h/v,_?0:1/v,-g/v],[b,x,S]=this.#r,C=b*y[0]+x*y[1]+S*y[2],w=Math.max(p*lv*r-C*uv*i/2,0),ee=_?0:uv*i/4,T=[y[0]*w-b*ee,y[1]*w,y[2]*w-S*ee];t[0]+=T[0],t[1]+=T[1],t[2]+=T[2],n[0]+=u[1]*T[2]-u[2]*T[1],n[1]+=u[2]*T[0]-u[0]*T[2],n[2]+=u[0]*T[1]-u[1]*T[0]}}#p(e,t,n){let[r,,i]=this.collider.position,a=d0.z-d0.thickness/2-.08,o=0;for(let s of[-1,0,1])for(let c of[-1,1]){let l=I(this.#l,[s*V[0]/2,0,c*V[2]/2]),[u,d]=[r+l[0],i+l[2]],f=d-a;if(f<=0||f>1.5||u<d0.from||u>d0.to)continue;let p=-Math.min(f*lv*t,9e4)-this.#r[2]*uv*n;e[2]+=p,o-=l[0]*p}return o}},vv=[`#b4412c`,.25],yv=[`#8f3222`,.25],bv=[`#e9e4d8`,.3],xv=[`#5b5f63`,.3],Sv=[`#f1eee6`,.4],Cv=[`#22323c`,1],wv=[`#2b2e31`,.2],Tv=[`#ffd257`,.9],Ev={drive:0,steer:0,lift:0,tilt:0},ey=5,ty=.25,ny=.2,ry=class{body;speed=0;travelled=[0,0];#e;#t;#n=0;constructor(e,t){this.#e=e,this.#t=t,this.body={position:e}}tools=[];#r=1;get rotation(){return this.body.rotation??[0,0,0,1]}get heading(){let[e,,t]=I(this.rotation,[1,0,0]);return Math.atan2(-t,e)}reset(){this.place(this.#e,0),this.park()}place(e,t){this.speed=this.#n=0,this.body.position=e,this.body.rotation=F([0,1,0],t*180/Math.PI)}update(e,t){if(t<=0)return;let n=Math.min(t,.05),{topSpeed:r,reverseSpeed:i,acceleration:a,turnRate:o,curvature:s,offset:c,halfLength:l,pull:u}=this.#t,[d,f]=u,p=1-u1((this.#i()*Math.sign(e.drive)-d)/(f-d));this.#r+=(p-this.#r)*(1-Math.exp(-n/ny));let m=e.drive*(e.drive<0?i:r*this.#r),h=(Math.abs(m)<Math.abs(this.speed)||m*this.speed<0?ey:a)*n;this.speed+=Math.min(Math.max(m-this.speed,-h),h);let g=s?Math.min(Math.abs(this.speed)*s,o)*Math.sign(this.speed):o;this.#n+=(e.steer*g-this.#n)*(1-Math.exp(-n/ty));let _=this.#n*(c+l**2/c*.7);this.belts.forEach((e,t)=>{let r=this.speed+(t===0?-_:_);for(let t of e)t.belt=Math.abs(r)<.001?0:r;this.travelled[t]+=r*n}),this.body.force=[0,0,0],this.work(e,n)}get motion(){return[...this.travelled,...this.tool]}follow([e=0,t=0,...n],r){if(r<=0)return;let i=[e,t].map((e,t)=>m_(this.travelled[t],e,r));this.belts.forEach((e,t)=>{for(let n of e)n.belt=i[t]}),this.speed=(i[0]+i[1])/2,this.#n=0,this.travelled[0]=e,this.travelled[1]=t,this.moveTool(n)}#i(){let[e,,t]=I(this.rotation,[1,0,0]);return this.tools.reduce((n,{load:r})=>{let[i,,a]=r?.force??[0,0,0];return n-i*e-a*t},0)}box(e,t,n,r){let{body:i}=this;return{shape:`box`,body:i,visible:!1,position:e,size:t,density:n,...r!==void 0&&{friction:r}}}belt(e,t,n){let{body:r}=this;return{shape:`track`,body:r,visible:!1,position:e,size:t,density:n,friction:.95,belt:0}}},iy=e=>F([0,0,1],e*180/Math.PI),ay=[`excavator`,`truck`,`bulldozer`,`loader`,`roller`],oy=e=>ay.includes(e),sy=class{excavator;truck;bulldozer;loader;roller;#e;#t;constructor({excavator:e,looks:t,truck:n,bulldozer:r,loader:i,roller:a}){this.excavator=e,this.truck=n,this.bulldozer=r,this.loader=i,this.roller=a,this.#e=t,this.#t=[r,i,a]}get colliders(){return ay.flatMap(e=>[...this[e].colliders])}get models(){return[this.#e,this.truck,...this.#t].flatMap(e=>[...e.models])}get bulky(){return[{pose:this.excavator.body,halfLength:2,halfWidth:1.6,mass:14e3},{pose:this.truck.body,halfLength:3.1,halfWidth:1.3,mass:9e3},{pose:this.bulldozer.body,halfLength:2.1,halfWidth:1.5,mass:12e3},{pose:this.loader.body,halfLength:2.3,halfWidth:1.35,mass:11e3},{pose:this.roller.body,halfLength:2.3,halfWidth:1.15,mass:12e3}]}reset(){for(let e of ay)this[e].reset()}speedOf(e){return e===`excavator`?0:Math.abs(this[e].speed)}update(e,t,n,r={}){let{drive:i,steer:a,boom:o,bucket:s}=t;r.excavator?this.excavator.follow(r.excavator,n):this.excavator.update(e===`excavator`?t:u_,n),this.#e.update(),r.truck?this.truck.follow(r.truck,n):this.truck.update(e===`truck`?{drive:i,steer:a,tip:o}:{drive:0,steer:0,tip:0},n);let c={drive:i,steer:a,lift:o,tilt:s};for(let t of[`bulldozer`,`loader`,`roller`]){let i=r[t];i?this[t].follow(i,n):this[t].update(e===t?c:Ev,n)}for(let e of ay)this[e].body.torque=[0,0,0]}},cy=e=>({pose:e.collider,halfLength:e.max[0],halfWidth:e.max[2],mass:e.mass}),ly=`rah-lang`,uy={en:{title:`Test zone: sand, soil, snow and sea`,loading:`Preparing the zone…`,settings:`Settings`,drops:`Water particles`,grains:`Loose grains`,detail:`Detail`,amount:`Particles`,full:`All`,half:`Half`,area:`Detailed area`,small:`Small`,large:`Large`,huge:`Extra large`,edge:`Edge of the area`,smooth:`Smooth`,steps:`In steps`,low:`Low`,medium:`Medium`,high:`High`,ultra:`Ultra`,waves:`Waves`,reset:`Start again`,excavator:`Excavator`,truck:`Truck`,drive:`Drive`,onLand:`On land`,atSea:`At sea`,afloat:`On the water`,bulldozer:`Bulldozer`,loader:`Wheel loader`,roller:`Road roller`,barge:`Cargo boat`,hopper:`Hopper barge`,dinghy:`Dinghy`,workboat:`Workboat`,freighter:`Freighter`,container:`Container ship`,frigate:`F110 frigate`,bladeUp:`Blade up`,bladeDown:`Blade down`,armsUp:`Arms up`,armsDown:`Arms down`,bucket:`Bucket`,speed:`Speed`,cargo:`On the boat`,truckCargo:`On the truck`,boomUp:`Boom up`,boomDown:`Boom down`,stickIn:`Stick in`,stickOut:`Stick out`,curl:`Curl`,dump:`Dump`,swingLeft:`Swing left`,swingRight:`Swing right`,ahead:`Forward`,back:`Back`,left:`Turn left`,right:`Turn right`,tip:`Tip the bed`,lower:`Lower the bed`,goTo:`Go to`,sand:`Sand`,dirt:`Soil`,gravel:`Gravel`,clay:`Clay`,mud:`Mud`,snow:`Snow`,beach:`Beach`,lake:`Lake`,quay:`Quay`,overview:`Whole zone`,home:`← Raúl Arcos`,spectator:`Just watch`,follow:`Follow`,taken:`taken`,resetAll:`Start again for everyone`,invite:`Copy link`,copied:`Link copied`,notCopied:`Copy it from the address bar`,connecting:`Connecting…`,alone:`Nobody else here yet`,people:`people here`,lost:`No connection. Playing alone`,fullRoom:`This room is full. Playing alone`,unsupported:`This needs WebGPU. Try a recent version of Chrome, Edge or Safari.`,failed:`The simulation could not start:`,hint:`Dig wherever you like, even a canal from the sea. Drag to look around, scroll to zoom.`},es:{title:`Zona de pruebas: arena, tierra, nieve y mar`,loading:`Preparando la zona…`,settings:`Ajustes`,drops:`Partículas de agua`,grains:`Granos sueltos`,detail:`Detalle`,amount:`Partículas`,full:`Todas`,half:`La mitad`,area:`Zona detallada`,small:`Pequeña`,large:`Grande`,huge:`Muy grande`,edge:`Borde de la zona`,smooth:`Suave`,steps:`A saltos`,low:`Bajo`,medium:`Medio`,high:`Alto`,ultra:`Ultra`,waves:`Olas`,reset:`Empezar de nuevo`,excavator:`Excavadora`,truck:`Camión`,drive:`Conducir`,onLand:`En tierra`,atSea:`En el mar`,afloat:`En el agua`,bulldozer:`Bulldozer`,loader:`Pala cargadora`,roller:`Apisonadora`,barge:`Barco de carga`,hopper:`Gabarra grande`,dinghy:`Bote`,workboat:`Barco de trabajo`,freighter:`Carguero`,container:`Portacontenedores`,frigate:`Fragata F110`,bladeUp:`Subir hoja`,bladeDown:`Bajar hoja`,armsUp:`Subir brazos`,armsDown:`Bajar brazos`,bucket:`Cazo`,speed:`Velocidad`,cargo:`En el barco`,truckCargo:`En el camión`,boomUp:`Subir pluma`,boomDown:`Bajar pluma`,stickIn:`Recoger brazo`,stickOut:`Estirar brazo`,curl:`Cerrar cazo`,dump:`Vaciar cazo`,swingLeft:`Girar a la izq.`,swingRight:`Girar a la dcha.`,ahead:`Avanzar`,back:`Atrás`,left:`Izquierda`,right:`Derecha`,tip:`Volcar la caja`,lower:`Bajar la caja`,goTo:`Ir a`,sand:`Arena`,dirt:`Tierra`,gravel:`Grava`,clay:`Arcilla`,mud:`Barro`,snow:`Nieve`,beach:`Playa`,lake:`Lago`,quay:`Muelle`,overview:`Toda la zona`,home:`← Raúl Arcos`,spectator:`Solo mirar`,follow:`Seguir a`,taken:`ocupado`,resetAll:`Empezar de nuevo para todos`,invite:`Copiar enlace`,copied:`Enlace copiado`,notCopied:`Cópialo de la barra de direcciones`,connecting:`Conectando…`,alone:`Todavía no hay nadie más`,people:`personas aquí`,lost:`Sin conexión. Juegas solo`,fullRoom:`La sala está llena. Juegas solo`,unsupported:`Esto necesita WebGPU. Prueba con una versión reciente de Chrome, Edge o Safari.`,failed:`La simulación no pudo arrancar:`,hint:`Excava donde quieras, hasta un canal desde el mar. Arrastra para mirar y usa la rueda para acercarte.`}},dy=function(){try{return localStorage.getItem(ly)===`es`?`es`:`en`}catch{return`en`}}(),fy=e=>uy[dy][e];function py(){let e=uy[dy];document.documentElement.lang=dy,document.title=fy(`title`);for(let t of document.querySelectorAll(`[data-text]`))t.textContent=e[t.dataset.text]??``;for(let t of document.querySelectorAll(`[data-label]`))t.label=e[t.dataset.label]??``}var U=e=>document.querySelector(e),my=e=>U(`[data-gauge="${e}"]`),hy=e=>e.ariaPressed===`true`,gy={minimumFractionDigits:1,maximumFractionDigits:1},_y=e=>`${(e/1e3).toLocaleString(dy,gy)} t`;function vy(e,t){for(let n of document.querySelectorAll(`[data-for]`)){let r=n.dataset.for.split(` `);n.hidden=!r.includes(e)&&!r.includes(t)}}function yy(e){console.error(e);let t=e instanceof x&&e.code===`unsupported`,n=e instanceof Error?e.message:String(e),r=document.createElement(`p`);r.className=`error`,r.textContent=t?fy(`unsupported`):`${fy(`failed`)} ${n}`,U(`canvas`).replaceWith(r)}var by=3,xy=9,Sy=class{#e;#t=new Map;constructor(e){this.#e=ay.map(t=>e[t].body)}update(e,t){for(let n of this.#e){let r=e.some(({position:[e,,t]})=>Math.hypot(e-n.position[0],t-n.position[2])<xy)?0:(this.#t.get(n)??0)+t;this.#t.set(n,r),n.parked=r>by}}reset(){this.#t.clear();for(let e of this.#e)e.parked=!1}},Cy=`/relay`,wy=[`excavator`,`truck`,`bulldozer`,`loader`,`roller`,`barge`,`dinghy`,`workboat`],Ty=6,Ey=8,e2=39,t2=1e3,n2=32767;function r2({sender:e,era:t,time:n,states:r}){let i=new DataView(new ArrayBuffer(Ey+r.size*e2));i.setUint8(0,1),i.setUint8(1,e),i.setUint8(2,t),i.setUint32(4,n);let a=Ey,o=(e,t)=>{i.setInt16(a,Math.max(Math.min(Math.round(e*t),n2),-32767)),a+=2};for(let[e,{position:t,rotation:n,motion:s}]of r){i.setUint8(a++,wy.indexOf(e));for(let e of t)o(e,t2);for(let e of n)o(e,n2);for(let e=0;e<Ty;e++)i.setFloat32(a,s[e]??0),a+=4}return i.buffer}var i2=e=>wy.includes(e),a2=120,o2=70,s2=1.6,c2=30,l2=500,u2=.06,d2=.01,f2=1,p2=.02,m2=150,h2=60,g2=300,_2=class{#e=[];#t=1/0;#n=33;#r=0;#i=null;#a=null;#o=[];#s=[];#c=null;constructor(e=null,t=0){if(!e)return;this.#c=e;let n=v2(e);this.#a={at:t,values:n,speeds:n.map(()=>0)}}get delay(){return this.#i??0}add(e,t,n){let r=this.#e.at(-1);if(r&&t<=r.time)return;let i=n-t;this.#t=Math.min(this.#t+d2,i),this.#r=Math.max(this.#r*.994,i-this.#t),r&&t-r.time<g2&&(this.#n+=(t-r.time-this.#n)*.1),this.#e.push({time:t,values:v2(e,r?.values)}),this.#e.length>h2&&this.#e.shift()}at(e){let t=this.#u(e);if(!t)return this.#c;let n=this.#a;this.#a={...t,at:e},n&&this.#l(n,t,e-n.at);let r=t.values.map((e,t)=>e+(this.#o[t]??0)),i=this.#c&&v2(this.#c,r);return(!i||r.some((e,t)=>Math.abs(e-i[t])>1e-5))&&(this.#c=function(e){let[t=0,n=0,r=0,i=0,a=0,o=0,s=1,...c]=e,l=Math.hypot(i,a,o,s)||1;return{position:[t,n,r],rotation:[i/l,a/l,o/l,s/l],motion:c}}(r)),this.#c}#l(e,t,n){let r=t.values.map((r,i)=>e.values[i]+(e.speeds[i]+t.speeds[i])/2*n-r),i=Math.hypot(r[0],r[1],r[2]);if(i>f2){this.#o=this.#s=[];return}let a=Math.max(i,Math.hypot(...r.slice(3)))>p2,o=Math.exp(-n/m2),s=r.map((e,t)=>this.#o[t]??0),c=r.map((e,t)=>this.#s[t]??0),l=s.map((e,t)=>c[t]+e/m2);this.#o=s.map((e,t)=>(e+l[t]*n)*o+(a?r[t]:0)),this.#s=c.map((e,t)=>(e-l[t]*n/m2)*o)}#u(e){let t=this.#e.at(-1);if(!t)return null;let n=Math.min(this.#r+this.#n+c2,l2),r=(e-(this.#a?.at??e))*u2,i=this.#i??n;this.#i=i+Math.max(Math.min(n-i,r),-r);let a=e-this.#t-this.#i,o=Math.min(a,t.time+a2),s=Math.max(o2,this.#n*s2),c=function(e,t,n){let r=e.filter(e=>Math.abs(e.time-t)<n);if(r.length<2)return function(e,t){let n=e.findIndex(e=>e.time>t);if(n<1){let{values:t}=e.at(n);return{values:t,speeds:t.map(()=>0)}}let[r,i]=[e[n-1],e[n]],a=r.values.map((e,t)=>(i.values[t]-e)/(i.time-r.time));return{speeds:a,values:r.values.map((e,n)=>e+a[n]*(t-r.time))}}(e,t);let i=r.map(e=>1-Math.abs(e.time-t)/n),a=e=>r.reduce((t,n,r)=>t+e(n,i[r]),0),o=a((e,t)=>t),s=a((e,n)=>n*(e.time-t))/o,c=a((e,n)=>n*(e.time-t-s)**2),l=r[0].values.map((e,t)=>t),u=l.map(e=>c<1e-6?0:a((n,r)=>r*n.values[e]*(n.time-t-s))/c);return{speeds:u,values:l.map(e=>a((t,n)=>n*t.values[e])/o-u[e]*s)}}(this.#e,o,s);return o<a?{...c,speeds:c.speeds.map(()=>0)}:c}};function v2({position:e,rotation:t,motion:n},r){let i=r&&t.reduce((e,t,n)=>e+t*r[3+n],0)<0;return[...e,...t.map(e=>i?-e:e),...n]}var y2=({land:e,boats:t},n)=>oy(n)?e[n].body:t[n].collider;function b2(e,t){let{land:n,boats:r}=e,{position:i,rotation:a=[0,0,0,1]}=y2(e,t),{motion:o}=oy(t)?n[t]:r[t];return{position:i,rotation:a,motion:o}}function x2({land:e,boats:t},n,r){oy(n)?e[n].body.guided=r:t[n].hold(r)}function S2(e,t,{position:n,rotation:r}){let i=y2(e,t);i.position=n,i.rotation=r}function C2(e,t,n){let{land:r,boats:i}=e;S2(e,t,n),oy(t)?r[t].follow(n.motion,1):i[t].follow(n.motion,0,1)}var w2=30,T2=95,E2=400,e4=2e3,t4=.002,n4=class{#e;#t=new Map;#n=new Map;#r=new Map;constructor(e){this.#e=e}get known(){return this.#r}receive({sender:e,time:t,states:n},r){for(let[i,a]of n)this.#r.set(i,a),e===255||this.#e.isMine(i)||this.#t.get(i)?.add(a,t,r)}reset(){this.#t.clear(),this.#n.clear(),this.#r.clear()}leave(){this.#t.clear(),this.#n.clear()}lead(e,t){let n={};for(let r of wy){let i=this.#e.isMine(r);if(x2(e,r,!i),i){this.#t.delete(r);continue}this.#n.delete(r);let a=this.#t.get(r);a||(a=new _2(b2(e,r),t),this.#t.set(r,a));let o=a.at(t)??b2(e,r);S2(e,r,o),n[r]=o.motion}return n}send(e,t){let n=new Map;for(let r of wy){if(!this.#e.isMine(r))continue;let i=this.#n.get(r),a=t-(i?.time??-1/0);if(a<(this.#e.isDriven(r)?w2:T2))continue;let o=b2(e,r),s=!i||r4(i.state,o)?t:i.movedAt;t-s>E2&&a<e4||(n.set(r,o),this.#n.set(r,{state:o,time:t,movedAt:s}),this.#r.set(r,o))}n.size>0&&this.#e.sendPoses(t,n)}};function r4(e,t){let n=(e,t)=>e.some((e,n)=>Math.abs(e-t[n])>t4);return n(e.position,t.position)||n(e.rotation,t.rotation)||n(e.motion,t.motion)}var i4=1e3,a4=16e3,o4=2500,s4=6e3,c4=()=>wy.map(()=>null),l4=class{connection=`connecting`;people=1;#e;#t;#n=null;#r=0;#i=0;#a=c4();#o=c4();#s=null;#c=!1;#l=i4;#u=null;constructor(e,t,n){this.#e=`${e}${Cy}?room=${t}`,this.#t=n}get isOpen(){return this.connection===`open`}get seat(){return this.isOpen?wy[this.#a.indexOf(this.#r)]??null:this.#s}isTaken(e){let t=this.#a[wy.indexOf(e)]??null;return this.isOpen&&t!==null&&t!==this.#r}isDriven(e){return this.isTaken(e)||this.seat===e}isMine(e){if(!this.isOpen)return!0;let t=this.#o[wy.indexOf(e)]??null;return t===this.#r||t===null&&this.people===1}connect(){return new Promise(e=>{setTimeout(e,o4),this.#d(e)})}take(e){this.#s=e,this.isOpen?this.#h({type:`take`,vehicle:e}):this.#t.onChange()}set isPresent(e){e!==this.#c&&(this.#c=e,this.#h({type:`present`,present:e}))}reset(){this.isOpen?this.#h({type:`reset`}):this.#t.onReset()}sendPoses(e,t){!this.isOpen||this.people<2||this.#n?.send(r2({sender:this.#r,era:this.#i,time:e,states:t}))}askGround(){return!this.isOpen||this.people<2?Promise.resolve(null):(this.#u?.(null),new Promise(e=>{let t=t=>{clearTimeout(n),this.#u=null,e(t)},n=setTimeout(t,s4,null);this.#u=t,this.#h({type:`ground`})}))}#d(e){let t=new WebSocket(this.#e);t.binaryType=`arraybuffer`,this.#n=t,t.addEventListener(`message`,({data:t})=>{if(typeof t!=`string`){this.#p(new Uint8Array(t));return}let n=JSON.parse(t);this.#f(n),n.type===`room`&&e()}),t.addEventListener(`close`,({code:t})=>{this.connection=t===4e3?`full`:`lost`,this.people=1,this.#u?.(null),e(),this.#t.onChange(),t!==4e3&&(setTimeout(()=>this.#d(e),this.#l),this.#l=Math.min(this.#l*2,a4))})}#f(e){switch(e.type){case`welcome`:this.#r=e.id,this.#i=e.era,this.#l=i4,this.#h({type:`present`,present:this.#c}),this.#s&&this.#h({type:`take`,vehicle:this.#s});break;case`room`:this.connection=`open`,this.people=e.people,this.#a=e.seats,this.#o=e.owners,this.#t.onChange();break;case`reset`:this.#i=e.era,this.#t.onReset();break;case`wanted`:this.#m(e.by);break;case`untouched`:this.#u?.(null)}}#p(e){if(e[0]===2){this.#u?.(function(e){return e[0]!==2||e.byteLength<3||e.byteLength>60002?null:{person:e[1],ground:e.subarray(2)}}(e)?.ground??null);return}let t=function(e){let t=(e.byteLength-Ey)/e2;if(e[0]!==1||!Number.isInteger(t)||t<0)return null;let n=new DataView(e.buffer,e.byteOffset,e.byteLength),r=new Map,i=Ey,a=e=>(i+=2,n.getInt16(i-2)/e);for(let e=0;e<t;e++){let e=wy[n.getUint8(i++)];if(!e||r.has(e))return null;let t=[a(t2),a(t2),a(t2)],o=[a(n2),a(n2),a(n2),a(n2)];if(Math.abs(Math.hypot(...o)-1)>.01)return null;let s=Array.from({length:Ty},(e,t)=>n.getFloat32(i+t*4));if(!s.every(Number.isFinite))return null;i+=24,r.set(e,{position:t,rotation:o,motion:s})}return{sender:n.getUint8(1),era:n.getUint8(2),time:n.getUint32(4),states:r}}(e);t?.era===this.#i&&this.#t.onPoses(t)}async#m(e){let t=await this.#t.onGroundWanted().catch(()=>null);!t||t.byteLength>6e4||this.isOpen&&this.#n?.send(function(e,t){let n=new Uint8Array(t.byteLength+2);return n.set([2,e]),n.set(t,2),n}(e,t))}#h(e){this.#n?.readyState===WebSocket.OPEN&&this.#n.send(JSON.stringify(e))}},u4=1e3;function d4(e={}){return new f4(e)}var f4=class{emitters;colliders;models;holds;focus=null;#e;#t=new Sg;#n;#r=null;constructor(e){this.#e=e,this.#n=e.appearance??{},this.emitters=e.emitters??[],this.colliders=e.colliders??[],this.models=e.models??[],this.holds=e.holds??[]}get particleCount(){let e=this.#r?.simulation;return e?.land?.grainCount??e?.particleCount??0}loadOn(e){return this.#r?.simulation.colliders.bodies.loadOn(e)}async readGrains(){if(!this.#r)throw new A(`invalid-option`,`The water has not started`);if(this.#e.terrain)throw new A(`invalid-option`,`readGrains does not work with terrain`);let{pile:e,simulation:t}=this.#r;return{...await t.readGrains(),names:e.materialNames}}setAppearance(e){this.#n={...this.#n,...e},this.#r?.renderer.setAppearance(vm(this.#n))}attach(e){if(this.#r)throw new A(`invalid-option`,`This layer is already in use by another tank`);let t=_u(this.#e.performance),n=e.isEndless?function(e,t){if(!t)throw new A(`invalid-option`,`An endless sea needs the size of the world`);let{cellSize:n,gridSize:r,tankOrigin:i,tank:a}=e,o=(e,t)=>{let a=r[e],o=Math.ceil((i[e]+t/2)/(a*n))*a,s=i[e]-o*n,c=Math.ceil((t/2-s)/(n*4))*4;return{before:o,origin:s,cells:Math.max(c,a)}},[s,c]=[o(0,t.width),o(2,t.depth)],l=[s.cells,r[1],c.cells];return{tank:{width:t.width,height:a.height,depth:t.depth},tankOrigin:[s.origin,i[1],c.origin],worldSize:l,middle:({origin:e})=>[s.origin+(e[0]+r[0]/2)*n,c.origin+(e[2]+r[2]/2)*n],follow(e,t){let{gridStart:n=[0,0],driftCells:i=[0,0]}=t,[a,o]=[n[0]+s.before,n[1]+c.before];if(Math.min(a,o)<0||a+r[0]>s.cells||o+r[2]>c.cells)throw new A(`invalid-option`,`The detailArea of the water left the world`);e.moveWindow([a,0,o]),e.setBorrowedShift([i[0]+s.before,0,i[1]+c.before])}}}(e,this.#e.world):null,{tank:r,tankOrigin:i,worldSize:a}=n??{...e,worldSize:void 0},{terrain:o}=this.#e;if(o&&!n)throw new A(`invalid-option`,`terrain needs an endless sea`);let s=new _m(o?{...this.#e,fill:[]}:this.#e,r,t),c=o&&function(e,t,n){let{resolution:r=.5,seaLevel:i,depth:a,reach:o=9,give:s=.05,pavement:c}=e;for(let[e,t]of Object.entries({resolution:r,depth:a,reach:o}))if(!(t>0))throw new A(`invalid-option`,`terrain.${e} must be greater than 0`);return{resolution:r,seaLevel:i,depth:a,reach:o,blend:Math.max(e.blend??2,0),give:s,edgeLine:e.edgeLine??0,pavement:c===void 0?t.length:n(c),wetness:t.map(({wetness:e})=>e),pointAt:(t,r)=>{let i=e.at(t,r);if(!Number.isFinite(i.height)||!Number.isFinite(i.bed))throw new A(`invalid-option`,`The height of a terrain is not a number`);let a=n(i.material);return{height:Math.max(i.height,0),bed:Math.min(Math.max(i.bed,0),Math.max(i.height,0)),material:a,cover:i.cover===void 0?a:n(i.cover),pavement:c===void 0?u4:i.toPavement??u4,exposure:Math.min(Math.max(i.exposure??1,0),1),isDry:i.isDry??!1}}}}(o,s.materials,e=>s.materialIndex(e)),{cellSize:l,gridSize:u,isLooped:d}=e,f=p4(e,this.#e.performance,t,s.height),p=fu({tank:r,tankOrigin:i,cellSize:l,timeStep:e.timeStep/f,gridSize:u,isLooped:d,...a&&{worldSize:a}},s.maxFill,t.stepMargin),m=c?{...p,maxParticles:function(e,t){let n=2*e.reach/t+32;return Math.ceil(n**2*(e.depth/t+1)*4*1.1)}(c,l)}:p,{seepage:h,erosionSpeed:g}=this.#e,{result:_,compiled:v}=function(e,t){let n=[];vc.set(e,n);try{return{result:t(),compiled:Promise.all(n)}}finally{vc.delete(e)}}(e.device,()=>{let n=s.createSimulation(e.device,m,e.gravity,{shared:e,stepsPerWaterStep:f,seepage:h,erosionSpeed:g,land:c,seabed:e.seabed??void 0});return{simulation:n,renderer:new bg(n,{kind:`layer`},{...t,appearance:vm(this.#n)})}}),{simulation:y,renderer:b}=_;return this.#r={pile:s,simulation:y,renderer:b},v.catch(()=>void 0),{ready:v,beginFrame:(t,r)=>{n&&n.follow(y,r),y.setGravity(r.gravity),y.setStir(r.stir),y.borrowColliders(r.slots),y.setColliders(this.colliders,r.elapsed),c&&n&&y.setFocus(this.focus??n.middle(y),function(e,t,n){return e.flatMap(({solid:e,min:r,max:i})=>{let a=t.indexOf(e);if(a!==-1)return[{collider:a,min:r,max:i}];let o=n.indexOf(e);return o===-1?[]:[{collider:32+o,min:r,max:i}]})}(this.holds,y.colliders.slots,r.slots)),b.setColliders(y.colliders.slots,r.slots);let i=r.substeps*e.timeStep;c||s.emit(y,this.#t,this.emitters,i),y.beginFrame(t)},substep:e=>{for(let t=1;t<=f;t++)y.substep(e,t===f)},render:(e,t,n,r)=>{b.setModels(this.models);let[i,a]=b.render(e,t,n,r*f);return y.colliders.recordRead(e),Promise.resolve().then(()=>y.colliders.finishRead()),{color:i,distance:a}},occupies:(e,t,n)=>pm(s.layers,e,t,n)||pm(s.layers,e,t-l/2,n),reset:()=>{y.clear(),y.colliders.reset(),s.pour(y)},destroy:()=>{b.destroy(),y.destroy(),this.#r=null}}}};function p4({cellSize:e,timeStep:t,gravity:n,tank:r},i,{firmness:a,stepHeight:o,stepMargin:s},c){if(typeof i!=`object`||i.firmness===void 0)return 1;let l=function(e){let{cellSize:t,gravity:n,height:r,firmness:i,stepMargin:a}=e;if(!(i>=.25&&i<=100))throw new A(`invalid-option`,`firmness must be between 0.25 and 100`);let o=Math.max(Cc(n),du),s=ou*Math.sqrt(o*r*i);return a*t/s}({cellSize:e,gravity:n,height:o===`fill`?Math.max(c,.2*r.height):r.height,firmness:a,stepMargin:s});return Math.max(Math.ceil(t/l-.05),1)}var m4=[`#e8a317`,.35],W=[`#33363a`,.2],h4=[`#1c1d1f`,.1],G=[`#8b8f93`,.5],g4=[`#d4d8dc`,.95],_4=[`#6d6a66`,.45],v4=[`#22323c`,1],y4=[`#fff3c8`,.9],b4=34,x4=.07,S4=.09,C4=class{models;#e;#t;#n;#r;#i;#a;#o;#s;constructor(e){this.#e=e;let{body:t}=e,n=e=>({mesh:e,body:t});this.#t=n(function(){let e=new B;e.box([-.3,.1,0],[2.7,.16,2.3],W),e.slab([[-1.45,.18],[.1,.18],[.1,.98],[-.1,1.12],[-1.45,1.12]],-.32,1.13,m4),e.slab([[-1.45,.18],[-.75,.18],[-.75,1.12],[-1.45,1.12]],-1.13,-.32,m4),e.slab([[-2.02,.32],[-1.86,.1],[-1.45,.1],[-1.45,1.08],[-1.9,1.08],[-2.02,.9]],-1.15,1.15,W);for(let t=0;t<6;t++)e.box([-1.1+t*.12,.66,1.135],[.05,.5,.02],h4);e.box([.62,.4,.78],[1,.44,.66],m4),e.cylinder([-.95,1.1,.75],[-.95,1.5,.75],.06,G,12),e.box([-.4,1.14,.3],[.7,.05,.8],W);let[t,n]=[-1.13,-.36],r=[[-.66,.2],[1.02,.2],[1.02,.75],[.72,1.82],[-.66,1.82]];e.slab(r,t+.03,n-.03,v4);for(let[i,a]of[[t,t+.07],[n-.07,n]])r.forEach((t,n)=>e.plate(t,r[(n+1)%r.length],.09,i,a,m4)),e.plate([.02,.2],[.02,1.82],.07,i,a,m4);e.box([.18,.4,(t+n)/2],[1.7,.42,n-t+.02],m4),e.box([.04,1.87,(t+n)/2],[1.5,.08,n-t+.06],m4);for(let r of[t+.15,n-.15])e.box([.76,1.95,r],[.08,.1,.14],y4);for(let t of[-.3,.3])e.slab([[.2,.1],[1.16,.04],[1.1,.22],[Cg[0]+.14,Cg[1]+.13],[Cg[0]-.14,Cg[1]+.13]],t-.035,t+.035,W);return e.cylinder([...Cg,-.38],[...Cg,.38],.09,G),e.cylinder([.98,.12,-.42],[.98,.12,.42],.06,G),e.build()}()),this.#n=n(function(){let e=new B,[t,n]=wg;e.slab([[-.12,-.1],[.12,-.14],[t+.08,n-.36],[t-.05,n+.28],[-.1,.13]],-.2,.2,m4),e.slab([[t+.08,n-.36],[3.95,-.14],[4.13,0],[4,.14],[t-.05,n+.28]],-.2,.2,m4);for(let t of[-.1,.1])e.slab([[1.42,n+.05],[1.98,n+.05],[1.78,1.1],[1.62,1.1]],t-.03,t+.03,W);return e.cylinder([1.75,.3,-.42],[1.75,.3,.42],.075,G),e.cylinder([4,0,-.27],[4,0,.27],.1,G),e.box([2.3,.72,.23],[.12,.1,.06],y4),e.build()}()),this.#r=n(function(){let e=new B;e.slab([[-.62,.12],[.05,-.18],[Tg,-.1],[Tg+.1,.02],[Tg-.05,.11],[.3,.27],[-.56,.28]],-.15,.15,m4);for(let t of[-.1,.1])e.slab([[-.1,.24],[.42,.24],[.2,.5],[.04,.5]],t-.025,t+.025,W);return e.cylinder([-.5,.2,-.2],[-.5,.2,.2],.075,G),e.cylinder([...n_,-.25],[...n_,.25],.06,G),e.cylinder([Tg,0,-.32],[Tg,0,.32],.075,G),e.build()}()),this.#i=n(function(){let e=new B,t=e_/2;t_.slice(1).forEach((n,r)=>{let i=t_[r],a=Math.hypot(n[0]-i[0],n[1]-i[1]),o=[(n[1]-i[1])/a*S4/2,(i[0]-n[0])/a*S4/2],s=e=>[e[0]+o[0],e[1]+o[1]];e.plate(s(i),s(n),S4,-t-S4,t+S4,r===0?_4:W)});for(let n of[-1,1]){let r=n*(t+S4/2);e.slab(t_,r-S4/2,r+S4/2,W),e.plate([1.3,.01],[.04,.12],.1,r-S4*.65,r+S4*.65,_4)}for(let t=0;t<5;t++){let n=(t/4-.5)*(e_-.02);e.slab([[1.24,.12],[1.27,-.02],[1.52,-.1],[1.38,.13]],n-.06,n+.06,G)}for(let t of[-.24,.24])e.slab([[-.09,-.07],[.1,-.08],[.45,.62],[.2,.62],[r_[0]-.08,r_[1]+.06]],t-.03,t+.03,W);return e.cylinder([...r_,-.3],[...r_,.3],.06,G),e.build()}()),this.#a=[new w4(t,1.25,.085,-.34),new w4(t,1.25,.085,.34),new w4(t,1.35,.09,0),new w4(t,1.05,.075,0)];let r=new B().box([i_/2,0,0],[i_,.1,.05],W).cylinder([0,0,-.04],[0,0,.04],.08,G).cylinder([i_,0,-.04],[i_,0,.04],.08,G).build();this.#o=[`rocker`,`link`].flatMap(e=>[-.2,.2].map(t=>({kind:e,z:t,model:n(r)})));let i=function(){let e=(2*(L.length-L.height)+Math.PI*L.height)/b4;return new B().box([0,0,0],[e*.9,x4,L.width],h4).box([e*.25,x4*.8,0],[.03,.06,L.width],W).build()}();this.#s=[0,1].map(()=>Array.from({length:b4},()=>n(i))),this.models=[n(function(){let e=new B,t=L.height/2,n=(L.length-L.height)/2,r=t-x4;e.box([0,.66,0],[2.1,.34,1.6],W),e.cylinder([0,.8,0],[0,1.02,0],.72,h4,24);for(let i of[-1,1]){let a=i*L.offset,[o,s]=[a-L.width*.3,a+L.width*.3];e.box([0,t+.04,a],[2*n,.34,L.width*.5],W);for(let i of[-n,n])e.cylinder([i,t,o],[i,t,s],r,W,20),e.cylinder([i,t,o-.03],[i,t,s+.03],r*.5,m4,14);for(let t=0;t<6;t++){let r=-n+(t+.75)*2*n/6.5;e.cylinder([r,.21,o],[r,.21,s],.13,G,12)}}return e.build()}()),this.#t,this.#n,this.#r,this.#i,...this.#a.flatMap(e=>e.models),...this.#o.map(e=>e.model),...this.#s.flat()],this.update()}update(){let{joints:e,travelled:t}=this.#e,n=s_(e),r=F([0,1,0],e.swing*180/Math.PI),i=(t,n,i,a=0)=>{t.position=l_(n,a,e.swing),t.rotation=t1(r,i)};i(this.#t,[0,0],0);for(let e of[`boom`,`stick`,`bucket`])i({boom:this.#n,stick:this.#r,bucket:this.#i}[e],n[e].at,n[e].angle);let a=c_(n.stick,n_),o=c_(n.bucket,r_),s=function(e,t,n){let[r,i]=[t[0]-e[0],t[1]-e[1]],a=Math.hypot(r,i)||1e-6,o=Math.sqrt(Math.max(n**2-(a/2)**2,0))/a;return[(e[0]+t[0])/2-i*o,(e[1]+t[1])/2+r*o]}(o,a,i_),c=[[[.98,.12],c_(n.boom,[1.75,.3])],[[.98,.12],c_(n.boom,[1.75,.3])],[c_(n.boom,[1.7,1]),c_(n.stick,[-.5,.2])],[c_(n.stick,[.12,.42]),s]];this.#a.forEach((e,t)=>e.place(c[t][0],c[t][1],i));for(let{model:e,z:t,kind:n}of this.#o){let r=n===`rocker`?a:o;i(e,r,Math.atan2(s[1]-r[1],s[0]-r[0]),t)}this.#s.forEach((e,n)=>{let r=(n===0?-1:1)*L.offset;e.forEach((e,i)=>function(e,t,n,r){let i=L.height/2-x4/2,a=L.length-L.height,o=2*a+2*Math.PI*i,s=(t*o+n)%o;s<0&&(s+=o);let c=L.height/2,l=0,u;s<a?u=[s-a/2,c+i,r]:s<a+Math.PI*i?(l=-(s-a)/i,u=[a/2-i*Math.sin(l),c+i*Math.cos(l),r]):s<2*a+Math.PI*i?(l=-Math.PI,u=[a/2-(s-a-Math.PI*i),c-i,r]):(l=-Math.PI-(s-2*a-Math.PI*i)/i,u=[-a/2-i*Math.sin(l),c+i*Math.cos(l),r]),e.position=u,e.rotation=F([0,0,1],l*180/Math.PI)}(e,i/b4,t[n],r))})}},w4=class{z;models;constructor(e,t,n,r){this.z=r;let i=new B().cylinder([0,0,0],[t,0,0],n,m4).cylinder([t-.09,0,0],[t,0,0],n*1.18,W).cylinder([0,0,-n*1.2],[0,0,n*1.2],n*1.1,W),a=new B().cylinder([-t,0,0],[0,0,0],n*.55,g4).cylinder([0,0,-n*1.2],[0,0,n*1.2],n,W);this.models=[{mesh:i.build(),body:e},{mesh:a.build(),body:e}]}place(e,t,n){let r=Math.atan2(t[1]-e[1],t[0]-e[0]);n(this.models[0],e,r,this.z),n(this.models[1],t,r,this.z)}},T4=9,E4=3.5,e3=2.6,t3=6,n3=.17,r3=.75,i3=4.2,a3=.25,o3=.95,s3=.28,c3={length:4.4,height:1,width:.55,offset:1},l3=1270,u3=[1.72,-.95,-1.95],d3=[4.1,1.45,2.6],f3=[-.95,1.95,0],p3={x:-2.75,y:1.3},m3=.3,h3=.4,g3=.55,_3=.1,v3=3e5,y3=14e4,b3={length:3.1,width:1.3},x3=class{body;colliders;models;min=[-b3.length,0,-b3.width];max=[b3.length,2.7,b3.width];walls;speed=0;tilt=0;#e;#t;#n;#r;#i;#a;#o;#s;#c=0;#l=0;#u=0;constructor(e,t=[]){this.#e=e,this.#r=t,this.body={position:e};let{body:n}=this,r={body:n,visible:!1},i=e=>({...r,shape:`track`,position:[-.15,c3.height/2,e],size:[c3.length,c3.height,c3.width],density:l3,friction:.95,belt:0});this.#t=[i(-c3.offset),i(c3.offset)];let[a,o,s]=[d3[0]/2,d3[1]/2,d3[2]/2],c=(e,t,n=!1)=>({center:e,isGate:n,collider:{...r,shape:`box`,position:e,size:t,density:110,friction:.25}}),l=g3/2-m3;this.#n=[c([0,h3-o-g3/2,0],[2*a+.2,g3,2*s+.4]),c([0,.05,-s-l],[2*a+.2,2*o+.1,g3]),c([0,.05,s+l],[2*a+.2,2*o+.1,g3]),c([a+l,.05,0],[g3,2*o+.1,2*s]),c([-a-l,.05,0],[g3,2*o+.1,2*s-.7],!0)],this.colliders=[...this.#t,...this.#n.map(({collider:e})=>e)];let u=([e,t,n],[r,i,a])=>({min:[f3[0]+e-r,f3[1]+t-i,n-a],max:[f3[0]+e+r,f3[1]+t+i,n+a]});this.walls=[u([0,-o,0],[a,.4,s]),u([-a,0,0],[.15,o,s]),u([a,0,0],[.15,o,s]),u([0,0,-s],[a,o,.15]),u([0,0,s],[a,o,.15]),{min:[1.5,0,-1.2],max:[3,2.7,1.2]}],this.#i={mesh:function(){let e=new B,[t,n,r]=[d3[0]/2,d3[1]/2,d3[2]/2];e.box([0,-n+h3/2,0],[2*t,h3,2*r],C3);for(let i of[-1,1]){e.box([0,0,i*(r-m3/2)],[2*t,2*n,m3],C3),e.box([0,n,i*(r-m3/2)],[2*t+.06,.12,.38],w3);for(let a=-t+.3;a<t;a+=.7)e.box([a,0,i*(r+.03)],[.14,2*n,.1],w3)}return e.box([t-m3/2,0,0],[m3,2*n,2*r-.02],C3),e.box([t+.35,n+.02,0],[1,.08,2*r],w3),e.build()}(),body:n},this.#a={mesh:function(){let e=new B,[t,n]=[d3[1]-h3+.02,d3[2]-2*m3-.02];e.box([0,-t/2,0],[m3*.6,t,n],C3);for(let n of[-.6,0,.6])e.box([-.105,-t/2,n],[.08,t,.14],w3);return e.cylinder([0,0,-n/2-.2],[0,0,n/2+.2],.07,T3,10),e.build()}(),body:n},this.#o={mesh:new B().cylinder([0,-1.5,0],[0,0,0],.11,e6,14).cylinder([0,-3,0],[0,-1.4,0],.16,T3,14).build(),body:n};let d=function(){let e=new B;e.cylinder([0,0,-.24],[0,0,.24],.5,E3,22);for(let t of[-1,1]){e.cylinder([0,0,t*.2],[0,0,t*.26],.29,e6,16);for(let n=0;n<6;n++){let r=n/6*2*Math.PI,[i,a]=[.18*Math.cos(r),.18*Math.sin(r)];e.cylinder([i,a,t*.25],[i,a,t*.285],.035,T3,6)}}return e.build()}();this.#s=u3.flatMap((e,t)=>[-1,1].map(r=>({isFront:t===0,model:{mesh:d,body:n,position:[e,.5,r*1.02]}}))),this.models=[{mesh:function(){let e=new B;for(let t of[-1,1])e.box([-.1,.98,t*.42],[5.9,.24,.14],T3),e.box([.55,.72,t*1.02],[.9,.5,.42],e6),e.box([1.72,1.12,t*1.05],[1.35,.1,.5],S3),e.box([3.13,.95,t*.85],[.08,.2,.36],n6),e.box([2.7,2.1,t*1.38],[.08,.42,.18],T3);return e.cylinder([.95,1.1,.95],[.95,2.85,.95],.08,e6,12),e.box([3.12,.72,0],[.18,.34,2.4],T3),e.slab([[1.42,.98],[3.1,.98],[3.12,1.62],[2.88,2.62],[1.42,2.62]],-1.18,1.18,S3),e.slab([[1.75,1.68],[2.95,1.68],[2.77,2.45],[1.75,2.45]],-1.2,1.2,t6),e.slab([[3.11,1.72],[3.15,1.72],[2.96,2.46],[2.92,2.46]],-1.02,1.02,t6),e.box([3.13,1.3,0],[.06,.36,1.3],T3),e.box([2.15,2.68,0],[1.3,.1,2.2],r6),e.build()}(),body:n},this.#i,this.#a,this.#o,...this.#s.map(({model:e})=>e)],this.#m()}get floor(){return this.#n[0].collider}get#d(){return this.body.rotation??[0,0,0,1]}get heading(){let[e,,t]=I(this.#d,[1,0,0]);return Math.atan2(-t,e)}get cargo(){return this.#u}toLocal(e){let[t,n,r]=this.body.position,[i,a,o,s]=this.#d;return I([-i,-a,-o,s],[e[0]-t,e[1]-n,e[2]-r])}reset(){this.speed=this.tilt=this.#c=this.#u=0,this.body.position=this.#e,this.body.rotation=[0,0,0,1],this.#m()}place(e,t){this.speed=this.#c=0,this.body.position=e,this.body.rotation=F([0,1,0],t*180/Math.PI)}update({drive:e,steer:t,tip:n},r){if(r<=0)return;let i=Math.min(r,.05),a=this.tilt>.1?.25:1,o=e*(e<0?E4:T4)*a,s=(Math.abs(o)<Math.abs(this.speed)||o*this.speed<0?t3:e3)*i;this.speed+=Math.min(Math.max(o-this.speed,-s),s),this.#c+=(t-this.#c)*(1-Math.exp(-i/a3));let c=Math.abs(this.speed),l=Math.min(c*n3,r3,i3/Math.max(c,.1)),u=this.#c*l*Math.sign(this.speed),d=c3.length/2-.4,f=u*(c3.offset+d**2/c3.offset)*.8;this.#t[0].belt=this.speed-f,this.#t[1].belt=this.speed+f,this.tilt=Math.min(Math.max(this.tilt+n*s3*i,0),o3),this.#m(),this.body.force=this.#h(),this.#l+=this.speed*i,this.#f(),this.#p(i)}get motion(){return[this.tilt,this.#c,this.#l]}follow([e=0,t=0,n=0],r){if(!(r<=0)){this.speed=m_(this.#l,n,r);for(let e of this.#t)e.belt=this.speed;this.tilt=Math.min(Math.max(e,0),o3),this.#c=t,this.#l=n,this.#m(),this.#f(),this.#p(r)}}#f(){let e=F([0,0,1],-this.#l/.5*(180/Math.PI)),t=F([0,1,0],this.#c*28);for(let{model:n,isFront:r}of this.#s)n.rotation=r?dd(t,e):e}#p(e){let t=this.#n.reduce((e,{collider:t})=>e-(t.load?.force[1]??0),0)/9.81;this.#u+=(Math.max(t,0)-this.#u)*(1-Math.exp(-e/.6))}#m(){let{tilt:e}=this,[t,n]=[Math.cos(e),Math.sin(e)],r=([e,r,i])=>{let[a,o]=[f3[0]+e-p3.x,f3[1]+r-p3.y];return[p3.x+a*t-o*n,p3.y+a*n+o*t,i]},i=e=>F([0,0,1],e*180/Math.PI),a=e*1.15*d1(_3,.45,e),[o,s]=[d3[1]/2,-d3[0]/2+m3/2];for(let{collider:t,center:n,isGate:c}of this.#n){let l=n;if(c){let[e,t]=[n[0]-s,n[1]-o],[r,i]=[Math.cos(a),Math.sin(a)];l=[s+e*r+t*i,o-e*i+t*r,0]}t.position=r(l),t.rotation=i(c?e-a:e)}this.#i.position=r([0,0,0]),this.#i.rotation=i(e),this.#a.position=r([s,o,0]),this.#a.rotation=i(e-a);let c=[p3.x+3.4*t,p3.y+3.4*n,0];this.#o.position=c,this.#o.rotation=F([0,0,1],-u1(this.tilt)*14),this.#o.visible=this.tilt>.03}#h(){let e=[0,0,0],[t,,n]=this.body.position;for(let r of this.#r){let{min:i,max:a}=r;if(!(r.toLocal||t<i[0]-5||t>a[0]+5)&&!(n<i[2]-5||n>a[2]+5))for(let r of[-1,-.35,.35,1])for(let o of[-1,1]){let s=I(this.#d,[r*b3.length,.6,o*b3.width]),[c,l]=[t+s[0],n+s[2]],u=[c-i[0],a[0]-c,l-i[2],a[2]-l],d=Math.min(...u);if(d<=0)continue;let f=u.indexOf(d),p=Math.min(d*v3,y3)/2;e[f<2?0:2]+=f%2==0?-p:p,this.speed*=.9}}return e}},S3=[`#c8452c`,.4],C3=[`#d9a02b`,.3],w3=[`#b98622`,.3],T3=[`#2c2f33`,.2],E3=[`#1b1c1e`,.08],e6=[`#9a9ea2`,.6],t6=[`#22323c`,1],n6=[`#fff3c8`,.9],r6=[`#ece8de`,.3],K={length:3.5,height:.95,width:.75,offset:1.1},q={height:1.25,width:2.4,wing:.85,thickness:.52},i6=2.75,a6=.45,o6=.3,s6=.18,c6=1,l6=.35,u6=.5,d6=30,f6=class extends ry{colliders;tools;models;lift=l6;belts;#e;#t;#n;#r;constructor(e){super(e,{topSpeed:2.8,reverseSpeed:3.2,acceleration:1.8,turnRate:.6,offset:K.offset,halfLength:K.length/2-.45,pull:[3e4,11e4]});let{body:t}=this,n=e=>this.belt([-.15,K.height/2,e*K.offset],[K.length,K.height,K.width],1500);this.belts=[[n(-1)],[n(1)]];let r=(e,t,n)=>({center:e,yaw:n,collider:{...this.box(e,[q.thickness,q.height,t],420,.06),digs:.95}}),i=q.width/2+q.wing/2*Math.cos(a6)-.1,a=q.wing/2*Math.sin(a6);this.#e=[r([0,0,0],q.width,0),r([a,0,-i],q.wing,a6),r([a,0,i],q.wing,-.45)],this.tools=this.#e.map(({collider:e})=>e),this.colliders=[...this.belts.flat(),this.box([-.25,1.15,0],[2.8,.8,1.2],1700),...this.tools],this.#t={mesh:function(){let e=new B,t=q.height/2,n=q.thickness/2,r=[[n,-t],[n*.35,-t*.5],[n*.2,0],[n*.4,t*.55],[n,t]],i=q.width/2,[a,o]=[q.wing*Math.sin(a6),q.wing*Math.cos(a6)];for(let t=0;t+1<r.length;t++){let[n,s]=[r[t],r[t+1]],c=t===0?_6:p6,l=(i,a)=>{let o=(e,t,n)=>[t[0]+e[0]-n,e[1],t[2]];e.face([o(n,a,0),o(n,i,0),o(s,i,0),o(s,a,0)],c),e.face([o(n,i,.12),o(n,a,.12),o(s,a,.12),o(s,i,.12)],m6),t===0&&e.face([o(n,i,0),o(n,a,0),o(n,a,.12),o(n,i,.12)],_6),t===r.length-2&&e.face([o(s,a,0),o(s,i,0),o(s,i,.12),o(s,a,.12)],p6);for(let[t,r]of[[i,!1],[a,!0]]){let i=[o(n,t,.12),o(s,t,.12),o(s,t,0),o(n,t,0)];e.face(r?i.reverse():i,c)}};l([a,0,-i-o],[0,0,-i]),l([0,0,-i],[0,0,i]),l([0,0,i],[a,0,i+o])}for(let n of[-.8,0,.8])e.box([-.14,0,n],[.2,2*t-.1,.12],m6);return e.build()}(),body:t},this.#n={mesh:function(){let e=new B,t=K.offset+K.width/2+.12;for(let n of[-1,1])e.box([x6/2,0,n*t],[x6,.24,.16],p6),e.cylinder([0,0,n*(t-.2)],[0,0,n*(t+.12)],.17,g6,14);return e.build()}(),body:t};let o=new B().box([0,0,0],[.24,.05,K.width],h6).box([.06,.05,0],[.04,.08,K.width],h6).build();this.#r=[0,1].map(()=>Array.from({length:d6},()=>({mesh:o,body:t}))),this.models=[{mesh:function(){let e=new B,t=K.height/2,n=(K.length-K.height)/2;for(let r of[-1,1]){let i=r*K.offset;e.box([-.15,t,i],[2*n+.2,.42,.42],m6);for(let r of[-n,n])e.cylinder([r-.15,t,i-.2],[r-.15,t,i+.2],t-.08,p6,22),e.cylinder([r-.15,t,i-.24],[r-.15,t,i+.24],.14,g6,12);for(let t=0;t<5;t++){let n=-.15+(t/4-.5)*1.7;e.cylinder([n,.2,i-.24],[n,.2,i+.24],.13,g6,12)}e.box([-.35,1.1,i],[2.4,.07,K.width],p6),e.box([1.27,1.7,r*.38],[.06,.16,.2],y6)}e.box([-.2,.85,0],[2.7,.6,1.4],m6),e.slab([[-.2,1.05],[1.25,1.05],[1.25,1.8],[-.2,1.95]],-.58,.58,p6);for(let t=0;t<5;t++)e.box([1.27,1.15+t*.12,0],[.04,.05,.95],h6);e.cylinder([.65,1.8,.3],[.65,2.55,.3],.07,m6,12),e.box([-.85,1.45,0],[1.3,.75,1.5],p6),e.box([-.85,2.2,0],[1.2,.8,1.4],v6);for(let t of[-1.43,-.27])for(let n of[-.69,.69])e.box([t,2.2,n],[.1,.85,.1],p6);return e.box([-.85,2.66,0],[1.5,.12,1.66],p6),e.box([-1.65,1.25,0],[.4,.7,1.4],p6),e.build()}(),body:t},this.#t,this.#n,...this.#r.flat()],this.#i()}work({lift:e},t){this.lift=Math.min(Math.max(this.lift+e*u6*t,s6),c6),this.#i()}get tool(){return[this.lift]}moveTool([e=l6]){this.lift=Math.min(Math.max(e,s6),c6),this.#i()}park(){this.lift=l6,this.#i()}#i(){let e=[i6,this.lift+q.height/2,0];for(let{collider:t,center:n,yaw:r}of this.#e)t.position=[e[0]+n[0],e[1],n[2]],t.rotation=dd(F([0,1,0],r*180/Math.PI),iy(o6));this.#t.position=e;let t=this.lift+.35-b6[1];this.#n.position=b6,this.#n.rotation=iy(Math.asin(t/x6)),this.#r.forEach((e,t)=>{let n=(t===0?-1:1)*K.offset;e.forEach((e,r)=>{let[i,a,o]=function(e,t){let n=K.height/2-.03,r=K.length-K.height,i=Math.PI*n,a=2*(r+i),o=((e*a-t)%a+a)%a;if(o<r)return[r/2-o,-n,Math.PI];if(o<r+i){let e=(o-r)/n;return[-r/2-n*Math.sin(e),-n*Math.cos(e),Math.PI-e]}if(o<2*r+i)return[-r/2+(o-r-i),n,0];let s=(o-2*r-i)/n;return[r/2+n*Math.sin(s),n*Math.cos(s),-s]}(r/d6,this.travelled[t]);e.position=[i-.15,a+K.height/2,n],e.rotation=iy(o)})})}},p6=[`#e2a01c`,.35],m6=[`#33363a`,.2],h6=[`#1c1d1f`,.1],g6=[`#8b8f93`,.5],_6=[`#85807a`,.5],v6=[`#22323c`,1],y6=[`#fff3c8`,.9],b6=[-.3,.5,0],x6=2.85,S6={visible:!1,waterOnly:!0,position:[0,-9,0]},C6=class{colliders;#e;#t={...S6,shape:`bucket`,size:Eg};#n;constructor({excavator:e,truck:t,bulldozer:n,loader:r,roller:i}){let a=({body:e},t,n)=>({body:e,middle:[0,t,0],collider:{...S6,shape:`box`,size:n}});this.#n=e,this.#e=[a(e,.45,[L.length,.9,3.2]),a(t,.9,[6,1.4,2.5]),a(n,.6,[3.6,1.2,2.9]),a(r,.8,[4.4,1.3,2.6]),a(i,.8,[4.4,1.4,2.1])],this.colliders=[...this.#e.map(({collider:e})=>e),this.#t]}covers(e){return this.#e.some(({body:t,middle:n,collider:{size:r}})=>{let[i,a,o]=w6(t,n),[s,c,l,u]=t.rotation??[0,0,0,1];return I([-s,-c,-l,u],[e[0]-i,e[1]-a,e[2]-o]).every((e,t)=>Math.abs(e)<r[t]/2)})}update(){for(let{body:e,middle:t,collider:n}of this.#e)n.position=w6(e,t),n.rotation=e.rotation??[0,0,0,1];let{body:e,colliders:t}=this.#n,n=t.find(({shape:e})=>e===`bucket`);this.#t.position=w6(e,n.position),this.#t.rotation=dd(e.rotation??[0,0,0,1],n.rotation??[0,0,0,1])}};function w6({position:e,rotation:t=[0,0,0,1]},n){let[r,i,a]=I(t,n);return[e[0]+r,e[1]+i,e[2]+a]}var J={radius:.72,width:.62,offset:1.02,axle:1.45},T6=[1.35,1.05,2.5],E6=[.35,1.95],eb=2.95,tb={min:-.28,max:.86,speed:.36,parked:-.1},nb={min:.12,max:2.15,speed:.85,level:1.13,parked:.4},rb=6e4,ib=class extends ry{colliders;tools;models;bucket;belts;#e;#t;#n;#r;#i=tb.parked;#a=nb.parked;#o=0;constructor(e){super(e,{topSpeed:6,reverseSpeed:4,acceleration:2.2,turnRate:.7,curvature:.28,offset:J.offset,halfLength:J.axle,pull:[15e3,6e4]});let{body:t}=this,n=e=>this.belt([0,J.radius,e*J.offset],[2*(J.axle+J.radius),2*J.radius,J.width],720);this.belts=[[n(-1)],[n(1)]],this.bucket={shape:`bucket`,body:t,visible:!1,position:[0,0,0],size:T6,density:260,digs:.55,friction:.35},this.tools=[this.bucket],this.colliders=[...this.belts.flat(),this.box([-1.5,1.1,0],[1.7,.9,1.3],3400),this.bucket],this.#e={mesh:function(){let e=new B;for(let t of[-1,1]){let n=t*.52;e.slab([[-.12,-.16],[1.6,-.02],[3.0500000000000003,-.13],[3.0500000000000003,.13],[1.5,.36],[-.12,.16]],n-.07,n+.07,ab)}return e.box([1.75,.12,0],[.24,.24,1],ab),e.cylinder([0,0,-.62],[0,0,.62],.1,cb,12),e.cylinder([eb,0,-.66],[eb,0,.66],.09,cb,12),e.build()}(),body:t},this.#n={mesh:function(){let e=new B;for(let t of[-1,1])e.cylinder([0,0,t*.36],[.9,.16,t*.36],.1,ob,12),e.cylinder([.8,.14,t*.36],[1.5,.3,t*.36],.06,[`#d4d8dc`,.95],12);return e.build()}(),body:t},this.#t={mesh:function(){let e=new B,[t,n,r]=T6,i=r/2,a=al.map(([e,r])=>[e*t,r*n]);a.slice(1).forEach((t,n)=>{let r=a[n],o=Math.hypot(t[0]-r[0],t[1]-r[1]),s=[(t[1]-r[1])/o*.04,(r[0]-t[0])/o*.04],c=e=>[e[0]+s[0],e[1]+s[1]];e.plate(c(r),c(t),.08,-i-.08,i+.08,n===0?lb:ab)});for(let t of[-1,1]){let n=t*(i+.04);e.slab(a,n-.04,n+.04,ab)}for(let n=0;n<9;n++){let i=(n/8-.5)*(r-.1);e.slab([[t-.08,.11],[t-.03,-.02],[t+.2,-.09],[t+.08,.12]],i-.05,i+.05,cb)}return e.build()}(),body:t};let r=function(){let e=new B,{radius:t,width:n}=J,r=n/2;e.cylinder([0,0,-r],[0,0,r],t-.05,sb,28);for(let n=0;n<18;n++){let i=n/18*2*Math.PI,[a,o]=[Math.cos(i),Math.sin(i)],s=n%2==0?1:-1,c=(e,t)=>[a*e-o*t,o*e+a*t];e.slab([c(t-.08,-.05),c(t,-.05),c(t,.05),c(t-.08,.05)],Math.min(0,s*r),Math.max(0,s*r),sb)}for(let t of[-1,1]){e.cylinder([0,0,t*(r-.1)],[0,0,t*(r+.01)],.4,ab,20),e.cylinder([0,0,t*r],[0,0,t*(r+.05)],.14,ob,12);for(let n=0;n<8;n++){let i=n/8*2*Math.PI,[a,o]=[.27*Math.cos(i),.27*Math.sin(i)];e.cylinder([a,o,t*r],[a,o,t*(r+.04)],.035,ob,6)}}return e.build()}();this.#r=[0,1].flatMap(e=>[-1,1].map(n=>({side:e,end:n,model:{mesh:r,body:t}}))),this.models=[{mesh:function(){let e=new B;e.box([0,.95,0],[3.4,.5,1.1],ob),e.slab([[-2.45,1.05],[-.75,1.05],[-.75,1.95],[-2.3,1.8]],-.72,.72,ab);for(let t=0;t<4;t++)e.box([-2.42,1.2+t*.13,0],[.12,.05,1],sb);e.box([-.2,1.4,0],[1.2,.5,1.4],ab),e.box([-.25,2.2,0],[1.15,1.15,1.3],ub);for(let t of[-.8,.3])for(let n of[-.64,.64])e.box([t,2.2,n],[.09,1.15,.09],ab);e.box([-.25,2.82,0],[1.45,.12,1.55],ab),e.cylinder([-.25,2.86,.5],[-.25,3.02,.5],.08,[`#ff9d2e`,.8],12),e.cylinder([-1.5,1.8,.4],[-1.5,2.6,.4],.07,ob,12);for(let t of[-1,1]){e.box([.55,1.5,t*.4],[.7,1.05,.12],ab);for(let n of[-J.axle,J.axle])e.box([n,1.56,t*J.offset],[1.2,.07,J.width],ab);e.box([2,1.72,t*.85],[.1,.18,.24],db),e.box([1.95,1.6,t*.85],[.08,.2,.1],ob)}return e.build()}(),body:t},this.#e,this.#n,this.#t,...this.#r.map(({model:e})=>e)],this.#s()}get payload(){return Math.max(-(this.bucket.load?.force[1]??0)/9.81,0)}work({lift:e,tilt:t,steer:n},r){let i=(e,t,{min:n,max:i,speed:a})=>Math.min(Math.max(e+t*a*r,n),i),a=1-.7*u1((Math.hypot(...this.bucket.load?.force??[0])-rb)/rb);this.#i=i(this.#i,e*a,tb),this.#a=i(this.#a,t*a,nb),this.#o+=(n-this.#o)*(1-Math.exp(-r/.25)),this.#s()}get tool(){return[this.#i,this.#a,this.#o]}moveTool([e=0,t=0,n=0]){this.#i=Math.min(Math.max(e,tb.min),tb.max),this.#a=Math.min(Math.max(t,nb.min),nb.max),this.#o=n,this.#s()}park(){this.#i=tb.parked,this.#a=nb.parked,this.#s()}#s(){let e=[E6[0]+eb*Math.cos(this.#i),E6[1]+eb*Math.sin(this.#i),0],t=dd(iy(-this.#a),F([1,0,0],180)),[n,r]=I(t,[T6[0]/2,T6[1]/2,0]);this.bucket.position=[e[0]+n,e[1]+r,0],this.bucket.rotation=t,this.#t.position=e,this.#t.rotation=t,this.#e.position=[...E6,0],this.#e.rotation=iy(this.#i),this.#n.position=[E6[0]+.25,E6[1]-.5,0],this.#n.rotation=iy(this.#i*.85+.12);for(let{model:e,side:t,end:n}of this.#r){let r=iy(-this.travelled[t]/J.radius),i=F([0,1,0],this.#o*17*n);e.position=[n*J.axle,J.radius,(t===0?-1:1)*J.offset],e.rotation=dd(i,r)}}},ab=[`#f0b323`,.35],ob=[`#33363a`,.2],sb=[`#1c1d1f`,.08],cb=[`#8b8f93`,.5],lb=[`#85807a`,.5],ub=[`#22323c`,1],db=[`#fff3c8`,.9],Y={radius:.74,width:2.1,axle:1.5},fb=class extends ry{colliders;models;belts;#e;constructor(e){super(e,{topSpeed:3,reverseSpeed:3,acceleration:1.2,turnRate:.4,curvature:.2,offset:Y.width/4,halfLength:Y.axle,pull:[1e5,2e5]});let{body:t}=this,n=e=>[-1,1].map(t=>this.belt([t*Y.axle,Y.radius,e*Y.width/4],[2*Y.radius,2*Y.radius,Y.width/2],1900));this.belts=[n(-1),n(1)],this.colliders=[...this.belts.flat(),this.box([0,1.35,0],[2,.7,1.4],900)];let r=function(){let e=new B,t=Y.width/4-.01;e.cylinder([0,0,-t],[0,0,t],Y.radius,hb,36);for(let n of[-1,1])for(let r=0;r<5;r++){let i=r/5*2*Math.PI,[a,o]=[.45*Math.cos(i),.45*Math.sin(i)];e.cylinder([a,o,n*(t-.02)],[a,o,n*(t+.015)],.12,mb,12)}return e.build()}();this.#e=[0,1].flatMap(e=>[-1,1].map(n=>({side:e,model:{mesh:r,body:t,position:[n*Y.axle,Y.radius,(e===0?-1:1)*Y.width/4]}}))),this.models=[{mesh:function(){let e=new B;for(let t of[-1,1]){let n=t*(Y.width/2+.1);for(let r of[-1,1])e.box([r*Y.axle,1.2,n],[.34,1.1,.1],pb),e.cylinder([r*Y.axle,Y.radius,n-.08],[r*Y.axle,Y.radius,n+.08],.17,mb,14),e.box([r*2.16,1.78,t*.75],[.08,.16,.26],_b);e.box([0,1.7,n],[3.4,.12,.1],pb)}for(let t of[-1,1])e.box([t*Y.axle,1.74,0],[1.3,.24,Y.width+.3],pb);e.box([0,1.05,0],[1.4,.5,1.2],mb),e.box([0,1.55,0],[2,.6,1.7],pb),e.box([-.05,2.35,0],[1.25,1,1.4],gb);for(let t of[-.66,.56])for(let n of[-.69,.69])e.box([t,2.35,n],[.09,1,.09],pb);return e.box([-.05,2.9,0],[1.6,.12,1.7],pb),e.cylinder([.4,2.95,0],[.4,3.12,0],.08,[`#ff9d2e`,.8],12),e.build()}(),body:t},...this.#e.map(({model:e})=>e)]}get tool(){return[]}moveTool(){this.#t()}work(){this.#t()}park(){this.#t()}#t(){for(let{model:e,side:t}of this.#e)e.rotation=iy(-this.travelled[t]/Y.radius)}},pb=[`#e0702a`,.35],mb=[`#33363a`,.2],hb=[`#9b9fa3`,.7],gb=[`#22323c`,1],_b=[`#fff3c8`,.9],vb=[`#8d959b`,.25],yb=[`#a3aaaf`,.25],bb=[`#4a5056`,.25],xb=[`#c3c8ca`,.3],Sb=[`#141c22`,1],Cb=[`#e8e8e2`,.2],wb=[`#a8322b`,.2],Tb=[`#d5d8d8`,.35],Eb=.03;function e8(e,[t,,n],r){let i=e=>e*t,a=e=>e*n,o=(t,n)=>{let o=([e,t,n,o])=>[[i(t),r+e,a(o)],[i(t),r+e,-a(o)],[i(n),r+e,-a(o)],[i(n),r+e,a(o)]];for(let r=0;r+1<t.length;r++){let[i,a]=[o(t[r]),o(t[r+1])];for(let t=0;t<4;t++){let r=(t+1)%4;e.face([i[t],i[r],a[r],a[t]],n)}}e.face(o(t.at(-1)),n)},s=([t,n,o],s,c)=>e.box([i(t),r+n,a(o)],s,c);n8(e,[i(.62),r+.3,0],1.25,wb),o([[.2,.66,.575,.27],[.75,.655,.58,.24],[1.15,.625,.59,.13]],yb),e.cylinder([i(.63),r+.75,0],[i(.76),r+1.1,0],.075,bb,10),s([.46,.2,0],[1.9,.4,1.9],vb);for(let t of[-1.5,-.5,.5,1.5])for(let n of[-1,0,1]){let a=[i(.46)+t*.44,r+.41,n*.56];e.box(a,[.34,.05,.44],bb)}o([[0,.37,-.1,.8],[1.25,.34,-.09,.77]],vb),o([[1.25,.32,-.05,.74],[2.15,.285,-.04,.64]],vb),o([[1.62,.306,.05,.705],[1.9,.297,.05,.675]],Sb),o([[2.15,.24,-.02,.56],[3.9,.17,.03,.34],[4.35,.15,.045,.24]],yb),function(e,t,n,r,i,a){let o=([e,t],n)=>e+(t-e)*n,[s,c,l]=[.3,.85,.02],u=e=>i+a*e,d=(e,t,n,i)=>[o(e,n)+t*l,u(n),i*o(r,n)*.62],f=(e,i,a)=>{let[s,c]=[o(t,i),o(n,i)];return[(s+c)/2+a*(s-c)*.62/2,u(i),e*(o(r,i)+l)]},p=(t,n)=>{let r=[t(s,1),t(s,-1),t(c,-1),t(c,1)];e.face(n?r.reverse():r,xb)};p((e,n)=>d(t,1,e,n),!1),p((e,t)=>d(n,-1,e,t),!0),p((e,t)=>f(1,e,t),!0),p((e,t)=>f(-1,e,t),!1)}(e,[i(.24),i(.17)],[i(-.02),i(.03)],[a(.56),a(.34)],r+2.15,1.75),o([[4.35,.125,.07,.13],[5.6,.108,.085,.06]],vb),((t,n,o,s,c,l)=>e.cylinder([i(t),r+o,a(n)],[i(t),r+s,a(n)],c,l,12))(.097,0,5.6,7.1,.05,bb);for(let[e,t]of[[4.95,2.1],[5.5,1.5],[6.3,.8]])s([.097,e,0],[.09,.07,t],bb);for(let t of[-1,1])r8(e,[i(0),r+2.5,t*a(.46)],.27,Tb),r8(e,[i(.3),r+1.42,t*a(.66)],.19,Tb),r8(e,[i(-.27),r+1.95,t*a(.42)],.24,Tb);o([[0,-.1,-.24,.6],[.75,-.1,-.24,.57]],vb),o([[.75,-.13,-.235,.42],[2.3,-.145,-.215,.28]],yb),o([[2.3,-.15,-.21,.24],[2.5,-.155,-.207,.2]],bb),o([[0,-.24,-.55,.9],[1.6,-.26,-.545,.8]],vb),e.box([i(-.549),r+.72,0],[.12,1.3,a(1.05)],bb),o([[1.6,-.3,-.38,.35],[2.5,-.315,-.365,.22]],yb),e.box([i(-.34),r+2.68,0],[.12,.36,1.3],bb),o([[1.6,-.45,-.52,.24],[2.1,-.46,-.51,.16]],yb),e.cylinder([i(-.5),r+1.95,0],[i(-.56),r+2.1,0],.05,bb,8),t8(e,[i(-.96),i(-.57)],a(.6),r+.22)}function t8(e,[t,n],r,i){let[a,o]=[(t+n)/2,n-t];e.box([a,i-.11,0],[o+.3,.2,2*r+.3],bb);for(let t of[-1,1])e.box([a,i,t*r],[o,Eb,.09],Cb),e.box([a+t*o/2,i,0],[.09,Eb,2*r],Cb);e.box([a,i,0],[o,Eb,.09],Cb),n8(e,[a,i,0],r*.75,Cb)}function n8(e,[t,n,r],i,a){let o=(e,i)=>{let a=e/28*2*Math.PI;return[t+i*Math.cos(a),n+Eb,r-i*Math.sin(a)]};for(let t=0;t<28;t++){let n=i-.09;e.face([o(t,n),o(t,i),o(t+1,i),o(t+1,n)],a)}}function r8(e,[t,n,r],i,a){let[o,s]=[12,7],c=(e,t)=>{let n=(e/s-.5)*Math.PI,r=t/o*2*Math.PI;return[Math.cos(n)*Math.cos(r),Math.sin(n),-Math.cos(n)*Math.sin(r)]},l=e=>[t+e[0]*i,n+e[1]*i,r+e[2]*i];for(let t=0;t<s;t++)for(let n=0;n<o;n++){let r=[c(t,n),c(t,n+1),c(t+1,n+1),c(t+1,n)];e.face(r.map(l),a,r)}}var i8=[`#6b4a30`,.15],a8=[`#7d2a20`,.2],o8=[`#e9e6dc`,.3],s8=[`#a5835c`,.12],c8=[`#59625f`,.2],l8=[`#ece9e0`,.35],u8=[`#1d2b34`,1],d8=[`#a4a8a5`,.3],f8=[`#cb8a24`,.35],p8=[`#1f2123`,.2],m8=[`#3c4043`,.5],h8=[`#d8492a`,.3],g8=[[`#a8442f`,.2],[`#2d6489`,.2],[`#c28a2c`,.2],[`#3f7a5b`,.2],[`#bcb9ae`,.2],[`#7a4a77`,.2]],_8={below:[`#5c2723`,.2],line:[`#23272a`,.3],deck:[`#565d62`,.15]},v8=30,y8=.2,b8=.07;function x8(e,[t,n,r],i){let[a,o]=[-.44,.52],s=Math.max(...i),c=Math.max(Math.round(1.2*r/1.25),3),[l,u,d]=[(o-a)*t/i.length,.48*n/s,1.2*r/c];i.forEach((n,i)=>{let o=a*t+(i+.5)*l;for(let t=0;t<n;t++)for(let n=0;n<c;n++){let a=g8[(i*5+n*2+t*7+i*n%3)%6],s=(n+.5)*d-.6*r,c=(t+.5)*u;e.box([o,c,s],[l*.95,u*.96,d*.95],a)}})}function S8(e,t){let n=u1((t+1)/1.2),[r,i]=[u1(e),u1(-e)];return(1-r*r*R(1,r,.4)-.18*i*i)*R(R(.4,1,1-(1-n)**2),R(.1,1,n),r)}function C8(e){let[t,n]=[60,40],r=(e+1)/n,i=0;for(let e=0;e<t;e++)for(let a=0;a<n;a++){let n=-1+(a+.5)*r,o=2*(e+.5)/t-1;i+=S8(o/R(.8,1,u1((n+1)/1.2)),n)}return i*r/(2*t)}var w8=e=>.02+.3*Math.max(e,0)**2+.08*Math.max(-e,0)**2;function T8(e,[t,n,r],i,a,o){let{paint:s,below:c,line:l,rail:u}=o,d=(e,i,a,o=0)=>[e*t*R(.8,1,u1((i+1)/1.2)),i*n,a*Math.max(r*S8(e,i)-o,0)],f=(t,n,r,i,a,o)=>e.face(a?[i,r,n,t]:[t,n,r,i],o),p=i+.12,m=b8*r,h=e=>{let t=w8(e)+y8,n=[-1,-.88,-.74].filter(e=>e<i-.04),r=[.33,.66].map(e=>R(p,t-.07,e));return[...n,i,p,...r,t-.07,t]},g=h(0).indexOf(i),_=(e,t)=>e<g?c:e===g?l:e===t-2?u:s;for(let e=0;e<v8;e++){let[t,r]=[e,e+1].map(e=>1-2*(1-e/v8)**1.25),[i,l]=[h(t),h(r)];for(let e of[1,-1]){let p=e<0;for(let n=0;n+1<i.length;n++)f(d(t,i[n],e),d(r,l[n],e),d(r,l[n+1],e),d(t,i[n+1],e),p,_(n,i.length));let[h,g]=[i.at(-1),l.at(-1)],[v,y]=[w8(t)-a,w8(r)-a];f(d(t,h,e),d(r,g,e),d(r,g,e,m),d(t,h,e,m),p,u);let b=(t,r)=>{let[i,,a]=d(t,Math.max(r,w8(t)),e,m);return[i,r*n,a]};f(b(t,h),b(r,g),b(r,y),b(t,v),p,s);let x=(e,t)=>[d(e,t,0)[0],t*n,0];f(b(t,v),b(r,y),x(r,y),x(t,v),p,o.deck),f(d(r,-1,e),d(t,-1,e),x(t,-1),x(r,-1),p,c)}}let v=h(-1);for(let t=0;t+1<v.length;t++){let[n,r]=[v[t],v[t+1]],i=_(t,v.length);e.face([d(-1,n,-1),d(-1,n,1),d(-1,r,1),d(-1,r,-1)],i)}let y=v.at(-1),b=w8(-1)-a,x=r*S8(-1,y)-.02;e.box([-t+m/2,(y+b)/2*n,0],[m,(y-b)*n-.01,2*x],s)}var E8=[`#2f5d50`,.3],ex=[`#24493f`,.3],tx=[`#5b5f63`,.3],nx=[`#e0ab2d`,.3];function rx([e,t,n],r,i){let a=new B,[o,s,c]=[e/2,t/2,n/2];a.box([0,-s+r/2,0],[e,r,n],tx);for(let l of[-1,1]){a.box([l*(o-r/2),0,0],[r,t,n],E8),a.box([0,0,l*(c-r/2)],[e,t,r],E8),a.box([0,-s*.62,l*(c+.02)],[e+.04,t*.36,.05],a8);for(let e=-o+.5;e<o;e+=1)a.box([e,.12*s,l*(c+.05)],[.16,t*.74,.12],ex);a.box([l*(o-r/2),s+.05,0],[r+.14,.12,n+.16],nx),a.box([0,s+.05,l*(c-r/2)],[e+.14,.12,r+.14],nx);for(let e of[-o+.8,-o*.4,o*.2,o-.8]){let t=l*(c-r/2);a.cylinder([e,s,t],[e,s+.45,t],.13,m8,10)}for(let e of[i.x-i.length/2+.2,i.x+i.length/2-.2]){let t=l*(c-r/2);a.cylinder([e,s,t],[e,i.from,t],.1,l8,8)}}let l=(i.from+i.to)/2,u=i.to-i.from;return a.box([i.x,i.from,0],[i.length+.6,.16,n],m8),a.box([i.x,l,0],[i.length,u,n*.55],l8),a.box([i.x,l+.3,0],[i.length+.05,.8,n*.48],u8),a.box([i.x,l+.3,0],[i.length-.5,.8,n*.55+.05],u8),a.box([i.x,i.to+.07,0],[i.length+.5,.16,n*.62],E8),a.cylinder([i.x-.6,i.to,1],[i.x-.6,i.to+1.2,1],.18,m8,12),a.cylinder([i.x,i.to,-.8],[i.x,i.to+1.8,-.8],.05,l8,6),a.build()}var ix=1.7,ax=2.75;x0.topsoil,x0.sand,x0.gravel;var ox=(e,t,[n,r],i,a)=>a*d1(1,.1,Math.hypot(e-n,t-r)/i),sx=[{material:`sand`,min:[-123,4],max:[-50,54],relief:(e,t)=>.55+.75*z(e+.4*t,t*.6,15)+.1*z(e,t,4)},{material:`topsoil`,min:[-36,4],max:[36,54],relief:(e,t)=>ox(e,t,[-22,42],8,1.7)+ox(e,t,[-4,44],7,1.4)+ox(e,t,[13,42],8,1.7)+(e>2&&e<32&&t>10&&t<20?.16+.16*Math.sin(e*1.5):0)},{material:`gravel`,min:[50,4],max:[123,54],relief:(e,t)=>ox(e,t,[70,40],9,1.8)+ox(e,t,[88,43],8,1.5)+ox(e,t,[106,39],9,1.8)+.08*z(e,t,6)},{material:`clay`,min:[-123,70],max:[-89,120],relief:(e,t)=>.3*z(e,t,12)+ox(e,t,[-106,106],10,1.5)},{material:`mud`,min:[-84,70],max:[-50,120],relief:(e,t)=>-.25+.12*z(e,t,7)},{material:`snow`,min:[-36,70],max:[36,120],relief:(e,t)=>.2*z(e,t,10)+ox(e,t,[6,100],20,1.75)}],cx={x:87,z:95,width:27,depth:17},lx={min:[-14,-42],max:[62,-27]};function ux(e,t,[n,r],[i,a]){let[o,s]=[i-n,a-r],c=Math.min(Math.max(((e-n)*o+(t-r)*s)/(o*o+s*s),0),1);return Math.hypot(e-n-o*c,t-r-s*c)}function dx(e,t,[n,r],[i,a],o){let s=Math.abs(e-n)-i+o,c=Math.abs(t-r)-a+o;return Math.hypot(Math.max(s,0),Math.max(c,0))+Math.min(Math.max(s,c),0)-o}var fx={center:[0,62],half:[130,66],corner:24,width:8},px=[{from:[-130,62],to:[130,62],width:7},{from:[-43,-4],to:[-43,128],width:7},{from:[43,-4],to:[43,128],width:7},{from:[24,-4],to:[24,-30],width:9},{from:[-95,-4],to:[-95,-9.5],width:7}],mx=(e,t)=>function(e){let[t,n]=[.06,.45];return e>t+n?e:t+n*Math.exp((e-t-n)/n)}(function(e,t){let n=function(e,t){let n=6*z(e,t,46)+2*z(e,t,15),r=n-dx(e,t,[0,60],[172,95],60),i=Math.hypot(e+95,(t+47)*1.05)-35+.3*n,a=13-Math.hypot((e-120)*.6,t+112)+.5*n;return Math.max(Math.min(r,i),a)}(e,t),r=ix+n*.085;n>0&&(r=R(ix,ax+.25*z(e,t,70),d1(-4,15,n)));let i=d1(1,7,function(e,t){let n=Math.abs(dx(e,t,fx.center,fx.half,fx.corner))-fx.width/2,r=f1(e,t,[lx.min[0],lx.min[1]-.8],lx.max),i=Math.min(n,r);for(let{from:n,to:r,width:a}of px)i=Math.min(i,ux(e,t,n,r)-a/2);return i}(e,t)),a=function(e,t){return sx.find(({min:n,max:r})=>e>n[0]&&e<r[0]&&t>n[1]&&t<r[1])}(e,t);if(a){let n=-f1(e,t,a.min,a.max);r+=a.relief(e,t)*d1(0,5,n)*i}else n>14&&(r+=.12*z(e,t,9)*i);if(Math.abs(e-cx.x)<45&&Math.abs(t-cx.z)<30&&(r=Math.min(r,Math.max(1.5999999999999999+((Math.hypot((e-cx.x)/cx.width,(t-cx.z)/cx.depth)-1)*cx.depth+.8*z(e,t,9))*.3,-2))),t<5&&e>lx.min[0]-12&&e<lx.max[0]+12){let n=f1(e,t,lx.min,lx.max);if(n<=.01)return ax;if(t<lx.min[1]){let t=Math.max(lx.min[0]-e,e-lx.max[0],0);return Math.min(r,t*.4)}r=R(ax,r,d1(0,9,n))}return r}(e,t)),hx={dinghy:{size:[5.2,2.3,2.3],draught:.5,berth:[4,-44.4],machinery:{thrust:17e3,propellers:1,propellerRadius:.35,rudderArea:0,keelArea:.25},aft:.09,look:{model:`dinghy`,paint:`#a5402d`}},workboat:{size:[8.6,3.4,3.3],draught:.8,berth:[-7,-45],machinery:{thrust:48e3,propellers:1,propellerRadius:.45,rudderArea:.9,keelArea:1.2},aft:.17,look:{model:`workboat`,paint:`#1f4e6b`}},freighter:{size:[15,3.8,4.8],draught:1.05,berth:[0,-57],machinery:{thrust:13e4,propellers:1,propellerRadius:.6,rudderArea:1.8,keelArea:3},aft:.15,look:{model:`freighter`,paint:`#2b3a42`}},container:{size:[27,5,7.6],draught:1.15,berth:[34,-72],machinery:{thrust:16e4,propellers:2,propellerRadius:.75,rudderArea:4,keelArea:6},aft:.3,look:{model:`freighter`,paint:`#27496d`,bays:[3,4,4,3,4,3,2]}},frigate:{size:[36,5,5.6],draught:1.1,berth:[-60,-100],machinery:{thrust:56e4,propellers:2,propellerRadius:.75,rudderArea:4,keelArea:6},aft:.3,look:{model:`freighter`,paint:`#7f878d`,isFrigate:!0}},hopper:{size:[20,2.1,6.4],draught:.5,berth:[48,-45.7],machinery:{thrust:13e4,propellers:1,propellerRadius:.65,rudderArea:2.5,keelArea:4},aft:0,look:`hopper`}},gx=.42,_x=.42,vx={x:-8.2,from:2.6,to:4.7,length:2.2},yx={dinghy:.3,workboat:.36,freighter:.41},bx={stiffness:4,damping:1.4,turning:1.2,turnDamping:1.6},xx={stiffness:6.5,damping:1.5},Sx=.16,Cx=.3,wx=.95,Tx=1/60,Ex=.7,e5=1.5,t5=.4,n5=2,r5=50,i5=9.81,a5=1e3,o5=20,s5=.4,c5={level:ix,ground:mx},l5=class{type;collider;model;min;max;walls;moored=!0;#e;#t;#n;#r;#i;#a;#o=[0,0,0];#s=0;#c;#l=0;#u=0;#d=0;#f=0;#p=0;#m=[0,0];#h=0;#g=[0,0];#_=Tx;constructor(e,t=c5){this.type=e,this.#i=t.ground;let{size:n,draught:r,berth:i,look:a}=e,[o,s,c]=n;this.#r=[i[0],t.level-r+s/2,i[1]];let l=a===`hopper`,u=l?r/s:C8(2*r/s-1),d=l?1:yx[a.model],f=a5*u/d;this.#e=f;let p={position:this.#r,rotation:[0,0,0,1],size:n,density:f,visible:!1,steady:l,keelGap:l?0:Math.max(r-gx,0)};this.collider=l?{...p,shape:`box`,hollow:!0}:{...p,shape:`boat`,model:a.model},this.model={body:this.collider,mesh:l?rx(n,_x,vx):function(e){let{model:t,size:n,waterline:r,bays:i}=e,a=new B,[o,s,c]=[n[0]/2,n[1]/2,n[2]/2],l=t===`dinghy`?.35:0,u=[e.paint,.4];if(e.isFrigate)return T8(a,[o,s,c],r,l,{..._8,paint:u,rail:u}),e8(a,[o,s,c],w8(0)*s),a.build();T8(a,[o,s,c],r,l,{paint:u,below:a8,line:o8,rail:i8,deck:i?c8:s8});let d=([e,t,n],[r,i,l],u)=>a.box([e*o,t*s,n*c],[2*r*o,2*i*s,2*l*c],u),f=(e,t,n,r,i)=>a.cylinder([e*o,t*s,0],[e*o,n*s,0],r,i,14);if(t===`dinghy`)d([.3,.06,0],[.07,.035,.8],s8),d([-.3,.06,0],[.07,.035,.84],s8),d([-.89,.42,0],[.08,.22,.15],m8),d([-.7,.42,0],[.14,.025,.02],m8);else if(t===`workboat`){d([-.3,.42,0],[.25,.46,.48],l8);for(let e of[-.44,-.3,-.16])d([e,.58,0],[.052,.14,.487],u8);for(let e of[-.3,0,.3])d([-.3,.58,e],[.254,.14,.12],u8);d([-.28,.92,0],[.32,.045,.58],d8),d([.32,.12,0],[.11,.12,.26],d8),f(-.68,.03,.68,.2*c,f8),f(-.68,.68,.87,.2*c,p8),f(-.34,.92,1.88,.045*s,m8),d([-.34,1.55,0],[.012,.03,.36],m8);for(let e of[-1,1]){let t=t=>[-.5*o,.25*s,e*(.48*c+t)];a.cylinder(t(0),t(.1),.19*s,h8,20),a.cylinder(t(0),t(.11),.09*s,l8,16)}}else{x8(a,[o,s,c],i??[2,2,1,2]),d([-.7,.42,0],[.15,.46,.56],l8);let e=i!==void 0,t=e?[.28,.5,.72]:[.68];for(let n of t){let t=e?.055:.1;for(let e of[-.42,-.21,0,.21,.42])d([-.7,n,e],[.153,t,.075],u8);for(let e of[-.8,-.7,-.6])d([e,n,0],[.036,t,.567],u8)}d([-.69,.91,0],[.17,.04,.78],d8),f(-.76,.9,1.16,.15*c,f8),f(-.76,1.16,1.28,.15*c,p8),f(-.6,.9,1.5,.03*s,m8),d([-.6,1.4,0],[.01,.03,.28],m8),f(.8,.1,.9,.03*s,m8)}return a.build()}({...a,size:n,waterline:2*r/s-1})},this.#a=i0(this.collider,e.machinery,{reach:[o/2,c/2],bottom:-s/2,waterline:r-s/2}),this.#t=f*o*s*c*d,this.#n=this.#t*(o**2+c**2)/12,this.#c=this.#r,this.max=[o/2,s/2,c/2],this.min=[-o/2,-s/2,-c/2],this.walls=l?u5(this.max):[{min:this.min,max:this.max}]}get#v(){return this.collider.rotation}get heading(){let[e,,t]=I(this.#v,[1,0,0]);return Math.atan2(-t,e)}get speed(){return Math.hypot(this.#o[0],this.#o[2])}get cargo(){return this.#p}get reach(){let[e,t]=[Math.abs(Math.cos(this.heading)),Math.abs(Math.sin(this.heading))],[n,,r]=this.max;return[e*n+t*r,t*n+e*r]}get mass(){return this.#t}toLocal(e){let[t,n,r]=this.collider.position,[i,a,o,s]=this.#v;return I([-i,-a,-o,s],[e[0]-t,e[1]-n,e[2]-r])}get isLoaded(){return this.#p>r5}hold(e){e!==(this.collider.density===void 0)&&(this.collider.density=e?void 0:this.#e,this.collider.position=[...this.collider.position],this.#o=[0,0,0])}get position(){return this.collider.position}reset(){this.collider.density=this.#e,this.collider.position=this.#c=this.#r,this.collider.rotation=[0,0,0,1],this.collider.force=this.collider.torque=[0,0,0],this.#o=[0,0,0],this.#g=[0,0],this.#s=this.#l=this.#u=this.#d=0,this.#p=this.#f=0,this.#y(0,0),this.moored=!0}update({throttle:e,rudder:t},n,r){if(r<=0)return;let i=1-Math.exp(-r/t5);this.#u+=(e-this.#u)*i,this.#d+=(t-this.#d)*i,this.#b(n,r),this.#x(r);let{berth:a,aft:o,look:s}=this.type,{heading:c}=this,[l,,u]=this.collider.position,d=e!==0||t!==0;if(this.#f=d?0:this.#f+r,d)this.moored=!1;else if(this.#f>e5){let e=Math.hypot(l-a[0],u-a[1]);this.moored||=e<2&&Math.abs(c)<.35}let f=Math.min(Tx/this.#_,1),p=this.#t+this.#p,m=this.#n*(p/this.#t),[h,,g]=this.#o,_=[0,0,0],v=0,y=[Math.cos(c),-Math.sin(c)];if(this.moored){let e=bx.stiffness*f**2,t=bx.damping*f;_[0]=((a[0]-l)*e-h*t)*p,_[2]=((a[1]-u)*e-g*t)*p,v=-c*bx.turning*f**2-this.#s*bx.turnDamping*f,this.#y(0,0)}else{let e=this.#u<0,t=Math.max(1-this.#g[+!e],0);this.#y(this.#u*t*(e?Ex:1),this.#d)}let b=[0,v*m,0],x=o*i5*this.#t;if(b[0]-=y[1]*x,b[2]+=y[0]*x,s===`hopper`){let e=Sx*Math.min(Math.max(y[0]*h+y[1]*g,0),4)**2*this.#t;_[1]+=e,b[0]-=y[1]*this.max[0]*e,b[2]+=y[0]*this.max[0]*e}this.#S(_,b,f),this.collider.force=_,this.collider.torque=b}get motion(){return this.#m}follow([e=0,t=0],n,r){r<=0||(this.moored=!1,this.#u=e,this.#d=t,this.#y(e,t),this.#b(n,r),this.#x(r))}#y(e,t){this.#m=[e,t],this.#a.set(e,t)}#b(e,t){let n=Math.max(e/i5,0);this.#p+=(n-this.#p)*(1-Math.exp(-t/n5))}#x(e){let{position:t}=this.collider,{heading:n}=this;if(this.#_+=(e-this.#_)*.1,this.#h+=e,t===this.#c&&this.#h<s5)return;let r=this.#h;this.#h=0;let i=[0,1,2].map(e=>t[e]-this.#c[e]),a=Math.atan2(Math.sin(n-this.#l),Math.cos(n-this.#l));if(this.#c=t,this.#l=n,Math.hypot(...i)>o5*r)return;let o=1-Math.exp(-r/.15);this.#o=this.#o.map((e,t)=>e+(i[t]/r-e)*o),this.#s+=(a/r-this.#s)*o}#S(e,t,n){let[r,i,a]=this.collider.position,[o,,s]=this.max,c=this.collider.shape===`box`;this.#g=[0,0];for(let l of[-1,-.4,.4,1]){let u=c?1:l===1?.1:.7;for(let d of[-1,1]){let f=c?1:.92,p=[l*o*f,this.min[1],d*s*u],m=I(this.#v,p),[h,g]=[r+m[0],a+m[2]],_=Math.min(this.#i(h,g)-i-m[1],1);if(_<=0)continue;let v=l<0?0:1;this.#g[v]=Math.max(this.#g[v],_/Cx);let y=(this.#i(h+.8,g)-this.#i(h-.8,g))/1.6,b=(this.#i(h,g+.8)-this.#i(h,g-.8))/1.6,x=Math.hypot(y,b)>wx,S=Math.hypot(y,+!x,b),C=[-y/S,x?0:1/S,-b/S],[w,ee,T]=this.#o,te=w*C[0]+ee*C[1]+T*C[2],ne=_*xx.stiffness*n**2,E=Math.max(ne-te*xx.damping*n/2,0)*this.#t,re=x?0:xx.damping*n*this.#t/4,D=[C[0]*E-w*re,C[1]*E,C[2]*E-T*re];for(let t of[0,1,2])e[t]+=D[t];t[0]+=m[1]*D[2]-m[2]*D[1],t[1]+=m[2]*D[0]-m[0]*D[2],t[2]+=m[0]*D[1]-m[1]*D[0]}}}};function u5([e,t,n]){let{x:r,length:i,from:a,to:o}=vx;return[{min:[-e,-t,-n],max:[e,-t+_x,n]},{min:[-e,-t,-n],max:[-e+_x,t,n]},{min:[e-_x,-t,-n],max:[e,t,n]},{min:[-e,-t,-n],max:[e,t,-n+_x]},{min:[-e,-t,n-_x],max:[e,t,n]},{min:[r-i/2,a,-n],max:[r+i/2,o,n]}]}var X={width:56,height:7.5,depth:34},d5=3.45,f5=.35,p5=1.3,m5={x:7.5,z:0,width:18.5,depth:14},h5={min:[-16,3.6],max:[-2.5,9.2]},g5=1.8,_5=.5,v5=.13;function y5(e,t){let[n,r]=[(e-m5.x)/m5.width,(t-m5.z)/m5.depth];return(Math.hypot(n,r)-1)*m5.depth+.9*z(e,t,9)}var b5=(e,t)=>f1(e,t,h5.min,h5.max)<1.4&&y5(e,t)<2;function x5(e,t){let n=y5(e,t),r=.07*z(e,t,5)*d1(1,4,n),i=n>0?Math.min(3+n*v5,d5)+r:R(f5,3,Math.exp(n*_5/2.65)),a=d5-Math.max(f1(e,t,h5.min,h5.max),0)*g5;return Math.max(i,a)}function S5(e,t){let n=b5(e,t)?1:d1(-2.5,0,y5(e,t)),r=n>0?Math.max(p5*n,.5):0;return{height:x5(e,t)-r,material:r>0?E5(e,t):`lakeBed`}}var C5=(e,[t,n],r,i)=>({material:e,base:(e,t)=>x5(e,t)+.002,height:(e,a)=>{let o=Math.hypot(e-t,a-n)/r;return x5(e,a)+i*(1-o-.15*Math.max(1-o*4,0))}}),w5=(e,t)=>t>9.5&&e<-16,T5=(e,t)=>Math.hypot(e+10.5,(t+12.5)*1.1)<3.6;function E5(e,t){return b5(e,t)?`packed`:T5(e,t)?`mud`:y5(e,t)<4.5+.6*z(e,t,4)?`sand`:w5(e,t)?`clay`:`topsoil`}var e7=e=>({material:e,height:(t,n)=>E5(t,n)===e?x5(t,n):0}),t7={topsoil:{...a0.topsoil,cohesion:3e3,dampCohesion:3e3,brittleness:14,healing:.2},sand:{...a0.sand,dampCohesion:700},clay:{...a0.subsoil,cohesion:4500,dampCohesion:4500},mud:a0.mud,gravel:a0.gravel,lakeBed:{...a0.sand,color:`#977f58`},packed:{base:`dirt`,color:`#77695a`,friction:45,cohesion:6e4,dampCohesion:6e4,brittleness:0,grainSize:.03}},n7=[`packed`,`mud`,`sand`,`clay`,`topsoil`],r7=[...n7.map(e7),C5(`gravel`,[-22.5,-13],3.2,1.9),C5(`sand`,[-14.5,-5],3,1.6),C5(`topsoil`,[-23,3],2.8,1.5)],i7={excavator:[-8,6.4],truck:[-15.5,1.2],bulldozer:[-22,-4.5],loader:[-21,7.2],roller:[-20.5,-8.8]},a7={barge:[-3.8,1.2],workboat:[5,-6],dinghy:[-1,-3.4]},o7=([e,t])=>[e,x5(e,t),t],s7={min:[-X.width/2,0,-X.depth/2],max:[X.width/2,3.3,X.depth/2]},c7=X.width*X.depth*3.3,l7=.25,u7=.02,[d7,f7]=[X.width/l7,X.depth/l7],p7=d7*f7,m7=.45,h7=.1,g7=Object.keys(t7),_7=e=>[(e%d7+.5)*l7-X.width/2,(Math.floor(e/d7)+.5)*l7-X.depth/2];function v7({positions:e,materials:t,names:n}){let r=Array.from({length:p7},()=>[]);for(let n=0;n<t.length;n++){let t=Math.floor((e[n*3]+X.width/2)/l7),i=Math.floor((e[n*3+2]+X.depth/2)/l7);t<0||t>=d7||i<0||i>=f7||r[i*d7+t].push(n)}let i=t=>e[t*3+1],a=n.map(e=>g7.indexOf(e)),o=r.map((e,t)=>{let{height:n}=S5(..._7(t)),r=null;e.sort((e,t)=>i(e)-i(t));for(let t of e){if(i(t)-n>m7)break;n=i(t),r=t}return{change:n-x5(..._7(t)),highest:r}}),s=o.filter(({highest:e})=>e!==null).map(({change:e})=>e),c=s.sort((e,t)=>e-t)[Math.floor(s.length/2)]??0,l=new Int8Array(p7),u=new Uint8Array(p7);return o.forEach(({change:e,highest:n},r)=>{u[r]=Math.max(g7.indexOf(E5(..._7(r))),0);let i=n===null?e:e-Math.max(Math.min(c,0),-.1);if(Math.abs(i)<h7)return;l[r]=Math.max(Math.min(Math.round(i/u7),127),-127);let o=n===null?-1:a[t[n]]??-1;o!==-1&&(u[r]=o)}),{rise:l,top:u}}var y7={layers:r7,isWet:()=>!0};function b7({rise:e,top:t}){let n=(e,t)=>{let n=Math.floor((e+X.width/2)/l7),r=Math.floor((t+X.depth/2)/l7),i=(e,t)=>Math.min(Math.max(e,0),t-1);return i(r,f7)*d7+i(n,d7)},r=(t,n)=>{let[r,i]=[(t+X.width/2)/l7-.5,(n+X.depth/2)/l7-.5],[a,o]=[Math.floor(r),Math.floor(i)],s=0;for(let[t,n]of[[0,0],[1,0],[0,1],[1,1]]){let c=Math.abs(1-t-(r-a))*Math.abs(1-n-(i-o)),[l,u]=[Math.max(Math.min(a+t,d7-1),0),Math.max(Math.min(o+n,f7-1),0)];s+=e[u*d7+l]*c}return s*u7},i=n7.map(e=>({material:e,height:(t,n)=>E5(t,n)===e?x5(t,n)+Math.min(r(t,n),0):0})),a=g7.filter((n,r)=>t.some((t,n)=>t===r&&e[n]>0)).map(e=>({material:e,base:(e,t)=>x5(e,t)+.002,height:(i,a)=>g7[t[n(i,a)]]===e?x5(i,a)+r(i,a):0})),o=function(e,t){let n=new Uint8Array(p7),r=[e];for(n[e]=1;r.length>0;){let e=r.pop(),i=e%d7,a=[e-d7,e+d7];i>0&&a.push(e-1),i<d7-1&&a.push(e+1);for(let e of a)e<0||e>=p7||n[e]===1||!t(e)||(n[e]=1,r.push(e))}return n}(n(m5.x,m5.z),t=>{let[n,r]=_7(t);return x5(n,r)+e[t]*u7<3});return{layers:[...i,...a],isWet:(e,t)=>o[n(e,t)]===1}}async function x7({rise:e,top:t}){let n=new Uint8Array(2*p7);n.set(new Uint8Array(e.buffer,e.byteOffset,p7)),n.set(t,p7);let r=new Blob([n]).stream().pipeThrough(new CompressionStream(`deflate-raw`));return new Uint8Array(await new Response(r).arrayBuffer())}async function S7(e){let t=new Blob([new Uint8Array(e)]).stream().pipeThrough(new DecompressionStream(`deflate-raw`)).getReader(),n=new Uint8Array(2*p7),r=0;try{for(;;){let{done:e,value:i}=await t.read();if(e)break;if(r+i.length>n.length)return await t.cancel(),null;n.set(i,r),r+=i.length}}catch{return null}let i=n.subarray(p7);return r!==n.length||i.some(e=>e>=g7.length)?null:{rise:new Int8Array(n.buffer,0,p7),top:i}}var C7={low:.25,medium:.21,high:.18,ultra:.155},w7=4,T7=.16,E7=.17,e9={ground:y7,states:new Map};function t9(e,t=C7[e],{ground:n,states:r}=e9){let i={level:3,ground:x5},a=new _v({berth:a7.barge,seaLevel:3,ground:x5}),o=new l5({...hx.dinghy,berth:a7.dinghy},i),s=new l5({...hx.workboat,berth:a7.workboat},i),c=new x3(o7(i7.truck)),l=new f6(o7(i7.bulldozer)),u=new ib(o7(i7.loader)),d=new fb(o7(i7.roller)),f=new e1(o7(i7.excavator),[a,c],1.6),p=new sy({excavator:f,looks:new C4(f),truck:c,bulldozer:l,loader:u,roller:d}),m={barge:a,dinghy:o,workboat:s};for(let[e,t]of r)C2({land:p,boats:m},e,t);let h=new C6(p),g=e===`low`,_={materials:t7,material:`topsoil`,fill:n.layers,ground:S5,maxFill:T7,dryingTime:1/0,erosionSpeed:1.2,performance:{preset:g?`fast`:`balanced`,stepHeight:`fill`,firmness:3,sleepSpeed:.1,halfSurface:e!==`ultra`},colliders:p.colliders,models:[...p.models,...Object.values(m).map(e=>e.model)]},v=d4(_),y=e=>!n.isWet(e[0],e[2])||h.covers(e)||Object.values(m).some(t=>t.toLocal(e).every((e,n)=>e>t.min[n]&&e<t.max[n]));return{water:{tank:X,fill:[s7],particles:c7*w7/t**3,maxFill:E7,interaction:{stir:!1},appearance:{waterColor:`#4aa3b4`,clarity:5,foam:.7,foamSpeed:2,floorColor:`#8d7a5c`},performance:{preset:g?`speed`:`balanced`,maxWaterDepth:3.4,surfaceScale:e===`ultra`?1:g?.5:.75,causticsInterval:3,maxFoam:g?2**15:2**17,targetFps:45,minPixelRatio:.6},colliders:[a.collider,o.collider,s.collider,...h.colliders],extensions:[n9(v,y)]},solids:_,layer:v,isTaken:y,hulks:h,land:p,boats:m}}var n9=(e,t)=>({attach:n=>{let r=e.attach(n),i=(e,n,i)=>r.occupies(e,n,i)||t([e,n,i]);return{...r,occupies:i}}}),r9={azimuth:24,elevation:30,zoom:1.12},i9=[-1,1.5,0],a9={excavator:3.2,truck:2.8,bulldozer:3,loader:3,roller:3.2,barge:2.4,dinghy:3,workboat:2.4},o9=28,s9=1.5,c9=2e4,l9={throttle:0,rudder:0};(function(e){uy.en={...uy.en,...e.en},uy.es={...uy.es,...e.es}})({en:{title:`Lake: dig, drive and sail`,loading:`Filling the lake…`,overview:`Whole lake`,hint:`All of it is simulated at once. Dig a ditch from the lake and the water follows. Drag to look around, scroll to zoom.`},es:{title:`Lago: excava, conduce y navega`,loading:`Llenando el lago…`,overview:`Todo el lago`,hint:`Se simula todo a la vez. Excava una zanja desde el lago y el agua entrará. Arrastra para mirar y usa la rueda para acercarte.`}}),document.body.insertAdjacentHTML(`beforeend`,`<details class="panel" open>
  <summary><span data-text="settings">Settings</span> · <output data-gauge="fps"></output></summary>
  <dl>
    <dt data-text="drops">Water particles</dt>
    <dd data-gauge="water"></dd>
    <dt data-text="grains">Loose grains</dt>
    <dd data-gauge="grains"></dd>
  </dl>
  <label class="field"
    ><span data-text="detail">Detail</span>
    <select data-setting="detail">
      <option value="low" data-text="low">Low</option>
      <option value="medium" data-text="medium">Medium</option>
      <option value="high" data-text="high">High</option>
      <option value="ultra" data-text="ultra">Ultra</option>
    </select>
  </label>
  <div class="actions">
    <button type="button" data-reset>Start again</button>
    <button type="button" data-language lang="es">Español</button>
  </div>
</details>
<section class="controls operator">
  <div class="room">
    <span role="status" data-room></span>
    <button type="button" data-invite></button>
  </div>
  <label class="field"
    ><span data-text="drive">Drive</span>
    <select data-setting="machine">
      <option value="spectator" data-text="spectator">Just watch</option>
      <optgroup data-label="onLand">
        <option value="excavator" data-text="excavator"></option>
        <option value="truck" data-text="truck"></option>
        <option value="bulldozer" data-text="bulldozer"></option>
        <option value="loader" data-text="loader"></option>
        <option value="roller" data-text="roller"></option>
      </optgroup>
      <optgroup data-label="afloat">
        <option value="barge" data-text="barge"></option>
        <option value="dinghy" data-text="dinghy"></option>
        <option value="workboat" data-text="workboat"></option>
      </optgroup>
    </select>
  </label>
  <label class="field" data-for="spectator"
    ><span data-text="follow">Follow</span>
    <select data-setting="follow">
      <option value="" data-text="overview"></option>
      <option value="excavator" data-text="excavator"></option>
      <option value="truck" data-text="truck"></option>
      <option value="bulldozer" data-text="bulldozer"></option>
      <option value="loader" data-text="loader"></option>
      <option value="roller" data-text="roller"></option>
      <option value="barge" data-text="barge"></option>
      <option value="dinghy" data-text="dinghy"></option>
      <option value="workboat" data-text="workboat"></option>
    </select>
  </label>
  <div class="gauges" aria-live="off">
    <p data-for="excavator loader">
      <span data-text="bucket">Bucket</span> <output data-gauge="bucket">0 t</output>
    </p>
    <p data-for="truck bulldozer loader roller sea">
      <span data-text="speed">Speed</span> <output data-gauge="speed"></output>
    </p>
    <p data-for="truck excavator loader">
      <span data-text="truckCargo">On the truck</span> <output data-gauge="truckCargo">0 t</output>
    </p>
    <p data-for="barge excavator">
      <span data-text="cargo">On the boat</span> <output data-gauge="cargo">0 t</output>
    </p>
  </div>
  <div class="levers" data-for="land sea">
  <div role="group" aria-label="Arm" class="arm" data-for="excavator">
    <button type="button" data-lever="boom+">
      <span data-text="boomUp">Boom up</span><kbd>↑</kbd>
    </button>
    <button type="button" data-lever="boom-">
      <span data-text="boomDown">Boom down</span><kbd>↓</kbd>
    </button>
    <button type="button" data-lever="stick-">
      <span data-text="stickIn">Stick in</span><kbd>F</kbd>
    </button>
    <button type="button" data-lever="stick+">
      <span data-text="stickOut">Stick out</span><kbd>R</kbd>
    </button>
    <button type="button" data-lever="bucket-">
      <span data-text="curl">Curl</span><kbd>Q</kbd>
    </button>
    <button type="button" data-lever="bucket+">
      <span data-text="dump">Dump</span><kbd>E</kbd>
    </button>
    <button type="button" data-lever="swing+">
      <span data-text="swingLeft">Swing left</span><kbd>←</kbd>
    </button>
    <button type="button" data-lever="swing-">
      <span data-text="swingRight">Swing right</span><kbd>→</kbd>
    </button>
  </div>
  <div role="group" aria-label="Bed" class="arm" data-for="truck">
    <button type="button" data-lever="boom+">
      <span data-text="tip">Tip the bed</span><kbd>↑</kbd>
    </button>
    <button type="button" data-lever="boom-">
      <span data-text="lower">Lower the bed</span><kbd>↓</kbd>
    </button>
  </div>
  <div role="group" aria-label="Blade" class="arm" data-for="bulldozer">
    <button type="button" data-lever="boom+">
      <span data-text="bladeUp">Blade up</span><kbd>↑</kbd>
    </button>
    <button type="button" data-lever="boom-">
      <span data-text="bladeDown">Blade down</span><kbd>↓</kbd>
    </button>
  </div>
  <div role="group" aria-label="Loader arms" class="arm" data-for="loader">
    <button type="button" data-lever="boom+">
      <span data-text="armsUp">Arms up</span><kbd>↑</kbd>
    </button>
    <button type="button" data-lever="boom-">
      <span data-text="armsDown">Arms down</span><kbd>↓</kbd>
    </button>
    <button type="button" data-lever="bucket-">
      <span data-text="curl">Curl</span><kbd>Q</kbd>
    </button>
    <button type="button" data-lever="bucket+">
      <span data-text="dump">Dump</span><kbd>E</kbd>
    </button>
  </div>
  <div role="group" aria-label="Drive" class="tracks">
    <button type="button" data-lever="drive+">
      <span data-text="ahead">Forward</span><kbd>W</kbd>
    </button>
    <button type="button" data-lever="drive-">
      <span data-text="back">Back</span><kbd>S</kbd>
    </button>
    <button type="button" data-lever="steer+">
      <span data-text="left">Turn left</span><kbd>A</kbd>
    </button>
    <button type="button" data-lever="steer-">
      <span data-text="right">Turn right</span><kbd>D</kbd>
    </button>
  </div>
</div>

  <div class="choice" data-for="land sea">
    <button type="button" data-overview aria-pressed="true" data-text="overview">Whole zone</button>
  </div>
  <p class="keys" data-text="hint"></p>
</section>
`);var u9=U(`canvas`),d9=U(`[data-setting="detail"]`),f9=U(`[data-setting="machine"]`),p9=U(`[data-overview]`),m9=new a1(document.querySelectorAll(`[data-lever]`)),h9=U(`[data-setting="follow"]`),g9=U(`[data-reset]`),_9=U(`[data-invite]`),Z=null,Q=null,v9=y7,$=new l4(function(){let{hostname:e,host:t}=location;return e===`localhost`||e===`127.0.0.1`?`ws://${e}:5197`:`wss://api.ircopilot.com/lake`}(),function(){let e=new URL(location.href),t=e.searchParams.get(`room`);if(t!==null&&/^[a-z0-9-]{1,32}$/.test(t))return t;let n=crypto.randomUUID().slice(0,8);return e.searchParams.set(`room`,n),history.replaceState(null,``,e),n}(),{onChange:C9,onPoses:e=>y9.receive(e,performance.now()),onReset:function(){y9.reset(),v9=y7,Z?.reset()||E9()},onGroundWanted:async()=>Z?x7(await Z.map()):null}),y9=new n4($);function b9(){return Q?hy(p9)?null:Q:i2(h9.value)?h9.value:null}function x9(){let e=b9();Z&&(Z.camera.goal=e?{zoom:a9[e],elevation:24}:{...r9})}function S9(e){p9.ariaPressed=String(e),x9()}function C9(){let{connection:e,people:t,seat:n}=$,r={connecting:`connecting`,lost:`lost`,full:`fullRoom`,open:`alone`};U(`[data-room]`).textContent=t>1?`${t} ${fy(`people`)}`:fy(r[e]),_9.textContent=fy(`invite`),g9.textContent=fy(t>1?`resetAll`:`reset`);for(let e of wy){let t=f9.querySelector(`[value="${e}"]`);t.disabled=$.isTaken(e),t.textContent=t.disabled?`${fy(e)} (${fy(`taken`)})`:fy(e)}f9.value=n??`spectator`,n!==Q&&(Q=n,w9(),x9())}function w9(){Q?vy(Q,oy(Q)?`land`:`sea`):vy(`spectator`,`spectator`)}var T9=class e{water;scene;camera;#e;#t;#n;#r=0;#i=60;#a=0;#o=0;static async create(t,n){let r=t9(t,C7[t],n),i=await fc(u9,{...r.water,realTimeFps:o9,camera:{...r9},pixelRatio:_c?1.25:Math.min(Math.max(devicePixelRatio,1.5),2),onError:yy});return new e(i,r,n===e9)}constructor(e,t,n){this.#n=n,this.water=e,this.scene=t;let{land:r,boats:i}=t,{barge:a,...o}=i;this.#e=new Sy(r),this.#t=[...r.bulky,function(e){let[t,n,r]=V;return{pose:e.collider,halfLength:t/2,halfWidth:r/2,mass:ev*t*n*r}}(a),...Object.values(o).map(cy)],this.camera=new y1(e.camera),e.camera.target=i9,e.onFrame(e=>this.#s(e))}reset(){if(!this.#n)return!1;let{land:e,boats:t}=this.scene;this.#r=0,e.reset(),this.#e.reset(),this.water.reset();for(let e of Object.values(t))e.reset();return!0}async map(){return v7(await this.scene.layer.readGrains())}destroy(){this.water.destroy()}#s(e){let{land:t,boats:n,layer:r,hulks:i}=this.scene;this.#r+=Math.min(e,1/o9),this.water.gravity=[0,-9.81*Math.min(.05+this.#r/s9,1),0];let a=m9.read();Q&&hy(p9)&&Object.values(a).some(e=>e!==0)&&S9(!1);let o=Number(document.timeline.currentTime??performance.now()),s=y9.lead(this.scene,o);t.update(Q&&oy(Q)?Q:null,a,e,s);let c=ay.filter(e=>$.isDriven(e));this.#e.update(c.map(e=>t[e].body),e);for(let t of[`barge`,`dinghy`,`workboat`]){let i=n[t],o=-(r.loadOn(i.collider)?.force[1]??0),c=t===Q?{throttle:a.drive,rudder:a.steer}:l9,l=s[t];l?i.follow(l,o,e):i.update(c,o,e)}(function(e){e.forEach((t,n)=>{for(let r of e.slice(n+1)){let[e,n]=[r.pose.position[0]-t.pose.position[0],r.pose.position[2]-t.pose.position[2]];if(Math.hypot(e,n)>t.halfLength+r.halfLength)continue;let i=0,a=[0,0],o=[0,0];for(let[e,n]of c1(t))for(let[s,c]of c1(r)){let l=Math.hypot(s-e,c-n)||1e-6,u=t.halfWidth+r.halfWidth-l;if(u<=i)continue;i=u;let[d,f]=[(s-e)/l,(c-n)/l],p=Math.min(u,s1)*o1*Math.min(t.mass,r.mass);a=[d*p,f*p],o=[e+d*t.halfWidth,n+f*t.halfWidth]}i!==0&&(l1(r,a,o),l1(t,[-a[0],-a[1]],o))}})})(this.#t),i.update(),y9.send(this.scene,o),this.#l(e),this.#u(e)}#c(e){let{land:t,boats:n}=this.scene;return oy(e)?t.speedOf(e):n[e].speed}#l(e){let t=b9();if(!t){this.camera.update(e,i9,null);return}let{land:n,boats:r}=this.scene,{heading:i}=oy(t)?n[t]:r[t],[a,o,s]=oy(t)?n[t].body.position:r[t].collider.position,c=t===`excavator`||t===`bulldozer`;this.camera.update(e,[a,o+1.3,s],{speed:this.#c(t),...!c&&{heading:i}})}#u(e){let{land:t,boats:n,layer:r}=this.scene;e>0&&(this.#i+=(1/e-this.#i)*.05);let{payload:i}=t[Q===`loader`?`loader`:`excavator`];this.#a+=(i-this.#a)*.08,performance.now()<this.#o||(this.#o=performance.now()+250,my(`fps`).textContent=`${Math.round(this.#i)} fps`,my(`water`).textContent=this.water.particleCount.toLocaleString(dy),my(`grains`).textContent=r.particleCount.toLocaleString(dy),my(`bucket`).textContent=_y(this.#a),my(`truckCargo`).textContent=_y(t.truck.cargo),my(`cargo`).textContent=_y(n.barge.cargo),Q&&(my(`speed`).textContent=(e=>`${(e*3.6).toLocaleString(dy,gy)} km/h`)(this.#c(Q))))}},E9=function(e,t){let n=U(`.loading`),r=Promise.resolve();return()=>r=r.then(async()=>{n.hidden=!1,e(),await new Promise(e=>setTimeout(e,30)),await t()}).catch(yy).finally(()=>{n.hidden=!0})}(()=>{$.isPresent=!1,Z?.destroy(),Z=null,y9.leave()},async()=>{let e=v9===y7&&y9.known.size===0?e9:{ground:v9,states:y9.known};Z=await T9.create(d9.value,e),$.isPresent=!document.hidden,Object.assign(globalThis,{lake:Z,running:Z.water,room:$})});async function eS(){let e=await $.askGround(),t=e&&await S7(e);v9=t?b7(t):y7,await E9()}f9.addEventListener(`change`,()=>{p9.ariaPressed=`false`,$.take(i2(f9.value)?f9.value:null),f9.blur()}),h9.addEventListener(`change`,x9),p9.addEventListener(`click`,()=>S9(!hy(p9))),g9.addEventListener(`click`,()=>$.reset()),_9.addEventListener(`click`,()=>{navigator.clipboard.writeText(location.href).then(()=>_9.textContent=fy(`copied`),()=>_9.textContent=fy(`notCopied`))}),d9.addEventListener(`change`,()=>{(async()=>{Z&&(v9=b7(await Z.map())),await E9()})()});var tS=0;document.addEventListener(`visibilitychange`,()=>{if(document.hidden&&(tS=performance.now()),!Z)return;let e=performance.now()-tS>c9&&$.people>1;!document.hidden&&e?eS():$.isPresent=!document.hidden}),function(e,t){e.addEventListener(`pointerdown`,()=>{let e=t();e&&(e.goal=null)}),e.addEventListener(`pointermove`,({buttons:e})=>{e>0&&t()?.drag()}),e.addEventListener(`wheel`,e=>{e.preventDefault(),t()?.scroll(e.deltaY)},{passive:!1})}(u9,()=>Z?.camera),py(),function(){let e=U(`[data-language]`),t=()=>{e.textContent=dy===`en`?`Español`:`English`,e.lang=dy===`en`?`es`:`en`};e.addEventListener(`click`,()=>{(function(){dy=dy===`en`?`es`:`en`;try{localStorage.setItem(ly,dy)}catch{}py()})(),t()}),t()}(),U(`[data-language]`).addEventListener(`click`,C9),w9(),C9(),_c&&(U(`.panel`).open=!1);var nS=new URLSearchParams(location.search).get(`detail`);await $.connect(),$.people===1&&$.take(`excavator`),d9.value=nS&&nS in C7?nS:await async function(){if(_c)return`low`;let e=(await navigator.gpu?.requestAdapter({powerPreference:`high-performance`}))?.info.vendor??``;return e===`nvidia`?`high`:e===`apple`?`medium`:`low`}(),await eS();