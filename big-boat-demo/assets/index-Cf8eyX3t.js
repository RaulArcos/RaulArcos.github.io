(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var C=class extends Error{code;name=`WaterError`;constructor(e,t,n){super(t,n),this.code=e}},t=class{#e;#t;#n=!1;#r=!1;#i=0;#a=null;constructor(e,t){this.#e=t,this.#t=new IntersectionObserver(e=>{this.#r=e.at(-1)?.isIntersecting??!1,this.#o()}),this.#t.observe(e)}get running(){return this.#n}set running(e){this.#n=e,this.#o()}destroy(){this.#t.disconnect(),this.running=!1}#o(){let e=this.#n&&this.#r;e&&!this.#i?(this.#a=null,this.#i=requestAnimationFrame(this.#s)):!e&&this.#i&&(cancelAnimationFrame(this.#i),this.#i=0)}#s=e=>{this.#i=requestAnimationFrame(this.#s);let t=this.#a===null?0:(e-this.#a)/1e3;this.#a=e,this.#e(t)}};async function n(){let e=globalThis.navigator?.gpu;if(!e)throw new C(`unsupported`,`WebGPU is not available in this browser`);let t=await e.requestAdapter({powerPreference:`high-performance`});if(!t)throw new C(`unsupported`,`No compatible GPU was found`);try{return await t.requestDevice({label:`webgpu-water-physics`,requiredLimits:{maxBufferSize:t.limits.maxBufferSize,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize}})}catch(e){throw new C(`unsupported`,`The GPU device could not be created`,{cause:e})}}var r=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],i=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],a=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],o=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],s=e=>Math.sqrt(o(e,e)),c=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];function l(e){let t=s(e);if(t===0)throw RangeError(`Cannot normalize a zero-length vector`);return a(e,1/t)}var u=.35,d=.14,f=6,p=class{#e;#t;#n;#r;#i;#a=new AbortController;#o=null;constructor(e,t,n,r,i){if(this.#e=e,this.#t=t,this.#n=n,this.#r=r,this.#i=i,!i.stir&&!i.orbit)return;e.style.touchAction=`pan-y`;let{signal:a}=this.#a;e.addEventListener(`pointerdown`,e=>this.#s(e),{signal:a}),e.addEventListener(`pointermove`,e=>this.#c(e),{signal:a}),e.addEventListener(`pointerup`,e=>this.#l(e),{signal:a}),e.addEventListener(`pointercancel`,e=>this.#l(e),{signal:a}),i.orbit&&e.addEventListener(`contextmenu`,e=>e.preventDefault(),{signal:a})}stir(e){let t=this.#o;if(t?.mode!==`stir`||e<=0)return null;let n=this.#d(t.x,t.y),{target:s,position:c,forward:l}=this.#u(),u=((e,t)=>r(e.origin,a(e.direction,t)))(n,o(i(s,c),l)/o(n.direction,l)),p=a(i(u,t.previousPoint??u),1/e);t.previousPoint=u;let m=Math.sqrt(o(p,p));return{...n,velocity:m>f?a(p,f/m):p,radius:(this.#r[1]-this.#n[1])*d}}destroy(){this.#a.abort(),this.#o=null}#s(e){if(this.#o)return;let t=function(e,t,n){let r=0,i=1/0;for(let a of[0,1,2]){let o=1/e.direction[a],s=(t[a]-e.origin[a])*o,c=(n[a]-e.origin[a])*o;r=Math.max(r,Math.min(s,c)),i=Math.min(i,Math.max(s,c))}return r<=i}(this.#d(e.clientX,e.clientY),this.#n,this.#r),n=this.#i.stir&&t&&e.button===0?`stir`:`orbit`;(n!==`orbit`||this.#i.orbit)&&(this.#o={mode:n,pointerId:e.pointerId,x:e.clientX,y:e.clientY,previousPoint:null},this.#e.setPointerCapture(e.pointerId))}#c(e){let t=this.#o;t?.pointerId===e.pointerId&&(t.mode===`orbit`&&(this.#t.azimuth-=(e.clientX-t.x)*u,this.#t.elevation+=(e.clientY-t.y)*u),t.x=e.clientX,t.y=e.clientY)}#l(e){this.#o?.pointerId===e.pointerId&&(this.#o=null)}#u(){let{position:e,forward:t}=this.#t.frame(this.#f());return{position:e,forward:t,target:this.#t.target}}#d(e,t){let n=this.#e.getBoundingClientRect(),r=(e-n.left)/n.width*2-1,i=1-(t-n.top)/n.height*2;return this.#t.ray(r,i,this.#f())}#f(){return this.#e.clientWidth/this.#e.clientHeight}};function m(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}function h(e){let t=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e)?.[1];if(!t)throw new C(`invalid-option`,`"${e}" is not a #rgb or #rrggbb color`);let n=t.length===3?t.replace(/./g,`$&$&`):t,r=e=>{let t=parseInt(n.slice(e,e+2),16)/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4};return[r(0),r(2),r(4)]}var g=.3;function _(e,t){let{waterColor:n=`#5aa9b8`,clarity:r=t*1.8,floorColor:i=`#d3dcdb`,colliderColor:a=`#e2572b`,foam:o=1,background:s=`transparent`}=e,c=h(n),l=e=>-Math.log(Math.max(e,.001))/r;return{absorption:[l(c[0]),l(c[1]),l(c[2])],scatter:[c[0]*g,c[1]*g,c[2]*g],floor:i===null?null:h(i),solid:h(a),foam:Math.max(o,0),background:s===`transparent`?[0,0,0,0]:[...h(s),1]}}var v=30*Math.PI/180,y=2,b=88,x=Math.PI/180,ee=1.06,te=class{azimuth;zoom;#e;target;#t;#n;constructor(e,t,n={}){this.#t=a(r(e,t),.5),this.target=this.#t,this.#n=a(i(t,e),.5),this.azimuth=n.azimuth??28,this.zoom=n.zoom??1,this.#e=0,this.elevation=n.elevation??22}get elevation(){return this.#e}set elevation(e){this.#e=Math.min(Math.max(e,y),b)}frame(e){let t=Math.tan(v/2),n=t*e,r=this.azimuth*x,u=this.#e*x,d=[-Math.sin(r)*Math.cos(u),-Math.sin(u),-Math.cos(r)*Math.cos(u)],f=l(c(d,[0,1,0])),p=c(f,d),m=this.#r(d,f,p,n,t)*ee/this.zoom,h=i(this.target,a(d,m)),g=s(this.#n)*1.5+s(i(this.target,this.#t)),_=Math.max(m-g,m*.01);return{position:h,forward:d,right:a(f,n),up:a(p,t),view:function(e,t){let n=l(i(e,t)),r=l(c([0,1,0],n)),a=c(n,r);return[r[0],a[0],n[0],0,r[1],a[1],n[1],0,r[2],a[2],n[2],0,-o(r,e),-o(a,e),-o(n,e),1]}(h,this.target),projection:function(e,t,n,r){let i=1/Math.tan(e/2),a=r/(n-r);return[i/t,0,0,0,0,i,0,0,0,0,a,-1,0,0,n*a,0]}(v,e,_,m+g)}}#r(e,t,n,r,i){let[a,s,c]=this.#n,l=0;for(let u of[-a,a])for(let a of[-s,s])for(let s of[-c,c]){let c=[u,a,s],d=Math.abs(o(c,t))/r,f=Math.abs(o(c,n))/i;l=Math.max(l,Math.max(d,f)-o(c,e))}return l}ray(e,t,n){let{position:i,forward:o,right:s,up:c}=this.frame(n);return{origin:i,direction:l(r(o,r(a(s,e),a(c,t))))}}},ne={f32:{size:4,align:4},u32:{size:4,align:4},vec2f:{size:8,align:8},vec3f:{size:12,align:16},vec3u:{size:12,align:16},vec4f:{size:16,align:16},mat3x3f:{size:48,align:16},mat4x4f:{size:64,align:16}},S=(e,t)=>Math.ceil(e/t)*t;function e(e,t){let n={},r=[],i=0;for(let[e,a]of Object.entries(t)){let{size:t,align:o}=ne[a];i=S(i,o),n[e]=i,r.push(`  ${r.length===0?`@align(16) `:``}${e}: ${a},`),i+=t}return{fields:t,offsets:n,size:S(i,16),wgsl:`struct ${e} {
${r.join(`
`)}
}
`}}var w=class{layout;length;data;#e;#t;constructor(e,t=1){this.layout=e,this.length=t,this.data=new ArrayBuffer(e.size*t),this.#e=new Float32Array(this.data),this.#t=new Uint32Array(this.data)}set(e,t){if(e<0||e>=this.length)throw RangeError(`Struct index ${e} is invalid`);for(let n of Object.keys(t)){let r=t[n],i=this.layout.fields[n];if(r===void 0||i===void 0)continue;let a=i===`u32`||i===`vec3u`?this.#t:this.#e,o=(e*this.layout.size+this.layout.offsets[n])/4;typeof r==`number`?a[o]=r:a.set(r,o)}}},re={low:4e4,medium:9e4,high:2e5,ultra:4e5},ie=4,ae=7,oe=2.5,se=.5,ce=4194240,le=9.81,ue=.05;function T(e,t){if(!(t>0&&Number.isFinite(t)))throw new C(`invalid-option`,`${e} must be a positive number`)}var E=e(`SimulationParams`,{gridSize:`vec3u`,particleCount:`u32`,gravity:`vec3f`,restDensity:`f32`,stiffness:`f32`,viscosity:`f32`,stirOrigin:`vec3f`,stirRadius:`f32`,stirDirection:`vec3f`,stirStrength:`f32`,stirVelocity:`vec3f`,timeStep:`f32`,cellSize:`f32`,substeps:`u32`,densityCorrection:`f32`,isLooped:`u32`,streamSpeed:`f32`,streamStrength:`f32`,streamReach:`f32`}),D=e(`Particle`,{position:`vec3f`,density:`f32`,velocity:`vec3f`,affine:`mat3x3f`}),O=e(`FoamParticle`,{position:`vec3f`,life:`f32`,velocity:`vec3f`,wetness:`f32`}),k=e(`Collider`,{center:`vec3f`,shape:`u32`,extent:`vec3f`,radius:`f32`,velocity:`vec3f`,inverseMass:`f32`,angularVelocity:`vec3f`,rotation:`vec4f`,inverseInertia:`vec3f`,push:`vec3f`,twist:`vec3f`}),A=`// Shapes of the solids. Used by the solver to push water and by the renderer to draw them.

const SHAPE_NONE = 0u;
const SHAPE_SPHERE = 1u;
const SHAPE_BOX = 2u;
const SHAPE_BOAT = 3u;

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

// The solid that the water feels: a hull with a flat deck and a cabin. The renderer draws a more
// detailed boat with the same outline, see boat.wgsl.
fn boatDistance(point: vec3f, extent: vec3f) -> f32 {
  let section = hullSection(point, extent);
  let cabin = boxDistance(
    point - extent * vec3f(-0.3, 0.45, 0.0),
    extent * vec3f(0.26, 0.5, 0.5),
  );
  return min(hullDistance(point, extent, section, section.deck), cabin);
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

fn boatSurface(point: vec3f, extent: vec3f) -> Surface {
  let step = vec2f(1.0, -1.0) * 0.01 * extent.y;
  let gradient = step.xyy * boatDistance(point + step.xyy, extent) +
    step.yyx * boatDistance(point + step.yyx, extent) +
    step.yxy * boatDistance(point + step.yxy, extent) +
    step.xxx * boatDistance(point + step.xxx, extent);
  // Dividing by the slope turns the rough distance into a good one near the surface.
  let slope = max(length(gradient) / (4.0 * step.x), 1e-3);
  return Surface(
    boatDistance(point, extent) / max(slope, 1.0),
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
    surface = boatSurface(local, collider.extent);
  }
  return Surface(surface.distance, rotate(collider.rotation, surface.normal));
}
`;function j(e,t){let{label:n,geometry:r,depthFormat:i,constants:a}=t,o=e.createShaderModule({label:n,code:t.code.join(`
`)});return e.createRenderPipeline({label:n,layout:`auto`,vertex:{module:o,entryPoint:r===`quads`?`vertexMain`:`fullscreenVertex`,...a&&r===`quads`&&{constants:a}},fragment:{module:o,entryPoint:`fragmentMain`,targets:[t.target],...a&&{constants:a}},primitive:{topology:r===`quads`?`triangle-strip`:`triangle-list`},...i&&{depthStencil:{format:i,depthCompare:`less`,depthWriteEnabled:!0}}})}function M(e,t,n){return e.createBindGroup({layout:t.getBindGroupLayout(0),entries:n.map((e,t)=>({binding:t,resource:e}))})}function N(e,t){let{pipeline:n,bindings:r,target:i,depth:a,quads:o}=t,s=e.beginRenderPass({label:n.label,colorAttachments:[{view:i,loadOp:`clear`,storeOp:`store`}],...a&&{depthStencilAttachment:{view:a,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`discard`}}});s.setPipeline(n),s.setBindGroup(0,r),o===void 0?s.draw(3):s.draw(4,o),s.end()}var P=class{device;width;height;#e=[];constructor(e,t,n){this.device=e,this.width=t,this.height=n}createView(e,t,n=1){let r=this.device.createTexture({label:e,format:t,size:[Math.ceil(this.width/n),Math.ceil(this.height/n)],usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});return this.#e.push(r),r.createView()}destroy(){for(let e of this.#e)e.destroy()}},de=`// Gaussian blur along one axis that skips dry pixels.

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
`,et=`// How much the water surface concentrates sunlight on the floor below it.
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
`,F=`@vertex
fn fullscreenVertex(@builtin(vertex_index) vertex: u32) -> @builtin(position) vec4f {
  // One triangle that covers the screen.
  let corner = vec2f(f32((vertex << 1u) & 2u), f32(vertex & 2u));
  return vec4f(corner * 2.0 - 1.0, 0.0, 1.0);
}
`,tt=`// Looks straight down and records the height of the water, in metres above the floor.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<storage, read> particles: array<Particle>;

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
  let particle = particles[instance];
  let center = particle.position * frame.cellSize;
  // Spray would show up as spikes, so only water that belongs to a body counts.
  let radius = select(0.0, frame.particleRadius, particle.density > 0.6 * PARTICLES_PER_CELL);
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
`,I=3,L=`r32float`,nt=`depth32float`,R=`rg16float`,rt=class{output;#e;#t;#n;constructor(e,t,n,r){let{device:i,config:a}=e;this.#e=e,this.#t=new P(i,a.gridSize[0]*I,a.gridSize[2]*I);let o=this.#t.createView(`surface height`,L),s=this.#t.createView(`surface height scratch`,L),c=this.#t.createView(`surface height depth`,nt);this.output=this.#t.createView(`caustics`,R);let l=j(i,{label:`surface height`,code:[n,...r,tt],geometry:`quads`,target:{format:L},depthFormat:nt}),u=(e,t)=>j(i,{label:`blur height`,code:[F,de],geometry:`fullscreen`,target:{format:L},constants:{directionX:e,directionY:t}}),d=u(1,0),f=u(0,1),p=j(i,{label:`caustics`,code:[n,F,et],geometry:`fullscreen`,target:{format:R}}),m={buffer:t},h=M(i,l,[m,{buffer:e.particleBuffer}]),g=(e,t,n)=>{let r=M(i,e,t);return t=>N(t,{pipeline:e,bindings:r,target:n})};this.#n=[e=>N(e,{pipeline:l,bindings:h,target:o,depth:c,quads:this.#e.particleCount}),g(d,[o],s),g(f,[s],o),g(p,[m,o],this.output)]}render(e){for(let t of this.#n)t(e)}destroy(){this.#t.destroy()}},z=128,B=9;function it(e,t,n){let r=e=>(e+B)%B,i=1/0,a=1/0;for(let o=-1;o<=1;o++)for(let s=-1;s<=1;s++){let c=Math.floor(t)+s,l=Math.floor(n)+o,[u,d]=e[r(l)*B+r(c)],f=Math.hypot(c+u-t,l+d-n);f<i?[i,a]=[f,i]:f<a&&(a=f)}return[i,a]}function at(e,t){let n=t/2,r=new Float32Array(Math.floor(n)**2);for(let i=0;i<Math.floor(n);i++)for(let a=0;a<n;a++){let o=2*(i*t+a);r[i*n+a]=(e[o]+e[o+1]+e[o+t]+e[o+t+1])/4}return r}var V=e(`Frame`,{view:`mat4x4f`,projection:`mat4x4f`,cameraPosition:`vec3f`,particleRadius:`f32`,cameraForward:`vec3f`,cellSize:`f32`,cameraRight:`vec3f`,thicknessScale:`f32`,cameraUp:`vec3f`,tankMin:`vec3f`,tileSize:`f32`,tankMax:`vec3f`,floorThickness:`f32`,absorption:`vec3f`,scatter:`vec3f`,floorColor:`vec3f`,background:`vec4f`,resolution:`vec2f`,foamAmount:`f32`}),ot=`// Unnormalised ray whose length along the camera axis is 1, so \`depth * ray\` is a position.
fn cameraRay(pixel: vec2f) -> vec3f {
  let screen = pixel / frame.resolution * vec2f(2.0, -2.0) + vec2f(-1.0, 1.0);
  return frame.cameraForward + frame.cameraRight * screen.x + frame.cameraUp * screen.y;
}
`,st=`// Adds up the foam in each pixel, at a lower resolution than the canvas. Every channel is a sum:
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
  let bubble = foam[instance];
  if (bubble.life <= 0.0) {
    // Outside the view, so nothing is drawn.
    out.clip = vec4f(2.0, 2.0, 2.0, 1.0);
    return out;
  }
  let random = fract(vec2f(f32(instance)) * vec2f(0.7548777, 0.5698403));
  let isSpray = bubble.wetness < SPRAY_WETNESS;
  out.corner = vec2f(f32(vertex & 1u), f32(vertex >> 1u)) * 2.0 - 1.0;
  out.center = bubble.position * frame.cellSize + frame.tankMin;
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
  let front = textureLoad(surface, vec2i(pixel), 0).x;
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
`,H=`rgba16float`,ct=class{#e;#t;#n;#r;#i;#a;constructor(e,t){let{device:n}=e;this.#e=n,this.#t=e,this.#n=t,this.#i=function(e){let t=Math.log2(z)+1,n=e.createTexture({label:`foam lace`,size:[z,z],format:`r8unorm`,mipLevelCount:t,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),r=function(){let e=m(7),t=Array.from({length:81},()=>[e(),e()]),n=new Float32Array(16384);for(let e=0;e<z;e++)for(let r=0;r<z;r++){let[i,a]=it(t,r/z*B,e/z*B);n[e*z+r]=Math.min(1,Math.max(0,1-1.4*(a-i)))}return n}();for(let i=0,a=z;i<t;i++,a/=2){let t=Uint8Array.from(r,e=>Math.round(e*255));e.queue.writeTexture({texture:n,mipLevel:i},t,{bytesPerRow:a},[a,a]),r=at(r,a)}return n}(n),this.#a=n.createSampler({addressModeU:`repeat`,addressModeV:`repeat`,magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`});let r={srcFactor:`one`,dstFactor:`one`};this.#r=j(n,{label:`foam`,code:[V.wgsl,O.wgsl,ot,st],geometry:`quads`,target:{format:H,blend:{color:r,alpha:r}},constants:{downscale:2}})}bind(e){return M(this.#e,this.#r,[{buffer:this.#n},{buffer:this.#t.foam.buffer},e,this.#i.createView(),this.#a])}render(e,t,n){N(e,{pipeline:this.#r,bindings:t,target:n,quads:this.#t.foam.capacity})}destroy(){this.#i.destroy()}},lt=`// The boat as it is drawn: a small workboat. Shares its hull outline with the solver's solid in
// collider.wgsl. Details here are too fine for the water to feel.
//
// Points are relative to the boat's centre. Sizes are shares of \`extent\`, half the boat's size.

