(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var x={dinghy:{model:`dinghy`,size:[1.1,.52,.5],density:400,color:`#a5402d`,thrust:95,turnRate:2.4},workboat:{model:`workboat`,size:[1.6,.66,.62],density:420,color:`#1f4e6b`,thrust:220,turnRate:1.8},freighter:{model:`freighter`,size:[2.8,.8,.92],density:240,color:`#2b3a42`,thrust:300,turnRate:.9}},S=.18;function ot({model:e,size:t,density:n,color:r},[i,a,o],s=0){return{shape:`boat`,model:e,position:[i,a+S*t[1],o],rotation:[0,Math.sin(s/2),0,Math.cos(s/2)],size:t,density:n,color:r}}function st(e,t){let n=[...e];for(let e of n)e.addEventListener(`click`,()=>{for(let t of n)t.ariaPressed=String(t===e);t(e)})}var i=class extends Error{code;name=`WaterError`;constructor(e,t,n){super(t,n),this.code=e}},a=class{#e;#t;#n=!1;#r=!1;#i=0;#a=null;constructor(e,t){this.#e=t,this.#t=new IntersectionObserver(e=>{this.#r=e.at(-1)?.isIntersecting??!1,this.#o()}),this.#t.observe(e)}get running(){return this.#n}set running(e){this.#n=e,this.#o()}destroy(){this.#t.disconnect(),this.running=!1}#o(){let e=this.#n&&this.#r;e&&!this.#i?(this.#a=null,this.#i=requestAnimationFrame(this.#s)):!e&&this.#i&&(cancelAnimationFrame(this.#i),this.#i=0)}#s=e=>{this.#i=requestAnimationFrame(this.#s);let t=this.#a===null?0:(e-this.#a)/1e3;this.#a=e,this.#e(t)}};async function o(e=[]){let t=globalThis.navigator?.gpu;if(!t)throw new i(`unsupported`,`WebGPU is not available in this browser`);let n=await t.requestAdapter({powerPreference:`high-performance`});if(!n)throw new i(`unsupported`,`No compatible GPU was found`);try{return await n.requestDevice({label:`webgpu-water-physics`,requiredFeatures:e.filter(e=>n.features.has(e)),requiredLimits:{maxBufferSize:n.limits.maxBufferSize,maxStorageBufferBindingSize:n.limits.maxStorageBufferBindingSize}})}catch(e){throw new i(`unsupported`,`The GPU device could not be created`,{cause:e})}}var s=[`validation`,`internal`,`out-of-memory`];async function c(e,t){for(let t of s)e.pushErrorScope(t);let n,r;try{n=t()}finally{r=s.map(()=>e.popErrorScope())}let a=(await Promise.all(r)).find(e=>e!==null);if(a)throw new i(`gpu-error`,a.message);return n}var l=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],u=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],d=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],f=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],p=e=>Math.sqrt(f(e,e)),m=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];function h(e){let t=p(e);if(t===0)throw RangeError(`Cannot normalize a zero-length vector`);return d(e,1/t)}var g=.35,_=.14,v=6,y=class{#e;#t;#n;#r;#i=new AbortController;#a=null;constructor(e,t,n,r){if(this.#e=e,this.#t=t,this.#n=n,this.#r=r,!r.stir&&!r.orbit)return;e.style.touchAction=`pan-y`;let{signal:i}=this.#i;e.addEventListener(`pointerdown`,e=>this.#o(e),{signal:i}),e.addEventListener(`pointermove`,e=>this.#s(e),{signal:i}),e.addEventListener(`pointerup`,e=>this.#c(e),{signal:i}),e.addEventListener(`pointercancel`,e=>this.#c(e),{signal:i}),r.orbit&&e.addEventListener(`contextmenu`,e=>e.preventDefault(),{signal:i})}stir(e){let t=this.#a;if(t?.mode!==`stir`||e<=0)return null;let n=this.#u(t.x,t.y),{target:r,position:i,forward:a}=this.#l(),o=((e,t)=>l(e.origin,d(e.direction,t)))(n,f(u(r,i),a)/f(n.direction,a)),s=d(u(o,t.previousPoint??o),1/e);t.previousPoint=o;let c=Math.sqrt(f(s,s)),{min:p,max:m}=this.#n();return{...n,velocity:c>v?d(s,v/c):s,radius:(m[1]-p[1])*_}}destroy(){this.#i.abort(),this.#a=null}#o(e){if(this.#a)return;let{min:t,max:n}=this.#n(),r=function(e,t,n){let r=0,i=1/0;for(let a of[0,1,2]){let o=1/e.direction[a],s=(t[a]-e.origin[a])*o,c=(n[a]-e.origin[a])*o;r=Math.max(r,Math.min(s,c)),i=Math.min(i,Math.max(s,c))}return r<=i}(this.#u(e.clientX,e.clientY),t,n),i=this.#r.stir&&r&&e.button===0?`stir`:`orbit`;(i!==`orbit`||this.#r.orbit)&&(this.#a={mode:i,pointerId:e.pointerId,x:e.clientX,y:e.clientY,previousPoint:null},this.#e.setPointerCapture(e.pointerId))}#s(e){let t=this.#a;t?.pointerId===e.pointerId&&(t.mode===`orbit`&&(this.#t.azimuth-=(e.clientX-t.x)*g,this.#t.elevation+=(e.clientY-t.y)*g),t.x=e.clientX,t.y=e.clientY)}#c(e){this.#a?.pointerId===e.pointerId&&(this.#a=null)}#l(){let{position:e,forward:t}=this.#t.frame(this.#d());return{position:e,forward:t,target:this.#t.target}}#u(e,t){let n=this.#e.getBoundingClientRect(),r=(e-n.left)/n.width*2-1,i=1-(t-n.top)/n.height*2;return this.#t.ray(r,i,this.#d())}#d(){return this.#e.clientWidth/this.#e.clientHeight}};function b(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}var e={stepSize:.5,maxWaterDepth:`tank`,compactParticles:!1,maxFoam:2**18,liveFoamOnly:!0,sortInterval:16,skipHiddenParticles:!0,smoothMotion:!0,surfaceScale:1,causticsInterval:1,targetFps:0,minPixelRatio:.75},t={...e,stepSize:.6,compactParticles:!0,causticsInterval:2},C={quality:e,balanced:t,speed:{...t,stepSize:.65,maxWaterDepth:`water`,maxFoam:2**15,surfaceScale:.5,targetFps:30}},w={stepSize:[.1,.7],maxFoam:[1,2**22],sortInterval:[0,1/0],surfaceScale:[.25,1],causticsInterval:[1,1/0],targetFps:[0,1/0],minPixelRatio:[.1,1/0]};function ee(e={}){let{preset:t=`quality`,...n}=typeof e==`string`?{preset:e}:e;if(!(t in C))throw new i(`invalid-option`,`Unknown performance preset "${String(t)}"`);return T(C[t],n)}function T(e,t){let n=Object.entries(t).filter(([,e])=>e!==void 0),r={...e,...Object.fromEntries(n)};for(let[e,[t,n]]of Object.entries(w)){let a=r[e];if(!(a>=t&&a<=n))throw new i(`invalid-option`,`${e} must be between ${t} and ${n}`)}if(typeof r.maxWaterDepth==`number`&&!(r.maxWaterDepth>0))throw new i(`invalid-option`,`maxWaterDepth must be greater than 0`);return r}function E(e){let t=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e)?.[1];if(!t)throw new i(`invalid-option`,`"${e}" is not a #rgb or #rrggbb color`);let n=t.length===3?t.replace(/./g,`$&$&`):t,r=e=>{let t=parseInt(n.slice(e,e+2),16)/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4};return[r(0),r(2),r(4)]}var te=.3;function ne(e,t){let{waterColor:n=`#5aa9b8`,clarity:r=t*1.8,floorColor:i=`#d3dcdb`,colliderColor:a=`#e2572b`,foam:o=1,background:s=`transparent`,haze:c}=e,l=s!==`transparent`&&s!==`sky`,u=E(n),d=e=>-Math.log(Math.max(e,.001))/r;return{absorption:[d(u[0]),d(u[1]),d(u[2])],scatter:[u[0]*te,u[1]*te,u[2]*te],floor:i===null?null:E(i),solid:E(a),foam:Math.max(o,0),background:l?[...E(s),1]:[0,0,0,0],showsSky:s===`sky`,haze:c===void 0?null:Math.max(c,0)}}var re=30*Math.PI/180,ie=2,ae=88,oe=Math.PI/180,se=1.06,ce=class{azimuth;zoom;#e;target;#t;#n;#r;constructor(e,t,n={},r={}){this.#r=r.viewDistance,this.#t=d(l(e,t),.5),this.target=this.#t,this.#n=d(u(t,e),.5),this.azimuth=n.azimuth??28,this.zoom=n.zoom??1,this.#e=0,this.elevation=n.elevation??22}get elevation(){return this.#e}set elevation(e){this.#e=Math.min(Math.max(e,ie),ae)}frame(e,t=[0,0,0]){let n=Math.tan(re/2),r=n*e,i=this.azimuth*oe,a=this.#e*oe,o=[-Math.sin(i)*Math.cos(a),-Math.sin(a),-Math.cos(i)*Math.cos(a)],s=h(m(o,[0,1,0])),c=m(s,o),l=this.#i(o,s,c,r,n)*se/this.zoom,g=u(this.target,t),_=u(g,d(o,l)),v=this.#r??p(this.#n)*1.5+p(u(this.target,this.#t)),y=Math.max(l-v,l*.01);return{position:_,forward:o,right:d(s,r),up:d(c,n),view:function(e,t){let n=h(u(e,t)),r=h(m([0,1,0],n)),i=m(n,r);return[r[0],i[0],n[0],0,r[1],i[1],n[1],0,r[2],i[2],n[2],0,-f(r,e),-f(i,e),-f(n,e),1]}(_,g),projection:function(e,t,n,r){let i=1/Math.tan(e/2),a=r/(n-r);return[i/t,0,0,0,0,i,0,0,0,0,a,-1,0,0,n*a,0]}(re,e,y,l+v)}}#i(e,t,n,r,i){let[a,o,s]=this.#n,c=0;for(let l of[-a,a])for(let a of[-o,o])for(let o of[-s,s]){let s=[l,a,o],u=Math.abs(f(s,t))/r,d=Math.abs(f(s,n))/i;c=Math.max(c,Math.max(u,d)-f(s,e))}return c}ray(e,t,n){let{position:r,forward:i,right:a,up:o}=this.frame(n);return{origin:r,direction:h(l(i,l(d(a,e),d(o,t))))}}},le=.75,ue=.92,de=.8,et=1.04,tt=1,nt=class{scale=1;#e=0;#t=0;#n=0;#r=4;#i=null;update(e,t,n){if(t===0)return this.#o(1);if(e<=0||e>tt||(this.#e+=e,this.#n+=e,this.#t++,this.#e<le))return!1;let r=this.#t/this.#e;return this.#e=0,this.#t=0,this.#a(r,r>=t*ue,n)}#a(e,t,n){let r=this.#i;if(this.#i=null,r&&r.scale<this.scale&&!t)return this.#r*=2,this.#o(r.scale);if(r&&r.scale>this.scale&&!t&&e<r.fps*et)return this.#r*=2,this.#o(r.scale),this.#n=-this.#r,!0;let i=t?this.#n>this.#r?Math.min(this.scale/de,1):this.scale:this.#n<0?this.scale:Math.max(this.scale*de,Math.min(n,1));return i!==this.scale&&(this.#i={fps:e,scale:this.scale},this.#o(i))}#o(e){return e!==this.scale&&(this.scale=e,this.#n=0,!0)}},rt={f32:{size:4,align:4},u32:{size:4,align:4},vec2f:{size:8,align:8},vec3f:{size:12,align:16},vec2u:{size:8,align:8},vec2i:{size:8,align:8},vec3u:{size:12,align:16},vec3i:{size:12,align:16},vec4f:{size:16,align:16},vec4u:{size:16,align:16},mat3x3f:{size:48,align:16},mat4x4f:{size:64,align:16}},it=new Set([`u32`,`vec2u`,`vec2i`,`vec3u`,`vec3i`,`vec4u`]),at=(e,t)=>Math.ceil(e/t)*t;function n(e,t){let n={},r=[],i=0;for(let[e,a]of Object.entries(t)){let{size:t,align:o}=rt[a];i=at(i,o),n[e]=i,r.push(`  ${r.length===0?`@align(16) `:``}${e}: ${a},`),i+=t}return{name:e,fields:t,offsets:n,size:at(i,16),wgsl:`struct ${e} {
${r.join(`
`)}
}
`}}function r({name:e,fields:t},n){return`fn load${e}(index: u32) -> ${e} {
  var item: ${e};
${Object.keys(t).map(e=>`  item.${e} = ${n}[index].${e};
`).join(``)}  return item;
}
`}function ct({name:e,fields:t},n){return`fn store${e}(index: u32, item: ${e}) {
${Object.keys(t).map(e=>`  ${n}[index].${e} = item.${e};
`).join(``)}}
`}var D=class{layout;length;data;#e;#t;constructor(e,t=1){this.layout=e,this.length=t,this.data=new ArrayBuffer(e.size*t),this.#e=new Float32Array(this.data),this.#t=new Uint32Array(this.data)}set(e,t){if(e<0||e>=this.length)throw RangeError(`Struct index ${e} is invalid`);for(let n of Object.keys(t)){let r=t[n],i=this.layout.fields[n];if(r===void 0||i===void 0)continue;let a=it.has(i)?this.#t:this.#e,o=(e*this.layout.size+this.layout.offsets[n])/4;typeof r==`number`?a[o]=r:a.set(r,o)}}},O=n(`Frame`,{view:`mat4x4f`,projection:`mat4x4f`,cameraPosition:`vec3f`,particleRadius:`f32`,cameraForward:`vec3f`,cellSize:`f32`,cameraRight:`vec3f`,thicknessScale:`f32`,cameraUp:`vec3f`,tankMin:`vec3f`,tileSize:`f32`,tankMax:`vec3f`,floorThickness:`f32`,absorption:`vec3f`,scatter:`vec3f`,floorColor:`vec3f`,background:`vec4f`,resolution:`vec2f`,foamAmount:`f32`,ahead:`f32`,usesSurfaceList:`u32`,seaDepth:`f32`,windowMin:`vec2f`,windowMax:`vec2f`,boundsMin:`vec3f`,boundsMax:`vec3f`,driftCells:`vec2i`,haze:`f32`,showsSky:`u32`});function k(e,t){let{label:n,geometry:r,depthFormat:i,constants:a}=t,o=e.createShaderModule({label:n,code:t.code.join(`
`)});return e.createRenderPipeline({label:n,layout:`auto`,vertex:{module:o,entryPoint:r===`quads`?`vertexMain`:`fullscreenVertex`,...a&&r===`quads`&&{constants:a}},fragment:{module:o,entryPoint:`fragmentMain`,targets:[t.target],...a&&{constants:a}},primitive:{topology:r===`quads`?`triangle-strip`:`triangle-list`},...i&&{depthStencil:{format:i,depthCompare:`less`,depthWriteEnabled:!0}}})}function A(e,t,n){return e.createBindGroup({layout:t.getBindGroupLayout(0),entries:n.map((e,t)=>({binding:t,resource:e}))})}function j(e,{target:t,depth:n},...r){let i=e.beginRenderPass({label:r[0]?.pipeline.label,colorAttachments:[{view:t,loadOp:`clear`,storeOp:`store`}],...n&&{depthStencilAttachment:{view:n,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`discard`}}});for(let{pipeline:e,bindings:t,quads:n}of r)i.setPipeline(e),i.setBindGroup(0,t),n===void 0?i.draw(3):typeof n==`number`?i.draw(4,n):i.drawIndirect(n,0);i.end()}var lt=class{device;width;height;#e=[];constructor(e,t,n){this.device=e,this.width=t,this.height=n}createView(e,t,n=1){let r=this.device.createTexture({label:e,format:t,size:[Math.ceil(this.width/n),Math.ceil(this.height/n)],usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});return this.#e.push(r),r.createView()}destroy(){for(let e of this.#e)e.destroy()}},ut=n(`SimulationParams`,{gridSize:`vec3u`,particleCount:`u32`,gravity:`vec3f`,restDensity:`f32`,stiffness:`f32`,viscosity:`f32`,stirOrigin:`vec3f`,stirRadius:`f32`,stirDirection:`vec3f`,stirStrength:`f32`,stirVelocity:`vec3f`,timeStep:`f32`,cellSize:`f32`,substeps:`u32`,densityCorrection:`f32`,isLooped:`u32`,streamSpeed:`f32`,streamStrength:`f32`,streamReach:`f32`,hasSea:`u32`,worldSize:`vec3f`,waterDepth:`f32`,windowOrigin:`vec3i`,edgeWidth:`f32`,previousOrigin:`vec3i`,openSides:`vec4f`,previousOpenSides:`vec4f`,unsquashedDepth:`f32`,tilt:`vec2f`,isEndless:`u32`,shift:`vec3i`,gridOffset:`vec3u`,seaOffset:`vec2u`}),dt=n(`SwellWave`,{slope:`vec2f`,phase:`f32`,frequency:`f32`,amplitude:`f32`,steepness:`f32`}),M=n(`FoamParticle`,{position:`vec3f`,life:`f32`,velocity:`vec3f`,wetness:`f32`}),N=n(`Collider`,{center:`vec3f`,shape:`u32`,extent:`vec3f`,radius:`f32`,velocity:`vec3f`,inverseMass:`f32`,angularVelocity:`vec3f`,rotation:`vec4f`,inverseInertia:`vec3f`,push:`vec3f`,twist:`vec3f`,lift:`vec3f`,rise:`vec3f`}),en=M.wgsl+r(M,`foam`),tn=ct(M,`foam`),P=N.wgsl+r(N,`colliders`)+`const MAX_COLLIDERS = 16;
`,nn=`${dt.wgsl}const MAX_SWELLS = 8u;
`,rn=ct(N,`colliders`),an=`// Waves that cross the whole sea. They are an exact solution on their own, so they are simply added to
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
`,on=`// How the picture turns from the sea into the particles.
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
`,sn=`// The sea outside the window of the particles, as one quad per cell. More quads along the walls of
// the tank close its sides. In an endless sea, rings of ever larger quads lead to the horizon instead.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var seaMap: texture_2d<f32>;
@group(0) @binding(2) var seaSampler: sampler;
@group(0) @binding(3) var<uniform> swells: array<SwellWave, MAX_SWELLS>;

// 1 to look straight down, for the caustics.
override fromAbove = false;
override outerRings = 0;
// Cells that all rings together cover.
override outerReach = 0.0;

// The surface of the particles is never quite smooth. Without the same grain, the sea would look like
// glass next to it. In cells.
const GRAIN = 0.12;
// Metres from the particles at which it has faded. Far away it would only flicker.
const GRAIN_REACH = 5.0;

fn grain(corner: vec2i) -> f32 {
  let point = vec2u(corner + frame.driftCells);
  let hash = (point.x * 1664525u + 1013904223u) ^ (point.y * 22695477u + 1u);
  let mixed = (hash ^ (hash >> 15u)) * 747796405u;
  return GRAIN * (f32(mixed >> 16u) / 65535.0 - 0.5);
}

// The sea starts below the surface of the particles and comes up through it, while they dive under it on
// the way out. Both are uneven, so nobody can tell where one ends. In cells.
const DIVE = 1.5;
// Share of the particles from which there is no sea.
const ONLY_PARTICLES = 0.98;

// From 1 next to the particles to 0 far away from them.
fn nearParticles(point: vec2f) -> f32 {
  let outside = point - clamp(point, frame.windowMin, frame.windowMax);
  return max(1.0 - length(outside) / GRAIN_REACH, 0.0);
}

struct SeaVertex {
  @builtin(position) clip: vec4f,
  // Distance from the camera, or height above the floor from above.
  @location(0) value: f32,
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
    return SeaVertex(vec4f(2.0, 2.0, 2.0, 1.0), 0.0);
  }

  let uv = vec2f(corner.point) / vec2f(size);
  let point = vec2f(corner.point);
  let beyond = max(point - vec2f(size), vec2f(0.0)) - max(-point, vec2f(0.0));
  let position = point + sign(beyond) * stretch(abs(beyond));
  // Height and its change per substep. Out there, nothing is left but the swell.
  let here = textureSampleLevel(seaMap, seaSampler, uv, 0.0);
  var sea = here.gb;
  if (any(beyond != vec2f(0.0))) {
    sea = swellAt(position);
  }
  // From the corner and not from the quad, so that neighbours meet.
  let xz = frame.tankMin.xz + position * frame.cellSize;
  let roughness = grain(corner.point) * nearParticles(xz);
  let dive = DIVE * smoothstep(0.5, 1.0, here.a);
  let waves = sea.x + sea.y * frame.ahead + roughness + SURFACE_OFFSET - dive;
  let height = frame.seaDepth + waves * frame.cellSize;
  if (fromAbove) {
    // Higher water is nearer, like for particles.
    let depth = clamp(1.0 - height / (frame.tankMax.y - frame.tankMin.y), 0.0, 1.0);
    return SeaVertex(vec4f(uv.x * 2.0 - 1.0, 1.0 - uv.y * 2.0, depth, 1.0), height);
  }
  let y = frame.tankMin.y + select(height, 0.0, corner.isBottom);
  let view = frame.view * vec4f(xz.x, y, xz.y, 1.0);
  return SeaVertex(frame.projection * view, -view.z);
}

