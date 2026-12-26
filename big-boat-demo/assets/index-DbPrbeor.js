import{C as m,S as t,_ as n,a as r,b as i,c as a,d as o,f as s,g as c,h as l,i as u,l as d,m as f,n as p,p as e,r as h,s as g,t as _,u as b,v,x,y}from"./gpu-name-BzHRQmvM.js";var ee=class{#e;#t;#n=!1;#r=!1;#i=0;#a=null;constructor(e,t){this.#e=t,this.#t=new IntersectionObserver(e=>{this.#r=e.at(-1)?.isIntersecting??!1,this.#o()}),this.#t.observe(e)}get running(){return this.#n}set running(e){this.#n=e,this.#o()}destroy(){this.#t.disconnect(),this.running=!1}#o(){let e=this.#n&&this.#r;e&&!this.#i?(this.#a=null,this.#i=requestAnimationFrame(this.#s)):!e&&this.#i&&(cancelAnimationFrame(this.#i),this.#i=0)}#s=e=>{this.#i=requestAnimationFrame(this.#s);let t=this.#a===null?0:(e-this.#a)/1e3;this.#a=e,this.#e(t)}},S=.35,te=.14,C=6,ne=class{#e;#t;#n;#r;#i;#a=new AbortController;#o=null;constructor(e,t,n,r,i){if(this.#e=e,this.#t=t,this.#n=n,this.#r=r,this.#i=i,!i.stir&&!i.orbit)return;e.style.touchAction=`pan-y`;let{signal:a}=this.#a;e.addEventListener(`pointerdown`,e=>this.#s(e),{signal:a}),e.addEventListener(`pointermove`,e=>this.#c(e),{signal:a}),e.addEventListener(`pointerup`,e=>this.#l(e),{signal:a}),e.addEventListener(`pointercancel`,e=>this.#l(e),{signal:a}),i.orbit&&e.addEventListener(`contextmenu`,e=>e.preventDefault(),{signal:a})}stir(e){let t=this.#o;if(t?.mode!==`stir`||e<=0)return null;let n=this.#d(t.x,t.y),{target:r,position:a,forward:o}=this.#u(),s=((e,t)=>f(e.origin,y(e.direction,t)))(n,c(i(r,a),o)/c(n.direction,o)),l=y(i(s,t.previousPoint??s),1/e);t.previousPoint=s;let u=Math.sqrt(c(l,l));return{...n,velocity:u>C?y(l,C/u):l,radius:(this.#r[1]-this.#n[1])*te}}destroy(){this.#a.abort(),this.#o=null}#s(e){if(this.#o)return;let t=function(e,t,n){let r=0,i=1/0;for(let a of[0,1,2]){let o=1/e.direction[a],s=(t[a]-e.origin[a])*o,c=(n[a]-e.origin[a])*o;r=Math.max(r,Math.min(s,c)),i=Math.min(i,Math.max(s,c))}return r<=i}(this.#d(e.clientX,e.clientY),this.#n,this.#r),n=this.#i.stir&&t&&e.button===0?`stir`:`orbit`;(n!==`orbit`||this.#i.orbit)&&(this.#o={mode:n,pointerId:e.pointerId,x:e.clientX,y:e.clientY,previousPoint:null},this.#e.setPointerCapture(e.pointerId))}#c(e){let t=this.#o;t?.pointerId===e.pointerId&&(t.mode===`orbit`&&(this.#t.azimuth-=(e.clientX-t.x)*S,this.#t.elevation+=(e.clientY-t.y)*S),t.x=e.clientX,t.y=e.clientY)}#l(e){this.#o?.pointerId===e.pointerId&&(this.#o=null)}#u(){let{position:e,forward:t}=this.#t.frame(this.#f());return{position:e,forward:t,target:this.#t.target}}#d(e,t){let n=this.#e.getBoundingClientRect(),r=(e-n.left)/n.width*2-1,i=1-(t-n.top)/n.height*2;return this.#t.ray(r,i,this.#f())}#f(){return this.#e.clientWidth/this.#e.clientHeight}};function w(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}function T(e){let t=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e)?.[1];if(!t)throw new m(`invalid-option`,`"${e}" is not a #rgb or #rrggbb color`);let n=t.length===3?t.replace(/./g,`$&$&`):t,r=e=>{let t=parseInt(n.slice(e,e+2),16)/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4};return[r(0),r(2),r(4)]}var E=.3;function D(e,t){let{waterColor:n=`#5aa9b8`,clarity:r=t*1.8,floorColor:i=`#d3dcdb`,colliderColor:a=`#e2572b`,foam:o=1,background:s=`transparent`}=e,c=T(n),l=e=>-Math.log(Math.max(e,.001))/r;return{absorption:[l(c[0]),l(c[1]),l(c[2])],scatter:[c[0]*E,c[1]*E,c[2]*E],floor:i===null?null:T(i),solid:T(a),foam:Math.max(o,0),background:s===`transparent`?[0,0,0,0]:[...T(s),1]}}var O=30*Math.PI/180,re=2,ie=88,k=Math.PI/180,ae=1.06,oe=class{azimuth;zoom;#e;target;#t;#n;constructor(e,t,n={}){this.#t=y(f(e,t),.5),this.target=this.#t,this.#n=y(i(t,e),.5),this.azimuth=n.azimuth??28,this.zoom=n.zoom??1,this.#e=0,this.elevation=n.elevation??22}get elevation(){return this.#e}set elevation(e){this.#e=Math.min(Math.max(e,re),ie)}frame(e){let t=Math.tan(O/2),r=t*e,a=this.azimuth*k,o=this.#e*k,s=[-Math.sin(a)*Math.cos(o),-Math.sin(o),-Math.cos(a)*Math.cos(o)],u=v(l(s,[0,1,0])),d=l(u,s),f=this.#r(s,u,d,r,t)*ae/this.zoom,p=i(this.target,y(s,f)),m=n(this.#n)*1.5+n(i(this.target,this.#t)),h=Math.max(f-m,f*.01);return{position:p,forward:s,right:y(u,r),up:y(d,t),view:function(e,t){let n=v(i(e,t)),r=v(l([0,1,0],n)),a=l(n,r);return[r[0],a[0],n[0],0,r[1],a[1],n[1],0,r[2],a[2],n[2],0,-c(r,e),-c(a,e),-c(n,e),1]}(p,this.target),projection:function(e,t,n,r){let i=1/Math.tan(e/2),a=r/(n-r);return[i/t,0,0,0,0,i,0,0,0,0,a,-1,0,0,n*a,0]}(O,e,h,f+m)}}#r(e,t,n,r,i){let[a,o,s]=this.#n,l=0;for(let u of[-a,a])for(let a of[-o,o])for(let o of[-s,s]){let s=[u,a,o],d=Math.abs(c(s,t))/r,f=Math.abs(c(s,n))/i;l=Math.max(l,Math.max(d,f)-c(s,e))}return l}ray(e,t,n){let{position:r,forward:i,right:a,up:o}=this.frame(n);return{origin:r,direction:v(f(i,f(y(a,e),y(o,t))))}}};function A(e,t){let{label:n,geometry:r,depthFormat:i,constants:a}=t,o=e.createShaderModule({label:n,code:t.code.join(`
`)});return e.createRenderPipeline({label:n,layout:`auto`,vertex:{module:o,entryPoint:r===`quads`?`vertexMain`:`fullscreenVertex`,...a&&r===`quads`&&{constants:a}},fragment:{module:o,entryPoint:`fragmentMain`,targets:[t.target],...a&&{constants:a}},primitive:{topology:r===`quads`?`triangle-strip`:`triangle-list`},...i&&{depthStencil:{format:i,depthCompare:`less`,depthWriteEnabled:!0}}})}function j(e,t,n){return e.createBindGroup({layout:t.getBindGroupLayout(0),entries:n.map((e,t)=>({binding:t,resource:e}))})}function M(e,t){let{pipeline:n,bindings:r,target:i,depth:a,quads:o}=t,s=e.beginRenderPass({label:n.label,colorAttachments:[{view:i,loadOp:`clear`,storeOp:`store`}],...a&&{depthStencilAttachment:{view:a,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`discard`}}});s.setPipeline(n),s.setBindGroup(0,r),o===void 0?s.draw(3):s.draw(4,o),s.end()}var N=class{device;width;height;#e=[];constructor(e,t,n){this.device=e,this.width=t,this.height=n}createView(e,t,n=1){let r=this.device.createTexture({label:e,format:t,size:[Math.ceil(this.width/n),Math.ceil(this.height/n)],usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});return this.#e.push(r),r.createView()}destroy(){for(let e of this.#e)e.destroy()}},se=`// Gaussian blur along one axis that skips dry pixels.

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
`,ce=`// How much the water surface concentrates sunlight on the floor below it.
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
`,P=`@vertex
fn fullscreenVertex(@builtin(vertex_index) vertex: u32) -> @builtin(position) vec4f {
  // One triangle that covers the screen.
  let corner = vec2f(f32((vertex << 1u) & 2u), f32(vertex & 2u));
  return vec4f(corner * 2.0 - 1.0, 0.0, 1.0);
}
`,le=`// Looks straight down and records the height of the water, in metres above the floor.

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
  let center = particles[instance].position * frame.cellSize;
  // Spray would show up as spikes, so only water that belongs to a body counts.
  let radius = select(0.0, frame.particleRadius, particles[instance].density > 0.6 * PARTICLES_PER_CELL);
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
`,F=3,I=`r32float`,L=`depth32float`,R=`rg16float`,ue=class{output;#e;#t;#n;constructor(e,t,n,r){let{device:i,config:a}=e;this.#e=e,this.#t=new N(i,a.gridSize[0]*F,a.gridSize[2]*F);let o=this.#t.createView(`surface height`,I),s=this.#t.createView(`surface height scratch`,I),c=this.#t.createView(`surface height depth`,L);this.output=this.#t.createView(`caustics`,R);let l=A(i,{label:`surface height`,code:[n,...r,le],geometry:`quads`,target:{format:I},depthFormat:L}),u=(e,t)=>A(i,{label:`blur height`,code:[P,se],geometry:`fullscreen`,target:{format:I},constants:{directionX:e,directionY:t}}),d=u(1,0),f=u(0,1),p=A(i,{label:`caustics`,code:[n,P,ce],geometry:`fullscreen`,target:{format:R}}),m={buffer:t},h=j(i,l,[m,{buffer:e.particleBuffer}]),g=(e,t,n)=>{let r=j(i,e,t);return t=>M(t,{pipeline:e,bindings:r,target:n})};this.#n=[e=>M(e,{pipeline:l,bindings:h,target:o,depth:c,quads:this.#e.particleCount}),g(d,[o],s),g(f,[s],o),g(p,[m,o],this.output)]}render(e){for(let t of this.#n)t(e)}destroy(){this.#t.destroy()}},z=128,B=9;function de(e,t,n){let r=e=>(e+B)%B,i=1/0,a=1/0;for(let o=-1;o<=1;o++)for(let s=-1;s<=1;s++){let c=Math.floor(t)+s,l=Math.floor(n)+o,[u,d]=e[r(l)*B+r(c)],f=Math.hypot(c+u-t,l+d-n);f<i?[i,a]=[f,i]:f<a&&(a=f)}return[i,a]}function et(e,t){let n=t/2,r=new Float32Array(Math.floor(n)**2);for(let i=0;i<Math.floor(n);i++)for(let a=0;a<n;a++){let o=2*(i*t+a);r[i*n+a]=(e[o]+e[o+1]+e[o+t]+e[o+t+1])/4}return r}var V=e(`Frame`,{view:`mat4x4f`,projection:`mat4x4f`,cameraPosition:`vec3f`,particleRadius:`f32`,cameraForward:`vec3f`,cellSize:`f32`,cameraRight:`vec3f`,thicknessScale:`f32`,cameraUp:`vec3f`,tankMin:`vec3f`,tileSize:`f32`,tankMax:`vec3f`,floorThickness:`f32`,absorption:`vec3f`,scatter:`vec3f`,floorColor:`vec3f`,background:`vec4f`,resolution:`vec2f`,foamAmount:`f32`}),H=`// Unnormalised ray whose length along the camera axis is 1, so \`depth * ray\` is a position.
fn cameraRay(pixel: vec2f) -> vec3f {
  let screen = pixel / frame.resolution * vec2f(2.0, -2.0) + vec2f(-1.0, 1.0);
  return frame.cameraForward + frame.cameraRight * screen.x + frame.cameraUp * screen.y;
}
`,tt=`// Adds up the foam in each pixel, at a lower resolution than the canvas. Every channel is a sum:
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
  let bubble = loadFoamParticle(instance);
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
`,U=`rgba16float`,nt=class{#e;#t;#n;#r;#i;#a;constructor(e,t){let{device:n}=e;this.#e=n,this.#t=e,this.#n=t,this.#i=function(e){let t=Math.log2(z)+1,n=e.createTexture({label:`foam lace`,size:[z,z],format:`r8unorm`,mipLevelCount:t,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),r=function(){let e=w(7),t=Array.from({length:81},()=>[e(),e()]),n=new Float32Array(16384);for(let e=0;e<z;e++)for(let r=0;r<z;r++){let[i,a]=de(t,r/z*B,e/z*B);n[e*z+r]=Math.min(1,Math.max(0,1-1.4*(a-i)))}return n}();for(let i=0,a=z;i<t;i++,a/=2){let t=Uint8Array.from(r,e=>Math.round(e*255));e.queue.writeTexture({texture:n,mipLevel:i},t,{bytesPerRow:a},[a,a]),r=et(r,a)}return n}(n),this.#a=n.createSampler({addressModeU:`repeat`,addressModeV:`repeat`,magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`});let r={srcFactor:`one`,dstFactor:`one`};this.#r=A(n,{label:`foam`,code:[V.wgsl,d,H,tt],geometry:`quads`,target:{format:U,blend:{color:r,alpha:r}},constants:{downscale:2}})}bind(e){return j(this.#e,this.#r,[{buffer:this.#n},{buffer:this.#t.foam.buffer},e,this.#i.createView(),this.#a])}render(e,t,n){M(e,{pipeline:this.#r,bindings:t,target:n,quads:this.#t.foam.capacity})}destroy(){this.#i.destroy()}},rt=`// The boat as it is drawn: a small workboat. Shares its hull outline with the solver's solid in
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
`,it=`// Final image: shades the water surface and everything seen through it.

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
`,at=`// Distance from the camera plane to the front of the nearest particle.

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
`,ot=`// Draws each particle as a camera-facing quad that the fragment stage treats as a sphere.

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
  let world = particles[instance].position * frame.cellSize + frame.tankMin;
  let center = (frame.view * vec4f(world, 1.0)).xyz;
  let crowding = smoothstep(0.3, 0.8, particles[instance].density / PARTICLES_PER_CELL);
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
`,st=`// Adds up how much water lies behind each pixel, in metres.