// The mast is the highest part, in half heights above the centre.
const BOAT_TOP = 1.9;

const PART_HULL = 0u;
const PART_DECK = 1u;
const PART_CABIN = 2u;
const PART_ROOF = 3u;
const PART_FUNNEL = 4u;
const PART_METAL = 5u;
const PART_LIFEBUOY = 6u;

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

fn boatParts(point: vec3f, extent: vec3f) -> BoatPart {
  let section = hullSection(point, extent);

  // The sides continue above the deck as a low wall.
  let railHeight = 0.2 * extent.y;
  let wall = 0.07 * extent.z;
  let hull = hullDistance(point, extent, section, section.deck + railHeight);
  let inside = max(
    max(abs(point.z) - section.halfWidth + wall, abs(point.x) - extent.x + 1.5 * wall),
    section.deck - point.y,
  );
  var nearest = BoatPart(max(hull, -inside), PART_HULL);
  if (inside < wall * 0.5 && point.y < section.deck + 0.02 * extent.y) {
    nearest.part = PART_DECK;
  }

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

fn boatNormal(point: vec3f, extent: vec3f) -> vec3f {
  let step = vec2f(1.0, -1.0) * 0.004 * extent.y;
  return normalize(
    step.xyy * boatParts(point + step.xyy, extent).distance +
      step.yyx * boatParts(point + step.yyx, extent).distance +
      step.yxy * boatParts(point + step.yxy, extent).distance +
      step.xxx * boatParts(point + step.xxx, extent).distance,
  );
}

// Walks along the ray by the distance to the surface until it gets there.
fn marchBoat(origin: vec3f, direction: vec3f, extent: vec3f, start: f32, end: f32) -> f32 {
  var distance = start;
  for (var i = 0; i < 90 && distance < end; i++) {
    let gap = boatParts(origin + direction * distance, extent).distance;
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

fn boatMaterial(point: vec3f, extent: vec3f, paint: vec3f) -> Material {
  let white = vec3f(0.80, 0.79, 0.74);
  let height = point.y / extent.y;
  switch boatParts(point, extent).part {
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
    case PART_ROOF: {
      return Material(vec3f(0.42, 0.44, 0.43), 0.03);
    }
    case PART_FUNNEL: {
      return Material(select(vec3f(0.62, 0.30, 0.03), vec3f(0.03), height > 0.68), 0.04);
    }
    case PART_LIFEBUOY: {
      return Material(vec3f(0.80, 0.13, 0.02), 0.04);
    }
    default: {
      return Material(vec3f(0.12, 0.12, 0.12), 0.1);
    }
  }
}
`,ut=`// Final image: shades the water surface and everything seen through it.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;
@group(0) @binding(2) var surface: texture_2d<f32>;
@group(0) @binding(3) var thickness: texture_2d<f32>;
@group(0) @binding(4) var linearSampler: sampler;
@group(0) @binding(5) var caustics: texture_2d<f32>;
@group(0) @binding(6) var<uniform> colliderColors: array<vec4f, MAX_COLLIDERS>;
@group(0) @binding(7) var foam: texture_2d<f32>;

const AIR_TO_WATER = 1.0 / 1.333;
const REFLECTANCE_AT_NORMAL = 0.02;
// Average brightness of the lace texture.
const LACE_MEAN = 0.62;
const FOAM_COLOR = vec3f(0.93, 0.96, 0.98);

fn surfaceOffset(pixel: vec2i) -> vec4f {
  let depth = textureLoad(surface, pixel, 0).x;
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

// Water pressed against a wall is flat, but its particles are not. Use the wall's own normal there.
fn flattenAgainstWalls(normal: vec3f, point: vec3f) -> vec3f {
  let facing = sign(frame.cameraPosition - 0.5 * (frame.tankMin + frame.tankMax));
  let wall = select(frame.tankMin, frame.tankMax, facing > vec3f(0.0));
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

fn shadeWater(uv: vec2f, direction: vec3f, distance: f32, normal: vec3f) -> vec4f {
  let point = frame.cameraPosition + direction * distance;
  let amount = textureSampleLevel(thickness, linearSampler, uv, 0.0).x;

  let facing = clamp(dot(normal, -direction), 0.0, 1.0);
  let fresnel = REFLECTANCE_AT_NORMAL + (1.0 - REFLECTANCE_AT_NORMAL) * pow(1.0 - facing, 5.0);
  let reflected = environment(reflect(direction, normal));

  let refracted = refract(direction, normal, AIR_TO_WATER);
  let behind = traceScene(point, refracted, distance);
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

  let scene = traceScene(frame.cameraPosition, direction, 0.0);
  var color = scene.color;
  let waterDistance = textureLoad(surface, pixel, 0).x * length(ray);
  var normal = vec3f(0.0);
  if (waterDistance > 0.0 && waterDistance < scene.distance) {
    let point = frame.cameraPosition + direction * waterDistance;
    normal = flattenAgainstWalls(surfaceNormal(pixel, surfaceOffset(pixel)), point);
    let water = shadeWater(position.xy / frame.resolution, direction, waterDistance, normal);
    color = over(water, scene.color);
  }
  color = over(shadeFoam(position.xy / frame.resolution, scene.distance, length(ray), normal), color);
  color = over(color, frame.background);

  // The browser blends the canvas with the page in sRGB, so encode before premultiplying.
  return vec4f(encodeSrgb(color.rgb / max(color.a, 1e-4)) * color.a, color.a);
}
`,dt=`// Distance from the camera plane to the front of the nearest particle.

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
`,en=`// Draws each particle as a camera-facing quad that the fragment stage treats as a sphere.

@group(0) @binding(0) var<uniform> frame: Frame;
@group(0) @binding(1) var<storage, read> particles: array<Particle>;

struct QuadVertex {
  @builtin(position) clip: vec4f,
  // -1 to 1 across the quad.
  @location(0) corner: vec2f,
  @location(1) viewCenter: vec3f,
  @location(2) @interpolate(flat) radius: f32,
}

// Loose droplets are drawn smaller than particles that are part of a body of water.
const DROPLET_SCALE = 0.45;

// The thickness pass draws larger, thinner spheres, which blurs them together.
override radiusScale = 1.0;

@vertex
fn vertexMain(
  @builtin(vertex_index) vertex: u32,
  @builtin(instance_index) instance: u32,
) -> QuadVertex {
  let corner = vec2f(f32(vertex & 1u), f32(vertex >> 1u)) * 2.0 - 1.0;
  let particle = particles[instance];
  let world = particle.position * frame.cellSize + frame.tankMin;
  let center = (frame.view * vec4f(world, 1.0)).xyz;
  let crowding = smoothstep(0.3, 0.8, particle.density / PARTICLES_PER_CELL);
  let radius = radiusScale * frame.particleRadius * mix(DROPLET_SCALE, 1.0, crowding);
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
`,tn=`// Adds up how much water lies behind each pixel, in metres.

@fragment
fn fragmentMain(in: QuadVertex) -> @location(0) f32 {
  // Dividing by the scale cubed keeps the volume of each sphere the same.
  let volumeScale = frame.thicknessScale / (radiusScale * radiusScale * radiusScale);
  return 2.0 * sphereHeight(in.corner) * in.radius * volumeScale;
}
`,nn=`// The solid world around the water, traced analytically. Because it is a function of a ray and not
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
  var collider = colliders[index];
  collider.center = collider.center * frame.cellSize + frame.tankMin;
  collider.extent *= frame.cellSize;
  collider.radius *= frame.cellSize;
  if (collider.shape == SHAPE_BOAT) {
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
  if (collider.shape == SHAPE_BOAT) {
    top.y *= BOAT_TOP;
  }
  let hit = intersectBox(localOrigin, localDirection, -collider.extent, top);
  if (hit.near >= hit.far || hit.far <= 0.0) {
    return NO_HIT;
  }
  if (collider.shape == SHAPE_BOX) {
    return select(NO_HIT, hit.near, hit.near > 0.0);
  }
  return marchBoat(localOrigin, localDirection, collider.extent, max(hit.near, 0.0), hit.far);
}

fn colliderNormal(collider: Collider, point: vec3f) -> vec3f {
  if (collider.shape != SHAPE_BOAT) {
    return colliderSurface(collider, point).normal;
  }
  let local = unrotate(collider.rotation, point - collider.center);
  return rotate(collider.rotation, boatNormal(local, collider.extent));
}

fn colliderMaterial(index: u32, collider: Collider, point: vec3f) -> Material {
  let color = colliderColors[index].rgb;
  if (collider.shape != SHAPE_BOAT) {
    return Material(color, 0.0);
  }
  let local = unrotate(collider.rotation, point - collider.center);
  return boatMaterial(local, collider.extent, color);
}

fn shadeCollider(material: Material, point: vec3f, normal: vec3f, direction: vec3f) -> vec4f {
  let diffuse = shadeSolid(material.albedo, point, normal, SUN_COLOR);
  if (material.gloss == 0.0) {
    return diffuse;
  }
  let facing = clamp(dot(normal, -direction), 0.0, 1.0);
  let mirror = material.gloss + (1.0 - material.gloss) * 0.6 * pow(1.0 - facing, 5.0);
  return mix(diffuse, vec4f(environment(reflect(direction, normal)), 1.0), mirror);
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
  let pixel = rayLength * 2.0 * length(frame.cameraUp) / (frame.resolution.y * frame.tileSize);
  let toJoint = 0.5 - abs(fract(point / frame.tileSize) - 0.5);
  let joint = smoothstep(vec2f(0.02), vec2f(0.03 + pixel), toJoint);
  return mix(0.72, 1.0, joint.x * joint.y);
}

// \`travelled\` is how far the light already went before \`origin\`.
fn traceScene(origin: vec3f, direction: vec3f, travelled: f32) -> SceneHit {
  var result = SceneHit(NO_HIT, vec4f(0.0));

  if (frame.floorThickness > 0.0) {
    let low = vec3f(frame.tankMin.x, -frame.floorThickness, frame.tankMin.z);
    let high = vec3f(frame.tankMax.x, 0.0, frame.tankMax.z);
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
    frame.tankMin,
    vec3f(frame.tankMax.x, NO_HIT, frame.tankMax.z),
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

// What the water reflects: a sky that is brightest at the horizon, and the sun.
fn environment(direction: vec3f) -> vec3f {
  let horizon = vec3f(1.55, 1.60, 1.65);
  let zenith = vec3f(0.35, 0.52, 0.74);
  let ground = vec3f(0.34, 0.36, 0.37);
  let sky = mix(horizon, zenith, pow(max(direction.y, 0.0), 0.6));
  let base = mix(ground, sky, smoothstep(-0.25, 0.05, direction.y));

  let toSun = max(dot(direction, normalize(SUN_DIRECTION)), 0.0);
  return base + SUN_COLOR * (0.5 * pow(toSun, 10.0) + 30.0 * pow(toSun, 500.0));
}
`,rn=`// Melts the separate spheres into one surface.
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

  let pixelsPerMetre = 0.5 * frame.resolution.y * frame.projection[1].y / depth;
  let blurPixels = BLUR_RADIUS * frame.particleRadius * pixelsPerMetre;
  let radius = i32(clamp(blurPixels, 1.0, MAX_RADIUS_PIXELS));
  let falloff = 2.0 / f32(radius * radius);
  let range = DEPTH_RANGE * frame.particleRadius;
  let size = vec2i(frame.resolution);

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
`,an=.85,on=3,sn=2,cn=1.8,ln=8,un=.05,U=`r32float`,W=`r16float`,G=`depth32float`,dn=class{#e;#t;#n;#r=new w(V);#i=new Float32Array(64);#a;#o;#s;#c;#l;#u;#d;#f;#p=null;#m=[0,0,0];constructor(e,t,n,r){let{device:i}=n;this.#e=i,this.#t=e,this.#n=n;let a=(e,t)=>i.createBuffer({label:e,size:t,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});this.#a=a(`frame`,V.size),this.#o=a(`collider colors`,this.#i.byteLength),this.#s=i.createSampler({magFilter:`linear`,minFilter:`linear`}),this.#h(),this.setAppearance(r);let o=[D.wgsl,`const PARTICLES_PER_CELL = 4.0;
`];this.#c=function(e,t,n){let r=[V.wgsl,...n,en],i={srcFactor:`one`,dstFactor:`one`},a=(t,n)=>j(e,{label:`smooth depth`,code:[V.wgsl,F,rn],geometry:`fullscreen`,target:{format:U},constants:{directionX:t,directionY:n}});return{depth:j(e,{label:`particle depth`,code:[...r,dt],geometry:`quads`,target:{format:U},depthFormat:G}),thickness:j(e,{label:`particle thickness`,code:[...r,tn],geometry:`quads`,target:{format:W,blend:{color:i,alpha:i}},constants:{radiusScale:cn}}),smoothHorizontal:a(1,0),smoothVertical:a(0,1),composite:j(e,{label:`composite`,code:[V.wgsl,k.wgsl,`const MAX_COLLIDERS = 16;
`,A,F,ot,lt,nn,ut],geometry:`fullscreen`,target:{format:t}})}}(i,t,o);let s=[{buffer:this.#a},{buffer:n.particleBuffer}];this.#l=M(i,this.#c.depth,s),this.#u=M(i,this.#c.thickness,s),this.#f=new ct(n,this.#a),this.#d=new rt(n,this.#a,V.wgsl,o)}render(e,t){let n=this.#t.getCurrentTexture(),r=this.#_(n.width,n.height);this.#g(t,n),this.#d.render(e);let i=this.#c,a=this.#n.particleCount;N(e,{pipeline:i.depth,bindings:this.#l,target:r.surface,depth:r.depth,quads:a}),N(e,{pipeline:i.thickness,bindings:this.#u,target:r.thickness,quads:a});for(let t=0;t<on;t++)N(e,{pipeline:i.smoothHorizontal,bindings:r.smoothHorizontal,target:r.scratch}),N(e,{pipeline:i.smoothVertical,bindings:r.smoothVertical,target:r.surface});this.#n.foam.enabled&&this.#f.render(e,r.foamBindings,r.foam),N(e,{pipeline:i.composite,bindings:r.composite,target:n.createView()})}destroy(){this.#a.destroy(),this.#o.destroy(),this.#d.destroy(),this.#f.destroy(),this.#p?.textures.destroy(),this.#p=null}setAppearance(e){let{tank:t}=this.#n.config;this.#m=e.solid,this.#r.set(0,{floorThickness:e.floor?t.height*un:0,floorColor:e.floor??[0,0,0],absorption:e.absorption,scatter:e.scatter,background:e.background,foamAmount:e.foam})}#h(){let{tank:e,tankOrigin:t,cellSize:n,particleSpacing:r}=this.#n.config,i=r*an;this.#r.set(0,{particleRadius:i,cellSize:n,thicknessScale:r**3/(4/3*Math.PI*i**3),tankMin:t,tankMax:[e.width/2,e.height,e.depth/2],tileSize:Math.max(e.width,e.depth)/ln})}#g(e,t){this.#r.set(0,{view:e.view,projection:e.projection,cameraPosition:e.position,cameraForward:e.forward,cameraRight:e.right,cameraUp:e.up,resolution:[t.width,t.height]}),this.#e.queue.writeBuffer(this.#a,0,this.#r.data),this.#n.colliders.slots.forEach((e,t)=>{let n=e?.color?h(e.color):this.#m;this.#i.set(n,t*4)}),this.#e.queue.writeBuffer(this.#o,0,this.#i)}#_(e,t){let n=this.#p;if(n?.textures.width===e&&n.textures.height===t)return n;n?.textures.destroy();let r=new P(this.#e,e,t),i=r.createView(`surface`,U),a=r.createView(`surface scratch`,U),o=r.createView(`depth`,G),s=r.createView(`thickness`,W,sn),c=r.createView(`foam`,H,2),l={buffer:this.#a},{smoothHorizontal:u,smoothVertical:d,composite:f}=this.#c;return this.#p={textures:r,surface:i,scratch:a,depth:o,thickness:s,foam:c,foamBindings:this.#f.bind(i),smoothHorizontal:M(this.#e,u,[l,i]),smoothVertical:M(this.#e,d,[l,a]),composite:M(this.#e,f,[l,{buffer:this.#n.colliders.buffer},i,s,this.#s,this.#d.output,{buffer:this.#o},c])},this.#p}},er=Math.PI*(3-Math.sqrt(5)),tr=class{#e=new WeakMap;emit(e,t,n){let i=s(e.velocity);if(e.enabled===!1||i===0)return new Float32Array;let o=this.#e.get(e)??{remainder:0,emitted:0};this.#e.set(e,o);let u=i*t,d=Math.PI*e.radius**2*u/n**3+o.remainder,f=Math.floor(d);o.remainder=d-f;let p=l(e.velocity),m=l(c(p,Math.abs(p[1])<.9?[0,1,0]:[1,0,0])),h=c(m,p),g=new Float32Array(f*3);for(let t=0;t<f;t++){let n=o.emitted++,i=n*er,s=e.radius*Math.sqrt(n*.754877666%1),c=r(a(p,(t+.5)/f*u),r(a(m,Math.cos(i)*s),a(h,Math.sin(i)*s)));g.set(r(e.position,c),t*3)}return g}},nr=class{timeStep;maxFrameSeconds;#e=0;constructor(e,t){this.timeStep=e,this.maxFrameSeconds=t}advance(e){let t=Math.min(Math.max(e,0),this.maxFrameSeconds)+this.#e,n=Math.floor(t/this.timeStep);return this.#e=t-n*this.timeStep,n}},K=[0,0,0,1];function q([e,t,n,i],o){let s=[e,t,n],l=a(c(s,o),2);return r(r(o,a(l,i)),c(s,l))}var rr={sphere:1,box:2,boat:3},ir=.36,ar=1e3,J=[0,0,0],or=class{buffer;#e;#t;#n;#r=Array.from({length:16},()=>null);#i=!1;#a=0;constructor(e,t){this.#e=e,this.#t=t;let n=k.size*16,{STORAGE:r,COPY_DST:i,COPY_SRC:a,MAP_READ:o}=GPUBufferUsage;this.buffer=e.createBuffer({label:`colliders`,size:n,usage:r|i|a}),this.#n=e.createBuffer({label:`collider readback`,size:n,usage:o|i})}get slots(){return this.#r.map(e=>e?.collider??null)}update(e,t){let n=new Set(e);this.#r.forEach((e,t)=>{e&&!n.has(e.collider)&&(this.#r[t]=null,this.#e.queue.writeBuffer(this.buffer,t*k.size,sr))});let r=new Set(this.#r.map(e=>e?.collider));for(let e of n){if(r.has(e))continue;let t=this.#r.indexOf(null);if(t===-1)break;let{position:n,rotation:i=K}=e;this.#r[t]={collider:e,position:n,rotation:i,startPosition:n,startRotation:i,force:e.force??J,torque:e.torque??J,moving:!1},this.#u(t,[0,0,0],[0,0,0])}this.#r.forEach((e,n)=>{e&&(this.#o(e,n,t),this.#s(e,n))})}reset(){this.#r.forEach((e,t)=>{e?.collider.density!==void 0&&(e.collider.position=e.position=e.startPosition,e.collider.rotation=e.rotation=e.startRotation,this.#u(t,[0,0,0],[0,0,0]))})}recordRead(e){this.#i||e.copyBufferToBuffer(this.buffer,0,this.#n,0)}finishRead(){if(this.#i||!this.#r.some(e=>e?.collider.density!==void 0))return;this.#i=!0;let e=this.#a;this.#n.mapAsync(GPUMapMode.READ).then(()=>{let t=new Float32Array(this.#n.getMappedRange().slice(0));this.#n.unmap(),this.#i=!1,e===this.#a&&this.#d(t)},()=>void 0)}destroy(){this.buffer.destroy(),this.#n.destroy()}#o(e,t,n){let{position:r,rotation:o=K,density:s}=e.collider,c=r!==e.position||o!==e.rotation;if(!c&&!e.moving)return;let l=s===void 0&&c&&n>0,u=l?a(i(r,e.position),1/n):[0,0,0],d=l?function(e,t,n){if(n<=0)return[0,0,0];let[r,i,a,o]=t,[s,c,l,u]=[-e[0],-e[1],-e[2],e[3]],d=o*s+r*u+i*l-a*c,f=o*c-r*l+i*u+a*s,p=o*l+r*c-i*s+a*u,m=o*u-r*s-i*c-a*l,h=Math.hypot(d,f,p);if(h<1e-9)return[0,0,0];let g=2*Math.atan2(h,Math.abs(m))*Math.sign(m||1)/h/n;return[d*g,f*g,p*g]}(e.rotation,o,n):[0,0,0];e.position=r,e.rotation=o,e.moving=l,this.#u(t,u,d)}#s(e,t){let{force:n=J,torque:r=J}=e.collider;if(n===e.force&&r===e.torque)return;e.force=n,e.torque=r;let{offsets:i,size:a}=k,o=new w(k);o.set(0,this.#c(e)),this.#e.queue.writeBuffer(this.buffer,t*a+i.push,o.data,i.push,a-i.push)}#c({force:e,torque:t}){let{cellSize:n,timeStep:r}=this.#t,i=r**2/(this.#l()*n);return{push:a(e,i),twist:a(t,i/n)}}#l(){return ar*this.#t.cellSize**3/4}#u(e,t,n){let r=this.#r[e];if(!r)return;this.#a++;let{collider:o,position:c,rotation:l}=r,{cellSize:u,timeStep:d,tankOrigin:f}=this.#t,p=a(function(e){if(e.shape===`sphere`)return[e.radius,e.radius,e.radius];let[t,n,r]=e.size;return[t/2,n/2,r/2]}(o),1/u),m=function(e){let{density:t}=e;if(t===void 0)return null;if(!(t>0))throw new C(`invalid-option`,`density must be greater than 0`);if(e.shape===`sphere`){let n=4/3*t*Math.PI*e.radius**3,r=.4*n*e.radius**2;return{mass:n,inertia:[r,r,r]}}let[n,r,i]=e.size,a=t*n*r*i*(e.shape===`boat`?ir:1);return{mass:a,inertia:[a*(r*r+i*i)/12,a*(n*n+i*i)/12,a*(n*n+r*r)/12]}}(o),h=this.#l(),g=e=>h*u**2/e,_=new w(k);_.set(0,{center:a(i(c,f),1/u),shape:rr[o.shape],extent:p,radius:s(p),velocity:a(t,d/u),inverseMass:m?h/m.mass:0,angularVelocity:a(n,d),rotation:l,inverseInertia:m?m.inertia.map(g):J,...this.#c(r)}),this.#e.queue.writeBuffer(this.buffer,e*k.size,_.data)}#d(e){let{cellSize:t,tankOrigin:n}=this.#t,{offsets:r,size:i}=k;this.#r.forEach((a,o)=>{if(a?.collider.density===void 0||a.collider.position!==a.position)return;let s=o*i/4,c=t=>e[s+t/4],{center:l,rotation:u}=r;a.collider.position=a.position=[c(l)*t+n[0],c(l+4)*t+n[1],c(l+8)*t+n[2]],a.collider.rotation=a.rotation=[c(u),c(u+4),c(u+8),c(u+12)]})}},sr=new ArrayBuffer(k.size),Y=`// Quadratic B-spline kernel over the 3x3x3 nodes around a particle. Nodes sit at cell centres.

struct Kernel {
  // Lowest of the 27 nodes.
  base: vec3i,
  // From the particle's cell centre to the particle.
  fraction: vec3f,
  weights: array<vec3f, 3>,
}

fn kernelAt(position: vec3f) -> Kernel {
  let cell = floor(position);
  let f = position - cell - 0.5;
  return Kernel(
    vec3i(cell) - 1,
    f,
    array(0.5 * (0.5 - f) * (0.5 - f), 0.75 - f * f, 0.5 * (0.5 + f) * (0.5 + f)),
  );
}

struct Node {
  index: u32,
  // Multiply velocities by this when writing to or reading from the node.
  mirror: vec3f,
}

// Tank walls are mirrors: a node outside the grid stands for its reflection inside, with the
// velocity through the wall reversed. Flow through the wall cancels out exactly, and water next to
// it sees the density it would see in the open. A looped tank has no walls along x, so nodes past
// one end are the ones at the other end.
fn nodeAt(requested: vec3i) -> Node {
  let size = vec3i(params.gridSize);
  var cell = requested;
  if (params.isLooped == 1) {
    cell.x = (cell.x + size.x) % size.x;
  }
  let below = cell < vec3i(0);
  let above = cell >= size;
  let inside = vec3u(select(select(cell, -1 - cell, below), 2 * size - 1 - cell, above));
  return Node(
    inside.x + params.gridSize.x * (inside.y + params.gridSize.y * inside.z),
    select(vec3f(1.0), vec3f(-1.0), below | above),
  );
}
`,cr=`// Moves the foam with the water. Runs once per frame, so velocities cover several substeps.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> foam: array<FoamParticle>;
// xyz is velocity, w is mass.
@group(0) @binding(2) var<storage, read> grid: array<vec4f>;
@group(0) @binding(3) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;

// Share of full water around a bubble. Below the first value it flies, above the second it is held
// by the water. The surface itself is near one half.
const IN_WATER = vec2f(0.1, 0.35);
const SURFACE = 0.55;
// How fast bubbles come up, in m/s.
const RISE_SPEED = 0.5;
const WALL_MARGIN = 0.01;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&foam)) {
    return;
  }
  var bubble = foam[id.x];
  if (bubble.life <= 0.0) {
    return;
  }
  let steps = f32(params.substeps);

  let kernel = kernelAt(bubble.position);
  var momentum = vec3f(0.0);
  var mass = 0.0;
  for (var z = 0; z < 3; z++) {
    for (var y = 0; y < 3; y++) {
      for (var x = 0; x < 3; x++) {
        let weight = kernel.weights[x].x * kernel.weights[y].y * kernel.weights[z].z;
        let node = nodeAt(kernel.base + vec3i(x, y, z));
        let value = grid[node.index];
        momentum += value.xyz * node.mirror * value.w * weight;
        mass += value.w * weight;
      }
    }
  }

  let wetness = mass / params.restDensity;
  let held = smoothstep(IN_WATER.x, IN_WATER.y, wetness);
  let flying = bubble.velocity + params.gravity * steps;
  var carried = momentum / max(mass, 1e-6);
  // Bubbles rise until they reach the surface, then stay there.
  let rise = clamp((wetness - SURFACE) * 4.0, -0.5, 1.0) * RISE_SPEED;
  carried.y += rise * params.timeStep / params.cellSize;
  bubble.velocity = mix(flying, carried, held);
  bubble.position += bubble.velocity * steps;

  for (var i = 0u; i < MAX_COLLIDERS; i++) {
    if (colliders[i].shape == SHAPE_NONE) {
      continue;
    }
    let surface = colliderSurface(colliders[i], bubble.position);
    if (surface.distance < 0.0) {
      bubble.position -= surface.normal * surface.distance;
      // Spray that lands on something dry is gone.
      bubble.life *= held;
    }
  }

  let size = vec3f(params.gridSize);
  if (params.isLooped == 1) {
    bubble.position.x -= size.x * floor(bubble.position.x / size.x);
  }
  // Spray over the edge of the tank falls back along the wall. The top is open.
  let limit = vec3f(size.x, 1e6, size.z) - WALL_MARGIN;
  bubble.position = clamp(bubble.position, vec3f(WALL_MARGIN), limit);

  // Under water, bubbles cannot pop.
  let submerged = smoothstep(0.7, 0.95, wetness);
  bubble.wetness = wetness;
  bubble.life -= params.timeStep * steps * (1.0 - 0.8 * submerged);
  foam[id.x] = bubble;
}
`,lr=`// Water that is torn or folded at the surface takes in air. Runs once per frame.
//
// Follows the idea of Ihmsen et al. (2012): foam comes from water that is both turbulent and fast.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> particles: array<Particle>;
@group(0) @binding(2) var<storage, read_write> foam: array<FoamParticle>;
// Total number spawned so far. Its remainder is the next place in the ring.
@group(0) @binding(3) var<storage, read_write> cursor: atomic<u32>;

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
  let particle = particles[id.x];
  let seconds = params.timeStep * f32(params.substeps);
  let expected = SPAWN_RATE * airTaken(particle) * seconds;
  if (expected <= 0.0) {
    return;
  }
  // The position changes all the time, so it doubles as a random seed.
  let seed = bitcast<vec3u>(particle.position) + vec3u(id.x, 0u, 0u);
  let count = min(u32(expected + random(seed).x), MAX_PER_FRAME);
  if (count == 0u) {
    return;
  }

  let first = atomicAdd(&cursor, count);
  for (var i = 0u; i < count; i++) {
    let place = random(seed + vec3u(0u, i + 1u, 0u));
    let luck = random(seed + vec3u(0u, i + 1u, 7u)).x;
    let offset = place - 0.5;
    foam[(first + i) % arrayLength(&foam)] = FoamParticle(
      clamp(particle.position + offset, vec3f(0.0), vec3f(params.gridSize)),
      mix(LIFETIME.x, LIFETIME.y, luck * luck * luck),
      particle.velocity + particle.affine * offset,
      particle.density / params.restDensity,
    );
  }
}
`,ur=64;function X(e,t,n,r){let i=e.createShaderModule({label:t,code:[E.wgsl,...n].join(`
`)}),a=e.createComputePipeline({label:t,layout:`auto`,compute:{module:i}});return{pipeline:a,bindings:e.createBindGroup({label:t,layout:a.getBindGroupLayout(0),entries:r.map((e,t)=>({binding:t,resource:{buffer:e}}))})}}function Z(e,t,n=1){e.setPipeline(t.pipeline),e.setBindGroup(0,t.bindings),e.dispatchWorkgroups(Math.ceil(n/ur))}var dr=2**18,ei=class{buffer;capacity;#e=!0;#t;#n;#r;#i;constructor(e,t){this.#t=e,this.capacity=Math.min(t.capacity,dr);let n=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC;this.buffer=e.createBuffer({label:`foam`,size:this.capacity*O.size,usage:n}),this.#n=e.createBuffer({label:`foam cursor`,size:4,usage:n}),this.#r=X(e,`spawn foam`,[D.wgsl,O.wgsl,lr],[t.params,t.particles,this.buffer,this.#n]),this.#i=X(e,`move foam`,[k.wgsl,`const MAX_COLLIDERS = 16;
`,A,O.wgsl,Y,cr],[t.params,this.buffer,t.grid,t.colliders])}get enabled(){return this.#e}set enabled(e){this.#e&&!e&&this.clear(),this.#e=e}step(e,t){this.#e&&(Z(e,this.#i,this.capacity),Z(e,this.#r,t))}clear(){let e=this.#t.createCommandEncoder({label:`clear foam`});e.clearBuffer(this.buffer),this.#t.queue.submit([e.finish()])}destroy(){this.buffer.destroy(),this.#n.destroy()}},ti=`// WGSL has no floating point atomics, so particles add to the grid in fixed point.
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
`,ni=`// Step 4 of 4: particles read the new velocity back from the grid and move.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> particles: array<Particle>;
@group(0) @binding(2) var<storage, read> grid: array<vec4f>;
@group(0) @binding(3) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;

// Density is measured with a smooth kernel that reaches into solids, where there is no water. It
// reads too low there, so water would pack against the solid and lift it less than it should. This
// is the share of the kernel outside a flat solid at the given distance. The exact form is an erf.
fn openShare(position: vec3f) -> f32 {
  var share = 1.0;
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
    if (colliders[i].shape != SHAPE_NONE) {
      share *= 0.5 + 0.5 * tanh(1.2 * colliderSurface(colliders[i], position).distance);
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
  var position = particles[id.x].position;
  let kernel = kernelAt(position);

  var velocity = vec3f(0.0);
  var affine = mat3x3f();
  var density = 0.0;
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
        density += value.w * weight;
      }
    }
  }
  affine *= 4.0;
  density /= openShare(position);

  // Pressure must not react to noise in the measured density, or still water starts to boil. So each
  // particle follows its own density through the flow, and the measurement only corrects the drift.
  let divergence = affine[0].x + affine[1].y + affine[2].z;
  let advected = particles[id.x].density * clamp(1.0 - divergence, 0.5, 1.5);
  density = mix(advected, density, params.densityCorrection);

  position += velocity;
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
    if (colliders[i].shape == SHAPE_NONE) {
      continue;
    }
    let surface = colliderSurface(colliders[i], position);
    position -= surface.normal * min(surface.distance, 0.0);
  }
  if (params.isLooped == 1) {
    let width = f32(params.gridSize.x);
    position.x -= width * floor(position.x / width);
  }
  position = clamp(position, vec3f(WALL_MARGIN), vec3f(params.gridSize) - WALL_MARGIN);

  particles[id.x] = Particle(position, density, velocity, affine);
}
`,ri=`// Step 3 of 4: floating solids react to the water, fall, turn and bounce off the tank.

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
  if (collider.shape != SHAPE_BOAT) {
    return vec3f(0.0);
  }
  let keel = rotate(collider.rotation, collider.extent * -vec3f(BALLAST_AFT, BALLAST_DEPTH, 0.0));
  return cross(keel, params.gravity / collider.inverseMass);
}

