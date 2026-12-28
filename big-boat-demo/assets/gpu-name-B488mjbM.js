(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var d=class extends Error{code;name=`WaterError`;constructor(e,t,n){super(t,n),this.code=e}};async function e(e=[]){let t=globalThis.navigator?.gpu;if(!t)throw new d(`unsupported`,`WebGPU is not available in this browser`);let n=await t.requestAdapter({powerPreference:`high-performance`});if(!n)throw new d(`unsupported`,`No compatible GPU was found`);try{return await n.requestDevice({label:`webgpu-water-physics`,requiredFeatures:e.filter(e=>n.features.has(e)),requiredLimits:{maxBufferSize:n.limits.maxBufferSize,maxStorageBufferBindingSize:n.limits.maxStorageBufferBindingSize}})}catch(e){throw new d(`unsupported`,`The GPU device could not be created`,{cause:e})}}var u=[`validation`,`internal`,`out-of-memory`];async function t(e,t){for(let t of u)e.pushErrorScope(t);let n,r;try{n=t()}finally{r=u.map(()=>e.popErrorScope())}let i=(await Promise.all(r)).find(e=>e!==null);if(i)throw new d(`gpu-error`,i.message);return n}var i=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],a=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],o=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],s=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],c=e=>Math.sqrt(s(e,e)),l=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];function n(e){let t=c(e);if(t===0)throw RangeError(`Cannot normalize a zero-length vector`);return o(e,1/t)}function r(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}var f={stepSize:.5,maxWaterDepth:`tank`,compactParticles:!1,maxFoam:2**18,liveFoamOnly:!0,sortInterval:16,skipHiddenParticles:!0,smoothMotion:!0,surfaceScale:1,causticsInterval:1,targetFps:0,minPixelRatio:.75},p={...f,stepSize:.6,compactParticles:!0,causticsInterval:2},m={quality:f,balanced:p,speed:{...p,stepSize:.65,maxWaterDepth:`water`,maxFoam:2**15,surfaceScale:.5,targetFps:30}},h={stepSize:[.1,.7],maxFoam:[1,2**22],sortInterval:[0,1/0],surfaceScale:[.25,1],causticsInterval:[1,1/0],targetFps:[0,1/0],minPixelRatio:[.1,1/0]};function g(e={}){let{preset:t=`quality`,...n}=typeof e==`string`?{preset:e}:e;if(!(t in m))throw new d(`invalid-option`,`Unknown performance preset "${String(t)}"`);return _(m[t],n)}function _(e,t){let n=Object.entries(t).filter(([,e])=>e!==void 0),r={...e,...Object.fromEntries(n)};for(let[e,[t,n]]of Object.entries(h)){let i=r[e];if(!(i>=t&&i<=n))throw new d(`invalid-option`,`${e} must be between ${t} and ${n}`)}if(typeof r.maxWaterDepth==`number`&&!(r.maxWaterDepth>0))throw new d(`invalid-option`,`maxWaterDepth must be greater than 0`);return r}var v={f32:{size:4,align:4},u32:{size:4,align:4},vec2f:{size:8,align:8},vec3f:{size:12,align:16},vec2u:{size:8,align:8},vec2i:{size:8,align:8},vec3u:{size:12,align:16},vec3i:{size:12,align:16},vec4f:{size:16,align:16},vec4u:{size:16,align:16},mat3x3f:{size:48,align:16},mat4x4f:{size:64,align:16}},y=new Set([`u32`,`vec2u`,`vec2i`,`vec3u`,`vec3i`,`vec4u`]),b=(e,t)=>Math.ceil(e/t)*t;function x(e,t){let n={},r=[],i=0;for(let[e,a]of Object.entries(t)){let{size:t,align:o}=v[a];i=b(i,o),n[e]=i,r.push(`  ${r.length===0?`@align(16) `:``}${e}: ${a},`),i+=t}return{name:e,fields:t,offsets:n,size:b(i,16),wgsl:`struct ${e} {
${r.join(`
`)}
}
`}}function S({name:e,fields:t},n){return`fn load${e}(index: u32) -> ${e} {
  var item: ${e};
${Object.keys(t).map(e=>`  item.${e} = ${n}[index].${e};
`).join(``)}  return item;
}
`}function C({name:e,fields:t},n){return`fn store${e}(index: u32, item: ${e}) {
${Object.keys(t).map(e=>`  ${n}[index].${e} = item.${e};
`).join(``)}}
`}var w=class{layout;length;data;#e;#t;constructor(e,t=1){this.layout=e,this.length=t,this.data=new ArrayBuffer(e.size*t),this.#e=new Float32Array(this.data),this.#t=new Uint32Array(this.data)}set(e,t){if(e<0||e>=this.length)throw RangeError(`Struct index ${e} is invalid`);for(let n of Object.keys(t)){let r=t[n],i=this.layout.fields[n];if(r===void 0||i===void 0)continue;let a=y.has(i)?this.#t:this.#e,o=(e*this.layout.size+this.layout.offsets[n])/4;typeof r==`number`?a[o]=r:a.set(r,o)}}},T=x(`SimulationParams`,{gridSize:`vec3u`,particleCount:`u32`,gravity:`vec3f`,restDensity:`f32`,stiffness:`f32`,viscosity:`f32`,stirOrigin:`vec3f`,stirRadius:`f32`,stirDirection:`vec3f`,stirStrength:`f32`,stirVelocity:`vec3f`,timeStep:`f32`,cellSize:`f32`,substeps:`u32`,densityCorrection:`f32`,isLooped:`u32`,streamSpeed:`f32`,streamStrength:`f32`,streamReach:`f32`,hasSea:`u32`,worldSize:`vec3f`,waterDepth:`f32`,windowOrigin:`vec3i`,edgeWidth:`f32`,previousOrigin:`vec3i`,openSides:`vec4f`,previousOpenSides:`vec4f`,unsquashedDepth:`f32`,tilt:`vec2f`,isEndless:`u32`,shift:`vec3i`,gridOffset:`vec3u`,seaOffset:`vec2u`}),E=x(`SwellWave`,{slope:`vec2f`,phase:`f32`,frequency:`f32`,amplitude:`f32`,steepness:`f32`}),D=x(`FoamParticle`,{position:`vec3f`,life:`f32`,velocity:`vec3f`,wetness:`f32`}),O=x(`Collider`,{center:`vec3f`,shape:`u32`,extent:`vec3f`,radius:`f32`,velocity:`vec3f`,inverseMass:`f32`,angularVelocity:`vec3f`,rotation:`vec4f`,inverseInertia:`vec3f`,push:`vec3f`,twist:`vec3f`,lift:`vec3f`,rise:`vec3f`}),k=D.wgsl+S(D,`foam`),A=C(D,`foam`),j=O.wgsl+S(O,`colliders`)+`const MAX_COLLIDERS = 16;
`,ee=`${E.wgsl}const MAX_SWELLS = 8u;
`,te=C(O,`colliders`),M=`// Waves that cross the whole sea. They are an exact solution on their own, so they are simply added to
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
`,N=`// Shapes of the solids. Used by the solver to push water and by the renderer to draw them.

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
`,P=`// Quadratic B-spline kernel over the 3x3x3 nodes around a particle. Nodes sit at cell centres.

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
`,ne=`// Moves the foam with the water. Runs once per frame, so velocities cover several substeps.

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
`,F=`// Water outside the window: a height for every cell of the tank, and the flow between them.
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
`,re=`// Water that is torn or folded at the surface takes in air. Runs once per frame.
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
`,ie=`// Turns the list of foam that the last frame made into the one that this frame goes through, and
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
`,I=`// The grid is a window onto the tank. Usually it covers all of it and starts at zero.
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
`,ae=64;function L(e,t,n,r){return R(e,oe(e,t,n),r)}function oe(e,t,n){let r=[T.wgsl,...n].join(`
`),i=e.createShaderModule({label:t,code:r});return e.createComputePipeline({label:t,layout:`auto`,compute:{module:i}})}function R(e,t,n){return{pipeline:t,bindings:e.createBindGroup({label:t.label,layout:t.getBindGroupLayout(0),entries:n.map((e,t)=>({binding:t,resource:`mapAsync`in e?{buffer:e}:e}))})}}function z(e,t,n=1){e.setPipeline(t.pipeline),e.setBindGroup(0,t.bindings),e.dispatchWorkgroups(Math.ceil(n/ae))}var B=new Uint32Array([4,0,0,0,0,0,0]),V=e=>`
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
`,se=V(`u32`),ce=class{buffer;capacity;liveOnly;list;spawns=!0;#e=!0;#t;#n;#r;#i;#a;#o;#s;constructor(e,t){this.#t=e,this.capacity=t.capacity,this.liveOnly=t.liveOnly;let{STORAGE:n,INDIRECT:r,COPY_DST:i,COPY_SRC:a}=GPUBufferUsage,o=(t,r,o)=>e.createBuffer({label:t,size:r,usage:o|n|i|a});this.buffer=o(`foam`,this.capacity*D.size,0),this.list=o(`foam list`,B.byteLength+2*this.capacity*4,r),this.#n=o(`foam cursor`,4,0),this.#r=o(`foam move arguments`,12,r),this.#i=o(`no sea flows`,8,0),this.#c();let s=`const CAPACITY = ${this.capacity}u;
const LIVE_ONLY = ${this.liveOnly};
`+V(`atomic<u32>`);this.#a=L(e,`start foam list`,[s,ie],[this.list,this.#r]),this.#o=L(e,`spawn foam`,[s,t.format.wgsl,k,A,re],[t.params,t.particles,this.buffer,this.#n,this.list]),this.#s=L(e,`move foam`,[s,j,N,k,A,I,F,P,ne],[t.params,this.buffer,t.grid,t.colliders,this.list,t.seaFlows??this.#i])}get enabled(){return this.#e}set enabled(e){this.#e&&!e&&this.clear(),this.#e=e}step(e,t){this.#e&&(z(e,this.#a),this.liveOnly?function(e,t,n){e.setPipeline(t.pipeline),e.setBindGroup(0,t.bindings),e.dispatchWorkgroupsIndirect(n,0)}(e,this.#s,this.#r):z(e,this.#s,this.capacity),this.spawns&&z(e,this.#o,t))}clear(){this.#c();let e=this.#t.createCommandEncoder({label:`clear foam`});e.clearBuffer(this.buffer),this.#t.queue.submit([e.finish()])}destroy(){this.buffer.destroy(),this.list.destroy(),this.#n.destroy(),this.#r.destroy(),this.#i.destroy()}#c(){this.#t.queue.writeBuffer(this.list,0,B)}},le={low:4e4,medium:9e4,high:2e5,ultra:4e5},ue=4,de=3,H=7,et=2.5,tt=.5,nt=4194240,rt=9.81,it=.05;function at(e){let{tank:t,cells:n,gravity:r,viscosity:i,maxFill:a}=e;if(U(`tank.width`,t.width),U(`tank.height`,t.height),U(`tank.depth`,t.depth),U(`cells`,n),!(a>0&&a<=1))throw new d(`invalid-option`,`maxFill must be greater than 0 and at most 1`);if(!(i>=0))throw new d(`invalid-option`,`viscosity cannot be negative`);let{window:s,stepSize:l=tt}=e;s&&(U(`detailArea.width`,s.width),U(`detailArea.depth`,s.depth),U(`detailArea.edge`,s.edge));let u={width:Math.min(s?.width??1/0,t.width),depth:Math.min(s?.depth??1/0,t.depth)},f=u.width*t.height*u.depth,p=Math.cbrt(f/n),m=e=>Math.max(ue,Math.round(e/p)),h=[m(u.width),m(t.height),m(u.depth)],g=s!==void 0&&(e.isEndless??!1),_=g?80:0,v=[Math.max(m(t.width),h[0]+_),h[1],Math.max(m(t.depth),h[2]+_)],[y,b,x]=o(v,p),S={width:y,height:b,depth:x},C=Math.max(c(r),rt),w=Math.min(e.maxWaterDepth??S.height,S.height);U(`maxWaterDepth`,w);let T=et*Math.sqrt(C*w),E=l*p/T;return{tank:S,tankOrigin:[-S.width/2,0,-S.depth/2],cellSize:p,particleSpacing:p/Math.cbrt(4),timeStep:E,gridSize:h,worldSize:v,sea:s?{edgeWidth:Math.max(s.edge/p,de),isEndless:g}:null,maxParticles:Math.min(Math.ceil(h[0]*h[1]*h[2]*4*a),nt),stiffness:4*l**2/H,viscosity:i,isLooped:e.isLooped??!1,densityCorrection:1-Math.exp(-E/it)}}function ot({stiffness:e},t,n){let r=4*n/e;if(r<=0)return t;let i=1-1/H;return((1+r*t)**i-1)/(r*i)}function U(e,t){if(!(t>0&&Number.isFinite(t)))throw new d(`invalid-option`,`${e} must be a positive number`)}var W=[0,0,0,1];function st([e,t,n,r],a){let s=[e,t,n],c=o(l(s,a),2);return i(i(a,o(c,r)),l(s,c))}var ct={sphere:1,box:2,workboat:3,dinghy:4,freighter:5},lt={dinghy:.3,workboat:.36,freighter:.41},G=({model:e=`workboat`})=>e,ut=1e3,K=[0,0,0],dt=class{buffer;#e;#t;#n;#r=Array.from({length:16},()=>null);#i=!1;#a=K;#o=0;constructor(e,t){this.#e=e,this.#t=t;let n=O.size*16,{STORAGE:r,COPY_DST:i,COPY_SRC:a,MAP_READ:o}=GPUBufferUsage;this.buffer=e.createBuffer({label:`colliders`,size:n,usage:r|i|a}),this.#n=e.createBuffer({label:`collider readback`,size:n,usage:o|i})}get slots(){return this.#r.map(e=>e?.collider??null)}update(e,t){let n=new Set(e);this.#r.forEach((e,t)=>{e&&!n.has(e.collider)&&(this.#r[t]=null,this.#e.queue.writeBuffer(this.buffer,t*O.size,en))});let r=new Set(this.#r.map(e=>e?.collider));for(let e of n){if(r.has(e))continue;let t=this.#r.indexOf(null);if(t===-1)break;let{position:n,rotation:i=W}=e;this.#r[t]={collider:e,position:n,rotation:i,startPosition:n,startRotation:i,force:e.force??K,torque:e.torque??K,lift:0,moving:!1},this.#d(t,[0,0,0],[0,0,0])}this.#r.forEach((e,n)=>{e&&(this.#s(e,n,t),this.#c(e,n))})}set drift(e){this.#a=e}jump(e){this.#a=e,this.#r.forEach((e,t)=>this.#d(t,K,K))}reset(){this.#r.forEach((e,t)=>{e?.collider.density!==void 0&&(e.collider.position=e.position=e.startPosition,e.collider.rotation=e.rotation=e.startRotation,e.lift=0,this.#d(t,[0,0,0],[0,0,0]))})}recordRead(e){this.#i||e.copyBufferToBuffer(this.buffer,0,this.#n,0)}finishRead(){if(this.#i||!this.#r.some(e=>e?.collider.density!==void 0))return;this.#i=!0;let e=this.#o,t=this.#a;this.#n.mapAsync(GPUMapMode.READ).then(()=>{let n=new Float32Array(this.#n.getMappedRange().slice(0));this.#n.unmap(),this.#i=!1,e===this.#o&&this.#f(n,t)},()=>void 0)}destroy(){this.buffer.destroy(),this.#n.destroy()}#s(e,t,n){let{position:r,rotation:i=W,density:s}=e.collider,c=r!==e.position||i!==e.rotation;if(!c&&!e.moving)return;let l=s===void 0&&c&&n>0,u=l?o(a(r,e.position),1/n):[0,0,0],d=l?function(e,t,n){if(n<=0)return[0,0,0];let[r,i,a,o]=t,[s,c,l,u]=[-e[0],-e[1],-e[2],e[3]],d=o*s+r*u+i*l-a*c,f=o*c-r*l+i*u+a*s,p=o*l+r*c-i*s+a*u,m=o*u-r*s-i*c-a*l,h=Math.hypot(d,f,p);if(h<1e-9)return[0,0,0];let g=2*Math.atan2(h,Math.abs(m))*Math.sign(m||1)/h/n;return[d*g,f*g,p*g]}(e.rotation,i,n):[0,0,0];e.position=r,e.rotation=i,e.moving=l,this.#d(t,u,d)}#c(e,t){let{force:n=K,torque:r=K}=e.collider;if(n===e.force&&r===e.torque)return;e.force=n,e.torque=r;let{offsets:i,size:a}=O,o=new w(O);o.set(0,this.#l(e)),this.#e.queue.writeBuffer(this.buffer,t*a+i.push,o.data,i.push,i.lift-i.push)}#l({force:e,torque:t}){let{cellSize:n,timeStep:r}=this.#t,i=r**2/(this.#u()*n);return{push:o(e,i),twist:o(t,i/n)}}#u(){return ut*this.#t.cellSize**3/4}#d(e,t,n){var r;let s=this.#r[e];if(!s)return;this.#o++;let{collider:l,rotation:u}=s,f=a(s.position,[0,s.lift,0]),{cellSize:p,timeStep:m,tankOrigin:h}=this.#t,g=o(function(e){if(e.shape===`sphere`)return[e.radius,e.radius,e.radius];let[t,n,r]=e.size;return[t/2,n/2,r/2]}(l),1/p),_=function(e){let{density:t}=e;if(t===void 0)return null;if(!(t>0))throw new d(`invalid-option`,`density must be greater than 0`);if(e.shape===`sphere`){let n=4/3*t*Math.PI*e.radius**3,r=.4*n*e.radius**2;return{mass:n,inertia:[r,r,r]}}let[n,r,i]=e.size,a=t*n*r*i*(e.shape===`boat`?lt[G(e)]:1);return{mass:a,inertia:[a*(r*r+i*i)/12,a*(n*n+i*i)/12,a*(n*n+r*r)/12]}}(l),v=this.#u(),y=e=>v*p**2/e,b=new w(O);b.set(0,{center:o(a(f,i(h,this.#a)),1/p),shape:(r=l,ct[r.shape===`boat`?G(r):r.shape]),extent:g,radius:c(g),velocity:o(t,m/p),inverseMass:_?v/_.mass:0,angularVelocity:o(n,m),rotation:u,inverseInertia:_?_.inertia.map(y):K,...this.#l(s)}),this.#e.queue.writeBuffer(this.buffer,e*O.size,b.data)}#f(e,t){let{cellSize:n}=this.#t,r=i(this.#t.tankOrigin,t),{offsets:a,size:o}=O;this.#r.forEach((t,i)=>{if(t?.collider.density===void 0||t.collider.position!==t.position)return;let s=i*o/4,c=t=>e[s+t/4],{center:l,rotation:u,lift:d}=a;t.lift=c(d)*n,t.collider.position=t.position=[c(l)*n+r[0],c(l+4)*n+r[1]+t.lift,c(l+8)*n+r[2]],t.collider.rotation=t.rotation=[c(u),c(u+4),c(u+8),c(u+12)]})}},en=new ArrayBuffer(O.size),tn=`// Like shift-particles.wgsl, for solids.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> colliders: array<Collider, MAX_COLLIDERS>;

@compute @workgroup_size(MAX_COLLIDERS)
fn main(@builtin(global_invocation_id) id: vec3u) {
  colliders[id.x].center -= vec3f(params.shift);
}
`,nn=`// Like shift-particles.wgsl, for foam.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> foam: array<FoamParticle>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < arrayLength(&foam)) {
    foam[id.x].position -= vec3f(params.shift);
  }
}
`,rn=`// The tank moved through an endless sea: everything that stays in place gets a new position in it.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> particles: array<StoredParticle>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < params.particleCount) {
    particles[id.x].position = particlePosition(id.x) - vec3f(params.shift);
  }
}
`,an=`// The sea stays where it is in memory. Only the part that just came into the tank starts out flat.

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
`,q=16,on=class{#e;#t;#n;#r;constructor(e,t,n){let{params:r,particles:i,format:a,colliders:o,foam:s,sea:c}=n;this.#e=t,this.#t=s.size/D.size,this.#n=t.worldSize[0]*t.worldSize[2],this.#r={particles:L(e,`shift particles`,[a.wgsl,rn],[r,i]),foam:L(e,`shift foam`,[D.wgsl,nn],[r,s]),colliders:L(e,`shift colliders`,[j,tn],[r,o]),sea:L(e,`shift sea`,[I,F,an],[r,c.heights,c.flows])}}shiftTowards([e,t]){let{cellSize:n}=this.#e,r=e=>Math.trunc(e/n/q)*q;return[r(e),r(t)]}record(e,t){z(e,this.#r.particles,t),z(e,this.#r.foam,this.#t),z(e,this.#r.colliders),z(e,this.#r.sea,this.#n)}};function J([e,t],n){let r=(e,t)=>(e%t+t)%t;return[r(e,n[0]),r(t,n[2])]}var Y=x(`Particle`,{position:`vec3f`,density:`f32`,velocity:`vec3f`,id:`u32`,affine:`mat3x3f`}),X=x(`CompactParticle`,{position:`vec3f`,id:`u32`,velocity:`vec3f`,densityAndGradient:`u32`,gradient:`vec4u`}),Z=(e,t)=>`
alias StoredParticle = ${e.name};
fn particlePosition(index: u32) -> vec3f { return particles[index].position; }
fn particleVelocity(index: u32) -> vec3f { return particles[index].velocity; }
fn particleDensity(index: u32) -> f32 { return ${t}; }
`,sn={size:Y.size,offsets:Y.offsets,density:{offset:Y.offsets.density,atRest:new Uint32Array(new Float32Array([4]).buffer)[0]},wgsl:Y.wgsl+Z(Y,`particles[index].density`)+S(Y,`particles`),storeWgsl:C(Y,`particles`)},cn={size:X.size,offsets:X.offsets,density:{offset:X.offsets.densityAndGradient,atRest:function(e){let t=Math.floor(Math.log2(e)),n=Math.round((e/2**t-1)*1024);return(t+15<<10)+n}(4)},wgsl:`${Y.wgsl}${X.wgsl}
// Gradients are tiny, and 16 bit floats lose precision close to zero.
const GRADIENT_SCALE = 1024.0;
${Z(X,`unpack2x16float(particles[index].densityAndGradient).x`)}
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
`};function Q(e){return e?cn:sn}var ln=`// The way back: replaces every value by the sum of all values before it. \`sums\` already holds that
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
`,un=`// One level of a prefix sum: adds up every block of values.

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
`,dn=64,er=class{#e=[];#t=[];constructor(e,t,n){let r=[],i=[],a=`const BLOCK_SIZE = ${dn}u;
`,o=t,s=n;do{s=Math.ceil(s/dn);let t=e.createBuffer({label:`prefix sums`,size:s*4,usage:GPUBufferUsage.STORAGE});if(this.#e.push(t),s>1){let n=L(e,`sum blocks`,[a,un],[o,t]);r.push({stage:n,blocks:s})}let n=L(e,`spread sums`,[a,ln],[o,t]);i.unshift({stage:n,blocks:s}),o=t}while(s>1);this.#t=[...r,...i]}run(e){for(let{stage:t,blocks:n}of this.#t)z(e,t,n)}destroy(){for(let e of this.#e)e.destroy()}},tr=`// Counts the particles with each sort key.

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
`,nr=`// Copies every particle to its place among the sorted ones. Copies words, so it does not matter how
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
`,rr=`// Sorts into rows along x that are half a cell high and wide. Neighbours in memory are then close
// together, but rarely in the same cell. With whole cells, particles that are processed side by side
// all add to the same nodes and wait for each other, which costs more than it saves.
fn sortKey(position: vec3f) -> u32 {
  let cell = vec3i(floor(position));
  let half = vec2u(fract(position.yz) * 2.0);
  let stored = storedCell(cell);
  let row = 2u * stored.yz + half;
  return stored.x + params.gridSize.x * (row.x + 2u * params.gridSize.y * row.y);
}
`,ir=4,ar=class{#e;#t;#n;#r;#i;#a;#o;constructor(e,{params:t,particles:n,format:r,cellCount:i}){let{STORAGE:a,COPY_DST:o,COPY_SRC:s}=GPUBufferUsage,c=i*ir;this.#e=n,this.#r=r.size,this.#t=e.createBuffer({label:`sorted particles`,size:n.size,usage:a|s}),this.#n=e.createBuffer({label:`particles per key`,size:c*4,usage:a|o}),this.#i=L(e,`count particles`,[I,rr,r.wgsl,tr],[t,n,this.#n]),this.#a=new er(e,this.#n,c),this.#o=L(e,`scatter particles`,[I,rr,`const PARTICLE_WORDS = ${r.size/4}u;
`,nr],[t,n,this.#t,this.#n])}record(e,t){e.clearBuffer(this.#n);let n=e.beginComputePass({label:`sort particles`});z(n,this.#i,t),this.#a.run(n),z(n,this.#o,t),n.end();let r=t*this.#r;e.copyBufferToBuffer(this.#t,0,this.#e,0,r)}destroy(){this.#t.destroy(),this.#n.destroy(),this.#a.destroy()}},$=`// Reads what sea-columns.wgsl measured.
fn columnAt(cell: vec2i, origin: vec3i) -> Column {
  if (!isInWindow(cell, origin)) {
    return Column(0.0, 0.0, 0.0);
  }
  let index = columnIndex(cell);
  return Column(columns[index].height, columns[index].flowX, columns[index].flowZ);
}
`,or=`// After the window moved: particles that it left behind come in on the other side, as still water.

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
`,sr=`// Measures the height and flow of the particles in every column of the window, with a small blur.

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
`,cr=`// Water flows from high to low. \`flows[i]\` are the speeds into cell i from the cells before it.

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
`,lr=`// Water that flows into a cell raises it.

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
`,ur=`// Everything a renderer needs to know about the sea, in cells:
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
`,dr=`// Floating solids at sea. Outside the window there are no particles to carry them, so there they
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
`,ei=`// After the window moved: the sea takes over the water that particles gave up, and hands back what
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
`,ti=`// Pulls water near the pointer ray towards the pointer's velocity.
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
`,ni=8,ri=8,ii=12,ai=class{map;#e;#t;#n;heights;#r;flows;swells;#i;#a;#o;#s;#c;#l;#u;constructor(e,t,n){let{worldSize:r,gridSize:i}=t,{params:a,particles:o,format:s,grid:c,colliders:l}=n;this.#e=e,this.#t=r[0]*r[2],this.#n=i[0]*i[2];let u=(t,n)=>e.createBuffer({label:t,size:n,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC});this.#r=u(`water columns`,this.#n*ii),this.heights=u(`sea heights`,this.#t*ni),this.flows=u(`sea flows`,this.#t*ri),this.swells=e.createBuffer({label:`swells`,size:E.size*8,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.map=e.createTexture({label:`sea map`,size:[r[0],r[2]],format:`rgba16float`,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING});let d=[I,F],f=ee+M;this.#i=L(e,`move window`,[s.wgsl,s.storeWgsl,or],[a,o]),this.#a=L(e,`sea takes over`,[...d,$,ei],[a,this.#r,this.heights,this.flows]),this.#o=L(e,`sea flows`,[...d,$,ti,cr],[a,this.#r,this.heights,this.flows]),this.#s=L(e,`sea heights`,[...d,$,lr],[a,this.#r,this.flows,this.heights]),this.#c=L(e,`sea solids`,[...d,f,j,N,dr],[a,l,this.heights,this.swells]),this.#l=L(e,`sea columns`,[...d,sr],[a,c,this.#r]),this.#u=L(e,`sea map`,[...d,$,f,ur],[a,this.#r,this.heights,this.swells,this.map.createView()])}moveWindow(e,t){z(e,this.#a,this.#t),z(e,this.#i,t)}substep(e){z(e,this.#o,this.#t),z(e,this.#s,this.#t),z(e,this.#c)}finish(e){z(e,this.#l,this.#n),z(e,this.#u,this.#t)}clear(){let e=this.#e.createCommandEncoder({label:`clear sea`});for(let t of[this.#r,this.heights,this.flows])e.clearBuffer(t);this.#e.queue.submit([e.finish()])}destroy(){for(let e of[this.#r,this.heights,this.flows])e.destroy();this.swells.destroy(),this.map.destroy()}},oi=`// WGSL has no floating point atomics, so particles add to the grid in fixed point.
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
`,si=`// Step 4 of 4: particles read the new velocity back from the grid and move.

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
`,ci=`// Step 3 of 4: floating solids react to the water, fall, turn and bounce off the tank, if it has walls.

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
`,li=`// Step 1 of 4: every particle adds its mass, momentum and internal forces to nearby grid nodes.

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
`,ui=`// What the water did to each floating solid during a substep, in fixed point.
//
// Torque is divided by the solid's radius, so it stays in the same range as the force.
const REACTION_SCALE = 16384.0;