@fragment
fn fragmentMain(in: SeaVertex) -> @location(0) f32 {
  return in.value;
}
`,cn=48,ln=2;function un({tank:e}){return Math.max(e.width,e.depth)*2.5}function dn({device:e,config:t,sea:n},r,i,{format:a,depthFormat:o,fromAbove:s}){if(!n)return null;let c=t.sea?.isEndless&&!s?cn:0,[l,,u]=t.worldSize,d=k(e,{label:`sea surface`,code:[O.wgsl,nn,an,on,sn],geometry:`quads`,target:{format:a},depthFormat:o,constants:{fromAbove:Number(s),outerRings:c,outerReach:ln*Math.max(l,u)}}),f=(l+2*c)*(u+2*c),p=c>0?0:2*(l+u);return{pipeline:d,bindings:A(e,d,[{buffer:r},i.map,i.sampler,{buffer:n.swells}]),quads:f+p}}var F=`// Shapes of the solids. Used by the solver to push water and by the renderer to draw them.

const SHAPE_NONE = 0u;
const SHAPE_SPHERE = 1u;
const SHAPE_BOX = 2u;
// Boats come last, so every shape from here on is one.
const SHAPE_WORKBOAT = 3u;
const SHAPE_DINGHY = 4u;
const SHAPE_FREIGHTER = 5u;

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
  return shape >= SHAPE_WORKBOAT;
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
  var surface: Surface;
  if (collider.shape == SHAPE_BOX) {
    surface = boxSurface(local, collider.extent);
  } else {
    surface = boatSurface(collider.shape, local, collider.extent);
  }
  return Surface(surface.distance, rotate(collider.rotation, surface.normal));
}
`,er=`// Gaussian blur along one axis that skips dry pixels.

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
`,tr=`// How much the water surface concentrates sunlight on the floor below it.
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
`,I=`@vertex
fn fullscreenVertex(@builtin(vertex_index) vertex: u32) -> @builtin(position) vec4f {
  // One triangle that covers the screen.
  let corner = vec2f(f32((vertex << 1u) & 2u), f32(vertex & 2u));
  return vec4f(corner * 2.0 - 1.0, 0.0, 1.0);
}
`,nr=`// Takes the height of the water from the map of the sea where the particles end, see merging.wgsl.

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
`,rr=`// Looks straight down and records the height of the water, in metres above the floor.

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
`,ir=3,ar=1536,L=`r32float`,or=`depth32float`,sr=`rg16float`,cr=class{output;#e;#t;#n;constructor(e,t,n,r,i,a){let{device:o,config:s}=e,[c,,l]=s.worldSize,u=Math.min(ir,ar/Math.max(c,l));this.#e=new lt(o,Math.ceil(c*u),Math.ceil(l*u));let d=this.#e.createView(`surface height`,L),f=this.#e.createView(`surface height scratch`,L),p=this.#e.createView(`surface height depth`,or);this.output=this.#e.createView(`caustics`,sr);let m=k(o,{label:`surface height`,code:[...r.modules,rr],geometry:`quads`,target:{format:L},depthFormat:or}),h=(e,t)=>k(o,{label:`blur height`,code:[I,er],geometry:`fullscreen`,target:{format:L},constants:{directionX:e,directionY:t}}),g=h(1,0),_=h(0,1),v=k(o,{label:`merge heights`,code:[n,I,on,nr],geometry:`fullscreen`,target:{format:L}}),y=k(o,{label:`caustics`,code:[n,I,tr],geometry:`fullscreen`,target:{format:sr}}),b={buffer:t},x=A(o,m,r.resources),S=(e,t,n)=>{let r=A(o,e,t);return t=>j(t,{target:n},{pipeline:e,bindings:r})};this.#t=(e,t)=>{j(e,{target:d,depth:p},{pipeline:m,bindings:x,quads:t},...a?[a]:[])},this.#n=[S(g,[d],f),S(_,[f],d),...a?[S(v,[b,d,i.map,i.sampler],f)]:[],S(y,[b,a?f:d],this.output)]}render(e,t){this.#t(e,t);for(let t of this.#n)t(e)}destroy(){this.#e.destroy()}},lr=`// Quadratic B-spline kernel over the 3x3x3 nodes around a particle. Nodes sit at cell centres.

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
`,ur=`// Moves the foam with the water. Runs once per frame, so velocities cover several substeps.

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

  for (var i = 0u; i < MAX_COLLIDERS; i++) {
    if (colliders[i].shape == SHAPE_NONE) {
      continue;
    }
    let surface = colliderSurface(loadCollider(i), bubble.position);
    if (surface.distance < 0.0) {
      bubble.position -= surface.normal * surface.distance;
      // Spray that lands on something dry is gone.
      bubble.life *= held;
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
`,dr=`// Water outside the window: a height for every cell of the tank, and the flow between them.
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
`,ei=`// Water that is torn or folded at the surface takes in air. Runs once per frame.
//
// Follows the idea of Ihmsen et al. (2012): foam comes from water that is both turbulent and fast.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> particles: array<StoredParticle>;
@group(0) @binding(2) var<storage, read_write> foam: array<FoamParticle>;
// Total number spawned so far. Its remainder is the next place in the ring.
@group(0) @binding(3) var<storage, read_write> cursor: atomic<u32>;
@group(0) @binding(4) var<storage, read_write> list: FoamList;

// Bubbles per second from one particle of the wildest water.
const SPAWN_RATE = 45.0;
const MAX_PER_FRAME = 6u;
// Difference in speed across one cell, in m/s. Gentle waves stay below the first value.
const TURBULENCE = vec2f(0.35, 1.3);
// m/s
const SPEED = vec2f(0.4, 1.6);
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
  let speed = toMetres * length(particle.velocity);
  let nearSurface = 1.0 - smoothstep(0.75, 0.95, particle.density / params.restDensity);
  return nearSurface *
    smoothstep(TURBULENCE.x, TURBULENCE.y, shear) *
    smoothstep(SPEED.x, SPEED.y, speed);
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= params.particleCount) {
    return;
  }
  let particle = loadParticle(id.x);
  let seconds = params.timeStep * f32(params.substeps);
  let expected = SPAWN_RATE * airTaken(particle) * seconds;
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
`,ti=`// Turns the list of foam that the last frame made into the one that this frame goes through, and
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
`,R=`// The grid is a window onto the tank. Usually it covers all of it and starts at zero.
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
`,ni=64;function z(e,t,n,r){return ii(e,ri(e,t,n),r)}function ri(e,t,n){let r=[ut.wgsl,...n].join(`
`),i=e.createShaderModule({label:t,code:r});return e.createComputePipeline({label:t,layout:`auto`,compute:{module:i}})}function ii(e,t,n){return{pipeline:t,bindings:e.createBindGroup({label:t.label,layout:t.getBindGroupLayout(0),entries:n.map((e,t)=>({binding:t,resource:`mapAsync`in e?{buffer:e}:e}))})}}function B(e,t,n=1){e.setPipeline(t.pipeline),e.setBindGroup(0,t.bindings),e.dispatchWorkgroups(Math.ceil(n/ni))}var ai=new Uint32Array([4,0,0,0,0,0,0]),oi=e=>`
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
`,si=oi(`u32`),ci=class{buffer;capacity;liveOnly;list;spawns=!0;#e=!0;#t;#n;#r;#i;#a;#o;#s;constructor(e,t){this.#t=e,this.capacity=t.capacity,this.liveOnly=t.liveOnly;let{STORAGE:n,INDIRECT:r,COPY_DST:i,COPY_SRC:a}=GPUBufferUsage,o=(t,r,o)=>e.createBuffer({label:t,size:r,usage:o|n|i|a});this.buffer=o(`foam`,this.capacity*M.size,0),this.list=o(`foam list`,ai.byteLength+2*this.capacity*4,r),this.#n=o(`foam cursor`,4,0),this.#r=o(`foam move arguments`,12,r),this.#i=o(`no sea flows`,8,0),this.#c();let s=`const CAPACITY = ${this.capacity}u;
const LIVE_ONLY = ${this.liveOnly};
`+oi(`atomic<u32>`);this.#a=z(e,`start foam list`,[s,ti],[this.list,this.#r]),this.#o=z(e,`spawn foam`,[s,t.format.wgsl,en,tn,ei],[t.params,t.particles,this.buffer,this.#n,this.list]),this.#s=z(e,`move foam`,[s,P,F,en,tn,R,dr,lr,ur],[t.params,this.buffer,t.grid,t.colliders,this.list,t.seaFlows??this.#i])}get enabled(){return this.#e}set enabled(e){this.#e&&!e&&this.clear(),this.#e=e}step(e,t){this.#e&&(B(e,this.#a),this.liveOnly?function(e,t,n){e.setPipeline(t.pipeline),e.setBindGroup(0,t.bindings),e.dispatchWorkgroupsIndirect(n,0)}(e,this.#s,this.#r):B(e,this.#s,this.capacity),this.spawns&&B(e,this.#o,t))}clear(){this.#c();let e=this.#t.createCommandEncoder({label:`clear foam`});e.clearBuffer(this.buffer),this.#t.queue.submit([e.finish()])}destroy(){this.buffer.destroy(),this.list.destroy(),this.#n.destroy(),this.#r.destroy(),this.#i.destroy()}#c(){this.#t.queue.writeBuffer(this.list,0,ai)}},V=128,H=9;function li(e,t,n){let r=e=>(e+H)%H,i=1/0,a=1/0;for(let o=-1;o<=1;o++)for(let s=-1;s<=1;s++){let c=Math.floor(t)+s,l=Math.floor(n)+o,[u,d]=e[r(l)*H+r(c)],f=Math.hypot(c+u-t,l+d-n);f<i?[i,a]=[f,i]:f<a&&(a=f)}return[i,a]}function ui(e,t){let n=t/2,r=new Float32Array(Math.floor(n)**2);for(let i=0;i<Math.floor(n);i++)for(let a=0;a<n;a++){let o=2*(i*t+a);r[i*n+a]=(e[o]+e[o+1]+e[o+t]+e[o+t+1])/4}return r}var di=`// Unnormalised ray whose length along the camera axis is 1, so \`depth * ray\` is a position.
fn cameraRay(pixel: vec2f) -> vec3f {
  let screen = pixel / frame.resolution * vec2f(2.0, -2.0) + vec2f(-1.0, 1.0);
  return frame.cameraForward + frame.cameraRight * screen.x + frame.cameraUp * screen.y;
}
`,ea=`// Where things are drawn, which is not exactly where the solver has them.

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
`,ta=`// Adds up the foam in each pixel, at a lower resolution than the canvas. Every channel is a sum:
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
`,na=`// Reads the water surface, which may have a lower resolution than the canvas.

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
`,ra=`rgba16float`,ia=class{#e;#t;#n;#r;#i;#a;#o;constructor(e,t,n){let{device:r}=e;this.#e=r,this.#t=e,this.#n=t,this.#o=n,this.#i=function(e){let t=Math.log2(V)+1,n=e.createTexture({label:`foam lace`,size:[V,V],format:`r8unorm`,mipLevelCount:t,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),r=function(){let e=b(7),t=Array.from({length:81},()=>[e(),e()]),n=new Float32Array(16384);for(let e=0;e<V;e++)for(let r=0;r<V;r++){let[i,a]=li(t,r/V*H,e/V*H);n[e*V+r]=Math.min(1,Math.max(0,1-1.4*(a-i)))}return n}();for(let i=0,a=V;i<t;i++,a/=2){let t=Uint8Array.from(r,e=>Math.round(e*255));e.queue.writeTexture({texture:n,mipLevel:i},t,{bytesPerRow:a},[a,a]),r=ui(r,a)}return n}(r),this.#a=r.createSampler({addressModeU:`repeat`,addressModeV:`repeat`,magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`});let i={srcFactor:`one`,dstFactor:`one`};this.#r=k(r,{label:`foam`,code:[O.wgsl,`const LIVE_ONLY = ${e.foam.liveOnly};
`,en,si,ea,di,na,ta],geometry:`quads`,target:{format:ra,blend:{color:i,alpha:i}},constants:{downscale:2}})}bind(e){return A(this.#e,this.#r,[{buffer:this.#n},{buffer:this.#t.foam.buffer},e,this.#i.createView(),this.#a,{buffer:this.#t.foam.list},this.#o.map,this.#o.sampler])}render(e,t,n){let{liveOnly:r,list:i,capacity:a}=this.#t.foam,o=r?i:a;j(e,{target:n},{pipeline:this.#r,bindings:t,quads:o})}destroy(){this.#i.destroy()}},aa={low:4e4,medium:9e4,high:2e5,ultra:4e5},oa=4,sa=3,ca=7,la=2.5,ua=.5,da=4194240,eo=9.81,to=.05;function no({stiffness:e},t,n){let r=4*n/e;if(r<=0)return t;let i=1-1/ca;return((1+r*t)**i-1)/(r*i)}function U(e,t){if(!(t>0&&Number.isFinite(t)))throw new i(`invalid-option`,`${e} must be a positive number`)}var ro=`struct SurfaceList {
  header: vec4u,
  particles: array<u32>,
}

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<storage, read> particles: array<StoredParticle>;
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
`,io=`// The boats as they are drawn. They share their hull outline with the solver's solids in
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
`,ao=`// Final image: shades the water surface and everything seen through it.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;
@group(0) @binding(2) var surface: texture_2d<f32>;
@group(0) @binding(3) var thickness: texture_2d<f32>;
@group(0) @binding(4) var linearSampler: sampler;
@group(0) @binding(5) var caustics: texture_2d<f32>;
@group(0) @binding(6) var<uniform> colliderColors: array<vec4f, MAX_COLLIDERS>;
@group(0) @binding(7) var foam: texture_2d<f32>;
@group(0) @binding(8) var seaMap: texture_2d<f32>;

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

