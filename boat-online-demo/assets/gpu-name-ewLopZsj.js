var m=class extends Error{code;name=`WaterError`;constructor(e,t,n){super(t,n),this.code=e}};async function e(){let e=globalThis.navigator?.gpu;if(!e)throw new m(`unsupported`,`WebGPU is not available in this browser`);let t=await e.requestAdapter({powerPreference:`high-performance`});if(!t)throw new m(`unsupported`,`No compatible GPU was found`);try{return await t.requestDevice({label:`webgpu-water-physics`,requiredLimits:{maxBufferSize:t.limits.maxBufferSize,maxStorageBufferBindingSize:t.limits.maxStorageBufferBindingSize}})}catch(e){throw new m(`unsupported`,`The GPU device could not be created`,{cause:e})}}var p=[`validation`,`internal`,`out-of-memory`];async function t(e,t){for(let t of p)e.pushErrorScope(t);let n,r;try{n=t()}finally{r=p.map(()=>e.popErrorScope())}let i=(await Promise.all(r)).find(e=>e!==null);if(i)throw new m(`gpu-error`,i.message);return n}var i=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],a=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],o=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],s=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],c=e=>Math.sqrt(s(e,e)),l=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];function u(e){let t=c(e);if(t===0)throw RangeError(`Cannot normalize a zero-length vector`);return o(e,1/t)}var d={f32:{size:4,align:4},u32:{size:4,align:4},vec2f:{size:8,align:8},vec3f:{size:12,align:16},vec3u:{size:12,align:16},vec4f:{size:16,align:16},mat3x3f:{size:48,align:16},mat4x4f:{size:64,align:16}},f=(e,t)=>Math.ceil(e/t)*t;function n(e,t){let n={},r=[],i=0;for(let[e,a]of Object.entries(t)){let{size:t,align:o}=d[a];i=f(i,o),n[e]=i,r.push(`  ${r.length===0?`@align(16) `:``}${e}: ${a},`),i+=t}return{name:e,fields:t,offsets:n,size:f(i,16),wgsl:`struct ${e} {
${r.join(`
`)}
}
`}}function r({name:e,fields:t},n){return`fn load${e}(index: u32) -> ${e} {
  var item: ${e};
${Object.keys(t).map(e=>`  item.${e} = ${n}[index].${e};
`).join(``)}  return item;
}
`}function h({name:e,fields:t},n){return`fn store${e}(index: u32, item: ${e}) {
${Object.keys(t).map(e=>`  ${n}[index].${e} = item.${e};
`).join(``)}}
`}var g=class{layout;length;data;#e;#t;constructor(e,t=1){this.layout=e,this.length=t,this.data=new ArrayBuffer(e.size*t),this.#e=new Float32Array(this.data),this.#t=new Uint32Array(this.data)}set(e,t){if(e<0||e>=this.length)throw RangeError(`Struct index ${e} is invalid`);for(let n of Object.keys(t)){let r=t[n],i=this.layout.fields[n];if(r===void 0||i===void 0)continue;let a=i===`u32`||i===`vec3u`?this.#t:this.#e,o=(e*this.layout.size+this.layout.offsets[n])/4;typeof r==`number`?a[o]=r:a.set(r,o)}}},_={low:4e4,medium:9e4,high:2e5,ultra:4e5},v=4,y=7,b=2.5,x=.5,S=4194240,C=9.81,w=.05;function T(e){let{tank:t,cells:n,gravity:r,viscosity:i,maxFill:a}=e;if(E(`tank.width`,t.width),E(`tank.height`,t.height),E(`tank.depth`,t.depth),E(`cells`,n),!(a>0&&a<=1))throw new m(`invalid-option`,`maxFill must be greater than 0 and at most 1`);if(!(i>=0))throw new m(`invalid-option`,`viscosity cannot be negative`);let s=t.width*t.height*t.depth,l=Math.cbrt(s/n),u=e=>Math.max(v,Math.round(e/l)),d=[u(t.width),u(t.height),u(t.depth)],[f,p,h]=o(d,l),g={width:f,height:p,depth:h},_=Math.max(c(r),C),T=b*Math.sqrt(_*g.height),D=x*l/T;return{tank:g,tankOrigin:[-g.width/2,0,-g.depth/2],cellSize:l,particleSpacing:l/Math.cbrt(4),timeStep:D,gridSize:d,maxParticles:Math.min(Math.ceil(d[0]*d[1]*d[2]*4*a),S),stiffness:4*x**2/y,viscosity:i,isLooped:e.isLooped??!1,densityCorrection:1-Math.exp(-D/w)}}function E(e,t){if(!(t>0&&Number.isFinite(t)))throw new m(`invalid-option`,`${e} must be a positive number`)}var D=n(`SimulationParams`,{gridSize:`vec3u`,particleCount:`u32`,gravity:`vec3f`,restDensity:`f32`,stiffness:`f32`,viscosity:`f32`,stirOrigin:`vec3f`,stirRadius:`f32`,stirDirection:`vec3f`,stirStrength:`f32`,stirVelocity:`vec3f`,timeStep:`f32`,cellSize:`f32`,substeps:`u32`,densityCorrection:`f32`,isLooped:`u32`,streamSpeed:`f32`,streamStrength:`f32`,streamReach:`f32`}),O=n(`Particle`,{position:`vec3f`,density:`f32`,velocity:`vec3f`,affine:`mat3x3f`}),k=n(`FoamParticle`,{position:`vec3f`,life:`f32`,velocity:`vec3f`,wetness:`f32`}),A=n(`Collider`,{center:`vec3f`,shape:`u32`,extent:`vec3f`,radius:`f32`,velocity:`vec3f`,inverseMass:`f32`,angularVelocity:`vec3f`,rotation:`vec4f`,inverseInertia:`vec3f`,push:`vec3f`,twist:`vec3f`}),j=O.wgsl+r(O,`particles`),M=h(O,`particles`),N=k.wgsl+r(k,`foam`),P=h(k,`foam`),F=A.wgsl+r(A,`colliders`)+`const MAX_COLLIDERS = 16;
`,I=h(A,`colliders`),L=`// Shapes of the solids. Used by the solver to push water and by the renderer to draw them.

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
`,R=[0,0,0,1];function ee(e,t){let n=t*Math.PI/360,[r,i,a]=u(e),o=Math.sin(n);return[r*o,i*o,a*o,Math.cos(n)]}function te([e,t,n,r],a){let s=[e,t,n],c=o(l(s,a),2);return i(i(a,o(c,r)),l(s,c))}var ne={sphere:1,box:2,workboat:3,dinghy:4,freighter:5},z={dinghy:.3,workboat:.36,freighter:.41},B=({model:e=`workboat`})=>e,V=1e3,H=[0,0,0],U=class{buffer;#e;#t;#n;#r=Array.from({length:16},()=>null);#i=!1;constructor(e,t){this.#e=e,this.#t=t;let n=A.size*16,{STORAGE:r,COPY_DST:i,COPY_SRC:a,MAP_READ:o}=GPUBufferUsage;this.buffer=e.createBuffer({label:`colliders`,size:n,usage:r|i|a}),this.#n=e.createBuffer({label:`collider readback`,size:n,usage:o|i})}get slots(){return this.#r.map(e=>e?.collider??null)}update(e,t){let n=new Set(e);this.#r.forEach((e,t)=>{e&&!n.has(e.collider)&&(this.#r[t]=null,this.#e.queue.writeBuffer(this.buffer,t*A.size,W))});let r=new Set(this.#r.map(e=>e?.collider));for(let e of n){if(r.has(e))continue;let t=this.#r.indexOf(null);if(t===-1)break;let{position:n,rotation:i=R}=e;this.#r[t]={collider:e,position:n,rotation:i,startPosition:n,startRotation:i,force:e.force??H,torque:e.torque??H,moving:!1,revision:0},this.#l(t,[0,0,0],[0,0,0])}this.#r.forEach((e,n)=>{e&&(this.#a(e,n,t),this.#o(e,n))})}reset(){this.#r.forEach((e,t)=>{e?.collider.density!==void 0&&(e.collider.position=e.position=e.startPosition,e.collider.rotation=e.rotation=e.startRotation,this.#l(t,[0,0,0],[0,0,0]))})}recordRead(e){this.#i||e.copyBufferToBuffer(this.buffer,0,this.#n,0)}finishRead(){if(this.#i||!this.#r.some(e=>e?.collider.density!==void 0))return;this.#i=!0;let e=this.#r.map(e=>e&&{slot:e,revision:e.revision});this.#n.mapAsync(GPUMapMode.READ).then(()=>{let t=new Float32Array(this.#n.getMappedRange().slice(0));this.#n.unmap(),this.#i=!1;let n=e.map((e,t)=>e!==null&&e.slot===this.#r[t]&&e.revision===e.slot.revision);this.#u(t,n)},()=>void 0)}destroy(){this.buffer.destroy(),this.#n.destroy()}#a(e,t,n){let{position:r,rotation:i=R,density:s}=e.collider,c=r!==e.position||i!==e.rotation;if(!c&&!e.moving)return;let l=s===void 0&&c&&n>0,u=l?o(a(r,e.position),1/n):[0,0,0],d=l?function(e,t,n){if(n<=0)return[0,0,0];let[r,i,a,o]=t,[s,c,l,u]=[-e[0],-e[1],-e[2],e[3]],d=o*s+r*u+i*l-a*c,f=o*c-r*l+i*u+a*s,p=o*l+r*c-i*s+a*u,m=o*u-r*s-i*c-a*l,h=Math.hypot(d,f,p);if(h<1e-9)return[0,0,0];let g=2*Math.atan2(h,Math.abs(m))*Math.sign(m||1)/h/n;return[d*g,f*g,p*g]}(e.rotation,i,n):[0,0,0];e.position=r,e.rotation=i,e.moving=l,this.#l(t,u,d)}#o(e,t){let{force:n=H,torque:r=H}=e.collider;if(n===e.force&&r===e.torque)return;e.force=n,e.torque=r;let{offsets:i,size:a}=A,o=new g(A);o.set(0,this.#s(e)),this.#e.queue.writeBuffer(this.buffer,t*a+i.push,o.data,i.push,a-i.push)}#s({force:e,torque:t}){let{cellSize:n,timeStep:r}=this.#t,i=r**2/(this.#c()*n);return{push:o(e,i),twist:o(t,i/n)}}#c(){return V*this.#t.cellSize**3/4}#l(e,t,n){var r;let i=this.#r[e];if(!i)return;i.revision++;let{collider:s,position:l,rotation:u}=i,{cellSize:d,timeStep:f,tankOrigin:p}=this.#t,h=o(function(e){if(e.shape===`sphere`)return[e.radius,e.radius,e.radius];let[t,n,r]=e.size;return[t/2,n/2,r/2]}(s),1/d),_=function(e){let{density:t}=e;if(t===void 0)return null;if(!(t>0))throw new m(`invalid-option`,`density must be greater than 0`);if(e.shape===`sphere`){let n=4/3*t*Math.PI*e.radius**3,r=.4*n*e.radius**2;return{mass:n,inertia:[r,r,r]}}let[n,r,i]=e.size,a=t*n*r*i*(e.shape===`boat`?z[B(e)]:1);return{mass:a,inertia:[a*(r*r+i*i)/12,a*(n*n+i*i)/12,a*(n*n+r*r)/12]}}(s),v=this.#c(),y=e=>v*d**2/e,b=new g(A);b.set(0,{center:o(a(l,p),1/d),shape:(r=s,ne[r.shape===`boat`?B(r):r.shape]),extent:h,radius:c(h),velocity:o(t,f/d),inverseMass:_?v/_.mass:0,angularVelocity:o(n,f),rotation:u,inverseInertia:_?_.inertia.map(y):H,...this.#s(i)}),this.#e.queue.writeBuffer(this.buffer,e*A.size,b.data)}#u(e,t){let{cellSize:n,tankOrigin:r}=this.#t,{offsets:i,size:a}=A;this.#r.forEach((o,s)=>{if(o?.collider.density===void 0||!t[s]||o.collider.position!==o.position)return;let c=s*a/4,l=t=>e[c+t/4],{center:u,rotation:d}=i;o.collider.position=o.position=[l(u)*n+r[0],l(u+4)*n+r[1],l(u+8)*n+r[2]],o.collider.rotation=o.rotation=[l(d),l(d+4),l(d+8),l(d+12)]})}},W=new ArrayBuffer(A.size),G=`// Quadratic B-spline kernel over the 3x3x3 nodes around a particle. Nodes sit at cell centres.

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
`,K=`// Moves the foam with the water. Runs once per frame, so velocities cover several substeps.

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
  var bubble = loadFoamParticle(id.x);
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
    let surface = colliderSurface(loadCollider(i), bubble.position);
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
  storeFoamParticle(id.x, bubble);
}
`,q=`// Water that is torn or folded at the surface takes in air. Runs once per frame.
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
  let particle = loadParticle(id.x);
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
    storeFoamParticle((first + i) % arrayLength(&foam), FoamParticle(
      clamp(particle.position + offset, vec3f(0.0), vec3f(params.gridSize)),
      mix(LIFETIME.x, LIFETIME.y, luck * luck * luck),
      particle.velocity + particle.affine * offset,
      particle.density / params.restDensity,
    ));
  }
}
`,J=64;function Y(e,t,n,r){let i=e.createShaderModule({label:t,code:[D.wgsl,...n].join(`
`)}),a=e.createComputePipeline({label:t,layout:`auto`,compute:{module:i}});return{pipeline:a,bindings:e.createBindGroup({label:t,layout:a.getBindGroupLayout(0),entries:r.map((e,t)=>({binding:t,resource:{buffer:e}}))})}}function X(e,t,n=1){e.setPipeline(t.pipeline),e.setBindGroup(0,t.bindings),e.dispatchWorkgroups(Math.ceil(n/J))}var re=2**18,ie=class{buffer;capacity;#e=!0;#t;#n;#r;#i;constructor(e,t){this.#t=e,this.capacity=Math.min(t.capacity,re);let n=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC;this.buffer=e.createBuffer({label:`foam`,size:this.capacity*k.size,usage:n}),this.#n=e.createBuffer({label:`foam cursor`,size:4,usage:n}),this.#r=Y(e,`spawn foam`,[j,N,P,q],[t.params,t.particles,this.buffer,this.#n]),this.#i=Y(e,`move foam`,[F,L,N,P,G,K],[t.params,this.buffer,t.grid,t.colliders])}get enabled(){return this.#e}set enabled(e){this.#e&&!e&&this.clear(),this.#e=e}step(e,t){this.#e&&(X(e,this.#i,this.capacity),X(e,this.#r,t))}clear(){let e=this.#t.createCommandEncoder({label:`clear foam`});e.clearBuffer(this.buffer),this.#t.queue.submit([e.finish()])}destroy(){this.buffer.destroy(),this.#n.destroy()}},Z=`// WGSL has no floating point atomics, so particles add to the grid in fixed point.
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
`,ae=`// Step 4 of 4: particles read the new velocity back from the grid and move.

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
    let surface = colliderSurface(loadCollider(i), position);
    position -= surface.normal * min(surface.distance, 0.0);
  }
  if (params.isLooped == 1) {
    let width = f32(params.gridSize.x);
    position.x -= width * floor(position.x / width);
  }
  position = clamp(position, vec3f(WALL_MARGIN), vec3f(params.gridSize) - WALL_MARGIN);

  storeParticle(id.x, Particle(position, density, velocity, affine));
}
`,oe=`// Step 3 of 4: floating solids react to the water, fall, turn and bounce off the tank.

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
  var collider = loadCollider(index);
  if (collider.shape == SHAPE_NONE || collider.inverseMass == 0.0) {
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

  let size = vec3f(params.gridSize);
  let margin = min(reach(collider), 0.5 * size);
  let inside = clamp(collider.center, margin, size - margin);
  let hit = inside != collider.center;
  let inwards = (inside - collider.center) * collider.velocity > vec3f(0.0);
  collider.velocity = select(collider.velocity, -BOUNCE * collider.velocity, hit & !inwards);
  collider.center = inside;

  storeCollider(index, collider);
}
`,se=`// Step 1 of 4: every particle adds its mass, momentum and internal forces to nearby grid nodes.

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
`,Q=`// What the water did to each floating solid during a substep, in fixed point.
//
// Torque is divided by the solid's radius, so it stays in the same range as the force.
const REACTION_SCALE = 16384.0;