@fragment
fn fragmentMain(in: QuadVertex) -> @location(0) f32 {
  // Dividing by the scale cubed keeps the volume of each sphere the same.
  let volumeScale = frame.thicknessScale / (radiusScale * radiusScale * radiusScale);
  return 2.0 * sphereHeight(in.corner) * in.radius * volumeScale;
}
`,ct=`// The solid world around the water, traced analytically. Because it is a function of a ray and not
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
`,lt=`// Melts the separate spheres into one surface.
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
`,ut=.85,dt=3,en=2,tn=1.8,nn=8,rn=.05,W=`r32float`,G=`r16float`,K=`depth32float`,an=class{#e;#t;#n;#r=new s(V);#i=new Float32Array(64);#a;#o;#s;#c;#l;#u;#d;#f;#p=null;#m=[0,0,0];constructor(e,t,n,i){let{device:o}=n;this.#e=o,this.#t=e,this.#n=n;let s=(e,t)=>o.createBuffer({label:e,size:t,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});this.#a=s(`frame`,V.size),this.#o=s(`collider colors`,this.#i.byteLength),this.#s=o.createSampler({magFilter:`linear`,minFilter:`linear`}),this.#h(),this.setAppearance(i);let c=[g.wgsl,`const PARTICLES_PER_CELL = 4.0;
`];this.#c=function(e,t,n){let i=[V.wgsl,...n,ot],o={srcFactor:`one`,dstFactor:`one`},s=(t,n)=>A(e,{label:`smooth depth`,code:[V.wgsl,P,lt],geometry:`fullscreen`,target:{format:W},constants:{directionX:t,directionY:n}});return{depth:A(e,{label:`particle depth`,code:[...i,at],geometry:`quads`,target:{format:W},depthFormat:K}),thickness:A(e,{label:`particle thickness`,code:[...i,st],geometry:`quads`,target:{format:G,blend:{color:o,alpha:o}},constants:{radiusScale:tn}}),smoothHorizontal:s(1,0),smoothVertical:s(0,1),composite:A(e,{label:`composite`,code:[V.wgsl,a,r,P,H,rt,ct,it],geometry:`fullscreen`,target:{format:t}})}}(o,t,c);let l=[{buffer:this.#a},{buffer:n.particleBuffer}];this.#l=j(o,this.#c.depth,l),this.#u=j(o,this.#c.thickness,l),this.#f=new nt(n,this.#a),this.#d=new ue(n,this.#a,V.wgsl,c)}render(e,t){let n=this.#t.getCurrentTexture(),r=this.#_(n.width,n.height);this.#g(t,n),this.#d.render(e);let i=this.#c,a=this.#n.particleCount;M(e,{pipeline:i.depth,bindings:this.#l,target:r.surface,depth:r.depth,quads:a}),M(e,{pipeline:i.thickness,bindings:this.#u,target:r.thickness,quads:a});for(let t=0;t<dt;t++)M(e,{pipeline:i.smoothHorizontal,bindings:r.smoothHorizontal,target:r.scratch}),M(e,{pipeline:i.smoothVertical,bindings:r.smoothVertical,target:r.surface});this.#n.foam.enabled&&this.#f.render(e,r.foamBindings,r.foam),M(e,{pipeline:i.composite,bindings:r.composite,target:n.createView()})}destroy(){this.#a.destroy(),this.#o.destroy(),this.#d.destroy(),this.#f.destroy(),this.#p?.textures.destroy(),this.#p=null}setAppearance(e){let{tank:t}=this.#n.config;this.#m=e.solid,this.#r.set(0,{floorThickness:e.floor?t.height*rn:0,floorColor:e.floor??[0,0,0],absorption:e.absorption,scatter:e.scatter,background:e.background,foamAmount:e.foam})}#h(){let{tank:e,tankOrigin:t,cellSize:n,particleSpacing:r}=this.#n.config,i=r*ut;this.#r.set(0,{particleRadius:i,cellSize:n,thicknessScale:r**3/(4/3*Math.PI*i**3),tankMin:t,tankMax:[e.width/2,e.height,e.depth/2],tileSize:Math.max(e.width,e.depth)/nn})}#g(e,t){this.#r.set(0,{view:e.view,projection:e.projection,cameraPosition:e.position,cameraForward:e.forward,cameraRight:e.right,cameraUp:e.up,resolution:[t.width,t.height]}),this.#e.queue.writeBuffer(this.#a,0,this.#r.data),this.#n.colliders.slots.forEach((e,t)=>{let n=e?.color?T(e.color):this.#m;this.#i.set(n,t*4)}),this.#e.queue.writeBuffer(this.#o,0,this.#i)}#_(e,t){let n=this.#p;if(n?.textures.width===e&&n.textures.height===t)return n;n?.textures.destroy();let r=new N(this.#e,e,t),i=r.createView(`surface`,W),a=r.createView(`surface scratch`,W),o=r.createView(`depth`,K),s=r.createView(`thickness`,G,en),c=r.createView(`foam`,U,2),l={buffer:this.#a},{smoothHorizontal:u,smoothVertical:d,composite:f}=this.#c;return this.#p={textures:r,surface:i,scratch:a,depth:o,thickness:s,foam:c,foamBindings:this.#f.bind(i),smoothHorizontal:j(this.#e,u,[l,i]),smoothVertical:j(this.#e,d,[l,a]),composite:j(this.#e,f,[l,{buffer:this.#n.colliders.buffer},i,s,this.#s,this.#d.output,{buffer:this.#o},c])},this.#p}},on=Math.PI*(3-Math.sqrt(5)),sn=class{#e=new WeakMap;emit(e,t,r){let i=n(e.velocity);if(e.enabled===!1||i===0)return new Float32Array;let a=this.#e.get(e)??{remainder:0,emitted:0};this.#e.set(e,a);let o=i*t,s=Math.PI*e.radius**2*o/r**3+a.remainder,c=Math.floor(s);a.remainder=s-c;let u=v(e.velocity),d=v(l(u,Math.abs(u[1])<.9?[0,1,0]:[1,0,0])),p=l(d,u),m=new Float32Array(c*3);for(let t=0;t<c;t++){let n=a.emitted++,r=n*on,i=e.radius*Math.sqrt(n*.754877666%1),s=(t+.5)/c*o,l=f(y(u,s),f(y(d,Math.cos(r)*i),y(p,Math.sin(r)*i)));m.set(f(e.position,l),t*3)}return m}},cn=class{timeStep;maxFrameSeconds;#e=0;constructor(e,t){this.timeStep=e,this.maxFrameSeconds=t}advance(e){let t=Math.min(Math.max(e,0),this.maxFrameSeconds)+this.#e,n=Math.floor(t/this.timeStep);return this.#e=t-n*this.timeStep,n}},ln={width:2,height:1,depth:1},un=.4,dn=.6,er=58,q=[1.5,2];async function tr(e,n={}){let r=await t();try{let t=await x(r,()=>new nr(r,e,n));return(n.autoplay??!0)&&t.play(),t}catch(e){throw r.destroy(),e}}var nr=class{tank;colliders;emitters;camera;#e;#t;#n;#r;#i;#a;#o=new sn;#s;#c;#l;#u=new Set;#d;#f;#p;#m;#h;#g=0;#_=!1;constructor(e,t,n){let{fill:r=un,gravity:i=[0,-9.81,0]}=n;if(typeof r==`number`&&!(r>=0&&r<=1))throw new m(`invalid-option`,`fill must be between 0 and 1`);let{realTimeFps:a=er}=n;if(!(a>0))throw new m(`invalid-option`,`realTimeFps must be greater than 0`);let s=n.tank??ln,c=o({tank:s,cells:rr(n,s,r),gravity:i,viscosity:n.viscosity??1e-6,isLooped:n.stream!==void 0,maxFill:n.maxFill??Math.max(dn,typeof r==`number`?r:0)});if(c.maxParticles*g.size>e.limits.maxStorageBufferBindingSize)throw new m(`invalid-option`,`This GPU cannot hold that many particles`);this.#p=n.appearance??{};let l=D(this.#p,c.tank.height),u=t.getContext(`webgpu`);if(!u)throw new m(`unsupported`,`The canvas already has a different kind of context`);let d=navigator.gpu.getPreferredCanvasFormat();u.configure({device:e,format:d,alphaMode:`premultiplied`}),this.#e=e,this.#t=t,this.#n=u,this.#m=i,this.#h=n.stream??null,this.#f=n.pixelRatio??Math.min(Math.max(devicePixelRatio,q[0]),q[1]),this.tank=c.tank,this.colliders=n.colliders??[],this.emitters=n.emitters??[];let{width:f,height:p,depth:_}=c.tank,b=c.tankOrigin,v=[f/2,p,_/2];this.#d=typeof r==`number`?[{min:b,max:[v[0],p*r,v[2]]}]:r.map(e=>function(e,t,n){let r=e=>[Math.min(Math.max(e[0],t[0]),n[0]),Math.min(Math.max(e[1],t[1]),n[1]),Math.min(Math.max(e[2],t[2]),n[2])];return{min:r(e.min),max:r(e.max)}}(e,b,v)),this.camera=new oe(b,v,n.camera),this.#r=new h(e,c),this.#r.foam.enabled=l.foam>0,this.#i=new an(u,d,this.#r,l),this.#a=new cn(c.timeStep,1/a),this.#s=new ne(t,this.camera,b,v,{stir:n.interaction?.stir??!0,orbit:n.interaction?.orbit??!0}),this.reset();let x=e=>{this.#_||(this.destroy(),n.onError?.(e))};e.lost.then(e=>{e.reason!==`destroyed`&&x(new m(`device-lost`,e.message))}),e.addEventListener(`uncapturederror`,({error:e})=>{x(new m(`gpu-error`,e.message))}),this.#c=new ee(t,e=>this.#v(e)),this.#l=new ResizeObserver(()=>this.#y()),this.#l.observe(t)}get gravity(){return this.#m}set gravity(e){this.#m=e}get stream(){return this.#h}set stream(e){if(this.#h===null)throw new m(`invalid-option`,`Pass the stream option to createWater first`);this.#h=e}set viscosity(e){this.#r.setViscosity(e)}setAppearance(e){this.#p={...this.#p,...e};let t=D(this.#p,this.tank.height);this.#r.foam.enabled=t.foam>0,this.#i.setAppearance(t)}get particleCount(){return this.#r.particleCount}get time(){return this.#g}get playing(){return this.#c.running}play(){this.#_||(this.#c.running=!0)}pause(){this.#c.running=!1}reset(){let e=w(1);this.#r.clear(),this.#r.colliders.reset();for(let t of this.#d)this.#r.addParticles(p(t,this.#r.config.particleSpacing,e),[this.#h??0,0,0])}onFrame(e){return this.#u.add(e),()=>this.#u.delete(e)}destroy(){this.#_||(this.#_=!0,this.#c.destroy(),this.#l.disconnect(),this.#s.destroy(),this.#i.destroy(),this.#r.destroy(),this.#n.unconfigure(),this.#e.destroy())}#v(e){for(let t of this.#u)t(e);let{config:t}=this.#r,n=this.#a.advance(e),r=n*t.timeStep;this.#g+=r,this.#r.setGravity(this.#m),this.#r.setStream(this.#h??0),this.#r.setStir(this.#s.stir(e)),this.#r.setColliders(this.colliders,e);for(let e of this.emitters){let n=this.#o.emit(e,r,t.particleSpacing);this.#r.addParticles(n,e.velocity)}this.#x(e=>{this.#r.step(e,n),this.#r.colliders.recordRead(e),this.#b(e)}),this.#r.colliders.finishRead()}#y(){let{clientWidth:e,clientHeight:t}=this.#t;if(e===0||t===0)return;let n=this.#e.limits.maxTextureDimension2D;this.#t.width=Math.min(Math.round(e*this.#f),n),this.#t.height=Math.min(Math.round(t*this.#f),n),this.#x(e=>this.#b(e))}#b(e){let t=this.camera.frame(this.#t.width/this.#t.height);this.#i.render(e,t)}#x(e){let t=this.#e.createCommandEncoder({label:`water frame`});e(t),this.#e.queue.submit([t.finish()])}};function rr({quality:e=`medium`,particles:t},n,r){if(t===void 0){if(!(e in b))throw new m(`invalid-option`,`Unknown quality "${String(e)}"`);return b[e]}if(!(t>0))throw new m(`invalid-option`,`particles must be greater than 0`);let i=typeof r==`number`?r:r.reduce((e,{min:t,max:n})=>e+(n[0]-t[0])*(n[1]-t[1])*(n[2]-t[2]),0)/(n.width*n.height*n.depth);if(!(i>0))throw new m(`invalid-option`,`particles needs some starting water to size the grid`);return t/(4*i)}var J=matchMedia(`(pointer: coarse)`).matches&&Math.min(screen.width,screen.height)<600,ir=[{key:`particles`,label:`Particles`,min:2e4,max:2e6,logarithmic:!0,format:function(e){return e>=1e6?`${(e/1e6).toFixed(2)}M`:`${Math.round(e/1e3)}k`}},{key:`gravity`,label:`Gravity`,min:0,max:15,format:e=>`${e.toFixed(1)} m/s²`},{key:`viscosity`,label:`Viscosity`,min:1e-6,max:.03,logarithmic:!0,format:e=>`${(e*1e6).toLocaleString(`en`,{maximumSignificantDigits:2})}× water`},{key:`clarity`,label:`Clarity`,min:.3,max:12,format:e=>`${e.toFixed(1)} m`},{key:`foam`,label:`Foam`,min:0,max:2,format:e=>`${Math.round(e*100)}%`}],ar=[`GPU`,`Frame rate`,`Frame time`,`Speed`,`Particles`],or=500,Y=1e3,sr=class{settings;#e;#t=new Map;#n=[];#r=null;#i=0;#a=performance.now();#o=0;constructor(e,t){this.#e=e,this.settings={...e};let n=X(`details`,{className:`panel`,open:innerWidth>900});n.append(X(`summary`,{textContent:`Stats and settings`}));let r=X(`dl`);for(let e of ar){let t=X(`dd`,{textContent:`…`});this.#t.set(e,t),r.append(X(`dt`,{textContent:e}),t)}this.#t.get(`GPU`).textContent=_(),n.append(r);for(let e of ir)n.append(this.#l(e,t.onChange));n.append(this.#u(t.onChange));let i=X(`button`,{type:`button`,textContent:`Reset settings`});i.addEventListener(`click`,()=>{Object.assign(this.settings,this.#e),this.#n.forEach(e=>e()),t.onChange(this.settings,null)});let a=X(`button`,{type:`button`,textContent:`Restart water`});a.addEventListener(`click`,t.onRestart);let o=X(`div`,{className:`actions`});o.append(a,i),n.append(o),document.body.append(n)}watch(e){this.#r=e,this.#s(),e.onFrame(()=>this.#c())}setParticles(e){this.settings.particles=e,this.#n.forEach(e=>e())}#s(){this.#i=0,this.#a=performance.now(),this.#o=this.#r?.time??0}#c(){this.#i++;let e=performance.now()-this.#a;if(e<or||!this.#r)return;let t=(e,t)=>{this.#t.get(e).textContent=t},n=(this.#r.time-this.#o)*1e3/e;t(`Frame rate`,`${Math.round(this.#i*1e3/e)} fps`),t(`Frame time`,`${(e/this.#i).toFixed(1)} ms`),t(`Speed`,`${Math.min(100,Math.round(n*100))}% of real time`),t(`Particles`,this.#r.particleCount.toLocaleString(`en`)),this.#s()}#l(e,t){let{key:n,min:r,max:i,logarithmic:a}=e,o=X(`input`,{type:`range`,min:`0`,max:String(Y)}),s=X(`output`),c=()=>{o.value=String((e=>a?Math.log(e/r)/Math.log(i/r):(e-r)/(i-r))(this.settings[n])*Y),s.textContent=e.format(this.settings[n])};c(),this.#n.push(c);let l=n===`particles`?`change`:`input`;return o.addEventListener(`input`,()=>{this.settings[n]=(e=>a?r*(i/r)**e:r+(i-r)*e)(Number(o.value)/Y),s.textContent=e.format(this.settings[n])}),o.addEventListener(l,()=>t(this.settings,n)),Z(e.label,s,o)}#u(e){let t=X(`input`,{type:`color`}),n=()=>t.value=this.settings.color;return n(),this.#n.push(n),t.addEventListener(`input`,()=>{this.settings.color=t.value,e(this.settings,`color`)}),Z(`Water color`,t)}};function X(e,t={}){return Object.assign(document.createElement(e),t)}function Z(e,...t){let n=X(`label`,{className:`field`});return n.append(X(`span`,{textContent:e}),...t),n}function cr(e){console.error(e);let t=document.createElement(`p`);t.className=`error`,t.textContent=e instanceof m&&e.code===`unsupported`?`This demo needs WebGPU. Try a recent version of Chrome, Edge or Safari.`:`The simulation could not start: ${e instanceof Error?e.message:String(e)}`,document.querySelector(`canvas`)?.replaceWith(t)}var lr={pixelRatio:1.25,realTimeFps:28};async function ur(e){var t;let n=document.querySelector(`canvas`),r=null,i=!1,a=async t=>{r?.destroy(),r=null,r=await tr(n,{...e.options(t.particles),particles:t.particles,...J&&lr,onError:cr}),dr(r,t),e.onStart?.(r),c.watch(r),i||function(e,t,n){if(t<=2e4)return;let r=3,i=0,a=0,o=e.onFrame(e=>{if(r-->0||e>4||(i++,(a+=e)<2))return;o();let s=i/a;s<20&&n(Math.max(Math.round(t*s/30),2e4))})}(r,t.particles,e=>{i||(c.setParticles(e),s())})},o=Promise.resolve(),s=()=>o=o.then(()=>a(c.settings)).catch(cr),c=new sr({particles:(t=e.particles,J?Math.min(t,6e4):t),gravity:9.81,viscosity:1e-6,clarity:1.8,foam:1,color:`#5aa9b8`},{onRestart:()=>r?.reset(),onChange:(e,t)=>{t===`particles`&&(i=!0),t===null&&(i=!1),t===`particles`||t===null?s():r&&dr(r,e)}});await s()}function dr(e,t){e.gravity=[0,-t.gravity,0],e.viscosity=t.viscosity,e.setAppearance({waterColor:t.color,clarity:t.clarity,foam:t.foam})}function ei(e,t){let n=[...e];for(let e of n)e.addEventListener(`click`,()=>{for(let t of n)t.ariaPressed=String(t===e);t(e)})}var ti=.08,ni=.5,Q=class{heading=0;turnRate=0;sideSpeed=0;#e=0;#t=0;#n=null;update(e,t){let[n,,r]=e.position,[i,,a]=u(e.rotation??[0,0,0,1],[1,0,0]);this.heading=Math.atan2(-a,i);let o=this.#n;if(this.#n={x:n,z:r,heading:this.heading},!o||Math.hypot(n-o.x,r-o.z)>ni){this.turnRate=this.sideSpeed=this.#e=this.#t=0;return}let s=1-Math.exp(-t/ti);this.turnRate+=(ri(this.heading-o.heading)/t-this.turnRate)*s,this.#e+=((n-o.x)/t-this.#e)*s,this.#t+=((r-o.z)/t-this.#t)*s,this.sideSpeed=-this.#e*Math.sin(this.heading)-this.#t*Math.cos(this.heading)}},ri=e=>Math.atan2(Math.sin(e),Math.cos(e)),ii={ArrowUp:`forward`,KeyW:`forward`,ArrowDown:`back`,KeyS:`back`,ArrowLeft:`left`,KeyA:`left`,ArrowRight:`right`,KeyD:`right`},ai={slow:100,normal:220,fast:420},oi=.5,si=1.8,ci=160,li=60,ui=250,di=.35,ea=class{#e=new Map;#t=null;#n=new Q;#r=ai.normal;#i=0;#a=0;constructor(e,t){ei(t,e=>this.#r=ai[e.dataset.speed]),addEventListener(`keydown`,e=>this.#o(e)),addEventListener(`keyup`,e=>this.#e.delete(e.code)),addEventListener(`blur`,()=>this.#e.clear());for(let t of e){let e=t.dataset.command;t.addEventListener(`pointerdown`,n=>{t.setPointerCapture(n.pointerId),this.#e.set(`pointer ${n.pointerId}`,e)}),t.addEventListener(`lostpointercapture`,e=>{this.#e.delete(`pointer ${e.pointerId}`)}),t.addEventListener(`contextmenu`,e=>e.preventDefault())}}takeOver(e){this.#t=e,this.#i=0,this.#a=0,this.#n=new Q}update(e){if(!this.#t||e<=0)return;let t=1-Math.exp(-e/di);this.#i+=(this.#s(`forward`,`back`)-this.#i)*t,this.#a+=(this.#s(`left`,`right`)-this.#a)*t,this.#n.update(this.#t,e);let{heading:n,turnRate:r,sideSpeed:i}=this.#n,a=this.#i<-.1,o=this.#i*this.#r*(a?oi:1),s=-i*ui,c=[Math.cos(n),-Math.sin(n)],l=[-Math.sin(n),-Math.cos(n)];this.#t.force=[c[0]*o+l[0]*s,0,c[1]*o+l[1]*s];let u=this.#a*si*(a?-1:1);this.#t.torque=[0,u*li+(u-r)*ci,0]}#o(e){let t=ii[e.code];!t||e.ctrlKey||e.metaKey||e.altKey||e.target instanceof HTMLInputElement&&e.code.startsWith(`Arrow`)||(e.preventDefault(),this.#e.set(e.code,t))}#s(e,t){let n=[...this.#e.values()];return Number(n.includes(e))-Number(n.includes(t))}},$={calm:[0,0],gentle:[.3,.2],rough:[1.3,.8]},ta=1.5,na=class{#e=$.calm;#t=0;#n=0;rhythm=[1,1];constructor(e){ei(e,e=>this.#e=$[e.dataset.waves])}update(e,t){let n=1-Math.exp(-t/ta);this.#t+=(this.#e[0]-this.#t)*n,this.#n+=(this.#e[1]-this.#n)*n;let[r,i]=this.rhythm,a=e.time,[,o]=e.gravity;e.gravity=[this.#t*Math.sin(a*r),o,this.#n*Math.sin(a*i+1)]}};function ra({tank:e,waterDepth:t},n){let r=e.width*e.depth*t/.07**3;return Math.min(Math.sqrt(n/r),1)}function ia({camera:e},t,n){let r=1-Math.exp(-n/.4),[i,a,o]=e.target;e.target=[i+(t.position[0]-i)*r,a,o+(t.position[2]-o)*r]}await async function(e){let{waterDepth:t}=e;document.body.insertAdjacentHTML(`beforeend`,`<section class="controls">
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
`);let n=e=>document.querySelectorAll(`[data-${e}]`),r=new ea(n(`command`),n(`speed`)),i=new na(n(`waves`));await ur({particles:e.particles,options:n=>{let r=ra(e,n),{width:i,height:a,depth:o}=e.tank,{camera:s}=e,{zoom:c=1}=s;return{tank:{width:i*r,height:a,depth:o*r},fill:t/a,camera:{...s,zoom:Math.max(c*r,Math.min(c,1.5))}}},onStart:n=>{let{width:a,depth:o}=n.tank,s=e.buoys.filter(([e,t])=>Math.abs(e)<a/2-.5&&Math.abs(t)<o/2-.5).map(([e,n])=>[e,t,n]),c=e.tank.width/a;i.rhythm=[e.waveRhythm[0]*c,e.waveRhythm[1]*c];let l={shape:`boat`,position:[0,t+.12,0],size:[1.6,.66,.62],density:420,color:`#1f4e6b`},d=s.map(e=>({shape:`sphere`,position:e,radius:.16,density:300,color:`#e8b13a`}));n.colliders.push(l,...d),r.takeOver(l),n.onFrame(t=>{r.update(t),i.update(n,t),d.forEach((e,t)=>function(e,t,n){let[r,,i]=e.position,a=(t[0]-r)*8,o=(t[2]-i)*8,[s,,c]=n.size,[l,,d]=u(n.rotation??[0,0,0,1],[1,0,0]),f=(s-c)/2,p=r-n.position[0],m=i-n.position[2],h=Math.min(Math.max(p*l+m*d,-f),f),g=p-l*h,_=m-d*h,b=Math.hypot(g,_),v=c/2+e.radius-b;v>0&&b>0&&(a+=g/b*v*400,o+=_/b*v*400),e.force=[a,0,o]}(e,s[t],l)),e.followBoat&&ia(n,l,t)})}})}({particles:45e4,tank:{width:22,height:1,depth:13},waterDepth:.4,buoys:[[3,-1.5],[-2,2.2],[7.5,2.5],[8.5,-4],[1,-4.8],[-5,-3],[-8.5,1],[-6,4.6],[3.5,4.8]],waveRhythm:[2.2,1.85],camera:{azimuth:28,elevation:24,zoom:2.4},followBoat:!0});