fn takeReaction(value: ptr<storage, atomic<i32>, read_write>) -> f32 {
  return f32(atomicExchange(value, 0)) / REACTION_SCALE;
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
  var collider = colliders[index];
  if (collider.shape == SHAPE_NONE || collider.inverseMass == 0.0) {
    return;
  }
  let reaction = &reactions[index];
  let force = vec3f(
    takeReaction(&(*reaction).force[0]),
    takeReaction(&(*reaction).force[1]),
    takeReaction(&(*reaction).force[2]),
  );
  let torque = collider.radius * vec3f(
    takeReaction(&(*reaction).torque[0]),
    takeReaction(&(*reaction).torque[1]),
    takeReaction(&(*reaction).torque[2]),
  );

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

  let size = vec3f(params.gridSize);
  let margin = min(reach(collider), 0.5 * size);
  let inside = clamp(collider.center, margin, size - margin);
  let hit = inside != collider.center;
  let inwards = (inside - collider.center) * collider.velocity > vec3f(0.0);
  collider.velocity = select(collider.velocity, -BOUNCE * collider.velocity, hit & !inwards);
  collider.center = inside;

  colliders[index] = collider;
}
`,ii=`// Step 1 of 4: every particle adds its mass, momentum and internal forces to nearby grid nodes.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> particles: array<Particle>;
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
  let particle = particles[id.x];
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

  let kernel = kernelAt(particle.position);
  for (var z = 0; z < 3; z++) {
    for (var y = 0; y < 3; y++) {
      for (var x = 0; x < 3; x++) {
        let weight = kernel.weights[x].x * kernel.weights[y].y * kernel.weights[z].z;
        let toNode = vec3f(vec3i(x, y, z) - 1) - kernel.fraction;
        let node = nodeAt(kernel.base + vec3i(x, y, z));
        let momentum = weight * node.mirror * (particle.velocity + affineMomentum * toNode);
        atomicAdd(&accumulator[node.index].momentumX, toFixed(momentum.x));
        atomicAdd(&accumulator[node.index].momentumY, toFixed(momentum.y));
        atomicAdd(&accumulator[node.index].momentumZ, toFixed(momentum.z));
        atomicAdd(&accumulator[node.index].mass, toFixed(weight));
      }
    }
  }
}
`,ai=`// What the water did to each floating solid during a substep, in fixed point.
//
// Torque is divided by the solid's radius, so it stays in the same range as the force.
const REACTION_SCALE = 16384.0;

