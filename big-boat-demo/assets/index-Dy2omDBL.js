import{A,C as e,D as n,E as r,F as i,I as a,L as o,M as s,N as c,O as l,P as u,R as d,S as f,T as p,_,a as h,b,c as w,d as v,f as y,g,i as ee,j,k,l as C,m,n as te,o as ne,p as re,r as ie,s as ae,t as oe,u as T,v as se,w as ce,x as le,y as ue}from"./gpu-name-CV7uKOBM.js";var de=class{#e;#t;#n=!1;#r=!1;#i=0;#a=null;constructor(e,t){this.#e=t,this.#t=new IntersectionObserver(e=>{this.#r=e.at(-1)?.isIntersecting??!1,this.#o()}),this.#t.observe(e)}get running(){return this.#n}set running(e){this.#n=e,this.#o()}destroy(){this.#t.disconnect(),this.running=!1}#o(){let e=this.#n&&this.#r;e&&!this.#i?(this.#a=null,this.#i=requestAnimationFrame(this.#s)):!e&&this.#i&&(cancelAnimationFrame(this.#i),this.#i=0)}#s=e=>{this.#i=requestAnimationFrame(this.#s);let t=this.#a===null?0:(e-this.#a)/1e3;this.#a=e,this.#e(t)}},et=.35,tt=.14,nt=6,rt=class{#e;#t;#n;#r;#i=new AbortController;#a=null;constructor(e,t,n,r){if(this.#e=e,this.#t=t,this.#n=n,this.#r=r,!r.stir&&!r.orbit)return;e.style.touchAction=`pan-y`;let{signal:i}=this.#i;e.addEventListener(`pointerdown`,e=>this.#o(e),{signal:i}),e.addEventListener(`pointermove`,e=>this.#s(e),{signal:i}),e.addEventListener(`pointerup`,e=>this.#c(e),{signal:i}),e.addEventListener(`pointercancel`,e=>this.#c(e),{signal:i}),r.orbit&&e.addEventListener(`contextmenu`,e=>e.preventDefault(),{signal:i})}stir(e){let t=this.#a;if(t?.mode!==`stir`||e<=0)return null;let r=this.#u(t.x,t.y),{target:i,position:a,forward:o}=this.#l(),l=((e,t)=>n(e.origin,s(e.direction,t)))(r,k(c(i,a),o)/k(r.direction,o)),u=s(c(l,t.previousPoint??l),1/e);t.previousPoint=l;let d=Math.sqrt(k(u,u)),{min:f,max:p}=this.#n();return{...r,velocity:d>nt?s(u,nt/d):u,radius:(p[1]-f[1])*tt}}destroy(){this.#i.abort(),this.#a=null}#o(e){if(this.#a)return;let{min:t,max:n}=this.#n(),r=function(e,t,n){let r=0,i=1/0;for(let a of[0,1,2]){let o=1/e.direction[a],s=(t[a]-e.origin[a])*o,c=(n[a]-e.origin[a])*o;r=Math.max(r,Math.min(s,c)),i=Math.min(i,Math.max(s,c))}return r<=i}(this.#u(e.clientX,e.clientY),t,n),i=this.#r.stir&&r&&e.button===0?`stir`:`orbit`;(i!==`orbit`||this.#r.orbit)&&(this.#a={mode:i,pointerId:e.pointerId,x:e.clientX,y:e.clientY,previousPoint:null},this.#e.setPointerCapture(e.pointerId))}#s(e){let t=this.#a;t?.pointerId===e.pointerId&&(t.mode===`orbit`&&(this.#t.azimuth-=(e.clientX-t.x)*et,this.#t.elevation+=(e.clientY-t.y)*et),t.x=e.clientX,t.y=e.clientY)}#c(e){this.#a?.pointerId===e.pointerId&&(this.#a=null)}#l(){let{position:e,forward:t}=this.#t.frame(this.#d());return{position:e,forward:t,target:this.#t.target}}#u(e,t){let n=this.#e.getBoundingClientRect(),r=(e-n.left)/n.width*2-1,i=1-(t-n.top)/n.height*2;return this.#t.ray(r,i,this.#d())}#d(){return this.#e.clientWidth/this.#e.clientHeight}};function E(e){let t=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e)?.[1];if(!t)throw new d(`invalid-option`,`"${e}" is not a #rgb or #rrggbb color`);let n=t.length===3?t.replace(/./g,`$&$&`):t,r=e=>{let t=parseInt(n.slice(e,e+2),16)/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4};return[r(0),r(2),r(4)]}var D=.3;function it(e,t){let{waterColor:n=`#5aa9b8`,clarity:r=t*1.8,floorColor:i=`#d3dcdb`,floorDepth:a=0,colliderColor:o=`#e2572b`,foam:s=1,foamSpeed:c=1,background:l=`transparent`,haze:u}=e,d=l!==`transparent`&&l!==`sky`,f=E(n),p=e=>-Math.log(Math.max(e,.001))/r;return{absorption:[p(f[0]),p(f[1]),p(f[2])],scatter:[f[0]*D,f[1]*D,f[2]*D],floor:i===null?null:E(i),floorDepth:Math.max(a,0),solid:E(o),foam:Math.max(s,0),foamSpeed:Math.max(c,.01),background:d?[...E(l),1]:[0,0,0,0],showsSky:l===`sky`,haze:u===void 0?null:Math.max(u,0)}}var at=30*Math.PI/180,ot=2,st=88,ct=Math.PI/180,lt=1.06,ut=class{azimuth;zoom;#e;target;#t;#n;#r;constructor(e,t,r={},i={}){this.#r=i.viewDistance,this.#t=s(n(e,t),.5),this.target=this.#t,this.#n=s(c(t,e),.5),this.azimuth=r.azimuth??28,this.zoom=r.zoom??1,this.#e=0,this.elevation=r.elevation??22}get elevation(){return this.#e}set elevation(e){this.#e=Math.min(Math.max(e,ot),st)}frame(e,t=[0,0,0]){let n=Math.tan(at/2),r=n*e,i=this.azimuth*ct,a=this.#e*ct,o=[-Math.sin(i)*Math.cos(a),-Math.sin(a),-Math.cos(i)*Math.cos(a)],u=j(l(o,[0,1,0])),d=l(u,o),f=this.#i(o,u,d,r,n)*lt/this.zoom,p=c(this.target,t),_=c(p,s(o,f)),h=this.#r??A(this.#n)*1.5+A(c(this.target,this.#t)),b=Math.max(f-h,f*.01);return{position:_,forward:o,right:s(u,r),up:s(d,n),view:function(e,t){let n=j(c(e,t)),r=j(l([0,1,0],n)),i=l(n,r);return[r[0],i[0],n[0],0,r[1],i[1],n[1],0,r[2],i[2],n[2],0,-k(r,e),-k(i,e),-k(n,e),1]}(_,p),projection:function(e,t,n,r){let i=1/Math.tan(e/2),a=r/(n-r);return[i/t,0,0,0,0,i,0,0,0,0,a,-1,0,0,n*a,0]}(at,e,b,f+h)}}#i(e,t,n,r,i){let[a,o,s]=this.#n,c=0;for(let l of[-a,a])for(let a of[-o,o])for(let o of[-s,s]){let s=[l,a,o],u=Math.abs(k(s,t))/r,d=Math.abs(k(s,n))/i;c=Math.max(c,Math.max(u,d)-k(s,e))}return c}ray(e,t,r){let{position:i,forward:a,right:o,up:c}=this.frame(r);return{origin:i,direction:j(n(a,n(s(o,e),s(c,t))))}}},dt=.75,en=.92,tn=.8,nn=1.04,rn=1,an=class{scale=1;#e=0;#t=0;#n=0;#r=4;#i=null;update(e,t,n){if(t===0)return this.#o(1);if(e<=0||e>rn||(this.#e+=e,this.#n+=e,this.#t++,this.#e<dt))return!1;let r=this.#t/this.#e;return this.#e=0,this.#t=0,this.#a(r,r>=t*en,n)}#a(e,t,n){let r=this.#i;if(this.#i=null,r&&r.scale<this.scale&&!t)return this.#r*=2,this.#o(r.scale);if(r&&r.scale>this.scale&&!t&&e<r.fps*nn)return this.#r*=2,this.#o(r.scale),this.#n=-this.#r,!0;let i=t?this.#n>this.#r?Math.min(this.scale/tn,1):this.scale:this.#n<0?this.scale:Math.max(this.scale*tn,Math.min(n,1));return i!==this.scale&&(this.#i={fps:e,scale:this.scale},this.#o(i))}#o(e){return e!==this.scale&&(this.scale=e,this.#n=0,!0)}},O=e(`Frame`,{view:`mat4x4f`,projection:`mat4x4f`,cameraPosition:`vec3f`,particleRadius:`f32`,cameraForward:`vec3f`,cellSize:`f32`,cameraRight:`vec3f`,thicknessScale:`f32`,cameraUp:`vec3f`,tankMin:`vec3f`,tileSize:`f32`,tankMax:`vec3f`,floorThickness:`f32`,absorption:`vec3f`,scatter:`vec3f`,floorColor:`vec3f`,background:`vec4f`,resolution:`vec2f`,foamAmount:`f32`,ahead:`f32`,usesSurfaceList:`u32`,seaDepth:`f32`,windowMin:`vec2f`,windowMax:`vec2f`,boundsMin:`vec3f`,boundsMax:`vec3f`,driftCells:`vec2i`,seabedCorner:`vec2f`,seabedScale:`f32`,haze:`f32`,showsSky:`u32`,machineCount:`u32`,reflectionSteps:`u32`,rippleCells:`vec2f`});function S(e,t){let{label:n,geometry:r,depthFormat:i,constants:a}=t,s=e.createShaderModule({label:n,code:t.code.join(`
`)}),c={label:n,layout:`auto`,vertex:{module:s,entryPoint:r===`quads`?`vertexMain`:`fullscreenVertex`,...a&&r===`quads`&&{constants:a}},fragment:{module:s,entryPoint:`fragmentMain`,targets:[t.target],...a&&{constants:a}},primitive:{topology:r===`quads`?`triangle-strip`:`triangle-list`},...i&&{depthStencil:{format:i,depthCompare:`less`,depthWriteEnabled:!0}}};return new o(e,n,()=>e.createRenderPipeline(c),()=>e.createRenderPipelineAsync(c))}function Y(e,t,n){return new a(()=>e.createBindGroup({layout:t.handle.getBindGroupLayout(0),entries:n.map((e,t)=>({binding:t,resource:e}))}))}function x(e,{target:t,depth:n},...r){let i=e.beginRenderPass({label:r[0]?.pipeline.label,colorAttachments:[{view:t,loadOp:`clear`,storeOp:`store`}],...n&&{depthStencilAttachment:{view:n,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`discard`}}});for(let{pipeline:e,bindings:t,quads:n}of r)i.setPipeline(e.handle),i.setBindGroup(0,t.handle),n===void 0?i.draw(3):typeof n==`number`?i.draw(4,n):i.drawIndirect(n,0);i.end()}var M=class{device;width;height;#e=[];constructor(e,t,n){this.device=e,this.width=t,this.height=n}createView(e,t,n=1){let r=this.device.createTexture({label:e,format:t,size:[Math.ceil(this.width/n),Math.ceil(this.height/n)],usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});return this.#e.push(r),r.createView()}destroy(){for(let e of this.#e)e.destroy()}},N=`// How the picture turns from the sea into the particles.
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
`,on=`// The sea outside the window of the particles, as one quad per cell. More quads along the walls of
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
`,sn=48,P=({sea:e})=>e?.horizon??0;function cn({device:e,config:t,sea:n,seabed:r,colliders:i},a,o,{format:s,depthFormat:c,fromAbove:l}){if(!n)return null;let u=t.sea?.isEndless&&!l?sn:0,[d,,f]=t.worldSize,p=S(e,{label:`sea surface`,code:[O.wgsl,se,re,y,N,g,m,on],geometry:`quads`,target:{format:s},depthFormat:c,constants:{fromAbove:Number(l),outerRings:u,outerReach:P(t)/t.cellSize-Math.max(d,f)/2}}),_=(d+2*u)*(f+2*u),h=u>0?0:2*(d+f);return{pipeline:p,bindings:Y(e,p,[{buffer:a},o.map,o.sampler,{buffer:n.swells},r.texture.createView(),{buffer:i.buffer}]),quads:_+h}}var ln=`// Gaussian blur along one axis that skips dry pixels.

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
`,un=`// How much the water surface concentrates sunlight on the floor below it.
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
`,dn=`// Takes the height of the water from the map of the sea where the particles end, see merging.wgsl.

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
`,er=`// Looks straight down and records the height of the water, in metres above the floor.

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
`,tr=3,nr=1536,I=`r32float`,rr=`depth32float`,ir=`rg16float`,ar=class{output;#e;#t;#n;constructor(e,t,n,r,i,a){let{device:o,config:s}=e,[c,,l]=s.worldSize,u=Math.min(tr,nr/Math.max(c,l));this.#e=new M(o,Math.ceil(c*u),Math.ceil(l*u));let d=this.#e.createView(`surface height`,I),f=this.#e.createView(`surface height scratch`,I),p=this.#e.createView(`surface height depth`,rr);this.output=this.#e.createView(`caustics`,ir);let _=S(o,{label:`surface height`,code:[...r.modules,er],geometry:`quads`,target:{format:I},depthFormat:rr}),h=(e,t)=>S(o,{label:`blur height`,code:[F,ln],geometry:`fullscreen`,target:{format:I},constants:{directionX:e,directionY:t}}),b=h(1,0),w=h(0,1),v=S(o,{label:`merge heights`,code:[n,F,N,dn],geometry:`fullscreen`,target:{format:I}}),y=S(o,{label:`caustics`,code:[n,F,un],geometry:`fullscreen`,target:{format:ir}}),g={buffer:t},ee=Y(o,_,r.resources),j=(e,t,n)=>{let r=Y(o,e,t);return t=>x(t,{target:n},{pipeline:e,bindings:r})};this.#t=(e,t)=>{x(e,{target:d,depth:p},{pipeline:_,bindings:ee,quads:t},...a?[a]:[])},this.#n=[j(b,[d],f),j(w,[f],d),...a?[j(v,[g,d,i.map,i.sampler],f)]:[],j(y,[g,a?f:d],this.output)]}render(e,t){this.#t(e,t);for(let t of this.#n)t(e)}destroy(){this.#e.destroy()}},L=128,R=9;function or(e,t,n){let r=e=>(e+R)%R,i=1/0,a=1/0;for(let o=-1;o<=1;o++)for(let s=-1;s<=1;s++){let c=Math.floor(t)+s,l=Math.floor(n)+o,[u,d]=e[r(l)*R+r(c)],f=Math.hypot(c+u-t,l+d-n);f<i?[i,a]=[f,i]:f<a&&(a=f)}return[i,a]}function sr(e,t){let n=t/2,r=new Float32Array(Math.floor(n)**2);for(let i=0;i<Math.floor(n);i++)for(let a=0;a<n;a++){let o=2*(i*t+a);r[i*n+a]=(e[o]+e[o+1]+e[o+t]+e[o+t+1])/4}return r}var z=`// Unnormalised ray whose length along the camera axis is 1, so \`depth * ray\` is a position.
fn cameraRay(pixel: vec2f) -> vec3f {
  let screen = pixel / frame.resolution * vec2f(2.0, -2.0) + vec2f(-1.0, 1.0);
  return frame.cameraForward + frame.cameraRight * screen.x + frame.cameraUp * screen.y;
}
`,B=`// Where things are drawn, which is not exactly where the solver has them.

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
`,cr=`// Adds up the foam in each pixel, at a lower resolution than the canvas. Every channel is a sum:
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
`,V=`// Reads the water surface, which may have a lower resolution than the canvas.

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
`,lr=`rgba16float`,ur=class{#e;#t;#n;#r;#i;#a;#o;constructor(e,t,n){let{device:i}=e;this.#e=i,this.#t=e,this.#n=t,this.#o=n,this.#i=function(e){let t=Math.log2(L)+1,n=e.createTexture({label:`foam lace`,size:[L,L],format:`r8unorm`,mipLevelCount:t,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),i=function(){let e=r(7),t=Array.from({length:81},()=>[e(),e()]),n=new Float32Array(16384);for(let e=0;e<L;e++)for(let r=0;r<L;r++){let[i,a]=or(t,r/L*R,e/L*R);n[e*L+r]=Math.min(1,Math.max(0,1-1.4*(a-i)))}return n}();for(let r=0,a=L;r<t;r++,a/=2){let t=Uint8Array.from(i,e=>Math.round(e*255));e.queue.writeTexture({texture:n,mipLevel:r},t,{bytesPerRow:a},[a,a]),i=sr(i,a)}return n}(i),this.#a=i.createSampler({addressModeU:`repeat`,addressModeV:`repeat`,magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`});let a={srcFactor:`one`,dstFactor:`one`};this.#r=S(i,{label:`foam`,code:[O.wgsl,`const LIVE_ONLY = ${e.foam.liveOnly};
`,_,w,B,z,V,cr],geometry:`quads`,target:{format:lr,blend:{color:a,alpha:a}},constants:{downscale:2}})}bind(e){return Y(this.#e,this.#r,[{buffer:this.#n},{buffer:this.#t.foam.buffer},e,this.#i.createView(),this.#a,{buffer:this.#t.foam.list},this.#o.map,this.#o.sampler])}render(e,t,n){let{liveOnly:r,list:i,capacity:a}=this.#t.foam,o=r?i:a;x(e,{target:n},{pipeline:this.#r,bindings:t,quads:o})}destroy(){this.#i.destroy()}},dr=`struct SurfaceList {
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
`,ei=`// The boats as they are drawn. They share their hull outline with the solver's solids in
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
`,ti=`// Draws the propellers and fins of floating solids, from the same list that the solver works with. What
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
`,ni=`// What the water mirrors: solids, what an extension drew, and the sky behind them.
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
`,ri=`// Final image: shades the water surface and everything seen through it.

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
`,ii=`// Distance from the camera plane to the front of the nearest particle.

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
`,ai=`// Draws each particle as a camera-facing quad that the fragment stage treats as a sphere.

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
`,oi=`// Adds up how much water lies behind each pixel, in metres.

@fragment
fn fragmentMain(in: QuadVertex) -> @location(0) f32 {
  // Dividing by the scale cubed keeps the volume of each sphere the same.
  let volumeScale = frame.thicknessScale / (radiusScale * radiusScale * radiusScale);
  return 2.0 * sphereHeight(in.corner) * in.radius * volumeScale;
}
`,si=`// The solid world around the water, traced analytically. Because it is a function of a ray and not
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
`,ci=`// Melts the separate spheres into one surface.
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
`,li=.85,ui=3,di=2,ea=1.8,ta=8,H=1e4,na=.05,U=`r32float`,ra=`r16float`,W=`depth32float`,ia=40,aa=class{#e;#t;#n;#r=new f(O);#i=new Float32Array(64);#a;#o;#s;#c;#l;#u;#d;#f;#p;#m;#h;#g;#_;#v;#y=null;#b;#x=0;#S=[0,0,0];#C=[0,0,0];constructor(e,t,n,r,i){let{device:a}=n;this.#e=a,this.#t=e,this.#n=n,this.#b=i;let o=(e,t)=>a.createBuffer({label:e,size:t,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});this.#a=o(`frame`,O.size),this.#o=o(`collider colors`,this.#i.byteLength),this.#u=a.createSampler({magFilter:`linear`,minFilter:`linear`}),this.#d=a.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`repeat`,addressModeV:`repeat`}),this.#w(),this.setAppearance(r),this.#s=a.createTexture({label:`no texture`,size:[1,1],format:`rgba16float`,usage:GPUTextureUsage.TEXTURE_BINDING}),this.#c=(n.sea?.map??this.#s).createView();let s={map:this.#c,sampler:this.#u},c=function(e,t,n){return{modules:[O.wgsl,e.format.wgsl,`const PARTICLES_PER_CELL = 4.0;
`,dr,B],resources:[{buffer:t},{buffer:e.particleBuffer},{buffer:e.surface.buffer},n.map,n.sampler]}}(n,this.#a,s);this.#f=function(e,t,n,r){let i=[...n.modules,ai],a={srcFactor:`one`,dstFactor:`one`},o=(t,n,r)=>S(e,{label:`smooth depth`,code:[O.wgsl,F,ci],geometry:`fullscreen`,target:{format:U},constants:{directionX:t,directionY:n,isQuick:r}});return{depth:S(e,{label:`particle depth`,code:[...i,ii],geometry:`quads`,target:{format:U},depthFormat:W}),thickness:S(e,{label:`particle thickness`,code:[...i,oi],geometry:`quads`,target:{format:ra,blend:{color:a,alpha:a}},constants:{radiusScale:ea,drawsHidden:+!r}}),smooth:[o(1,0,0),o(0,1,0)],smoothQuickly:[o(1,0,1),o(0,1,1)],composite:S(e,{label:`composite`,code:[O.wgsl,g,m,F,z,V,ei,C,ti,si,N,ni,ri],geometry:`fullscreen`,target:{format:t}})}}(a,t,c,n.sea!==null),this.#p=Y(a,this.#f.depth,c.resources),this.#m=Y(a,this.#f.thickness,c.resources),this.#l=cn(n,this.#a,s,{format:U,depthFormat:W,fromAbove:!1}),this.#_=new M(a,1,1),this.#v={color:this.#_.createView(`empty backdrop`,`rgba16float`),distance:this.#_.createView(`empty backdrop distance`,U)},this.#g=new ur(n,this.#a,s);let l=cn(n,this.#a,s,{format:U,depthFormat:W,fromAbove:!0});this.#h=new ar(n,this.#a,O.wgsl,c,s,l)}set performance(e){this.#b=e}render(e,t,n,r=this.#v){let i=this.#t.getCurrentTexture(),a=this.#E(i.width,i.height,r);this.#T(t,i,n);let{particleCount:o,surface:s,surfaceIsCurrent:c,foam:l,drift:u}=this.#n,d=c?s.buffer:o,f=u.some((e,t)=>e!==this.#S[t]);(this.#x--<=0||f)&&(this.#S=u,this.#x=this.#b.causticsInterval-1,this.#h.render(e,d));let p=this.#f;x(e,{target:a.surface,depth:a.depth},{pipeline:p.depth,bindings:this.#p,quads:d},...this.#l?[this.#l]:[]),x(e,{target:a.thickness},{pipeline:p.thickness,bindings:this.#m,quads:this.#l?d:o});for(let t=1;t<=ui;t++){let[n,r]=t===ui?a.smooth:a.smoothQuickly;x(e,{target:a.scratch},n),x(e,{target:a.surface},r)}l.enabled&&this.#g.render(e,a.foamBindings,a.foam),x(e,{target:i.createView()},{pipeline:p.composite,bindings:a.composite[this.#n.ripples?.current??0]})}destroy(){this.#a.destroy(),this.#o.destroy(),this.#s.destroy(),this.#h.destroy(),this.#g.destroy(),this.#_.destroy(),this.#y?.textures.destroy(),this.#y=null}setAppearance(e){let{config:t}=this.#n,{tank:n,tankOrigin:r,sea:i}=t,[a,,o]=i?.isEndless?[-1e4,0,-1e4]:r,s=i?.isEndless?P(t):0;this.#C=e.solid,this.#r.set(0,{floorThickness:e.floor?n.height*na:0,boundsMin:[a,-e.floorDepth,o],floorColor:e.floor??[0,0,0],absorption:e.absorption,scatter:e.scatter,background:e.background,foamAmount:e.foam,haze:e.haze??s,showsSky:+!!e.showsSky})}#w(){let{tank:e,tankOrigin:t,cellSize:n,gridSize:r,particleSpacing:i,sea:a}=this.#n.config,o=[e.width/2,e.height,e.depth/2],s=a?.isEndless??!1,c=i*li;this.#r.set(0,{particleRadius:c,rippleCells:this.#n.ripples?[r[0],r[2]]:[0,0],cellSize:n,thicknessScale:i**3/(4/3*Math.PI*c**3),tankMin:t,tankMax:o,boundsMax:s?[H,e.height,H]:o,tileSize:s?0:Math.max(e.width,e.depth)/ta})}#T(e,t,n){let{drawnArea:r,drift:i,config:a,seabed:o}=this.#n,{min:s,max:c}=r;this.#r.set(0,{view:e.view,projection:e.projection,cameraPosition:e.position,cameraForward:e.forward,cameraRight:e.right,cameraUp:e.up,resolution:[t.width,t.height],ahead:n,machineCount:this.#n.machinery.count,reflectionSteps:this.#b.reflections?ia:0,seaDepth:this.#n.sea?this.#n.waterDepth:0,usesSurfaceList:+!!this.#n.surfaceIsCurrent,windowMin:[s[0]-i[0],s[1]-i[2]],windowMax:[c[0]-i[0],c[1]-i[2]],driftCells:[Math.round(i[0]/a.cellSize),Math.round(i[2]/a.cellSize)],seabedCorner:o.pixelAt(a.tankOrigin[0]+i[0],a.tankOrigin[2]+i[2]),seabedScale:a.cellSize/o.pixel}),this.#e.queue.writeBuffer(this.#a,0,this.#r.data),this.#n.colliders.slots.forEach((e,t)=>{let n=e?.color?E(e.color):this.#C;this.#i.set(n,t*4),this.#i[t*4+3]=+(e?.visible===!1)}),this.#e.queue.writeBuffer(this.#o,0,this.#i)}#E(e,t,n){let r=this.#y,{surfaceScale:i}=this.#b;if(r?.textures.width===e&&r.textures.height===t&&r.surfaceScale===i&&r.backdrop.color===n.color)return r;r?.textures.destroy();let a=new M(this.#e,e,t),o=a.createView(`surface`,U,1/i),s=a.createView(`surface scratch`,U,1/i),c=a.createView(`depth`,W,1/i),l=a.createView(`thickness`,ra,di),u=a.createView(`foam`,lr,2),d={buffer:this.#a},{composite:f,smooth:p,smoothQuickly:_}=this.#f,h=([e,t])=>[{pipeline:e,bindings:Y(this.#e,e,[d,o])},{pipeline:t,bindings:Y(this.#e,t,[d,s])}],{ripples:b}=this.#n,w=e=>Y(this.#e,f,[d,{buffer:this.#n.colliders.buffer},o,l,this.#u,this.#h.output,{buffer:this.#o},u,this.#c,n.color,n.distance,{buffer:this.#n.machinery.buffer},(b?.textures[e]??this.#s).createView(),this.#d]);return this.#y={textures:a,surfaceScale:i,backdrop:n,surface:o,scratch:s,depth:c,thickness:l,foam:u,foamBindings:this.#g.bind(o),smooth:h(p),smoothQuickly:h(_),composite:[w(0),w(1)]},this.#y}},oa=Math.PI*(3-Math.sqrt(5)),sa=class{#e=new WeakMap;emit(e,t,r){let i=A(e.velocity);if(e.enabled===!1||i===0)return new Float32Array;let a=this.#e.get(e)??{remainder:0,emitted:0};this.#e.set(e,a);let o=i*t,c=Math.PI*e.radius**2*o/r**3+a.remainder,u=Math.floor(c);a.remainder=c-u;let d=j(e.velocity),f=j(l(d,Math.abs(d[1])<.9?[0,1,0]:[1,0,0])),p=l(f,d),_=new Float32Array(u*3);for(let t=0;t<u;t++){let r=a.emitted++,i=r*oa,c=e.radius*Math.sqrt(r*.754877666%1),l=(t+.5)/u*o,h=n(s(d,l),n(s(f,Math.cos(i)*c),s(p,Math.sin(i)*c)));_.set(n(e.position,h),t*3)}return _}},ca=class{timeStep;maxFrameSeconds;#e=0;constructor(e,t){this.timeStep=e,this.maxFrameSeconds=t}get ahead(){return this.#e/this.timeStep}advance(e){let t=Math.min(Math.max(e,0),this.maxFrameSeconds)+this.#e,n=Math.floor(t/this.timeStep);return this.#e=t-n*this.timeStep,n}},la={width:2,height:1,depth:1},ua=.4,da=.6,eo=58,to=[1.5,2],no=1,ro=.18,io=4;async function ao(e,t={}){let n=await i();try{let r=await u(n,()=>new oo(n,e,t));return await r.show(),(t.autoplay??!0)&&r.play(),r}catch(e){throw n.destroy(),e}}var oo=class{tank;colliders;emitters;camera;#e;#t;#n;#r;#i;#a;#o=new sa;#s;#c;#l;#u=new Set;#d;#f;#p;#m;#h;#g=new an;#_;#v;#y;#b;#x;#S;#C=0;#w=0;#T=!1;constructor(e,t,n){let{fill:r=ua,gravity:i=[0,-9.81,0]}=n;if(typeof r==`number`&&!(r>=0&&r<=1))throw new d(`invalid-option`,`fill must be between 0 and 1`);let{realTimeFps:a=eo}=n;if(!(a>0))throw new d(`invalid-option`,`realTimeFps must be greater than 0`);if(n.endless&&!n.detailArea)throw new d(`invalid-option`,`endless needs a detailArea`);if(n.seabed&&!n.endless)throw new d(`invalid-option`,`seabed needs endless`);if(n.swell?.length&&!n.detailArea)throw new d(`invalid-option`,`swell needs a detailArea`);let o=n.tank??la,s=p(n.performance),c=so(n,o,r),l=v({tank:o,window:c,isEndless:n.endless??!1,smoothWindow:n.detailArea?.smooth,horizon:n.horizon,windowStep:n.extensions?.length?io:1,cells:lo(n,{...o,...c},r),stepSize:s.stepSize,maxWaterDepth:function(e,t,n){return e===`water`?co(t,n):e===`tank`?void 0:e}(s.maxWaterDepth,o,r),fillDepth:co(o,r),gravity:i,viscosity:n.viscosity??1e-6,isLooped:n.stream!==void 0,maxFill:n.maxFill??Math.max(da,typeof r==`number`?r:0)});if(ne(ae(s.compactParticles,l.maxParticles,s.keepSwirls))>e.limits.maxStorageBufferBindingSize)throw new d(`invalid-option`,`This GPU cannot hold that many particles`);this.#_=s,this.#h=this.#v=n.detailArea?.center??[0,0],this.#y=n.swell??[],this.#b=n.appearance??{};let u=it(this.#b,l.tank.height),f=t.getContext(`webgpu`);if(!f)throw new d(`unsupported`,`The canvas already has a different kind of context`);let _=navigator.gpu.getPreferredCanvasFormat();f.configure({device:e,format:_,alphaMode:`premultiplied`}),this.#e=e,this.#t=t,this.#n=f,this.#x=i,this.#S=n.stream??null,this.#p=n.pixelRatio??Math.min(Math.max(devicePixelRatio,to[0]),to[1]),this.tank=l.tank,this.colliders=n.colliders??[],this.emitters=n.emitters??[];let{width:b,height:w,depth:y}=l.tank,g=l.tankOrigin,j=[b/2,w,y/2];this.#d=typeof r==`number`?r:r.map(e=>function(e,t,n){let r=e=>[Math.min(Math.max(e[0],t[0]),n[0]),Math.min(Math.max(e[1],t[1]),n[1]),Math.min(Math.max(e[2],t[2]),n[2])];return{min:r(e.min),max:r(e.max)}}(e,g,j)),this.#r=new ie(e,l,{...s,seabed:n.seabed}),this.#m=n.seabed??null,this.#r.moveWindow(this.#v);let k=l.sea?.isEndless??!1,C=k?this.#r.coveredArea:{min:g,max:j};this.camera=new ut(C.min,C.max,n.camera,k?{viewDistance:2*P(l)}:{}),this.#r.foam.enabled=u.foam>0,this.#r.setFoamSpeed(u.foamSpeed),this.#i=new aa(f,_,this.#r,u,s),this.#D();let{gridBuffer:m,reactionBuffer:te,colliders:re}=this.#r;this.#f=(n.extensions??[]).map(t=>t.attach({device:e,tank:l.tank,tankOrigin:l.tankOrigin,cellSize:l.cellSize,timeStep:l.timeStep,gridSize:l.gridSize,isLooped:l.isLooped,isEndless:l.sea?.isEndless??!1,gravity:i,gridBuffer:m,colliderBuffer:re.buffer,reactionBuffer:te,colliderWgsl:ee,reactionWgsl:h,seabed:n.seabed?{texture:this.#r.seabed.texture,corner:this.#r.seabed.corner,pixel:this.#r.seabed.pixel,changed:()=>this.#r.noticeSeabed()}:null}));for(let e of this.#f)this.#r.coupled.push(t=>e.substep(t));this.#a=new ca(l.timeStep,1/a);let oe=()=>k?this.#r.coveredArea:C;this.#s=new rt(t,this.camera,oe,{stir:n.interaction?.stir??!0,orbit:n.interaction?.orbit??!0}),this.reset();let T=e=>{this.#T||(this.destroy(),n.onError?.(e))};e.lost.then(e=>{e.reason!==`destroyed`&&T(new d(`device-lost`,e.message))}),e.addEventListener(`uncapturederror`,({error:e})=>{T(new d(`gpu-error`,e.message))}),this.#c=new de(t,e=>this.#k(e)),this.#l=new ResizeObserver(()=>this.#A())}async show(){await Promise.all(this.#f.map(async({ready:e})=>e)),this.#l.observe(this.#t)}get gravity(){return this.#x}set gravity(e){this.#x=e}get stream(){return this.#S}set stream(e){if(this.#S===null)throw new d(`invalid-option`,`Pass the stream option to createWater first`);this.#S=e}set viscosity(e){this.#r.setViscosity(e)}setAppearance(e){this.#b={...this.#b,...e};let t=it(this.#b,this.tank.height);this.#r.foam.enabled=t.foam>0,this.#r.setFoamSpeed(t.foamSpeed),this.#i.setAppearance(t)}get performance(){return this.#_}setPerformance(e){this.#_=ce(this.#_,e),this.#i.performance=this.#_,this.#D()}get detailCenter(){return this.#v}set detailCenter(e){this.#v=e,this.#r.moveWindow(e)}get swell(){return this.#y}set swell(e){this.#y=e}get particleCount(){return this.#r.particleCount}get time(){return this.#C}get playing(){return this.#c.running}play(){this.#T||(this.#c.running=!0)}pause(){this.#c.running=!1}reset(){let e=r(1);this.#w=this.#C,this.#r.clear(),this.#r.setGravity(this.#x),this.detailCenter=this.#h,this.#r.colliders.reset(),this.#m&&this.#r.seabed.restore();for(let e of this.#f)e.reset();for(let t of this.#E()){let n=te(t,this.#r.config.particleSpacing,e);this.#r.addParticles(this.#O(n),[this.#S??0,0,0])}this.#r.leaveHulls(),this.#r.setColliders(this.colliders,0)}onFrame(e){return this.#u.add(e),()=>this.#u.delete(e)}destroy(){if(!this.#T){this.#T=!0,this.#c.destroy(),this.#l.disconnect(),this.#s.destroy(),this.#i.destroy();for(let e of this.#f)e.destroy();this.#r.destroy(),this.#n.unconfigure(),this.#e.destroy()}}#E(){if(typeof this.#d!=`number`)return this.#d;let{min:e,max:t}=this.#r.coveredArea;return[{min:e,max:[t[0],this.tank.height*this.#d,t[2]]}]}#D(){this.#r.sortInterval=this.#_.sortInterval,this.#r.findsSurface=this.#_.skipHiddenParticles}#O(e){let t=this.colliders.filter(b),n=this.#m;if(this.#f.length===0&&t.length===0&&!n)return e;let r=(e,r,i)=>n&&r<function(e,t,n){return Math.abs(t)<e.width/2&&Math.abs(n)<e.depth/2?e.height(t,n):0}(n,e,i)||this.#f.some(t=>t.occupies(e,r,i))||t.some(t=>ue(t,[e,r,i]));if(n){let t=typeof this.#d==`number`?this.tank.height*this.#d:0;for(let n=0;n<e.length;n+=3){let i=e[n+1];if(!r(e[n],i,e[n+2]))continue;let a=i<t?this.#r.settledHeight(i,t):i;e[n+1]=-Math.max(a,.001)}return e}let i=0;for(let t=0;t<e.length;t+=3){let[n,a,o]=[e[t],e[t+1],e[t+2]];r(n,a,o)||(e.copyWithin(i,t,t+3),i+=3)}return e.subarray(0,i)}#k(e){for(let t of this.#u)t(e);let{targetFps:t,minPixelRatio:n}=this.#_;this.#g.update(e,t,n/this.#p)&&this.#j();let{config:r}=this.#r,i=this.#a.advance(e),a=i*r.timeStep;this.#C+=a,this.#r.setGravity(this.#x),this.#r.setSwells(this.#y),this.#r.setStream(this.#S??0);let o=this.#s.stir(e);this.#r.setStir(o),this.#r.setColliders(this.colliders,e);for(let e of this.emitters){let t=this.#o.emit(e,a,r.particleSpacing);this.#r.addParticles(t,e.velocity)}let{colliders:s}=this;this.#r.placeGrid(i),this.#r.isJumping&&(this.#w=this.#C);let c=this.#C-this.#w>no;this.#r.foam.spawns=c||typeof this.#d!=`number`;let{gridStart:l,driftCells:u}=this.#r;this.#N(t=>{for(let n of this.#f)n.beginFrame(t,{elapsed:e,substeps:i,gravity:this.#x,stir:o,colliders:s,slots:this.#r.colliders.slots,gridStart:l,driftCells:u});this.#r.step(t,i),this.#r.colliders.recordRead(t),this.#M(t)}),this.#r.colliders.finishRead()}#A(){this.#j()&&this.#N(e=>this.#M(e))}#j(){let{clientWidth:e,clientHeight:t}=this.#t;if(e===0||t===0)return!1;let n=this.#e.limits.maxTextureDimension2D,r=this.#p*this.#g.scale;return this.#t.width=Math.min(Math.round(e*r),n),this.#t.height=Math.min(Math.round(t*r),n),!0}#M(e){let{width:t,height:n}=this.#t,r=this.camera.frame(t/n,this.#r.drift),i=this.#_.smoothMotion?this.#a.ahead:0,a=this.camera.frame(t/n),o=this.#f[0]?.render(e,a,{width:t,height:n},i);this.#i.render(e,r,i,o)}#N(e){let t=this.#e.createCommandEncoder({label:`water frame`});e(t),this.#e.queue.submit([t.finish()])}};function so({detailArea:e,stream:t,extensions:n,endless:r},i,a){if(!e)return;if(typeof a!=`number`)throw new d(`invalid-option`,`detailArea needs fill to be a number`);if(n?.length&&!r)throw new d(`invalid-option`,`detailArea only works with extensions if it is endless`);if(t!==void 0)throw new d(`invalid-option`,`detailArea does not work with stream`);let{width:o,depth:s,edge:c=ro*Math.min(o,s)}=e;return{width:Math.min(o,i.width),depth:Math.min(s,i.depth),edge:c}}function co(e,t){let n=typeof t==`number`?e.height*t:Math.max(...t.map(({max:e})=>e[1]));return n>0?n:void 0}function lo({quality:e=`medium`,particles:t},n,r){if(t===void 0){if(!(e in T))throw new d(`invalid-option`,`Unknown quality "${String(e)}"`);return T[e]}if(!(t>0))throw new d(`invalid-option`,`particles must be greater than 0`);let i=typeof r==`number`?r:r.reduce((e,{min:t,max:n})=>e+(n[0]-t[0])*(n[1]-t[1])*(n[2]-t[2]),0)/(n.width*n.height*n.depth);if(!(i>0))throw new d(`invalid-option`,`particles needs some starting water to size the grid`);return t/(4*i)}var G=matchMedia(`(pointer: coarse)`).matches&&Math.min(screen.width,screen.height)<600,K=document.querySelector(`.loading`);function uo(){K&&(K.hidden=!0)}function q(e,t={}){return Object.assign(document.createElement(e),t)}function J(e,...t){let n=q(`label`,{className:`field`});return n.append(q(`span`,{textContent:e}),...t),n}var es=[[`Quality`,`quality`],[`Balanced`,`balanced`],[`Speed`,`speed`]],t=[[`On`,!0],[`Off`,!1]],ts=[{key:`stepSize`,label:`Physics steps`,options:[[`Short`,.4],[`Normal`,.5],[`Long`,.6],[`Longest`,.65]],restarts:!0},{key:`maxWaterDepth`,label:`Steps sized for`,options:[[`Tank height`,`tank`],[`Water depth`,`water`]],restarts:!0},{key:`compactParticles`,label:`Compact particles`,options:t,restarts:!0},{key:`keepSwirls`,label:`Longer wakes`,options:t,restarts:!0},{key:`liveFoamOnly`,label:`Skip unused foam`,options:t,restarts:!0},{key:`maxFoam`,label:`Most foam`,options:[[`8k`,8192],[`32k`,2**15],[`262k`,2**18]],restarts:!0},{key:`rippleDetail`,label:`Ripples`,options:[[`None`,0],[`Coarse`,2],[`Fine`,4]],restarts:!0},{key:`sortInterval`,label:`Sort particles`,options:[[`Never`,0],[`Every 4 frames`,4],[`Every 16 frames`,16],[`Every 60 frames`,60]]},{key:`skipHiddenParticles`,label:`Skip hidden particles`,options:t},{key:`smoothMotion`,label:`Smooth motion`,options:t},{key:`surfaceScale`,label:`Water resolution`,options:[[`Full`,1],[`Three quarters`,.75],[`Half`,.5]]},{key:`causticsInterval`,label:`Light patterns`,options:[[`Every frame`,1],[`Every 2 frames`,2],[`Every 4 frames`,4]]},{key:`reflections`,label:`Reflections`,options:t},{key:`targetFps`,label:`Lower resolution below`,options:[[`Never`,0],[`30 fps`,30],[`60 fps`,60]]}],ns=class{root=q(`details`,{className:`performance`});#e;#t=new Map;#n;#r=null;#i=null;constructor(e,t){this.#e=e,this.root.append(q(`summary`,{textContent:`Performance`})),this.#n=X(es,n=>{e.options={preset:n},t()}),this.root.append(J(`Preset`,this.#n)),e.detailArea!==void 0&&(this.#r=X([[`Whole sea`,!1],[`Around the boat`,!0]],n=>{e.detailArea=n,t()}),this.root.append(J(`Particles in`,this.#r)));for(let n of ts){let r=X(n.options,r=>{let i={[n.key]:r};e.options={...e.options,...i},n.restarts?t():this.#i?.setPerformance(i)});this.#t.set(n,r),this.root.append(J(n.label,r))}}watch(e){this.#i=e;let{preset:t=`quality`}=this.#e.options;this.#n.selectedIndex=es.findIndex(([,e])=>e===t),this.#r&&(this.#r.selectedIndex=Number(this.#e.detailArea));for(let[{key:t,options:n},r]of this.#t)r.selectedIndex=n.findIndex(([,n])=>n===e.performance[t])}};function X(e,t){let n=q(`select`);for(let[t]of e)n.append(q(`option`,{textContent:t}));return n.addEventListener(`change`,()=>t(e[n.selectedIndex][1])),n}var rs=[{key:`particles`,label:`Particles`,min:2e4,max:2e6,logarithmic:!0,format:function(e){return e>=1e6?`${(e/1e6).toFixed(2)}M`:`${Math.round(e/1e3)}k`}},{key:`gravity`,label:`Gravity`,min:0,max:15,format:e=>`${e.toFixed(1)} m/s²`},{key:`viscosity`,label:`Viscosity`,min:1e-6,max:.03,logarithmic:!0,format:e=>`${(e*1e6).toLocaleString(`en`,{maximumSignificantDigits:2})}× water`},{key:`clarity`,label:`Clarity`,min:.3,max:12,format:e=>`${e.toFixed(1)} m`},{key:`foam`,label:`Foam`,min:0,max:2,format:e=>`${Math.round(e*100)}%`}],is=[`GPU`,`Frame rate`,`Frame time`,`Speed`,`Particles`],as=500,Z=1e3,os=class{settings;#e;#t=new Map;#n=[];#r;#i=null;#a=0;#o=performance.now();#s=0;constructor(e,t){this.#e=e,this.settings={...e,performance:{...e.performance}};let n=q(`details`,{className:`panel`,open:innerWidth>900});n.append(q(`summary`,{textContent:`Stats and settings`}));let r=q(`dl`);for(let e of is){let t=q(`dd`,{textContent:`…`});this.#t.set(e,t),r.append(q(`dt`,{textContent:e}),t)}this.#t.get(`GPU`).textContent=oe(),n.append(r);for(let e of rs)n.append(this.#u(e,t.onChange));n.append(this.#d(t.onChange)),this.#r=new ns(this.settings.performance,()=>{t.onChange(this.settings,`performance`)}),n.append(this.#r.root);let i=q(`button`,{type:`button`,textContent:`Reset settings`});i.addEventListener(`click`,()=>{let{performance:e,...n}=this.#e;Object.assign(this.settings,n),Object.assign(this.settings.performance,e),this.#n.forEach(e=>e()),t.onChange(this.settings,null)});let a=q(`button`,{type:`button`,textContent:`Restart water`});a.addEventListener(`click`,t.onRestart);let o=q(`div`,{className:`actions`});o.append(a,i),n.append(o),document.body.append(n)}watch(e){this.#i=e,this.#r.watch(e),this.#c(),e.onFrame(()=>this.#l())}setParticles(e){this.settings.particles=e,this.#n.forEach(e=>e())}#c(){this.#a=0,this.#o=performance.now(),this.#s=this.#i?.time??0}#l(){this.#a++;let e=performance.now()-this.#o;if(e<as||!this.#i)return;let t=(e,t)=>{this.#t.get(e).textContent=t},n=(this.#i.time-this.#s)*1e3/e;t(`Frame rate`,`${Math.round(this.#a*1e3/e)} fps`),t(`Frame time`,`${(e/this.#a).toFixed(1)} ms`),t(`Speed`,`${Math.min(100,Math.round(n*100))}% of real time`),t(`Particles`,this.#i.particleCount.toLocaleString(`en`)),this.#c()}#u(e,t){let{key:n,min:r,max:i,logarithmic:a}=e,o=q(`input`,{type:`range`,min:`0`,max:String(Z)}),s=q(`output`),c=()=>{o.value=String((e=>a?Math.log(e/r)/Math.log(i/r):(e-r)/(i-r))(this.settings[n])*Z),s.textContent=e.format(this.settings[n])};c(),this.#n.push(c);let l=n===`particles`?`change`:`input`;return o.addEventListener(`input`,()=>{this.settings[n]=(e=>a?r*(i/r)**e:r+(i-r)*e)(Number(o.value)/Z),s.textContent=e.format(this.settings[n])}),o.addEventListener(l,()=>t(this.settings,n)),J(e.label,s,o)}#d(e){let t=q(`input`,{type:`color`}),n=()=>t.value=this.settings.color;return n(),this.#n.push(n),t.addEventListener(`input`,()=>{this.settings.color=t.value,e(this.settings,`color`)}),J(`Water color`,t)}};function ss(e){console.error(e),uo();let t=document.createElement(`p`);t.className=`error`,t.textContent=e instanceof d&&e.code===`unsupported`?`This demo needs WebGPU. Try a recent version of Chrome, Edge or Safari.`:`The simulation could not start: ${e instanceof Error?e.message:String(e)}`,document.querySelector(`canvas`)?.replaceWith(t)}var cs={pixelRatio:1.25,realTimeFps:28};async function ls(e){var t;let n=document.querySelector(`canvas`),r=null,i=!1,{detailArea:a}=e,o=async t=>{K&&(K.hidden=!1),r?.destroy(),r=null,r=await ao(n,{...e.options(t.particles,t.performance.detailArea?a:void 0),particles:t.particles,performance:t.performance.options,...G&&cs,onError:ss}),us(r,t),e.onStart?.(r),function(e){let t=!1,n=e.onFrame(()=>{t&&(uo(),n()),t=!0})}(r),l.watch(r),i||function(e,t,n){if(t<=2e4)return;let r=3,i=0,a=0,o=e.onFrame(e=>{if(!document.hasFocus()||r-->0||e>4||(i++,(a+=e)<2))return;o();let s=i/a;s<20&&n(Math.max(Math.round(t*s/30),2e4))})}(r,t.particles,e=>{i||(l.setParticles(e),c())})},s=Promise.resolve(),c=()=>s=s.then(()=>o(l.settings)).catch(ss),l=new os({particles:(t=e.particles,G?Math.min(t,6e4):t),gravity:9.81,viscosity:1e-6,clarity:e.clarity??1.8,foam:1,color:e.color??`#5aa9b8`,performance:{options:G?{preset:`speed`}:e.performance??{preset:`quality`},...a&&{detailArea:G}}},{onRestart:()=>r?.reset(),onChange:(e,t)=>{t===`particles`&&(i=!0),t===null&&(i=!1),t===`particles`||t===`performance`||t===null?c():r&&us(r,e)}});await c()}function us(e,t){e.gravity=[0,-t.gravity,0],e.viscosity=t.viscosity,e.setAppearance({waterColor:t.color,clarity:t.clarity,foam:t.foam})}function ds(e){return{shape:`sphere`,position:e,radius:.16,density:300,color:`#e8b13a`}}var ec={dinghy:{model:`dinghy`,size:[1.1,.52,.5],density:400,color:`#a5402d`,thrust:130,steering:`outboard`,propellers:1,propellerRadius:.13,rudderArea:0,keelArea:.02},workboat:{model:`workboat`,size:[1.6,.66,.62],density:420,color:`#1f4e6b`,thrust:300,steering:`rudder`,propellers:1,propellerRadius:.18,rudderArea:.08,keelArea:.03},freighter:{model:`freighter`,size:[2.8,.8,.92],density:240,color:`#2b3a42`,thrust:480,steering:`rudder`,propellers:2,propellerRadius:.15,rudderArea:.13,keelArea:.06}},tc=.18;function Q({model:e,size:t,density:n,color:r},[i,a,o],s=0){return{shape:`boat`,model:e,position:[i,a+tc*t[1],o],rotation:[0,Math.sin(s/2),0,Math.cos(s/2)],size:t,density:n,color:r}}function $(e,t){let n=[...e];for(let e of n)e.addEventListener(`click`,()=>{for(let t of n)t.ariaPressed=String(t===e);t(e)})}var nc={ArrowUp:`forward`,KeyW:`forward`,ArrowDown:`back`,KeyS:`back`,ArrowLeft:`left`,KeyA:`left`,ArrowRight:`right`,KeyD:`right`},rc={slow:.45,normal:1,fast:1.9},ic=.7,ac=.35,oc=class{#e=new Map;#t=null;#n=rc.normal;#r=0;#i=0;constructor(e,t){$(t,e=>this.#n=rc[e.dataset.speed]),addEventListener(`keydown`,e=>this.#a(e)),addEventListener(`keyup`,e=>this.#e.delete(e.code)),addEventListener(`blur`,()=>this.#e.clear());for(let t of e){let e=t.dataset.command;t.addEventListener(`pointerdown`,n=>{t.setPointerCapture(n.pointerId),this.#e.set(`pointer ${n.pointerId}`,e)}),t.addEventListener(`lostpointercapture`,e=>{this.#e.delete(`pointer ${e.pointerId}`)}),t.addEventListener(`contextmenu`,e=>e.preventDefault())}}takeOver(e){this.#t=e,this.#r=0,this.#i=0}update(e){if(!this.#t||e<=0)return;let t=1-Math.exp(-e/ac);this.#r+=(this.#o(`forward`,`back`)-this.#r)*t,this.#i+=(this.#o(`left`,`right`)-this.#i)*t;let n=this.#r*this.#n*(this.#r<0?ic:1);this.#t.set(n,this.#i)}#a(e){let t=nc[e.code];!t||e.ctrlKey||e.metaKey||e.altKey||e.target instanceof HTMLInputElement&&e.code.startsWith(`Arrow`)||(e.preventDefault(),this.#e.set(e.code,t))}#o(e,t){let n=[...this.#e.values()];return Number(n.includes(e))-Number(n.includes(t))}},sc=.6,cc=.08,lc=.18,uc=.22,dc=.4,el=.25,tl=[0,0,1];function nl(e,t){let[n,r,i]=e.size,a=t.steering===`outboard`,o=a?cc:0,s=t.propellers===1?[0]:[-.22*i,uc*i],c=(e,t)=>[-.44*n-e,-.6*r,t],l=s.map(e=>({position:c(o,e),radius:t.propellerRadius,thrust:0,direction:rl(0),mount:a?`outboard`:`shaft`})),u=(a?[]:s).map(e=>({position:c(lc,e),normal:tl,area:t.rudderArea/s.length})),d={position:[0,-.32*r,0],normal:tl,area:t.keelArea};return e.propellers=l,e.fins=[d,...u],{set(e,n){let r=n*sc,i=dc*Math.max(1-Math.abs(e)/dc,0);for(let o of l)o.thrust=(e+n*i*Math.sign(o.position[2]))*t.thrust/l.length,a&&(o.direction=rl(r));for(let e of u)e.normal=[-Math.sin(r),0,Math.cos(r)]}}}function rl(e){let t=Math.cos(el);return[t*Math.cos(e),Math.sin(el),t*Math.sin(e)]}var il=.4,al=20,ol=class{#e;#t=ec.workboat;#n=null;#r=0;#i=0;#a=Q(this.#t,[0,0,0]);constructor(e){let t=t=>e.querySelectorAll(`[data-${t}]`);this.#e=new oc(t(`command`),t(`speed`)),$(t(`boat`),e=>{this.#t=ec[e.dataset.boat],this.#o()})}get boat(){return this.#a}board(e,t){this.#n=e,this.#i=e.time,this.#r=t,this.#a=Q(this.#t,[0,t,0]),e.colliders.push(this.#a),this.#e.takeOver(nl(this.#a,this.#t))}update(){if(!this.#n)return;let{time:e}=this.#n;this.#e.update(e-this.#i),this.#i=e;let[t,,n]=this.#a.position;this.#n.detailCenter=[t,n]}follow({camera:e},t){let[n,,r]=this.#a.position,[i,a,o]=e.target,s=Math.hypot(n-i,r-o)>al?1:1-Math.exp(-t/il);e.target=[i+(n-i)*s,a,o+(r-o)*s]}#o(){if(!this.#n)return;let{colliders:e}=this.#n,[t,,n]=this.#a.position,r=[t,this.#r,n],i=Q(this.#t,r,sl(this.#a));e.splice(e.indexOf(this.#a),1,i),this.#a=i,this.#e.takeOver(nl(i,this.#t))}};function sl({rotation:e=[0,0,0,1]}){let[t,,n]=le(e,[1,0,0]);return Math.atan2(-n,t)}var cl={calm:[0,0],gentle:[.3,.2],rough:[1,.6]},ll=1.5,ul=class{#e=cl.calm;#t=0;#n=0;rhythm=[1,1];constructor(e){$(e,e=>this.#e=cl[e.dataset.waves])}update(e,t){let n=1-Math.exp(-t/ll);this.#t+=(this.#e[0]-this.#t)*n,this.#n+=(this.#e[1]-this.#n)*n;let[r,i]=this.rhythm,a=e.time,[,o]=e.gravity;e.gravity=[this.#t*Math.sin(a*r),o,this.#n*Math.sin(a*i+1)]}};await async function(e){let{waterDepth:t}=e;document.body.insertAdjacentHTML(`beforeend`,`<section class="controls">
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
`);let n=new ol(document),r=new ul(document.querySelectorAll(`[data-waves]`));await ls({particles:e.particles,...e.detailArea&&{detailArea:e.detailArea},options:(n,r)=>{let{width:i,depth:a}=r??e.tank,o=function(e,t){return Math.min(Math.sqrt(t*.07**3/e),1)}(i*a*t,n),s=r?1:o,{width:c,height:l,depth:u}=e.tank,{camera:d}=e,{zoom:f=1}=d;return{tank:{width:c*s,height:l,depth:u*s},fill:t/l,appearance:{floorDepth:.9},...r&&{detailArea:{width:i*o,depth:a*o}},camera:{...d,zoom:Math.max(f*s,Math.min(f,1.5))}}},onStart:i=>{let{width:a,depth:o}=i.tank,s=e.buoys.filter(([e,t])=>Math.abs(e)<a/2-.5&&Math.abs(t)<o/2-.5).map(([e,n])=>[e,t,n]),c=e.tank.width/a;r.rhythm=[e.waveRhythm[0]*c,e.waveRhythm[1]*c],n.board(i,t);let l=s.map(ds);i.colliders.push(...l),i.onFrame(t=>{n.update(),r.update(i,t),l.forEach((e,t)=>function(e,t,n){let[r,,i]=e.position,a=(t[0]-r)*8,o=(t[2]-i)*8,[s,,c]=n.size,[l,,u]=le(n.rotation??[0,0,0,1],[1,0,0]),d=(s-c)/2,f=r-n.position[0],p=i-n.position[2],_=Math.min(Math.max(f*l+p*u,-d),d),h=f-l*_,b=p-u*_,w=Math.hypot(h,b),v=c/2+e.radius-w;v>0&&w>0&&(a+=h/w*v*400,o+=b/w*v*400),e.force=[a,0,o]}(e,s[t],n.boat)),e.followBoat&&n.follow(i,t)})}})}({particles:45e4,tank:{width:22,height:1.2,depth:13},waterDepth:.6,buoys:[[3,-1.5],[-2,2.2],[7.5,2.5],[8.5,-4],[1,-4.8],[-5,-3],[-8.5,1],[-6,4.6],[3.5,4.8]],waveRhythm:[2,2.2],camera:{azimuth:28,elevation:24,zoom:2.4},followBoat:!0,detailArea:{width:9,depth:7}});