// Metres of water along a ray that enters it at \`point\`.
fn waterBehind(uv: vec2f, point: vec3f, direction: vec3f, spray: f32) -> f32 {
  let drawn = textureSampleLevel(thickness, linearSampler, uv, 0.0).x;
  if (frame.seaDepth == 0.0) {
    return drawn;
  }
  // The sea is not made of particles that could be added up. But it is full of water up to its surface,
  // so only spray above that needs the sum. That includes the sea behind the spray, so limit it.
  let toWall = intersectBox(point, direction, frame.boundsMin, frame.boundsMax).far;
  return mix(max(toWall, 0.0), min(drawn, frame.cellSize), spray);
}

fn shadeWater(uv: vec2f, direction: vec3f, distance: f32, normal: vec3f, gloss: f32) -> vec4f {
  let point = frame.cameraPosition + direction * distance;

  let facing = clamp(dot(normal, -direction), 0.0, 1.0);
  let fresnel = REFLECTANCE_AT_NORMAL + (1.0 - REFLECTANCE_AT_NORMAL) * pow(1.0 - facing, 5.0);
  let reflected = environment(reflect(direction, normal), gloss);

  let refracted = refract(direction, normal, AIR_TO_WATER);
  let spray = sprayAt(point);
  let amount = waterBehind(uv, point, refracted, spray);
  var behind = traceScene(point, refracted, distance);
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
  let ray = cameraRay(position.xy);
  let direction = normalize(ray);

  let scene = traceScene(frame.cameraPosition, direction, 0.0);
  var color = scene.color;
  let waterDistance = surfaceDepth(position.xy) * length(ray);
  var normal = vec3f(0.0);
  if (waterDistance > 0.0 && waterDistance < scene.distance) {
    let point = frame.cameraPosition + direction * waterDistance;
    let merged = mergeWithSea(surfaceNormal(position.xy, surfaceOffset(position.xy)), point);
    normal = flattenAgainstWalls(merged.normal, point);
    let water = shadeWater(position.xy / frame.resolution, direction, waterDistance, normal, merged.particles);
    color = over(water, scene.color);
  }
  color = over(shadeFoam(position.xy / frame.resolution, scene.distance, length(ray), normal), color);
  let behind = backdrop(direction);
  let distance = select(scene.distance, min(waterDistance, scene.distance), waterDistance > 0.0);
  color = mix(over(color, behind), behind, hazeAt(distance));

  // The browser blends the canvas with the page in sRGB, so encode before premultiplying.
  return vec4f(encodeSrgb(color.rgb / max(color.a, 1e-4)) * color.a, color.a);
}
`,oo=`// Distance from the camera plane to the front of the nearest particle.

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
`,so=`// Draws each particle as a camera-facing quad that the fragment stage treats as a sphere.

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
`,co=`// Adds up how much water lies behind each pixel, in metres.