struct Reaction {
  force: array<atomic<i32>, 3>,
  torque: array<atomic<i32>, 3>,
}
`,di=`// Replaces the oldest particles by new ones. Only needed once sorting has mixed up the order.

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
`,ea=`// Step 2 of 4: turn accumulated momentum into velocity, then apply gravity, stirring and solids.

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
`,ta=`// Lists the particles that can be seen: those without full cells all around them.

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
`,na=`
struct SurfaceList {
  vertexCount: u32,
  count: atomic<u32>,
  firstVertex: u32,
  firstInstance: u32,
  particles: array<u32>,
}
`,ra=new Uint32Array([4,0,0,0]),ia=class{buffer;#e;#t;constructor(e,{params:t,particles:n,grid:r,format:i,maxParticles:a}){this.#e=e;let{STORAGE:o,INDIRECT:s,COPY_DST:c,COPY_SRC:l}=GPUBufferUsage;this.buffer=e.createBuffer({label:`surface particles`,size:ra.byteLength+a*4,usage:o|s|c|l}),this.#t=L(e,`find surface`,[I,i.wgsl,na,ta],[t,n,r,this.buffer])}reset(){this.#e.queue.writeBuffer(this.buffer,0,ra)}step(e,t){z(e,this.#t,t)}destroy(){this.buffer.destroy()}};function aa(e,{cellSize:t,timeStep:n},{time:r,corner:i,depth:a,gravity:o}){let s=new w(E,8);return e.slice(0,8).forEach(({height:e,length:c,direction:l},u)=>{let d=Math.hypot(...l);if(!(e>0&&c>0&&d>0))return;let f=l[0]/d,p=l[1]/d,m=2*Math.PI/c,h=Math.sqrt(Math.max(o,0)*m*Math.tanh(m*a)),g=m*(f*i[0]+p*i[2])-h*r;s.set(u,{slope:[f*m*t,p*m*t],phase:g%(2*Math.PI),frequency:h*n,amplitude:e/2/t,steepness:m*e/2})}),s.data}function oa({gridSize:e,worldSize:t,tankOrigin:n,cellSize:r,sea:i},a){let o=(i,a)=>{let o=Math.round((a-n[i])/r-e[i]/2);return Math.min(Math.max(o,0),t[i]-e[i])},s=o(0,a[0]),c=o(2,a[1]),l=e=>e||i?.isEndless?1:0;return{origin:[s,0,c],openSides:[l(s>0),l(c>0),l(s+e[0]<t[0]),l(c+e[2]<t[2])]}}var sa=2**18,ca=16,la=16,ua=24,da=.02,eo=.08,to=.12,no=.15,ro=class{device;config;particleBuffer;colliders;foam;format;surface;sea;sortInterval=0;findsSurface=!1;#e=new w(T);#t;#n;#r;#i;#a;#o;#s;#c;#l;#u=null;#d=0;#f=0;#p=0;#m=null;#h=0;#g=!1;#_=!1;#v;#y=[0,0];#b;#x=[0,0];#S=[];#C=null;#w=0;constructor(e,t,n={}){this.device=e,this.config=t;let{gridSize:r,maxParticles:i}=t;this.format=Q(n.compactParticles??!1),this.#v=oa(t,this.#y),this.#a=r[0]*r[1]*r[2];let a=(t,n,r)=>e.createBuffer({label:t,size:n,usage:r}),{STORAGE:o,UNIFORM:s,COPY_DST:c,COPY_SRC:l}=GPUBufferUsage;this.particleBuffer=a(`particles`,i*this.format.size,o|c|l),this.#r=a(`grid accumulator`,this.#a*ca,o),this.#i=a(`grid`,this.#a*la,o),this.#t=a(`simulation params`,T.size,s|c),this.#n=a(`collider reactions`,16*ua,o),this.colliders=new dt(e,t),this.#e.set(0,{gridSize:r,restDensity:4,stiffness:t.stiffness,timeStep:t.timeStep,cellSize:t.cellSize,densityCorrection:t.densityCorrection,isLooped:+!!t.isLooped,streamStrength:1-Math.exp(-t.timeStep/eo),streamReach:r[0]*to,hasSea:+!!t.sea,worldSize:t.worldSize,edgeWidth:t.sea?.edgeWidth??2,isEndless:+!!t.sea?.isEndless}),this.setViscosity(t.viscosity);let u=[j,N];this.#o=L(e,`particles to grid`,[I,this.format.wgsl,P,oi,li],[this.#t,this.particleBuffer,this.#r]),this.#s=L(e,`update grid`,[...u,I,ti,oi,ui,ea],[this.#t,this.#r,this.#i,this.colliders.buffer,this.#n]),this.#c=L(e,`move colliders`,[...u,I,te,ui,ci],[this.#t,this.colliders.buffer,this.#n]),this.#l=L(e,`grid to particles`,[...u,I,this.format.wgsl,this.format.storeWgsl,P,si],[this.#t,this.particleBuffer,this.#i,this.colliders.buffer]);let d={params:this.#t,particles:this.particleBuffer,format:this.format,grid:this.#i,colliders:this.colliders.buffer};this.sea=t.sea&&new ai(e,t,d),this.foam=new ce(e,{...d,seaFlows:this.sea?.flows??null,capacity:Math.min(n.maxFoam??sa,i),liveOnly:n.liveFoamOnly??!0}),this.surface=new ia(e,{...d,maxParticles:i}),this.#b=this.sea&&t.sea?.isEndless?new on(e,t,{...d,foam:this.foam.buffer,sea:this.sea}):null}get particleCount(){return this.#d}get surfaceIsCurrent(){return this.#_}get coveredArea(){let{cellSize:e,gridSize:t}=this.config,n=i(this.#T,o(this.#v.origin,e));return{min:n,max:i(n,o(t,e))}}get drift(){let[e,t]=this.#x;return[e*this.config.cellSize,0,t*this.config.cellSize]}get#T(){return i(this.config.tankOrigin,this.drift)}get waterDepth(){return ot(this.config,this.#E,this.#p)*this.config.cellSize}get#E(){let{gridSize:e}=this.config;return this.#d/(4*e[0]*e[2])}moveWindow(e){this.#y=e,this.#d>0||this.#O().some(e=>e!==0)&&this.colliders.jump(this.drift)}setSwells(e){this.#S=e}addParticles(e,t=[0,0,0]){let{maxParticles:n}=this.config,r=Math.min(e.length/3,n);if(r===0)return;let i=this.#j(e,r,t);this.#g&&this.#d===n?this.#N(i,r):this.#M(i,r),this.#f=(this.#f+r)%n,this.#d=Math.min(this.#d+r,n),this.#_=!1}clear(){this.#d=0,this.#f=0,this.#g=!1,this.#h=0,this.#_=!1,this.foam.clear(),this.sea?.clear()}setGravity(e){let{timeStep:t,cellSize:n}=this.config,[r,i,a]=o(e,t**2/n);this.#p=-i,this.#b?this.#e.set(0,{gravity:[0,i,0]}):this.#e.set(0,this.sea?{gravity:[0,i,0],tilt:[r,a]}:{gravity:[r,i,a]})}setViscosity(e){let{timeStep:t,cellSize:n}=this.config,r=e*t/n**2;this.#e.set(0,{viscosity:Math.min(r,no)})}setStream(e){this.#e.set(0,{streamSpeed:this.#P([e,0,0])[0]})}setStir(e){this.#C=e}#D(){let e=this.#C;e?this.#e.set(0,{stirOrigin:function(e,t){let{tankOrigin:n,cellSize:r}=e;return[(t[0]-n[0])/r,(t[1]-n[1])/r,(t[2]-n[2])/r]}(this.config,a(e.origin,this.drift)),stirDirection:e.direction,stirRadius:e.radius/this.config.cellSize,stirVelocity:this.#P(e.velocity),stirStrength:1-Math.exp(-this.config.timeStep/da)}):this.#e.set(0,{stirStrength:0})}setColliders(e,t){this.colliders.update(e,t)}step(e,t){if(t===0||this.#d===0)return;let n=this.#v,[r,i]=this.#O(),o=r!==0||i!==0,s=a(n.origin,[r,0,i]),c=J(this.#x,this.config.gridSize);if(o&&(this.colliders.drift=this.drift),this.#D(),this.#k(t),this.#e.set(0,{particleCount:this.#d,substeps:t,waterDepth:this.waterDepth/this.config.cellSize,unsquashedDepth:this.#E,windowOrigin:this.#v.origin,openSides:this.#v.openSides,previousOrigin:s,previousOpenSides:n.openSides,shift:[r,0,i],gridOffset:[c[0],0,c[1]],seaOffset:J(this.#x,this.config.worldSize)}),this.device.queue.writeBuffer(this.#t,0,this.#e.data),o){let t=e.beginComputePass({label:`drift`});this.#b?.record(t,this.#d),t.end()}this.#A(e);let l=e.beginComputePass({label:`fluid simulation`});this.#v.origin.some((e,t)=>e!==s[t])&&this.sea?.moveWindow(l,this.#d);for(let e=0;e<t;e++)z(l,this.#o,this.#d),z(l,this.#s,this.#a),z(l,this.#c),this.sea?.substep(l),z(l,this.#l,this.#d);this.foam.step(l,this.#d),this.sea?.finish(l),this.findsSurface&&(this.surface.reset(),this.surface.step(l,this.#d)),this.#_=this.findsSurface,l.end()}destroy(){this.particleBuffer.destroy(),this.#r.destroy(),this.#i.destroy(),this.#t.destroy(),this.#n.destroy(),this.colliders.destroy(),this.foam.destroy(),this.surface.destroy(),this.sea?.destroy(),this.#m?.destroy()}#O(){let{cellSize:e}=this.config,t=()=>[this.#y[0]-this.#x[0]*e,this.#y[1]-this.#x[1]*e],n=this.#b?.shiftTowards(t())??[0,0];return this.#x=[this.#x[0]+n[0],this.#x[1]+n[1]],this.#v=oa(this.config,t()),n}#k(e){let{timeStep:t,cellSize:n}=this.config;if(this.#w+=e*t,!this.sea)return;let r=aa(this.#S,this.config,{time:this.#w,corner:this.#T,depth:this.waterDepth,gravity:this.#p*n/t**2});this.device.queue.writeBuffer(this.sea.swells,0,r)}#A(e){this.sortInterval<=0||this.#h-->0||(this.#h=this.sortInterval-1,this.#m??=new ar(this.device,{params:this.#t,particles:this.particleBuffer,format:this.format,cellCount:this.#a}),this.#m.record(e,this.#d),this.#g=!0)}#j(e,t,n){let{size:r,offsets:i,density:a}=this.format,{cellSize:o,maxParticles:s}=this.config,c=this.#T,l=new Uint32Array(t*r/4),u=new Float32Array(l.buffer),d=this.#P(n);for(let n=0;n<t;n++){let t=n*r/4;for(let r=0;r<3;r++){let a=e[n*3+r];u[t+i.position/4+r]=(a-c[r])/o}u.set(d,t+i.velocity/4),l[t+a.offset/4]=a.atRest,l[t+i.id/4]=(this.#f+n)%s}return l}#M(e,t){let{size:n}=this.format,{queue:r}=this.device,i=Math.min(t,this.config.maxParticles-this.#f),a=this.#f*n;r.writeBuffer(this.particleBuffer,a,e.buffer,0,i*n),i<t&&r.writeBuffer(this.particleBuffer,0,e.buffer,i*n)}#N(e,t){let{size:n,offsets:r}=this.format,i=new Uint32Array([this.#f,t,this.config.maxParticles]),a=this.device.createBuffer({label:`incoming particles`,size:i.byteLength+e.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});this.device.queue.writeBuffer(a,0,i),this.device.queue.writeBuffer(a,i.byteLength,e),this.#u??=oe(this.device,`recycle particles`,[`const PARTICLE_WORDS = ${n/4}u;
const ID_WORD = ${r.id/4}u;
`,di]);let o=R(this.device,this.#u,[a,this.particleBuffer]),s=this.device.createCommandEncoder({label:`recycle particles`}),c=s.beginComputePass({label:`recycle particles`});z(c,o,this.#d),c.end(),this.device.queue.submit([s.finish()]),a.destroy()}#P(e){return o(e,this.config.timeStep/this.config.cellSize)}},io=.25;function ao(e,t,n){let r=n=>Math.max(0,Math.floor((e.max[n]-e.min[n])/t+1e-6)),[i,a,o]=[r(0),r(1),r(2)],s=(t,n)=>(e.max[t]-e.min[t])/Math.max(n,1),[c,l]=[s(0,i),s(2,o)],u=new Float32Array(i*a*o*3),d=()=>.5+(n()-.5)*io,f=0;for(let n=0;n<a;n++)for(let r=0;r<o;r++)for(let a=0;a<i;a++)u[f++]=e.min[0]+(a+d())*c,u[f++]=e.min[1]+(n+d())*t,u[f++]=e.min[2]+(r+d())*l;return u}function oo(){let e=document.createElement(`canvas`).getContext(`webgl2`),t=e?.getExtension(`WEBGL_debug_renderer_info`);if(!e||!t)return`Unknown`;let n=String(e.getParameter(t.UNMASKED_RENDERER_WEBGL));return e.getExtension(`WEBGL_lose_context`)?.loseContext(),/^ANGLE \([^,]+, (.+?)(?: \(0x| Direct3D|, |\)$)/.exec(n)?.[1]??n}export{c as C,t as D,a as E,e as O,s as S,o as T,_,st as a,i as b,se as c,D as d,j as f,x as g,w as h,Q as i,d as k,N as l,ee as m,ao as n,le as o,k as p,ro as r,at as s,oo as t,M as u,g as v,n as w,l as x,r as y};