struct Reaction {
  force: array<atomic<i32>, 3>,
  torque: array<atomic<i32>, 3>,
}
`,oi=`// Step 2 of 4: turn accumulated momentum into velocity, then apply gravity, stirring and solids.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> accumulator: array<AccumulatorCell>;
// xyz is velocity, w is mass.
@group(0) @binding(2) var<storage, read_write> grid: array<vec4f>;
@group(0) @binding(3) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;
@group(0) @binding(4) var<storage, read_write> reactions: array<Reaction, MAX_COLLIDERS>;

// Cells per substep. Only reached by stray droplets and very fast colliders.
const MAX_SPEED = 0.9;

// Pulls water near the pointer ray towards the pointer's velocity.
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
    let surface = colliderSurface(colliders[i], position);
    if (surface.distance >= 0.0) {
      continue;
    }
    let approach = dot(result - colliderVelocityAt(colliders[i], position), surface.normal);
    let push = -surface.normal * min(approach, 0.0);
    result += push;
    if (colliders[i].inverseMass > 0.0) {
      react(i, position - colliders[i].center, -push * mass);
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

  let size = params.gridSize;
  let cell = vec3u(index % size.x, (index / size.x) % size.y, index / (size.x * size.y));
  let position = vec3f(cell) + 0.5;

  var velocity = momentum / mass + params.gravity;
  velocity = drive(velocity, position);
  velocity = stir(velocity, position);
  velocity = collideWithSolids(velocity, position, mass);
  velocity *= min(1.0, MAX_SPEED / max(length(velocity), 1e-6));
  grid[index] = vec4f(velocity, mass);
}
`,si=16,ci=16,li=24,ui=.02,di=.08,ea=.12,ta=.15,na=class{device;config;particleBuffer;colliders;foam;#e=new w(E);#t;#n;#r;#i;#a;#o;#s;#c;#l;#u=0;#d=0;constructor(e,t){this.device=e,this.config=t;let{gridSize:n,maxParticles:r}=t;this.#a=n[0]*n[1]*n[2];let i=(t,n,r)=>e.createBuffer({label:t,size:n,usage:r}),{STORAGE:a,UNIFORM:o,COPY_DST:s,COPY_SRC:c}=GPUBufferUsage;this.particleBuffer=i(`particles`,r*D.size,a|s|c),this.#r=i(`grid accumulator`,this.#a*si,a),this.#i=i(`grid`,this.#a*ci,a),this.#t=i(`simulation params`,E.size,o|s),this.#n=i(`collider reactions`,16*li,a),this.colliders=new or(e,t),this.#e.set(0,{gridSize:n,restDensity:4,stiffness:t.stiffness,timeStep:t.timeStep,cellSize:t.cellSize,densityCorrection:t.densityCorrection,isLooped:+!!t.isLooped,streamStrength:1-Math.exp(-t.timeStep/di),streamReach:n[0]*ea}),this.setViscosity(t.viscosity);let l=[k.wgsl,`const MAX_COLLIDERS = 16;
`,A];this.#o=X(e,`particles to grid`,[D.wgsl,Y,ti,ii],[this.#t,this.particleBuffer,this.#r]),this.#s=X(e,`update grid`,[...l,ti,ai,oi],[this.#t,this.#r,this.#i,this.colliders.buffer,this.#n]),this.#c=X(e,`move colliders`,[...l,ai,ri],[this.#t,this.colliders.buffer,this.#n]),this.#l=X(e,`grid to particles`,[...l,D.wgsl,Y,ni],[this.#t,this.particleBuffer,this.#i,this.colliders.buffer]),this.foam=new ei(e,{params:this.#t,particles:this.particleBuffer,grid:this.#i,colliders:this.colliders.buffer,capacity:r})}get particleCount(){return this.#u}addParticles(e,t=[0,0,0]){let{maxParticles:n}=this.config,r=Math.min(e.length/3,n);if(r===0)return;let{offsets:i,size:a}=D,o=new Float32Array(r*a/4),s=this.#f(t),{tankOrigin:c,cellSize:l}=this.config;for(let t=0;t<r;t++){let n=t*a/4;for(let r=0;r<3;r++){let a=e[t*3+r];o[n+i.position/4+r]=(a-c[r])/l}o[n+i.density/4]=4,o.set(s,n+i.velocity/4)}let u=a,d=Math.min(r,n-this.#d),{queue:f}=this.device;f.writeBuffer(this.particleBuffer,this.#d*u,o.buffer,0,d*u),d<r&&f.writeBuffer(this.particleBuffer,0,o.buffer,d*u),this.#d=(this.#d+r)%n,this.#u=Math.min(this.#u+r,n)}clear(){this.#u=0,this.#d=0,this.foam.clear()}setGravity(e){let{timeStep:t,cellSize:n}=this.config;this.#e.set(0,{gravity:a(e,t**2/n)})}setViscosity(e){let{timeStep:t,cellSize:n}=this.config,r=e*t/n**2;this.#e.set(0,{viscosity:Math.min(r,ta)})}setStream(e){this.#e.set(0,{streamSpeed:this.#f([e,0,0])[0]})}setStir(e){e?this.#e.set(0,{stirOrigin:function(e,t){let{tankOrigin:n,cellSize:r}=e;return[(t[0]-n[0])/r,(t[1]-n[1])/r,(t[2]-n[2])/r]}(this.config,e.origin),stirDirection:e.direction,stirRadius:e.radius/this.config.cellSize,stirVelocity:this.#f(e.velocity),stirStrength:1-Math.exp(-this.config.timeStep/ui)}):this.#e.set(0,{stirStrength:0})}setColliders(e,t){this.colliders.update(e,t)}step(e,t){if(t===0||this.#u===0)return;this.#e.set(0,{particleCount:this.#u,substeps:t}),this.device.queue.writeBuffer(this.#t,0,this.#e.data);let n=e.beginComputePass({label:`fluid simulation`});for(let e=0;e<t;e++)Z(n,this.#o,this.#u),Z(n,this.#s,this.#a),Z(n,this.#c),Z(n,this.#l,this.#u);this.foam.step(n,this.#u),n.end()}destroy(){this.particleBuffer.destroy(),this.#r.destroy(),this.#i.destroy(),this.#t.destroy(),this.#n.destroy(),this.colliders.destroy(),this.foam.destroy()}#f(e){return a(e,this.config.timeStep/this.config.cellSize)}},ra=.25;function ia(e,t,n){let r=n=>Math.max(0,Math.floor((e.max[n]-e.min[n])/t+1e-6)),[i,a,o]=[r(0),r(1),r(2)],s=new Float32Array(i*a*o*3),c=()=>.5+(n()-.5)*ra,l=0;for(let n=0;n<a;n++)for(let r=0;r<o;r++)for(let a=0;a<i;a++)s[l++]=e.min[0]+(a+c())*t,s[l++]=e.min[1]+(n+c())*t,s[l++]=e.min[2]+(r+c())*t;return s}var aa={width:2,height:1,depth:1},oa=.4,sa=.6,ca=58,la=[1.5,2];async function ua(e,t={}){let r=await n();try{return new da(r,e,t)}catch(e){throw r.destroy(),e}}var da=class{tank;colliders;emitters;camera;#e;#t;#n;#r;#i;#a;#o=new tr;#s;#c;#l;#u=new Set;#d;#f;#p;#m;#h;#g=0;#_=!1;constructor(e,n,r){let{fill:i=oa,gravity:o=[0,-9.81,0]}=r;if(typeof i==`number`&&!(i>=0&&i<=1))throw new C(`invalid-option`,`fill must be between 0 and 1`);let{realTimeFps:c=ca}=r;if(!(c>0))throw new C(`invalid-option`,`realTimeFps must be greater than 0`);let l=r.tank??aa,u=function(e){let{tank:t,cells:n,gravity:r,viscosity:i,maxFill:o}=e;if(T(`tank.width`,t.width),T(`tank.height`,t.height),T(`tank.depth`,t.depth),T(`cells`,n),!(o>0&&o<=1))throw new C(`invalid-option`,`maxFill must be greater than 0 and at most 1`);if(!(i>=0))throw new C(`invalid-option`,`viscosity cannot be negative`);let c=t.width*t.height*t.depth,l=Math.cbrt(c/n),u=e=>Math.max(ie,Math.round(e/l)),d=[u(t.width),u(t.height),u(t.depth)],[f,p,m]=a(d,l),h={width:f,height:p,depth:m},g=Math.max(s(r),le),_=oe*Math.sqrt(g*h.height),v=se*l/_;return{tank:h,tankOrigin:[-h.width/2,0,-h.depth/2],cellSize:l,particleSpacing:l/Math.cbrt(4),timeStep:v,gridSize:d,maxParticles:Math.min(Math.ceil(d[0]*d[1]*d[2]*4*o),ce),stiffness:4*se**2/ae,viscosity:i,isLooped:e.isLooped??!1,densityCorrection:1-Math.exp(-v/ue)}}({tank:l,cells:eo(r,l,i),gravity:o,viscosity:r.viscosity??1e-6,isLooped:r.stream!==void 0,maxFill:r.maxFill??Math.max(sa,typeof i==`number`?i:0)});if(u.maxParticles*D.size>e.limits.maxStorageBufferBindingSize)throw new C(`invalid-option`,`This GPU cannot hold that many particles`);this.#p=r.appearance??{};let d=_(this.#p,u.tank.height),f=n.getContext(`webgpu`);if(!f)throw new C(`unsupported`,`The canvas already has a different kind of context`);let m=navigator.gpu.getPreferredCanvasFormat();f.configure({device:e,format:m,alphaMode:`premultiplied`}),this.#e=e,this.#t=n,this.#n=f,this.#m=o,this.#h=r.stream??null,this.#f=r.pixelRatio??Math.min(Math.max(devicePixelRatio,la[0]),la[1]),this.tank=u.tank,this.colliders=r.colliders??[],this.emitters=r.emitters??[];let{width:h,height:g,depth:v}=u.tank,y=u.tankOrigin,b=[h/2,g,v/2];this.#d=typeof i==`number`?[{min:y,max:[b[0],g*i,b[2]]}]:i.map(e=>function(e,t,n){let r=e=>[Math.min(Math.max(e[0],t[0]),n[0]),Math.min(Math.max(e[1],t[1]),n[1]),Math.min(Math.max(e[2],t[2]),n[2])];return{min:r(e.min),max:r(e.max)}}(e,y,b)),this.camera=new te(y,b,r.camera),this.#r=new na(e,u),this.#r.foam.enabled=d.foam>0,this.#i=new dn(f,m,this.#r,d),this.#a=new nr(u.timeStep,1/c),this.#s=new p(n,this.camera,y,b,{stir:r.interaction?.stir??!0,orbit:r.interaction?.orbit??!0}),this.reset(),e.lost.then(e=>{this.#_||(this.destroy(),r.onError?.(new C(`device-lost`,e.message)))}),this.#c=new t(n,e=>this.#v(e)),this.#l=new ResizeObserver(()=>this.#y()),this.#l.observe(n),this.#c.running=r.autoplay??!0}get gravity(){return this.#m}set gravity(e){this.#m=e}get stream(){return this.#h}set stream(e){if(this.#h===null)throw new C(`invalid-option`,`Pass the stream option to createWater first`);this.#h=e}set viscosity(e){this.#r.setViscosity(e)}setAppearance(e){this.#p={...this.#p,...e};let t=_(this.#p,this.tank.height);this.#r.foam.enabled=t.foam>0,this.#i.setAppearance(t)}get particleCount(){return this.#r.particleCount}get time(){return this.#g}get playing(){return this.#c.running}play(){this.#_||(this.#c.running=!0)}pause(){this.#c.running=!1}reset(){let e=m(1);this.#r.clear(),this.#r.colliders.reset();for(let t of this.#d)this.#r.addParticles(ia(t,this.#r.config.particleSpacing,e),[this.#h??0,0,0])}onFrame(e){return this.#u.add(e),()=>this.#u.delete(e)}destroy(){this.#_||(this.#_=!0,this.#c.destroy(),this.#l.disconnect(),this.#s.destroy(),this.#i.destroy(),this.#r.destroy(),this.#n.unconfigure(),this.#e.destroy())}#v(e){for(let t of this.#u)t(e);let{config:t}=this.#r,n=this.#a.advance(e),r=n*t.timeStep;this.#g+=r,this.#r.setGravity(this.#m),this.#r.setStream(this.#h??0),this.#r.setStir(this.#s.stir(e)),this.#r.setColliders(this.colliders,e);for(let e of this.emitters){let n=this.#o.emit(e,r,t.particleSpacing);this.#r.addParticles(n,e.velocity)}this.#x(e=>{this.#r.step(e,n),this.#r.colliders.recordRead(e),this.#b(e)}),this.#r.colliders.finishRead()}#y(){let{clientWidth:e,clientHeight:t}=this.#t;if(e===0||t===0)return;let n=this.#e.limits.maxTextureDimension2D;this.#t.width=Math.min(Math.round(e*this.#f),n),this.#t.height=Math.min(Math.round(t*this.#f),n),this.#x(e=>this.#b(e))}#b(e){let t=this.camera.frame(this.#t.width/this.#t.height);this.#i.render(e,t)}#x(e){let t=this.#e.createCommandEncoder({label:`water frame`});e(t),this.#e.queue.submit([t.finish()])}};function eo({quality:e=`medium`,particles:t},n,r){if(t===void 0){if(!(e in re))throw new C(`invalid-option`,`Unknown quality "${String(e)}"`);return re[e]}if(!(t>0))throw new C(`invalid-option`,`particles must be greater than 0`);let i=typeof r==`number`?r:r.reduce((e,{min:t,max:n})=>e+(n[0]-t[0])*(n[1]-t[1])*(n[2]-t[2]),0)/(n.width*n.height*n.depth);if(!(i>0))throw new C(`invalid-option`,`particles needs some starting water to size the grid`);return t/(4*i)}var to=matchMedia(`(pointer: coarse)`).matches&&Math.min(screen.width,screen.height)<600,no=[{key:`particles`,label:`Particles`,min:2e4,max:2e6,logarithmic:!0,format:function(e){return e>=1e6?`${(e/1e6).toFixed(2)}M`:`${Math.round(e/1e3)}k`}},{key:`gravity`,label:`Gravity`,min:0,max:15,format:e=>`${e.toFixed(1)} m/s²`},{key:`viscosity`,label:`Viscosity`,min:1e-6,max:.03,logarithmic:!0,format:e=>`${(e*1e6).toLocaleString(`en`,{maximumSignificantDigits:2})}× water`},{key:`clarity`,label:`Clarity`,min:.3,max:12,format:e=>`${e.toFixed(1)} m`},{key:`foam`,label:`Foam`,min:0,max:2,format:e=>`${Math.round(e*100)}%`}],ro=[`GPU`,`Frame rate`,`Frame time`,`Speed`,`Particles`],io=500,Q=1e3,ao=class{settings;#e;#t=new Map;#n=[];#r=null;#i=0;#a=performance.now();#o=0;constructor(e,t){this.#e=e,this.settings={...e};let n=$(`details`,{className:`panel`,open:innerWidth>900});n.append($(`summary`,{textContent:`Stats and settings`}));let r=$(`dl`);for(let e of ro){let t=$(`dd`,{textContent:`…`});this.#t.set(e,t),r.append($(`dt`,{textContent:e}),t)}this.#t.get(`GPU`).textContent=function(){let e=document.createElement(`canvas`).getContext(`webgl2`),t=e?.getExtension(`WEBGL_debug_renderer_info`);if(!e||!t)return`Unknown`;let n=String(e.getParameter(t.UNMASKED_RENDERER_WEBGL));return e.getExtension(`WEBGL_lose_context`)?.loseContext(),/^ANGLE \([^,]+, (.+?)(?: \(0x| Direct3D|, |\)$)/.exec(n)?.[1]??n}(),n.append(r);for(let e of no)n.append(this.#l(e,t.onChange));n.append(this.#u(t.onChange));let i=$(`button`,{type:`button`,textContent:`Reset settings`});i.addEventListener(`click`,()=>{Object.assign(this.settings,this.#e),this.#n.forEach(e=>e()),t.onChange(this.settings,null)});let a=$(`button`,{type:`button`,textContent:`Restart water`});a.addEventListener(`click`,t.onRestart);let o=$(`div`,{className:`actions`});o.append(a,i),n.append(o),document.body.append(n)}watch(e){this.#r=e,this.#s(),e.onFrame(()=>this.#c())}setParticles(e){this.settings.particles=e,this.#n.forEach(e=>e())}#s(){this.#i=0,this.#a=performance.now(),this.#o=this.#r?.time??0}#c(){this.#i++;let e=performance.now()-this.#a;if(e<io||!this.#r)return;let t=(e,t)=>{this.#t.get(e).textContent=t},n=(this.#r.time-this.#o)*1e3/e;t(`Frame rate`,`${Math.round(this.#i*1e3/e)} fps`),t(`Frame time`,`${(e/this.#i).toFixed(1)} ms`),t(`Speed`,`${Math.min(100,Math.round(n*100))}% of real time`),t(`Particles`,this.#r.particleCount.toLocaleString(`en`)),this.#s()}#l(e,t){let{key:n,min:r,max:i,logarithmic:a}=e,o=$(`input`,{type:`range`,min:`0`,max:String(Q)}),s=$(`output`),c=()=>{o.value=String((e=>a?Math.log(e/r)/Math.log(i/r):(e-r)/(i-r))(this.settings[n])*Q),s.textContent=e.format(this.settings[n])};c(),this.#n.push(c);let l=n===`particles`?`change`:`input`;return o.addEventListener(`input`,()=>{this.settings[n]=(e=>a?r*(i/r)**e:r+(i-r)*e)(Number(o.value)/Q),s.textContent=e.format(this.settings[n])}),o.addEventListener(l,()=>t(this.settings,n)),oo(e.label,s,o)}#u(e){let t=$(`input`,{type:`color`}),n=()=>t.value=this.settings.color;return n(),this.#n.push(n),t.addEventListener(`input`,()=>{this.settings.color=t.value,e(this.settings,`color`)}),oo(`Water color`,t)}};function $(e,t={}){return Object.assign(document.createElement(e),t)}function oo(e,...t){let n=$(`label`,{className:`field`});return n.append($(`span`,{textContent:e}),...t),n}function so(e){console.error(e);let t=document.createElement(`p`);t.className=`error`,t.textContent=e instanceof C&&e.code===`unsupported`?`This demo needs WebGPU. Try a recent version of Chrome, Edge or Safari.`:`The simulation could not start: ${e instanceof Error?e.message:String(e)}`,document.querySelector(`canvas`)?.replaceWith(t)}var co={pixelRatio:1.25,realTimeFps:28};async function lo(e){var t;let n=document.querySelector(`canvas`),r=null,i=!1,a=async t=>{r?.destroy(),r=null,r=await ua(n,{...e.options(t.particles),particles:t.particles,...to&&co,onError:so}),uo(r,t),e.onStart?.(r),c.watch(r),i||function(e,t,n){if(t<=2e4)return;let r=3,i=0,a=0,o=e.onFrame(e=>{if(r-->0||e>4||(i++,(a+=e)<2))return;o();let s=i/a;s<20&&n(Math.max(Math.round(t*s/30),2e4))})}(r,t.particles,e=>{i||(c.setParticles(e),s())})},o=Promise.resolve(),s=()=>o=o.then(()=>a(c.settings)).catch(so),c=new ao({particles:(t=e.particles,to?Math.min(t,6e4):t),gravity:9.81,viscosity:1e-6,clarity:1.8,foam:1,color:`#5aa9b8`},{onRestart:()=>r?.reset(),onChange:(e,t)=>{t===`particles`&&(i=!0),t===null&&(i=!1),t===`particles`||t===null?s():r&&uo(r,e)}});await s()}function uo(e,t){e.gravity=[0,-t.gravity,0],e.viscosity=t.viscosity,e.setAppearance({waterColor:t.color,clarity:t.clarity,foam:t.foam})}function es(e,t){let n=[...e];for(let e of n)e.addEventListener(`click`,()=>{for(let t of n)t.ariaPressed=String(t===e);t(e)})}var ts=.08,ns=.5,rs=class{heading=0;turnRate=0;sideSpeed=0;#e=0;#t=0;#n=null;update(e,t){let[n,,r]=e.position,[i,,a]=q(e.rotation??[0,0,0,1],[1,0,0]);this.heading=Math.atan2(-a,i);let o=this.#n;if(this.#n={x:n,z:r,heading:this.heading},!o||Math.hypot(n-o.x,r-o.z)>ns){this.turnRate=this.sideSpeed=this.#e=this.#t=0;return}let s=1-Math.exp(-t/ts);this.turnRate+=(is(this.heading-o.heading)/t-this.turnRate)*s,this.#e+=((n-o.x)/t-this.#e)*s,this.#t+=((r-o.z)/t-this.#t)*s,this.sideSpeed=-this.#e*Math.sin(this.heading)-this.#t*Math.cos(this.heading)}},is=e=>Math.atan2(Math.sin(e),Math.cos(e)),as={ArrowUp:`forward`,KeyW:`forward`,ArrowDown:`back`,KeyS:`back`,ArrowLeft:`left`,KeyA:`left`,ArrowRight:`right`,KeyD:`right`},os={slow:100,normal:220,fast:420},ss=.5,cs=1.8,ls=160,us=60,ds=250,ec=.35,tc=class{#e=new Map;#t=null;#n=new rs;#r=os.normal;#i=0;#a=0;constructor(e,t){es(t,e=>this.#r=os[e.dataset.speed]),addEventListener(`keydown`,e=>this.#o(e)),addEventListener(`keyup`,e=>this.#e.delete(e.code)),addEventListener(`blur`,()=>this.#e.clear());for(let t of e){let e=t.dataset.command;t.addEventListener(`pointerdown`,n=>{t.setPointerCapture(n.pointerId),this.#e.set(`pointer ${n.pointerId}`,e)}),t.addEventListener(`lostpointercapture`,e=>{this.#e.delete(`pointer ${e.pointerId}`)}),t.addEventListener(`contextmenu`,e=>e.preventDefault())}}takeOver(e){this.#t=e,this.#i=0,this.#a=0,this.#n=new rs}update(e){if(!this.#t||e<=0)return;let t=1-Math.exp(-e/ec);this.#i+=(this.#s(`forward`,`back`)-this.#i)*t,this.#a+=(this.#s(`left`,`right`)-this.#a)*t,this.#n.update(this.#t,e);let{heading:n,turnRate:r,sideSpeed:i}=this.#n,a=this.#i<-.1,o=this.#i*this.#r*(a?ss:1),s=-i*ds,c=[Math.cos(n),-Math.sin(n)],l=[-Math.sin(n),-Math.cos(n)];this.#t.force=[c[0]*o+l[0]*s,0,c[1]*o+l[1]*s];let u=this.#a*cs*(a?-1:1);this.#t.torque=[0,u*us+(u-r)*ls,0]}#o(e){let t=as[e.code];!t||e.ctrlKey||e.metaKey||e.altKey||e.target instanceof HTMLInputElement&&e.code.startsWith(`Arrow`)||(e.preventDefault(),this.#e.set(e.code,t))}#s(e,t){let n=[...this.#e.values()];return Number(n.includes(e))-Number(n.includes(t))}},nc={calm:[0,0],gentle:[.3,.2],rough:[1.3,.8]},rc=1.5,ic=class{#e=nc.calm;#t=0;#n=0;rhythm=[1,1];constructor(e){es(e,e=>this.#e=nc[e.dataset.waves])}update(e,t){let n=1-Math.exp(-t/rc);this.#t+=(this.#e[0]-this.#t)*n,this.#n+=(this.#e[1]-this.#n)*n;let[r,i]=this.rhythm,a=e.time,[,o]=e.gravity;e.gravity=[this.#t*Math.sin(a*r),o,this.#n*Math.sin(a*i+1)]}};function ac({tank:e,waterDepth:t},n){let r=e.width*e.depth*t/.07**3;return Math.min(Math.sqrt(n/r),1)}function oc({camera:e},t,n){let r=1-Math.exp(-n/.4),[i,a,o]=e.target;e.target=[i+(t.position[0]-i)*r,a,o+(t.position[2]-o)*r]}await async function(e){let{waterDepth:t}=e;document.body.insertAdjacentHTML(`beforeend`,`<section class="controls">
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
`);let n=e=>document.querySelectorAll(`[data-${e}]`),r=new tc(n(`command`),n(`speed`)),i=new ic(n(`waves`));await lo({particles:e.particles,options:n=>{let r=ac(e,n),{width:i,height:a,depth:o}=e.tank,{camera:s}=e,{zoom:c=1}=s;return{tank:{width:i*r,height:a,depth:o*r},fill:t/a,camera:{...s,zoom:Math.max(c*r,Math.min(c,1.5))}}},onStart:n=>{let{width:a,depth:o}=n.tank,s=e.buoys.filter(([e,t])=>Math.abs(e)<a/2-.5&&Math.abs(t)<o/2-.5).map(([e,n])=>[e,t,n]),c=e.tank.width/a;i.rhythm=[e.waveRhythm[0]*c,e.waveRhythm[1]*c];let l={shape:`boat`,position:[0,t+.12,0],size:[1.6,.66,.62],density:420,color:`#1f4e6b`},u=s.map(e=>({shape:`sphere`,position:e,radius:.16,density:300,color:`#e8b13a`}));n.colliders.push(l,...u),r.takeOver(l),n.onFrame(t=>{r.update(t),i.update(n,t),u.forEach((e,t)=>function(e,t,n){let[r,,i]=e.position,a=(t[0]-r)*8,o=(t[2]-i)*8,[s,,c]=n.size,[l,,u]=q(n.rotation??[0,0,0,1],[1,0,0]),d=(s-c)/2,f=r-n.position[0],p=i-n.position[2],m=Math.min(Math.max(f*l+p*u,-d),d),h=f-l*m,g=p-u*m,_=Math.hypot(h,g),v=c/2+e.radius-_;v>0&&_>0&&(a+=h/_*v*400,o+=g/_*v*400),e.force=[a,0,o]}(e,s[t],l)),e.followBoat&&oc(n,l,t)})}})}({particles:45e4,tank:{width:22,height:1,depth:13},waterDepth:.4,buoys:[[3,-1.5],[-2,2.2],[7.5,2.5],[8.5,-4],[1,-4.8],[-5,-3],[-8.5,1],[-6,4.6],[3.5,4.8]],waveRhythm:[2.2,1.85],camera:{azimuth:28,elevation:24,zoom:2.4},followBoat:!0});