@fragment
fn fragmentMain(in: QuadVertex) -> @location(0) f32 {
  // Dividing by the scale cubed keeps the volume of each sphere the same.
  let volumeScale = frame.thicknessScale / (radiusScale * radiusScale * radiusScale);
  return 2.0 * sphereHeight(in.corner) * in.radius * volumeScale;
}
`,lo=`// The solid world around the water, traced analytically. Because it is a function of a ray and not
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
  if (collider.shape == SHAPE_BOX) {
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
  if (!isBoat(collider.shape)) {
    return colliderSurface(collider, point).normal;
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

fn shadeCollider(material: Material, point: vec3f, normal: vec3f, direction: vec3f) -> vec4f {
  let diffuse = shadeSolid(material.albedo, point, normal, SUN_COLOR);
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
    if (intersectCollider(worldCollider(i), origin, sun) < NO_HIT) {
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
  let entry = point.xz - ray.xz / -ray.y * above.g;
  let light = textureSampleLevel(caustics, linearSampler, (entry - frame.tankMin.xz) / size, 0.0);
  return SUN_COLOR * light.r * exp(-frame.absorption * light.g);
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

  if (frame.floorThickness > 0.0) {
    let low = vec3f(frame.boundsMin.x, -frame.floorThickness, frame.boundsMin.z);
    let high = vec3f(frame.boundsMax.x, 0.0, frame.boundsMax.z);
    let hit = intersectBox(origin, direction, low, high);
    if (hit.near < hit.far && hit.far > 0.0) {
      result.distance = max(hit.near, 0.0);
      let point = origin + direction * result.distance;
      var albedo = frame.floorColor;
      var sunColor = SUN_COLOR;
      if (hit.normal.y > 0.5) {
        albedo *= tileShade(point.xz - frame.tankMin.xz, travelled + result.distance);
        sunColor = sunThroughWater(point);
      }
      result.color = shadeSolid(albedo, point, hit.normal, sunColor);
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
  if (tank.far <= start) {
    return result;
  }
  let entry = origin + direction * start;
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
    let collider = worldCollider(i);
    if (collider.shape == SHAPE_NONE) {
      continue;
    }
    let isCut = tank.near > 0.0 && colliderSurface(collider, entry).distance < 0.0;
    let distance = select(intersectCollider(collider, origin, direction), start, isCut);
    if (distance >= start && distance <= tank.far && distance < result.distance) {
      let point = origin + direction * distance;
      let normal = select(colliderNormal(collider, point), tank.normal, isCut);
      let material = colliderMaterial(i, collider, point);
      result = SceneHit(distance, shadeCollider(material, point, normal, direction));
    }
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
`,uo=`// Melts the separate spheres into one surface.
//
// Narrow-range filter (Truong and Yuksel, 2018): a Gaussian blur of the depth that ignores samples
// far in front of the surface and clamps those behind it, so silhouettes stay sharp.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var source: texture_2d<f32>;

// Set per pipeline: (1, 0) for the horizontal pass, (0, 1) for the vertical one.
override directionX: i32;
override directionY: i32;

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
  for (var i = 1; i <= radius; i++) {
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
`,es=.85,ts=3,ns=2,rs=1.8,is=8,as=1e4,os=.05,W=`r32float`,ss=`r16float`,G=`depth32float`,cs=class{#e;#t;#n;#r=new D(O);#i=new Float32Array(64);#a;#o;#s;#c;#l;#u;#d;#f;#p;#m;#h;#g=null;#_;#v=0;#y=[0,0,0];#b=[0,0,0];constructor(e,t,n,r,i){let{device:a}=n;this.#e=a,this.#t=e,this.#n=n,this.#_=i;let o=(e,t)=>a.createBuffer({label:e,size:t,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});this.#a=o(`frame`,O.size),this.#o=o(`collider colors`,this.#i.byteLength),this.#u=a.createSampler({magFilter:`linear`,minFilter:`linear`}),this.#x(),this.setAppearance(r),this.#s=a.createTexture({label:`no sea`,size:[1,1],format:`rgba16float`,usage:GPUTextureUsage.TEXTURE_BINDING}),this.#c=(n.sea?.map??this.#s).createView();let s={map:this.#c,sampler:this.#u},c=function(e,t,n){return{modules:[O.wgsl,e.format.wgsl,`const PARTICLES_PER_CELL = 4.0;
`,ro,ea],resources:[{buffer:t},{buffer:e.particleBuffer},{buffer:e.surface.buffer},n.map,n.sampler]}}(n,this.#a,s);this.#d=function(e,t,n){let r=[...n.modules,so],i={srcFactor:`one`,dstFactor:`one`},a=(t,n)=>k(e,{label:`smooth depth`,code:[O.wgsl,I,uo],geometry:`fullscreen`,target:{format:W},constants:{directionX:t,directionY:n}});return{depth:k(e,{label:`particle depth`,code:[...r,oo],geometry:`quads`,target:{format:W},depthFormat:G}),thickness:k(e,{label:`particle thickness`,code:[...r,co],geometry:`quads`,target:{format:ss,blend:{color:i,alpha:i}},constants:{radiusScale:rs,drawsHidden:1}}),smoothHorizontal:a(1,0),smoothVertical:a(0,1),composite:k(e,{label:`composite`,code:[O.wgsl,P,F,I,di,na,io,lo,on,ao],geometry:`fullscreen`,target:{format:t}})}}(a,t,c),this.#f=A(a,this.#d.depth,c.resources),this.#p=A(a,this.#d.thickness,c.resources),this.#l=dn(n,this.#a,s,{format:W,depthFormat:G,fromAbove:!1}),this.#h=new ia(n,this.#a,s);let l=dn(n,this.#a,s,{format:W,depthFormat:G,fromAbove:!0});this.#m=new cr(n,this.#a,O.wgsl,c,s,l)}set performance(e){this.#_=e}render(e,t,n){let r=this.#t.getCurrentTexture(),i=this.#C(r.width,r.height);this.#S(t,r,n);let{particleCount:a,surface:o,surfaceIsCurrent:s,foam:c,drift:l}=this.#n,u=s?o.buffer:a,d=l.some((e,t)=>e!==this.#y[t]);(this.#v--<=0||d)&&(this.#y=l,this.#v=this.#_.causticsInterval-1,this.#m.render(e,u));let f=this.#d;j(e,{target:i.surface,depth:i.depth},{pipeline:f.depth,bindings:this.#f,quads:u},...this.#l?[this.#l]:[]),j(e,{target:i.thickness},{pipeline:f.thickness,bindings:this.#p,quads:a});for(let t=0;t<ts;t++)j(e,{target:i.scratch},{pipeline:f.smoothHorizontal,bindings:i.smoothHorizontal}),j(e,{target:i.surface},{pipeline:f.smoothVertical,bindings:i.smoothVertical});c.enabled&&this.#h.render(e,i.foamBindings,i.foam),j(e,{target:r.createView()},{pipeline:f.composite,bindings:i.composite})}destroy(){this.#a.destroy(),this.#o.destroy(),this.#s.destroy(),this.#m.destroy(),this.#h.destroy(),this.#g?.textures.destroy(),this.#g=null}setAppearance(e){let{config:t}=this.#n,{tank:n,sea:r}=t,i=r?.isEndless?un(t):0;this.#b=e.solid,this.#r.set(0,{floorThickness:e.floor?n.height*os:0,floorColor:e.floor??[0,0,0],absorption:e.absorption,scatter:e.scatter,background:e.background,foamAmount:e.foam,haze:e.haze??i,showsSky:+!!e.showsSky})}#x(){let{tank:e,tankOrigin:t,cellSize:n,particleSpacing:r,sea:i}=this.#n.config,a=[e.width/2,e.height,e.depth/2],o=i?.isEndless??!1,s=r*es;this.#r.set(0,{particleRadius:s,cellSize:n,thicknessScale:r**3/(4/3*Math.PI*s**3),tankMin:t,tankMax:a,boundsMin:o?[-1e4,0,-1e4]:t,boundsMax:o?[as,e.height,as]:a,tileSize:o?0:Math.max(e.width,e.depth)/is})}#S(e,t,n){let{coveredArea:r,drift:i,config:a}=this.#n,o=u(r.min,i),s=u(r.max,i);this.#r.set(0,{view:e.view,projection:e.projection,cameraPosition:e.position,cameraForward:e.forward,cameraRight:e.right,cameraUp:e.up,resolution:[t.width,t.height],ahead:n,seaDepth:this.#n.sea?this.#n.waterDepth:0,usesSurfaceList:+!!this.#n.surfaceIsCurrent,windowMin:[o[0],o[2]],windowMax:[s[0],s[2]],driftCells:[Math.round(i[0]/a.cellSize),Math.round(i[2]/a.cellSize)]}),this.#e.queue.writeBuffer(this.#a,0,this.#r.data),this.#n.colliders.slots.forEach((e,t)=>{let n=e?.color?E(e.color):this.#b;this.#i.set(n,t*4)}),this.#e.queue.writeBuffer(this.#o,0,this.#i)}#C(e,t){let n=this.#g,{surfaceScale:r}=this.#_;if(n?.textures.width===e&&n.textures.height===t&&n.surfaceScale===r)return n;n?.textures.destroy();let i=new lt(this.#e,e,t),a=i.createView(`surface`,W,1/r),o=i.createView(`surface scratch`,W,1/r),s=i.createView(`depth`,G,1/r),c=i.createView(`thickness`,ss,ns),l=i.createView(`foam`,ra,2),u={buffer:this.#a},{smoothHorizontal:d,smoothVertical:f,composite:p}=this.#d;return this.#g={textures:i,surfaceScale:r,surface:a,scratch:o,depth:s,thickness:c,foam:l,foamBindings:this.#h.bind(a),smoothHorizontal:A(this.#e,d,[u,a]),smoothVertical:A(this.#e,f,[u,o]),composite:A(this.#e,p,[u,{buffer:this.#n.colliders.buffer},a,c,this.#u,this.#m.output,{buffer:this.#o},l,this.#c])},this.#g}},ls=Math.PI*(3-Math.sqrt(5)),us=class{#e=new WeakMap;emit(e,t,n){let r=p(e.velocity);if(e.enabled===!1||r===0)return new Float32Array;let i=this.#e.get(e)??{remainder:0,emitted:0};this.#e.set(e,i);let a=r*t,o=Math.PI*e.radius**2*a/n**3+i.remainder,s=Math.floor(o);i.remainder=o-s;let c=h(e.velocity),u=h(m(c,Math.abs(c[1])<.9?[0,1,0]:[1,0,0])),f=m(u,c),g=new Float32Array(s*3);for(let t=0;t<s;t++){let n=i.emitted++,r=n*ls,o=e.radius*Math.sqrt(n*.754877666%1),p=l(d(c,(t+.5)/s*a),l(d(u,Math.cos(r)*o),d(f,Math.sin(r)*o)));g.set(l(e.position,p),t*3)}return g}},ds=class{timeStep;maxFrameSeconds;#e=0;constructor(e,t){this.timeStep=e,this.maxFrameSeconds=t}get ahead(){return this.#e/this.timeStep}advance(e){let t=Math.min(Math.max(e,0),this.maxFrameSeconds)+this.#e,n=Math.floor(t/this.timeStep);return this.#e=t-n*this.timeStep,n}},ec=[0,0,0,1];function tc([e,t,n,r],i){let a=[e,t,n],o=d(m(a,i),2);return l(l(i,d(o,r)),m(a,o))}var nc={sphere:1,box:2,workboat:3,dinghy:4,freighter:5},rc={dinghy:.3,workboat:.36,freighter:.41},ic=({model:e=`workboat`})=>e,ac=1e3,K=[0,0,0],oc=class{buffer;#e;#t;#n;#r=Array.from({length:16},()=>null);#i=!1;#a=K;#o=0;constructor(e,t){this.#e=e,this.#t=t;let n=N.size*16,{STORAGE:r,COPY_DST:i,COPY_SRC:a,MAP_READ:o}=GPUBufferUsage;this.buffer=e.createBuffer({label:`colliders`,size:n,usage:r|i|a}),this.#n=e.createBuffer({label:`collider readback`,size:n,usage:o|i})}get slots(){return this.#r.map(e=>e?.collider??null)}update(e,t){let n=new Set(e);this.#r.forEach((e,t)=>{e&&!n.has(e.collider)&&(this.#r[t]=null,this.#e.queue.writeBuffer(this.buffer,t*N.size,sc))});let r=new Set(this.#r.map(e=>e?.collider));for(let e of n){if(r.has(e))continue;let t=this.#r.indexOf(null);if(t===-1)break;let{position:n,rotation:i=ec}=e;this.#r[t]={collider:e,position:n,rotation:i,startPosition:n,startRotation:i,force:e.force??K,torque:e.torque??K,lift:0,moving:!1},this.#d(t,[0,0,0],[0,0,0])}this.#r.forEach((e,n)=>{e&&(this.#s(e,n,t),this.#c(e,n))})}set drift(e){this.#a=e}jump(e){this.#a=e,this.#r.forEach((e,t)=>this.#d(t,K,K))}reset(){this.#r.forEach((e,t)=>{e?.collider.density!==void 0&&(e.collider.position=e.position=e.startPosition,e.collider.rotation=e.rotation=e.startRotation,e.lift=0,this.#d(t,[0,0,0],[0,0,0]))})}recordRead(e){this.#i||e.copyBufferToBuffer(this.buffer,0,this.#n,0)}finishRead(){if(this.#i||!this.#r.some(e=>e?.collider.density!==void 0))return;this.#i=!0;let e=this.#o,t=this.#a;this.#n.mapAsync(GPUMapMode.READ).then(()=>{let n=new Float32Array(this.#n.getMappedRange().slice(0));this.#n.unmap(),this.#i=!1,e===this.#o&&this.#f(n,t)},()=>void 0)}destroy(){this.buffer.destroy(),this.#n.destroy()}#s(e,t,n){let{position:r,rotation:i=ec,density:a}=e.collider,o=r!==e.position||i!==e.rotation;if(!o&&!e.moving)return;let s=a===void 0&&o&&n>0,c=s?d(u(r,e.position),1/n):[0,0,0],l=s?function(e,t,n){if(n<=0)return[0,0,0];let[r,i,a,o]=t,[s,c,l,u]=[-e[0],-e[1],-e[2],e[3]],d=o*s+r*u+i*l-a*c,f=o*c-r*l+i*u+a*s,p=o*l+r*c-i*s+a*u,m=o*u-r*s-i*c-a*l,h=Math.hypot(d,f,p);if(h<1e-9)return[0,0,0];let g=2*Math.atan2(h,Math.abs(m))*Math.sign(m||1)/h/n;return[d*g,f*g,p*g]}(e.rotation,i,n):[0,0,0];e.position=r,e.rotation=i,e.moving=s,this.#d(t,c,l)}#c(e,t){let{force:n=K,torque:r=K}=e.collider;if(n===e.force&&r===e.torque)return;e.force=n,e.torque=r;let{offsets:i,size:a}=N,o=new D(N);o.set(0,this.#l(e)),this.#e.queue.writeBuffer(this.buffer,t*a+i.push,o.data,i.push,i.lift-i.push)}#l({force:e,torque:t}){let{cellSize:n,timeStep:r}=this.#t,i=r**2/(this.#u()*n);return{push:d(e,i),twist:d(t,i/n)}}#u(){return ac*this.#t.cellSize**3/4}#d(e,t,n){var r;let a=this.#r[e];if(!a)return;this.#o++;let{collider:o,rotation:s}=a,c=u(a.position,[0,a.lift,0]),{cellSize:f,timeStep:m,tankOrigin:h}=this.#t,g=d(function(e){if(e.shape===`sphere`)return[e.radius,e.radius,e.radius];let[t,n,r]=e.size;return[t/2,n/2,r/2]}(o),1/f),_=function(e){let{density:t}=e;if(t===void 0)return null;if(!(t>0))throw new i(`invalid-option`,`density must be greater than 0`);if(e.shape===`sphere`){let n=4/3*t*Math.PI*e.radius**3,r=.4*n*e.radius**2;return{mass:n,inertia:[r,r,r]}}let[n,r,a]=e.size,o=t*n*r*a*(e.shape===`boat`?rc[ic(e)]:1);return{mass:o,inertia:[o*(r*r+a*a)/12,o*(n*n+a*a)/12,o*(n*n+r*r)/12]}}(o),v=this.#u(),y=e=>v*f**2/e,b=new D(N);b.set(0,{center:d(u(c,l(h,this.#a)),1/f),shape:(r=o,nc[r.shape===`boat`?ic(r):r.shape]),extent:g,radius:p(g),velocity:d(t,m/f),inverseMass:_?v/_.mass:0,angularVelocity:d(n,m),rotation:s,inverseInertia:_?_.inertia.map(y):K,...this.#l(a)}),this.#e.queue.writeBuffer(this.buffer,e*N.size,b.data)}#f(e,t){let{cellSize:n}=this.#t,r=l(this.#t.tankOrigin,t),{offsets:i,size:a}=N;this.#r.forEach((t,o)=>{if(t?.collider.density===void 0||t.collider.position!==t.position)return;let s=o*a/4,c=t=>e[s+t/4],{center:l,rotation:u,lift:d}=i;t.lift=c(d)*n,t.collider.position=t.position=[c(l)*n+r[0],c(l+4)*n+r[1]+t.lift,c(l+8)*n+r[2]],t.collider.rotation=t.rotation=[c(u),c(u+4),c(u+8),c(u+12)]})}},sc=new ArrayBuffer(N.size),cc=`// Like shift-particles.wgsl, for solids.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> colliders: array<Collider, MAX_COLLIDERS>;

@compute @workgroup_size(MAX_COLLIDERS)
fn main(@builtin(global_invocation_id) id: vec3u) {
  colliders[id.x].center -= vec3f(params.shift);
}
`,lc=`// Like shift-particles.wgsl, for foam.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> foam: array<FoamParticle>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < arrayLength(&foam)) {
    foam[id.x].position -= vec3f(params.shift);
  }
}
`,uc=`// The tank moved through an endless sea: everything that stays in place gets a new position in it.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> particles: array<StoredParticle>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < params.particleCount) {
    particles[id.x].position = particlePosition(id.x) - vec3f(params.shift);
  }
}
`,dc=`// The sea stays where it is in memory. Only the part that just came into the tank starts out flat.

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
`,el=16,tl=class{#e;#t;#n;#r;constructor(e,t,n){let{params:r,particles:i,format:a,colliders:o,foam:s,sea:c}=n;this.#e=t,this.#t=s.size/M.size,this.#n=t.worldSize[0]*t.worldSize[2],this.#r={particles:z(e,`shift particles`,[a.wgsl,uc],[r,i]),foam:z(e,`shift foam`,[M.wgsl,lc],[r,s]),colliders:z(e,`shift colliders`,[P,cc],[r,o]),sea:z(e,`shift sea`,[R,dr,dc],[r,c.heights,c.flows])}}shiftTowards([e,t]){let{cellSize:n}=this.#e,r=e=>Math.trunc(e/n/el)*el;return[r(e),r(t)]}record(e,t){B(e,this.#r.particles,t),B(e,this.#r.foam,this.#t),B(e,this.#r.colliders),B(e,this.#r.sea,this.#n)}};function nl([e,t],n){let r=(e,t)=>(e%t+t)%t;return[r(e,n[0]),r(t,n[2])]}var q=n(`Particle`,{position:`vec3f`,density:`f32`,velocity:`vec3f`,id:`u32`,affine:`mat3x3f`}),J=n(`CompactParticle`,{position:`vec3f`,id:`u32`,velocity:`vec3f`,densityAndGradient:`u32`,gradient:`vec4u`}),rl=(e,t)=>`
alias StoredParticle = ${e.name};
fn particlePosition(index: u32) -> vec3f { return particles[index].position; }
fn particleVelocity(index: u32) -> vec3f { return particles[index].velocity; }
fn particleDensity(index: u32) -> f32 { return ${t}; }
`,il={size:q.size,offsets:q.offsets,density:{offset:q.offsets.density,atRest:new Uint32Array(new Float32Array([4]).buffer)[0]},wgsl:q.wgsl+rl(q,`particles[index].density`)+r(q,`particles`),storeWgsl:ct(q,`particles`)},al={size:J.size,offsets:J.offsets,density:{offset:J.offsets.densityAndGradient,atRest:function(e){let t=Math.floor(Math.log2(e)),n=Math.round((e/2**t-1)*1024);return(t+15<<10)+n}(4)},wgsl:`${q.wgsl}${J.wgsl}
// Gradients are tiny, and 16 bit floats lose precision close to zero.
const GRADIENT_SCALE = 1024.0;
${rl(J,`unpack2x16float(particles[index].densityAndGradient).x`)}
fn loadParticle(index: u32) -> Particle {
  let first = unpack2x16float(particles[index].densityAndGradient);
  let packed = particles[index].gradient;
  let a = unpack2x16float(packed.x);
  let b = unpack2x16float(packed.y);
  let c = unpack2x16float(packed.z);
  let d = unpack2x16float(packed.w);
  let affine = mat3x3f(first.y, a.x, a.y, b.x, b.y, c.x, c.y, d.x, d.y) * (1.0 / GRADIENT_SCALE);
  return Particle(
    particles[index].position,
    first.x,
    particles[index].velocity,
    particles[index].id,
    affine,
  );
}
`,storeWgsl:`
fn storeParticle(index: u32, item: Particle) {
  let m = item.affine * GRADIENT_SCALE;
  particles[index].position = item.position;
  particles[index].id = item.id;
  particles[index].velocity = item.velocity;
  particles[index].densityAndGradient = pack2x16float(vec2f(item.density, m[0].x));
  particles[index].gradient = vec4u(
    pack2x16float(m[0].yz),
    pack2x16float(m[1].xy),
    pack2x16float(vec2f(m[1].z, m[2].x)),
    pack2x16float(m[2].yz),
  );
}
`};function ol(e){return e?al:il}var sl=`// The way back: replaces every value by the sum of all values before it. \`sums\` already holds that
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
`,cl=`// One level of a prefix sum: adds up every block of values.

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
`,ll=64,ul=class{#e=[];#t=[];constructor(e,t,n){let r=[],i=[],a=`const BLOCK_SIZE = ${ll}u;
`,o=t,s=n;do{s=Math.ceil(s/ll);let t=e.createBuffer({label:`prefix sums`,size:s*4,usage:GPUBufferUsage.STORAGE});if(this.#e.push(t),s>1){let n=z(e,`sum blocks`,[a,cl],[o,t]);r.push({stage:n,blocks:s})}let n=z(e,`spread sums`,[a,sl],[o,t]);i.unshift({stage:n,blocks:s}),o=t}while(s>1);this.#t=[...r,...i]}run(e){for(let{stage:t,blocks:n}of this.#t)B(e,t,n)}destroy(){for(let e of this.#e)e.destroy()}},dl=`// Counts the particles with each sort key.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> particles: array<StoredParticle>;
@group(0) @binding(2) var<storage, read_write> counts: array<atomic<u32>>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= params.particleCount) {
    return;
  }
  atomicAdd(&counts[sortKey(particlePosition(id.x))], 1u);
}
`,eu=`// Copies every particle to its place among the sorted ones. Copies words, so it does not matter how
// particles are stored.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> unsorted: array<u32>;
@group(0) @binding(2) var<storage, read_write> sorted: array<u32>;
// The next free place for a particle with each sort key.
@group(0) @binding(3) var<storage, read_write> places: array<atomic<u32>>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= params.particleCount) {
    return;
  }
  let start = id.x * PARTICLE_WORDS;
  // Both formats start with the position.
  let position = bitcast<vec3f>(vec3u(unsorted[start], unsorted[start + 1u], unsorted[start + 2u]));
  let place = atomicAdd(&places[sortKey(position)], 1u) * PARTICLE_WORDS;
  for (var i = 0u; i < PARTICLE_WORDS; i++) {
    sorted[place + i] = unsorted[start + i];
  }
}
`,tu=`// Sorts into rows along x that are half a cell high and wide. Neighbours in memory are then close
// together, but rarely in the same cell. With whole cells, particles that are processed side by side
// all add to the same nodes and wait for each other, which costs more than it saves.
fn sortKey(position: vec3f) -> u32 {
  let cell = vec3i(floor(position));
  let half = vec2u(fract(position.yz) * 2.0);
  let stored = storedCell(cell);
  let row = 2u * stored.yz + half;
  return stored.x + params.gridSize.x * (row.x + 2u * params.gridSize.y * row.y);
}
`,nu=4,ru=class{#e;#t;#n;#r;#i;#a;#o;constructor(e,{params:t,particles:n,format:r,cellCount:i}){let{STORAGE:a,COPY_DST:o,COPY_SRC:s}=GPUBufferUsage,c=i*nu;this.#e=n,this.#r=r.size,this.#t=e.createBuffer({label:`sorted particles`,size:n.size,usage:a|s}),this.#n=e.createBuffer({label:`particles per key`,size:c*4,usage:a|o}),this.#i=z(e,`count particles`,[R,tu,r.wgsl,dl],[t,n,this.#n]),this.#a=new ul(e,this.#n,c),this.#o=z(e,`scatter particles`,[R,tu,`const PARTICLE_WORDS = ${r.size/4}u;
`,eu],[t,n,this.#t,this.#n])}record(e,t){e.clearBuffer(this.#n);let n=e.beginComputePass({label:`sort particles`});B(n,this.#i,t),this.#a.run(n),B(n,this.#o,t),n.end();let r=t*this.#r;e.copyBufferToBuffer(this.#t,0,this.#e,0,r)}destroy(){this.#t.destroy(),this.#n.destroy(),this.#a.destroy()}},Y=`// Reads what sea-columns.wgsl measured.
fn columnAt(cell: vec2i, origin: vec3i) -> Column {
  if (!isInWindow(cell, origin)) {
    return Column(0.0, 0.0, 0.0);
  }
  let index = columnIndex(cell);
  return Column(columns[index].height, columns[index].flowX, columns[index].flowZ);
}
`,iu=`// After the window moved: particles that it left behind come in on the other side, as still water.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> particles: array<StoredParticle>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= params.particleCount) {
    return;
  }
  let low = vec2f(params.windowOrigin.xz);
  let size = vec2f(params.gridSize.xz);
  var particle = loadParticle(id.x);
  let turns = floor((particle.position.xz - low) / size);
  if (all(turns == vec2f(0.0))) {
    return;
  }
  let inside = particle.position.xz - turns * size;
  particle.position = vec3f(inside.x, particle.position.y, inside.y);
  particle.velocity = vec3f(0.0);
  particle.affine = mat3x3f();
  storeParticle(id.x, particle);
}
`,au=`// Measures the height and flow of the particles in every column of the window, with a small blur.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> grid: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> columns: array<Column>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&columns)) {
    return;
  }
  let size = params.gridSize;
  let stored = vec3u(id.x % size.x, 0u, id.x / size.x);
  let low = params.windowOrigin.xz;
  let cell = cellAt(cellIndex(stored)).xz;
  var momentum = vec2f(0.0);
  var mass = 0.0;
  var area = 0.0;
  for (var z = -1; z <= 1; z++) {
    for (var x = -1; x <= 1; x++) {
      let neighbor = cell + vec2i(x, z);
      if (!isInWindow(neighbor, params.windowOrigin)) {
        continue;
      }
      let weight = f32((2 - abs(x)) * (2 - abs(z)));
      area += weight;
      for (var y = 0; y < i32(size.y); y++) {
        let value = grid[cellIndex(storedCell(vec3i(neighbor.x, y, neighbor.y)))];
        momentum += weight * value.w * value.xz;
        mass += weight * value.w;
      }
    }
  }
  let flow = momentum / max(mass, 1e-6);
  columns[id.x].height = mass / (area * params.restDensity) - params.unsquashedDepth;
  columns[id.x].flowX = flow.x;
  columns[id.x].flowZ = flow.y;
}
`,ou=`// Water flows from high to low. \`flows[i]\` are the speeds into cell i from the cells before it.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> columns: array<Column>;
@group(0) @binding(2) var<storage, read> heights: array<SeaHeight>;
@group(0) @binding(3) var<storage, read_write> flows: array<vec2f>;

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
  // Nothing flows through the walls of the tank.
  flows[id.x] = select(flow, vec2f(0.0), cell == vec2i(0));
}
`,su=`// Water that flows into a cell raises it.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> columns: array<Column>;
@group(0) @binding(2) var<storage, read> flows: array<vec2f>;
@group(0) @binding(3) var<storage, read_write> heights: array<SeaHeight>;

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
  var spreading = outX - into.x + outZ - into.y;

  // Where the share of the particles falls, the sea carries on with their flow.
  if (isInWindow(cell, params.windowOrigin)) {
    let column = columnAt(cell, params.windowOrigin);
    let shareSlope = 0.5 * vec2f(
      share(min(cell + x, seaSize() - 1)) - share(max(cell - x, vec2i(0))),
      share(min(cell + z, seaSize() - 1)) - share(max(cell - z, vec2i(0))),
    );
    spreading += dot(vec2f(column.flowX, column.flowZ), shareSlope);
  }
  let rate = -params.waterDepth * spreading;
  heights[id.x].rate = rate;
  heights[id.x].value = (heights[id.x].value + rate) * calming(cell);
}
`,cu=`// Everything a renderer needs to know about the sea, in cells:
//   red    how far to raise what the particles draw
//   green  height of the water: that of the sea, and the particles as far as they count
//   blue   change of the height of the sea per substep
//   alpha  share of the particles, see \`particleShare\`

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> columns: array<Column>;
@group(0) @binding(2) var<storage, read> heights: array<SeaHeight>;
@group(0) @binding(3) var<uniform> swells: array<SwellWave, MAX_SWELLS>;
@group(0) @binding(4) var map: texture_storage_2d<rgba16float, write>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&heights)) {
    return;
  }
  let cell = seaCell(id.x);
  let sea = heights[id.x].value;
  var lift = sea;
  var height = sea;
  var share = 0.0;
  if (isInWindow(cell, params.windowOrigin)) {
    share = cellShare(cell, params.windowOrigin, params.openSides);
    let column = columnAt(cell, params.windowOrigin).height;
    lift -= (1.0 - share) * column;
    height += share * column;
  }
  let swell = swellAt(vec2f(cell) + 0.5);
  textureStore(
    map,
    cell,
    vec4f(lift + swell.x, height + swell.x, heights[id.x].rate + swell.y, share),
  );
}
`,lu=`// Floating solids at sea. Outside the window there are no particles to carry them, so there they
// follow Archimedes. Everywhere, this works out how the waves of the sea lift and tilt them.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> colliders: array<Collider, MAX_COLLIDERS>;
@group(0) @binding(2) var<storage, read> heights: array<SeaHeight>;
@group(0) @binding(3) var<uniform> swells: array<SwellWave, MAX_SWELLS>;