struct Reaction {
  force: array<atomic<i32>, 3>,
  torque: array<atomic<i32>, 3>,
}
`,ce=`// Step 2 of 4: turn accumulated momentum into velocity, then apply gravity, stirring and solids.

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
`,le=16,ue=16,de=24,et=.02,tt=.08,$=.12,nt=.15,rt=class{device;config;particleBuffer;colliders;foam;#e=new g(D);#t;#n;#r;#i;#a;#o;#s;#c;#l;#u=0;#d=0;constructor(e,t){this.device=e,this.config=t;let{gridSize:n,maxParticles:r}=t;this.#a=n[0]*n[1]*n[2];let i=(t,n,r)=>e.createBuffer({label:t,size:n,usage:r}),{STORAGE:a,UNIFORM:o,COPY_DST:s,COPY_SRC:c}=GPUBufferUsage;this.particleBuffer=i(`particles`,r*O.size,a|s|c),this.#r=i(`grid accumulator`,this.#a*le,a),this.#i=i(`grid`,this.#a*ue,a),this.#t=i(`simulation params`,D.size,o|s),this.#n=i(`collider reactions`,16*de,a),this.colliders=new U(e,t),this.#e.set(0,{gridSize:n,restDensity:4,stiffness:t.stiffness,timeStep:t.timeStep,cellSize:t.cellSize,densityCorrection:t.densityCorrection,isLooped:+!!t.isLooped,streamStrength:1-Math.exp(-t.timeStep/tt),streamReach:n[0]*$}),this.setViscosity(t.viscosity);let l=[F,L];this.#o=Y(e,`particles to grid`,[j,G,Z,se],[this.#t,this.particleBuffer,this.#r]),this.#s=Y(e,`update grid`,[...l,Z,Q,ce],[this.#t,this.#r,this.#i,this.colliders.buffer,this.#n]),this.#c=Y(e,`move colliders`,[...l,I,Q,oe],[this.#t,this.colliders.buffer,this.#n]),this.#l=Y(e,`grid to particles`,[...l,j,M,G,ae],[this.#t,this.particleBuffer,this.#i,this.colliders.buffer]),this.foam=new ie(e,{params:this.#t,particles:this.particleBuffer,grid:this.#i,colliders:this.colliders.buffer,capacity:r})}get particleCount(){return this.#u}addParticles(e,t=[0,0,0]){let{maxParticles:n}=this.config,r=Math.min(e.length/3,n);if(r===0)return;let{offsets:i,size:a}=O,o=new Float32Array(r*a/4),s=this.#f(t),{tankOrigin:c,cellSize:l}=this.config;for(let t=0;t<r;t++){let n=t*a/4;for(let r=0;r<3;r++){let a=e[t*3+r];o[n+i.position/4+r]=(a-c[r])/l}o[n+i.density/4]=4,o.set(s,n+i.velocity/4)}let u=a,d=Math.min(r,n-this.#d),{queue:f}=this.device;f.writeBuffer(this.particleBuffer,this.#d*u,o.buffer,0,d*u),d<r&&f.writeBuffer(this.particleBuffer,0,o.buffer,d*u),this.#d=(this.#d+r)%n,this.#u=Math.min(this.#u+r,n)}clear(){this.#u=0,this.#d=0,this.foam.clear()}setGravity(e){let{timeStep:t,cellSize:n}=this.config;this.#e.set(0,{gravity:o(e,t**2/n)})}setViscosity(e){let{timeStep:t,cellSize:n}=this.config,r=e*t/n**2;this.#e.set(0,{viscosity:Math.min(r,nt)})}setStream(e){this.#e.set(0,{streamSpeed:this.#f([e,0,0])[0]})}setStir(e){e?this.#e.set(0,{stirOrigin:function(e,t){let{tankOrigin:n,cellSize:r}=e;return[(t[0]-n[0])/r,(t[1]-n[1])/r,(t[2]-n[2])/r]}(this.config,e.origin),stirDirection:e.direction,stirRadius:e.radius/this.config.cellSize,stirVelocity:this.#f(e.velocity),stirStrength:1-Math.exp(-this.config.timeStep/et)}):this.#e.set(0,{stirStrength:0})}setColliders(e,t){this.colliders.update(e,t)}step(e,t){if(t===0||this.#u===0)return;this.#e.set(0,{particleCount:this.#u,substeps:t}),this.device.queue.writeBuffer(this.#t,0,this.#e.data);let n=e.beginComputePass({label:`fluid simulation`});for(let e=0;e<t;e++)X(n,this.#o,this.#u),X(n,this.#s,this.#a),X(n,this.#c),X(n,this.#l,this.#u);this.foam.step(n,this.#u),n.end()}destroy(){this.particleBuffer.destroy(),this.#r.destroy(),this.#i.destroy(),this.#t.destroy(),this.#n.destroy(),this.colliders.destroy(),this.foam.destroy()}#f(e){return o(e,this.config.timeStep/this.config.cellSize)}},it=.25;function at(e,t,n){let r=n=>Math.max(0,Math.floor((e.max[n]-e.min[n])/t+1e-6)),[i,a,o]=[r(0),r(1),r(2)],s=new Float32Array(i*a*o*3),c=()=>.5+(n()-.5)*it,l=0;for(let n=0;n<a;n++)for(let r=0;r<o;r++)for(let a=0;a<i;a++)s[l++]=e.min[0]+(a+c())*t,s[l++]=e.min[1]+(n+c())*t,s[l++]=e.min[2]+(r+c())*t;return s}function ot(){let e=document.createElement(`canvas`).getContext(`webgl2`),t=e?.getExtension(`WEBGL_debug_renderer_info`);if(!e||!t)return`Unknown`;let n=String(e.getParameter(t.UNMASKED_RENDERER_WEBGL));return e.getExtension(`WEBGL_lose_context`)?.loseContext(),/^ANGLE \([^,]+, (.+?)(?: \(0x| Direct3D|, |\)$)/.exec(n)?.[1]??n}export{e as C,t as S,s as _,ee as a,o as b,O as c,_ as d,T as f,l as g,i as h,te as i,F as l,n as m,at as n,L as o,g as p,rt as r,k as s,ot as t,N as u,c as v,m as w,a as x,u as y};