// Volume of a boat relative to its box, see \`BOAT_FILLS\` in collider.ts.
const BOAT_FULLNESS = 0.36;
// Share of the speed lost per second to the water around it.
const DRAG = 2.0;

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
  return mix(near, far, f.y) + swellAt(position);
}

fn volume(collider: Collider) -> f32 {
  let box = 8.0 * collider.extent.x * collider.extent.y * collider.extent.z;
  if (collider.shape == SHAPE_SPHERE) {
    return box * 0.5236;
  }
  return select(box, box * BOAT_FULLNESS, isBoat(collider.shape));
}

@compute @workgroup_size(MAX_COLLIDERS)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let index = id.x;
  let collider = loadCollider(index);
  if (collider.shape == SHAPE_NONE || collider.inverseMass == 0.0) {
    colliders[index].lift = vec3f(0.0);
    colliders[index].rise = vec3f(0.0);
    return;
  }

  let share = shareAtSea(collider.center.xz, collider.radius);
  if (share > 0.0) {
    let bottom = collider.center.y - collider.extent.y;
    var submerged = clamp((params.waterDepth - bottom) / (2.0 * collider.extent.y), 0.0, 1.0);
    if (collider.shape == SHAPE_SPHERE) {
      submerged = smoothstep(0.0, 1.0, submerged);
    }
    let displaced = params.restDensity * volume(collider) * submerged * share;
    let kept = 1.0 - DRAG * params.timeStep * submerged * share;
    colliders[index].velocity = kept * collider.velocity -
      params.gravity * displaced * collider.inverseMass;
    colliders[index].angularVelocity = kept * collider.angularVelocity;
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
`,uu=`// After the window moved: the sea takes over the water that particles gave up, and hands back what
// they now have a larger share of. The sum stays the same everywhere.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> columns: array<Column>;
@group(0) @binding(2) var<storage, read_write> heights: array<SeaHeight>;
@group(0) @binding(3) var<storage, read_write> flows: array<vec2f>;

// Height and flow that change hands in a cell.
fn takenOver(cell: vec2i) -> vec3f {
  if (!isInWindow(cell, params.previousOrigin)) {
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
`,du=`// Pulls water near the pointer ray towards the pointer's velocity.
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
`,ed=8,td=8,nd=12,rd=class{map;#e;#t;#n;heights;#r;flows;swells;#i;#a;#o;#s;#c;#l;#u;constructor(e,t,n){let{worldSize:r,gridSize:i}=t,{params:a,particles:o,format:s,grid:c,colliders:l}=n;this.#e=e,this.#t=r[0]*r[2],this.#n=i[0]*i[2];let u=(t,n)=>e.createBuffer({label:t,size:n,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC});this.#r=u(`water columns`,this.#n*nd),this.heights=u(`sea heights`,this.#t*ed),this.flows=u(`sea flows`,this.#t*td),this.swells=e.createBuffer({label:`swells`,size:dt.size*8,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.map=e.createTexture({label:`sea map`,size:[r[0],r[2]],format:`rgba16float`,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING});let d=[R,dr],f=nn+an;this.#i=z(e,`move window`,[s.wgsl,s.storeWgsl,iu],[a,o]),this.#a=z(e,`sea takes over`,[...d,Y,uu],[a,this.#r,this.heights,this.flows]),this.#o=z(e,`sea flows`,[...d,Y,du,ou],[a,this.#r,this.heights,this.flows]),this.#s=z(e,`sea heights`,[...d,Y,su],[a,this.#r,this.flows,this.heights]),this.#c=z(e,`sea solids`,[...d,f,P,F,lu],[a,l,this.heights,this.swells]),this.#l=z(e,`sea columns`,[...d,au],[a,c,this.#r]),this.#u=z(e,`sea map`,[...d,Y,f,cu],[a,this.#r,this.heights,this.swells,this.map.createView()])}moveWindow(e,t){B(e,this.#a,this.#t),B(e,this.#i,t)}substep(e){B(e,this.#o,this.#t),B(e,this.#s,this.#t),B(e,this.#c)}finish(e){B(e,this.#l,this.#n),B(e,this.#u,this.#t)}clear(){let e=this.#e.createCommandEncoder({label:`clear sea`});for(let t of[this.#r,this.heights,this.flows])e.clearBuffer(t);this.#e.queue.submit([e.finish()])}destroy(){for(let e of[this.#r,this.heights,this.flows])e.destroy();this.swells.destroy(),this.map.destroy()}},id=`// WGSL has no floating point atomics, so particles add to the grid in fixed point.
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
`,ad=`// Step 4 of 4: particles read the new velocity back from the grid and move.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> particles: array<StoredParticle>;
@group(0) @binding(2) var<storage, read> grid: array<vec4f>;
@group(0) @binding(3) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;

// Density is measured with a smooth kernel that reaches into solids, where there is no water. It
// reads too low there, so water would pack against the solid and lift it less than it should. This
// is the share of the kernel outside a flat solid at the given distance. The exact form is an erf.
fn openShare(position: vec3f) -> f32 {
  var share = 1.0;
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
    if (colliders[i].shape != SHAPE_NONE) {
      share *= 0.5 + 0.5 * tanh(1.2 * colliderSurface(loadCollider(i), position).distance);
    }
  }
  return max(share, 0.3);
}

const WALL_MARGIN = 0.001;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= params.particleCount) {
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
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
    if (colliders[i].shape == SHAPE_NONE) {
      continue;
    }
    let surface = colliderSurface(loadCollider(i), position);
    position -= surface.normal * min(surface.distance, 0.0);
  }
  if (params.isLooped == 1) {
    let width = f32(params.gridSize.x);
    position.x -= width * floor(position.x / width);
  }
  let low = vec3f(params.windowOrigin);
  let high = low + vec3f(params.gridSize);
  position = clamp(position, low + WALL_MARGIN, high - WALL_MARGIN);

  storeParticle(id.x, Particle(position, density, velocity, particles[id.x].id, affine));
}
`,od=`// Step 3 of 4: floating solids react to the water, fall, turn and bounce off the tank, if it has walls.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> colliders: array<Collider, MAX_COLLIDERS>;
@group(0) @binding(2) var<storage, read_write> reactions: array<Reaction, MAX_COLLIDERS>;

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

@compute @workgroup_size(MAX_COLLIDERS)
fn main(@builtin(global_invocation_id) id: vec3u) {
  let index = id.x;
  var collider = loadCollider(index);
  if (collider.shape == SHAPE_NONE || collider.inverseMass == 0.0) {
    return;
  }
  // At the edge of the window, particles press on one side only. Take just the lift from them there.
  let balance = saturate(1.0 - 2.0 * shareAtSea(collider.center.xz, collider.radius));
  let force = takeForce(index) * vec3f(balance, 1.0, balance);
  let torque = collider.radius * takeTorque(index) * balance;

  collider.velocity += (force + collider.push) * collider.inverseMass + params.gravity;
  let localTorque = unrotate(
    collider.rotation,
    torque + collider.twist + ballastTorque(collider),
  );
  collider.angularVelocity += rotate(collider.rotation, localTorque * collider.inverseInertia);
  collider.angularVelocity *= SPIN_KEPT;
  collider.velocity = clamp(collider.velocity, vec3f(-0.5), vec3f(0.5));

  collider.center += collider.velocity;
  collider.rotation = turned(collider.rotation, collider.angularVelocity);

  // An endless sea has no bottom for solids either, so nothing floating can run aground.
  if (params.isEndless == 1) {
    storeCollider(index, collider);
    return;
  }
  let size = params.worldSize;
  let margin = min(reach(collider), 0.5 * size);
  let inside = clamp(collider.center, margin, size - margin);
  let hit = inside != collider.center;
  let inwards = (inside - collider.center) * collider.velocity > vec3f(0.0);
  collider.velocity = select(collider.velocity, -BOUNCE * collider.velocity, hit & !inwards);
  collider.center = inside;

  storeCollider(index, collider);
}
`,sd=`// Step 1 of 4: every particle adds its mass, momentum and internal forces to nearby grid nodes.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> particles: array<StoredParticle>;
@group(0) @binding(2) var<storage, read_write> accumulator: array<AccumulatorCell>;

const BULK_VISCOSITY = 0.2;

// Tait equation of state.
fn pressureAt(density: f32) -> f32 {
  let ratio = density / params.restDensity;
  let ratio2 = ratio * ratio;
  return params.stiffness * (ratio2 * ratio2 * ratio2 * ratio - 1.0);
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= params.particleCount) {
    return;
  }
  let particle = loadParticle(id.x);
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
  let affineMomentum = particle.affine - stress * (4.0 / density);

  let fraction = fractionAt(particle.position);
  let weights = weightsAt(fraction);
  let nodes = nodesAround(vec3i(floor(particle.position)));
  for (var z = 0; z < 3; z++) {
    for (var y = 0; y < 3; y++) {
      for (var x = 0; x < 3; x++) {
        let weight = weights[x].x * weights[y].y * weights[z].z;
        let toNode = vec3f(vec3i(x, y, z) - 1) - fraction;
        let node = nodeIndex(nodes, x, y, z);
        let momentum = weight * nodeMirror(nodes, x, y, z) *
          (particle.velocity + affineMomentum * toNode);
        atomicAdd(&accumulator[node].momentumX, toFixed(momentum.x));
        atomicAdd(&accumulator[node].momentumY, toFixed(momentum.y));
        atomicAdd(&accumulator[node].momentumZ, toFixed(momentum.z));
        atomicAdd(&accumulator[node].mass, toFixed(weight));
      }
    }
  }
}
`,cd=`// What the water did to each floating solid during a substep, in fixed point.
//
// Torque is divided by the solid's radius, so it stays in the same range as the force.
const REACTION_SCALE = 16384.0;

struct Reaction {
  force: array<atomic<i32>, 3>,
  torque: array<atomic<i32>, 3>,
}
`,ld=`// Replaces the oldest particles by new ones. Only needed once sorting has mixed up the order.

struct Incoming {
  // Id of the first particle to replace.
  first: u32,
  count: u32,
  // Ids go up to here and then start again at zero.
  capacity: u32,
  words: array<u32>,
}

@group(0) @binding(0) var<storage, read> incoming: Incoming;
@group(0) @binding(1) var<storage, read_write> words: array<u32>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= incoming.capacity) {
    return;
  }
  let start = id.x * PARTICLE_WORDS;
  let place = (words[start + ID_WORD] + incoming.capacity - incoming.first) % incoming.capacity;
  if (place >= incoming.count) {
    return;
  }
  for (var i = 0u; i < PARTICLE_WORDS; i++) {
    words[start + i] = incoming.words[place * PARTICLE_WORDS + i];
  }
}
`,ud=`// Step 2 of 4: turn accumulated momentum into velocity, then apply gravity, stirring and solids.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> accumulator: array<AccumulatorCell>;
// xyz is velocity, w is mass.
@group(0) @binding(2) var<storage, read_write> grid: array<vec4f>;
@group(0) @binding(3) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;
@group(0) @binding(4) var<storage, read_write> reactions: array<Reaction, MAX_COLLIDERS>;

// Cells per substep. Only reached by stray droplets and very fast colliders.
const MAX_SPEED = 0.9;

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

// Gives a floating solid the momentum it took from the water. This is what makes things float.
fn react(index: u32, arm: vec3f, momentum: vec3f) {
  let torque = cross(arm, momentum) / colliders[index].radius;
  for (var axis = 0; axis < 3; axis++) {
    atomicAdd(&reactions[index].force[axis], i32(round(momentum[axis] * REACTION_SCALE)));
    atomicAdd(&reactions[index].torque[axis], i32(round(torque[axis] * REACTION_SCALE)));
  }
}

// Free-slip solids: water can slide along or leave them, but not enter.
fn collideWithSolids(velocity: vec3f, position: vec3f, mass: f32) -> vec3f {
  var result = velocity;
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
    if (colliders[i].shape == SHAPE_NONE) {
      continue;
    }
    let collider = loadCollider(i);
    let surface = colliderSurface(collider, position);
    if (surface.distance >= 0.0) {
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

  let position = vec3f(cellAt(index)) + 0.5;

  var velocity = momentum / mass + params.gravity;
  velocity = drive(velocity, position);
  velocity *= 1.0 - edgeDamping(position.xz);
  velocity = stir(velocity, position);
  velocity = collideWithSolids(velocity, position, mass);
  velocity *= min(1.0, MAX_SPEED / max(length(velocity), 1e-6));
  grid[index] = vec4f(velocity, mass);
}
`,dd=`// Lists the particles that can be seen: those without full cells all around them.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> particles: array<StoredParticle>;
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
  if (id.x >= params.particleCount) {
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
`,ef=`
struct SurfaceList {
  vertexCount: u32,
  count: atomic<u32>,
  firstVertex: u32,
  firstInstance: u32,
  particles: array<u32>,
}
`,tf=new Uint32Array([4,0,0,0]),nf=class{buffer;#e;#t;constructor(e,{params:t,particles:n,grid:r,format:i,maxParticles:a}){this.#e=e;let{STORAGE:o,INDIRECT:s,COPY_DST:c,COPY_SRC:l}=GPUBufferUsage;this.buffer=e.createBuffer({label:`surface particles`,size:tf.byteLength+a*4,usage:o|s|c|l}),this.#t=z(e,`find surface`,[R,i.wgsl,ef,dd],[t,n,r,this.buffer])}reset(){this.#e.queue.writeBuffer(this.buffer,0,tf)}step(e,t){B(e,this.#t,t)}destroy(){this.buffer.destroy()}};function rf(e,{cellSize:t,timeStep:n},{time:r,corner:i,depth:a,gravity:o}){let s=new D(dt,8);return e.slice(0,8).forEach(({height:e,length:c,direction:l},u)=>{let d=Math.hypot(...l);if(!(e>0&&c>0&&d>0))return;let f=l[0]/d,p=l[1]/d,m=2*Math.PI/c,h=Math.sqrt(Math.max(o,0)*m*Math.tanh(m*a)),g=m*(f*i[0]+p*i[2])-h*r;s.set(u,{slope:[f*m*t,p*m*t],phase:g%(2*Math.PI),frequency:h*n,amplitude:e/2/t,steepness:m*e/2})}),s.data}function af({gridSize:e,worldSize:t,tankOrigin:n,cellSize:r,sea:i},a){let o=(i,a)=>{let o=Math.round((a-n[i])/r-e[i]/2);return Math.min(Math.max(o,0),t[i]-e[i])},s=o(0,a[0]),c=o(2,a[1]),l=e=>e||i?.isEndless?1:0;return{origin:[s,0,c],openSides:[l(s>0),l(c>0),l(s+e[0]<t[0]),l(c+e[2]<t[2])]}}var of=2**18,sf=16,cf=16,lf=24,uf=.02,df=.08,ep=.12,tp=.15,np=class{device;config;particleBuffer;colliders;foam;format;surface;sea;sortInterval=0;findsSurface=!1;#e=new D(ut);#t;#n;#r;#i;#a;#o;#s;#c;#l;#u=null;#d=0;#f=0;#p=0;#m=null;#h=0;#g=!1;#_=!1;#v;#y=[0,0];#b;#x=[0,0];#S=[];#C=null;#w=0;constructor(e,t,n={}){this.device=e,this.config=t;let{gridSize:r,maxParticles:i}=t;this.format=ol(n.compactParticles??!1),this.#v=af(t,this.#y),this.#a=r[0]*r[1]*r[2];let a=(t,n,r)=>e.createBuffer({label:t,size:n,usage:r}),{STORAGE:o,UNIFORM:s,COPY_DST:c,COPY_SRC:l}=GPUBufferUsage;this.particleBuffer=a(`particles`,i*this.format.size,o|c|l),this.#r=a(`grid accumulator`,this.#a*sf,o),this.#i=a(`grid`,this.#a*cf,o),this.#t=a(`simulation params`,ut.size,s|c),this.#n=a(`collider reactions`,16*lf,o),this.colliders=new oc(e,t),this.#e.set(0,{gridSize:r,restDensity:4,stiffness:t.stiffness,timeStep:t.timeStep,cellSize:t.cellSize,densityCorrection:t.densityCorrection,isLooped:+!!t.isLooped,streamStrength:1-Math.exp(-t.timeStep/df),streamReach:r[0]*ep,hasSea:+!!t.sea,worldSize:t.worldSize,edgeWidth:t.sea?.edgeWidth??2,isEndless:+!!t.sea?.isEndless}),this.setViscosity(t.viscosity);let u=[P,F];this.#o=z(e,`particles to grid`,[R,this.format.wgsl,lr,id,sd],[this.#t,this.particleBuffer,this.#r]),this.#s=z(e,`update grid`,[...u,R,du,id,cd,ud],[this.#t,this.#r,this.#i,this.colliders.buffer,this.#n]),this.#c=z(e,`move colliders`,[...u,R,rn,cd,od],[this.#t,this.colliders.buffer,this.#n]),this.#l=z(e,`grid to particles`,[...u,R,this.format.wgsl,this.format.storeWgsl,lr,ad],[this.#t,this.particleBuffer,this.#i,this.colliders.buffer]);let d={params:this.#t,particles:this.particleBuffer,format:this.format,grid:this.#i,colliders:this.colliders.buffer};this.sea=t.sea&&new rd(e,t,d),this.foam=new ci(e,{...d,seaFlows:this.sea?.flows??null,capacity:Math.min(n.maxFoam??of,i),liveOnly:n.liveFoamOnly??!0}),this.surface=new nf(e,{...d,maxParticles:i}),this.#b=this.sea&&t.sea?.isEndless?new tl(e,t,{...d,foam:this.foam.buffer,sea:this.sea}):null}get particleCount(){return this.#d}get surfaceIsCurrent(){return this.#_}get coveredArea(){let{cellSize:e,gridSize:t}=this.config,n=l(this.#T,d(this.#v.origin,e));return{min:n,max:l(n,d(t,e))}}get drift(){let[e,t]=this.#x;return[e*this.config.cellSize,0,t*this.config.cellSize]}get#T(){return l(this.config.tankOrigin,this.drift)}get waterDepth(){return no(this.config,this.#E,this.#p)*this.config.cellSize}get#E(){let{gridSize:e}=this.config;return this.#d/(4*e[0]*e[2])}moveWindow(e){this.#y=e,this.#d>0||this.#O().some(e=>e!==0)&&this.colliders.jump(this.drift)}setSwells(e){this.#S=e}addParticles(e,t=[0,0,0]){let{maxParticles:n}=this.config,r=Math.min(e.length/3,n);if(r===0)return;let i=this.#j(e,r,t);this.#g&&this.#d===n?this.#N(i,r):this.#M(i,r),this.#f=(this.#f+r)%n,this.#d=Math.min(this.#d+r,n),this.#_=!1}clear(){this.#d=0,this.#f=0,this.#g=!1,this.#h=0,this.#_=!1,this.foam.clear(),this.sea?.clear()}setGravity(e){let{timeStep:t,cellSize:n}=this.config,[r,i,a]=d(e,t**2/n);this.#p=-i,this.#b?this.#e.set(0,{gravity:[0,i,0]}):this.#e.set(0,this.sea?{gravity:[0,i,0],tilt:[r,a]}:{gravity:[r,i,a]})}setViscosity(e){let{timeStep:t,cellSize:n}=this.config,r=e*t/n**2;this.#e.set(0,{viscosity:Math.min(r,tp)})}setStream(e){this.#e.set(0,{streamSpeed:this.#P([e,0,0])[0]})}setStir(e){this.#C=e}#D(){let e=this.#C;e?this.#e.set(0,{stirOrigin:function(e,t){let{tankOrigin:n,cellSize:r}=e;return[(t[0]-n[0])/r,(t[1]-n[1])/r,(t[2]-n[2])/r]}(this.config,u(e.origin,this.drift)),stirDirection:e.direction,stirRadius:e.radius/this.config.cellSize,stirVelocity:this.#P(e.velocity),stirStrength:1-Math.exp(-this.config.timeStep/uf)}):this.#e.set(0,{stirStrength:0})}setColliders(e,t){this.colliders.update(e,t)}step(e,t){if(t===0||this.#d===0)return;let n=this.#v,[r,i]=this.#O(),a=r!==0||i!==0,o=u(n.origin,[r,0,i]),s=nl(this.#x,this.config.gridSize);if(a&&(this.colliders.drift=this.drift),this.#D(),this.#k(t),this.#e.set(0,{particleCount:this.#d,substeps:t,waterDepth:this.waterDepth/this.config.cellSize,unsquashedDepth:this.#E,windowOrigin:this.#v.origin,openSides:this.#v.openSides,previousOrigin:o,previousOpenSides:n.openSides,shift:[r,0,i],gridOffset:[s[0],0,s[1]],seaOffset:nl(this.#x,this.config.worldSize)}),this.device.queue.writeBuffer(this.#t,0,this.#e.data),a){let t=e.beginComputePass({label:`drift`});this.#b?.record(t,this.#d),t.end()}this.#A(e);let c=e.beginComputePass({label:`fluid simulation`});this.#v.origin.some((e,t)=>e!==o[t])&&this.sea?.moveWindow(c,this.#d);for(let e=0;e<t;e++)B(c,this.#o,this.#d),B(c,this.#s,this.#a),B(c,this.#c),this.sea?.substep(c),B(c,this.#l,this.#d);this.foam.step(c,this.#d),this.sea?.finish(c),this.findsSurface&&(this.surface.reset(),this.surface.step(c,this.#d)),this.#_=this.findsSurface,c.end()}destroy(){this.particleBuffer.destroy(),this.#r.destroy(),this.#i.destroy(),this.#t.destroy(),this.#n.destroy(),this.colliders.destroy(),this.foam.destroy(),this.surface.destroy(),this.sea?.destroy(),this.#m?.destroy()}#O(){let{cellSize:e}=this.config,t=()=>[this.#y[0]-this.#x[0]*e,this.#y[1]-this.#x[1]*e],n=this.#b?.shiftTowards(t())??[0,0];return this.#x=[this.#x[0]+n[0],this.#x[1]+n[1]],this.#v=af(this.config,t()),n}#k(e){let{timeStep:t,cellSize:n}=this.config;if(this.#w+=e*t,!this.sea)return;let r=rf(this.#S,this.config,{time:this.#w,corner:this.#T,depth:this.waterDepth,gravity:this.#p*n/t**2});this.device.queue.writeBuffer(this.sea.swells,0,r)}#A(e){this.sortInterval<=0||this.#h-->0||(this.#h=this.sortInterval-1,this.#m??=new ru(this.device,{params:this.#t,particles:this.particleBuffer,format:this.format,cellCount:this.#a}),this.#m.record(e,this.#d),this.#g=!0)}#j(e,t,n){let{size:r,offsets:i,density:a}=this.format,{cellSize:o,maxParticles:s}=this.config,c=this.#T,l=new Uint32Array(t*r/4),u=new Float32Array(l.buffer),d=this.#P(n);for(let n=0;n<t;n++){let t=n*r/4;for(let r=0;r<3;r++){let a=e[n*3+r];u[t+i.position/4+r]=(a-c[r])/o}u.set(d,t+i.velocity/4),l[t+a.offset/4]=a.atRest,l[t+i.id/4]=(this.#f+n)%s}return l}#M(e,t){let{size:n}=this.format,{queue:r}=this.device,i=Math.min(t,this.config.maxParticles-this.#f),a=this.#f*n;r.writeBuffer(this.particleBuffer,a,e.buffer,0,i*n),i<t&&r.writeBuffer(this.particleBuffer,0,e.buffer,i*n)}#N(e,t){let{size:n,offsets:r}=this.format,i=new Uint32Array([this.#f,t,this.config.maxParticles]),a=this.device.createBuffer({label:`incoming particles`,size:i.byteLength+e.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});this.device.queue.writeBuffer(a,0,i),this.device.queue.writeBuffer(a,i.byteLength,e),this.#u??=ri(this.device,`recycle particles`,[`const PARTICLE_WORDS = ${n/4}u;
const ID_WORD = ${r.id/4}u;
`,ld]);let o=ii(this.device,this.#u,[a,this.particleBuffer]),s=this.device.createCommandEncoder({label:`recycle particles`}),c=s.beginComputePass({label:`recycle particles`});B(c,o,this.#d),c.end(),this.device.queue.submit([s.finish()]),a.destroy()}#P(e){return d(e,this.config.timeStep/this.config.cellSize)}},rp=.25;function ip(e,t,n){let r=n=>Math.max(0,Math.floor((e.max[n]-e.min[n])/t+1e-6)),[i,a,o]=[r(0),r(1),r(2)],s=(t,n)=>(e.max[t]-e.min[t])/Math.max(n,1),[c,l]=[s(0,i),s(2,o)],u=new Float32Array(i*a*o*3),d=()=>.5+(n()-.5)*rp,f=0;for(let n=0;n<a;n++)for(let r=0;r<o;r++)for(let a=0;a<i;a++)u[f++]=e.min[0]+(a+d())*c,u[f++]=e.min[1]+(n+d())*t,u[f++]=e.min[2]+(r+d())*l;return u}var ap={width:2,height:1,depth:1},op=.4,sp=.6,cp=58,lp=[1.5,2],up=1,dp=.18;async function em(e,t={}){let n=await o();try{let r=await c(n,()=>new tm(n,e,t));return(t.autoplay??!0)&&r.play(),r}catch(e){throw n.destroy(),e}}var tm=class{tank;colliders;emitters;camera;#e;#t;#n;#r;#i;#a;#o=new us;#s;#c;#l;#u=new Set;#d;#f;#p;#m=new nt;#h;#g;#_;#v;#y;#b;#x=0;#S=0;#C=!1;constructor(e,t,n){let{fill:r=op,gravity:o=[0,-9.81,0]}=n;if(typeof r==`number`&&!(r>=0&&r<=1))throw new i(`invalid-option`,`fill must be between 0 and 1`);let{realTimeFps:s=cp}=n;if(!(s>0))throw new i(`invalid-option`,`realTimeFps must be greater than 0`);if(n.endless&&!n.detailArea)throw new i(`invalid-option`,`endless needs a detailArea`);if(n.swell?.length&&!n.detailArea)throw new i(`invalid-option`,`swell needs a detailArea`);let c=n.tank??ap,l=ee(n.performance),u=nm(n,c,r),f=function(e){let{tank:t,cells:n,gravity:r,viscosity:a,maxFill:o}=e;if(U(`tank.width`,t.width),U(`tank.height`,t.height),U(`tank.depth`,t.depth),U(`cells`,n),!(o>0&&o<=1))throw new i(`invalid-option`,`maxFill must be greater than 0 and at most 1`);if(!(a>=0))throw new i(`invalid-option`,`viscosity cannot be negative`);let{window:s,stepSize:c=ua}=e;s&&(U(`detailArea.width`,s.width),U(`detailArea.depth`,s.depth),U(`detailArea.edge`,s.edge));let l={width:Math.min(s?.width??1/0,t.width),depth:Math.min(s?.depth??1/0,t.depth)},u=l.width*t.height*l.depth,f=Math.cbrt(u/n),m=e=>Math.max(oa,Math.round(e/f)),h=[m(l.width),m(t.height),m(l.depth)],g=s!==void 0&&(e.isEndless??!1),_=g?80:0,v=[Math.max(m(t.width),h[0]+_),h[1],Math.max(m(t.depth),h[2]+_)],[y,b,x]=d(v,f),S={width:y,height:b,depth:x},C=Math.max(p(r),eo),w=Math.min(e.maxWaterDepth??S.height,S.height);U(`maxWaterDepth`,w);let ee=la*Math.sqrt(C*w),T=c*f/ee;return{tank:S,tankOrigin:[-S.width/2,0,-S.depth/2],cellSize:f,particleSpacing:f/Math.cbrt(4),timeStep:T,gridSize:h,worldSize:v,sea:s?{edgeWidth:Math.max(s.edge/f,sa),isEndless:g}:null,maxParticles:Math.min(Math.ceil(h[0]*h[1]*h[2]*4*o),da),stiffness:4*c**2/ca,viscosity:a,isLooped:e.isLooped??!1,densityCorrection:1-Math.exp(-T/to)}}({tank:c,window:u,isEndless:n.endless??!1,cells:rm(n,{...c,...u},r),stepSize:l.stepSize,maxWaterDepth:function(e,t,n){if(e!==`water`)return e===`tank`?void 0:e;let r=typeof n==`number`?t.height*n:Math.max(...n.map(({max:e})=>e[1]));return r>0?r:void 0}(l.maxWaterDepth,c,r),gravity:o,viscosity:n.viscosity??1e-6,isLooped:n.stream!==void 0,maxFill:n.maxFill??Math.max(sp,typeof r==`number`?r:0)});if(f.maxParticles*ol(l.compactParticles).size>e.limits.maxStorageBufferBindingSize)throw new i(`invalid-option`,`This GPU cannot hold that many particles`);this.#h=l,this.#p=this.#g=n.detailArea?.center??[0,0],this.#_=n.swell??[],this.#v=n.appearance??{};let m=ne(this.#v,f.tank.height),h=t.getContext(`webgpu`);if(!h)throw new i(`unsupported`,`The canvas already has a different kind of context`);let g=navigator.gpu.getPreferredCanvasFormat();h.configure({device:e,format:g,alphaMode:`premultiplied`}),this.#e=e,this.#t=t,this.#n=h,this.#y=o,this.#b=n.stream??null,this.#f=n.pixelRatio??Math.min(Math.max(devicePixelRatio,lp[0]),lp[1]),this.tank=f.tank,this.colliders=n.colliders??[],this.emitters=n.emitters??[];let{width:_,height:v,depth:b}=f.tank,x=f.tankOrigin,S=[_/2,v,b/2];this.#d=typeof r==`number`?r:r.map(e=>function(e,t,n){let r=e=>[Math.min(Math.max(e[0],t[0]),n[0]),Math.min(Math.max(e[1],t[1]),n[1]),Math.min(Math.max(e[2],t[2]),n[2])];return{min:r(e.min),max:r(e.max)}}(e,x,S)),this.#r=new np(e,f,l),this.#r.moveWindow(this.#g);let C=f.sea?.isEndless??!1,w=C?this.#r.coveredArea:{min:x,max:S};this.camera=new ce(w.min,w.max,n.camera,C?{viewDistance:2*un(f)}:{}),this.#r.foam.enabled=m.foam>0,this.#i=new cs(h,g,this.#r,m,l),this.#T(),this.#a=new ds(f.timeStep,1/s);let T=()=>C?this.#r.coveredArea:w;this.#s=new y(t,this.camera,T,{stir:n.interaction?.stir??!0,orbit:n.interaction?.orbit??!0}),this.reset();let E=e=>{this.#C||(this.destroy(),n.onError?.(e))};e.lost.then(e=>{e.reason!==`destroyed`&&E(new i(`device-lost`,e.message))}),e.addEventListener(`uncapturederror`,({error:e})=>{E(new i(`gpu-error`,e.message))}),this.#c=new a(t,e=>this.#E(e)),this.#l=new ResizeObserver(()=>this.#D()),this.#l.observe(t)}get gravity(){return this.#y}set gravity(e){this.#y=e}get stream(){return this.#b}set stream(e){if(this.#b===null)throw new i(`invalid-option`,`Pass the stream option to createWater first`);this.#b=e}set viscosity(e){this.#r.setViscosity(e)}setAppearance(e){this.#v={...this.#v,...e};let t=ne(this.#v,this.tank.height);this.#r.foam.enabled=t.foam>0,this.#i.setAppearance(t)}get performance(){return this.#h}setPerformance(e){this.#h=T(this.#h,e),this.#i.performance=this.#h,this.#T()}get detailCenter(){return this.#g}set detailCenter(e){this.#g=e,this.#r.moveWindow(e)}get swell(){return this.#_}set swell(e){this.#_=e}get particleCount(){return this.#r.particleCount}get time(){return this.#x}get playing(){return this.#c.running}play(){this.#C||(this.#c.running=!0)}pause(){this.#c.running=!1}reset(){let e=b(1);this.#S=this.#x,this.#r.clear(),this.detailCenter=this.#p,this.#r.colliders.reset();for(let t of this.#w())this.#r.addParticles(ip(t,this.#r.config.particleSpacing,e),[this.#b??0,0,0]);this.#r.setColliders(this.colliders,0)}onFrame(e){return this.#u.add(e),()=>this.#u.delete(e)}destroy(){this.#C||(this.#C=!0,this.#c.destroy(),this.#l.disconnect(),this.#s.destroy(),this.#i.destroy(),this.#r.destroy(),this.#n.unconfigure(),this.#e.destroy())}#w(){if(typeof this.#d!=`number`)return this.#d;let{min:e,max:t}=this.#r.coveredArea;return[{min:e,max:[t[0],this.tank.height*this.#d,t[2]]}]}#T(){this.#r.sortInterval=this.#h.sortInterval,this.#r.findsSurface=this.#h.skipHiddenParticles}#E(e){for(let t of this.#u)t(e);let{targetFps:t,minPixelRatio:n}=this.#h;this.#m.update(e,t,n/this.#f)&&this.#O();let{config:r}=this.#r,i=this.#a.advance(e),a=i*r.timeStep;this.#x+=a;let o=this.#x-this.#S>up;this.#r.foam.spawns=o||typeof this.#d!=`number`,this.#r.setGravity(this.#y),this.#r.setSwells(this.#_),this.#r.setStream(this.#b??0),this.#r.setStir(this.#s.stir(e)),this.#r.setColliders(this.colliders,e);for(let e of this.emitters){let t=this.#o.emit(e,a,r.particleSpacing);this.#r.addParticles(t,e.velocity)}this.#A(e=>{this.#r.step(e,i),this.#r.colliders.recordRead(e),this.#k(e)}),this.#r.colliders.finishRead()}#D(){this.#O()&&this.#A(e=>this.#k(e))}#O(){let{clientWidth:e,clientHeight:t}=this.#t;if(e===0||t===0)return!1;let n=this.#e.limits.maxTextureDimension2D,r=this.#f*this.#m.scale;return this.#t.width=Math.min(Math.round(e*r),n),this.#t.height=Math.min(Math.round(t*r),n),!0}#k(e){let t=this.#t.width/this.#t.height,n=this.camera.frame(t,this.#r.drift);this.#i.render(e,n,this.#h.smoothMotion?this.#a.ahead:0)}#A(e){let t=this.#e.createCommandEncoder({label:`water frame`});e(t),this.#e.queue.submit([t.finish()])}};function nm({detailArea:e,stream:t},n,r){if(!e)return;if(typeof r!=`number`)throw new i(`invalid-option`,`detailArea needs fill to be a number`);if(t!==void 0)throw new i(`invalid-option`,`detailArea does not work with stream`);let{width:a,depth:o,edge:s=dp*Math.min(a,o)}=e;return{width:Math.min(a,n.width),depth:Math.min(o,n.depth),edge:s}}function rm({quality:e=`medium`,particles:t},n,r){if(t===void 0){if(!(e in aa))throw new i(`invalid-option`,`Unknown quality "${String(e)}"`);return aa[e]}if(!(t>0))throw new i(`invalid-option`,`particles must be greater than 0`);let a=typeof r==`number`?r:r.reduce((e,{min:t,max:n})=>e+(n[0]-t[0])*(n[1]-t[1])*(n[2]-t[2]),0)/(n.width*n.height*n.depth);if(!(a>0))throw new i(`invalid-option`,`particles needs some starting water to size the grid`);return t/(4*a)}var im=.08,am=.5,om=class{heading=0;turnRate=0;sideSpeed=0;#e=0;#t=0;#n=null;update(e,t){let[n,,r]=e.position,[i,,a]=tc(e.rotation??[0,0,0,1],[1,0,0]);this.heading=Math.atan2(-a,i);let o=this.#n;if(this.#n={x:n,z:r,heading:this.heading},!o||Math.hypot(n-o.x,r-o.z)>am){this.turnRate=this.sideSpeed=this.#e=this.#t=0;return}let s=1-Math.exp(-t/im);this.turnRate+=(sm(this.heading-o.heading)/t-this.turnRate)*s,this.#e+=((n-o.x)/t-this.#e)*s,this.#t+=((r-o.z)/t-this.#t)*s,this.sideSpeed=-this.#e*Math.sin(this.heading)-this.#t*Math.cos(this.heading)}},sm=e=>Math.atan2(Math.sin(e),Math.cos(e)),cm={ArrowUp:`forward`,KeyW:`forward`,ArrowDown:`back`,KeyS:`back`,ArrowLeft:`left`,KeyA:`left`,ArrowRight:`right`,KeyD:`right`},lm={slow:.45,normal:1,fast:1.9},um=.5,dm=160,eh=60,th=250,nh=.35,rh=class{#e=new Map;#t=null;#n=new om;#r=x.workboat;#i=lm.normal;#a=0;#o=0;constructor(e,t){st(t,e=>this.#i=lm[e.dataset.speed]),addEventListener(`keydown`,e=>this.#s(e)),addEventListener(`keyup`,e=>this.#e.delete(e.code)),addEventListener(`blur`,()=>this.#e.clear());for(let t of e){let e=t.dataset.command;t.addEventListener(`pointerdown`,n=>{t.setPointerCapture(n.pointerId),this.#e.set(`pointer ${n.pointerId}`,e)}),t.addEventListener(`lostpointercapture`,e=>{this.#e.delete(`pointer ${e.pointerId}`)}),t.addEventListener(`contextmenu`,e=>e.preventDefault())}}get heading(){return this.#n.heading}takeOver(e,t){this.#t=e,this.#r=t,this.#a=0,this.#o=0,this.#n=new om}update(e){if(!this.#t||e<=0)return;let t=1-Math.exp(-e/nh);this.#a+=(this.#c(`forward`,`back`)-this.#a)*t,this.#o+=(this.#c(`left`,`right`)-this.#o)*t,this.#n.update(this.#t,e);let{heading:n,turnRate:r,sideSpeed:i}=this.#n,a=this.#a<-.1,o=this.#a*this.#i*this.#r.thrust*(a?um:1),s=-i*th*ih(this.#r),c=[Math.cos(n),-Math.sin(n)],l=[-Math.sin(n),-Math.cos(n)];this.#t.force=[c[0]*o+l[0]*s,0,c[1]*o+l[1]*s];let u=this.#o*this.#r.turnRate*(a?-1:1),d=u*eh+(u-r)*dm;this.#t.torque=[0,d*function(e){let t=({size:[e,,t]})=>e*e+t*t;return ih(e)*t(e)/t(x.workboat)}(this.#r),0]}#s(e){let t=cm[e.code];!t||e.ctrlKey||e.metaKey||e.altKey||e.target instanceof HTMLInputElement&&e.code.startsWith(`Arrow`)||(e.preventDefault(),this.#e.set(e.code,t))}#c(e,t){let n=[...this.#e.values()];return Number(n.includes(e))-Number(n.includes(t))}};function ih(e){let t=({size:[e,t,n],density:r})=>e*t*n*r;return t(e)/t(x.workboat)}var ah=.4,oh=20,sh=class{#e;#t=x.workboat;#n=null;#r=0;#i=1;#a=ot(this.#t,[0,0,0]);constructor(e){let t=t=>e.querySelectorAll(`[data-${t}]`);this.#e=new rh(t(`command`),t(`speed`)),st(t(`boat`),e=>{this.#t=x[e.dataset.boat],this.#s()})}get boat(){return this.#a}board(e,t,n=1){this.#n=e,this.#i=n,this.#r=t,this.#a=this.#o([0,t,0]),e.colliders.push(this.#a),this.#e.takeOver(this.#a,this.#t)}update(e){this.#e.update(e);let[t,,n]=this.#a.position;this.#n&&(this.#n.detailCenter=[t,n])}follow({camera:e},t){let[n,,r]=this.#a.position,[i,a,o]=e.target,s=Math.hypot(n-i,r-o)>oh?1:1-Math.exp(-t/ah);e.target=[i+(n-i)*s,a,o+(r-o)*s]}#o(e,t=0){let{density:n}=this.#t;return ot({...this.#t,density:n*this.#i},e,t)}#s(){if(!this.#n)return;let{colliders:e}=this.#n,[t,,n]=this.#a.position,r=[t,this.#r,n],i=this.#o(r,this.#e.heading);e.splice(e.indexOf(this.#a),1,i),this.#a=i,this.#e.takeOver(i,this.#t)}},X=matchMedia(`(pointer: coarse)`).matches&&Math.min(screen.width,screen.height)<600;function Z(e,t={}){return Object.assign(document.createElement(e),t)}function Q(e,...t){let n=Z(`label`,{className:`field`});return n.append(Z(`span`,{textContent:e}),...t),n}var ch=[[`Quality`,`quality`],[`Balanced`,`balanced`],[`Speed`,`speed`]],lh=[[`On`,!0],[`Off`,!1]],uh=[{key:`stepSize`,label:`Physics steps`,options:[[`Short`,.4],[`Normal`,.5],[`Long`,.6],[`Longest`,.65]],restarts:!0},{key:`maxWaterDepth`,label:`Steps sized for`,options:[[`Tank height`,`tank`],[`Water depth`,`water`]],restarts:!0},{key:`compactParticles`,label:`Compact particles`,options:lh,restarts:!0},{key:`liveFoamOnly`,label:`Skip unused foam`,options:lh,restarts:!0},{key:`maxFoam`,label:`Most foam`,options:[[`8k`,8192],[`32k`,2**15],[`262k`,2**18]],restarts:!0},{key:`sortInterval`,label:`Sort particles`,options:[[`Never`,0],[`Every 4 frames`,4],[`Every 16 frames`,16],[`Every 60 frames`,60]]},{key:`skipHiddenParticles`,label:`Skip hidden particles`,options:lh},{key:`smoothMotion`,label:`Smooth motion`,options:lh},{key:`surfaceScale`,label:`Water resolution`,options:[[`Full`,1],[`Three quarters`,.75],[`Half`,.5]]},{key:`causticsInterval`,label:`Light patterns`,options:[[`Every frame`,1],[`Every 2 frames`,2],[`Every 4 frames`,4]]},{key:`targetFps`,label:`Lower resolution below`,options:[[`Never`,0],[`30 fps`,30],[`60 fps`,60]]}],dh=class{root=Z(`details`,{className:`performance`});#e;#t=new Map;#n;#r=null;#i=null;constructor(e,t){this.#e=e,this.root.append(Z(`summary`,{textContent:`Performance`})),this.#n=eg(ch,n=>{e.options={preset:n},t()}),this.root.append(Q(`Preset`,this.#n)),e.detailArea!==void 0&&(this.#r=eg([[`Whole sea`,!1],[`Around the boat`,!0]],n=>{e.detailArea=n,t()}),this.root.append(Q(`Particles in`,this.#r)));for(let n of uh){let r=eg(n.options,r=>{let i={[n.key]:r};e.options={...e.options,...i},n.restarts?t():this.#i?.setPerformance(i)});this.#t.set(n,r),this.root.append(Q(n.label,r))}}watch(e){this.#i=e;let{preset:t=`quality`}=this.#e.options;this.#n.selectedIndex=ch.findIndex(([,e])=>e===t),this.#r&&(this.#r.selectedIndex=Number(this.#e.detailArea));for(let[{key:t,options:n},r]of this.#t)r.selectedIndex=n.findIndex(([,n])=>n===e.performance[t])}};function eg(e,t){let n=Z(`select`);for(let[t]of e)n.append(Z(`option`,{textContent:t}));return n.addEventListener(`change`,()=>t(e[n.selectedIndex][1])),n}var tg=[{key:`particles`,label:`Particles`,min:2e4,max:2e6,logarithmic:!0,format:function(e){return e>=1e6?`${(e/1e6).toFixed(2)}M`:`${Math.round(e/1e3)}k`}},{key:`gravity`,label:`Gravity`,min:0,max:15,format:e=>`${e.toFixed(1)} m/s²`},{key:`viscosity`,label:`Viscosity`,min:1e-6,max:.03,logarithmic:!0,format:e=>`${(e*1e6).toLocaleString(`en`,{maximumSignificantDigits:2})}× water`},{key:`clarity`,label:`Clarity`,min:.3,max:12,format:e=>`${e.toFixed(1)} m`},{key:`foam`,label:`Foam`,min:0,max:2,format:e=>`${Math.round(e*100)}%`}],ng=[`GPU`,`Frame rate`,`Frame time`,`Speed`,`Particles`],rg=500,ig=1e3,ag=class{settings;#e;#t=new Map;#n=[];#r;#i=null;#a=0;#o=performance.now();#s=0;constructor(e,t){this.#e=e,this.settings={...e,performance:{...e.performance}};let n=Z(`details`,{className:`panel`,open:innerWidth>900});n.append(Z(`summary`,{textContent:`Stats and settings`}));let r=Z(`dl`);for(let e of ng){let t=Z(`dd`,{textContent:`…`});this.#t.set(e,t),r.append(Z(`dt`,{textContent:e}),t)}this.#t.get(`GPU`).textContent=function(){let e=document.createElement(`canvas`).getContext(`webgl2`),t=e?.getExtension(`WEBGL_debug_renderer_info`);if(!e||!t)return`Unknown`;let n=String(e.getParameter(t.UNMASKED_RENDERER_WEBGL));return e.getExtension(`WEBGL_lose_context`)?.loseContext(),/^ANGLE \([^,]+, (.+?)(?: \(0x| Direct3D|, |\)$)/.exec(n)?.[1]??n}(),n.append(r);for(let e of tg)n.append(this.#u(e,t.onChange));n.append(this.#d(t.onChange)),this.#r=new dh(this.settings.performance,()=>{t.onChange(this.settings,`performance`)}),n.append(this.#r.root);let i=Z(`button`,{type:`button`,textContent:`Reset settings`});i.addEventListener(`click`,()=>{let{performance:e,...n}=this.#e;Object.assign(this.settings,n),Object.assign(this.settings.performance,e),this.#n.forEach(e=>e()),t.onChange(this.settings,null)});let a=Z(`button`,{type:`button`,textContent:`Restart water`});a.addEventListener(`click`,t.onRestart);let o=Z(`div`,{className:`actions`});o.append(a,i),n.append(o),document.body.append(n)}watch(e){this.#i=e,this.#r.watch(e),this.#c(),e.onFrame(()=>this.#l())}setParticles(e){this.settings.particles=e,this.#n.forEach(e=>e())}#c(){this.#a=0,this.#o=performance.now(),this.#s=this.#i?.time??0}#l(){this.#a++;let e=performance.now()-this.#o;if(e<rg||!this.#i)return;let t=(e,t)=>{this.#t.get(e).textContent=t},n=(this.#i.time-this.#s)*1e3/e;t(`Frame rate`,`${Math.round(this.#a*1e3/e)} fps`),t(`Frame time`,`${(e/this.#a).toFixed(1)} ms`),t(`Speed`,`${Math.min(100,Math.round(n*100))}% of real time`),t(`Particles`,this.#i.particleCount.toLocaleString(`en`)),this.#c()}#u(e,t){let{key:n,min:r,max:i,logarithmic:a}=e,o=Z(`input`,{type:`range`,min:`0`,max:String(ig)}),s=Z(`output`),c=()=>{o.value=String((e=>a?Math.log(e/r)/Math.log(i/r):(e-r)/(i-r))(this.settings[n])*ig),s.textContent=e.format(this.settings[n])};c(),this.#n.push(c);let l=n===`particles`?`change`:`input`;return o.addEventListener(`input`,()=>{this.settings[n]=(e=>a?r*(i/r)**e:r+(i-r)*e)(Number(o.value)/ig),s.textContent=e.format(this.settings[n])}),o.addEventListener(l,()=>t(this.settings,n)),Q(e.label,s,o)}#d(e){let t=Z(`input`,{type:`color`}),n=()=>t.value=this.settings.color;return n(),this.#n.push(n),t.addEventListener(`input`,()=>{this.settings.color=t.value,e(this.settings,`color`)}),Q(`Water color`,t)}};function og(e){console.error(e);let t=document.createElement(`p`);t.className=`error`,t.textContent=e instanceof i&&e.code===`unsupported`?`This demo needs WebGPU. Try a recent version of Chrome, Edge or Safari.`:`The simulation could not start: ${e instanceof Error?e.message:String(e)}`,document.querySelector(`canvas`)?.replaceWith(t)}var sg={pixelRatio:1.25,realTimeFps:28};function cg(e,t){e.gravity=[0,-t.gravity,0],e.viscosity=t.viscosity,e.setAppearance({waterColor:t.color,clarity:t.clarity,foam:t.foam})}var lg=8,ug=400;function dg(e){return{shape:`sphere`,position:e,radius:.16,density:300,color:`#e8b13a`}}function e_(e,t,n){let[r,,i]=e.position,a=(t[0]-r)*lg,o=(t[2]-i)*lg,[s,,c]=n.size,[l,,u]=tc(n.rotation??[0,0,0,1],[1,0,0]),d=(s-c)/2,f=r-n.position[0],p=i-n.position[2],m=Math.min(Math.max(f*l+p*u,-d),d),h=f-l*m,g=p-u*m,_=Math.hypot(h,g),v=c/2+e.radius-_;v>0&&_>0&&(a+=h/_*v*ug,o+=g/_*v*ug),e.force=[a,0,o]}var t_=13,n_=2,r_=12,i_=class{#e=new Map;#t;#n;constructor(e,t){this.#t=e,this.#n=t}update(e){let t=this.#r(e.position);for(let[e,{buoy:n}]of this.#e)t.has(e)||(this.#t.colliders.splice(this.#t.colliders.indexOf(n),1),this.#e.delete(e));for(let[e,n]of t){if(this.#e.has(e))continue;let t=dg(n);this.#t.colliders.push(t),this.#e.set(e,{buoy:t,anchor:n})}for(let{buoy:t,anchor:n}of this.#e.values())e_(t,n,e)}#r([e,,t]){let n=Math.floor(e/t_),r=Math.floor(t/t_),i=[];for(let a=n-n_;a<=n+n_;a++)for(let n=r-n_;n<=r+n_;n++){let r=[(a+.15+.7*a_(a,n))*t_,this.#n,(n+.15+.7*a_(n,a+.5))*t_],o=Math.hypot(r[0]-e,r[2]-t);i.push({square:`${a},${n}`,anchor:r,distance:o})}return i.sort((e,t)=>e.distance-t.distance),new Map(i.slice(0,r_).map(({square:e,anchor:t})=>[e,t]))}};function a_(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}var o_=[{height:.24,length:7.3,direction:[1,.35]},{height:.13,length:4.6,direction:[.8,-.45]},{height:.07,length:2.9,direction:[.6,1]},{height:.035,length:1.7,direction:[1,.1]}],s_={calm:.12,gentle:.45,rough:1},c_=2,l_=class{#e=s_.gentle;#t=this.#e;constructor(e){st(e,e=>this.#e=s_[e.dataset.waves])}update(e,t){this.#t+=(this.#e-this.#t)*(1-Math.exp(-t/c_)),e.swell=o_.map(e=>({...e,height:e.height*this.#t}))}},u_=.5,d_=class{root=Z(`dl`,{className:`trip`});#e=this.#i(`From the start`);#t=this.#i(`Speed`);#n=0;#r=[0,0,0];update([e,t,n],r){if(this.#n+=r,this.#n<u_)return;let i=Math.hypot(e-this.#r[0],n-this.#r[2])/this.#n;this.#r=[e,t,n],this.#n=0;let a=Math.hypot(e,n);this.#e.textContent=a<1e3?`${Math.round(a)} m`:`${(a/1e3).toFixed(2)} km`,this.#t.textContent=`${i.toFixed(1)} m/s`}#i(e){let t=Z(`dd`,{textContent:`…`});return this.root.append(Z(`dt`,{textContent:e}),t),t}},e1=1,t1=.4,n1={width:8,depth:6.5},r1=.07,i1={spacing:.05,density:.8},a1={spacing:r1,density:.62};document.body.insertAdjacentHTML(`beforeend`,`<section class="controls">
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
`);var $=new sh(document),o1=new l_(document.querySelectorAll(`[data-waves]`)),s1=new d_;document.querySelector(`.controls`).prepend(s1.root),document.querySelector(`[data-waves="gentle"]`).click();var c1=r1;await async function(e){var t;let n=document.querySelector(`canvas`),r=null,i=!1,{detailArea:a}=e,o=async t=>{r?.destroy(),r=null,r=await em(n,{...e.options(t.particles,t.performance.detailArea?a:void 0),particles:t.particles,performance:t.performance.options,...X&&sg,onError:og}),cg(r,t),e.onStart?.(r),l.watch(r),i||function(e,t,n){if(t<=2e4)return;let r=3,i=0,a=0,o=e.onFrame(e=>{if(r-->0||e>4||(i++,(a+=e)<2))return;o();let s=i/a;s<20&&n(Math.max(Math.round(t*s/30),2e4))})}(r,t.particles,e=>{i||(l.setParticles(e),c())})},s=Promise.resolve(),c=()=>s=s.then(()=>o(l.settings)).catch(og),l=new ag({particles:(t=e.particles,X?Math.min(t,6e4):t),gravity:9.81,viscosity:1e-6,clarity:e.clarity??1.8,foam:1,color:e.color??`#5aa9b8`,performance:{options:X?{preset:`speed`}:e.performance??{preset:`quality`},...a&&{detailArea:X}}},{onRestart:()=>r?.reset(),onChange:(e,t)=>{t===`particles`&&(i=!0),t===null&&(i=!1),t===`particles`||t===`performance`||t===null?c():r&&cg(r,e)}});await c()}({particles:16e4,performance:{preset:`speed`,surfaceScale:.75},clarity:.5,color:`#2f7f95`,options:e=>{let t=n1.width*n1.depth*t1;c1=Math.min(Math.cbrt(t/e),r1);let n=Math.min(Math.sqrt(e*r1**3/t),1);return{endless:!0,tank:{width:32,height:e1,depth:32},fill:t1/e1,detailArea:{width:n1.width*n,depth:n1.depth*n},camera:{azimuth:-62,elevation:13,zoom:1.5*n},appearance:{background:`sky`,floorColor:`#12303c`},interaction:{stir:!1}}},onStart:e=>{$.board(e,t1,function(e){let t=(e-i1.spacing)/(a1.spacing-i1.spacing);return i1.density+(a1.density-i1.density)*Math.max(t,0)}(c1));let t=new i_(e,t1);e.onFrame(n=>{$.update(n),$.follow(e,n),o1.update(e,n),t.update($.boat),s1.update($.boat.position,n)})}});