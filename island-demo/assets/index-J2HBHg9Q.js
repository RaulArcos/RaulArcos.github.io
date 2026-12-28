(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var b=class extends Error{code;name=`SolidsError`;constructor(e,t,n){super(t,n),this.code=e}},ee=new WeakMap,D=class{label;#e;#t=null;constructor(e,t,n,r){this.label=t,this.#e=n,ee.get(e)?.push(r().then(e=>{this.#t??=e}))}get handle(){return this.#t??=this.#e()}},he=class{#e;#t=null;constructor(e){this.#e=e}get handle(){return this.#t??=this.#e()}},i=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],a=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],o=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],s=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],c=e=>Math.sqrt(s(e,e)),l=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];function u(e){let t=c(e);if(t===0)throw RangeError(`Cannot normalize a zero-length vector`);return o(e,1/t)}var d=2.5,f=.5,p=[.1,.7],m=1/3,h=4194240,g=9.81;function _(e,t,n=f){if(!(t>0&&t<=1))throw new b(`invalid-option`,`maxFill must be greater than 0 and at most 1`);let[r,i,a]=e.gridSize;return{...e,isLooped:e.isLooped??!1,worldSize:e.worldSize??e.gridSize,isWindowed:e.worldSize!==void 0,particleSpacing:e.cellSize/Math.cbrt(4),maxParticles:Math.min(Math.ceil(r*i*a*4*t),h),stiffness:v(n)**2}}function v(e=f){let[t,n]=p;if(!(e>=t&&e<=n))throw new b(`invalid-option`,`stepMargin must be between ${t} and ${n}`);return e}var y={targetFps:50,minScale:.5},e={sleep:!0,sleepSpeed:.01,activeLists:!0,sortEvery:12,packParticles:!0,cullHidden:!0,stepMargin:f,stepHeight:`tank`,firmness:1,smoothMotion:!0,halfSurface:!1,lightEvery:1,autoResolution:null,focus:void 0,timings:!1},x={quality:e,balanced:{...e,sleepSpeed:.02,stepHeight:`fill`,lightEvery:2},fast:{...e,sleepSpeed:.03,stepHeight:`fill`,stepMargin:.65,halfSurface:!0,lightEvery:3,autoResolution:y}};function S(e={}){let{preset:t=`balanced`,...n}=typeof e==`string`?{preset:e}:e;if(!(t in x))throw new b(`invalid-option`,`Unknown performance preset "${String(t)}"`);let{autoResolution:r,...i}=n,a=Object.fromEntries(Object.entries(i).filter(([,e])=>e!==void 0)),o={...x[t],...a};if(!(o.sortEvery>=0&&o.lightEvery>=1&&o.sleepSpeed>0))throw new b(`invalid-option`,`sortEvery must be at least 0, lightEvery at least 1 and sleepSpeed above 0`);return{...o,sortEvery:Math.round(o.sortEvery),...r!==void 0&&{autoResolution:r?{...y,...r===!0?{}:r}:null}}}var C={f32:{size:4,align:4},u32:{size:4,align:4},vec2f:{size:8,align:8},vec2u:{size:8,align:8},vec3f:{size:12,align:16},vec3u:{size:12,align:16},vec4u:{size:16,align:16},vec4f:{size:16,align:16},mat3x3f:{size:48,align:16},mat4x4f:{size:64,align:16}},w=(e,t)=>Math.ceil(e/t)*t;function t(e,t){let n={},r=[],i=0;for(let[e,a]of Object.entries(t)){let{size:t,align:o}=C[a];i=w(i,o),n[e]=i,r.push(`  ${r.length===0?`@align(16) `:``}${e}: ${a},`),i+=t}return{name:e,fields:t,offsets:n,size:w(i,16),wgsl:`struct ${e} {
${r.join(`
`)}
}
`}}function T({name:e,fields:t},n){return`fn load${e}(index: u32) -> ${e} {
  var item: ${e};
${Object.keys(t).map(e=>`  item.${e} = ${n}[index].${e};
`).join(``)}  return item;
}
`}function te({name:e,fields:t},n){return`fn store${e}(index: u32, item: ${e}) {
${Object.keys(t).map(e=>`  ${n}[index].${e} = item.${e};
`).join(``)}}
`}var E=class{layout;length;data;#e;#t;constructor(e,t=1){this.layout=e,this.length=t,this.data=new ArrayBuffer(e.size*t),this.#e=new Float32Array(this.data),this.#t=new Uint32Array(this.data)}set(e,t){if(e<0||e>=this.length)throw RangeError(`Struct index ${e} is invalid`);for(let n of Object.keys(t)){let r=t[n],i=this.layout.fields[n];if(r===void 0||i===void 0)continue;let a=i===`u32`||i===`vec2u`||i===`vec3u`||i===`vec4u`?this.#t:this.#e,o=(e*this.layout.size+this.layout.offsets[n])/4;typeof r==`number`?a[o]=r:a.set(r,o)}}},n=[[1,0],[.77,.66],[.49,1],[.18,.83],[.03,.2]],ne=({density:e,body:t})=>e!==void 0&&t===void 0,re={sphere:1,box:2,track:6,bucket:7,container:8};function ie(e){let{density:t}=e;if(t===void 0)return null;if(!(t>0))throw new b(`invalid-option`,`density must be greater than 0`);if(e.shape===`sphere`){let n=4/3*t*Math.PI*e.radius**3,r=.4*n*e.radius**2;return{mass:n,inertia:[r,r,r]}}let[n,r,i]=e.size,a=t*n*r*i;return{mass:a,inertia:[a*(r*r+i*i)/12,a*(n*n+i*i)/12,a*(n*n+r*r)/12]}}var ae=`// A particle in 80 bytes instead of 112. Only values that are measured afresh every step go to half
// precision. Those that add up tiny changes, like the strain, would stop changing.

struct StoredParticle {
  // 0-2 position, 3-5 velocity, 6-8 strain, 9-11 shear, 12 looseness, 13 wetness,
  // 14-18 affine and density as halves, 19 material, seed and bond.
  words: array<u32, 20>,
}

fn storedFloat(index: u32, word: u32) -> f32 {
  return bitcast<f32>(particles[index].words[word]);
}

fn storedVector(index: u32, word: u32) -> vec3f {
  return vec3f(
    storedFloat(index, word),
    storedFloat(index, word + 1u),
    storedFloat(index, word + 2u),
  );
}

fn particlePosition(index: u32) -> vec3f { return storedVector(index, 0u); }
fn particleVelocity(index: u32) -> vec3f { return storedVector(index, 3u); }
fn particleDensity(index: u32) -> f32 { return unpack2x16float(particles[index].words[18]).y; }
fn particleWetness(index: u32) -> f32 { return storedFloat(index, 13u); }
fn particleKind(index: u32) -> u32 { return particles[index].words[19] & 0xffffu; }

fn loadParticle(index: u32) -> Particle {
  let a = unpack2x16float(particles[index].words[14]);
  let b = unpack2x16float(particles[index].words[15]);
  let c = unpack2x16float(particles[index].words[16]);
  let d = unpack2x16float(particles[index].words[17]);
  let e = unpack2x16float(particles[index].words[18]);
  var item: Particle;
  item.position = particlePosition(index);
  item.velocity = particleVelocity(index);
  item.strain = storedVector(index, 6u);
  item.shear = storedVector(index, 9u);
  item.looseness = storedFloat(index, 12u);
  item.wetness = storedFloat(index, 13u);
  item.affineX = vec3f(a, b.x);
  item.affineY = vec3f(b.y, c);
  item.affineZ = vec3f(d, e.x);
  item.density = e.y;
  let last = particles[index].words[19];
  item.kind = last & 0xffffu;
  item.bond = f32(last >> 16u) / 65535.0;
  return item;
}
// WRITE
fn storeVector(index: u32, word: u32, value: vec3f) {
  particles[index].words[word] = bitcast<u32>(value.x);
  particles[index].words[word + 1u] = bitcast<u32>(value.y);
  particles[index].words[word + 2u] = bitcast<u32>(value.z);
}

fn storeParticle(index: u32, item: Particle) {
  storeVector(index, 0u, item.position);
  storeVector(index, 3u, item.velocity);
  storeVector(index, 6u, item.strain);
  storeVector(index, 9u, item.shear);
  particles[index].words[12] = bitcast<u32>(item.looseness);
  particles[index].words[13] = bitcast<u32>(item.wetness);
  particles[index].words[14] = pack2x16float(item.affineX.xy);
  particles[index].words[15] = pack2x16float(vec2f(item.affineX.z, item.affineY.x));
  particles[index].words[16] = pack2x16float(item.affineY.yz);
  particles[index].words[17] = pack2x16float(item.affineZ.xy);
  particles[index].words[18] = pack2x16float(vec2f(item.affineZ.z, item.density));
  let bond = u32(round(clamp(item.bond, 0.0, 1.0) * 65535.0));
  particles[index].words[19] = (item.kind & 0xffffu) | (bond << 16u);
}
`,oe=t(`SimulationParams`,{gridSize:`vec3u`,particleCount:`u32`,gravity:`vec3f`,stiffness:`f32`,stirOrigin:`vec3f`,stirRadius:`f32`,stirDirection:`vec3f`,stirStrength:`f32`,stirVelocity:`vec3f`,timeStep:`f32`,cellSize:`f32`,isLooped:`u32`,isFloorRough:`u32`,colliderFriction:`f32`,blockCount:`vec3u`,sleepSpeed:`f32`,settling:`f32`,sleepDelay:`u32`,drying:`f32`,drag:`f32`,erosionSpeed:`f32`,worldSize:`vec3u`,windowOrigin:`vec3u`,previousOrigin:`vec3u`,borrowedShift:`vec3f`}),se=t(`Particle`,{position:`vec3f`,density:`f32`,velocity:`vec3f`,looseness:`f32`,strain:`vec3f`,wetness:`f32`,shear:`vec3f`,bond:`f32`,affineX:`vec3f`,kind:`u32`,affineY:`vec3f`,affineZ:`vec3f`}),ce=t(`Material`,{color:`vec3f`,grainSize:`f32`,density:`f32`,frictionSlope:`f32`,tension:`f32`,dampTension:`f32`,brittleness:`f32`,healing:`f32`,viscosity:`f32`,variation:`f32`,springiness:`f32`}),O=t(`Collider`,{center:`vec3f`,shape:`u32`,extent:`vec3f`,radius:`f32`,velocity:`vec3f`,inverseMass:`f32`,angularVelocity:`vec3f`,rotation:`vec4f`,inverseInertia:`vec3f`,push:`vec3f`,twist:`vec3f`}),le=t(`Attachment`,{offset:`vec3f`,body:`u32`,rotation:`vec4f`,friction:`f32`,belt:`f32`,measured:`u32`,digs:`f32`,moveRate:`f32`,turnRate:`f32`,heldOffset:`vec3f`,heldRotation:`vec4f`,force:`vec3f`,torque:`vec3f`}),ue=t(`Body`,{position:`vec3f`,rotation:`vec4f`,velocity:`vec3f`,spin:`vec3f`,centerOfMass:`vec3f`,inverseMass:`f32`,inverseInertia:`mat3x3f`,push:`vec3f`,twist:`vec3f`,lift:`vec3f`}),de=`${ce.wgsl}const MAX_MATERIALS = 8;
`,fe=`alias StoredParticle = Particle;
fn particlePosition(index: u32) -> vec3f { return particles[index].position; }
fn particleVelocity(index: u32) -> vec3f { return particles[index].velocity; }
fn particleDensity(index: u32) -> f32 { return particles[index].density; }
fn particleWetness(index: u32) -> f32 { return particles[index].wetness; }
fn particleKind(index: u32) -> u32 { return particles[index].kind; }
`;function pe(e,t=!1){let[n,r=``]=ae.split(`// WRITE
`),i=e?n+(t?r:``):fe+T(se,`particles`)+(t?te(se,`particles`):``);return se.wgsl+i}var me=e=>e?80:se.size,r=n.map(([e,t])=>`vec2f(${e}, ${t})`).join(`, `),ge=O.wgsl+T(O,`colliders`)+`const MAX_COLLIDERS = 48;
var<private> BUCKET_PROFILE: array<vec2f, 5> = array(${r});
`,_e=te(O,`colliders`),ve=O.wgsl.replace(`struct Collider`,`struct GrainCollider`),ye=le.wgsl,be=`${ue.wgsl}const MAX_BODIES = 8;
`,xe=t(`Land`,{focus:`vec2f`,reach:`f32`,release:`f32`,blend:`f32`,seaLevel:`f32`,give:`f32`,holdCount:`u32`,capacity:`u32`,nextOrigin:`vec3u`,pavement:`u32`,edgeLine:`f32`,seabedCorner:`vec2f`,seabedFirst:`vec2u`,seabedSize:`vec2u`,seabedPixel:`f32`,surveyPixel:`f32`,surveyCorner:`vec2f`,surveySize:`vec2u`,wetnessLow:`vec4f`,wetnessHigh:`vec4f`}),Se=t(`Hold`,{low:`vec3f`,collider:`u32`,high:`vec3f`}),Ce=`${Se.wgsl}const MAX_HOLDS = 8;
`,we=`// Where cells and blocks of cells are in their buffers.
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
`,Te=`// Lists the blocks of the grid that anything can happen in. Around them is one more layer, which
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
`,Ee=`// Lists the groups of 64 particles, side by side in memory, in which any is awake. Whole groups keep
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
`,et=`// Before the lists are made it decides whether they have to be, and empties them. Afterwards it works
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
`,tt=64;function k(e,t,n,r,i){let a={label:t,layout:`auto`,compute:{module:e.createShaderModule({label:t,code:[oe.wgsl,...n].join(`
`)}),...i&&{constants:i}}},o=new D(e,t,()=>e.createComputePipeline(a),()=>e.createComputePipelineAsync(a));return{pipeline:o,bindings:new he(()=>e.createBindGroup({label:t,layout:o.handle.getBindGroupLayout(0),entries:r.map((e,t)=>({binding:t,resource:`mapAsync`in e?{buffer:e}:e}))}))}}function A(e,t,n=1){nt(e,t,Math.ceil(n/tt))}function nt(e,t,n){e.setPipeline(t.pipeline.handle),e.setBindGroup(0,t.bindings.handle),e.dispatchWorkgroups(n)}function rt(e,t,n,r){e.setPipeline(t.pipeline.handle),e.setBindGroup(0,t.bindings.handle),e.dispatchWorkgroupsIndirect(n,r)}var it=0,at=16,ot=32,st=`struct ActiveWork {
  blockGroups: vec3u,
  blocks: atomic<u32>,
  particleGroups: vec3u,
  particles: atomic<u32>,
}
`,ct=`struct Listing {
  blockGroups: vec3u,
  // 1 when a block fell asleep or woke up.
  changed: atomic<u32>,
  particleGroups: vec3u,
}
`,lt=class{blockList;particleList;#e;listing;#t;#n;#r;#i;constructor(e,t){let{params:n,particles:r,blockStates:i,packed:a,maxParticles:o,blocks:s,constants:c}=t,{STORAGE:l,INDIRECT:u}=GPUBufferUsage,d=(t,n,r)=>e.createBuffer({label:t,size:n,usage:r});this.blockList=d(`active blocks`,s*4,l),this.particleList=d(`active particles`,Math.ceil(o/64)*4,l),this.#e=d(`active work`,ot,l|u),this.listing=d(`listing`,32,l|u);let f=(t,r)=>k(e,`size work`,[st,ct,et],[n,this.#e,this.listing],{isStart:t,isForced:r});this.#t={always:f(1,1),"if changed":f(1,0)},this.#i=f(0,0),this.#n=k(e,`list blocks`,[c,we,st,Te],[n,i,this.blockList,this.#e]),this.#r=k(e,`list particles`,[c,we,pe(a),st,Ee],[n,r,i,this.particleList,this.#e])}update(e,t){A(e,this.#t[t]),rt(e,this.#n,this.listing,it),rt(e,this.#r,this.listing,at),A(e,this.#i)}runBlocks(e,t){rt(e,t,this.#e,it)}runParticles(e,t){rt(e,t,this.#e,at)}destroy(){for(let e of[this.blockList,this.particleList,this.#e,this.listing])e.destroy()}},ut=`// Counts the particles in each cell.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> particles: array<StoredParticle>;
@group(0) @binding(2) var<storage, read_write> counts: array<atomic<u32>>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < params.particleCount) {
    atomicAdd(&counts[sortKey(particlePosition(id.x))], 1u);
  }
}
`,dt=`// Copies every particle to its place in the order of \`sortKey\`. The words are copied as they are, so this works
// for both sizes of particle.

@group(0) @binding(0) var<uniform> params: SimulationParams;
// Position is the first member in both.
@group(0) @binding(1) var<storage, read> source: array<u32>;
@group(0) @binding(2) var<storage, read_write> places: array<atomic<u32>>;
@group(0) @binding(3) var<storage, read_write> sorted: array<u32>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= params.particleCount) {
    return;
  }
  let first = id.x * PARTICLE_WORDS;
  let position = bitcast<vec3f>(vec3u(source[first], source[first + 1u], source[first + 2u]));
  let place = atomicAdd(&places[sortKey(position)], 1u) * PARTICLE_WORDS;
  for (var word = 0u; word < PARTICLE_WORDS; word++) {
    sorted[place + word] = source[first + word];
  }
}
`,ft=`// Prefix sum, going down: adds what came before each run to every number in it.

@group(0) @binding(0) var<storage, read_write> values: array<u32>;
@group(0) @binding(1) var<storage, read> totals: array<u32>;

const RUN = 64u;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < arrayLength(&values)) {
    values[id.x] += totals[id.x / RUN];
  }
}
`,pt=`// Prefix sum, going up: replaces each run of 64 numbers by their running total, without the number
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
`,mt=64,ht=class{#e;#t;#n=[];#r;#i=[];#a=[];#o;#s;constructor(e,t){let{params:n,particles:r,packed:i,blocks:a,constants:o}=t;this.#e=r,this.#s=me(i);let{STORAGE:s,COPY_SRC:c,COPY_DST:l}=GPUBufferUsage;this.#t=e.createBuffer({label:`sorted particles`,size:r.size,usage:s|c});let u=[a*64+2];for(;u.at(-1)>1;)u.push(Math.ceil(u.at(-1)/mt));for(let t of u)this.#n.push(e.createBuffer({label:`cell sums`,size:Math.max(t*4,16),usage:s|l}));this.#r=k(e,`count particles`,[o,pe(i),we,ut],[n,r,this.#n[0]]);for(let t=0;t+1<u.length;t++){let n=[this.#n[t],this.#n[t+1]];this.#i.push({stage:k(e,`sum cells`,[pt],n),items:u[t+1]}),t+2<u.length&&this.#a.unshift({stage:k(e,`spread sums`,[ft],n),items:u[t]})}this.#o=k(e,`place particles`,[o,`const PARTICLE_WORDS = ${this.#s/4}u;
`,we,dt],[n,r,this.#n[0],this.#t])}record(e,t,n){for(let t of this.#n)e.clearBuffer(t);let r=e.beginComputePass({label:`sort particles`,...n});A(r,this.#r,t);for(let{stage:e,items:t}of this.#i)A(r,e,t);for(let{stage:e,items:t}of this.#a)A(r,e,t);A(r,this.#o,t),r.end();let i=t*this.#s;e.copyBufferToBuffer(this.#t,0,this.#e,0,i)}destroy(){this.#t.destroy();for(let e of this.#n)e.destroy()}},gt=[0,0,0,1];function _t(e,t){let n=t*Math.PI/360,[r,i,a]=u(e),o=Math.sin(n);return[r*o,i*o,a*o,Math.cos(n)]}function vt(e,t){let[n,r,i,a]=e,[o,s,c,l]=t;return[a*o+n*l+r*c-i*s,a*s-n*c+r*l+i*o,a*c+n*s-r*o+i*l,a*l-n*o-r*s-i*c]}function j([e,t,n,r],a){let s=[e,t,n],c=o(l(s,a),2);return i(i(a,o(c,r)),l(s,c))}function yt(e,t,n){if(n<=0)return[0,0,0];let[r,i,a,o]=t,[s,c,l,u]=[-e[0],-e[1],-e[2],e[3]],d=o*s+r*u+i*l-a*c,f=o*c-r*l+i*u+a*s,p=o*l+r*c-i*s+a*u,m=o*u-r*s-i*c-a*l,h=Math.hypot(d,f,p);if(h<1e-9)return[0,0,0];let g=2*Math.atan2(h,Math.abs(m))*Math.sign(m||1)/h/n;return[d*g,f*g,p*g]}var bt=[0,0,0],xt=le.size*48,St=ue.size*8,Ct=1e-6,wt=class{attachmentBuffer;bodyBuffer;#e;#t;#n;#r=Array.from({length:48},()=>null);#i=Array.from({length:8},()=>null);#a=[];#o=new WeakMap;#s=!1;#c=!1;#l=!1;#u=0;constructor(e,t){this.#e=e,this.#t=t;let{STORAGE:n,COPY_DST:r,COPY_SRC:i,MAP_READ:a}=GPUBufferUsage,o=n|r|i;this.attachmentBuffer=e.createBuffer({label:`attachments`,size:xt,usage:o}),this.bodyBuffer=e.createBuffer({label:`bodies`,size:St+ue.size*16,usage:o}),this.#n=e.createBuffer({label:`body readback`,size:xt+St,usage:a|r})}get active(){return this.#s}indexOf(e){let t=this.#i.findIndex(t=>t?.body===e);if(t!==-1)return t;let n=this.#a.indexOf(e);return n===-1?-1:8+n}update(e,t){let n=new Map;for(let t of e){if(!t?.body)continue;let e=n.get(t.body);e?e.push(t):n.set(t.body,[t])}this.#i.forEach((e,t)=>{e&&!n.has(e.body)&&(this.#i[t]=null)});for(let[e,t]of n)this.#f(e,t);e.forEach((e,n)=>this.#h(e,n,t)),this.#s=this.#r.some(e=>e!==null),this.#c=!1}reset(){this.#c=!0;for(let e of this.#i)e&&(e.body.position=e.position=e.startPosition,e.body.rotation=e.rotation=e.startRotation,this.#p(e))}get#d(){return this.#s||this.#a.length>0}borrow(e){this.#a=e,e.forEach((e,t)=>{e&&this.#m(8+t,e.position,e.rotation)})}loadOn(e){return this.#o.get(e)}recordRead(e){this.#l||!this.#d||(e.copyBufferToBuffer(this.attachmentBuffer,0,this.#n,0,xt),e.copyBufferToBuffer(this.bodyBuffer,0,this.#n,xt,St))}finishRead(){if(this.#l||!this.#d)return;this.#l=!0;let e=this.#u;this.#n.mapAsync(GPUMapMode.READ).then(()=>{let t=new Float32Array(this.#n.getMappedRange().slice(0));this.#n.unmap(),this.#l=!1,this.#g(t),e===this.#u&&this.#_(t)},()=>void 0)}destroy(){this.attachmentBuffer.destroy(),this.bodyBuffer.destroy(),this.#n.destroy()}#f(e,t){let n=this.indexOf(e);if(n===-1){if((n=this.#i.indexOf(null))===-1)throw new b(`invalid-option`,`At most 8 bodies can be used`);let{position:t,rotation:r=gt}=e,i={body:e,position:t,rotation:r,startPosition:t,startRotation:r};this.#i[n]=i,this.#p(i)}let r=this.#i[n],{position:s,rotation:c=gt,force:l=bt,torque:u=bt}=e;(s!==r.position||c!==r.rotation)&&(r.position=s,r.rotation=c,this.#p(r));let{cellSize:d,timeStep:f}=this.#t,{mass:p,centerOfMass:m,inverseInertia:h}=function(e){let t=e.flatMap(e=>{let t=ie(e);return t?[{...t,part:e}]:[]}),n=t.reduce((e,t)=>e+t.mass,0);if(!(n>0))throw new b(`invalid-option`,`A body needs a collider with a density`);let r=[0,0,0];for(let{part:e,mass:a}of t)r=i(r,o(e.position,a/n));let s=[0,0,0,0,0,0];for(let{part:e,mass:n,inertia:i}of t){let t=e.rotation??gt,o=[j(t,[1,0,0]),j(t,[0,1,0]),j(t,[0,0,1])],[c,l,u]=a(e.position,r),d=[l*l+u*u,c*c+u*u,c*c+l*l,-c*l,-c*u,-l*u],f=(e,t)=>i[0]*o[0][e]*o[0][t]+i[1]*o[1][e]*o[1][t]+i[2]*o[2][e]*o[2][t];s[0]+=f(0,0)+n*d[0],s[1]+=f(1,1)+n*d[1],s[2]+=f(2,2)+n*d[2],s[3]+=f(0,1)+n*d[3],s[4]+=f(0,2)+n*d[4],s[5]+=f(1,2)+n*d[5]}let[c,l,u,d,f,p]=s,m=l*u-p*p,h=f*p-d*u,g=d*p-f*l,_=c*m+d*h+f*g,v=(c*u-f*f)/_,y=(d*f-c*p)/_,x=(c*l-d*d)/_;return{mass:n,centerOfMass:r,inverseInertia:[[m/_,h/_,g/_],[h/_,v,y],[g/_,y,x]]}}(t),g=this.#y(),_=f**2/(g*d),v=new E(ue);v.set(0,{centerOfMass:o(m,1/d),inverseMass:g/p,inverseInertia:h.flatMap(e=>[...o(e,g*d**2),0]),push:o(l,_),twist:o(u,_/d)});let{offsets:y,size:x}=ue,S=y.centerOfMass;this.#v(this.bodyBuffer,n*x+S,v.data,S,x-S)}#p(e){this.#u++,this.#m(this.#i.indexOf(e),e.position,e.rotation)}#m(e,t,n=gt){let{cellSize:r,tankOrigin:i}=this.#t,s=new E(ue);s.set(0,{position:o(a(t,i),1/r),rotation:n});let{offsets:c,size:l}=ue;this.#v(this.bodyBuffer,e*l,s.data,0,c.centerOfMass)}#h(e,t,n){let{size:r,offsets:i}=le,s=e&&!ne(e)&&Tt(e)?e:null,l=this.#r[t]??null;if(!s){l&&this.#v(this.attachmentBuffer,t*r,new ArrayBuffer(r)),this.#r[t]=null;return}let{position:u,rotation:d=gt,body:f,belt:p=0,friction:m,measureLoad:h,digs:g=0}=s,_=l?.collider!==s||this.#c;(_||!l)&&(l={collider:s,position:u,rotation:d},this.#r[t]=l);let{cellSize:v,timeStep:y}=this.#t,b=n>0?y/n:0,x=yt(l.rotation,d,1),S=new E(le),C=o(u,1/v);S.set(0,{offset:C,body:f?this.indexOf(f)+1:0,rotation:d,friction:m===void 0?0:Math.max(m,Ct),belt:p*y/v,measured:f||h?1:0,digs:Math.min(Math.max(g,0),1),moveRate:c(a(u,l.position))/v*b,turnRate:c(x)*b,heldOffset:C,heldRotation:d}),l.position=u,l.rotation=d;let w=_?r:i.heldOffset;this.#v(this.attachmentBuffer,t*r,S.data,0,w)}#g(e){let{cellSize:t,timeStep:n}=this.#t,{offsets:r,size:i}=le,a=this.#y()*t/n**2,s=n=>{let s=(t,r)=>o(Et(e,(n*i+t)/4),r);return{force:s(r.force,a),torque:s(r.torque,a*t)}};this.#r.forEach((e,t)=>{e&&(e.collider.load=s(t))}),this.#a.forEach((e,t)=>{e&&this.#o.set(e,s(32+t))})}#_(e){let{cellSize:t,tankOrigin:n}=this.#t,{offsets:r,size:i}=ue;this.#i.forEach((a,s)=>{if(!a||a.body.position!==a.position)return;let c=(xt+s*i)/4,[l,u,d]=o(Et(e,c+r.position/4),t),f=c+r.rotation/4;a.body.position=a.position=[l+n[0],u+n[1],d+n[2]],a.body.rotation=a.rotation=[e[f],e[f+1],e[f+2],e[f+3]]})}#v(e,t,n,r=0,i=n.byteLength){this.#e.queue.writeBuffer(e,t,n,r,i)}#y(){return 1e3*this.#t.cellSize**3/4}},Tt=({body:e,belt:t,friction:n,measureLoad:r})=>e!==void 0||t!==void 0||n!==void 0||r===!0,Et=(e,t)=>[e[t],e[t+1],e[t+2]],en=1e3,tn=[0,0,0],nn=class{capacity;buffer;bodies;#e;#t;#n;#r;#i=!1;#a=new Set;constructor(e,t,n=48){this.capacity=n,this.#e=e,this.#r=Array.from({length:n},()=>null),this.#t=t,this.bodies=new wt(e,t);let r=O.size*48,{STORAGE:i,COPY_DST:a,COPY_SRC:o,MAP_READ:s}=GPUBufferUsage;this.buffer=e.createBuffer({label:`colliders`,size:r,usage:i|a|o}),this.#n=e.createBuffer({label:`collider readback`,size:r,usage:s|a})}get slots(){return this.#r.map(e=>e?.collider??null)}update(e,t){let n=new Set(e);this.#r.forEach((e,t)=>{e&&!n.has(e.collider)&&(this.#r[t]=null,this.#e.queue.writeBuffer(this.buffer,t*O.size,an))});let r=new Set(this.#r.map(e=>e?.collider));for(let e of n){if(r.has(e))continue;let t=this.#r.indexOf(null);if(t===-1)break;let{position:n,rotation:i=gt}=e;this.#r[t]={collider:e,position:n,rotation:i,startPosition:n,startRotation:i,force:e.force??tn,torque:e.torque??tn,moving:!1},this.#u(t,[0,0,0],[0,0,0])}this.#r.forEach((e,n)=>{e&&(this.#o(e,n,t),this.#s(e,n))}),this.bodies.update(this.slots,t)}reset(){this.bodies.reset(),this.#r.forEach((e,t)=>{e&&ne(e.collider)&&(e.collider.position=e.position=e.startPosition,e.collider.rotation=e.rotation=e.startRotation,this.#u(t,[0,0,0],[0,0,0]))})}recordRead(e){this.bodies.recordRead(e),this.#i||e.copyBufferToBuffer(this.buffer,0,this.#n,0)}finishRead(){this.bodies.finishRead(),this.#i||!this.#r.some(e=>e&&ne(e.collider))||(this.#i=!0,this.#a.clear(),this.#n.mapAsync(GPUMapMode.READ).then(()=>{let e=new Float32Array(this.#n.getMappedRange().slice(0));this.#n.unmap(),this.#i=!1,this.#d(e)},()=>void 0))}destroy(){this.bodies.destroy(),this.buffer.destroy(),this.#n.destroy()}#o(e,t,n){if(e.collider.body)return;let{position:r,rotation:i=gt,density:s}=e.collider,c=r!==e.position||i!==e.rotation;if(!c&&!e.moving)return;let l=s===void 0&&c&&n>0,u=l?o(a(r,e.position),1/n):[0,0,0],d=l?yt(e.rotation,i,n):[0,0,0];e.position=r,e.rotation=i,e.moving=l,this.#u(t,u,d)}#s(e,t){let{force:n=tn,torque:r=tn}=e.collider;if(n===e.force&&r===e.torque)return;e.force=n,e.torque=r;let{offsets:i,size:a}=O,o=new E(O);o.set(0,this.#c(e)),this.#e.queue.writeBuffer(this.buffer,t*a+i.push,o.data,i.push,a-i.push)}#c({force:e,torque:t}){let{cellSize:n,timeStep:r}=this.#t,i=r**2/(this.#l()*n);return{push:o(e,i),twist:o(t,i/n)}}#l(){return en*this.#t.cellSize**3/4}#u(e,t,n){let r=this.#r[e];if(!r)return;this.#a.add(e);let{collider:i}=r,{position:s,rotation:l}=rn(r),{cellSize:u,timeStep:d,tankOrigin:f}=this.#t,p=o(function(e){if(e.shape===`sphere`)return[e.radius,e.radius,e.radius];let[t,n,r]=e.size;return[t/2,n/2,r/2]}(i),1/u),m=ne(i)?ie(i):null,h=this.#l(),g=e=>h*u**2/e,_=new E(O);_.set(0,{center:o(a(s,f),1/u),shape:function(e){return re[e.shape]}(i),extent:p,radius:function(e,t){return c(t)+(e.shape===`bucket`?1.7:0)}(i,p),velocity:o(t,d/u),inverseMass:m?h/m.mass:0,angularVelocity:o(n,d),rotation:l,inverseInertia:m?m.inertia.map(g):tn,...this.#c(r)}),this.#e.queue.writeBuffer(this.buffer,e*O.size,_.data)}#d(e){let{cellSize:t,tankOrigin:n}=this.#t,{offsets:r,size:i}=O;this.#r.forEach((a,o)=>{if(this.#a.has(o)||!a||!ne(a.collider)||a.collider.position!==a.position)return;let s=o*i/4,c=t=>e[s+t/4],{center:l,rotation:u}=r;a.collider.position=a.position=[c(l)*t+n[0],c(l+4)*t+n[1],c(l+8)*t+n[2]],a.collider.rotation=a.rotation=[c(u),c(u+4),c(u+8),c(u+12)]})}};function rn({collider:e,position:t,rotation:n}){let{body:r}=e;if(!r)return{position:t,rotation:n};let a=r.rotation??gt;return{position:i(r.position,j(a,t)),rotation:vt(a,n)}}var an=new ArrayBuffer(O.size),on=`// Shapes of the solids. Used by the solver to push grains and by the renderer to draw them.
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
`,sn=`// Tells the water where there is land now. Hollows that the sea does not get to count as land.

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
`,cn=`// Boxes that travel with a machine: a bucket, a bed or the hold of a ship. What is in them belongs to the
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
`,ln=`// The ground of a whole world: one column for every column of cells. Near the machine at work, its loose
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
`,un=`fn landIndex(column: vec2u) -> u32 {
  return column.x + params.worldSize.x * column.y;
}
`,dn=`// Survey, part 2: how high the grains reach in every column. Firm ground next to them counts as if it was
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
`,fn=`// Survey, part 4: grains of firm ground are not needed any more. Sorting moves them to the end of the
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
`,pn=`// Survey, part 5: fills ground that has just become loose with grains, already under the strain that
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
`,mn=`// Survey, part 3: writes down what changed, and decides which ground is loose from now on.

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

  if (height >= area.seaLevel - 1.0) {
    state &= ~WET;
  } else {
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
`,hn=`// Fills in the whole world from a coarse survey, at the start and after a restart.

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
  let isSea = height < area.seaLevel - 1.0 && !isDry;
  let index = landIndex(column);
  // Never below its bed, however that was rounded.
  land[index].height = max(height, f32(layers) * BED_STEP);
  land[index].layers = layers | (soil << 16u) | (soil << 20u) | (cover << 24u);
  let gap = (pavement - PAVEMENT_RANGE.x) / (PAVEMENT_RANGE.y - PAVEMENT_RANGE.x);
  land[index].state = ((look >> 8u) & 0xffu) | select(0u, WET, isSea) |
    (u32(round(clamp(gap, 0.0, 1.0) * 255.0)) << 24u);
}
`,gn=`// Notes in which columns grains are moving, and where wheels and belts press on the ground. One invocation for each column of blocks.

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
`,_n=`// Survey, part 1: adds up the grains of every column of the grid.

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
`,vn=12,yn=4,bn=40,xn=3,Sn=class{device;config;options;sources;columns;cover;settings;#e=new E(xe);#t=new E(Se,8);#n;#r;#i;#a;#o;#s;#c;#l=[0,0];#u=!0;#d;#f=`free`;#p=0;constructor(e,t,n,r){this.device=e,this.config=t,this.options=n,this.sources=r;let{worldSize:i,gridSize:a,cellSize:o}=t,{params:s,particles:c,colliders:l,seabed:u,constants:d,packed:f}=r,{STORAGE:p,UNIFORM:m,COPY_DST:h,COPY_SRC:g}=GPUBufferUsage,_=(t,n,r)=>e.createBuffer({label:t,size:n,usage:r}),v=a[0]*a[2];this.columns=_(`land`,i[0]*i[2]*vn,p|g),this.cover=_(`cover`,v*8,p|g),this.settings=_(`land settings`,xe.size,m|h),this.#n=_(`holds`,this.#t.data.byteLength,m|h),this.#i=_(`land sums`,v*bn,p|h),this.#a=_(`grain count`,4,p|h|g),this.#d=_(`grain tally`,4,GPUBufferUsage.MAP_READ|h),this.#o=_(`measured land`,v*8,p),this.#r=this.#h();let y=[...n.wetness,...Array(8).fill(0)];this.#e.set(0,{reach:n.reach/o,release:n.reach/o+xn*4,blend:n.blend/o,seaLevel:n.seaLevel/o,give:n.give/o,capacity:r.capacity,pavement:n.pavement,edgeLine:n.edgeLine,wetnessLow:y.slice(0,4),wetnessHigh:y.slice(4,8)});let{settings:b,columns:x,cover:S}=this,[C,w,ee,T]=[this.#i,this.#a,this.#o,this.#n],te=[d,we,xe.wgsl,ln,un],E=[ge,on,Ce,cn],D=(t,n,r)=>k(e,t,[...te,...n],r);this.#s={start:D(`survey land`,[hn],[s,b,this.#r,x]),touch:D(`touch land`,[ge,on,gn],[s,r.restlessness,x,l]),weigh:D(`weigh land`,[pe(f),...E,_n],[s,b,T,c,x,l,C]),measure:D(`measure land`,[dn],[s,x,C,ee]),settle:D(`settle land`,[mn],[s,b,C,ee,x,r.ground,S,r.grid,r.waterGrid,r.restlessness]),remove:D(`remove grains`,[pe(f,!0),...E,fn],[s,b,T,c,x,l,w]),seed:D(`seed grains`,[pe(f,!0),de,pn],[s,b,r.materials,c,x,w])},this.#c=u?D(`draw seabed`,[sn],[s,b,x,u.texture.createView()]):null}get isNew(){return this.#u}get grainCount(){return this.#p}get countBuffer(){return this.#a}update(e,t){this.#f===`copied`&&this.#m();let{cellSize:n,tankOrigin:r}=this.config;t.slice(0,8).forEach(({collider:e,min:t,max:r},i)=>{let a=e=>e.map(e=>e/n);this.#t.set(i,{collider:e,low:a(t),high:a(r)})}),this.device.queue.writeBuffer(this.#n,0,this.#t.data),this.#e.set(0,{focus:[(e[0]-r[0])/n,(e[1]-r[2])/n],holdCount:Math.min(t.length,8)}),this.device.queue.writeBuffer(this.settings,0,this.#e.data)}prepare(e){let{cellSize:t,tankOrigin:n,gridSize:r}=this.config,{seabed:i}=this.sources;if(this.#e.set(0,{nextOrigin:e}),i){let{corner:a,pixel:o,texture:s}=i,c=[a[0]-n[0],a[1]-n[2]],l=(n,i)=>{let a=[e[n*2],e[n*2]+r[n*2]],s=e=>(e*t-c[n])/o,l=Math.min(Math.max(Math.floor(s(a[0])),0),i);return[l,Math.min(Math.max(Math.ceil(s(a[1])),l),i)-l]},[u,d]=[l(0,s.width),l(1,s.height)];this.#l=[u[1],d[1]],this.#e.set(0,{seabedCorner:[c[0]/t,c[1]/t],seabedPixel:o/t,seabedFirst:[u[0],d[0]],seabedSize:this.#l})}this.device.queue.writeBuffer(this.settings,0,this.#e.data)}survey(e){let{worldSize:t,gridSize:n,isWindowed:r}=this.config;e.clearBuffer(this.#i),e.clearBuffer(this.#a),this.#u&&e.clearBuffer(this.sources.particles);let i=n[0]*n[2],a=e.beginComputePass({label:`survey`});this.#u&&=(a.setPipeline(this.#s.start.pipeline.handle),a.setBindGroup(0,this.#s.start.bindings.handle),a.dispatchWorkgroups(Math.ceil(t[0]/8),Math.ceil(t[2]/8)),!1),A(a,this.#s.touch,i/16),A(a,this.#s.weigh,this.sources.capacity),A(a,this.#s.measure,i),A(a,this.#s.settle,i),A(a,this.#s.remove,this.sources.capacity),this.#c&&r&&this.#l[0]*this.#l[1]>0&&(a.setPipeline(this.#c.pipeline.handle),a.setBindGroup(0,this.#c.bindings.handle),a.dispatchWorkgroups(...this.#l.map(e=>Math.ceil(e/8))),this.sources.seabed.changed()),a.end()}seed(e){let t=e.beginComputePass({label:`seed grains`});A(t,this.#s.seed,this.config.gridSize[0]*this.config.gridSize[2]),t.end(),this.#f===`free`&&(e.copyBufferToBuffer(this.#a,0,this.#d,0,4),this.#f=`copied`)}reset(){this.#u=!0}destroy(){for(let e of[this.columns,this.cover,this.settings,this.#n,this.#r,this.#i,this.#a,this.#o,this.#d])e.destroy()}async#m(){this.#f=`reading`;try{await this.#d.mapAsync(GPUMapMode.READ)}catch{return}let[e=0]=new Uint32Array(this.#d.getMappedRange());this.#p=Math.min(e,this.sources.capacity),this.#d.unmap(),this.#f=`free`}#h(){let{worldSize:e,tankOrigin:t,cellSize:n}=this.config,{resolution:r,pointAt:i}=this.options,[a,o]=[0,2].map(t=>Math.ceil(e[t]*n/r)+1),s=new Float32Array(a*o*yn),c=new Uint32Array(s.buffer);for(let e=0;e<o;e++)for(let o=0;o<a;o++){let l=i(t[0]+o*r,t[2]+e*r),u=(e*a+o)*yn;s[u]=l.height/n,s[u+1]=l.bed/n,s[u+2]=l.pavement,c[u+3]=l.material|l.cover<<4|Math.round(l.exposure*255)<<8|!!l.isDry<<16}this.#e.set(0,{surveyCorner:[0,0],surveyPixel:r/n,surveySize:[a,o]});let l=this.device.createBuffer({label:`land survey`,size:s.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return this.device.queue.writeBuffer(l,0,s),l}};function Cn(e){let t=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e)?.[1];if(!t)throw new b(`invalid-option`,`"${e}" is not a #rgb or #rrggbb color`);let n=t.length===3?t.replace(/./g,`$&$&`):t,r=e=>{let t=parseInt(n.slice(e,e+2),16)/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4};return[r(0),r(2),r(4)]}var wn={sand:{density:1600,friction:34,cohesion:0,dampCohesion:900,brittleness:12,healing:.5,viscosity:0,springiness:0,wetness:0,color:`#d9b77e`,variation:.3,grainSize:.004},dampSand:{density:1750,friction:36,cohesion:300,dampCohesion:900,brittleness:8,healing:1,viscosity:0,springiness:0,wetness:.35,color:`#d9b77e`,variation:.26,grainSize:.004},gravel:{density:1700,friction:42,cohesion:0,dampCohesion:0,brittleness:20,healing:0,viscosity:0,springiness:0,wetness:0,color:`#8d8a85`,variation:.6,grainSize:.014},dirt:{density:1350,friction:33,cohesion:350,dampCohesion:1100,brittleness:6,healing:.5,viscosity:0,springiness:0,wetness:.1,color:`#6f4e34`,variation:.5,grainSize:.007},clay:{density:1800,friction:18,cohesion:2500,dampCohesion:1500,brittleness:.8,healing:3,viscosity:.002,springiness:0,wetness:.25,color:`#b56f4a`,variation:.1,grainSize:.005},mud:{density:1700,friction:6,cohesion:60,dampCohesion:60,brittleness:0,healing:5,viscosity:.008,springiness:0,wetness:.8,color:`#7d6148`,variation:.12,grainSize:.005},snow:{density:350,friction:32,cohesion:450,dampCohesion:700,brittleness:3,healing:2,viscosity:0,springiness:0,wetness:0,color:`#cfd6de`,variation:.07,grainSize:.004}},Tn=1e3,En=.4,er=.1,tr=`// WGSL has no floating point atomics, so particles add to the grid in fixed point.\r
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
`,nr=`// Speed of a belt that runs around a solid, like the track of a digger, where its surface faces
// \`normal\`. Forwards means that the solid drives towards its own x axis.
fn beltVelocity(speed: f32, rotation: vec4f, normal: vec3f) -> vec3f {
  return -speed * cross(rotate(rotation, vec3f(0.0, 0.0, 1.0)), normal);
}
`,rr=`// Copies the solids of the water engine to where the grains look for theirs. Runs before each substep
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
`,ir=`// Water and grains push each other. Runs between the grid update and the particle update of both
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
`,ar=`// After the window moved: what is stored for the blocks that it left behind is not about the ones that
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
`,or=`// Sleep, part 1: blocks calm down by themselves, and anything that pushes them wakes them up.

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
`,sr=`// Step 4 of 4: particles read the new velocity back from the grid, move, and yield where the load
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

struct ThinWall {
  collider: u32,
  // Away from the wall, on the side of the grain.
  normal: vec3f,
}

// The nearest bucket or container, or MAX_COLLIDERS for none.
fn wallAt(position: vec3f) -> ThinWall {
  var wall = ThinWall(MAX_COLLIDERS, vec3f(0.0));
  var nearest = WALL_REACH;
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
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
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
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
`,cr=`// Quadratic B-spline kernel over the 3x3x3 nodes around a particle. Nodes sit at cell centres.\r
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
`,lr=`// Step 3b of 4: machines made of several solids. All forces on the parts add up on the body. It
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

// Motion of the body, at its centre of mass.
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

// Holds a body in place while the window is elsewhere.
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
  if (bodies[body].inverseMass > 0.0) {
    if (isBodyCovered(bodies[body].position)) {
      moveBody(body);
    } else {
      freezeBody(body);
    }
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
`,ur=`// Step 3 of 4: loose solids react to the grains, fall, turn and bounce off the tank.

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
`,dr=`// Step 1 of 4: every particle adds its mass, momentum and internal forces to nearby grid nodes.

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

// Particles that are next to each other in memory mostly share a block. They add up what they give
// to the nodes around it in here first, since many of them writing to the same place in a buffer
// have to wait for each other.
override usesTile: bool = false;
const TILE = BLOCK_SIZE + 2u;
const TILE_NODES = TILE * TILE * TILE;
var<workgroup> tile: array<array<atomic<i32>, 4>, TILE_NODES>;
var<workgroup> tileBlock: vec3u;

@compute @workgroup_size(64)
fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) local: u32) {
  var first = group.x;
  if (usesList) {
    first = activeGroups[first];
  }
  first *= 64u;
  if (!usesTile) {
    scatter(first + local, vec3u(0u));
    return;
  }
  if (local == 0u) {
    let middle = min(first + 32u, params.particleCount - 1u);
    tileBlock = cellAt(particlePosition(middle)) / BLOCK_SIZE;
  }
  let block = workgroupUniformLoad(&tileBlock);
  scatter(first + local, block);
  workgroupBarrier();
  for (var i = local; i < TILE_NODES; i += 64u) {
    let mass = atomicLoad(&tile[i][3]);
    if (mass == 0) {
      continue;
    }
    let place = vec3u(i % TILE, (i / TILE) % TILE, i / (TILE * TILE));
    let node = nodeAt(vec3i(block * BLOCK_SIZE + place) - 1).index;
    atomicAdd(&accumulator[node].momentumX, atomicLoad(&tile[i][0]));
    atomicAdd(&accumulator[node].momentumY, atomicLoad(&tile[i][1]));
    atomicAdd(&accumulator[node].momentumZ, atomicLoad(&tile[i][2]));
    atomicAdd(&accumulator[node].mass, mass);
  }
}

fn scatter(index: u32, block: vec3u) {
  if (index >= params.particleCount) {
    return;
  }
  let cell = cellAt(particlePosition(index));
  let state = blockStates[blockOf(cell)];
  if (state == ASLEEP || !isCovered(cell)) {
    return;
  }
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
  let inTile = usesTile && all(cell / BLOCK_SIZE == block);
  let corner = kernel.base - vec3i(block * BLOCK_SIZE) + 1;
  for (var z = 0; z < 3; z++) {
    for (var y = 0; y < 3; y++) {
      for (var x = 0; x < 3; x++) {
        let mass = material.density * kernel.weights[x].x * kernel.weights[y].y * kernel.weights[z].z;
        let toNode = vec3f(vec3i(x, y, z) - 1) - kernel.fraction;
        let node = nodeAt(kernel.base + vec3i(x, y, z));
        let momentum = mass * node.mirror * (velocity + affineMomentum * toNode);
        if (inTile) {
          let place = vec3u(corner + vec3i(x, y, z));
          let i = place.x + TILE * (place.y + TILE * place.z);
          atomicAdd(&tile[i][0], toFixed(momentum.x));
          atomicAdd(&tile[i][1], toFixed(momentum.y));
          atomicAdd(&tile[i][2], toFixed(momentum.z));
          atomicAdd(&tile[i][3], toFixed(mass));
          continue;
        }
        atomicAdd(&accumulator[node.index].momentumX, toFixed(momentum.x));
        atomicAdd(&accumulator[node.index].momentumY, toFixed(momentum.y));
        atomicAdd(&accumulator[node.index].momentumZ, toFixed(momentum.z));
        atomicAdd(&accumulator[node.index].mass, toFixed(mass));
      }
    }
  }
}
`,fr=`// What the grains did to each loose solid during a substep, in fixed point.\r
//\r
// Torque is divided by the solid's radius, so it stays in the same range as the force.\r
const REACTION_SCALE = 16384.0;\r
\r
struct Reaction {\r
  force: array<atomic<i32>, 3>,\r
  torque: array<atomic<i32>, 3>,\r
}\r
`,pr=`// Hands what the grains did to the solids of the water engine over to that engine, which moves them.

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
`,mr=`// Sleep, part 2: blocks next to a restless one stay awake, and those around them keep pushing.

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
`,hr=`// Reading what the grains did to a solid also empties it for the next substep.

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
`,gr=`// Blocks between a stored block and the nearest side of a window that starts at \`origin\`, or -1 when
// the window does not cover the block of the tank that is stored there now.
fn blocksToEdge(stored: vec3u, origin: vec3u) -> i32 {
  let block = vec3i(cellStoredAt(stored * BLOCK_SIZE) / BLOCK_SIZE);
  let place = block.xz - vec2i(origin.xz / BLOCK_SIZE);
  let toEdge = min(place, vec2i(params.blockCount.xz) - 1 - place);
  return max(min(toEdge.x, toEdge.y), -1);
}
`,_r=`// Step 2 of 4: turn accumulated momentum into velocity, then apply gravity, stirring and solids.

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
`,vr={nothing:0,itself:65535},yr=16,br=16,xr=24,Sr=16384,Cr=.02,wr=4,Tr=.5,Er=.4,ei=.02,ti=0x80000000,ni=268435456,ri=0xfffffff,ii=.08,ai=.3,oi=64,si=2,ci=15360,li=class{device;config;particleBuffer;paramsBuffer;materialBuffer;groundBuffer;colliders;colliderBuffer;packed;hasGround;constantsWgsl;cellCount;blockTotal;materials;#e=new E(oe);#t=[];#n;#r;#i;#a;#o;#s;#c=!0;#l;#u;land;#d;#f;#p=null;#m;#h;#g=[0,0,0];#_=!1;#v=[0,0,0];#y=0;#b=[0,0];#x=!0;#S=[];#C=0;#w=0;#T=0;#E=[0,0,0];#D=[];#O=1;constructor(e,t,n){this.device=e,this.config=t;let{gridSize:r,maxParticles:i,cellSize:a,timeStep:o}=t,{shared:s,land:c}=n;if(c&&!s)throw new b(`invalid-option`,`Living ground needs water`);this.materials=n.materials,this.packed=n.packParticles??!0,this.hasGround=n.ground!==void 0||c!==void 0,this.#o=n.sleep??!0,this.#l=n.sortEvery??12,c&&this.#l<1&&(this.#l=12),this.cellCount=r[0]*r[1]*r[2],this.#i=r.map(e=>Math.ceil(e/4));let l=this.#i[0]*this.#i[1]*this.#i[2];this.blockTotal=l,this.#m=n.ground,this.#h=new Float32Array(r[0]*r[2]*2);let{STORAGE:u,UNIFORM:d,COPY_DST:f,COPY_SRC:p}=GPUBufferUsage,h=(t,n,r)=>{let i=e.createBuffer({label:t,size:n,usage:r});return this.#t.push(i),i};this.particleBuffer=h(`grains`,i*me(this.packed),u|f|p);let g=this.cellCount,_=h(`grain accumulator`,g*yr,u),v=h(`grain grid`,g*br,u|f),y=h(`moisture`,g*4,u);this.paramsBuffer=h(`grain params`,oe.size,d|f),this.#d=h(`next grain params`,oe.size,p|f),this.materialBuffer=h(`materials`,ce.size*8,d|f),this.groundBuffer=h(`ground`,r[0]*r[2]*8,u|f),this.#n=h(`restlessness`,l*4,u|f),this.#r=h(`block states`,l*4,u|f|p),e.queue.writeBuffer(this.#r,0,new Uint32Array(l).fill(si));let x=s?32:48;this.colliders=new nn(e,t,x),this.colliderBuffer=this.colliders.buffer;let{attachmentBuffer:S,bodyBuffer:C}=this.colliders.bodies,w=h(`grain reactions`,48*xr,u);this.#a=Math.max(Math.round(Er/(o*wr)),2);let ee=n.dryingTime??60,T=Math.max(n.seepage??.003,1e-6),te=n.stepsPerWaterStep??1;this.#e.set(0,{gridSize:r,worldSize:t.worldSize,stiffness:t.stiffness,timeStep:o,cellSize:a,isLooped:+!!t.isLooped,isFloorRough:n.floor===`smooth`?0:1,colliderFriction:n.colliderFriction??.5,blockCount:this.#i,sleepSpeed:(n.sleepSpeed??ei)*o/a,settling:1-Math.exp(-o/ii),sleepDelay:this.#a,drying:Number.isFinite(ee)?1-Math.exp(-o/Math.max(ee,.01)):0,drag:9.81/T*o,erosionSpeed:(n.erosionSpeed??.25)*o*te/a}),this.#k(),this.#A(),this.constantsWgsl=[`const PARTICLES_PER_CELL = 4.0;`,`const SHEAR_SHARE = ${m};`,`const BLOCK_SIZE = 4u;
`,`const TOUCHED = 0x${ti.toString(16)}u;`,`const ENTERING = 0x${ni.toString(16)}u;`,`const RESTLESS = 0x${ri.toString(16)}u;`,`const WINDOWED = ${t.isWindowed};`,`const LIVING = ${c!==void 0};`,`const BODY_GROUND = ${+!!c}u;
`].join(`
`),this.#s=this.#o&&(n.activeLists??!0)?new lt(e,{params:this.paramsBuffer,particles:this.particleBuffer,blockStates:this.#r,packed:this.packed,maxParticles:i,blocks:l,constants:this.constantsWgsl}):null,this.land=c&&s?new Sn(e,t,c,{params:this.paramsBuffer,particles:this.particleBuffer,materials:this.materialBuffer,colliders:this.colliderBuffer,restlessness:this.#n,grid:v,waterGrid:s.gridBuffer,ground:this.groundBuffer,packed:this.packed,capacity:i,constants:this.constantsWgsl,seabed:n.seabed??null}):null,c&&(this.#C=i);let E=+!!this.#s,D=this.#s?null:h(`no list`,32,u),ne=this.#s?.blockList??D,re=this.#s?.particleList??D,ie=this.#s?.listing??D,ae=[this.constantsWgsl,we],se=[ge,on],{paramsBuffer:O,particleBuffer:ue,colliderBuffer:fe,groundBuffer:he,materialBuffer:xe}=this;this.#f={particlesToGrid:k(e,`grains to grid`,[...ae,pe(this.packed),de,cr,tr,dr],[O,ue,_,this.#r,xe,re],{usesList:E,usesTile:+(this.#l>0)}),updateGrid:k(e,`update grain grid`,[...ae,...se,ye,nr,tr,fr,_r],[O,_,v,fe,w,this.#r,he,S,ne],{usesList:E}),moveColliders:k(e,`move colliders`,[...ae,...se,_e,fr,hr,ur],[O,fe,w],{ownSlots:x}),moveBodies:k(e,`move bodies`,[...ae,...se,ye,be,nr,fr,hr,lr],[O,fe,w,S,C,this.land?.cover??he,he]),coupling:s?function(e,t,n,r){let{base:i,params:a,grid:o,moisture:s,blockStates:c,restlessness:l,ground:u}=r,{activeBlocks:d,roles:f,colliders:p,bodies:m,turn:h,reactions:g,attachments:_,timeStep:v}=r,y=`const FIRST_BORROWED = 32u;
`,b=r=>k(e,`couple water`,[...i,ir],[a,t.gridBuffer,o,s,c,l,u,d],{steps:n,isLast:r});return{borrowColliders:k(e,`borrow colliders`,[t.colliderWgsl,ve,be,y,`const ROLE_SAME = ${vr.itself}u;
`,rr],[t.colliderBuffer,f,p,m,h,a],{steps:n}),coupleAwake:b(0),coupleAll:b(1),returnReactions:k(e,`return reactions`,[`const MAX_COLLIDERS = 16;
`,t.reactionWgsl,y,`const GRAIN_REACTION_SCALE = ${Sr}.0;
`,le.wgsl,pr],[g,t.reactionBuffer,_],{steps:n,loadShare:Math.min(v/Tr,1)})}}(e,s,te,{base:ae,params:O,grid:v,moisture:y,blockStates:this.#r,restlessness:this.#n,ground:he,activeBlocks:ne,roles:this.#p=h(`roles`,64,u|f),colliders:fe,bodies:C,turn:h(`turn`,4,u),reactions:w,attachments:S,timeStep:o}):null,gridToParticles:k(e,`grid to grains`,[...ae,...se,pe(this.packed,!0),de,cr,sr],[O,ue,v,fe,this.#r,he,y,xe,this.#n,re],{usesList:E}),disturbBlocks:k(e,`disturb blocks`,[...ae,...se,ye,or],[O,this.#n,fe,S,v]),sleepBlocks:k(e,`sleep blocks`,[...ae,gr,ct,mr],[O,this.#n,this.#r,ie]),enterBlocks:k(e,`enter blocks`,[...ae,gr,ar],[O,this.#n,v,y])},this.#u=this.#l>0?new ht(e,{params:O,particles:ue,packed:this.packed,blocks:l,constants:this.constantsWgsl}):null,this.wake()}get particleCount(){return this.#C}get room(){return this.config.maxParticles-this.#C}get origin(){return this.#g}moveWindow(e){if(e.every((e,t)=>e===this.#g[t]))return;let t=this.#_?null:this.#g;t&&(this.#v=t),this.#g=e,this.#_=!0,this.#e.set(0,{windowOrigin:e,...t&&{previousOrigin:t}}),this.#A(t??void 0)}setFocus(e,t){this.land&&(this.land.update(e,t),Math.hypot(e[0]-this.#b[0],e[1]-this.#b[1])<4*this.config.cellSize||(this.#b=e,this.#x=!0))}setBorrowedShift(e){this.#e.set(0,{borrowedShift:e})}get blockStates(){return this.#r}addSeeds(e,t){this.addParticles({positions:e.positions,material:e.materials,wetness:e.wetness,strain:t})}addParticles(e){let{positions:t,material:n,wetness:r=0,velocity:i=[0,0,0],strain:a}=e,o=Math.min(t.length/3,this.room);if(o===0)return;let{tankOrigin:s,cellSize:c}=this.config,l=this.#M(i),u=me(this.packed)/4,d=new Float32Array(o*u),f=new Uint32Array(d.buffer),{offsets:p}=se,m=this.packed?{velocity:3,strain:6,wetness:13}:{velocity:p.velocity/4,strain:p.strain/4,wetness:p.wetness/4},h=new Set;for(let e=0;e<o;e++){let i=e*u,o=0,g=1;for(let n=0;n<3;n++){let r=(t[e*3+n]-s[n])/c;d[i+n]=r,d[i+m.velocity+n]=l[n],d[i+m.strain+n]=a?.[e*3+n]??0;let u=this.#i[n],f=Math.ceil(this.config.worldSize[n]/4)-1,p=Math.min(Math.max(Math.floor(r/4),0),f)%u;o+=g*p,g*=u}h.size<=oi&&h.add(o),d[i+m.wetness]=typeof r==`number`?r:r[e];let _=(typeof n==`number`?n:n[e])|this.#j()<<4;this.packed?(f[i+18]=ci<<16,f[i+20-1]=_|-65536):(d[i+p.density/4]=1,d[i+p.bond/4]=1,f[i+p.kind/4]=_)}if(this.device.queue.writeBuffer(this.particleBuffer,this.#C*u*4,d),this.#C+=o,this.#c=!0,h.size>oi){this.wake();return}let g=new Uint32Array([this.#a]);for(let e of h)this.device.queue.writeBuffer(this.#n,e*4,g)}clear(){this.land?.reset(),this.#x=!0,this.land||(this.#C=0),this.#O=1,this.#c=!0,this.wake()}wake(){let e=new Uint32Array(this.#n.size/4).fill(this.#a);this.device.queue.writeBuffer(this.#n,0,e)}setGravity(e){if(e.every((e,t)=>e===this.#E[t]))return;this.#E=e;let{timeStep:t,cellSize:n}=this.config;this.#e.set(0,{gravity:o(e,t**2/n)}),this.wake()}setStir(e){e?this.#e.set(0,{stirOrigin:function(e,t){let{tankOrigin:n,cellSize:r}=e;return[(t[0]-n[0])/r,(t[1]-n[1])/r,(t[2]-n[2])/r]}(this.config,e.origin),stirDirection:e.direction,stirRadius:e.radius/this.config.cellSize,stirVelocity:this.#M(e.velocity),stirStrength:1-Math.exp(-this.config.timeStep/Cr)}):this.#e.set(0,{stirStrength:0})}setColliders(e,t){this.noticeColliders(e),this.colliders.update(e,t)}borrowColliders(e){if(e.length===this.#S.length&&e.every((e,t)=>e===this.#S[t])||!this.#p)return;this.#S=e,this.colliders.bodies.borrow(e);let t=e.map(e=>!e||e.waterOnly?vr.nothing:e.hollow?re.container:vr.itself);this.device.queue.writeBuffer(this.#p,0,new Uint32Array(t)),this.wake()}noticeColliders(e){e.length===this.#D.length&&e.every((e,t)=>e===this.#D[t])||(this.#D=[...e],this.wake())}step(e,t,n){if(t===0)return;this.beginFrame(e,n);let r=e.beginComputePass({label:`granular simulation`,...n?.pass(`solver`)});for(let e=0;e<t;e++)this.substep(r);r.end()}beginFrame(e,t){this.#e.set(0,{particleCount:this.#C});let{land:n}=this;if(n?.prepare(this.#g),this.#_&&n&&!n.isNew?(this.#e.set(0,{windowOrigin:this.#v}),this.device.queue.writeBuffer(this.paramsBuffer,0,this.#e.data),this.#e.set(0,{windowOrigin:this.#g}),this.device.queue.writeBuffer(this.#d,0,this.#e.data),n.survey(e),e.copyBufferToBuffer(this.#d,0,this.paramsBuffer,0,oe.size)):this.device.queue.writeBuffer(this.paramsBuffer,0,this.#e.data),this.#_){let t=e.beginComputePass({label:`enter blocks`});nt(t,this.#f.enterBlocks,this.blockTotal),t.end(),this.#c=!0}let r=(this.#w-this.#y)*this.config.timeStep,i=this.#T++%this.#l===0||this.#_||n!==null&&(this.#x||r>ai);this.#_=!1,this.#u&&this.#C!==0&&i&&(this.#x=!1,this.#y=this.#w,n?.survey(e),this.#u.record(e,this.#C,t?.pass(`sort`)),n?.seed(e),this.#c=!0)}substep(e,t=!0){let{coupling:n,...r}=this.#f;n&&A(e,n.borrowColliders);let i=this.#w++%wr===0&&this.#o;i&&(A(e,r.disturbBlocks,this.#n.size/4),A(e,r.sleepBlocks,this.#r.size/4));let a=this.#r.size/4;this.#s?(this.#c?this.#s.update(e,`always`):i&&this.#s.update(e,`if changed`),this.#c=!1,this.#s.runParticles(e,r.particlesToGrid),this.#s.runBlocks(e,r.updateGrid)):(this.#C>0&&A(e,r.particlesToGrid,this.#C),nt(e,r.updateGrid,a)),n&&(t?nt(e,n.coupleAll,a):this.#s?this.#s.runBlocks(e,n.coupleAwake):nt(e,n.coupleAwake,a),A(e,n.returnReactions)),A(e,r.moveColliders),this.colliders.bodies.active&&nt(e,r.moveBodies,8),this.#s?this.#s.runParticles(e,r.gridToParticles):this.#C>0&&A(e,r.gridToParticles,this.#C)}destroy(){for(let e of this.#t)e.destroy();this.#u?.destroy(),this.#s?.destroy(),this.land?.destroy(),this.colliders.destroy()}#k(){let e=new E(ce,8);this.materials.forEach((t,n)=>{e.set(n,{...function(e,t){let{cellSize:n,timeStep:r,stiffness:i}=t,a=Math.sin(e.friction*Math.PI/180),o=Math.SQRT2*a*(5/6),s=5/3*(i*m),c=Math.max(a/Math.sqrt(1-a*a),.1),l=t=>{let i=t/e.density*(r/n)**2;return Math.min(i/c/s,En)};return{density:e.density/Tn,frictionSlope:o,tension:l(e.cohesion),dampTension:l(e.dampCohesion),brittleness:e.brittleness,healing:1-Math.exp(-e.healing*r),viscosity:Math.min(e.viscosity*r/n**2,er),springiness:e.springiness,variation:e.variation,color:Cn(e.color),grainSize:e.grainSize}}(t,this.config)})}),this.device.queue.writeBuffer(this.materialBuffer,0,e.data)}#A(e){if(!this.#m||this.land)return;let{gridSize:t,cellSize:n,tankOrigin:r}=this.config,[i,,a]=this.#g,o=(n,r)=>e&&n>=e[r]&&n<e[r]+t[r];for(let e=a;e<a+t[2];e++)for(let a=i;a<i+t[0];a++){if(o(a,0)&&o(e,2))continue;let{height:i,material:s}=this.#m(r[0]+(a+.5)*n,r[2]+(e+.5)*n),c=(a%t[0]+t[0]*(e%t[2]))*2;this.#h[c]=i/n,this.#h[c+1]=s}this.device.queue.writeBuffer(this.groundBuffer,0,this.#h)}#j(){return this.#O=Math.imul(this.#O,0x41c64e6d)+12345,this.#O>>>16&4095}#M(e){return o(e,this.config.timeStep/this.config.cellSize)}},ui=.25,di=.6,fi=.618034,pi=.754878,mi=(e,t)=>((e*fi+t*pi)%1-.5)*di,hi=e=>typeof e==`number`?()=>e:e;function gi(e,t,n,r=0){let{wetness:i=r}=e,[a,o]=[n.width/2,n.depth/2],s=e=>Math.min(Math.max(e,0),n.height);if(`min`in e){let[n,r]=[s(e.min[1]),s(e.max[1])];return{material:t,wetness:i,min:[Math.max(e.min[0],-a),Math.max(e.min[2],-o)],max:[Math.min(e.max[0],a),Math.min(e.max[2],o)],base:()=>n,top:()=>r}}let c=hi(e.base??0),l=hi(e.height),{min:u=[-1/0,-1/0],max:d=[1/0,1/0]}=e.area??{};return{material:t,wetness:i,min:[Math.max(u[0],-a),Math.max(u[1],-o)],max:[Math.min(d[0],a),Math.min(d[1],o)],base:(e,t)=>s(c(e,t)),top:(e,t)=>s(l(e,t))}}var _i=({min:e,max:t},n,r)=>n>=e[0]&&n<=t[0]&&r>=e[1]&&r<=t[1];function vi(e,t,n,r){return e.some(e=>_i(e,t,r)&&n>=e.base(t,r)&&n<=e.top(t,r))}var yi=.35,bi=.3,xi=.6,Si=class{materials;layers;ground;height;share;#e;#t;#n;#r=null;constructor(e,t,n){let{fill:r=bi,material:i=`sand`,materials:a={},emitters:o=[]}=e;if(typeof r==`number`&&!(r>=0&&r<=1))throw new b(`invalid-option`,`fill must be between 0 and 1`);this.#t=e,this.#n=n;let s=typeof r==`number`?r>0?[{height:t.height*r}]:[]:r,c=[i,...s.map(e=>e.material??i)];for(let e of o)c.push(e.material??i);let l=new Set([...c,...Object.keys(a)]);if(l.size>8)throw new b(`invalid-option`,`At most 8 materials can be used`);this.#e=[...new Set([...l,...Object.keys(wn)])].slice(0,8),this.materials=this.#e.map(e=>function(e){let{base:t=`sand`,...n}=typeof e==`string`?{base:e}:e;if(!(t in wn))throw new b(`invalid-option`,`Unknown material "${String(t)}"`);let r=Object.entries(n).filter(([,e])=>e!==void 0),i={...wn[t],...Object.fromEntries(r)};if(!(i.density>0))throw new b(`invalid-option`,`density must be greater than 0`);if(!(i.friction>=0&&i.friction<80))throw new b(`invalid-option`,`friction must be between 0 and 80 degrees`);for(let e of[`cohesion`,`dampCohesion`,`brittleness`,`healing`,`viscosity`])if(!(i[e]>=0))throw new b(`invalid-option`,`${e} cannot be negative`);if(!(i.springiness>=0&&i.springiness<=1))throw new b(`invalid-option`,`springiness must be between 0 and 1`);if(!(i.grainSize>0))throw new b(`invalid-option`,`grainSize must be greater than 0`);return i}(a[e]??e)),this.layers=s.map(e=>{let n=this.materialIndex(e.material??i);return gi(e,n,t,this.materials[n].wetness)});let{volume:u,height:d}=function(e){let t=0,n=0;for(let{min:r,max:i,base:a,top:o}of e){let[e,s]=[i[0]-r[0],i[1]-r[1]];if(e<=0||s<=0)continue;let c=0;for(let t=0;t<48;t++)for(let i=0;i<48;i++){let l=r[0]+(t+.5)/48*e,u=r[1]+(i+.5)/48*s,[d,f]=[a(l,u),o(l,u)];if(Number.isNaN(d)||Number.isNaN(f))throw new b(`invalid-option`,`A fill height is not a number`);f<=d||(c+=f-d,n=Math.max(n,f))}t+=c/2304*e*s}return{volume:t,height:n}}(this.layers);this.height=d,this.share=u/(t.width*t.height*t.depth);let{ground:f}=e;this.ground=f?(e,t)=>{let{height:n,material:r}=f(e,t);return{height:n,material:this.materialIndex(r)}}:n.focus&&function(e,t){let{depth:n,center:r=[0,0],radius:i=1/0}=t;if(!(n>0))throw new b(`invalid-option`,`focus.depth must be greater than 0`);if(!(i>0))throw new b(`invalid-option`,`focus.radius must be greater than 0`);return(t,a)=>{let o=0,s=e.filter(e=>_i(e,t,a)).map(e=>({base:e.base(t,a),top:e.top(t,a),material:e.material})).sort((e,t)=>e.base-t.base);for(let e of s)if(!(e.top<=e.base||e.top<=o)){if(e.base>o+.001)break;o=e.top}let c=Math.hypot(t-r[0],a-r[1])/i,l=Math.min(Math.max((1-c)/yi,0),1),u=n*l*l*(3-2*l),d=Math.max(o-u,0);return{height:d,material:s.findLast(e=>e.base<d-.001&&e.top>e.base)?.material??0}}}(this.layers,n.focus)}get maxFill(){return this.#t.maxFill??xi}materialIndex(e=this.#t.material??`sand`){let t=this.#e.indexOf(e);if(t===-1)throw new b(`invalid-option`,`Unknown material "${e}"`);return t}createSimulation(e,t,n,r={}){let{sleep:i,sleepSpeed:a,activeLists:o,sortEvery:s,packParticles:c}=this.#n,l=function(e,t,n,r){let i=1024,a=0,o=new Float32Array(i*3),s=new Uint8Array(i),c=new Float32Array(i),l=(e,t)=>(t.set(e),t),u=(e,t,n,r)=>{a===i&&(i*=2,o=l(o,new Float32Array(i*3)),s=l(s,new Uint8Array(i)),c=l(c,new Float32Array(i))),o.set([e,t,n],a*3),s[a]=r.material,c[a]=r.wetness,a++},d=()=>.5+(n()-.5)*ui;for(let n of e){let{min:e,max:i}=n,a=n=>{let r=i[n]-e[n],a=r>0?Math.max(Math.round(r/t),1):0;return{steps:a,step:r/a}},[o,s]=[a(0),a(1)];for(let i=0;i<s.steps;i++)for(let a=0;a<o.steps;a++){let[c,l]=[e[0]+(a+.5)*o.step,e[1]+(i+.5)*s.step],f=n.top(c,l),p=r?.(c,l).height??0,m=Math.max(n.base(c,l),p),h=Math.round((f-m)/t);for(let t=0;t<h;t++)u(e[0]+(a+d()+mi(i,t))*o.step,m+(t+d())*(f-m)/h,e[1]+(i+d()+mi(a,t))*s.step,n)}}return{count:a,positions:o.subarray(0,a*3),materials:s.subarray(0,a),wetness:c.subarray(0,a)}}(this.layers,t.particleSpacing,function(e){let t=1;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}(1),this.ground);this.#r={seeds:l,strain:function(e,t,n,r){let i=new Float32Array(e.count*3),{worldSize:a,cellSize:o,tankOrigin:s,timeStep:c,stiffness:l}=n,u=-r[1]*(c**2/o);if(!(u>0))return i;let[d,f,p]=a,h=(t,n)=>{let r=(e.positions[t*3+n]-s[n])/o;return Math.min(Math.max(Math.floor(r),0),a[n]-1)},g=new Int32Array(d*p).fill(-1),_=0;for(let t=0;t<e.count;t++){let e=h(t,0)+d*h(t,2);g[e]===-1&&(g[e]=_++)}let v=new Float32Array(_*f),y=e=>g[h(e,0)+d*h(e,2)]*f+h(e,1),b=t.map(e=>e.density/1e3);for(let t=0;t<e.count;t++)v[y(t)]+=b[e.materials[t]];for(let e=0;e<_;e++){let t=0;for(let n=f-1;n>=0;n--){let r=v[e*f+n];v[e*f+n]=t+r/2,t+=r}}let x=l*m;for(let n=0;n<e.count;n++){let r=t[e.materials[n]],a=(e.positions[n*3+1]-s[1])/o,c=y(n),l=a-Math.floor(a)-.5,d=4*(r.density/1e3),f=Math.max(v[c]-l*d,0)*u/d,p=f*(1-Math.sin(r.friction*Math.PI/180)),m=-(f+2*p)/(5*x),h=(-p-x*m)/(2*x);i[n*3]=h,i[n*3+1]=(-f-x*m)/(2*x),i[n*3+2]=h}return i}(l,this.materials,t,n)};let u={...t,maxParticles:Math.max(t.maxParticles,l.count)},d=u.maxParticles*me(c),{maxStorageBufferBindingSize:f,maxComputeWorkgroupsPerDimension:p}=e.limits;if(d>f||u.maxParticles>p*64)throw new b(`invalid-option`,`This GPU cannot hold that many particles`);let{floor:h,colliderFriction:g,dryingTime:_}=this.#t;return new li(e,u,{materials:this.materials,ground:this.ground,floor:h,colliderFriction:g,dryingTime:_,sleep:i,sleepSpeed:a,activeLists:o,sortEvery:s,packParticles:c,...r})}pour(e){this.#r&&e.addSeeds(this.#r.seeds,this.#r.strain)}emit(e,t,n,r){for(let i of n){if(e.room===0)return;let n=this.materialIndex(i.material),a=t.emit(i,r,e.config.particleSpacing);e.addParticles({positions:a,material:n,wetness:i.wetness??this.materials[n].wetness,velocity:i.velocity})}}};function Ci(e){let{floorColor:t=`#d3dcdb`,colliderColor:n=`#3f7fa6`,grain:r=1,background:i=`transparent`}=e;return{floor:t===null?null:Cn(t),solid:Cn(n),grain:Math.max(r,0),background:i===`transparent`?[0,0,0,0]:[...Cn(i),1]}}var wi=t(`Frame`,{view:`mat4x4f`,projection:`mat4x4f`,cameraPosition:`vec3f`,particleRadius:`f32`,cameraForward:`vec3f`,cellSize:`f32`,cameraRight:`vec3f`,lead:`f32`,cameraUp:`vec3f`,hasGround:`u32`,tankMin:`vec3f`,tileSize:`f32`,tankMax:`vec3f`,floorThickness:`f32`,floorColor:`vec3f`,grain:`f32`,background:`vec4f`,resolution:`vec2f`,speedUnit:`f32`,thinWalls:`vec4u`,windowMin:`vec2f`,windowMax:`vec2f`,gridSize:`vec2u`,isWindowed:`u32`});function Ti(e,t){let{label:n,geometry:r,depthFormat:i,constants:a}=t,o=e.createShaderModule({label:n,code:t.code.join(`
`)}),s={label:n,layout:`auto`,vertex:{module:o,entryPoint:r===`quads`?`vertexMain`:`fullscreenVertex`,...a&&r===`quads`&&{constants:a}},fragment:{module:o,entryPoint:t.fragment??`fragmentMain`,targets:[...t.targets],...a&&{constants:a}},primitive:{topology:r===`quads`?`triangle-strip`:`triangle-list`},...i&&{depthStencil:{format:i,depthCompare:`less`,depthWriteEnabled:!0}}};return new D(e,n,()=>e.createRenderPipeline(s),()=>e.createRenderPipelineAsync(s))}function Ei(e,t,n){return new he(()=>e.createBindGroup({layout:t.handle.getBindGroupLayout(0),entries:n.flatMap((e,t)=>e?[{binding:t,resource:e}]:[])}))}function ea(e,t){let{pipeline:n,bindings:r,targets:i,depth:a,quads:o,timing:s}=t,c=e.beginRenderPass({label:n.label,colorAttachments:i.map(e=>({view:e,loadOp:`clear`,storeOp:`store`})),...s,...a&&{depthStencilAttachment:{view:a,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`discard`}}});c.setPipeline(n.handle),c.setBindGroup(0,r.handle),o===void 0?c.draw(3):c.drawIndirect(o,0),c.end()}var ta=class{device;width;height;#e=[];constructor(e,t,n){this.device=e,this.width=t,this.height=n}createView(e,t,n=1){let r=this.device.createTexture({label:e,format:t,size:[Math.ceil(this.width/n),Math.ceil(this.height/n)],usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});return this.#e.push(r),r.createView()}destroy(){for(let e of this.#e)e.destroy()}},na=`// Gaussian blur of the height along one axis. The first pass also puts the solid ground in.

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
`,ra=`@vertex
fn fullscreenVertex(@builtin(vertex_index) vertex: u32) -> @builtin(position) vec4f {
  // One triangle that covers the screen.
  let corner = vec2f(f32((vertex << 1u) & 2u), f32(vertex & 2u));
  return vec4f(corner * 2.0 - 1.0, 0.0, 1.0);
}
`,ia=`// The solid ground under the particles. Needs \`ground\`, with heights in cells.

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
`,aa=`// How much light reaches each place, worked out from the height of the material seen from above.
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
`,oa=`// The same light as in webgpu-water-physics, so both look right in one picture.

const SUN_DIRECTION = vec3f(0.42, 0.82, 0.38);
const SUN_COLOR = vec3f(1.0, 0.97, 0.92);
`,sa=`// Looks straight down and records the height of the material, in metres above the floor.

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
`,ca=2,la=`r32float`,ua=`depth32float`,da=`rgba16float`,fa=class{output;#e;#t;constructor(e,t,n){let{device:r,config:i}=e;this.#e=new ta(r,i.gridSize[0]*ca,i.gridSize[2]*ca);let a=this.#e.createView(`height`,la),o=this.#e.createView(`height scratch`,la),s=this.#e.createView(`height depth`,ua);this.output=this.#e.createView(`light map`,da);let c=Ti(r,{label:`height`,code:[wi.wgsl,pe(e.packed),sa],geometry:`quads`,targets:[{format:la}],depthFormat:ua}),l=(e,t)=>Ti(r,{label:`blur height`,code:[wi.wgsl,ra,ia,na],geometry:`fullscreen`,targets:[{format:la}],constants:{directionX:e,directionY:t}}),u=Ti(r,{label:`light map`,code:[wi.wgsl,oa,ra,aa],geometry:`fullscreen`,targets:[{format:da}]}),d={buffer:n},f={buffer:e.land?.cover??e.groundBuffer},p=(e,t,n)=>({pipeline:e,bindings:Ei(r,e,t),targets:[n]});this.#t=[{pipeline:c,bindings:Ei(r,c,[d,{buffer:e.particleBuffer},{buffer:t.list}]),targets:[a],depth:s,quads:t.draw},p(l(1,0),[d,a,f],o),p(l(0,1),[d,o,f],a),p(u,[d,a],this.output)]}render(e,t){for(let n of this.#t)ea(e,{...n,timing:t?.pass(`light`)})}destroy(){this.#e.destroy()}},pa=`// The look of single grains. Far more of them are drawn than are simulated.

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
`,ma=`// Color and relief of the material at a place. One pattern runs through all of the ground, so nothing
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
`,ha=`// Draws the living ground: rings of a grid around the camera, each with cells twice as large as the one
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
  if (any(place < vec2f(0.0)) || any(place >= size) || !isShown) {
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
`,ga=t(`Ring`,{corner:`vec2f`,spacing:`f32`,across:`u32`,half:`f32`}),_a=80,va=161,ya=class{#e;#t;#n;#r=new E(ga,9);#i;#a;#o;#s;#c;#l=[];#u;#d;constructor(e,t,n,r){let{device:i,config:a}=e;this.#e=i,this.#t=e,this.#n=t;let{worldSize:o,gridSize:s}=a,c=2*Math.max(o[0],o[2])/_a;this.#i=Math.min(Math.ceil(Math.log2(c))+1,8);let{UNIFORM:l,COPY_DST:u,INDEX:d}=GPUBufferUsage;this.#a=i.createBuffer({label:`land rings`,size:this.#r.data.byteLength,usage:l|u});let f=[],p=(e,t,n)=>{let r=f.length;for(let r=0;r<t-1;r++)for(let t=0;t<e-1;t++){if(n(t,r))continue;let[i,a]=[r*e+t,(r+1)*e+t];f.push(i,a,i+1,i+1,a,a+1)}return{first:r,count:f.length-r}},m=(e,t)=>e>=_a/2+t&&e<_a*1.5+t;this.#s=[p(va,va,()=>!1),...[0,1,2,3].map(e=>p(va,va,(t,n)=>m(t,e&1)&&m(n,e>>1)))],this.#c=p(s[0],s[2],()=>!1);let h=new Uint32Array(f);this.#o=i.createBuffer({label:`land triangles`,size:h.byteLength,usage:d|u}),i.queue.writeBuffer(this.#o,0,h);let g=i.createShaderModule({label:`land surface`,code:[wi.wgsl,ga.wgsl,`const BLOCK_SIZE = 4u;`,xe.wgsl,de,ln,pa,ma,ha].join(`
`)});this.#u=i.createRenderPipeline({label:`land surface`,layout:`auto`,vertex:{module:g,entryPoint:`vertexMain`},fragment:{module:g,entryPoint:`fragmentMain`,targets:r.targets.map(e=>({format:e}))},depthStencil:{format:r.depth,depthCompare:`less`,depthWriteEnabled:!0}}),this.#d=i.createBindGroup({layout:this.#u.getBindGroupLayout(0),entries:[n,t.settings,e.materialBuffer,this.#a,t.columns].map((e,t)=>({binding:t,resource:{buffer:e}}))})}place({position:e,forward:t}){let{config:n,origin:r}=this.#t,{cellSize:i,tankOrigin:a}=n,o=e[1]-a[1]-this.#n.options.seaLevel,s=Math.min(t[1]<-.05?o/-t[1]:1/0,_a*i*.7),c=[0,2].map(n=>(e[n]+t[n]*s-a[n])/i),l=[];for(let e=0;e<this.#i;e++){let t=2**e,n=c.map(e=>Math.floor(e/(2*t))*2*t),r=l.map((e,r)=>(e-n[r])/t);this.#l[e]=e===0?0:1+r[0]+2*r[1],l=n,this.#r.set(e,{corner:n.map(e=>e-_a*t),spacing:t,across:va,half:_a})}this.#r.set(8,{corner:[r[0]+.5,r[2]+.5],spacing:1,across:n.gridSize[0],half:0}),this.#e.queue.writeBuffer(this.#a,0,this.#r.data)}draw(e){e.setPipeline(this.#u),e.setBindGroup(0,this.#d),e.setIndexBuffer(this.#o,`uint32`);let t=({first:t,count:n},r)=>e.drawIndexed(n,1,t,0,r);for(let e=0;e<this.#i;e++)t(this.#s[this.#l[e]],e);t(this.#c,8)}destroy(){this.#a.destroy(),this.#o.destroy()}},ba=`// Draws the models: triangles that move with a body or stand still.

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
`,xa=1024,Sa=2048,Ca=26,wa=60,Ta=u([.42,.82,.38]),Ea=`r32float`,eo=`rgba8unorm`,to=`rgba16float`,no=`depth32float`,ro=t(`Instance`,{position:`vec3f`,body:`u32`,rotation:`vec4f`,grain:`f32`}),io=t(`ShadowFrame`,{projection:`mat4x4f`,pixel:`f32`,farProjection:`mat4x4f`,farPixel:`f32`}),ao=class{shadowBuffer;shadowMap;shadowSampler;#e;#t;#n=new E(ro,xa);#r=new E(io);#i;#a;#o;#s=new Map;#c=null;#l=[];#u;#d=[];#f=!0;#p;constructor(e,t){let{device:n}=e;this.#e=n,this.#t=e,this.#a=t,this.#p=e.land?new ya(e,e.land,t,{targets:[Ea,eo,to],depth:no}):null;let{STORAGE:r,UNIFORM:i,COPY_DST:a}=GPUBufferUsage;this.#i=n.createBuffer({label:`models`,size:ro.size*xa,usage:r|a}),this.shadowBuffer=n.createBuffer({label:`model shadow frame`,size:io.size,usage:i|a}),this.#o=n.createTexture({label:`model shadows`,format:no,size:[Sa,Sa,2],usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),this.shadowMap=this.#o.createView({dimension:`2d-array`}),this.#u=[0,1].map(e=>this.#o.createView({dimension:`2d`,baseArrayLayer:e,arrayLayerCount:1})),this.shadowSampler=n.createSampler({compare:`less`,magFilter:`linear`,minFilter:`linear`})}setModels(e){if(this.#l=e.filter(e=>e.visible!==!1),this.#l.length>xa)throw new b(`invalid-option`,`At most ${xa} models can be drawn`);let t=new Set(e.map(e=>e.mesh));for(let[e,{buffer:n}]of this.#s)t.has(e)||(n.destroy(),this.#s.delete(e));for(let e of t)this.#s.has(e)||this.#s.set(e,this.#v(e));if(this.#l.length===0)return;this.#l.forEach((e,t)=>{let n=e.body?this.#t.colliders.bodies.indexOf(e.body):-1;this.#n.set(t,{position:e.position??[0,0,0],rotation:e.rotation??gt,body:n+1,grain:e.mesh.grain??0})});let n=ro.size*this.#l.length;this.#e.queue.writeBuffer(this.#i,0,this.#n.data,0,n)}createImages(e){return{distance:e.createView(`model distance`,Ea),color:e.createView(`model color`,eo),normal:e.createView(`model normal`,to),depth:e.createView(`model depth`,no)}}render(e,t,n,r){let i=this.#l.length>0;if(!i&&!this.#f&&!this.#p)return;this.#p?.place(n),this.#f=i;let a=this.#l.map(e=>this.#h(e)),o=this.#_(a),s=i?this.#c??=this.#y():null,c=e.beginRenderPass({label:`model shadows`,colorAttachments:[],depthStencilAttachment:{view:this.#u[0],depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`store`},...r?.pass(`models`)});s&&this.#g(c,s.shadow,s.shadowBindings,o),c.end(),s&&this.#m(e,s);let l=e.beginRenderPass({label:`models`,colorAttachments:[t.distance,t.color,t.normal].map(e=>({view:e,loadOp:`clear`,storeOp:`store`})),depthStencilAttachment:{view:t.depth,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`discard`},...r?.pass(`models`)});if(this.#p?.draw(l),s){let e=a.map(e=>co(e,n));this.#g(l,s.image,s.imageBindings,e)}l.end()}invalidate(){this.#f=!0}destroy(){this.#i.destroy(),this.shadowBuffer.destroy(),this.#o.destroy(),this.#p?.destroy();for(let{buffer:e}of this.#s.values())e.destroy();this.#s.clear()}#m(e,t){if(!this.#t.config.isWindowed)return;let n=this.#l.filter(e=>e.still);if(n.length===this.#d.length&&n.every((e,t)=>e===this.#d[t]))return;this.#d=n;let r=e.beginRenderPass({label:`far model shadows`,colorAttachments:[],depthStencilAttachment:{view:this.#u[1],depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`store`}}),i=this.#l.map(e=>e.still===!0);this.#g(r,t.farShadow,t.farShadowBindings,i),r.end()}#h({mesh:e,body:t,position:n=[0,0,0]}){let{radius:r}=this.#s.get(e);if(!t)return{center:n,radius:r};let a=j(t.rotation??gt,n);return{center:i(t.position,a),radius:r+.5}}#g(e,t,n,r){e.setPipeline(t),e.setBindGroup(0,n),this.#l.forEach((t,n)=>{if(!r[n])return;let{buffer:i,vertices:a}=this.#s.get(t.mesh);e.setVertexBuffer(0,i),e.draw(a,1,0,n)})}#_(e){let{config:t,origin:n}=this.#t,r=e.map(()=>!0);if(e.length===0)this.#r.set(0,{pixel:0,farPixel:0});else if(t.isWindowed){let{gridSize:c,tankOrigin:l,cellSize:u}=t,d=i(l,o(i(n,[c[0]/2,0,c[2]/2]),u)),f=[d[0],t.tank.height/2,d[2]];this.#r.set(0,{projection:so(f,Ca,wa),pixel:52/Sa}),r=e.map(e=>{let t=a(e.center,f),n=s(t,Ta);return Math.sqrt(Math.max(s(t,t)-n**2,0))<Ca*Math.SQRT2+e.radius});let p=e.filter((e,t)=>this.#l[t].still);if(p.length>0){let{center:e,radius:t}=oo(p);this.#r.set(0,{farProjection:so(e,t,0),farPixel:2*t/Sa})}else this.#r.set(0,{farPixel:0})}else{let{center:t,radius:n}=oo(e);this.#r.set(0,{projection:so(t,n,0),pixel:2*n/Sa})}return this.#e.queue.writeBuffer(this.shadowBuffer,0,this.#r.data),r}#v({positions:e,normals:t,colors:n}){let r=e.length/3;if(r%3!=0||t.length!==e.length||n.length!==r*4)throw new b(`invalid-option`,`The arrays of a mesh do not have matching lengths`);let i=new Float32Array(r*10),a=0;for(let o=0;o<r;o++){let r=e.subarray(o*3,o*3+3);i.set(r,o*10),i.set(t.subarray(o*3,o*3+3),o*10+3),i.set(n.subarray(o*4,o*4+4),o*10+6),a=Math.max(a,Math.hypot(...r))}let o=this.#e.createBuffer({label:`mesh`,size:Math.max(i.byteLength,4),usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});return this.#e.queue.writeBuffer(o,0,i),{buffer:o,vertices:r,radius:a}}#y(){let e=this.#e,t=e.createShaderModule({label:`models`,code:[wi.wgsl,ro.wgsl,io.wgsl,be,ba].join(`
`)}),n=[{arrayStride:40,attributes:[{shaderLocation:0,offset:0,format:`float32x3`},{shaderLocation:1,offset:12,format:`float32x3`},{shaderLocation:2,offset:24,format:`float32x4`}]}],r=e.createRenderPipeline({label:`models`,layout:`auto`,vertex:{module:t,entryPoint:`vertexMain`,buffers:n},fragment:{module:t,entryPoint:`fragmentMain`,targets:[{format:Ea},{format:eo},{format:to}]},primitive:{cullMode:`back`},depthStencil:{format:no,depthCompare:`less`,depthWriteEnabled:!0}}),i=r=>e.createRenderPipeline({label:`model shadows`,layout:`auto`,vertex:{module:t,entryPoint:r,buffers:n},depthStencil:{format:no,depthCompare:`less`,depthWriteEnabled:!0,depthBias:1,depthBiasSlopeScale:2}}),a=i(`shadowMain`),o=i(`farShadowMain`),s=this.#t.colliders.bodies.bodyBuffer,c=(t,n)=>e.createBindGroup({layout:t.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.#a}},{binding:1,resource:{buffer:this.#i}},{binding:2,resource:{buffer:s}},...n?[{binding:3,resource:{buffer:this.shadowBuffer}}]:[]]});return{image:r,shadow:a,farShadow:o,imageBindings:c(r,!1),shadowBindings:c(a,!0),farShadowBindings:c(o,!0)}}};function oo(e){let t=t=>[0,1,2].map(n=>e.reduce((e,{center:r,radius:i})=>t*Math.max(t*e,t*r[n]+i),-t*(1/0))),[n,r]=[t(-1),t(1)],s=Math.ceil(c(a(r,n))/2+.5);return{center:o(i(n,r),.5),radius:s}}function so(e,t,n){let r=2*t/Sa,c=u(l([0,1,0],Ta)),d=l(Ta,c),f=t=>{let n=s(e,t);return o(t,Math.round(n/r)*r-n)},p=i(i(e,f(c)),f(d)),m=i(p,o(Ta,t+n));return function(e,t){return Array.from({length:16},(n,r)=>{let[i,a]=[r%4,Math.floor(r/4)];return[0,1,2,3].reduce((n,r)=>n+e[i+4*r]*t[r+4*a],0)})}(function(e,t,n){let r=1/(t-n);return[1/e,0,0,0,0,1/e,0,0,0,0,r,0,0,0,t*r,1]}(t,0,2*t+n),function(e,t){let n=u(a(e,t)),r=u(l([0,1,0],n)),i=l(n,r);return[r[0],i[0],n[0],0,r[1],i[1],n[1],0,r[2],i[2],n[2],0,-s(r,e),-s(i,e),-s(n,e),1]}(m,p))}function co({center:e,radius:t},{position:n,forward:r,right:i,up:o}){let l=a(e,n),u=s(l,r);return u<-t?!1:[i,o].every(e=>{let n=c(e);return Math.abs(s(l,e))/n<u*n+t*Math.hypot(1,n)})}var lo=`// Unnormalised ray whose length along the camera axis is 1, so \`depth * ray\` is a position.
fn cameraRay(pixel: vec2f) -> vec3f {
  let screen = pixel / frame.resolution * vec2f(2.0, -2.0) + vec2f(-1.0, 1.0);
  return frame.cameraForward + frame.cameraRight * screen.x + frame.cameraUp * screen.y;
}
`,uo=`// Final image: lights the grains and puts them in the scene.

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
`,fo=`// Finds which particle is in front at each pixel, and how far away. Particles are quads that face the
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
`,po=`// The solid world around the grains, traced analytically.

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
    if (colliders[i].shape != SHAPE_NONE && colliderColors[i].a == 0.0 &&
      intersectCollider(worldCollider(i), origin, sun) < NO_HIT) {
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
    let collider = worldCollider(i);
    if (collider.shape == SHAPE_NONE || colliderColors[i].a > 0.0) {
      continue;
    }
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
`,mo=`// Halves the size of the depth image. Keeps the nearest of four, since an average of near and far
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
`,ho=`// Melts the separate spheres into one surface.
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
`,go=`// Lists the particles worth drawing. Those behind full cells cannot be seen.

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
`,_o=class{list;draw;#e;#t;#n;#r;constructor(e,t,n){let{device:r,config:i,paramsBuffer:a,particleBuffer:o,groundBuffer:s,packed:c}=e;this.#e=e;let{STORAGE:l,COPY_DST:u,COPY_SRC:d,INDIRECT:f}=GPUBufferUsage,p=(e,t,n)=>r.createBuffer({label:e,size:t,usage:n});this.list=p(`visible particles`,i.maxParticles*4,l),this.draw=p(`particle draw`,16,l|f|u|d),this.#t=p(`cell counts`,(e.blockTotal*64+2)*4,l|u);let m=[e.constantsWgsl,pe(c),we];this.#n=k(r,`count visible`,[...m,ut],[a,o,this.#t]),this.#r=k(r,`select visible`,[...m,wi.wgsl,go],[a,o,this.#t,s,this.list,this.draw,t,e.land?.cover??s],{hidesBuried:+!!n})}record(e,t){let{device:n,particleCount:r}=this.#e;if(n.queue.writeBuffer(this.draw,0,new Uint32Array([4,0,0,0])),r===0)return;e.clearBuffer(this.#t);let i=e.beginComputePass({label:`visible particles`,...t?.pass(`cull`)});A(i,this.#n,r),A(i,this.#r,r),i.end()}destroy(){this.list.destroy(),this.draw.destroy(),this.#t.destroy()}},vo=.85,yo=8,bo=.05,xo=`r32float`,So=`r32uint`,Co=`depth32float`,wo=`rgba16float`,To=`r32float`,Eo=class{#e;#t;#n;#r;#i;#a=new E(wi);#o=new Float32Array(192);#s;#c;#l;#u;#d;#f;#p;#m;#h=null;#g=[0,0,0];#_=0;#v=null;#y=!1;constructor(e,t,n){let{device:r}=e;this.#e=r,this.#t=e,this.#n=t,this.#r=n.halfSurface??!1,this.#i=Math.max(Math.round(n.lightEvery??1),1);let i=(e,t)=>r.createBuffer({label:e,size:t,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});this.#s=i(`grain frame`,wi.size),this.#c=i(`collider colors`,this.#o.byteLength),this.#l=r.createSampler({magFilter:`linear`,minFilter:`linear`}),this.#b(),this.setAppearance(n.appearance),this.#u=new _o(e,this.#s,n.cullHidden??!0),this.#d=new fa(e,this.#u,this.#s),this.#f=new ao(e,this.#s),this.#p=function(e,t,n){let r=(t,n,r)=>Ti(e,{label:`smooth grains`,code:[wi.wgsl,ra,ho],geometry:`fullscreen`,targets:[{format:xo}],constants:{directionX:t,directionY:n,skipsPixels:r}});return{particles:Ti(e,{label:`grains`,code:[wi.wgsl,de,pe(n),ge,on,be,`const FIRST_BORROWED = 32u;
`,pa,fo],geometry:`quads`,targets:[{format:xo},{format:So}],depthFormat:Co}),shrink:Ti(e,{label:`shrink grains`,code:[ra,mo],geometry:`fullscreen`,targets:[{format:xo}]}),smoothWide:[r(1,0,1),r(0,1,1)],smoothFine:[r(1,0,0),r(0,1,0)],composite:Ti(e,{label:`grain composite`,code:[wi.wgsl,io.wgsl,ge,on,de,pe(n),oa,ra,lo,pa,ma,ia,po,uo],geometry:`fullscreen`,...t.kind===`canvas`?{targets:[{format:t.format}]}:{fragment:`layerMain`,targets:[{format:wo},{format:To}]}})}}(r,t,e.packed),this.#m=Ei(r,this.#p.particles,[{buffer:this.#s},{buffer:e.particleBuffer},{buffer:this.#u.list},{buffer:e.materialBuffer},{buffer:e.colliderBuffer},{buffer:e.colliders.bodies.bodyBuffer}])}render(e,t,n,r,i,a){let o=this.#C(n.width,n.height);this.#S(t,n,r),this.#u.record(e,a);let s=this.#_++%this.#i===0||this.#y;this.#y=!1,s&&this.#d.render(e,a);let c=this.#p;ea(e,{pipeline:c.particles,bindings:this.#m,targets:[o.raw,o.particles],depth:o.depth,quads:this.#u.draw,timing:a?.pass(`grains`)}),o.shrink&&ea(e,{pipeline:c.shrink,bindings:o.shrink,targets:[o.surface],timing:a?.pass(`smoothing`)}),[c.smoothWide,c.smoothFine].forEach((t,n)=>{t.forEach((t,r)=>{ea(e,{pipeline:t,bindings:o.smooth[n][r],targets:[r===0?o.scratch:o.surface],timing:a?.pass(`smoothing`)})})}),this.#f.render(e,o.models,t,a);let l=i?[i]:o.layer;return ea(e,{pipeline:c.composite,bindings:o.composite,targets:l,timing:a?.pass(`composite`)}),l}destroy(){this.#s.destroy(),this.#c.destroy(),this.#u.destroy(),this.#d.destroy(),this.#f.destroy(),this.#h?.textures.destroy(),this.#h=null}setAppearance(e){let{tank:t}=this.#t.config;this.#g=e.solid,this.#a.set(0,{floorThickness:e.floor?t.height*bo:0,floorColor:e.floor??[0,0,0],background:e.background,grain:e.grain})}setColliders(e,t=[]){let n=[...e,...t];n.forEach((e,t)=>{let n=e?.color?Cn(e.color):this.#g;this.#o.set(n,t*4),this.#o[t*4+3]=+(e?.visible===!1)}),this.#e.queue.writeBuffer(this.#c,0,this.#o);let r=n.flatMap((e,t)=>!(!e||`waterOnly`in e&&e.waterOnly)&&(`hollow`in e&&e.hollow||`shape`in e&&(e.shape===`bucket`||e.shape===`container`))?[t+1]:[]);this.#a.set(0,{thinWalls:[0,1,2,3].map(e=>r[e]??0)})}setModels(e){this.#f.setModels(e)}#b(){let{config:e}=this.#t,{tank:t,tankOrigin:n,cellSize:r,particleSpacing:a,timeStep:s,gridSize:c,worldSize:l}=e;this.#a.set(0,{particleRadius:a*vo,cellSize:r,tankMin:n,tankMax:i(n,o(l,r)),gridSize:[c[0],c[2]],isWindowed:+!!e.isWindowed,tileSize:Math.max(t.width,t.depth)/yo,speedUnit:r/s,hasGround:+!!this.#t.hasGround})}#x(){let{origin:e,config:t}=this.#t;if(e===this.#v)return;this.#v=e,this.#y=!0;let n=i(t.tankOrigin,o(e,t.cellSize)),r=i(n,o(t.gridSize,t.cellSize));this.#a.set(0,{windowMin:[n[0],n[2]],windowMax:[r[0],r[2]]})}#S(e,t,n){this.#x(),this.#a.set(0,{view:e.view,projection:e.projection,cameraPosition:e.position,cameraForward:e.forward,cameraRight:e.right,cameraUp:e.up,resolution:[t.width,t.height],lead:n}),this.#e.queue.writeBuffer(this.#s,0,this.#a.data)}#C(e,t){let n=this.#h;if(n?.textures.width===e&&n.textures.height===t)return n;n?.textures.destroy();let r=this.#e,i=this.#n.kind===`layer`,a=this.#r?2:1,o=new ta(r,e,t),s=o.createView(`raw surface`,xo),c=o.createView(`grain surface`,xo,a),l=o.createView(`grain surface scratch`,xo,a),u=o.createView(`front particles`,So),d=o.createView(`grain depth`,Co),f=i?[o.createView(`grain layer color`,wo),o.createView(`grain layer distance`,To)]:[],p=this.#f.createImages(o);this.#f.invalidate();let m={buffer:this.#s},{shrink:h,smoothWide:g,smoothFine:_,composite:v}=this.#p,y=this.#r?c:s;return this.#h={textures:o,raw:s,surface:c,scratch:l,particles:u,depth:d,layer:f,models:p,shrink:this.#r?Ei(r,h,[s]):null,smooth:[g,_].map(([e,t],n)=>[Ei(r,e,[m,n===0?y:c]),Ei(r,t,[m,l])]),composite:Ei(r,v,[m,{buffer:this.#t.colliderBuffer},c,s,u,this.#d.output,this.#l,{buffer:this.#t.materialBuffer},{buffer:this.#t.groundBuffer},{buffer:this.#c},{buffer:this.#f.shadowBuffer},this.#f.shadowMap,this.#f.shadowSampler,p.distance,p.color,p.normal,{buffer:this.#t.particleBuffer}])},this.#h}},es=Math.PI*(3-Math.sqrt(5)),ts=class{#e=new WeakMap;emit(e,t,n){let r=c(e.velocity);if(e.enabled===!1||r===0)return new Float32Array;let a=this.#e.get(e)??{remainder:0,emitted:0};this.#e.set(e,a);let s=r*t,d=Math.PI*e.radius**2*s/n**3+a.remainder,f=Math.floor(d);a.remainder=d-f;let p=u(e.velocity),m=u(l(p,Math.abs(p[1])<.9?[0,1,0]:[1,0,0])),h=l(m,p),g=new Float32Array(f*3);for(let t=0;t<f;t++){let n=a.emitted++,r=n*es,c=e.radius*Math.sqrt(n*.754877666%1),l=i(o(p,(t+.5)/f*s),i(o(m,Math.cos(r)*c),o(h,Math.sin(r)*c)));g.set(i(e.position,l),t*3)}return g}},ns=1e3;function rs(e={}){return new is(e)}var is=class{emitters;colliders;models;holds;focus=null;#e;#t=new ts;#n;#r=null;constructor(e){this.#e=e,this.#n=e.appearance??{},this.emitters=e.emitters??[],this.colliders=e.colliders??[],this.models=e.models??[],this.holds=e.holds??[]}get particleCount(){let e=this.#r?.simulation;return e?.land?.grainCount??e?.particleCount??0}loadOn(e){return this.#r?.simulation.colliders.bodies.loadOn(e)}setAppearance(e){this.#n={...this.#n,...e},this.#r?.renderer.setAppearance(Ci(this.#n))}attach(e){if(this.#r)throw new b(`invalid-option`,`This layer is already in use by another tank`);let t=S(this.#e.performance),n=e.isEndless?function(e,t){if(!t)throw new b(`invalid-option`,`An endless sea needs the size of the world`);let{cellSize:n,gridSize:r,tankOrigin:i,tank:a}=e,o=(e,t)=>{let a=r[e],o=Math.ceil((i[e]+t/2)/(a*n))*a,s=i[e]-o*n,c=Math.ceil((t/2-s)/(n*4))*4;return{before:o,origin:s,cells:Math.max(c,a)}},[s,c]=[o(0,t.width),o(2,t.depth)],l=[s.cells,r[1],c.cells];return{tank:{width:t.width,height:a.height,depth:t.depth},tankOrigin:[s.origin,i[1],c.origin],worldSize:l,middle:({origin:e})=>[s.origin+(e[0]+r[0]/2)*n,c.origin+(e[2]+r[2]/2)*n],follow(e,t){let{gridStart:n=[0,0],driftCells:i=[0,0]}=t,[a,o]=[n[0]+s.before,n[1]+c.before];if(Math.min(a,o)<0||a+r[0]>s.cells||o+r[2]>c.cells)throw new b(`invalid-option`,`The detailArea of the water left the world`);e.moveWindow([a,0,o]),e.setBorrowedShift([i[0]+s.before,0,i[1]+c.before])}}}(e,this.#e.world):null,{tank:r,tankOrigin:i,worldSize:a}=n??{...e,worldSize:void 0},{terrain:o}=this.#e;if(o&&!n)throw new b(`invalid-option`,`terrain needs an endless sea`);let s=new Si(o?{...this.#e,fill:[]}:this.#e,r,t),c=o&&function(e,t,n){let{resolution:r=.5,seaLevel:i,depth:a,reach:o=9,give:s=.05,pavement:c}=e;for(let[e,t]of Object.entries({resolution:r,depth:a,reach:o}))if(!(t>0))throw new b(`invalid-option`,`terrain.${e} must be greater than 0`);return{resolution:r,seaLevel:i,depth:a,reach:o,blend:Math.max(e.blend??2,0),give:s,edgeLine:e.edgeLine??0,pavement:c===void 0?t.length:n(c),wetness:t.map(({wetness:e})=>e),pointAt:(t,r)=>{let i=e.at(t,r);if(!Number.isFinite(i.height)||!Number.isFinite(i.bed))throw new b(`invalid-option`,`The height of a terrain is not a number`);let a=n(i.material);return{height:Math.max(i.height,0),bed:Math.min(Math.max(i.bed,0),Math.max(i.height,0)),material:a,cover:i.cover===void 0?a:n(i.cover),pavement:c===void 0?ns:i.toPavement??ns,exposure:Math.min(Math.max(i.exposure??1,0),1),isDry:i.isDry??!1}}}}(o,s.materials,e=>s.materialIndex(e)),{cellSize:l,gridSize:u,isLooped:d}=e,f=as(e,this.#e.performance,t,s.height),p=_({tank:r,tankOrigin:i,cellSize:l,timeStep:e.timeStep/f,gridSize:u,isLooped:d,...a&&{worldSize:a}},s.maxFill,t.stepMargin),m=c?{...p,maxParticles:function(e,t){let n=2*e.reach/t+32;return Math.ceil(n**2*(e.depth/t+1)*4*1.1)}(c,l)}:p,{seepage:h,erosionSpeed:g}=this.#e,{result:v,compiled:y}=function(e,t){let n=[];ee.set(e,n);try{return{result:t(),compiled:Promise.all(n)}}finally{ee.delete(e)}}(e.device,()=>{let n=s.createSimulation(e.device,m,e.gravity,{shared:e,stepsPerWaterStep:f,seepage:h,erosionSpeed:g,land:c,seabed:e.seabed??void 0});return{simulation:n,renderer:new Eo(n,{kind:`layer`},{...t,appearance:Ci(this.#n)})}}),{simulation:x,renderer:C}=v;return this.#r={pile:s,simulation:x,renderer:C},y.catch(()=>void 0),{ready:y,beginFrame:(t,r)=>{n&&n.follow(x,r),x.setGravity(r.gravity),x.setStir(r.stir),x.borrowColliders(r.slots),x.setColliders(this.colliders,r.elapsed),c&&n&&x.setFocus(this.focus??n.middle(x),function(e,t,n){return e.flatMap(({solid:e,min:r,max:i})=>{let a=t.indexOf(e);if(a!==-1)return[{collider:a,min:r,max:i}];let o=n.indexOf(e);return o===-1?[]:[{collider:32+o,min:r,max:i}]})}(this.holds,x.colliders.slots,r.slots)),C.setColliders(x.colliders.slots,r.slots);let i=r.substeps*e.timeStep;c||s.emit(x,this.#t,this.emitters,i),x.beginFrame(t)},substep:e=>{for(let t=1;t<=f;t++)x.substep(e,t===f)},render:(e,t,n,r)=>{C.setModels(this.models);let[i,a]=C.render(e,t,n,r*f);return x.colliders.recordRead(e),Promise.resolve().then(()=>x.colliders.finishRead()),{color:i,distance:a}},occupies:(e,t,n)=>vi(s.layers,e,t,n)||vi(s.layers,e,t-l/2,n),reset:()=>{x.clear(),x.colliders.reset(),s.pour(x)},destroy:()=>{C.destroy(),x.destroy(),this.#r=null}}}};function as({cellSize:e,timeStep:t,gravity:n,tank:r},i,{firmness:a,stepHeight:o,stepMargin:s},l){if(typeof i!=`object`||i.firmness===void 0)return 1;let u=function(e){let{cellSize:t,gravity:n,height:r,firmness:i,stepMargin:a}=e;if(!(i>=.25&&i<=100))throw new b(`invalid-option`,`firmness must be between 0.25 and 100`);let o=Math.max(c(n),g),s=d*Math.sqrt(o*r*i);return a*t/s}({cellSize:e,gravity:n,height:o===`fill`?Math.max(l,.2*r.height):r.height,firmness:a,stepMargin:s});return Math.max(Math.ceil(t/u-.05),1)}var M=class extends Error{code;name=`WaterError`;constructor(e,t,n){super(t,n),this.code=e}},os=class{#e;#t;#n=!1;#r=!1;#i=0;#a=null;constructor(e,t){this.#e=t,this.#t=new IntersectionObserver(e=>{this.#r=e.at(-1)?.isIntersecting??!1,this.#o()}),this.#t.observe(e)}get running(){return this.#n}set running(e){this.#n=e,this.#o()}destroy(){this.#t.disconnect(),this.running=!1}#o(){let e=this.#n&&this.#r;e&&!this.#i?(this.#a=null,this.#i=requestAnimationFrame(this.#s)):!e&&this.#i&&(cancelAnimationFrame(this.#i),this.#i=0)}#s=e=>{this.#i=requestAnimationFrame(this.#s);let t=this.#a===null?0:(e-this.#a)/1e3;this.#a=e,this.#e(t)}},ss=new WeakMap,cs=class{label;#e;#t=null;constructor(e,t,n,r){this.label=t,this.#e=n,ss.get(e)?.push(r().then(e=>{this.#t??=e}))}get handle(){return this.#t??=this.#e()}},ls=class{#e;#t=null;constructor(e){this.#e=e}get handle(){return this.#t??=this.#e()}};function us(e,t){let n=[];ss.set(e,n);try{return{result:t(),compiled:Promise.all(n)}}finally{ss.delete(e)}}async function ds(e=[]){let t=globalThis.navigator?.gpu;if(!t)throw new M(`unsupported`,`WebGPU is not available in this browser`);let n=await t.requestAdapter({powerPreference:`high-performance`});if(!n)throw new M(`unsupported`,`No compatible GPU was found`);try{return await n.requestDevice({label:`webgpu-water-physics`,requiredFeatures:e.filter(e=>n.features.has(e)),requiredLimits:{maxBufferSize:n.limits.maxBufferSize,maxStorageBufferBindingSize:n.limits.maxStorageBufferBindingSize}})}catch(e){throw new M(`unsupported`,`The GPU device could not be created`,{cause:e})}}var fs=[`validation`,`internal`,`out-of-memory`];async function ps(e,t){for(let t of fs)e.pushErrorScope(t);let n,r;try{n=us(e,t)}finally{r=fs.map(()=>e.popErrorScope())}let i=n.compiled.then(()=>null,e=>e),a=[...await Promise.all(r),await i].find(e=>e!==null);if(a)throw new M(`gpu-error`,a.message);return n.result}var N=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],ms=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],P=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],hs=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],gs=e=>Math.sqrt(hs(e,e)),_s=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];function vs(e){let t=gs(e);if(t===0)throw RangeError(`Cannot normalize a zero-length vector`);return P(e,1/t)}var ys=.35,bs=.14,xs=6,Ss=class{#e;#t;#n;#r;#i=new AbortController;#a=null;constructor(e,t,n,r){if(this.#e=e,this.#t=t,this.#n=n,this.#r=r,!r.stir&&!r.orbit)return;e.style.touchAction=`pan-y`;let{signal:i}=this.#i;e.addEventListener(`pointerdown`,e=>this.#o(e),{signal:i}),e.addEventListener(`pointermove`,e=>this.#s(e),{signal:i}),e.addEventListener(`pointerup`,e=>this.#c(e),{signal:i}),e.addEventListener(`pointercancel`,e=>this.#c(e),{signal:i}),r.orbit&&e.addEventListener(`contextmenu`,e=>e.preventDefault(),{signal:i})}stir(e){let t=this.#a;if(t?.mode!==`stir`||e<=0)return null;let n=this.#u(t.x,t.y),{target:r,position:i,forward:a}=this.#l(),o=((e,t)=>N(e.origin,P(e.direction,t)))(n,hs(ms(r,i),a)/hs(n.direction,a)),s=P(ms(o,t.previousPoint??o),1/e);t.previousPoint=o;let c=Math.sqrt(hs(s,s)),{min:l,max:u}=this.#n();return{...n,velocity:c>xs?P(s,xs/c):s,radius:(u[1]-l[1])*bs}}destroy(){this.#i.abort(),this.#a=null}#o(e){if(this.#a)return;let{min:t,max:n}=this.#n(),r=function(e,t,n){let r=0,i=1/0;for(let a of[0,1,2]){let o=1/e.direction[a],s=(t[a]-e.origin[a])*o,c=(n[a]-e.origin[a])*o;r=Math.max(r,Math.min(s,c)),i=Math.min(i,Math.max(s,c))}return r<=i}(this.#u(e.clientX,e.clientY),t,n),i=this.#r.stir&&r&&e.button===0?`stir`:`orbit`;(i!==`orbit`||this.#r.orbit)&&(this.#a={mode:i,pointerId:e.pointerId,x:e.clientX,y:e.clientY,previousPoint:null},this.#e.setPointerCapture(e.pointerId))}#s(e){let t=this.#a;t?.pointerId===e.pointerId&&(t.mode===`orbit`&&(this.#t.azimuth-=(e.clientX-t.x)*ys,this.#t.elevation+=(e.clientY-t.y)*ys),t.x=e.clientX,t.y=e.clientY)}#c(e){this.#a?.pointerId===e.pointerId&&(this.#a=null)}#l(){let{position:e,forward:t}=this.#t.frame(this.#d());return{position:e,forward:t,target:this.#t.target}}#u(e,t){let n=this.#e.getBoundingClientRect(),r=(e-n.left)/n.width*2-1,i=1-(t-n.top)/n.height*2;return this.#t.ray(r,i,this.#d())}#d(){return this.#e.clientWidth/this.#e.clientHeight}};function Cs(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}var ws={stepSize:.5,maxWaterDepth:`tank`,compactParticles:!1,maxFoam:2**18,liveFoamOnly:!0,sortInterval:16,skipHiddenParticles:!0,smoothMotion:!0,surfaceScale:1,causticsInterval:1,targetFps:0,minPixelRatio:.75},Ts={...ws,stepSize:.6,compactParticles:!0,causticsInterval:2},Es={quality:ws,balanced:Ts,speed:{...Ts,stepSize:.65,maxWaterDepth:`water`,maxFoam:2**15,surfaceScale:.5,targetFps:30}},ec={stepSize:[.1,.7],maxFoam:[1,2**22],sortInterval:[0,1/0],surfaceScale:[.25,1],causticsInterval:[1,1/0],targetFps:[0,1/0],minPixelRatio:[.1,1/0]};function tc(e={}){let{preset:t=`quality`,...n}=typeof e==`string`?{preset:e}:e;if(!(t in Es))throw new M(`invalid-option`,`Unknown performance preset "${String(t)}"`);return nc(Es[t],n)}function nc(e,t){let n=Object.entries(t).filter(([,e])=>e!==void 0),r={...e,...Object.fromEntries(n)};for(let[e,[t,n]]of Object.entries(ec)){let i=r[e];if(!(i>=t&&i<=n))throw new M(`invalid-option`,`${e} must be between ${t} and ${n}`)}if(typeof r.maxWaterDepth==`number`&&!(r.maxWaterDepth>0))throw new M(`invalid-option`,`maxWaterDepth must be greater than 0`);return r}function rc(e){let t=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e)?.[1];if(!t)throw new M(`invalid-option`,`"${e}" is not a #rgb or #rrggbb color`);let n=t.length===3?t.replace(/./g,`$&$&`):t,r=e=>{let t=parseInt(n.slice(e,e+2),16)/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4};return[r(0),r(2),r(4)]}var ic=.3;function ac(e,t){let{waterColor:n=`#5aa9b8`,clarity:r=t*1.8,floorColor:i=`#d3dcdb`,colliderColor:a=`#e2572b`,foam:o=1,foamSpeed:s=1,background:c=`transparent`,haze:l}=e,u=c!==`transparent`&&c!==`sky`,d=rc(n),f=e=>-Math.log(Math.max(e,.001))/r;return{absorption:[f(d[0]),f(d[1]),f(d[2])],scatter:[d[0]*ic,d[1]*ic,d[2]*ic],floor:i===null?null:rc(i),solid:rc(a),foam:Math.max(o,0),foamSpeed:Math.max(s,.01),background:u?[...rc(c),1]:[0,0,0,0],showsSky:c===`sky`,haze:l===void 0?null:Math.max(l,0)}}var oc=30*Math.PI/180,sc=2,cc=88,lc=Math.PI/180,uc=1.06,dc=class{azimuth;zoom;#e;target;#t;#n;#r;constructor(e,t,n={},r={}){this.#r=r.viewDistance,this.#t=P(N(e,t),.5),this.target=this.#t,this.#n=P(ms(t,e),.5),this.azimuth=n.azimuth??28,this.zoom=n.zoom??1,this.#e=0,this.elevation=n.elevation??22}get elevation(){return this.#e}set elevation(e){this.#e=Math.min(Math.max(e,sc),cc)}frame(e,t=[0,0,0]){let n=Math.tan(oc/2),r=n*e,i=this.azimuth*lc,a=this.#e*lc,o=[-Math.sin(i)*Math.cos(a),-Math.sin(a),-Math.cos(i)*Math.cos(a)],s=vs(_s(o,[0,1,0])),c=_s(s,o),l=this.#i(o,s,c,r,n)*uc/this.zoom,u=ms(this.target,t),d=ms(u,P(o,l)),f=this.#r??gs(this.#n)*1.5+gs(ms(this.target,this.#t)),p=Math.max(l-f,l*.01);return{position:d,forward:o,right:P(s,r),up:P(c,n),view:function(e,t){let n=vs(ms(e,t)),r=vs(_s([0,1,0],n)),i=_s(n,r);return[r[0],i[0],n[0],0,r[1],i[1],n[1],0,r[2],i[2],n[2],0,-hs(r,e),-hs(i,e),-hs(n,e),1]}(d,u),projection:(function(e,t,n,r){let i=1/Math.tan(e/2),a=r/(n-r);return[i/t,0,0,0,0,i,0,0,0,0,a,-1,0,0,n*a,0]})(oc,e,p,l+f)}}#i(e,t,n,r,i){let[a,o,s]=this.#n,c=0;for(let l of[-a,a])for(let a of[-o,o])for(let o of[-s,s]){let s=[l,a,o],u=Math.abs(hs(s,t))/r,d=Math.abs(hs(s,n))/i;c=Math.max(c,Math.max(u,d)-hs(s,e))}return c}ray(e,t,n){let{position:r,forward:i,right:a,up:o}=this.frame(n);return{origin:r,direction:vs(N(i,N(P(a,e),P(o,t))))}}},fc=.75,pc=.92,mc=.8,hc=1.04,gc=1,_c=class{scale=1;#e=0;#t=0;#n=0;#r=4;#i=null;update(e,t,n){if(t===0)return this.#o(1);if(e<=0||e>gc||(this.#e+=e,this.#n+=e,this.#t++,this.#e<fc))return!1;let r=this.#t/this.#e;return this.#e=0,this.#t=0,this.#a(r,r>=t*pc,n)}#a(e,t,n){let r=this.#i;if(this.#i=null,r&&r.scale<this.scale&&!t)return this.#r*=2,this.#o(r.scale);if(r&&r.scale>this.scale&&!t&&e<r.fps*hc)return this.#r*=2,this.#o(r.scale),this.#n=-this.#r,!0;let i=t?this.#n>this.#r?Math.min(this.scale/mc,1):this.scale:this.#n<0?this.scale:Math.max(this.scale*mc,Math.min(n,1));return i!==this.scale&&(this.#i={fps:e,scale:this.scale},this.#o(i))}#o(e){return e!==this.scale&&(this.scale=e,this.#n=0,!0)}},vc={f32:{size:4,align:4},u32:{size:4,align:4},vec2f:{size:8,align:8},vec3f:{size:12,align:16},vec2u:{size:8,align:8},vec2i:{size:8,align:8},vec3u:{size:12,align:16},vec3i:{size:12,align:16},vec4f:{size:16,align:16},vec4u:{size:16,align:16},mat3x3f:{size:48,align:16},mat4x4f:{size:64,align:16}},yc=new Set([`u32`,`vec2u`,`vec2i`,`vec3u`,`vec3i`,`vec4u`]),bc=(e,t)=>Math.ceil(e/t)*t;function xc(e,t){let n={},r=[],i=0;for(let[e,a]of Object.entries(t)){let{size:t,align:o}=vc[a];i=bc(i,o),n[e]=i,r.push(`  ${r.length===0?`@align(16) `:``}${e}: ${a},`),i+=t}return{name:e,fields:t,offsets:n,size:bc(i,16),wgsl:`struct ${e} {
${r.join(`
`)}
}
`}}function Sc({name:e,fields:t},n){return`fn load${e}(index: u32) -> ${e} {
  var item: ${e};
${Object.keys(t).map(e=>`  item.${e} = ${n}[index].${e};
`).join(``)}  return item;
}
`}function Cc({name:e,fields:t},n){return`fn store${e}(index: u32, item: ${e}) {
${Object.keys(t).map(e=>`  ${n}[index].${e} = item.${e};
`).join(``)}}
`}var wc=class{layout;length;data;#e;#t;constructor(e,t=1){this.layout=e,this.length=t,this.data=new ArrayBuffer(e.size*t),this.#e=new Float32Array(this.data),this.#t=new Uint32Array(this.data)}set(e,t){if(e<0||e>=this.length)throw RangeError(`Struct index ${e} is invalid`);for(let n of Object.keys(t)){let r=t[n],i=this.layout.fields[n];if(r===void 0||i===void 0)continue;let a=yc.has(i)?this.#t:this.#e,o=(e*this.layout.size+this.layout.offsets[n])/4;typeof r==`number`?a[o]=r:a.set(r,o)}}},Tc=xc(`Frame`,{view:`mat4x4f`,projection:`mat4x4f`,cameraPosition:`vec3f`,particleRadius:`f32`,cameraForward:`vec3f`,cellSize:`f32`,cameraRight:`vec3f`,thicknessScale:`f32`,cameraUp:`vec3f`,tankMin:`vec3f`,tileSize:`f32`,tankMax:`vec3f`,floorThickness:`f32`,absorption:`vec3f`,scatter:`vec3f`,floorColor:`vec3f`,background:`vec4f`,resolution:`vec2f`,foamAmount:`f32`,ahead:`f32`,usesSurfaceList:`u32`,seaDepth:`f32`,windowMin:`vec2f`,windowMax:`vec2f`,boundsMin:`vec3f`,boundsMax:`vec3f`,driftCells:`vec2i`,seabedCorner:`vec2f`,seabedScale:`f32`,haze:`f32`,showsSky:`u32`});function Ec(e,t){let{label:n,geometry:r,depthFormat:i,constants:a}=t,o=e.createShaderModule({label:n,code:t.code.join(`
`)}),s={label:n,layout:`auto`,vertex:{module:o,entryPoint:r===`quads`?`vertexMain`:`fullscreenVertex`,...a&&r===`quads`&&{constants:a}},fragment:{module:o,entryPoint:`fragmentMain`,targets:[t.target],...a&&{constants:a}},primitive:{topology:r===`quads`?`triangle-strip`:`triangle-list`},...i&&{depthStencil:{format:i,depthCompare:`less`,depthWriteEnabled:!0}}};return new cs(e,n,()=>e.createRenderPipeline(s),()=>e.createRenderPipelineAsync(s))}function el(e,t,n){return new ls(()=>e.createBindGroup({layout:t.handle.getBindGroupLayout(0),entries:n.map((e,t)=>({binding:t,resource:e}))}))}function tl(e,{target:t,depth:n},...r){let i=e.beginRenderPass({label:r[0]?.pipeline.label,colorAttachments:[{view:t,loadOp:`clear`,storeOp:`store`}],...n&&{depthStencilAttachment:{view:n,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`discard`}}});for(let{pipeline:e,bindings:t,quads:n}of r)i.setPipeline(e.handle),i.setBindGroup(0,t.handle),n===void 0?i.draw(3):typeof n==`number`?i.draw(4,n):i.drawIndirect(n,0);i.end()}var nl=class{device;width;height;#e=[];constructor(e,t,n){this.device=e,this.width=t,this.height=n}createView(e,t,n=1){let r=this.device.createTexture({label:e,format:t,size:[Math.ceil(this.width/n),Math.ceil(this.height/n)],usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});return this.#e.push(r),r.createView()}destroy(){for(let e of this.#e)e.destroy()}},rl=[0,0,0,1];function il([e,t,n,r],i){let a=[e,t,n],o=P(_s(a,i),2);return N(N(i,P(o,r)),_s(a,o))}var al=[[1,0],[.77,.66],[.49,1],[.18,.83],[.03,.2]],ol={sphere:1,box:2,workboat:3,dinghy:4,freighter:5,bucket:7,container:8},sl={dinghy:.3,workboat:.36,freighter:.41},cl=({model:e=`workboat`})=>e,ll=e=>e.shape===`bucket`||e.shape===`box`&&e.hollow===!0;function ul({position:e,rotation:t,size:n},r){let i=ms(r,e),[a,o,s,c]=t??rl;return il([-a,-o,-s,c],i).every((e,t)=>Math.abs(e)<n[t]/2)}var dl=xc(`SimulationParams`,{gridSize:`vec3u`,particleCount:`u32`,gravity:`vec3f`,restDensity:`f32`,stiffness:`f32`,viscosity:`f32`,stirOrigin:`vec3f`,stirRadius:`f32`,stirDirection:`vec3f`,stirStrength:`f32`,stirVelocity:`vec3f`,timeStep:`f32`,cellSize:`f32`,substeps:`u32`,densityCorrection:`f32`,isLooped:`u32`,streamSpeed:`f32`,streamStrength:`f32`,streamReach:`f32`,hasSea:`u32`,worldSize:`vec3f`,waterDepth:`f32`,windowOrigin:`vec3i`,edgeWidth:`f32`,previousOrigin:`vec3i`,openSides:`vec4f`,previousOpenSides:`vec4f`,drawnOrigin:`vec2f`,drawnInset:`f32`,isFresh:`u32`,foamSpeed:`f32`,unsquashedDepth:`f32`,tilt:`vec2f`,isEndless:`u32`,shift:`vec3i`,gridOffset:`vec3u`,seaOffset:`vec2u`,hasSeabed:`u32`,seabedCorner:`vec2f`,seabedScale:`f32`}),fl=xc(`SwellWave`,{slope:`vec2f`,phase:`f32`,frequency:`f32`,amplitude:`f32`,steepness:`f32`}),pl=xc(`FoamParticle`,{position:`vec3f`,life:`f32`,velocity:`vec3f`,wetness:`f32`}),ml=xc(`Collider`,{center:`vec3f`,shape:`u32`,extent:`vec3f`,radius:`f32`,velocity:`vec3f`,inverseMass:`f32`,angularVelocity:`vec3f`,steady:`f32`,keelGap:`f32`,rotation:`vec4f`,inverseInertia:`vec3f`,push:`vec3f`,twist:`vec3f`,lift:`vec3f`,rise:`vec3f`}),hl=pl.wgsl+Sc(pl,`foam`),gl=Cc(pl,`foam`),_l=al.map(([e,t])=>`vec2f(${e}, ${t})`).join(`, `),vl=ml.wgsl+Sc(ml,`colliders`)+`const MAX_COLLIDERS = 16;
var<private> BUCKET_PROFILE: array<vec2f, ${al.length}> = array(${_l});
`,yl=`${fl.wgsl}const MAX_SWELLS = 8u;
`,bl=Cc(ml,`colliders`),xl=`// Shapes of the solids. Used by the solver to push water and by the renderer to draw them.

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
`,Sl=`// Waves that cross the whole sea. They are an exact solution on their own, so they are simply added to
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
`,Cl=`// Between the four nearest pixels, since this format cannot be sampled. \`place\` is in pixels. Outside of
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
`,wl=`// How the picture turns from the sea into the particles.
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
`,Tl=`// The sea outside the window of the particles, as one quad per cell. More quads along the walls of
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
  let roughness = grain(corner.point) * nearParticles(xz);
  let dive = DIVE * smoothstep(0.5, 1.0, here.a);
  let waves = sea.x + sea.y * frame.ahead + roughness + SURFACE_OFFSET - dive;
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
`,El=48,eu=({sea:e})=>e?.horizon??0;function tu({device:e,config:t,sea:n,seabed:r,colliders:i},a,o,{format:s,depthFormat:c,fromAbove:l}){if(!n)return null;let u=t.sea?.isEndless&&!l?El:0,[d,,f]=t.worldSize,p=Ec(e,{label:`sea surface`,code:[Tc.wgsl,yl,Sl,Cl,wl,vl,xl,Tl],geometry:`quads`,target:{format:s},depthFormat:c,constants:{fromAbove:Number(l),outerRings:u,outerReach:eu(t)/t.cellSize-Math.max(d,f)/2}}),m=(d+2*u)*(f+2*u),h=u>0?0:2*(d+f);return{pipeline:p,bindings:el(e,p,[{buffer:a},o.map,o.sampler,{buffer:n.swells},r.texture.createView(),{buffer:i.buffer}]),quads:m+h}}var nu=`// Gaussian blur along one axis that skips dry pixels.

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
`,ru=`// How much the water surface concentrates sunlight on the floor below it.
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
`,iu=`@vertex
fn fullscreenVertex(@builtin(vertex_index) vertex: u32) -> @builtin(position) vec4f {
  // One triangle that covers the screen.
  let corner = vec2f(f32((vertex << 1u) & 2u), f32(vertex & 2u));
  return vec4f(corner * 2.0 - 1.0, 0.0, 1.0);
}
`,au=`// Takes the height of the water from the map of the sea where the particles end, see merging.wgsl.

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
`,ou=`// Looks straight down and records the height of the water, in metres above the floor.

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
  if (isParked(index)) {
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
`,su=3,cu=1536,lu=`r32float`,uu=`depth32float`,du=`rg16float`,fu=class{output;#e;#t;#n;constructor(e,t,n,r,i,a){let{device:o,config:s}=e,[c,,l]=s.worldSize,u=Math.min(su,cu/Math.max(c,l));this.#e=new nl(o,Math.ceil(c*u),Math.ceil(l*u));let d=this.#e.createView(`surface height`,lu),f=this.#e.createView(`surface height scratch`,lu),p=this.#e.createView(`surface height depth`,uu);this.output=this.#e.createView(`caustics`,du);let m=Ec(o,{label:`surface height`,code:[...r.modules,ou],geometry:`quads`,target:{format:lu},depthFormat:uu}),h=(e,t)=>Ec(o,{label:`blur height`,code:[iu,nu],geometry:`fullscreen`,target:{format:lu},constants:{directionX:e,directionY:t}}),g=h(1,0),_=h(0,1),v=Ec(o,{label:`merge heights`,code:[n,iu,wl,au],geometry:`fullscreen`,target:{format:lu}}),y=Ec(o,{label:`caustics`,code:[n,iu,ru],geometry:`fullscreen`,target:{format:du}}),b={buffer:t},x=el(o,m,r.resources),S=(e,t,n)=>{let r=el(o,e,t);return t=>tl(t,{target:n},{pipeline:e,bindings:r})};this.#t=(e,t)=>{tl(e,{target:d,depth:p},{pipeline:m,bindings:x,quads:t},...a?[a]:[])},this.#n=[S(g,[d],f),S(_,[f],d),...a?[S(v,[b,d,i.map,i.sampler],f)]:[],S(y,[b,a?f:d],this.output)]}render(e,t){this.#t(e,t);for(let t of this.#n)t(e)}destroy(){this.#e.destroy()}},pu=`// Quadratic B-spline kernel over the 3x3x3 nodes around a particle. Nodes sit at cell centres.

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
`,mu=`// Moves the foam with the water. Runs once per frame, so velocities cover several substeps.\r
\r
@group(0) @binding(0) var<uniform> params: SimulationParams;\r
@group(0) @binding(1) var<storage, read_write> foam: array<FoamParticle>;\r
// xyz is velocity, w is mass.\r
@group(0) @binding(2) var<storage, read> grid: array<vec4f>;\r
@group(0) @binding(3) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;\r
@group(0) @binding(4) var<storage, read_write> list: FoamList;\r
// Speeds between the cells of the sea, see sea-flows.wgsl. Empty without a sea.\r
@group(0) @binding(5) var<storage, read> flows: array<vec2f>;\r
\r
// Share of full water around a bubble. Below the first value it flies, above the second it is held\r
// by the water. The surface itself is near one half.\r
const IN_WATER = vec2f(0.1, 0.35);\r
const SURFACE = 0.55;\r
// How fast bubbles come up, in m/s.\r
const RISE_SPEED = 0.5;\r
const WALL_MARGIN = 0.01;\r
// Cells from a point to the furthest grid node that it reads.\r
const STENCIL_REACH = 1.5;\r
\r
// The water around a bubble.\r
struct Surroundings {\r
  velocity: vec3f,\r
  // Share of full water.\r
  wetness: f32,\r
}\r
\r
fn particlesAt(position: vec3f) -> Surroundings {\r
  let sides = sideDistances(position.xz, params.windowOrigin);\r
  if (params.hasSea == 1 && min(min(sides.x, sides.y), min(sides.z, sides.w)) < 1.0) {\r
    // Out at sea there are no particles, only a surface.\r
    return Surroundings(vec3f(0.0), clamp(0.5 + 0.6 * (params.waterDepth - position.y), 0.0, 1.0));\r
  }\r
  let weights = weightsAt(fractionAt(position));\r
  let nodes = nodesAround(vec3i(floor(position)));\r
  var momentum = vec3f(0.0);\r
  var mass = 0.0;\r
  for (var z = 0; z < 3; z++) {\r
    for (var y = 0; y < 3; y++) {\r
      for (var x = 0; x < 3; x++) {\r
        let weight = weights[x].x * weights[y].y * weights[z].z;\r
        let value = grid[nodeIndex(nodes, x, y, z)];\r
        momentum += value.xyz * nodeMirror(nodes, x, y, z) * value.w * weight;\r
        mass += value.w * weight;\r
      }\r
    }\r
  }\r
  return Surroundings(momentum / max(mass, 1e-6), mass / params.restDensity);\r
}\r
\r
fn seaFlowAt(position: vec2f) -> vec2f {\r
  // Flows along x are known at the west side of a cell and those along z at the north side.\r
  let x = position - vec2f(0.0, 0.5);\r
  let z = position - vec2f(0.5, 0.0);\r
  let cellX = vec2i(floor(x));\r
  let cellZ = vec2i(floor(z));\r
  var flow = vec2f(0.0);\r
  for (var i = 0; i < 4; i++) {\r
    let step = vec2i(i & 1, i >> 1);\r
    let weightX = mix(1.0 - fract(x), fract(x), vec2f(step));\r
    let weightZ = mix(1.0 - fract(z), fract(z), vec2f(step));\r
    flow.x += weightX.x * weightX.y * flows[seaIndex(cellX + step)].x;\r
    flow.y += weightZ.x * weightZ.y * flows[seaIndex(cellZ + step)].y;\r
  }\r
  return flow;\r
}\r
\r
// The particles slow down towards the sea, which carries on with what they lose. Foam that only followed\r
// the particles would pile up along the edge.\r
fn waterAt(position: vec3f) -> Surroundings {\r
  var water = particlesAt(position);\r
  if (params.hasSea == 1) {\r
    let flow = seaFlowAt(position.xz);\r
    water.velocity *= particleShare(position.xz, params.windowOrigin, params.openSides);\r
    water.velocity += vec3f(flow.x, 0.0, flow.y);\r
  }\r
  return water;\r
}\r
\r
// Whether a bubble is in an open container without any water where it is. The walls are thin, so\r
// what is measured next to one also counts the water on its other side. Further in, it does not.\r
fn isInDryHold(collider: Collider, position: vec3f) -> bool {\r
  if (collider.shape != SHAPE_CONTAINER) {\r
    return false;\r
  }\r
  let local = unrotate(collider.rotation, position - collider.center);\r
  let room = collider.extent.xz - CONTAINER_WALL;\r
  if (any(abs(local.xz) > room) || abs(local.y) > collider.extent.y) {\r
    return false;\r
  }\r
  let reach = max(room - STENCIL_REACH, vec2f(0.0));\r
  let inner = clamp(local.xz, -reach, reach);\r
  let place = collider.center + rotate(collider.rotation, vec3f(inner.x, local.y, inner.y));\r
  return waterAt(place).wetness < IN_WATER.x;\r
}\r
\r
@compute @workgroup_size(64)\r
fn main(@builtin(global_invocation_id) id: vec3u) {\r
  if (id.x >= select(CAPACITY, list.previousCount, LIVE_ONLY)) {\r
    return;\r
  }\r
  let place = select(id.x, list.places[list.previousStart + id.x], LIVE_ONLY);\r
  var bubble = loadFoamParticle(place);\r
  if (bubble.life <= 0.0) {\r
    return;\r
  }\r
  let steps = f32(params.substeps);\r
\r
  let water = waterAt(bubble.position);\r
  let wetness = water.wetness;\r
  let held = smoothstep(IN_WATER.x, IN_WATER.y, wetness);\r
  let flying = bubble.velocity + params.gravity * steps;\r
  var carried = water.velocity;\r
  // Bubbles rise until they reach the surface, then stay there.\r
  let rise = clamp((wetness - SURFACE) * 4.0, -0.5, 1.0) * RISE_SPEED;\r
  carried.y += rise * params.timeStep / params.cellSize;\r
  bubble.velocity = mix(flying, carried, held);\r
  bubble.position += bubble.velocity * steps;\r
\r
  for (var i = 0u; i < MAX_COLLIDERS; i++) {\r
    if (colliders[i].shape == SHAPE_NONE) {\r
      continue;\r
    }\r
    let collider = loadCollider(i);\r
    let surface = colliderSurface(collider, bubble.position);\r
    if (surface.distance < 0.0) {\r
      bubble.position -= surface.normal * surface.distance;\r
      // Spray that lands on something dry is gone.\r
      bubble.life *= held;\r
    }\r
    if (isInDryHold(collider, bubble.position)) {\r
      bubble.life = 0.0;\r
    }\r
  }\r
\r
  let size = params.worldSize;\r
  if (params.isLooped == 1) {\r
    bubble.position.x -= size.x * floor(bubble.position.x / size.x);\r
  }\r
  // Spray over the edge of the tank falls back along the wall. The top is open.\r
  let limit = vec3f(size.x, 1e6, size.z) - WALL_MARGIN;\r
  // An endless sea has no walls to stop at. What the tank leaves behind is gone.\r
  if (params.isEndless == 1 && any(bubble.position.xz != clamp(bubble.position.xz, vec2f(0.0), size.xz))) {\r
    bubble.life = 0.0;\r
  }\r
  bubble.position = clamp(bubble.position, vec3f(WALL_MARGIN), limit);\r
\r
  // Under water, bubbles cannot pop.\r
  let submerged = smoothstep(0.7, 0.95, wetness);\r
  bubble.wetness = wetness;\r
  bubble.life -= params.timeStep * steps * (1.0 - 0.8 * submerged);\r
  storeFoamParticle(place, bubble);\r
  if (bubble.life > 0.0) {\r
    list.places[list.start + atomicAdd(&list.count, 1u)] = place;\r
  }\r
}\r
`,hu=`// Water outside the window: a height for every cell of the tank, and the flow between them.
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
`,gu=`// Water that is torn or folded at the surface takes in air. Runs once per frame.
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
  let calm = max(params.foamSpeed, 0.01);
  let speed = toMetres * length(particle.velocity);
  let nearSurface = 1.0 - smoothstep(0.75, 0.95, particle.density / params.restDensity);
  return nearSurface *
    smoothstep(TURBULENCE.x, TURBULENCE.y, shear / calm) *
    smoothstep(SPEED.x, SPEED.y, speed / calm);
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= params.particleCount || isParked(id.x)) {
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
`,_u=`// Turns the list of foam that the last frame made into the one that this frame goes through, and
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
`,vu=`// The grid is a window onto the tank. Usually it covers all of it and starts at zero.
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
`,yu=64;function F(e,t,n,r){return xu(e,bu(e,t,n),r)}function bu(e,t,n){let r=[dl.wgsl,...n].join(`
`),i={label:t,layout:`auto`,compute:{module:e.createShaderModule({label:t,code:r})}};return new cs(e,t,()=>e.createComputePipeline(i),()=>e.createComputePipelineAsync(i))}function xu(e,t,n){return{pipeline:t,bindings:new ls(()=>e.createBindGroup({label:t.label,layout:t.handle.getBindGroupLayout(0),entries:n.map((e,t)=>({binding:t,resource:`mapAsync`in e?{buffer:e}:e}))}))}}function I(e,t,n=1){e.setPipeline(t.pipeline.handle),e.setBindGroup(0,t.bindings.handle),e.dispatchWorkgroups(Math.ceil(n/yu))}var Su=new Uint32Array([4,0,0,0,0,0,0]),Cu=e=>`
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
`,wu=Cu(`u32`),Tu=class{buffer;capacity;liveOnly;list;spawns=!0;#e=!0;#t;#n;#r;#i;#a;#o;#s;constructor(e,t){this.#t=e,this.capacity=t.capacity,this.liveOnly=t.liveOnly;let{STORAGE:n,INDIRECT:r,COPY_DST:i,COPY_SRC:a}=GPUBufferUsage,o=(t,r,o)=>e.createBuffer({label:t,size:r,usage:o|n|i|a});this.buffer=o(`foam`,this.capacity*pl.size,0),this.list=o(`foam list`,Su.byteLength+2*this.capacity*4,r),this.#n=o(`foam cursor`,4,0),this.#r=o(`foam move arguments`,12,r),this.#i=o(`no sea flows`,8,0),this.#c();let s=`const CAPACITY = ${this.capacity}u;
const LIVE_ONLY = ${this.liveOnly};
`+Cu(`atomic<u32>`);this.#a=F(e,`start foam list`,[s,_u],[this.list,this.#r]),this.#o=F(e,`spawn foam`,[s,t.format.wgsl,hl,gl,gu],[t.params,t.particles,this.buffer,this.#n,this.list]),this.#s=F(e,`move foam`,[s,vl,xl,hl,gl,vu,hu,pu,mu],[t.params,this.buffer,t.grid,t.colliders,this.list,t.seaFlows??this.#i])}get enabled(){return this.#e}set enabled(e){this.#e&&!e&&this.clear(),this.#e=e}step(e,t){this.#e&&(I(e,this.#a),this.liveOnly?function(e,t,n){e.setPipeline(t.pipeline.handle),e.setBindGroup(0,t.bindings.handle),e.dispatchWorkgroupsIndirect(n,0)}(e,this.#s,this.#r):I(e,this.#s,this.capacity),this.spawns&&I(e,this.#o,t))}clear(){this.#c();let e=this.#t.createCommandEncoder({label:`clear foam`});e.clearBuffer(this.buffer),this.#t.queue.submit([e.finish()])}destroy(){this.buffer.destroy(),this.list.destroy(),this.#n.destroy(),this.#r.destroy(),this.#i.destroy()}#c(){this.#t.queue.writeBuffer(this.list,0,Su)}},Eu=128,ed=9;function td(e,t,n){let r=e=>(e+ed)%ed,i=1/0,a=1/0;for(let o=-1;o<=1;o++)for(let s=-1;s<=1;s++){let c=Math.floor(t)+s,l=Math.floor(n)+o,[u,d]=e[r(l)*ed+r(c)],f=Math.hypot(c+u-t,l+d-n);f<i?[i,a]=[f,i]:f<a&&(a=f)}return[i,a]}function nd(e,t){let n=t/2,r=new Float32Array(Math.floor(n)**2);for(let i=0;i<Math.floor(n);i++)for(let a=0;a<n;a++){let o=2*(i*t+a);r[i*n+a]=(e[o]+e[o+1]+e[o+t]+e[o+t+1])/4}return r}var rd=`// Unnormalised ray whose length along the camera axis is 1, so \`depth * ray\` is a position.
fn cameraRay(pixel: vec2f) -> vec3f {
  let screen = pixel / frame.resolution * vec2f(2.0, -2.0) + vec2f(-1.0, 1.0);
  return frame.cameraForward + frame.cameraRight * screen.x + frame.cameraUp * screen.y;
}
`,id=`// Where things are drawn, which is not exactly where the solver has them.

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
`,ad=`// Adds up the foam in each pixel, at a lower resolution than the canvas. Every channel is a sum:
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
`,od=`// Reads the water surface, which may have a lower resolution than the canvas.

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
`,sd=`rgba16float`,cd=class{#e;#t;#n;#r;#i;#a;#o;constructor(e,t,n){let{device:r}=e;this.#e=r,this.#t=e,this.#n=t,this.#o=n,this.#i=function(e){let t=Math.log2(Eu)+1,n=e.createTexture({label:`foam lace`,size:[Eu,Eu],format:`r8unorm`,mipLevelCount:t,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.COPY_DST}),r=function(){let e=Cs(7),t=Array.from({length:81},()=>[e(),e()]),n=new Float32Array(16384);for(let e=0;e<Eu;e++)for(let r=0;r<Eu;r++){let[i,a]=td(t,r/Eu*ed,e/Eu*ed);n[e*Eu+r]=Math.min(1,Math.max(0,1-1.4*(a-i)))}return n}();for(let i=0,a=Eu;i<t;i++,a/=2){let t=Uint8Array.from(r,e=>Math.round(e*255));e.queue.writeTexture({texture:n,mipLevel:i},t,{bytesPerRow:a},[a,a]),r=nd(r,a)}return n}(r),this.#a=r.createSampler({addressModeU:`repeat`,addressModeV:`repeat`,magFilter:`linear`,minFilter:`linear`,mipmapFilter:`linear`});let i={srcFactor:`one`,dstFactor:`one`};this.#r=Ec(r,{label:`foam`,code:[Tc.wgsl,`const LIVE_ONLY = ${e.foam.liveOnly};
`,hl,wu,id,rd,od,ad],geometry:`quads`,target:{format:sd,blend:{color:i,alpha:i}},constants:{downscale:2}})}bind(e){return el(this.#e,this.#r,[{buffer:this.#n},{buffer:this.#t.foam.buffer},e,this.#i.createView(),this.#a,{buffer:this.#t.foam.list},this.#o.map,this.#o.sampler])}render(e,t,n){let{liveOnly:r,list:i,capacity:a}=this.#t.foam,o=r?i:a;tl(e,{target:n},{pipeline:this.#r,bindings:t,quads:o})}destroy(){this.#i.destroy()}},ld={low:4e4,medium:9e4,high:2e5,ultra:4e5},ud=4,dd=3,fd=7,pd=2.5,md=.5,hd=4194240,gd=9.81,_d=2.5,vd=.05;function yd({stiffness:e},t,n){let r=4*n/e;if(r<=0)return t;let i=1-1/fd;return((1+r*t)**i-1)/(r*i)}function bd(e,t){if(!(t>0&&Number.isFinite(t)))throw new M(`invalid-option`,`${e} must be a positive number`)}var xd=`struct SurfaceList {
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
`,Sd=`// The boats as they are drawn. They share their hull outline with the solver's solids in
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
`,Cd=`// Final image: shades the water surface and everything seen through it.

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
  let waterDistance = surfaceDepth(position.xy) * length(ray);
  var normal = vec3f(0.0);
  if (waterDistance > 0.0 && waterDistance < scene.distance) {
    let point = frame.cameraPosition + direction * waterDistance;
    let merged = mergeWithSea(surfaceNormal(position.xy, surfaceOffset(position.xy)), point);
    normal = flattenAgainstWalls(merged.normal, point);
    let water = shadeWater(pixel, position.xy / frame.resolution, direction, waterDistance, normal, merged.particles);
    color = over(water, scene.color);
  }
  color = over(shadeFoam(position.xy / frame.resolution, scene.distance, length(ray), normal), color);
  let behind = backdrop(direction);
  let distance = select(scene.distance, min(waterDistance, scene.distance), waterDistance > 0.0);
  color = mix(over(color, behind), behind, hazeAt(distance));

  // The browser blends the canvas with the page in sRGB, so encode before premultiplying.
  return vec4f(encodeSrgb(color.rgb / max(color.a, 1e-4)) * color.a, color.a);
}
`,wd=`// Distance from the camera plane to the front of the nearest particle.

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
`,Td=`// Draws each particle as a camera-facing quad that the fragment stage treats as a sphere.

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
  if (isParked(index)) {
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
`,Ed=`// Adds up how much water lies behind each pixel, in metres.

@fragment
fn fragmentMain(in: QuadVertex) -> @location(0) f32 {
  // Dividing by the scale cubed keeps the volume of each sphere the same.
  let volumeScale = frame.thicknessScale / (radiusScale * radiusScale * radiusScale);
  return 2.0 * sphereHeight(in.corner) * in.radius * volumeScale;
}
`,ef=`// The solid world around the water, traced analytically. Because it is a function of a ray and not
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
    if (colliderColors[i].a == 0.0 && intersectCollider(worldCollider(i), origin, sun) < NO_HIT) {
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
  // What was hit. Shading once, after the search, keeps the shadow loop out of the others. Some
  // compilers unroll both and take half a minute.
  var material = Material(vec3f(0.0), 0.0);
  var normal = vec3f(0.0);
  var sunColor = SUN_COLOR;

  if (frame.floorThickness > 0.0) {
    let low = vec3f(frame.boundsMin.x, -frame.floorThickness, frame.boundsMin.z);
    let high = vec3f(frame.boundsMax.x, 0.0, frame.boundsMax.z);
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
    let collider = worldCollider(i);
    if (collider.shape == SHAPE_NONE || colliderColors[i].a > 0.0) {
      continue;
    }
    let isCut = tank.near > 0.0 && colliderSurface(collider, entry).distance < 0.0;
    let distance = select(intersectCollider(collider, origin, direction), start, isCut);
    if (distance >= start && distance <= tank.far && distance < result.distance) {
      result.distance = distance;
      nearest = i;
      isFlat = isCut;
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
`,tf=`// Melts the separate spheres into one surface.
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
`,nf=.85,rf=3,af=2,of=1.8,sf=8,cf=1e4,lf=.05,uf=`r32float`,df=`r16float`,ff=`depth32float`,pf=class{#e;#t;#n;#r=new wc(Tc);#i=new Float32Array(64);#a;#o;#s;#c;#l;#u;#d;#f;#p;#m;#h;#g;#_;#v=null;#y;#b=0;#x=[0,0,0];#S=[0,0,0];constructor(e,t,n,r,i){let{device:a}=n;this.#e=a,this.#t=e,this.#n=n,this.#y=i;let o=(e,t)=>a.createBuffer({label:e,size:t,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});this.#a=o(`frame`,Tc.size),this.#o=o(`collider colors`,this.#i.byteLength),this.#u=a.createSampler({magFilter:`linear`,minFilter:`linear`}),this.#C(),this.setAppearance(r),this.#s=a.createTexture({label:`no sea`,size:[1,1],format:`rgba16float`,usage:GPUTextureUsage.TEXTURE_BINDING}),this.#c=(n.sea?.map??this.#s).createView();let s={map:this.#c,sampler:this.#u},c=(function(e,t,n){return{modules:[Tc.wgsl,e.format.wgsl,`const PARTICLES_PER_CELL = 4.0;
`,xd,id],resources:[{buffer:t},{buffer:e.particleBuffer},{buffer:e.surface.buffer},n.map,n.sampler]}})(n,this.#a,s);this.#d=function(e,t,n,r){let i=[...n.modules,Td],a={srcFactor:`one`,dstFactor:`one`},o=(t,n)=>Ec(e,{label:`smooth depth`,code:[Tc.wgsl,iu,tf],geometry:`fullscreen`,target:{format:uf},constants:{directionX:t,directionY:n}});return{depth:Ec(e,{label:`particle depth`,code:[...i,wd],geometry:`quads`,target:{format:uf},depthFormat:ff}),thickness:Ec(e,{label:`particle thickness`,code:[...i,Ed],geometry:`quads`,target:{format:df,blend:{color:a,alpha:a}},constants:{radiusScale:of,drawsHidden:+!r}}),smoothHorizontal:o(1,0),smoothVertical:o(0,1),composite:Ec(e,{label:`composite`,code:[Tc.wgsl,vl,xl,iu,rd,od,Sd,ef,wl,Cd],geometry:`fullscreen`,target:{format:t}})}}(a,t,c,n.sea!==null),this.#f=el(a,this.#d.depth,c.resources),this.#p=el(a,this.#d.thickness,c.resources),this.#l=tu(n,this.#a,s,{format:uf,depthFormat:ff,fromAbove:!1}),this.#g=new nl(a,1,1),this.#_={color:this.#g.createView(`empty backdrop`,`rgba16float`),distance:this.#g.createView(`empty backdrop distance`,uf)},this.#h=new cd(n,this.#a,s);let l=tu(n,this.#a,s,{format:uf,depthFormat:ff,fromAbove:!0});this.#m=new fu(n,this.#a,Tc.wgsl,c,s,l)}set performance(e){this.#y=e}render(e,t,n,r=this.#_){let i=this.#t.getCurrentTexture(),a=this.#T(i.width,i.height,r);this.#w(t,i,n);let{particleCount:o,surface:s,surfaceIsCurrent:c,foam:l,drift:u}=this.#n,d=c?s.buffer:o,f=u.some((e,t)=>e!==this.#x[t]);(this.#b--<=0||f)&&(this.#x=u,this.#b=this.#y.causticsInterval-1,this.#m.render(e,d));let p=this.#d;tl(e,{target:a.surface,depth:a.depth},{pipeline:p.depth,bindings:this.#f,quads:d},...this.#l?[this.#l]:[]),tl(e,{target:a.thickness},{pipeline:p.thickness,bindings:this.#p,quads:this.#l?d:o});for(let t=0;t<rf;t++)tl(e,{target:a.scratch},{pipeline:p.smoothHorizontal,bindings:a.smoothHorizontal}),tl(e,{target:a.surface},{pipeline:p.smoothVertical,bindings:a.smoothVertical});l.enabled&&this.#h.render(e,a.foamBindings,a.foam),tl(e,{target:i.createView()},{pipeline:p.composite,bindings:a.composite})}destroy(){this.#a.destroy(),this.#o.destroy(),this.#s.destroy(),this.#m.destroy(),this.#h.destroy(),this.#g.destroy(),this.#v?.textures.destroy(),this.#v=null}setAppearance(e){let{config:t}=this.#n,{tank:n,sea:r}=t,i=r?.isEndless?eu(t):0;this.#S=e.solid,this.#r.set(0,{floorThickness:e.floor?n.height*lf:0,floorColor:e.floor??[0,0,0],absorption:e.absorption,scatter:e.scatter,background:e.background,foamAmount:e.foam,haze:e.haze??i,showsSky:+!!e.showsSky})}#C(){let{tank:e,tankOrigin:t,cellSize:n,particleSpacing:r,sea:i}=this.#n.config,a=[e.width/2,e.height,e.depth/2],o=i?.isEndless??!1,s=r*nf;this.#r.set(0,{particleRadius:s,cellSize:n,thicknessScale:r**3/(4/3*Math.PI*s**3),tankMin:t,tankMax:a,boundsMin:o?[-1e4,0,-1e4]:t,boundsMax:o?[cf,e.height,cf]:a,tileSize:o?0:Math.max(e.width,e.depth)/sf})}#w(e,t,n){let{drawnArea:r,drift:i,config:a,seabed:o}=this.#n,{min:s,max:c}=r;this.#r.set(0,{view:e.view,projection:e.projection,cameraPosition:e.position,cameraForward:e.forward,cameraRight:e.right,cameraUp:e.up,resolution:[t.width,t.height],ahead:n,seaDepth:this.#n.sea?this.#n.waterDepth:0,usesSurfaceList:+!!this.#n.surfaceIsCurrent,windowMin:[s[0]-i[0],s[1]-i[2]],windowMax:[c[0]-i[0],c[1]-i[2]],driftCells:[Math.round(i[0]/a.cellSize),Math.round(i[2]/a.cellSize)],seabedCorner:o.pixelAt(a.tankOrigin[0]+i[0],a.tankOrigin[2]+i[2]),seabedScale:a.cellSize/o.pixel}),this.#e.queue.writeBuffer(this.#a,0,this.#r.data),this.#n.colliders.slots.forEach((e,t)=>{let n=e?.color?rc(e.color):this.#S;this.#i.set(n,t*4),this.#i[t*4+3]=+(e?.visible===!1)}),this.#e.queue.writeBuffer(this.#o,0,this.#i)}#T(e,t,n){let r=this.#v,{surfaceScale:i}=this.#y;if(r?.textures.width===e&&r.textures.height===t&&r.surfaceScale===i&&r.backdrop.color===n.color)return r;r?.textures.destroy();let a=new nl(this.#e,e,t),o=a.createView(`surface`,uf,1/i),s=a.createView(`surface scratch`,uf,1/i),c=a.createView(`depth`,ff,1/i),l=a.createView(`thickness`,df,af),u=a.createView(`foam`,sd,2),d={buffer:this.#a},{smoothHorizontal:f,smoothVertical:p,composite:m}=this.#d;return this.#v={textures:a,surfaceScale:i,backdrop:n,surface:o,scratch:s,depth:c,thickness:l,foam:u,foamBindings:this.#h.bind(o),smoothHorizontal:el(this.#e,f,[d,o]),smoothVertical:el(this.#e,p,[d,s]),composite:el(this.#e,m,[d,{buffer:this.#n.colliders.buffer},o,l,this.#u,this.#m.output,{buffer:this.#o},u,this.#c,n.color,n.distance])},this.#v}},mf=Math.PI*(3-Math.sqrt(5)),hf=class{#e=new WeakMap;emit(e,t,n){let r=gs(e.velocity);if(e.enabled===!1||r===0)return new Float32Array;let i=this.#e.get(e)??{remainder:0,emitted:0};this.#e.set(e,i);let a=r*t,o=Math.PI*e.radius**2*a/n**3+i.remainder,s=Math.floor(o);i.remainder=o-s;let c=vs(e.velocity),l=vs(_s(c,Math.abs(c[1])<.9?[0,1,0]:[1,0,0])),u=_s(l,c),d=new Float32Array(s*3);for(let t=0;t<s;t++){let n=i.emitted++,r=n*mf,o=e.radius*Math.sqrt(n*.754877666%1),f=N(P(c,(t+.5)/s*a),N(P(l,Math.cos(r)*o),P(u,Math.sin(r)*o)));d.set(N(e.position,f),t*3)}return d}},gf=class{timeStep;maxFrameSeconds;#e=0;constructor(e,t){this.timeStep=e,this.maxFrameSeconds=t}get ahead(){return this.#e/this.timeStep}advance(e){let t=Math.min(Math.max(e,0),this.maxFrameSeconds)+this.#e,n=Math.floor(t/this.timeStep);return this.#e=t-n*this.timeStep,n}},_f=1e3,vf=[0,0,0],yf=class{buffer;#e;#t;#n;#r=Array.from({length:16},()=>null);#i=!1;#a=vf;#o=new Set;constructor(e,t){this.#e=e,this.#t=t;let n=ml.size*16,{STORAGE:r,COPY_DST:i,COPY_SRC:a,MAP_READ:o}=GPUBufferUsage;this.buffer=e.createBuffer({label:`colliders`,size:n,usage:r|i|a}),this.#n=e.createBuffer({label:`collider readback`,size:n,usage:o|i})}get slots(){return this.#r.map(e=>e?.collider??null)}update(e,t){let n=new Set(e);this.#r.forEach((e,t)=>{e&&!n.has(e.collider)&&(this.#r[t]=null,this.#e.queue.writeBuffer(this.buffer,t*ml.size,bf))});let r=new Set(this.#r.map(e=>e?.collider));for(let e of n){if(r.has(e))continue;let t=this.#r.indexOf(null);if(t===-1)break;let{position:n,rotation:i=rl}=e;this.#r[t]={collider:e,position:n,rotation:i,startPosition:n,startRotation:i,force:e.force??vf,torque:e.torque??vf,lift:0,moving:!1},this.#d(t,[0,0,0],[0,0,0])}this.#r.forEach((e,n)=>{e&&(this.#s(e,n,t),this.#c(e,n))})}set drift(e){this.#a=e}jump(e){this.#a=e,this.#r.forEach((e,t)=>this.#d(t,vf,vf))}reset(){this.#r.forEach((e,t)=>{e?.collider.density!==void 0&&(e.collider.position=e.position=e.startPosition,e.collider.rotation=e.rotation=e.startRotation,e.lift=0,this.#d(t,[0,0,0],[0,0,0]))})}recordRead(e){this.#i||e.copyBufferToBuffer(this.buffer,0,this.#n,0)}finishRead(){if(this.#i||!this.#r.some(e=>e?.collider.density!==void 0))return;this.#i=!0;let e=this.#a;this.#o.clear(),this.#n.mapAsync(GPUMapMode.READ).then(()=>{let t=new Float32Array(this.#n.getMappedRange().slice(0));this.#n.unmap(),this.#i=!1,this.#f(t,e)},()=>void 0)}destroy(){this.buffer.destroy(),this.#n.destroy()}#s(e,t,n){let{position:r,rotation:i=rl,density:a}=e.collider,o=r!==e.position||i!==e.rotation;if(!o&&!e.moving)return;let s=a===void 0&&o&&n>0,c=s?P(ms(r,e.position),1/n):[0,0,0],l=s?function(e,t,n){if(n<=0)return[0,0,0];let[r,i,a,o]=t,[s,c,l,u]=[-e[0],-e[1],-e[2],e[3]],d=o*s+r*u+i*l-a*c,f=o*c-r*l+i*u+a*s,p=o*l+r*c-i*s+a*u,m=o*u-r*s-i*c-a*l,h=Math.hypot(d,f,p);if(h<1e-9)return[0,0,0];let g=2*Math.atan2(h,Math.abs(m))*Math.sign(m||1)/h/n;return[d*g,f*g,p*g]}(e.rotation,i,n):[0,0,0];e.position=r,e.rotation=i,e.moving=s,this.#d(t,c,l)}#c(e,t){let{force:n=vf,torque:r=vf}=e.collider;if(n===e.force&&r===e.torque)return;e.force=n,e.torque=r;let{offsets:i,size:a}=ml,o=new wc(ml);o.set(0,this.#l(e)),this.#e.queue.writeBuffer(this.buffer,t*a+i.push,o.data,i.push,i.lift-i.push)}#l({force:e,torque:t}){let{cellSize:n,timeStep:r}=this.#t,i=r**2/(this.#u()*n);return{push:P(e,i),twist:P(t,i/n)}}#u(){return _f*this.#t.cellSize**3/4}#d(e,t,n){var r;let i=this.#r[e];if(!i)return;this.#o.add(e);let{collider:a,rotation:o}=i,s=ms(i.position,[0,i.lift,0]),{cellSize:c,timeStep:l,tankOrigin:u}=this.#t,d=P(function(e){if(e.shape===`sphere`)return[e.radius,e.radius,e.radius];let[t,n,r]=e.size;return[t/2,n/2,r/2]}(a),1/c),f=function(e){let{density:t}=e;if(t===void 0)return null;if(!(t>0))throw new M(`invalid-option`,`density must be greater than 0`);if(e.shape===`sphere`){let n=4/3*t*Math.PI*e.radius**3,r=.4*n*e.radius**2;return{mass:n,inertia:[r,r,r]}}let[n,r,i]=e.size,a=t*n*r*i*(e.shape===`boat`?sl[cl(e)]:1);return{mass:a,inertia:[a*(r*r+i*i)/12,a*(n*n+i*i)/12,a*(n*n+r*r)/12]}}(a),p=this.#u(),m=e=>p*c**2/e,h=new wc(ml);h.set(0,{center:P(ms(s,N(u,this.#a)),1/c),shape:(r=a).shape===`boat`?ol[cl(r)]:r.shape===`box`&&r.hollow?ol.container:ol[r.shape],extent:d,radius:gs(d),velocity:P(t,l/c),inverseMass:f?p/f.mass:0,angularVelocity:P(n,l),steady:a.steady&&this.#t.sea?1:0,keelGap:a.shape===`boat`&&this.#t.sea?(a.keelGap??0)/c:0,rotation:o,inverseInertia:f?f.inertia.map(m):vf,...this.#l(i)}),this.#e.queue.writeBuffer(this.buffer,e*ml.size,h.data)}#f(e,t){let{cellSize:n}=this.#t,r=N(this.#t.tankOrigin,t),{offsets:i,size:a}=ml;this.#r.forEach((t,o)=>{if(this.#o.has(o)||t?.collider.density===void 0||t.collider.position!==t.position)return;let s=o*a/4,c=t=>e[s+t/4],{center:l,rotation:u,lift:d}=i;t.lift=c(d)*n,t.collider.position=t.position=[c(l)*n+r[0],c(l+4)*n+r[1]+t.lift,c(l+8)*n+r[2]],t.collider.rotation=t.rotation=[c(u),c(u+4),c(u+8),c(u+12)]})}},bf=new ArrayBuffer(ml.size),xf=`// Like shift-particles.wgsl, for solids.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> colliders: array<Collider, MAX_COLLIDERS>;

@compute @workgroup_size(MAX_COLLIDERS)
fn main(@builtin(global_invocation_id) id: vec3u) {
  colliders[id.x].center -= vec3f(params.shift);
}
`,Sf=`// Like shift-particles.wgsl, for foam.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> foam: array<FoamParticle>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < arrayLength(&foam)) {
    foam[id.x].position -= vec3f(params.shift);
  }
}
`,Cf=`// The tank moved through an endless sea: everything that stays in place gets a new position in it.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> particles: array<StoredParticle>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < params.particleCount) {
    particles[id.x].position = particlePosition(id.x) - vec3f(params.shift);
  }
}
`,wf=`// The sea stays where it is in memory. Only the part that just came into the tank starts out flat.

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
`,Tf=16,Ef=class{#e;#t;#n;#r;constructor(e,t,n){let{params:r,particles:i,format:a,colliders:o,foam:s,sea:c}=n;this.#e=t,this.#t=s.size/pl.size,this.#n=t.worldSize[0]*t.worldSize[2],this.#r={particles:F(e,`shift particles`,[a.wgsl,Cf],[r,i]),foam:F(e,`shift foam`,[pl.wgsl,Sf],[r,s]),colliders:F(e,`shift colliders`,[vl,xf],[r,o]),sea:F(e,`shift sea`,[vu,hu,wf],[r,c.heights,c.flows])}}shiftTowards([e,t]){let{cellSize:n}=this.#e,r=e=>Math.trunc(e/n/Tf)*Tf;return[r(e),r(t)]}record(e,t){I(e,this.#r.particles,t),I(e,this.#r.foam,this.#t),I(e,this.#r.colliders),I(e,this.#r.sea,this.#n)}};function ep([e,t],n){let r=(e,t)=>(e%t+t)%t;return[r(e,n[0]),r(t,n[2])]}var tp=xc(`Particle`,{position:`vec3f`,density:`f32`,velocity:`vec3f`,id:`u32`,affine:`mat3x3f`}),np=xc(`CompactParticle`,{position:`vec3f`,id:`u32`,velocity:`vec3f`,densityAndGradient:`u32`,gradient:`vec4u`}),rp=(e,t)=>`
alias StoredParticle = ${e.name};
fn particlePosition(index: u32) -> vec3f { return particles[index].position; }
fn particleVelocity(index: u32) -> vec3f { return particles[index].velocity; }
fn particleDensity(index: u32) -> f32 { return ${t}; }
// Has no place in the water right now, because there is land. See move-window.wgsl.
fn isParked(index: u32) -> bool { return particles[index].position.y < 0.0; }
`,ip={size:tp.size,offsets:tp.offsets,density:{offset:tp.offsets.density,atRest:new Uint32Array(new Float32Array([4]).buffer)[0]},wgsl:tp.wgsl+rp(tp,`particles[index].density`)+Sc(tp,`particles`),storeWgsl:Cc(tp,`particles`)},ap={size:np.size,offsets:np.offsets,density:{offset:np.offsets.densityAndGradient,atRest:function(e){let t=Math.floor(Math.log2(e)),n=Math.round((e/2**t-1)*1024);return(t+15<<10)+n}(4)},wgsl:`${tp.wgsl}${np.wgsl}
// Gradients are tiny, and 16 bit floats lose precision close to zero.
const GRADIENT_SCALE = 1024.0;
${rp(np,`unpack2x16float(particles[index].densityAndGradient).x`)}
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
`};function op(e){return e?ap:ip}var sp=`// The way back: replaces every value by the sum of all values before it. \`sums\` already holds that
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
`,cp=`// One level of a prefix sum: adds up every block of values.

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
`,lp=64,up=class{#e=[];#t=[];constructor(e,t,n){let r=[],i=[],a=`const BLOCK_SIZE = ${lp}u;
`,o=t,s=n;do{s=Math.ceil(s/lp);let t=e.createBuffer({label:`prefix sums`,size:s*4,usage:GPUBufferUsage.STORAGE});if(this.#e.push(t),s>1){let n=F(e,`sum blocks`,[a,cp],[o,t]);r.push({stage:n,blocks:s})}let n=F(e,`spread sums`,[a,sp],[o,t]);i.unshift({stage:n,blocks:s}),o=t}while(s>1);this.#t=[...r,...i]}run(e){for(let{stage:t,blocks:n}of this.#t)I(e,t,n)}destroy(){for(let e of this.#e)e.destroy()}},dp=`// Counts the particles with each sort key.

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
`,fp=`// Copies every particle to its place among the sorted ones. Copies words, so it does not matter how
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
`,pp=`// Sorts into rows along x that are half a cell high and wide. Neighbours in memory are then close
// together, but rarely in the same cell. With whole cells, particles that are processed side by side
// all add to the same nodes and wait for each other, which costs more than it saves.
fn sortKey(position: vec3f) -> u32 {
  if (position.y < 0.0) {
    // Parked ones go last, out of the way of the others.
    return 4u * params.gridSize.x * params.gridSize.y * params.gridSize.z - 1u;
  }
  let cell = vec3i(floor(position));
  let half = vec2u(fract(position.yz) * 2.0);
  let stored = storedCell(cell);
  let row = 2u * stored.yz + half;
  return stored.x + params.gridSize.x * (row.x + 2u * params.gridSize.y * row.y);
}
`,mp=4,hp=class{#e;#t;#n;#r;#i;#a;#o;constructor(e,{params:t,particles:n,format:r,cellCount:i}){let{STORAGE:a,COPY_DST:o,COPY_SRC:s}=GPUBufferUsage,c=i*mp;this.#e=n,this.#r=r.size,this.#t=e.createBuffer({label:`sorted particles`,size:n.size,usage:a|s}),this.#n=e.createBuffer({label:`particles per key`,size:c*4,usage:a|o}),this.#i=F(e,`count particles`,[vu,pp,r.wgsl,dp],[t,n,this.#n]),this.#a=new up(e,this.#n,c),this.#o=F(e,`scatter particles`,[vu,pp,`const PARTICLE_WORDS = ${r.size/4}u;
`,fp],[t,n,this.#t,this.#n])}record(e,t){e.clearBuffer(this.#n);let n=e.beginComputePass({label:`sort particles`});I(n,this.#i,t),this.#a.run(n),I(n,this.#o,t),n.end();let r=t*this.#r;e.copyBufferToBuffer(this.#t,0,this.#e,0,r)}destroy(){this.#t.destroy(),this.#n.destroy(),this.#a.destroy()}},gp=`// Reads what sea-columns.wgsl measured.
fn columnAt(cell: vec2i, origin: vec3i) -> Column {
  if (!isInWindow(cell, origin)) {
    return Column(0.0, 0.0, 0.0);
  }
  let index = columnIndex(cell);
  return Column(columns[index].height, columns[index].flowX, columns[index].flowZ);
}
`,_p=`// Parked particles come up in the inlets if water is missing, and others are parked if there is too
// much. See plan-tide.wgsl.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> particles: array<StoredParticle>;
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
    params.waterDepth + min(columns[column].height, 0.0) + 0.5 * across.y - 0.25,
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
`,vp=`// Adds up the level of the particles along the open sides of the window, away from everything that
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
    atomicAdd(&tide.sum, i32(round(columns[id.x].height * TIDE_SCALE)));
    atomicAdd(&tide.columns, 1);
  }
}
`,yp=`// After the window moved: particles that it left behind come in on the other side, as still water.
//
// Together they always stand for a sea without any land. Those that would be inside of it, or inside of
// a hull, are parked: they keep their place, but with the height below zero, and every other stage
// leaves them out. That way nothing has to be added or removed when a coast or a boat comes into the
// window.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> particles: array<StoredParticle>;
@group(0) @binding(2) var<storage, read> beds: array<vec2f>;
@group(0) @binding(3) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;

// Whether a solid takes up this place. Water put there would burst out of a hull and never leave a hold.
fn isTaken(position: vec3f) -> bool {
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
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
  var particle = loadParticle(id.x);
  let turns = floor((particle.position.xz - low) / size);
  if (all(turns == vec2f(0.0))) {
    if (params.isFresh == 1u && particle.position.y > 0.0 && isTaken(particle.position)) {
      particle.position.y = -particle.position.y;
      storeParticle(id.x, particle);
    }
    return;
  }
  let inside = particle.position.xz - turns * size;
  var height = abs(particle.position.y);
  if (params.hasSeabed == 1u) {
    if (height > params.waterDepth) {
      // Thrown up or washed ashore.
      height = params.waterDepth * randomFrom(particle.position);
    }
    height = max(height, 0.01);
    // Still water lies in layers. Without the spread, land that just reaches one would remove all of it.
    let layer = pow(params.restDensity, -1.0 / 3.0);
    let spread = layer * (randomFrom(particle.position.zxy) - 0.5);
    let bed = beds[seaIndex(vec2i(floor(inside)))].x;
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
`,bp=`// Works out how much water the window is missing, or has too much of. Somebody may have dug a canal in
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
`,xp=`// Looks up the land below every cell of the sea: its height in cells, and the share of the swell there.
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
`,Sp=`// Measures the height and flow of the particles in every column of the window, with a small blur.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> grid: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> columns: array<Column>;
@group(0) @binding(3) var<storage, read> beds: array<vec2f>;

// In cells. Water that fills a hole in the land is no wave.
const HIGHEST_COLUMN = 3.0;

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
  var rest = 0.0;
  for (var z = -1; z <= 1; z++) {
    for (var x = -1; x <= 1; x++) {
      let neighbor = cell + vec2i(x, z);
      if (!isInWindow(neighbor, params.windowOrigin)) {
        continue;
      }
      let weight = f32((2 - abs(x)) * (2 - abs(z)));
      area += weight;
      // An extension can squeeze the water inside of its land, so do not count that.
      let bed = beds[seaIndex(neighbor)].x;
      let bottom = i32(ceil(bed - 0.5));
      rest += weight * stillWater(bed, bottom);
      for (var y = max(bottom, 0); y < i32(size.y); y++) {
        let value = grid[cellIndex(storedCell(vec3i(neighbor.x, y, neighbor.y)))];
        momentum += weight * value.w * value.xz;
        mass += weight * value.w;
      }
    }
  }
  let flow = momentum / max(mass, 1e-6);
  let height = mass / (area * params.restDensity) - rest / area;
  if (params.hasSeabed == 1u) {
    let isSea = params.waterDepth - beds[seaIndex(cell)].x >= SHALLOWEST;
    let wave = clamp(height, -HIGHEST_COLUMN, HIGHEST_COLUMN);
    columns[id.x].height = select(0.0, wave, isSea);
    columns[id.x].flowX = select(0.0, flow.x, isSea);
    columns[id.x].flowZ = select(0.0, flow.y, isSea);
    return;
  }
  columns[id.x].height = height;
  columns[id.x].flowX = flow.x;
  columns[id.x].flowZ = flow.y;
}
`,Cp=`// Water flows from high to low. \`flows[i]\` are the speeds into cell i from the cells before it.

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
`,wp=`// Water that flows into a cell raises it.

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
`,Tp=`// Everything a renderer needs to know about the sea, in cells:
//   red    how far to raise what the particles draw
//   green  height of the water: that of the sea, and the particles as far as they count
//   blue   change of the height of the sea per substep
//   alpha  share of the particles in what is drawn, see \`drawnShare\`

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> columns: array<Column>;
@group(0) @binding(2) var<storage, read> heights: array<SeaHeight>;
@group(0) @binding(3) var<uniform> swells: array<SwellWave, MAX_SWELLS>;
@group(0) @binding(4) var map: texture_storage_2d<rgba16float, write>;
@group(0) @binding(5) var<storage, read> beds: array<vec2f>;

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
    drawn = min(share, drawnShare(vec2f(cell) + 0.5));
    let column = columnAt(cell, params.windowOrigin).height;
    lift -= (1.0 - share) * column;
    height += share * column;
  }
  let swell = beds[id.x].y * swellAt(vec2f(cell) + 0.5);
  textureStore(
    map,
    cell,
    vec4f(lift + swell.x, height + swell.x, heights[id.x].rate + swell.y, drawn),
  );
}
`,Ep=`// Floating solids at sea. Outside the window there are no particles to carry them, so there they
// follow Archimedes, and \`steady\` ones do so in the window too. Everywhere, this works out how the
// waves of the sea lift and tilt them.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> colliders: array<Collider, MAX_COLLIDERS>;
@group(0) @binding(2) var<storage, read> heights: array<SeaHeight>;
@group(0) @binding(3) var<uniform> swells: array<SwellWave, MAX_SWELLS>;
@group(0) @binding(4) var<storage, read> beds: array<vec2f>;

// Boxes and boats are cut into this many pieces along their length and height, on both sides.
const STATIONS = 9;
const LEVELS = 8;
// Height up to which the hull of a boat is counted, relative to half the height of the boat.
const HULL_TOP = 0.35;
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
  return mix(near, far, f.y) + beds[seaIndex(cell)].y * swellAt(position);
}

struct Lift {
  // In the mass of so much water, only for the part at sea.
  displaced: f32,
  // The same times the way to it from the middle of the solid.
  moment: vec3f,
}

// Adds up the water that each piece of a solid pushes away, so that long and wide ones stay level.
fn liftOf(collider: Collider) -> Lift {
  let extent = collider.extent;
  if (collider.shape == SHAPE_SPHERE) {
    let bottom = collider.center.y - extent.y;
    let submerged = smoothstep(0.0, 1.0, (params.waterDepth - bottom) / (2.0 * extent.y));
    let volume = 4.18879 * extent.x * extent.y * extent.z;
    let share = max(shareAtSea(collider.center.xz, collider.radius), collider.steady);
    return Lift(params.restDensity * volume * submerged * share, vec3f(0.0));
  }
  let isHull = isBoat(collider.shape);
  let top = select(1.0, HULL_TOP, isHull);
  let size = vec2f(2.0 * extent.x / f32(STATIONS), (1.0 + top) * extent.y / f32(LEVELS));
  let upright = max(abs(rotate(collider.rotation, vec3f(0.0, 1.0, 0.0)).y), 0.3);
  var lift = Lift(0.0, vec3f(0.0));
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
        let share = max(max(shareAtSea(point.xz, size.x), collider.steady), unfelt);
        let displaced = water * submerged * share;
        lift.displaced += displaced;
        lift.moment += displaced * arm;
      }
    }
  }
  return lift;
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

  if (collider.steady == 1.0 || collider.keelGap > 0.0 || shareAtSea(collider.center.xz, collider.radius) > 0.0) {
    let lift = liftOf(collider);
    let volume = 8.0 * collider.extent.x * collider.extent.y * collider.extent.z;
    let wet = lift.displaced / (params.restDensity * volume);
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
`,em=`// After the window moved: the sea takes over the water that particles gave up, and hands back what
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
`,tm=`// Pulls water near the pointer ray towards the pointer's velocity.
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
`,nm=`// How far the level along the open sides of the window is from that of the sea.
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
`,rm=8,im=8,am=12,om=8,sm=20,cm=class{map;#e;#t;#n;heights;#r;flows;swells;#i;#a=!1;#o=!0;#s;#c;#l;#u;#d;#f;#p;#m;#h;constructor(e,t,n){let{worldSize:r,gridSize:i}=t,{params:a,particles:o,format:s,grid:c,colliders:l,seabed:u}=n;this.#e=e,this.#t=r[0]*r[2],this.#n=i[0]*i[2];let d=(t,n)=>e.createBuffer({label:t,size:n,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC});this.#r=d(`water columns`,this.#n*am),this.heights=d(`sea heights`,this.#t*rm),this.flows=d(`sea flows`,this.#t*im),this.#i=d(`sea beds`,this.#t*om),this.swells=e.createBuffer({label:`swells`,size:fl.size*8,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.map=e.createTexture({label:`sea map`,size:[r[0],r[2]],format:`rgba16float`,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING});let f=[vu,hu],p=yl+Sl,m=this.#i;if(this.#s=F(e,`sea beds`,[...f,Cl,xp],[a,m,u.createView()]),this.#c=F(e,`move window`,[...f,s.wgsl,s.storeWgsl,vl,xl,yp],[a,o,m,l]),this.#l=F(e,`sea takes over`,[...f,gp,em],[a,this.#r,this.heights,this.flows,m]),this.#u=F(e,`sea flows`,[...f,gp,tm,Cp],[a,this.#r,this.heights,this.flows,m]),this.#d=F(e,`sea heights`,[...f,gp,wp],[a,this.#r,this.flows,this.heights,m]),this.#f=F(e,`sea solids`,[...f,p,vl,xl,Ep],[a,l,this.heights,this.swells,m]),n.hasSeabed){let t=d(`tide`,sm),n=d(`inlets`,this.#n*Uint32Array.BYTES_PER_ELEMENT);this.#p={buffer:t,inlets:n,measure:F(e,`measure tide`,[...f,vl,xl,nm,vp],[a,this.#r,m,l,t,n]),plan:F(e,`plan tide`,[nm,bp],[a,t]),follow:F(e,`follow tide`,[...f,s.wgsl,s.storeWgsl,nm,_p],[a,o,this.#r,t,n])}}else this.#p=null;this.#m=F(e,`sea columns`,[...f,Sp],[a,c,this.#r,m]),this.#h=F(e,`sea map`,[...f,gp,p,Tp],[a,this.#r,this.heights,this.swells,this.map.createView(),m])}markBedsOld(){this.#o=!0}noticeSeabed(){this.#o=this.#a=!0}prepare(e){this.#o&&I(e,this.#s,this.#t),this.#o=!1}moveWindow(e,t){I(e,this.#l,this.#t),I(e,this.#c,t)}leaveHulls(e,t){I(e,this.#c,t)}substep(e){I(e,this.#u,this.#t),I(e,this.#d,this.#t),I(e,this.#f)}finish(e,t){I(e,this.#m,this.#n),this.#p&&this.#a&&(I(e,this.#p.measure,this.#n),I(e,this.#p.plan),I(e,this.#p.follow,t)),I(e,this.#h,this.#t)}clear(){let e=this.#e.createCommandEncoder({label:`clear sea`});for(let t of[this.#r,this.heights,this.flows])e.clearBuffer(t);this.#p&&e.clearBuffer(this.#p.buffer),this.#e.queue.submit([e.finish()])}destroy(){for(let e of[this.#r,this.heights,this.flows,this.#i])e.destroy();this.#p?.buffer.destroy(),this.#p?.inlets.destroy(),this.swells.destroy(),this.map.destroy()}},lm=.4,um=1024,dm=class{texture;pixel;#e;#t;#n;constructor(e,t){let{width:n,depth:r}=t??{width:lm,depth:lm};this.pixel=Math.max(lm,Math.max(n,r)/um);let[i,a]=[Math.ceil(n/this.pixel),Math.ceil(r/this.pixel)];this.#e=[i*this.pixel,a*this.pixel],this.texture=e.createTexture({label:`seabed`,size:[i,a],format:`rg32float`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.COPY_DST});let o=new Float32Array(i*a*2);for(let e=0;e<a;e++)for(let n=0;n<i;n++){let r=(n+.5)*this.pixel-this.#e[0]/2,a=(e+.5)*this.pixel-this.#e[1]/2,s=(e*i+n)*2;o[s]=t?.height(r,a)??0,o[s+1]=t?.exposure?.(r,a)??1}this.#t=e,this.#n=o,this.restore()}get corner(){return[-this.#e[0]/2,-this.#e[1]/2]}restore(){let{width:e,height:t}=this.texture,n={bytesPerRow:e*8};this.#t.queue.writeTexture({texture:this.texture},this.#n,n,[e,t])}pixelAt(e,t){return[(e+this.#e[0]/2)/this.pixel,(t+this.#e[1]/2)/this.pixel]}destroy(){this.texture.destroy()}},fm=`// WGSL has no floating point atomics, so particles add to the grid in fixed point.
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
`,pm=`// Step 4 of 4: particles read the new velocity back from the grid and move.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> particles: array<StoredParticle>;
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
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
    if (colliders[i].shape != SHAPE_NONE &&
      distance(position, colliders[i].center) < colliders[i].radius + SHARE_REACH) {
      share *= 0.5 + 0.5 * tanh(1.2 * colliderSurface(loadCollider(i), position).distance);
    }
  }
  return max(share, 0.3);
}

const WALL_MARGIN = 0.001;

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
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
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
  let low = vec3f(params.windowOrigin);
  let high = low + vec3f(params.gridSize);
  position = clamp(position, low + WALL_MARGIN, high - WALL_MARGIN);

  storeParticle(id.x, Particle(position, density, velocity, particles[id.x].id, affine));
}
`,mm=`// Step 3 of 4: floating solids react to the water, fall, turn and bounce off the tank, if it has walls.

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
  // At the edge of the window, particles press on one side only. Take just the lift from them there,
  // and how it tilts the solid: the sea lifts the rest of it, see sea-solids.wgsl.
  let balance = saturate(1.0 - 2.0 * shareAtSea(collider.center.xz, collider.radius));
  let carried = 1.0 - collider.steady;
  let force = takeForce(index) * vec3f(balance, carried, balance);
  let torque = collider.radius * takeTorque(index) * vec3f(carried, balance, carried);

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
`,hm=`// Step 1 of 4: every particle adds its mass, momentum and internal forces to nearby grid nodes.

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
  if (id.x >= params.particleCount || isParked(id.x)) {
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
`,gm=`// What the water did to each floating solid during a substep, in fixed point.
//
// Torque is divided by the solid's radius, so it stays in the same range as the force.
const REACTION_SCALE = 16384.0;

struct Reaction {
  force: array<atomic<i32>, 3>,
  torque: array<atomic<i32>, 3>,
}
`,_m=`// Replaces the oldest particles by new ones. Only needed once sorting has mixed up the order.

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
`,vm=`// Step 2 of 4: turn accumulated momentum into velocity, then apply gravity, stirring and solids.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> accumulator: array<AccumulatorCell>;
// xyz is velocity, w is mass.
@group(0) @binding(2) var<storage, read_write> grid: array<vec4f>;
@group(0) @binding(3) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;
@group(0) @binding(4) var<storage, read_write> reactions: array<Reaction, MAX_COLLIDERS>;

// Cells per substep. Only reached by stray droplets and very fast colliders.
const MAX_SPEED = 0.9;

// How much a hull slows down the water that slides along it, relative to gravity. The grid is too coarse
// for its slanted sides: without this, water keeps running along them and foams around a boat at rest.
const HULL_GRIP = 6.0;
// Speed at which a boat has lost that grip, relative to √(gravity × length). It would drag water along.
const LOST_GRIP = vec2f(0.02, 0.1);

fn gripOf(collider: Collider) -> f32 {
  let gravity = length(params.gravity);
  let pace = length(collider.velocity.xz) / sqrt(max(2.0 * gravity * collider.extent.x, 1e-12));
  // Nor does it hold back a stream.
  return HULL_GRIP * gravity * (1.0 - smoothstep(LOST_GRIP.x, LOST_GRIP.y, pace)) *
    f32(1u - params.isLooped);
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
    // Loading a whole collider costs more than this, and most are far away.
    if (colliders[i].shape == SHAPE_NONE ||
      distance(position, colliders[i].center) > colliders[i].radius) {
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
    if (isBoat(collider.shape)) {
      // Not passed on to the boat, whose drag comes from the water that it pushes away.
      let slip = result - colliderVelocityAt(collider, position);
      let along = slip - surface.normal * dot(slip, surface.normal);
      result -= along * min(1.0, gripOf(collider) / max(length(along), 1e-9));
    }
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
`,ym=`// Lists the particles that can be seen: those without full cells all around them.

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
`,bm=`
struct SurfaceList {
  vertexCount: u32,
  count: atomic<u32>,
  firstVertex: u32,
  firstInstance: u32,
  particles: array<u32>,
}
`,xm=new Uint32Array([4,0,0,0]),Sm=class{buffer;#e;#t;constructor(e,{params:t,particles:n,grid:r,format:i,maxParticles:a}){this.#e=e;let{STORAGE:o,INDIRECT:s,COPY_DST:c,COPY_SRC:l}=GPUBufferUsage;this.buffer=e.createBuffer({label:`surface particles`,size:xm.byteLength+a*4,usage:o|s|c|l}),this.#t=F(e,`find surface`,[vu,i.wgsl,bm,ym],[t,n,r,this.buffer])}reset(){this.#e.queue.writeBuffer(this.buffer,0,xm)}step(e,t){I(e,this.#t,t)}destroy(){this.buffer.destroy()}};function Cm(e,{cellSize:t,timeStep:n},{time:r,corner:i,depth:a,gravity:o}){let s=new wc(fl,8);return e.slice(0,8).forEach(({height:e,length:c,direction:l},u)=>{let d=Math.hypot(...l);if(!(e>0&&c>0&&d>0))return;let f=l[0]/d,p=l[1]/d,m=2*Math.PI/c,h=Math.sqrt(Math.max(o,0)*m*Math.tanh(m*a)),g=m*(f*i[0]+p*i[2])-h*r;s.set(u,{slope:[f*m*t,p*m*t],phase:g%(2*Math.PI),frequency:h*n,amplitude:e/2/t,steepness:m*e/2})}),s.data}var wm=({sea:e})=>e?.isSmooth?e.windowStep/2:0;function Tm({gridSize:e,worldSize:t,tankOrigin:n,cellSize:r,sea:i},a){let o=(a,o)=>{let s=i?.windowStep??1,c=(o-n[a])/r-e[a]/2,l=Math.round(c/s)*s;return Math.min(Math.max(l,0),t[a]-e[a])},s=(i,a)=>{let o=(a-n[i])/r-e[i]/2;return Math.min(Math.max(o,0),t[i]-e[i])},c=o(0,a[0]),l=o(2,a[1]),u=e=>e||i?.isEndless?1:0;return{origin:[c,0,l],smoothOrigin:i?.isSmooth?[s(0,a[0]),s(2,a[1])]:[c,l],openSides:[u(c>0),u(l>0),u(c+e[0]<t[0]),u(l+e[2]<t[2])]}}var Em=2**18,eh=vl+xl,th=gm,nh=16,rh=16,ih=24,ah=.02,oh=.08,sh=.12,ch=.15,lh=class{device;config;particleBuffer;colliders;foam;format;surface;sea;sortInterval=0;findsSurface=!1;gridBuffer;reactionBuffer;coupled=[];#e=new wc(dl);#t;#n;#r;#i;#a;#o;#s;#c=null;#l=0;#u=!1;#d=0;#f=0;#p=null;#m=0;#h=!1;#g=!1;#_;#v=[0,0];#y;#b=[0,0];#x=null;seabed;#S;#C=[];#w=null;#T=0;constructor(e,t,n={}){this.device=e,this.config=t;let{gridSize:r,maxParticles:i}=t;this.format=op(n.compactParticles??!1),this.#_=Tm(t,this.#v),this.#S=n.seabed!==void 0,this.seabed=new dm(e,n.seabed??null),this.#r=r[0]*r[1]*r[2];let a=(t,n,r)=>e.createBuffer({label:t,size:n,usage:r}),{STORAGE:o,UNIFORM:s,COPY_DST:c,COPY_SRC:l}=GPUBufferUsage;this.particleBuffer=a(`particles`,i*this.format.size,o|c|l),this.#n=a(`grid accumulator`,this.#r*nh,o),this.gridBuffer=a(`grid`,this.#r*rh,o),this.#t=a(`simulation params`,dl.size,s|c),this.reactionBuffer=a(`collider reactions`,16*ih,o),this.colliders=new yf(e,t),this.#e.set(0,{gridSize:r,restDensity:4,stiffness:t.stiffness,timeStep:t.timeStep,cellSize:t.cellSize,densityCorrection:t.densityCorrection,isLooped:+!!t.isLooped,streamStrength:1-Math.exp(-t.timeStep/oh),streamReach:r[0]*sh,hasSea:+!!t.sea,worldSize:t.worldSize,edgeWidth:t.sea?.edgeWidth??2,isEndless:+!!t.sea?.isEndless,hasSeabed:+!!this.#S,seabedScale:t.cellSize/this.seabed.pixel}),this.setViscosity(t.viscosity),this.setFoamSpeed(1);let u=[vl,xl];this.#i=F(e,`particles to grid`,[vu,this.format.wgsl,pu,fm,hm],[this.#t,this.particleBuffer,this.#n]),this.#a=F(e,`update grid`,[...u,vu,tm,fm,gm,vm],[this.#t,this.#n,this.gridBuffer,this.colliders.buffer,this.reactionBuffer]),this.#o=F(e,`move colliders`,[...u,vu,bl,gm,mm],[this.#t,this.colliders.buffer,this.reactionBuffer]),this.#s=F(e,`grid to particles`,[...u,vu,this.format.wgsl,this.format.storeWgsl,pu,pm],[this.#t,this.particleBuffer,this.gridBuffer,this.colliders.buffer]);let d={params:this.#t,particles:this.particleBuffer,format:this.format,grid:this.gridBuffer,colliders:this.colliders.buffer};this.sea=t.sea&&new cm(e,t,{...d,seabed:this.seabed.texture,hasSeabed:this.#S}),this.foam=new Tu(e,{...d,seaFlows:this.sea?.flows??null,capacity:Math.min(n.maxFoam??Em,i),liveOnly:n.liveFoamOnly??!0}),this.surface=new Sm(e,{...d,maxParticles:i}),this.#y=this.sea&&t.sea?.isEndless?new Ef(e,t,{...d,foam:this.foam.buffer,sea:this.sea}):null}get particleCount(){return this.#l}get surfaceIsCurrent(){return this.#g}get coveredArea(){let{cellSize:e,gridSize:t}=this.config,n=N(this.#E,P(this.#_.origin,e));return{min:n,max:N(n,P(t,e))}}get drawnArea(){let{cellSize:e,gridSize:t}=this.config,n=wm(this.config),[r,i]=this.#_.smoothOrigin,a=this.#E,o=[a[0]+(r+n)*e,a[2]+(i+n)*e];return{min:o,max:[o[0]+(t[0]-2*n)*e,o[1]+(t[2]-2*n)*e]}}get drift(){let[e,t]=this.#b;return[e*this.config.cellSize,0,t*this.config.cellSize]}get gridStart(){let{origin:e}=this.#_;return[e[0]+this.#b[0],e[2]+this.#b[1]]}get driftCells(){return this.#b}get#E(){return N(this.config.tankOrigin,this.drift)}get waterDepth(){return yd(this.config,this.#D,this.#f)*this.config.cellSize}settledHeight(e,t){let{cellSize:n}=this.config,r=e=>yd(this.config,e/n,this.#f)*n;return r(t)-r(Math.max(t-e,0))}get#D(){let{gridSize:e}=this.config;return this.#l/(4*e[0]*e[2])}moveWindow(e){this.#v=e,this.#l>0||(this.#A().some(e=>e!==0)&&this.colliders.jump(this.drift),this.sea?.markBedsOld())}noticeSeabed(){this.sea?.noticeSeabed()}setSwells(e){this.#C=e}leaveHulls(){this.#u=!0}addParticles(e,t=[0,0,0]){let{maxParticles:n}=this.config,r=Math.min(e.length/3,n);if(r===0)return;let i=this.#N(e,r,t);this.#h&&this.#l===n?this.#F(i,r):this.#P(i,r),this.#d=(this.#d+r)%n,this.#l=Math.min(this.#l+r,n),this.#g=!1}clear(){this.#x=null,this.#l=0,this.#d=0,this.#h=!1,this.#m=0,this.#g=!1,this.foam.clear(),this.sea?.clear()}setGravity(e){let{timeStep:t,cellSize:n}=this.config,[r,i,a]=P(e,t**2/n);this.#f=-i,this.#y?this.#e.set(0,{gravity:[0,i,0]}):this.#e.set(0,this.sea?{gravity:[0,i,0],tilt:[r,a]}:{gravity:[r,i,a]})}setViscosity(e){let{timeStep:t,cellSize:n}=this.config,r=e*t/n**2;this.#e.set(0,{viscosity:Math.min(r,ch)})}setStream(e){this.#e.set(0,{streamSpeed:this.#I([e,0,0])[0]})}setFoamSpeed(e){this.#e.set(0,{foamSpeed:e})}setStir(e){this.#w=e}#O(){let e=this.#w;e?this.#e.set(0,{stirOrigin:function(e,t){let{tankOrigin:n,cellSize:r}=e;return[(t[0]-n[0])/r,(t[1]-n[1])/r,(t[2]-n[2])/r]}(this.config,ms(e.origin,this.drift)),stirDirection:e.direction,stirRadius:e.radius/this.config.cellSize,stirVelocity:this.#I(e.velocity),stirStrength:1-Math.exp(-this.config.timeStep/ah)}):this.#e.set(0,{stirStrength:0})}setColliders(e,t){this.colliders.update(e,t)}placeGrid(e){if(this.#x||!this.#k(e))return;let t=this.#_;this.#x={previous:t,shift:this.#A()}}get isJumping(){let{sea:e}=this.config;if(!e||!this.#x)return!1;let{previous:t,shift:n}=this.#x,{origin:r}=this.#_,i=Math.abs(r[0]+n[0]-t.origin[0]),a=Math.abs(r[2]+n[1]-t.origin[2]);return Math.max(i,a)>e.edgeWidth}#k(e){return e>0&&(this.#l>0||this.coupled.length>0)}step(e,t){let n=this.#l>0;if(!this.#k(t))return;this.placeGrid(t);let{previous:r,shift:i}=this.#x;this.#x=null;let[a,o]=i,s=a!==0||o!==0,c=ms(r.origin,[a,0,o]),l=ep(this.#b,this.config.gridSize);s&&(this.colliders.drift=this.drift,this.sea?.markBedsOld()),this.#O(),this.#j(t);let u=wm(this.config);if(this.#e.set(0,{particleCount:this.#l,substeps:t,waterDepth:this.waterDepth/this.config.cellSize,unsquashedDepth:this.#D,windowOrigin:this.#_.origin,openSides:this.#_.openSides,previousOrigin:c,previousOpenSides:r.openSides,drawnOrigin:this.#_.smoothOrigin.map(e=>e+u),drawnInset:u,isFresh:+!!this.#u,shift:[a,0,o],gridOffset:[l[0],0,l[1]],seaOffset:ep(this.#b,this.config.worldSize),seabedCorner:this.seabed.pixelAt(this.#E[0],this.#E[2])}),this.device.queue.writeBuffer(this.#t,0,this.#e.data),s){let t=e.beginComputePass({label:`drift`});this.#y?.record(t,this.#l),t.end()}this.#M(e);let d=e.beginComputePass({label:`fluid simulation`});this.sea?.prepare(d),this.#_.origin.some((e,t)=>e!==c[t])?this.sea?.moveWindow(d,this.#l):this.#u&&this.sea?.leaveHulls(d,this.#l),this.#u=!1;for(let e=0;e<t;e++){n&&I(d,this.#i,this.#l),I(d,this.#a,this.#r);for(let e of this.coupled)e(d);I(d,this.#o),this.sea?.substep(d),n&&I(d,this.#s,this.#l)}n&&this.foam.step(d,this.#l),this.sea?.finish(d,this.#l),this.findsSurface&&n&&(this.surface.reset(),this.surface.step(d,this.#l)),this.#g=this.findsSurface&&n,d.end()}destroy(){this.particleBuffer.destroy(),this.#n.destroy(),this.gridBuffer.destroy(),this.#t.destroy(),this.reactionBuffer.destroy(),this.colliders.destroy(),this.foam.destroy(),this.surface.destroy(),this.sea?.destroy(),this.seabed.destroy(),this.#p?.destroy()}#A(){let{cellSize:e}=this.config,t=()=>[this.#v[0]-this.#b[0]*e,this.#v[1]-this.#b[1]*e],n=this.#y?.shiftTowards(t())??[0,0];return this.#b=[this.#b[0]+n[0],this.#b[1]+n[1]],this.#_=Tm(this.config,t()),n}#j(e){let{timeStep:t,cellSize:n}=this.config;if(this.#T+=e*t,!this.sea)return;let r=Cm(this.#C,this.config,{time:this.#T,corner:this.#E,depth:this.waterDepth,gravity:this.#f*n/t**2});this.device.queue.writeBuffer(this.sea.swells,0,r)}#M(e){this.sortInterval<=0||this.#m-->0||(this.#m=this.sortInterval-1,this.#p??=new hp(this.device,{params:this.#t,particles:this.particleBuffer,format:this.format,cellCount:this.#r}),this.#p.record(e,this.#l),this.#h=!0)}#N(e,t,n){let{size:r,offsets:i,density:a}=this.format,{cellSize:o,maxParticles:s}=this.config,c=this.#E,l=new Uint32Array(t*r/4),u=new Float32Array(l.buffer),d=this.#I(n);for(let n=0;n<t;n++){let t=n*r/4;for(let r=0;r<3;r++){let a=e[n*3+r];u[t+i.position/4+r]=(a-c[r])/o}u.set(d,t+i.velocity/4),l[t+a.offset/4]=a.atRest,l[t+i.id/4]=(this.#d+n)%s}return l}#P(e,t){let{size:n}=this.format,{queue:r}=this.device,i=Math.min(t,this.config.maxParticles-this.#d),a=this.#d*n;r.writeBuffer(this.particleBuffer,a,e.buffer,0,i*n),i<t&&r.writeBuffer(this.particleBuffer,0,e.buffer,i*n)}#F(e,t){let{size:n,offsets:r}=this.format,i=new Uint32Array([this.#d,t,this.config.maxParticles]),a=this.device.createBuffer({label:`incoming particles`,size:i.byteLength+e.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});this.device.queue.writeBuffer(a,0,i),this.device.queue.writeBuffer(a,i.byteLength,e),this.#c??=bu(this.device,`recycle particles`,[`const PARTICLE_WORDS = ${n/4}u;
const ID_WORD = ${r.id/4}u;
`,_m]);let o=xu(this.device,this.#c,[a,this.particleBuffer]),s=this.device.createCommandEncoder({label:`recycle particles`}),c=s.beginComputePass({label:`recycle particles`});I(c,o,this.#l),c.end(),this.device.queue.submit([s.finish()]),a.destroy()}#I(e){return P(e,this.config.timeStep/this.config.cellSize)}},uh=.25;function dh(e,t,n){let r=n=>Math.max(0,Math.floor((e.max[n]-e.min[n])/t+1e-6)),[i,a,o]=[r(0),r(1),r(2)],s=(t,n)=>(e.max[t]-e.min[t])/Math.max(n,1),[c,l]=[s(0,i),s(2,o)],u=new Float32Array(i*a*o*3),d=()=>.5+(n()-.5)*uh,f=0;for(let n=0;n<a;n++)for(let r=0;r<o;r++)for(let a=0;a<i;a++)u[f++]=e.min[0]+(a+d())*c,u[f++]=e.min[1]+(n+d())*t,u[f++]=e.min[2]+(r+d())*l;return u}var fh={width:2,height:1,depth:1},ph=.4,mh=.6,hh=58,gh=[1.5,2],_h=1,vh=.18,yh=4;async function bh(e,t={}){let n=await ds();try{let r=await ps(n,()=>new xh(n,e,t));return await r.show(),(t.autoplay??!0)&&r.play(),r}catch(e){throw n.destroy(),e}}var xh=class{tank;colliders;emitters;camera;#e;#t;#n;#r;#i;#a;#o=new hf;#s;#c;#l;#u=new Set;#d;#f;#p;#m;#h;#g=new _c;#_;#v;#y;#b;#x;#S;#C=0;#w=0;#T=!1;constructor(e,t,n){let{fill:r=ph,gravity:i=[0,-9.81,0]}=n;if(typeof r==`number`&&!(r>=0&&r<=1))throw new M(`invalid-option`,`fill must be between 0 and 1`);let{realTimeFps:a=hh}=n;if(!(a>0))throw new M(`invalid-option`,`realTimeFps must be greater than 0`);if(n.endless&&!n.detailArea)throw new M(`invalid-option`,`endless needs a detailArea`);if(n.seabed&&!n.endless)throw new M(`invalid-option`,`seabed needs endless`);if(n.swell?.length&&!n.detailArea)throw new M(`invalid-option`,`swell needs a detailArea`);let o=n.tank??fh,s=tc(n.performance),c=Sh(n,o,r),l=function(e){let{tank:t,cells:n,gravity:r,viscosity:i,maxFill:a}=e;if(bd(`tank.width`,t.width),bd(`tank.height`,t.height),bd(`tank.depth`,t.depth),bd(`cells`,n),!(a>0&&a<=1))throw new M(`invalid-option`,`maxFill must be greater than 0 and at most 1`);if(!(i>=0))throw new M(`invalid-option`,`viscosity cannot be negative`);let{window:o,stepSize:s=md}=e;o&&(bd(`detailArea.width`,o.width),bd(`detailArea.depth`,o.depth),bd(`detailArea.edge`,o.edge));let c={width:Math.min(o?.width??1/0,t.width),depth:Math.min(o?.depth??1/0,t.depth)},l=c.width*t.height*c.depth,u=Math.cbrt(l/n),d=e=>Math.max(ud,Math.round(e/u)),{windowStep:f=1}=e,p=e=>o?Math.max(Math.round(e/f),1)*f:e,m=[p(d(c.width)),d(t.height),p(d(c.depth))],h=o!==void 0&&(e.isEndless??!1),g=h?80:0,_=[Math.max(p(d(t.width)),m[0]+g),m[1],Math.max(p(d(t.depth)),m[2]+g)],[v,y,b]=P(_,u),x={width:v,height:y,depth:b},S=Math.max(gs(r),gd),C=Math.min(e.maxWaterDepth??x.height,x.height);bd(`maxWaterDepth`,C);let w=pd*Math.sqrt(S*C),ee=s*u/w;return{tank:x,tankOrigin:[-x.width/2,0,-x.depth/2],cellSize:u,particleSpacing:u/Math.cbrt(4),timeStep:ee,gridSize:m,worldSize:_,sea:o?{edgeWidth:Math.max(o.edge/u,dd),isEndless:h,windowStep:f,isSmooth:e.smoothWindow??!0,horizon:Math.max(e.horizon??_d*Math.max(v,b),v,b)}:null,maxParticles:Math.min(Math.ceil(m[0]*m[1]*m[2]*4*a),hd),stiffness:4*s**2/fd,viscosity:i,isLooped:e.isLooped??!1,densityCorrection:1-Math.exp(-ee/vd)}}({tank:o,window:c,isEndless:n.endless??!1,smoothWindow:n.detailArea?.smooth,horizon:n.horizon,windowStep:n.extensions?.length?yh:1,cells:Ch(n,{...o,...c},r),stepSize:s.stepSize,maxWaterDepth:function(e,t,n){if(e!==`water`)return e===`tank`?void 0:e;let r=typeof n==`number`?t.height*n:Math.max(...n.map(({max:e})=>e[1]));return r>0?r:void 0}(s.maxWaterDepth,o,r),gravity:i,viscosity:n.viscosity??1e-6,isLooped:n.stream!==void 0,maxFill:n.maxFill??Math.max(mh,typeof r==`number`?r:0)});if(l.maxParticles*op(s.compactParticles).size>e.limits.maxStorageBufferBindingSize)throw new M(`invalid-option`,`This GPU cannot hold that many particles`);this.#_=s,this.#h=this.#v=n.detailArea?.center??[0,0],this.#y=n.swell??[],this.#b=n.appearance??{};let u=ac(this.#b,l.tank.height),d=t.getContext(`webgpu`);if(!d)throw new M(`unsupported`,`The canvas already has a different kind of context`);let f=navigator.gpu.getPreferredCanvasFormat();d.configure({device:e,format:f,alphaMode:`premultiplied`}),this.#e=e,this.#t=t,this.#n=d,this.#x=i,this.#S=n.stream??null,this.#p=n.pixelRatio??Math.min(Math.max(devicePixelRatio,gh[0]),gh[1]),this.tank=l.tank,this.colliders=n.colliders??[],this.emitters=n.emitters??[];let{width:p,height:m,depth:h}=l.tank,g=l.tankOrigin,_=[p/2,m,h/2];this.#d=typeof r==`number`?r:r.map(e=>function(e,t,n){let r=e=>[Math.min(Math.max(e[0],t[0]),n[0]),Math.min(Math.max(e[1],t[1]),n[1]),Math.min(Math.max(e[2],t[2]),n[2])];return{min:r(e.min),max:r(e.max)}}(e,g,_)),this.#r=new lh(e,l,{...s,seabed:n.seabed}),this.#m=n.seabed??null,this.#r.moveWindow(this.#v);let v=l.sea?.isEndless??!1,y=v?this.#r.coveredArea:{min:g,max:_};this.camera=new dc(y.min,y.max,n.camera,v?{viewDistance:2*eu(l)}:{}),this.#r.foam.enabled=u.foam>0,this.#r.setFoamSpeed(u.foamSpeed),this.#i=new pf(d,f,this.#r,u,s),this.#D();let{gridBuffer:b,reactionBuffer:x,colliders:S}=this.#r;this.#f=(n.extensions??[]).map(t=>t.attach({device:e,tank:l.tank,tankOrigin:l.tankOrigin,cellSize:l.cellSize,timeStep:l.timeStep,gridSize:l.gridSize,isLooped:l.isLooped,isEndless:l.sea?.isEndless??!1,gravity:i,gridBuffer:b,colliderBuffer:S.buffer,reactionBuffer:x,colliderWgsl:eh,reactionWgsl:th,seabed:n.seabed?{texture:this.#r.seabed.texture,corner:this.#r.seabed.corner,pixel:this.#r.seabed.pixel,changed:()=>this.#r.noticeSeabed()}:null}));for(let e of this.#f)this.#r.coupled.push(t=>e.substep(t));this.#a=new gf(l.timeStep,1/a);let C=()=>v?this.#r.coveredArea:y;this.#s=new Ss(t,this.camera,C,{stir:n.interaction?.stir??!0,orbit:n.interaction?.orbit??!0}),this.reset();let w=e=>{this.#T||(this.destroy(),n.onError?.(e))};e.lost.then(e=>{e.reason!==`destroyed`&&w(new M(`device-lost`,e.message))}),e.addEventListener(`uncapturederror`,({error:e})=>{w(new M(`gpu-error`,e.message))}),this.#c=new os(t,e=>this.#k(e)),this.#l=new ResizeObserver(()=>this.#A())}async show(){await Promise.all(this.#f.map(async({ready:e})=>e)),this.#l.observe(this.#t)}get gravity(){return this.#x}set gravity(e){this.#x=e}get stream(){return this.#S}set stream(e){if(this.#S===null)throw new M(`invalid-option`,`Pass the stream option to createWater first`);this.#S=e}set viscosity(e){this.#r.setViscosity(e)}setAppearance(e){this.#b={...this.#b,...e};let t=ac(this.#b,this.tank.height);this.#r.foam.enabled=t.foam>0,this.#r.setFoamSpeed(t.foamSpeed),this.#i.setAppearance(t)}get performance(){return this.#_}setPerformance(e){this.#_=nc(this.#_,e),this.#i.performance=this.#_,this.#D()}get detailCenter(){return this.#v}set detailCenter(e){this.#v=e,this.#r.moveWindow(e)}get swell(){return this.#y}set swell(e){this.#y=e}get particleCount(){return this.#r.particleCount}get time(){return this.#C}get playing(){return this.#c.running}play(){this.#T||(this.#c.running=!0)}pause(){this.#c.running=!1}reset(){let e=Cs(1);this.#w=this.#C,this.#r.clear(),this.#r.setGravity(this.#x),this.detailCenter=this.#h,this.#r.colliders.reset(),this.#m&&this.#r.seabed.restore();for(let e of this.#f)e.reset();for(let t of this.#E()){let n=dh(t,this.#r.config.particleSpacing,e);this.#r.addParticles(this.#O(n),[this.#S??0,0,0])}this.#r.leaveHulls(),this.#r.setColliders(this.colliders,0)}onFrame(e){return this.#u.add(e),()=>this.#u.delete(e)}destroy(){if(!this.#T){this.#T=!0,this.#c.destroy(),this.#l.disconnect(),this.#s.destroy(),this.#i.destroy();for(let e of this.#f)e.destroy();this.#r.destroy(),this.#n.unconfigure(),this.#e.destroy()}}#E(){if(typeof this.#d!=`number`)return this.#d;let{min:e,max:t}=this.#r.coveredArea;return[{min:e,max:[t[0],this.tank.height*this.#d,t[2]]}]}#D(){this.#r.sortInterval=this.#_.sortInterval,this.#r.findsSurface=this.#_.skipHiddenParticles}#O(e){let t=this.colliders.filter(ll),n=this.#m;if(this.#f.length===0&&t.length===0&&!n)return e;let r=(e,r,i)=>n&&r<function(e,t,n){return Math.abs(t)<e.width/2&&Math.abs(n)<e.depth/2?e.height(t,n):0}(n,e,i)||this.#f.some(t=>t.occupies(e,r,i))||t.some(t=>ul(t,[e,r,i]));if(n){let t=typeof this.#d==`number`?this.tank.height*this.#d:0;for(let n=0;n<e.length;n+=3){let i=e[n+1];if(!r(e[n],i,e[n+2]))continue;let a=i<t?this.#r.settledHeight(i,t):i;e[n+1]=-Math.max(a,.001)}return e}let i=0;for(let t=0;t<e.length;t+=3){let[n,a,o]=[e[t],e[t+1],e[t+2]];r(n,a,o)||(e.copyWithin(i,t,t+3),i+=3)}return e.subarray(0,i)}#k(e){for(let t of this.#u)t(e);let{targetFps:t,minPixelRatio:n}=this.#_;this.#g.update(e,t,n/this.#p)&&this.#j();let{config:r}=this.#r,i=this.#a.advance(e),a=i*r.timeStep;this.#C+=a,this.#r.setGravity(this.#x),this.#r.setSwells(this.#y),this.#r.setStream(this.#S??0);let o=this.#s.stir(e);this.#r.setStir(o),this.#r.setColliders(this.colliders,e);for(let e of this.emitters){let t=this.#o.emit(e,a,r.particleSpacing);this.#r.addParticles(t,e.velocity)}let{colliders:s}=this;this.#r.placeGrid(i),this.#r.isJumping&&(this.#w=this.#C);let c=this.#C-this.#w>_h;this.#r.foam.spawns=c||typeof this.#d!=`number`;let{gridStart:l,driftCells:u}=this.#r;this.#N(t=>{for(let n of this.#f)n.beginFrame(t,{elapsed:e,substeps:i,gravity:this.#x,stir:o,colliders:s,slots:this.#r.colliders.slots,gridStart:l,driftCells:u});this.#r.step(t,i),this.#r.colliders.recordRead(t),this.#M(t)}),this.#r.colliders.finishRead()}#A(){this.#j()&&this.#N(e=>this.#M(e))}#j(){let{clientWidth:e,clientHeight:t}=this.#t;if(e===0||t===0)return!1;let n=this.#e.limits.maxTextureDimension2D,r=this.#p*this.#g.scale;return this.#t.width=Math.min(Math.round(e*r),n),this.#t.height=Math.min(Math.round(t*r),n),!0}#M(e){let{width:t,height:n}=this.#t,r=this.camera.frame(t/n,this.#r.drift),i=this.#_.smoothMotion?this.#a.ahead:0,a=this.camera.frame(t/n),o=this.#f[0]?.render(e,a,{width:t,height:n},i);this.#i.render(e,r,i,o)}#N(e){let t=this.#e.createCommandEncoder({label:`water frame`});e(t),this.#e.queue.submit([t.finish()])}};function Sh({detailArea:e,stream:t,extensions:n,endless:r},i,a){if(!e)return;if(typeof a!=`number`)throw new M(`invalid-option`,`detailArea needs fill to be a number`);if(n?.length&&!r)throw new M(`invalid-option`,`detailArea only works with extensions if it is endless`);if(t!==void 0)throw new M(`invalid-option`,`detailArea does not work with stream`);let{width:o,depth:s,edge:c=vh*Math.min(o,s)}=e;return{width:Math.min(o,i.width),depth:Math.min(s,i.depth),edge:c}}function Ch({quality:e=`medium`,particles:t},n,r){if(t===void 0){if(!(e in ld))throw new M(`invalid-option`,`Unknown quality "${String(e)}"`);return ld[e]}if(!(t>0))throw new M(`invalid-option`,`particles must be greater than 0`);let i=typeof r==`number`?r:r.reduce((e,{min:t,max:n})=>e+(n[0]-t[0])*(n[1]-t[1])*(n[2]-t[2]),0)/(n.width*n.height*n.depth);if(!(i>0))throw new M(`invalid-option`,`particles needs some starting water to size the grid`);return t/(4*i)}var wh=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],Th=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]],Eh=e=>{let t=Math.hypot(...e)||1;return[e[0]/t,e[1]/t,e[2]/t]},L=class{#e=[];#t=[];#n=[];face(e,t,n){let[r,i,a]=e,o=Eh(Th(wh(i,r),wh(a,r)));for(let r=1;r+1<e.length;r++)for(let i of[0,r,r+1])this.#e.push(...e[i]),this.#t.push(...n?.[i]??o),this.#n.push(...eg(t[0]),t[1]);return this}slab(e,t,n,r){let i=([e,t],n)=>[e,t,n];return this.face(e.map(e=>i(e,n)),r),this.face(e.map(e=>i(e,t)).reverse(),r),e.forEach((a,o)=>{let s=e[(o+1)%e.length];this.face([i(a,t),i(s,t),i(s,n),i(a,n)],r)}),this}box([e,t,n],[r,i,a],o){let[s,c]=[r/2,i/2],l=[[e-s,t-c],[e+s,t-c],[e+s,t+c],[e-s,t+c]];return this.slab(l,n-a/2,n+a/2,o)}plate(e,t,n,r,i,a){let o=Math.hypot(t[0]-e[0],t[1]-e[1]),[s,c]=[(e[1]-t[1])/o*(n/2),(t[0]-e[0])/o*(n/2)],l=[[e[0]-s,e[1]-c],[t[0]-s,t[1]-c],[t[0]+s,t[1]+c],[e[0]+s,e[1]+c]];return this.slab(l,r,i,a)}cylinder(e,t,n,r,i=16){let a=Eh(wh(t,e)),o=Eh(Th(Math.abs(a[1])>.9?[1,0,0]:[0,1,0],a)),s=Th(a,o),c=e=>{let t=e/i*2*Math.PI,[n,r]=[Math.cos(t),Math.sin(t)];return[o[0]*n+s[0]*r,o[1]*n+s[1]*r,o[2]*n+s[2]*r]},l=(e,t)=>[e[0]+t[0]*n,e[1]+t[1]*n,e[2]+t[2]*n],u=Array.from({length:i},(e,t)=>c(t));return u.forEach((n,a)=>{let o=u[(a+1)%i];this.face([l(e,n),l(e,o),l(t,o),l(t,n)],r,[n,o,o,n])}),this.face(u.map(e=>l(t,e)),r),this.face(u.map(t=>l(e,t)).reverse(),r),this}build(){return{positions:new Float32Array(this.#e),normals:new Float32Array(this.#t),colors:new Float32Array(this.#n)}}},eg=e=>[1,3,5].map(t=>parseInt(e.slice(t,t+2),16)/255),tg={topsoil:{base:`dirt`,cohesion:6e3,dampCohesion:6e3,brittleness:12,grainSize:.035},subsoil:{base:`clay`,cohesion:11e3,dampCohesion:11e3,friction:26,brittleness:10,healing:.5,grainSize:.04},sand:{base:`sand`,dampCohesion:1500,grainSize:.022},gravel:{base:`gravel`,grainSize:.075},mud:{base:`mud`,cohesion:350,dampCohesion:350,viscosity:.05,grainSize:.03}},ng=2.75,rg=3.1,ig=.4,ag=[-3.4,0],og=[-2,-5.7],sg={from:-13,to:8.8,z:-3.6,thickness:.8,top:3.45},cg=sg.z+sg.thickness/2,lg={from:12.5,to:-7,z:5,floor:1.4,halfWidth:.9},ug={x:7.9,z:lg.z,top:2.85},dg=[-10.5,4.6],fg={inner:2.9,outer:4.2},pg=1.15,mg=[14.4,8],hg=e=>{let t=Math.min(Math.max(e,0),1);return t*t*(3-2*t)},gg=(e,t,n)=>e+(t-e)*n,_g={topsoil:tg.topsoil,subsoil:tg.subsoil,packed:{base:`dirt`,color:`#6b5848`,friction:45,cohesion:6e4,dampCohesion:6e4,brittleness:0,grainSize:.03},sand:{...tg.sand,dampCohesion:900},gravel:tg.gravel,castle:{base:`sand`,color:`#d8b277`,cohesion:25e3,dampCohesion:25e3,brittleness:1,healing:0,grainSize:.02}};((e,t,n,r)=>(i,a)=>r-(r-ig)*Math.hypot(i-e,a-t)/n-function(e,t){let n=function(e,t){let n=.09*Math.sin(e*.9+.6)*Math.cos(t*.8)+.05*Math.sin(e*2.1-t*1.7),r=rg+n*(1-hg(1.8-Math.hypot(e-ag[0],t-ag[1])/5)),i=gg(r,ig+.5*n,hg((e-7.2)/7.4)),a=gg(ig,r,hg((-8.4-e)/4.4));return e<sg.to?t<cg?a:i:gg(a,i,hg((t+6)/4.5))}(e,t);if(t<cg)return n;let r=Math.min(Math.max(e,lg.to),lg.from),i=Math.hypot(e-r,t-lg.z),a=lg.floor+Math.max(i-lg.halfWidth,0)*pg,o=Math.hypot(e-dg[0],t-dg[1]),s=lg.floor+Math.max(o-fg.outer,0)*pg,c=rg-Math.max(o-fg.inner+1.2,0)*pg,l=Math.abs(t-lg.z)<2.6?ug.top-Math.abs(e-ug.x)*.62:0;return Math.max(Math.min(n,a,s),Math.min(c,n),l)}(i,a))(mg[0],mg[1],4.4,3.3);var R=[8,1.5,3.2],vg=.36,yg=sg.z-sg.thickness/2,bg=2.39,[xg,Sg]=[og[0]-R[0]/2,og[0]+R[0]/2];[{min:[-18,0,-11],max:[17.8,bg,yg]},{min:[-18,bg,-11],max:[xg,ng,yg]},{min:[Sg,bg,-11],max:[17.8,ng,yg]},{min:[xg,bg,-11],max:[Sg,ng,og[1]-R[2]/2]},{min:[sg.to,0,yg],max:[17.8,ng,11]}].reduce((e,{min:t,max:n})=>e+(n[0]-t[0])*(n[1]-t[1])*(n[2]-t[2]),0);var Cg=1e3*vg/R[1],wg=.38,z={x:-3.1,from:1.75,to:3.35,length:1.3},Tg=9.81,Eg=26e3,e_=3.2,t_=42e3,n_=1500,r_=4,i_=6e4,a_=16e3,o_=6e4,s_=14e3,c_=.3,l_=.95,u_=1/60,d_=1.5,f_=1.6,p_=2,m_=class{collider;model;min=[-R[0]/2,-R[1]/2,-R[2]/2];max=[R[0]/2,R[1]/2,R[2]/2];walls;moored=!0;#e;#t;#n;#r=[0,0,0];#i=[0,0];#a=0;#o=0;#s=u_;constructor(e={berth:og,seaLevel:ng}){let{berth:t,seaLevel:n,thrust:r=Eg}=e;this.#e=e,this.#t=r,this.collider={shape:`box`,position:[t[0],n-vg+R[1]/2,t[1]],rotation:[0,0,0,1],size:R,density:Cg,hollow:!0,visible:!1},this.model={mesh:C_(),body:this.collider},this.#n=this.collider.position;let[i,a,o]=this.max,s=(e,t)=>({min:e,max:t});this.walls=[s([-i,-a,-o],[i,-a+wg,o]),s([-i,-a,-o],[-i+wg,a,o]),s([i-wg,-a,-o],[i,a,o]),s([-i,-a,-o],[i,a,-o+wg]),s([-i,-a,o-wg],[i,a,o]),s([z.x-z.length/2,z.from,-o],[z.x+z.length/2,z.to,o])]}get heading(){let[e,,t]=j(this.#c,[1,0,0]);return Math.atan2(-t,e)}get speed(){return Math.hypot(this.#r[0],this.#r[2])}get cargo(){return this.#o}get#c(){return this.collider.rotation}toLocal(e){let[t,n,r]=this.collider.position,[i,a,o,s]=this.#c;return j([-i,-a,-o,s],[e[0]-t,e[1]-n,e[2]-r])}hold(e){e!==(this.collider.density===void 0)&&(this.collider.density=e?void 0:Cg,this.collider.position=[...this.collider.position])}reset(){this.collider.density=Cg,this.moored=!0,this.#o=this.#a=0,this.#r=[0,0,0],this.#i=[0,0],this.#n=this.collider.position}update({throttle:e,rudder:t},n,r){if(r<=0)return;let{position:i}=this.collider,{berth:a}=this.#e;this.#s+=(r-this.#s)*.1;let o=Math.min(u_/this.#s,1),s=o**2,c=1-Math.exp(-r/.15);this.#r=[0,1,2].map(e=>{let t=(i[e]-this.#n[e])/r;return this.#r[e]+(t-this.#r[e])*c}),this.#n=i;let l=Math.max(n/Tg,0);this.#o+=(l-this.#o)*(1-Math.exp(-r/p_));let u=e!==0||t!==0;this.#a=u?0:this.#a+r;let d=Math.hypot(i[0]-a[0],i[2]-a[1]);u?this.moored=!1:this.#a>d_&&d<f_&&Math.abs(this.heading)<.35&&(this.moored=!0);let f=j(this.#c,[1,0,0]),[p,,m]=this.#r,{topSpeed:h=e_}=this.#e,g=Math.min(Math.max((h-this.speed)/.5,0),1),_=e*this.#t*g*Math.max(1-this.#i[e<0?0:1],0),v=[f[0]*_,0,f[2]*_],y=t*t_*(.6+.4*Math.min(this.speed,1));this.moored&&(v=[(a[0]-i[0])*i_*s-p*a_*o,0,(a[1]-i[2])*i_*s-m*a_*o],y=-this.heading*6e4*s);let b=n_*Math.min(Math.max(f[0]*p+f[2]*m,0),r_)**2,x=R[0]/2;v[1]+=b;let S=[-f[2]*x*b,y,f[0]*x*b],{ground:C}=this.#e;C?this.#l(C,v,S,s,o):S[1]+=this.#u(v,s,o),this.collider.force=v,this.collider.torque=S}#l(e,t,n,r,i){let[a,o,s]=this.collider.position;this.#i=[0,0];for(let c of[-1,-.4,.4,1])for(let l of[-1,1]){let u=j(this.#c,[c*R[0]/2,-R[1]/2,l*R[2]/2]),[d,f]=[a+u[0],s+u[2]],p=Math.min(e(d,f)-o-u[1],1);if(p<=0)continue;let m=c<0?0:1;this.#i[m]=Math.max(this.#i[m],p/c_);let h=(e(d+.8,f)-e(d-.8,f))/1.6,g=(e(d,f+.8)-e(d,f-.8))/1.6,_=Math.hypot(h,g)>l_,v=Math.hypot(h,+!_,g),y=[-h/v,_?0:1/v,-g/v],[b,x,S]=this.#r,C=b*y[0]+x*y[1]+S*y[2],w=Math.max(p*o_*r-C*s_*i/2,0),ee=_?0:s_*i/4,T=[y[0]*w-b*ee,y[1]*w,y[2]*w-S*ee];t[0]+=T[0],t[1]+=T[1],t[2]+=T[2],n[0]+=u[1]*T[2]-u[2]*T[1],n[1]+=u[2]*T[0]-u[0]*T[2],n[2]+=u[0]*T[1]-u[1]*T[0]}}#u(e,t,n){let[r,,i]=this.collider.position,a=sg.z-sg.thickness/2-.08,o=0;for(let s of[-1,0,1])for(let c of[-1,1]){let l=j(this.#c,[s*R[0]/2,0,c*R[2]/2]),[u,d]=[r+l[0],i+l[2]],f=d-a;if(f<=0||f>1.5||u<sg.from||u>sg.to)continue;let p=-Math.min(f*o_*t,9e4)-this.#r[2]*s_*n;e[2]+=p,o-=l[0]*p}return o}},h_=[`#b4412c`,.25],g_=[`#8f3222`,.25],__=[`#e9e4d8`,.3],v_=[`#5b5f63`,.3],y_=[`#f1eee6`,.4],b_=[`#22323c`,1],x_=[`#2b2e31`,.2],S_=[`#ffd257`,.9];function C_(){let e=new L,[t,n,r]=[R[0]/2,R[1]/2,R[2]/2];e.box([0,-n+wg/2,0],[2*t,wg,2*r],v_);for(let i of[-1,1]){e.box([i*(t-wg/2),0,0],[wg,2*n,2*r],h_),e.box([0,0,i*(r-wg/2)],[2*t,2*n,wg],h_);for(let a=-t+.2;a<t;a+=.4)e.box([a,-.06,i*(r+.03)],[.2,2*n-.3,.08],g_);for(let a=-r+.2;a<r;a+=.4)e.box([i*(t+.03),-.06,a],[.08,2*n-.3,.2],g_);e.box([i*(t-.17),n+.03,0],[.5,.1,2*r+.14],__),e.box([0,n+.03,i*(r-.17)],[2*t+.14,.1,.5],__);for(let a of[-t+1.9,.4,t-.6])e.cylinder([a,n,i*(r-.18)],[a,n+.3,i*(r-.18)],.09,x_,10);for(let t of[z.x-.5,z.x+.5]){let a=i*(r-.2);e.cylinder([t,n,a],[t,z.from,a],.07,y_,8)}}let i=(z.from+z.to)/2;return e.box([z.x,z.from,0],[z.length+.3,.12,2*r],x_),e.box([z.x,i,0],[z.length,z.to-z.from,2],y_),e.box([z.x,i+.25,0],[z.length+.04,.6,1.7],b_),e.box([z.x,i+.25,0],[z.length-.4,.6,2.04],b_),e.box([z.x,z.to+.05,0],[z.length+.35,.12,2.3],h_),e.cylinder([z.x-.4,z.to,.5],[z.x-.4,z.to+.9,.5],.12,x_,12),e.cylinder([z.x,z.to,-.4],[z.x,z.to+1.3,-.4],.035,y_,6),e.box([z.x,z.to+1.35,-.4],[.14,.14,.14],S_),e.build()}var w_=matchMedia(`(pointer: coarse)`).matches&&Math.min(screen.width,screen.height)<600,T_={low:.27,medium:.235,high:.2,ultra:.17},E_=[`#a9a79f`,.05],e1=[`#c9c5b8`,.05],t1=[`#f3efe6`,.25],n1=[`#c23b2b`,.25],r1=[`#35393c`,.3],i1=[`#ffe9a3`,1],a1=[`#7d5c3b`,.05],o1=[`#7a6248`,.05],s1=[`#4f7f3a`,.15],c1=[`#6b9c46`,.15];function l1([e,t,n],r){let i=new L,a=[r,.25];i.box([0,0,0],[e-.05,t-.05,n-.05],a);for(let r of[-1,1]){for(let o=-e/2+.14;o<e/2-.05;o+=.142)i.box([o,0,r*n/2-r*.02],[.07,t-.1,.04],a);for(let o of[-1,1]){let[s,c]=[r*t/2-r*.04,o*n/2-o*.04];i.box([0,s,c],[e,.08,.08],a),i.box([r*e/2-r*.04,0,c],[.08,t,.08],a)}i.box([e/2,0,r*.12],[.03,t-.15,.03],e1)}return i.build()}var B={length:3.9,height:.84,width:.9,offset:1.18},u1=[.5,.55],d1=[1.8,.62],f1=2.1,p1=[1.3,.72,1.25],m1=p1[2],h1=n.map(([e,t])=>[e*p1[0],t*p1[1]]),g1=[1.7400000000000002,.02],_1=[-.146,.318],v1=.46,y1=([e,t],n)=>[e*Math.cos(n)-t*Math.sin(n),e*Math.sin(n)+t*Math.cos(n)],b1=(e,t)=>[e[0]+t[0],e[1]+t[1]];function x1({boom:e,stick:t,bucket:n}){let r=e+t,i=r+n,a=b1(u1,y1([4,0],e)),o=b1(a,y1([f1,0],r));return{boom:{at:u1,angle:e},stick:{at:a,angle:r},bucket:{at:o,angle:i}}}var S1=({at:e,angle:t},n)=>b1(e,y1(n,t));function C1([e,t],n,r){let[i,a]=[Math.cos(r),Math.sin(r)];return[e*i+n*a,1+t,n*i-e*a]}var w1={drive:0,steer:0,swing:0,boom:0,stick:0,bucket:0},T1={swing:{min:-1/0,max:1/0,speed:.75,torque:6e4},boom:{min:-.75,max:1.05,speed:.42,torque:27e4,torqueBack:16e4},stick:{min:-2.65,max:-.55,speed:.7,torque:15e4},bucket:{min:-2.75,max:.6,speed:1.15,torque:105e3}},E1=[`swing`,`boom`,`stick`,`bucket`],e0={swing:0,boom:.62,stick:-1.75,bucket:-1.3},t0=1.3,n0=.95,r0=.14,i0=.4,a0=.3,o0=.19,s0=.4,c0=.95,l0=5e5,u0=17e4,d0=class{gear;body;colliders;joints={...e0};travelled=[0,0];strain={swing:0,boom:0,stick:0,bucket:0};#e;#t;#n;#r;#i;#a={swing:0,boom:0,stick:0,bucket:0};#o=[0,0];constructor(e,t=[],n=1){this.gear=n,this.#e=e,this.#i=t,this.body={position:e};let{body:r}=this,i={body:r,visible:!1},a=e=>({...i,shape:`track`,position:[0,B.height/2,e],size:[B.length,B.height,B.width],density:850,friction:c0,belt:0});this.#t=[a(-B.offset),a(B.offset)];let o={...i,shape:`box`,position:[0,.68,0],size:[2.2,.4,1.5],density:1200},s=(e,t,n)=>({center:e,collider:{...i,shape:`box`,position:e,size:t,density:n}});this.#n=[s([-.35,.62,0],[2.3,1.05,2.3],250),s([-1.75,.62,0],[.6,1,2.3],2600)];let c=(e,[t,n],r,a,o)=>({on:e,center:[(t[0]+n[0])/2,(t[1]+n[1])/2],angle:Math.atan2(n[1]-t[1],n[0]-t[0]),collider:{...i,shape:`box`,position:[0,0,0],size:[Math.hypot(n[0]-t[0],n[1]-t[1]),r,a],density:o,friction:s0}}),l={on:`bucket`,center:[p1[0]/2,p1[1]/2],angle:0,collider:{...i,shape:`bucket`,position:[0,0,0],size:p1,density:480,friction:s0}};this.#r=[c(`boom`,[[0,0],d1],.5,.42,900),c(`boom`,[d1,[4,0]],.45,.42,900),c(`stick`,[[-.4,.08],[f1,0]],.38,.36,900),l],this.colliders=[...this.#t,o,...this.#n.map(e=>e.collider),...this.#r.map(e=>e.collider)],this.#f()}get payload(){let e=0;for(let{on:t,collider:n}of this.#r)t===`bucket`&&(e-=n.load?.force[1]??0);return Math.max(e/9.81,0)}get heading(){let[e,,t]=j(this.body.rotation??[0,0,0,1],[1,0,0]);return Math.atan2(-t,e)}reset(){Object.assign(this.joints,e0);for(let e of E1)this.#a[e]=this.strain[e]=0;this.#o.fill(0),this.body.position=this.#e,this.body.rotation=[0,0,0,1],this.#f()}place(e,t){for(let e of E1)this.#a[e]=0;this.#o.fill(0),this.body.position=e,this.body.rotation=_t([0,1,0],t*180/Math.PI)}update(e,t){if(t<=0)return;let n=Math.min(t,.05);this.#s(e,n),this.#d();for(let t of E1){let{min:r,max:i,speed:a}=T1[t],o=1-Math.exp(-n/(t===`swing`?i0:r0)),s=-this.strain[t]*Math.sign(e[t]),c=Math.min(Math.max(1-s,0),1);this.#a[t]+=(e[t]*a*c-this.#a[t])*o;let l=this.joints[t],u=this.#l();this.joints[t]=Math.min(Math.max(l+this.#a[t]*n,r),i),this.#l()>u+1e-6&&(this.joints[t]=l,this.#a[t]=0)}this.#f()}#s({drive:e,steer:t},n){let r=1-Math.exp(-n/a0);[-1,1].forEach((i,a)=>{let o=e*t0+i*t*n0,s=Math.min(Math.max(o,-1.3),t0)*this.gear;this.#o[a]+=(s-this.#o[a])*r,Math.abs(this.#o[a])<.001&&(this.#o[a]=0),this.#t[a].belt=this.#o[a],this.travelled[a]+=this.#o[a]*n}),this.body.force=this.#c()}#c(){let e=[0,0,0];for(let t of[-1,-.33,.33,1])for(let n of[-1,1]){let[r,i,a]=this.#u([t*B.length/2,.4,n*(B.offset+B.width/2)]);for(let t of this.#i){if(t.toLocal)continue;let{min:n,max:o}=t;if(i>o[1])continue;let s=[r-n[0],o[0]-r,a-n[2],o[2]-a],c=Math.min(...s);if(c<=0)continue;let l=Math.min(c*l0,u0)/2,u=s.indexOf(c);e[u<2?0:2]+=u%2==0?-l:l}}return e}#l(){let e=x1(this.joints),{swing:t}=this.joints,n=0,r=(e,r)=>{let i=this.#u(C1(e,r,t));for(let e of this.#i){let[t,r,a]=e.toLocal?.(i)??i;for(let{min:i,max:o}of e.walls){let e=Math.min(t-i[0],o[0]-t,r-i[1],o[1]-r,a-i[2],o[2]-a);n+=Math.max(e,0)}}};for(let t of h1)for(let n of[-.5,0,.5])r(S1(e.bucket,t),n*(m1+o0));for(let t of[.5,1,1.5])r(S1(e.stick,[t,-.15]),0);for(let t of[2.4,3.2])r(S1(e.boom,[t,0]),0);return n}#u(e){let{position:t,rotation:n=[0,0,0,1]}=this.body,[r,i,a]=j(n,e);return[r+t[0],i+t[1],a+t[2]]}#d(){let e=x1(this.joints),{swing:t}=this.joints,n=this.body.rotation??[0,0,0,1],r=j(n,[0,1,0]),i=j(n,[Math.sin(t),0,Math.cos(t)]),a={swing:[`boom`,`stick`,`bucket`],boom:[`boom`,`stick`,`bucket`],stick:[`stick`,`bucket`],bucket:[`bucket`]};for(let n of E1){let o=n===`swing`?[0,0]:e[n].at,s=this.#u(C1(o,0,t)),c=n===`swing`?r:i,l=0;for(let{on:e,collider:t}of this.#r){let{load:r}=t;if(!r||!a[n].includes(e))continue;let[i,o,u]=this.#u(t.position),d=[i-s[0],o-s[1],u-s[2]],[f,p,m]=r.force;l+=c[0]*(d[1]*m-d[2]*p+r.torque[0]),l+=c[1]*(d[2]*f-d[0]*m+r.torque[1]),l+=c[2]*(d[0]*p-d[1]*f+r.torque[2])}let{torque:u,torqueBack:d=u}=T1[n];this.strain[n]=l/(l>0?d:u)}}#f(){let{swing:e}=this.joints,t=x1(this.joints),n=_t([0,1,0],e*180/Math.PI);for(let{collider:t,center:r}of this.#n)t.position=C1([r[0],r[1]],r[2],e),t.rotation=n;for(let{collider:r,on:i,center:a,angle:o}of this.#r)r.position=C1(S1(t[i],a),0,e),r.rotation=f0(n,t[i].angle+o)}},f0=(e,t)=>vt(e,_t([0,0,1],t*180/Math.PI)),p0=.14,m0=.4,h0=.6,g0=.05,_0=.12,v0=.06,y0=[{to:{swing:0,boom:.95,stick:-1.2,bucket:-.45},within:6,returns:!0},{to:{boom:.35,stick:-1.05},within:3},{to:{boom:.04},within:2},{to:{boom:-.02,stick:-1.75,bucket:-.55},within:4.5,digs:!0},{to:{boom:.02,stick:-2,bucket:-1.9},within:3,digs:!0},{to:{boom:.12,stick:-1.75,bucket:-1.8},within:1.5},{to:{boom:.8,stick:-1.65,bucket:-2.45},within:4},{to:{swing:Math.PI/2,boom:1,stick:-1.5,bucket:-2.7},within:6},{to:{swing:Math.PI/2,bucket:.3},within:4.5},{to:{bucket:-.5},within:1.5}],b0=e=>Math.min(Math.max(e,-1),1),x0={swing:0,boom:.75,stick:-1.7,bucket:-2.3},S0=4,C0=.35,w0=.05,T0=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),E0=class{#e={moves:y0};#t=0;#n=0;#r=null;#i=0;#a=null;running=!1;start(e={moves:y0}){this.#e=e,this.#t=this.#n=0,this.#r=null,this.#a=e.from?`lift`:null,this.running=!0}stop(){this.running=!1}get step(){return this.#t}read(e,t){if(this.#n+=t,this.#a)return this.#o(e);let{moves:n}=this.#e,{to:r,within:i,digs:a,returns:o}=n[this.#t],{levers:s,isThere:c}=ev(e,r),l=c;if(this.#r||(this.#r=e.body.position,this.#i=e.heading),o){let[t,,n]=e.body.position,[r,i]=[Math.cos(e.heading),Math.sin(e.heading)],a=(t-this.#r[0])*r-(n-this.#r[2])*i;Math.abs(a)>_0&&(s.drive=b0(-a/.4),l=!1);let o=T0(e.heading,this.#i);Math.abs(o)>v0&&(s.steer=b0(o/.25),l=!1)}if(a){let t=Math.max(e.strain.stick-h0,0)*4;s.boom=b0(s.boom+t)}return(l||this.#n>i)&&(this.#t=(this.#t+1)%n.length,this.#n=0),s}#o(e){let{at:t,heading:n}=this.#e.from;if(this.#a===`lift`){let{levers:t,isThere:n}=ev(e,{...x0,swing:e.joints.swing});return(n||this.#n>S0)&&(this.#a=`drive`),t}let{levers:r}=ev(e,x0),[i,,a]=e.body.position,[o,s]=[t[0]-i,t[1]-a],c=Math.hypot(o,s);if(this.#a===`drive`&&c>C0){let t=T0(e.heading,Math.atan2(-s,o)),n=Math.abs(t)>Math.PI/2,i=n?T0(Math.PI,t):t;r.steer=b0(i/.25);let a=b0(c)*Math.max(1-Math.abs(i)/.35,0);return r.drive=n?-a:a,r}this.#a=`turn`;let l=T0(e.heading,n);return r.steer=b0(l/.25),Math.abs(l)<w0&&(this.#a=null,this.#n=0),r}};function ev(e,t){let n={...w1},r=!0;for(let[i,a]of Object.entries(t)){let t=a-e.joints[i];i===`swing`&&(t=Math.atan2(Math.sin(t),Math.cos(t))),n[i]=b0(t/(i===`swing`?m0:p0)),Math.abs(t)>g0&&(r=!1)}return{levers:n,isThere:r}}var tv=[`#e8a317`,.35],V=[`#33363a`,.2],nv=[`#1c1d1f`,.1],H=[`#8b8f93`,.5],rv=[`#d4d8dc`,.95],iv=[`#6d6a66`,.45],av=[`#22323c`,1],ov=[`#fff3c8`,.9],sv=34,cv=.07,lv=.09,uv=class{models;#e;#t;#n;#r;#i;#a;#o;#s;constructor(e){this.#e=e;let{body:t}=e,n=e=>({mesh:e,body:t});this.#t=n(function(){let e=new L;e.box([-.3,.1,0],[2.7,.16,2.3],V),e.slab([[-1.45,.18],[.1,.18],[.1,.98],[-.1,1.12],[-1.45,1.12]],-.32,1.13,tv),e.slab([[-1.45,.18],[-.75,.18],[-.75,1.12],[-1.45,1.12]],-1.13,-.32,tv),e.slab([[-2.02,.32],[-1.86,.1],[-1.45,.1],[-1.45,1.08],[-1.9,1.08],[-2.02,.9]],-1.15,1.15,V);for(let t=0;t<6;t++)e.box([-1.1+t*.12,.66,1.135],[.05,.5,.02],nv);e.box([.62,.4,.78],[1,.44,.66],tv),e.cylinder([-.95,1.1,.75],[-.95,1.5,.75],.06,H,12),e.box([-.4,1.14,.3],[.7,.05,.8],V);let[t,n]=[-1.13,-.36],r=[[-.66,.2],[1.02,.2],[1.02,.75],[.72,1.82],[-.66,1.82]];e.slab(r,t+.03,n-.03,av);for(let[i,a]of[[t,t+.07],[n-.07,n]])r.forEach((t,n)=>e.plate(t,r[(n+1)%r.length],.09,i,a,tv)),e.plate([.02,.2],[.02,1.82],.07,i,a,tv);e.box([.18,.4,(t+n)/2],[1.7,.42,n-t+.02],tv),e.box([.04,1.87,(t+n)/2],[1.5,.08,n-t+.06],tv);for(let r of[t+.15,n-.15])e.box([.76,1.95,r],[.08,.1,.14],ov);for(let t of[-.3,.3])e.slab([[.2,.1],[1.16,.04],[1.1,.22],[u1[0]+.14,u1[1]+.13],[u1[0]-.14,u1[1]+.13]],t-.035,t+.035,V);return e.cylinder([...u1,-.38],[...u1,.38],.09,H),e.cylinder([.98,.12,-.42],[.98,.12,.42],.06,H),e.build()}()),this.#n=n(function(){let e=new L,[t,n]=d1;e.slab([[-.12,-.1],[.12,-.14],[t+.08,n-.36],[t-.05,n+.28],[-.1,.13]],-.2,.2,tv),e.slab([[t+.08,n-.36],[3.95,-.14],[4.13,0],[4,.14],[t-.05,n+.28]],-.2,.2,tv);for(let t of[-.1,.1])e.slab([[1.42,n+.05],[1.98,n+.05],[1.78,1.1],[1.62,1.1]],t-.03,t+.03,V);return e.cylinder([1.75,.3,-.42],[1.75,.3,.42],.075,H),e.cylinder([4,0,-.27],[4,0,.27],.1,H),e.box([2.3,.72,.23],[.12,.1,.06],ov),e.build()}()),this.#r=n(function(){let e=new L;e.slab([[-.62,.12],[.05,-.18],[f1,-.1],[f1+.1,.02],[f1-.05,.11],[.3,.27],[-.56,.28]],-.15,.15,tv);for(let t of[-.1,.1])e.slab([[-.1,.24],[.42,.24],[.2,.5],[.04,.5]],t-.025,t+.025,V);return e.cylinder([-.5,.2,-.2],[-.5,.2,.2],.075,H),e.cylinder([...g1,-.25],[...g1,.25],.06,H),e.cylinder([f1,0,-.32],[f1,0,.32],.075,H),e.build()}()),this.#i=n(function(){let e=new L,t=m1/2;h1.slice(1).forEach((n,r)=>{let i=h1[r],a=Math.hypot(n[0]-i[0],n[1]-i[1]),o=[(n[1]-i[1])/a*lv/2,(i[0]-n[0])/a*lv/2],s=e=>[e[0]+o[0],e[1]+o[1]];e.plate(s(i),s(n),lv,-t-lv,t+lv,r===0?iv:V)});for(let n of[-1,1]){let r=n*(t+lv/2);e.slab(h1,r-lv/2,r+lv/2,V),e.plate([1.3,.01],[.04,.12],.1,r-lv*.65,r+lv*.65,iv)}for(let t=0;t<5;t++){let n=(t/4-.5)*(m1-.02);e.slab([[1.24,.12],[1.27,-.02],[1.52,-.1],[1.38,.13]],n-.06,n+.06,H)}for(let t of[-.24,.24])e.slab([[-.09,-.07],[.1,-.08],[.45,.62],[.2,.62],[_1[0]-.08,_1[1]+.06]],t-.03,t+.03,V);return e.cylinder([..._1,-.3],[..._1,.3],.06,H),e.build()}()),this.#a=[new dv(t,1.25,.085,-.34),new dv(t,1.25,.085,.34),new dv(t,1.35,.09,0),new dv(t,1.05,.075,0)];let r=new L().box([v1/2,0,0],[v1,.1,.05],V).cylinder([0,0,-.04],[0,0,.04],.08,H).cylinder([v1,0,-.04],[v1,0,.04],.08,H).build();this.#o=[`rocker`,`link`].flatMap(e=>[-.2,.2].map(t=>({kind:e,z:t,model:n(r)})));let i=function(){let e=(2*(B.length-B.height)+Math.PI*B.height)/sv;return new L().box([0,0,0],[e*.9,cv,B.width],nv).box([e*.25,cv*.8,0],[.03,.06,B.width],V).build()}();this.#s=[0,1].map(()=>Array.from({length:sv},()=>n(i))),this.models=[n(function(){let e=new L,t=B.height/2,n=(B.length-B.height)/2,r=t-cv;e.box([0,.66,0],[2.1,.34,1.6],V),e.cylinder([0,.8,0],[0,1.02,0],.72,nv,24);for(let i of[-1,1]){let a=i*B.offset,[o,s]=[a-B.width*.3,a+B.width*.3];e.box([0,t+.04,a],[2*n,.34,B.width*.5],V);for(let i of[-n,n])e.cylinder([i,t,o],[i,t,s],r,V,20),e.cylinder([i,t,o-.03],[i,t,s+.03],r*.5,tv,14);for(let t=0;t<6;t++){let r=-n+(t+.75)*2*n/6.5;e.cylinder([r,.21,o],[r,.21,s],.13,H,12)}}return e.build()}()),this.#t,this.#n,this.#r,this.#i,...this.#a.flatMap(e=>e.models),...this.#o.map(e=>e.model),...this.#s.flat()],this.update()}update(){let{joints:e,travelled:t}=this.#e,n=x1(e),r=_t([0,1,0],e.swing*180/Math.PI),i=(t,n,i,a=0)=>{t.position=C1(n,a,e.swing),t.rotation=f0(r,i)};i(this.#t,[0,0],0);for(let e of[`boom`,`stick`,`bucket`])i({boom:this.#n,stick:this.#r,bucket:this.#i}[e],n[e].at,n[e].angle);let a=S1(n.stick,g1),o=S1(n.bucket,_1),s=function(e,t,n){let[r,i]=[t[0]-e[0],t[1]-e[1]],a=Math.hypot(r,i)||1e-6,o=Math.sqrt(Math.max(n**2-(a/2)**2,0))/a;return[(e[0]+t[0])/2-i*o,(e[1]+t[1])/2+r*o]}(o,a,v1),c=[[[.98,.12],S1(n.boom,[1.75,.3])],[[.98,.12],S1(n.boom,[1.75,.3])],[S1(n.boom,[1.7,1]),S1(n.stick,[-.5,.2])],[S1(n.stick,[.12,.42]),s]];this.#a.forEach((e,t)=>e.place(c[t][0],c[t][1],i));for(let{model:e,z:t,kind:n}of this.#o){let r=n===`rocker`?a:o;i(e,r,Math.atan2(s[1]-r[1],s[0]-r[0]),t)}this.#s.forEach((e,n)=>{let r=(n===0?-1:1)*B.offset;e.forEach((e,i)=>function(e,t,n,r){let i=B.height/2-cv/2,a=B.length-B.height,o=2*a+2*Math.PI*i,s=(t*o+n)%o;s<0&&(s+=o);let c=B.height/2,l=0,u;s<a?u=[s-a/2,c+i,r]:s<a+Math.PI*i?(l=-(s-a)/i,u=[a/2-i*Math.sin(l),c+i*Math.cos(l),r]):s<2*a+Math.PI*i?(l=-Math.PI,u=[a/2-(s-a-Math.PI*i),c-i,r]):(l=-Math.PI-(s-2*a-Math.PI*i)/i,u=[-a/2-i*Math.sin(l),c+i*Math.cos(l),r]),e.position=u,e.rotation=_t([0,0,1],l*180/Math.PI)}(e,i/sv,t[n],r))})}},dv=class{z;models;constructor(e,t,n,r){this.z=r;let i=new L().cylinder([0,0,0],[t,0,0],n,tv).cylinder([t-.09,0,0],[t,0,0],n*1.18,V).cylinder([0,0,-n*1.2],[0,0,n*1.2],n*1.1,V),a=new L().cylinder([-t,0,0],[0,0,0],n*.55,rv).cylinder([0,0,-n*1.2],[0,0,n*1.2],n,V);this.models=[{mesh:i.build(),body:e},{mesh:a.build(),body:e}]}place(e,t,n){let r=Math.atan2(t[1]-e[1],t[0]-e[0]);n(this.models[0],e,r,this.z),n(this.models[1],t,r,this.z)}},fv={KeyW:`drive+`,KeyS:`drive-`,KeyA:`steer+`,KeyD:`steer-`,ArrowLeft:`swing+`,ArrowRight:`swing-`,ArrowUp:`boom+`,ArrowDown:`boom-`,KeyR:`stick+`,KeyF:`stick-`,KeyQ:`bucket-`,KeyE:`bucket+`},pv=.12,mv=e=>({lever:e.slice(0,-1),direction:e.endsWith(`+`)?1:-1}),hv=class{#e=new Map;#t;constructor(e){this.#t=[...e],addEventListener(`keydown`,e=>this.#n(e)),addEventListener(`keyup`,e=>this.#i(e.code)),addEventListener(`blur`,()=>{this.#e.clear(),this.#a()});for(let e of this.#t)e.addEventListener(`pointerdown`,t=>{e.setPointerCapture(t.pointerId),this.#r(`pointer ${t.pointerId}`,e.dataset.lever)}),e.addEventListener(`lostpointercapture`,e=>{this.#i(`pointer ${e.pointerId}`)}),e.addEventListener(`contextmenu`,e=>e.preventDefault())}read(){let e={...w1};for(let t of new Set(this.#e.values())){let{lever:n,direction:r}=mv(t);e[n]+=r}let t=navigator.getGamepads().find(e=>e?.connected);if(t){let n=e=>{let n=t.axes[e]??0;return Math.abs(n)<pv?0:n},r=e=>t.buttons[e]?.value??0;e.swing-=n(0),e.stick-=n(1),e.bucket+=n(2),e.boom+=n(3),e.drive+=r(7)-r(6)+r(12)-r(13),e.steer+=r(4)-r(5)+r(14)-r(15)}for(let t of Object.keys(e))e[t]=Math.min(Math.max(e[t],-1),1);return e}#n(e){let t=fv[e.code];!t||e.ctrlKey||e.metaKey||e.altKey||e.target instanceof HTMLInputElement||e.target instanceof HTMLSelectElement||(e.preventDefault(),this.#r(e.code,t))}#r(e,t){this.#e.set(e,t),this.#a()}#i(e){this.#e.delete(e),this.#a()}#a(){let e=new Set(this.#e.values());for(let t of this.#t)t.classList.toggle(`held`,e.has(t.dataset.lever))}},gv=e=>Math.min(Math.max(e,0),1),U=(e,t,n)=>e+(t-e)*n;function W(e,t,n){let r=gv((n-e)/(t-e));return r*r*(3-2*r)}function _v(e,t,n){let r=1/0,i=0,a=0;for(let o=0;o+1<n.length;o++){let[s,c]=n[o],[l,u]=n[o+1],[d,f]=[l-s,u-c],p=Math.hypot(d,f)||1e-6,m=gv(((e-s)*d+(t-c)*f)/p**2),h=Math.hypot(e-s-d*m,t-c-f*m);h<r&&(r=h,i=a+m*p),a+=p}return{distance:r,along:i}}function G(e,t,[n,r],[i,a]){let o=Math.max(n-e,e-i),s=Math.max(r-t,t-a);return Math.max(o,s)<0?Math.max(o,s):Math.hypot(Math.max(o,0),Math.max(s,0))}function vv(e){let t=e;return()=>(t=Math.imul(t,1664525)+0x3c6ef35f>>>0)/2**32}function yv(e,t,n){let r=(e,t)=>{let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)},[i,a]=[e/n,t/n],[o,s]=[Math.floor(i),Math.floor(a)],[c,l]=[W(0,1,i-o),W(0,1,a-s)];return 2*U(U(r(o,s),r(o+1,s),c),U(r(o,s+1),r(o+1,s+1),c),l)-1}function bv(e,t){let n=e.length,r=r=>e[t?(r+n)%n:Math.min(Math.max(r,0),n-1)],i=[];for(let e=0;e<(t?n:n-1);e++){let[t,n,a,o]=[r(e-1),r(e),r(e+1),r(e+2)],s=Math.max(Math.round(Math.hypot(a[0]-n[0],a[1]-n[1])),1);for(let e=0;e<s;e++){let r=e/s,c=e=>n[e]+.5*r*(a[e]-t[e]+r*(2*t[e]-5*n[e]+4*a[e]-o[e]+r*(3*(n[e]-a[e])+o[e]-t[e])));i.push([c(0),c(1)])}}return i.push(t?i[0]:r(n-1)),i}var K={width:264,depth:204},xv={width:480,depth:440},Sv={width:28,depth:20},Cv={width:68,height:7.5,depth:60},q=1.7,wv=2.5,Tv=5.2,J={from:-44,to:28,z:-40,top:wv},Ev=[-3.4,-36.4],ey=[-2,-42.2],ty=[-2.5,-30.9],ny=bv([[32,-34],[33,-50],[31,-66],[22,-77],[9,-82]],!1),ry=[5.5,-82.6],iy={x:103,z:8,top:1.73},ay=[iy.x-2.5,iy.z-4.5],oy={x:95.6,z:8,radius:3,floor:.6},sy={from:124,to:oy.x,floor:.35,halfWidth:.9,slope:1.15},cy={min:[-91,7],max:[-73,25],floor:2.6},Y={min:[27,-2],max:[38,4],floor:.9},ly={width:7,isLoop:!0,points:bv([[-44,-23],[-18,-22.5],[10,-22.5],[44,-24],[70,-13],[83,9],[77,36],[55,56],[22,61],[-10,56],[-32,41],[-45,21],[-52,2],[-53,-14]],!0)},uy=[ly,{width:6.4,isLoop:!1,points:bv([[10,-22.5],[11,0],[15,26],[22,61]],!1)},{width:6.4,isLoop:!1,points:bv([[-52,2],[-24,8],[12,10],[48,14],[83,9]],!1)},{width:6,isLoop:!1,points:bv([[-49.5,9],[-60,14],[-74,16]],!1)},{width:5,isLoop:!1,points:[[31,-24],...ny]},{width:6,isLoop:!1,points:bv([[-53,-14],[-76,-17],[-96,-6],[-103,14],[-101,32]],!1)}];function dy(e,t,n){let r=1/0;for(let i of uy)i!==n&&(r=Math.min(r,_v(e,t,i.points).distance-i.width/2));return r}var fy=.5,py=K.width/fy+1,my=K.depth/fy+1,hy=function(){let e=new Float32Array(py*my),t=new Float32Array(py*my),n=new Float32Array(py*my),r=new Float32Array(py*my).fill(1e3);for(let{points:e,width:i,isLoop:a}of uy){let o=e.map(([e,t])=>Math.max(gy(e,t),wv)),s=o.map((e,t)=>{let n=0,r=0;for(let e=t-14;e<=t+14;e++)!a&&(e<0||e>=o.length)||(n+=o[(e+o.length)%o.length],r++);return n/r});e.forEach(([e,a],o)=>{let[c,l]=[(e+K.width/2)/fy,(a+K.depth/2)/fy],u=11/fy;for(let e=Math.ceil(l-u);e<=l+u;e++)for(let a=Math.ceil(c-u);a<=c+u;a++){if(e<0||a<0||e>=my||a>=py)continue;let u=Math.hypot(e-l,a-c)*fy,d=e*py+a,f=1/(.3+u**2)**2;t[d]+=f,n[d]+=f*s[o],r[d]=Math.min(r[d],u-i/2)}})}for(let i=0;i<my;i++)for(let a=0;a<py;a++){let o=i*py+a,s=gy(a*fy-K.width/2,i*fy-K.depth/2),c=t[o]>0?1-W(.7,6.5,r[o]):0;e[o]=c>0?U(s,n[o]/t[o],c):s}return e}();function gy(e,t){let n=function(e,t){let n=function(e,t){let[n,r]=[e/114,(t-14)/71],i=Math.atan2(r,n);return(1+.05*Math.sin(3*i+1)+.035*Math.sin(5*i+2.3)+.018*Math.sin(11*i)-Math.hypot(n,r))*71}(e,t);if(n<0)return Math.max(q+n*.11,0);let r=q+.8*W(-2,12,n),i=.5+.45*yv(e,t,38)+.16*yv(e,t,11),a=(n,r,i,a)=>a*W(1,.05,Math.hypot(e-n,t-r)/i),o=a(-76,48,31,17)+a(-60,58,24,9)+a(-91,27,21,8)+a(14,75,13,3),s=1+.24*yv(e,t,8)+.1*yv(e,t,3);return r+W(8,34,n)*i+W(0,14,n)*o*s}(e,t),r=1-W(0,12,G(e,t,[-47,-52],[33,-27])),i=.75*(1-W(0,14,G(e,t,[-20,-14],[62,44]))),a=1-W(0,9,G(e,t,[90,-4],[102,20])),o=U(n,wv,r);return o=U(o,3,i),U(o,Math.min(n,2.05),a)}function X(e,t){let n=function(e,t){let n=Math.min(Math.max((e+K.width/2)/fy,0),py-1.001),r=Math.min(Math.max((t+K.depth/2)/fy,0),my-1.001),[i,a]=[Math.floor(n),Math.floor(r)],[o,s]=[n-i,r-a],c=a*py+i;return U(U(hy[c],hy[c+1],o),U(hy[c+py],hy[c+py+1],o),s)}(e,t);if(t<J.z){let t=Math.max(J.from-e,e-J.to,0);n=Math.min(n,t*.9)}if(t<-34&&e>-2&&e<48){let{distance:r}=_v(e,t,ny),i=Math.hypot(e-ry[0],t-ry[1])-1.5;n=Math.max(n,wv-Math.max(Math.min(r,i)-3.4,0)*.85)}if(e<-60&&e>-110&&t>-8&&t<44){let r=Math.max(G(e,t,cy.min,cy.max),0),i=Math.floor(r/3.4),a=2.7*(i+W(0,.9,r-i*3.4-.2));n=Math.min(n,cy.floor+(r>0?a:0))}return e>88&&Math.abs(t-iy.z)<14&&(n=Math.min(n,function(e,t,n){let r=Math.min(Math.max(e,sy.to),sy.from),i=Math.hypot(e-r,t-iy.z),a=(e<iy.x?oy.floor:sy.floor)+Math.max(i-sy.halfWidth,0)*sy.slope,o=Math.hypot(e-oy.x,t-oy.z),s=oy.floor+Math.max(o-oy.radius,0)*sy.slope,c=iy.top-Math.abs(e-iy.x)*.62;return Math.min(n,Math.max(Math.min(a,s),Math.min(c,n)))}(e,t,n))),G(e,t,Y.min,Y.max)<0&&(n=Y.floor),n}var _y=[{material:`topsoil`,min:[-.8,-39.2],max:[13.5,-32.4],depth:1.25},{material:`gravel`,min:cy.min,max:cy.max,depth:.85},{material:`sand`,min:[90,.6],max:[113,15.4],depth:1.15}],vy=1.1;function yy(e,t){return _y.find(({min:n,max:r})=>e>n[0]&&e<r[0]&&t>n[1]&&t<r[1])}var by=(e,t)=>Math.max(1-Math.hypot(e-ay[0],t-ay[1])/2.6,0);function xy(e,t){let n=X(e,t),r=yy(e,t),i=0;if(r){let n=-G(e,t,r.min,r.max);i=r.depth*W(0,vy,n),r.material===`sand`&&(i*=1-W(0,.35,by(e,t)))}return Math.min(Math.max(n-i,0),Tv)}function Sy(e,t){return e<iy.x&&e>88&&Math.abs(t-iy.z)<12?Math.max(X(e,t),2.4):e>Y.min[0]&&e<Y.max[0]&&t>Y.min[1]&&t<Y.max[1]?wv:X(e,t)}function Cy(e,t){return W(.15,1.5,q-Sy(e,t))*(1-.97*W(0,14,Math.min(e+58,38-e,t+88,-30-t)))}function wy(e,[t,n],r,i){return{material:e,area:{min:[t-r,n-r],max:[t+r,n+r]},base:(e,t)=>X(e,t),height:(e,a)=>{let o=Math.hypot(e-t,a-n)/r,s=i*(1-o)-.12*i*gv(1-o*4);return X(e,a)+s}}}var Ty={topsoil:_g.topsoil,sand:_g.sand,gravel:_g.gravel},Ey=[..._y.map(({material:e,min:t,max:n})=>({material:e,area:{min:t,max:n},base:xy,height:X})),wy(`gravel`,[10,-35.6],2.6,1.5),wy(`gravel`,[-86,20],4.2,2.4),wy(`sand`,[-79,11.5],3.4,2)],e2=([e,t])=>[e,X(e,t),t],t2=[`#1b1c1e`,.08],n2=[`#22323c`,1],r2=[`#fff3c8`,.9],i2=[`#b3261e`,.7],a2=1.7,o2=7,s2=9,c2=class{models;#e;constructor(){let e=[`#c23b2b`,`#e8e4da`,`#3a6ea5`,`#30343a`,`#d9a02b`,`#5d8a5a`].map(d2),t=function(){let e=new L,t=[`#2f8f83`,.45];u2(e,[-2.6,2.5],1.02),e.box([0,.85,0],[8,1,2.3],t),e.box([0,1.85,0],[7.9,1,2.24],n2),e.box([0,2.45,0],[8,.24,2.3],[`#ece8de`,.3]);for(let n of[-3.9,-1.9,.1,2.1])e.box([n,1.85,0],[.14,1,2.3],t);for(let t of[-1,1])e.box([4,.7,t*.8],[.06,.18,.36],r2),e.box([-4,.7,t*.8],[.06,.18,.36],i2);return e.build()}(),n=ly.points.length-1;this.#e=Array.from({length:14},(r,i)=>({model:{mesh:i%7==3?t:e[i%e.length],position:[0,0,0]},direction:i%2?1:-1,along:i*.618%1*n,speed:0})),this.models=this.#e.map(({model:e})=>e),this.update(0,[])}get sameWay(){return this.#e.flatMap(({model:e,direction:t})=>t===1?[e.position]:[])}update(e,t){let n=Math.min(e,.1);for(let e of this.#e){let r=this.#t(e,t),i=o2*Math.min(Math.max((r-s2*.65)/s2,0),1),a=i<e.speed?7:2.5;e.speed+=Math.min(Math.max(i-e.speed,-a*n),a*n),e.along+=e.speed*e.direction*n;let{position:o,rotation:s}=l2(e.along,e.direction);e.model.position=o,e.model.rotation=s}}#t(e,t){let n=ly.points.length-1,r=1e3;for(let t of this.#e){if(t===e||t.direction!==e.direction)continue;let i=((t.along-e.along)*e.direction%n+n)%n;r=Math.min(r,i)}for(let[n,,i]of t)for(let t of[5,8,11,14]){let[a,,o]=l2(e.along+t*e.direction,e.direction).position;Math.hypot(a-n,o-i)<2.5&&(r=Math.min(r,t))}return r}};function l2(e,t,n=a2){let{points:r}=ly,i=r.length-1,a=e=>{let a=(e%i+i)%i,o=Math.floor(a),s=a-o,[c,l]=r[o],[u,d]=r[o+1],f=Math.hypot(u-c,d-l)||1,p=n*t,m=c+(u-c)*s-(d-l)/f*p,h=l+(d-l)*s+(u-c)/f*p;return[m,X(m,h)+.05,h]},[o,s,c]=[a(e),a(e+t*2),a(e-t*2)],l=Math.atan2(-(s[2]-c[2]),s[0]-c[0]);return{position:o,heading:l,rotation:_t([0,1,0],l*180/Math.PI)}}function u2(e,t,n){for(let r of t)for(let t of[-1,1])e.cylinder([r,.33,t*n-.1],[r,.33,t*n+.1],.33,t2,14)}function d2(e){let t=new L,n=[e,.6];u2(t,[-1.3,1.3],.78),t.slab([[-2.05,.35],[2.05,.35],[2.1,.75],[1.1,.95],[-1.95,1],[-2.1,.8]],-.86,.86,n),t.slab([[-1.75,.98],[1,.94],[.35,1.45],[-1.35,1.45]],-.76,.76,n2),t.box([-.5,1.47,0],[1.6,.06,1.46],n);for(let e of[-1,1])t.box([2.07,.66,e*.6],[.06,.14,.34],r2),t.box([-2.07,.74,e*.6],[.06,.14,.34],i2);return t.build()}var f2=class{models;#e;constructor(){let e=[`#f4f1e8`,`#e8d3a0`,`#d7e3ea`,`#e9b9a4`].map(m2),t=function(){let e=new L,t=[`#c5362a`,.4];return e.cylinder([0,-.4,0],[0,.45,0],.7,t,18),e.cylinder([0,.45,0],[0,1.7,0],.3,t,14),e.cylinder([0,1.1,0],[0,1.3,0],.31,[`#f3efe6`,.3],14),e.cylinder([0,1.7,0],[0,1.95,0],.13,r2,10),e.build()}(),n=C_(),r=(e,t,n,r,i)=>({model:{mesh:e,position:[t,q,n]},center:[t,n],radius:r,speed:i});this.#e=[r(e[0],-78,-112,30,2.2),r(e[1],70,-118,24,1.8),r(e[2],150,-30,20,2),r(e[3],-150,-40,26,2.1),r(e[1],158,60,22,1.7),r(e[0],-60,118,24,1.9),r(n,20,-160,60,2.6),r(t,-26,-92,0,0),r(t,-6,-96,0,0),r(t,-50,-104,0,0),r(t,-20,-120,0,0),r(t,40,-104,0,0),r(t,122,-8,0,0)],this.models=this.#e.map(({model:e})=>e)}update(e,t,n){this.#e.forEach(({model:r,center:i,radius:a,speed:o},s)=>{let c=a>0?e*o/a+s:0,[l,u]=p2([i[0]+a*Math.cos(c),i[1]-a*Math.sin(c)],n,a>0?3:.8),d=Cy(l,u),f=(n,r)=>d*function(e,t,n,r){let i=0;for(let{height:a,length:o,direction:s}of e){let e=Math.hypot(...s),c=2*Math.PI/o,l=Math.sqrt(9.81*c*Math.tanh(c*q)),u=c*(t*s[0]+n*s[1])/e-l*r;i+=a/2*Math.cos(u)}return i}(t,l+n,u+r,e),[p,m]=[(f(1.2,0)-f(-1.2,0))/2.4,(f(0,1.2)-f(0,-1.2))/2.4];r.position=[l,q+f(0,0),u],r.rotation=function(e,t,n){let[r,i]=[Math.sin(e/2),Math.cos(e/2)],[a,o]=[-n/2,t/2],s=[a*i-o*r,r,o*i+a*r,i],c=Math.hypot(...s);return[s[0]/c,s[1]/c,s[2]/c,s[3]/c]}(c+Math.PI/2,p,m)})}};function p2([e,t],{collider:n,heading:r},i){let[a,o]=[e-n.position[0],t-n.position[2]],[s,c]=[Math.cos(r),Math.sin(r)],l=a*s-o*c,u=a*c+o*s,[d,f]=[R[0]/2+i,R[2]/2+i];if(Math.abs(l)>=d+2||Math.abs(u)>=f)return[e,t];let p=W(d+2,d-1,Math.abs(l))*(u<0?-f-u:f-u);return[e+c*p,t+s*p]}function m2(e){let t=new L,n=[`#f3efe6`,.4],r=[[-2.6,.75],[-.5,.95],[1.4,.7],[3,0]];for(let e=0;e+1<r.length;e++){let[[i,a],[o,s]]=[r[e],r[e+1]];for(let e of[1,-1]){let r=(t,n)=>[t,.65,e*n],c=(t,n)=>[t*.9,-.35,e*n*.45],l=[c(i,a),c(o,s),r(o,s),r(i,a)];t.face(e>0?l:l.reverse(),n);let u=[[i,.6,0],r(i,a),r(o,s),[o,.6,0]];t.face(e>0?u:u.reverse(),[`#b98c5c`,.15])}}t.box([-2.6,.2,0],[.08,.9,1.4],n),t.box([-.4,.85,0],[1.7,.45,.9],n),t.cylinder([.5,.5,0],[.5,7,0],.05,[`#c9ccd0`,.7],8),t.cylinder([.5,1.4,0],[-2.3,1.4,0],.045,[`#c9ccd0`,.7],6);let i=[e,.05];for(let e of[[[.42,1.5,0],[.42,6.8,0],[-2.2,1.5,.25]],[[2.9,.75,0],[.55,6,0],[.7,1.1,.35]]])t.face(e,i),t.face([...e].reverse(),i);return t.build()}var h2=4.5,g2=.55,_2=13,v2=class{running=!1;read(e,t){let[n,,r]=e.body.position,i=l2(function(e,t){let n=0,r=1/0;return ly.points.forEach(([i,a],o)=>{let s=Math.hypot(i-e,a-t);s<r&&([n,r]=[o,s])}),n}(n,r)+(h2+g2*Math.abs(e.speed))*1,1).position,a=Math.atan2(-(i[2]-r),i[0]-n),o=Math.atan2(Math.sin(a-e.heading),Math.cos(a-e.heading)),{heading:s}=e,c=t.some(([e,,t])=>{let[i,a]=[e-n,t-r],o=i*Math.cos(s)-a*Math.sin(s),c=i*Math.sin(s)+a*Math.cos(s);return o>0&&o<_2&&Math.abs(c)<2.2}),l=Math.max(.85-Math.abs(o)*1.1,.25);return{drive:c?0:l,steer:Math.min(Math.max(o*2.4,-1),1),tip:e.tilt>0?-1:0}}},y2=({to:e})=>e.swing!==void 0&&e.swing!==0,b2={loadBoat:{from:{at:Ev,heading:0},moves:y0.map(e=>y2(e)&&e.to.stick!==void 0?{...e,to:{...e.to,stick:e.to.stick+.35}}:e)},loadTruck:{from:{at:Ev,heading:0},moves:y0.map(e=>y2(e)?{...e,to:{...e.to,swing:-Math.PI/2,...e.to.boom&&{boom:1.05}}}:e)},flood:{from:{at:ay,heading:Math.atan2(ay[1]-iy.z,iy.x-ay[0])},moves:[{to:{swing:0,boom:.6,stick:-.6,bucket:-.6},within:6,returns:!0},{to:{boom:-.2},within:3.5},{to:{boom:-.05,stick:-1.65,bucket:-.6},within:6,digs:!0},{to:{boom:.1,stick:-1.95,bucket:-1.9},within:3.5,digs:!0},{to:{boom:.8,stick:-1.65,bucket:-2.45},within:4},{to:{swing:1.4,boom:.7,bucket:-2.6},within:6},{to:{bucket:.2},within:3.5},{to:{bucket:-.5},within:1.5}]}},x2=[.4,.5,.22],S2=[.56,.55,.3],C2=[.85,.72,.495],w2=[.52,.49,.45],T2=[.62,.57,.5],E2=[.6,.585,.55],e4=[.435,.56,.525],t4={topsoil:[.42,.31,.22],gravel:[.55,.53,.5],sand:C2},n4=[.27,.28,.29],r4=[.93,.92,.86],i4=12,a4=1,o4=.4,s4=.1,c4=-.2,l4=.6,u4=(e,t,n)=>[U(e[0],t[0],n),U(e[1],t[1],n),U(e[2],t[2],n)];function d4(e,t,n,r){let i=Sy(e,t)>q+.5,a=.5+.5*yv(e,t,17),o=yv(e,t,4.3),s=u4(x2,S2,.75*a+.12*o),c=W(q+.85,q+.5,n+.12*o);s=u4(s,C2,c),s=u4(s,w2,W(.55,.85,r+.08*o));let l=G(e,t,[J.from-1,J.z-1],[J.to+5,-27.5]);s=u4(s,E2,W(1.5,-.5,l+o));let u=G(e,t,cy.min,cy.max);s=u4(s,T2,W(15,9,u+2*o));let d=yy(e,t);if(d&&(s=t4[d.material]),G(e,t,Y.min,Y.max)<.3&&(s=t4.topsoil),i)return[...s,0];let f=.7*W(q+.22,q+.02,n)*W(q-.5,q-.05,n),p=Math.abs(t-iy.z)<6?W(130,118,e)*W(100,104,e):0,m=W(q-.3,.25,n)*(1-p);return s=u4(s,e4,m),[...s,f]}var f4=class{middle;grain;#e=[];#t=[];#n=[];constructor(e,t){this.middle=e,this.grain=t}get isEmpty(){return this.#e.length===0}corner(e,t,n){let{middle:r}=this;this.#e.push(e[0]-r[0],e[1]-r[1],e[2]-r[2]),this.#t.push(...t),this.#n.push(...n)}build(){return{mesh:{positions:new Float32Array(this.#e),normals:new Float32Array(this.#t),colors:new Float32Array(this.#n),grain:this.grain},position:this.middle,still:!0}}},p4=function(){let e=K.width+1,t=new Float32Array(e*(K.depth+1)).fill(1e3);for(let{points:n,width:r}of uy)for(let[i,a]of n){let[n,o]=[i+K.width/2,a+K.depth/2];for(let i=Math.ceil(o-8);i<=o+8;i++)for(let a=Math.ceil(n-8);a<=n+8;a++){if(i<0||a<0||i>K.depth||a>=e)continue;let s=i*e+a,c=Math.hypot(i-o,a-n)-r/2;t[s]=Math.min(t[s],c)}}return(n,r)=>t[Math.round(r+K.depth/2)*e+Math.round(n+K.width/2)]??1e3}();function m4(e,t){return yy(e,t)?xy(e,t)-s4:X(e,t)<.04?c4:X(e,t)-(p4(e,t)<-.4?s4:0)}function h4(e,t){let n=[e+i4/2,2,t+i4/2],r=[0,.5,1].flatMap(n=>[0,.5,1].map(r=>[e+n*i4,t+r*i4])).some(([e,t])=>yy(e,t))||g4(e,t),i=Math.round(i4/(r?o4:a4)),a=i4/i,o=new f4(n,.05),s=i+3,c=[],l=[],u=[],d=0;for(let n=-1;n<=i+1;n++)for(let r=-1;r<=i+1;r++){let o=r<0||n<0||r>i||n>i,s=e+Math.min(Math.max(r,0),i)*a,f=t+Math.min(Math.max(n,0),i)*a,p=m4(s,f);d=Math.max(d,p);let m=(X(s+.5,f)-X(s-.5,f))/1,h=(X(s,f+.5)-X(s,f-.5))/1,g=Math.hypot(m,1,h);c.push([s,p-(o?l4:0),f]),l.push([-m/g,1/g,-h/g]),u.push(d4(s,f,p,Math.hypot(m,h)))}if(d<.03)return null;for(let e=0;e<s-1;e++)for(let t=0;t<s-1;t++){let n=e*s+t;if(![n,n+1,n+s,n+s+1].every(e=>c[e][1]<=c4))for(let e of[n,n+s,n+1,n+1,n+s,n+s+1])o.corner(c[e],l[e],u[e])}return o.build()}var g4=(e,t)=>t<=J.z&&t+i4>=J.z&&e<J.to+8&&e+i4>J.from-8,_4=40,v4=.03,y4=.012,b4=.35;function x4(e,t,n){let{points:r,width:i,isLoop:a}=e,o=r.length-1,s=Math.min(n+_4,o),c=r[Math.floor((n+s)/2)],l=new f4([c[0],2,c[1]],.012),u=v4+t*.004,d=(e,t,n)=>{let i=a?(e+o)%o:e,[s,c]=r[a?(i-1+o)%o:Math.max(i-1,0)],[l,d]=r[a?(i+1)%o:Math.min(i+1,o)],f=Math.hypot(l-s,d-c)||1,[p,m]=r[i],h=p-(d-c)/f*t,g=m+(l-s)/f*t;return[h,X(h,g)+u+n,g]},f=(e,t,n,r,i)=>{let a=[d(e,t,r),d(e,n,r),d(e+1,t,r),d(e+1,n,r)],o=[...i,0];for(let e of[0,1,2,2,1,3])l.corner(a[e],[0,1,0],o)},p=(e,t)=>{let n=t*i/2,[r,a]=[d(e,n,0),d(e+1,n,0)],o=([e,t,n])=>[e,t-b4,n],s=Math.hypot(a[0]-r[0],a[2]-r[2])||1,c=[-t*(a[2]-r[2])/s,0,t*(a[0]-r[0])/s],u=t>0?[r,o(r),a,o(a)]:[a,o(a),r,o(r)];for(let e of[0,1,2,2,1,3])l.corner(u[e],c,[...n4,0])};for(let t=n;t<s;t++){f(t,-i/2,i/2,0,n4),p(t,1),p(t,-1);let[n,a]=r[t];if(uy.some(t=>t!==e&&_v(n,a,t.points).distance<t.width/2+1.5))continue;let o=i/2-.3;for(let e of[-1,1]){let[n,r]=e<0?[-o,-o+.13]:[o-.13,o];f(t,n,r,y4,r4)}t%6<3&&f(t,-.07,.07,y4,r4)}return l.build()}var S4=[`#a9a79f`,.05],C4=[`#c9c5b8`,.05],w4=[`#232425`,.1],T4=[`#35393c`,.3],E4=[`#efece4`,.25],e3=[`#2b3f4c`,.9],t3=[`#2d6fa3`,.35],n3=[`#6a5240`,.05],r3=36,i3=class{#e=new Map;add(e,t,n=0,r=1){let i=`${Math.floor(t[0]/r3)},${Math.floor(t[2]/r3)}`,a=this.#e.get(i),o={mesh:e,at:t,turn:n,size:r};a?a.push(o):this.#e.set(i,[o])}build(){return[...this.#e.values()].map(e=>{let t=e.reduce((e,{mesh:t})=>e+t.positions.length/3,0),n=new Float32Array(t*3),r=new Float32Array(t*3),i=new Float32Array(t*4),a=e[0].at,o=0;for(let{mesh:t,at:s,turn:c,size:l}of e){let e=_t([0,1,0],c);for(let i=0;i<t.positions.length;i+=3){let[c,u,d]=t.positions.subarray(i,i+3),f=j(e,[c*l,u*l,d*l]),[p,m,h]=t.normals.subarray(i,i+3);for(let e=0;e<3;e++)n[o*3+i+e]=f[e]+s[e]-a[e];r.set(j(e,[p,m,h]),o*3+i)}i.set(t.colors,o*4),o+=t.positions.length/3}return{mesh:{positions:n,normals:r,colors:i},position:a,still:!0}})}};function a3([e,t],[n,r,i],a=!1){let[o,s]=a?[i/2,n/2]:[n/2,i/2],c=X(e,t),l={min:[e-o,c-1,t-s],max:[e+o,c+r,t+s]};return{...l,walls:[l]}}var o3=[[-14,-14,0,0],[-2,-14,1,0],[20,-13,2,0],[32,-14,0,0],[45,-14,1,0],[-20,-1,1,90],[-8,-1,2,0],[3,-3,0,90],[50,2,2,90],[62,1,0,0],[-28,17,0,0],[-16,20,1,0],[-3,21,3,0],[25,22,3,90],[38,23,1,0],[51,25,0,0],[66,24,2,90],[-18,32,2,0],[-4,36,0,90],[7,42,1,0],[30,38,2,0],[44,40,0,0],[60,38,1,90],[34,50,0,0],[8,53,2,0]];function s3([e,t,n],r,i){let a=new L,o=[r,.05];a.box([0,t/2,0],[e,t,n],o),a.box([0,.15,0],[e+.2,.5,n+.2],S4);let s=Math.max(Math.round(t/2.8),1);for(let t=0;t<s;t++){let r=1.7+t*2.7;for(let i of[-1,1]){for(let o=-e/2+1.3;o<e/2-.6;o+=1.9)t===0&&i===1&&Math.abs(o)<1||(a.box([o,r,i*n/2],[.9,1.15,.08],e3),a.box([o,r-.66,i*n/2],[1.1,.1,.24],E4));for(let t=-n/2+1.5;t<n/2-.8;t+=2.2)a.box([i*e/2,r,t],[.08,1.15,.9],e3)}}return a.box([0,1.25,n/2],[1,2.1,.14],[`#5d4634`,.2]),i?(a.slab([[-e/2-.4,t-.1],[e/2+.4,t-.1],[e/2-1.6,t+1.9],[-e/2+1.6,t+1.9]],-n/2-.35,n/2+.35,[i,.05]),a.box([e/4,t+1.7,.6],[.6,1.2,.6],S4)):(a.box([0,t+.2,0],[e+.3,.5,n+.3],C4),a.box([-e/5,t+1,0],[2.4,1.4,2],S4)),a.build()}var c3=(e,t)=>{let[n,r,i]=[e[0]-t[0],e[1]-t[1],e[2]-t[2]],a=Math.hypot(n,r,i)||1;return[n/a,r/a,i/a]},l3=420,u3=[[-58,60],[-78,58],[14,74],[-96,36]],d3=17,f3=([e,t])=>[e,X(e,t)-.6,t];function p3(){let e=new L;for(let t=0;t<6;t++){let[n,r]=[t/6*d3,(t+1)/6*d3];e.cylinder([0,n,0],[0,r,0],.6-t*.055,E4,18)}return e.box([0,17.35,.3],[.9,.9,2.4],E4),e.build()}var m3=class{models;#e=0;constructor(){let e=new L;e.cylinder([0,0,-.5],[0,0,.1],.42,E4,16);for(let t=0;t<3;t++){let n=t/3*2*Math.PI,[r,i]=[Math.cos(n),Math.sin(n)],a=(e,t)=>[e*r-t*i,e*i+t*r],o=[a(.3,-.2),a(2.4,-.42),a(8.6,-.06),a(8.6,.06),a(.3,.2)];e.slab(o,-.32,-.2,E4)}let t=e.build();this.models=u3.map(e=>{let[n,r,i]=f3(e);return{mesh:t,position:[n,r+d3+.35,i-1]}})}update(e){this.#e+=e,this.models.forEach((e,t)=>{e.rotation=_t([0,0,1],this.#e*(52+t*5)+t*40)})}},h3=`rah-lang`,g3={en:{title:`The island: sea, roads and heavy machines`,loading:`Raising the island…`,settings:`Settings`,drops:`Water particles`,grains:`Sand and soil`,detail:`Detail`,low:`Low`,medium:`Medium`,high:`High`,ultra:`Ultra`,waves:`Waves`,reset:`Start again`,excavator:`Excavator`,truck:`Truck`,boat:`Boat`,bucket:`Bucket`,speed:`Speed`,cargo:`On the boat`,truckCargo:`On the truck`,boomUp:`Boom up`,boomDown:`Boom down`,stickIn:`Stick in`,stickOut:`Stick out`,curl:`Curl`,dump:`Dump`,swingLeft:`Swing left`,swingRight:`Swing right`,ahead:`Forward`,back:`Back`,left:`Turn left`,right:`Turn right`,tip:`Tip the bed`,lower:`Lower the bed`,loadBoat:`Load the boat`,loadTruck:`Load the truck`,tour:`Drive around the island`,harbour:`Harbour`,quarry:`Quarry`,beach:`Beach`,flood:`Open the ditch`,overview:`Whole island`,home:`← Raúl Arcos`,unsupported:`This needs WebGPU. Try a recent version of Chrome, Edge or Safari.`,failed:`The simulation could not start:`,hint:`Load the truck, drive it to the pit in the town and tip it out. Drag to look around, scroll to zoom.`},es:{title:`La isla: mar, carreteras y máquinas pesadas`,loading:`Levantando la isla…`,settings:`Ajustes`,drops:`Partículas de agua`,grains:`Arena y tierra`,detail:`Detalle`,low:`Bajo`,medium:`Medio`,high:`Alto`,ultra:`Ultra`,waves:`Olas`,reset:`Empezar de nuevo`,excavator:`Excavadora`,truck:`Camión`,boat:`Barco`,bucket:`Cazo`,speed:`Velocidad`,cargo:`En el barco`,truckCargo:`En el camión`,boomUp:`Subir pluma`,boomDown:`Bajar pluma`,stickIn:`Recoger brazo`,stickOut:`Estirar brazo`,curl:`Cerrar cazo`,dump:`Vaciar cazo`,swingLeft:`Girar a la izq.`,swingRight:`Girar a la dcha.`,ahead:`Avanzar`,back:`Atrás`,left:`Izquierda`,right:`Derecha`,tip:`Volcar la caja`,lower:`Bajar la caja`,loadBoat:`Cargar el barco`,loadTruck:`Cargar el camión`,tour:`Dar la vuelta a la isla`,harbour:`Puerto`,quarry:`Cantera`,beach:`Playa`,flood:`Abrir la zanja`,overview:`Toda la isla`,home:`← Raúl Arcos`,unsupported:`Esto necesita WebGPU. Prueba con una versión reciente de Chrome, Edge o Safari.`,failed:`La simulación no pudo arrancar:`,hint:`Carga el camión, llévalo al hoyo del pueblo y vuélcalo. Arrastra para mirar y usa la rueda para acercarte.`}},Z=function(){try{return localStorage.getItem(h3)===`es`?`es`:`en`}catch{return`en`}}(),_3=e=>g3[Z][e];function v3(){let e=g3[Z];document.documentElement.lang=Z,document.title=g3[Z].title;for(let t of document.querySelectorAll(`[data-text]`))t.textContent=e[t.dataset.text]??``}var y3=9,b3=3.5,x3=2.6,S3=6,C3=.17,w3=.75,T3=4.2,E3=.25,e6=.95,t6=.28,n6={length:4.4,height:1,width:.55,offset:1},r6=1270,i6=[1.72,-.95,-1.95],a6=[4.1,1.45,2.6],o6=[-.95,1.95,0],s6={x:-2.75,y:1.3},c6=.3,l6=.4,u6=.55,d6=.1,f6=3e5,p6=14e4,m6={length:3.1,width:1.3},h6=class{body;colliders;models;min=[-m6.length,0,-m6.width];max=[m6.length,2.7,m6.width];walls;speed=0;tilt=0;#e;#t;#n;#r;#i;#a;#o;#s;#c=0;#l=0;#u=0;constructor(e,t=[]){this.#e=e,this.#r=t,this.body={position:e};let{body:n}=this,r={body:n,visible:!1},i=e=>({...r,shape:`track`,position:[-.15,n6.height/2,e],size:[n6.length,n6.height,n6.width],density:r6,friction:.95,belt:0});this.#t=[i(-n6.offset),i(n6.offset)];let[a,o,s]=[a6[0]/2,a6[1]/2,a6[2]/2],c=(e,t,n=!1)=>({center:e,isGate:n,collider:{...r,shape:`box`,position:e,size:t,density:110,friction:.25}}),l=u6/2-c6;this.#n=[c([0,l6-o-u6/2,0],[2*a+.2,u6,2*s+.4]),c([0,.05,-s-l],[2*a+.2,2*o+.1,u6]),c([0,.05,s+l],[2*a+.2,2*o+.1,u6]),c([a+l,.05,0],[u6,2*o+.1,2*s]),c([-a-l,.05,0],[u6,2*o+.1,2*s-.7],!0)],this.colliders=[...this.#t,...this.#n.map(({collider:e})=>e)];let u=([e,t,n],[r,i,a])=>({min:[o6[0]+e-r,o6[1]+t-i,n-a],max:[o6[0]+e+r,o6[1]+t+i,n+a]});this.walls=[u([0,-o,0],[a,.4,s]),u([-a,0,0],[.15,o,s]),u([a,0,0],[.15,o,s]),u([0,0,-s],[a,o,.15]),u([0,0,s],[a,o,.15]),{min:[1.5,0,-1.2],max:[3,2.7,1.2]}],this.#i={mesh:function(){let e=new L,[t,n,r]=[a6[0]/2,a6[1]/2,a6[2]/2];e.box([0,-n+l6/2,0],[2*t,l6,2*r],_6);for(let i of[-1,1]){e.box([0,0,i*(r-c6/2)],[2*t,2*n,c6],_6),e.box([0,n,i*(r-c6/2)],[2*t+.06,.12,.38],v6);for(let a=-t+.3;a<t;a+=.7)e.box([a,0,i*(r+.03)],[.14,2*n,.1],v6)}return e.box([t-c6/2,0,0],[c6,2*n,2*r-.02],_6),e.box([t+.35,n+.02,0],[1,.08,2*r],v6),e.build()}(),body:n},this.#a={mesh:function(){let e=new L,[t,n]=[a6[1]-l6+.02,a6[2]-2*c6-.02];e.box([0,-t/2,0],[c6*.6,t,n],_6);for(let n of[-.6,0,.6])e.box([-.105,-t/2,n],[.08,t,.14],v6);return e.cylinder([0,0,-n/2-.2],[0,0,n/2+.2],.07,y6,10),e.build()}(),body:n},this.#o={mesh:new L().cylinder([0,-1.5,0],[0,0,0],.11,x6,14).cylinder([0,-3,0],[0,-1.4,0],.16,y6,14).build(),body:n};let d=function(){let e=new L;e.cylinder([0,0,-.24],[0,0,.24],.5,b6,22);for(let t of[-1,1]){e.cylinder([0,0,t*.2],[0,0,t*.26],.29,x6,16);for(let n=0;n<6;n++){let r=n/6*2*Math.PI,[i,a]=[.18*Math.cos(r),.18*Math.sin(r)];e.cylinder([i,a,t*.25],[i,a,t*.285],.035,y6,6)}}return e.build()}();this.#s=i6.flatMap((e,t)=>[-1,1].map(r=>({isFront:t===0,model:{mesh:d,body:n,position:[e,.5,r*1.02]}}))),this.models=[{mesh:function(){let e=new L;for(let t of[-1,1])e.box([-.1,.98,t*.42],[5.9,.24,.14],y6),e.box([.55,.72,t*1.02],[.9,.5,.42],x6),e.box([1.72,1.12,t*1.05],[1.35,.1,.5],g6),e.box([3.13,.95,t*.85],[.08,.2,.36],C6),e.box([2.7,2.1,t*1.38],[.08,.42,.18],y6);return e.cylinder([.95,1.1,.95],[.95,2.85,.95],.08,x6,12),e.box([3.12,.72,0],[.18,.34,2.4],y6),e.slab([[1.42,.98],[3.1,.98],[3.12,1.62],[2.88,2.62],[1.42,2.62]],-1.18,1.18,g6),e.slab([[1.75,1.68],[2.95,1.68],[2.77,2.45],[1.75,2.45]],-1.2,1.2,S6),e.slab([[3.11,1.72],[3.15,1.72],[2.96,2.46],[2.92,2.46]],-1.02,1.02,S6),e.box([3.13,1.3,0],[.06,.36,1.3],y6),e.box([2.15,2.68,0],[1.3,.1,2.2],w6),e.build()}(),body:n},this.#i,this.#a,this.#o,...this.#s.map(({model:e})=>e)],this.#f()}get floor(){return this.#n[0].collider}get#d(){return this.body.rotation??[0,0,0,1]}get heading(){let[e,,t]=j(this.#d,[1,0,0]);return Math.atan2(-t,e)}get cargo(){return this.#u}toLocal(e){let[t,n,r]=this.body.position,[i,a,o,s]=this.#d;return j([-i,-a,-o,s],[e[0]-t,e[1]-n,e[2]-r])}reset(){this.speed=this.tilt=this.#c=this.#u=0,this.body.position=this.#e,this.body.rotation=[0,0,0,1],this.#f()}place(e,t){this.speed=this.#c=0,this.body.position=e,this.body.rotation=_t([0,1,0],t*180/Math.PI)}update({drive:e,steer:t,tip:n},r){if(r<=0)return;let i=Math.min(r,.05),a=this.tilt>.1?.25:1,o=e*(e<0?b3:y3)*a,s=(Math.abs(o)<Math.abs(this.speed)||o*this.speed<0?S3:x3)*i;this.speed+=Math.min(Math.max(o-this.speed,-s),s),this.#c+=(t-this.#c)*(1-Math.exp(-i/E3));let c=Math.abs(this.speed),l=Math.min(c*C3,w3,T3/Math.max(c,.1)),u=this.#c*l*Math.sign(this.speed),d=n6.length/2-.4,f=u*(n6.offset+d**2/n6.offset)*.8;this.#t[0].belt=this.speed-f,this.#t[1].belt=this.speed+f,this.tilt=Math.min(Math.max(this.tilt+n*t6*i,0),e6),this.#f(),this.body.force=this.#p(),this.#l+=this.speed*i;let p=_t([0,0,1],-this.#l/.5*(180/Math.PI)),m=_t([0,1,0],this.#c*28);for(let{model:e,isFront:t}of this.#s)e.rotation=t?vt(m,p):p;let h=this.#n.reduce((e,{collider:t})=>e-(t.load?.force[1]??0),0)/9.81;this.#u+=(Math.max(h,0)-this.#u)*(1-Math.exp(-i/.6))}#f(){let{tilt:e}=this,[t,n]=[Math.cos(e),Math.sin(e)],r=([e,r,i])=>{let[a,o]=[o6[0]+e-s6.x,o6[1]+r-s6.y];return[s6.x+a*t-o*n,s6.y+a*n+o*t,i]},i=e=>_t([0,0,1],e*180/Math.PI),a=e*1.15*W(d6,.45,e),[o,s]=[a6[1]/2,-a6[0]/2+c6/2];for(let{collider:t,center:n,isGate:c}of this.#n){let l=n;if(c){let[e,t]=[n[0]-s,n[1]-o],[r,i]=[Math.cos(a),Math.sin(a)];l=[s+e*r+t*i,o-e*i+t*r,0]}t.position=r(l),t.rotation=i(c?e-a:e)}this.#i.position=r([0,0,0]),this.#i.rotation=i(e),this.#a.position=r([s,o,0]),this.#a.rotation=i(e-a);let c=[s6.x+3.4*t,s6.y+3.4*n,0];this.#o.position=c,this.#o.rotation=_t([0,0,1],-gv(this.tilt)*14),this.#o.visible=this.tilt>.03}#p(){let e=[0,0,0],[t,,n]=this.body.position;for(let r of this.#r){let{min:i,max:a}=r;if(!(r.toLocal||t<i[0]-5||t>a[0]+5)&&!(n<i[2]-5||n>a[2]+5))for(let r of[-1,-.35,.35,1])for(let o of[-1,1]){let s=j(this.#d,[r*m6.length,.6,o*m6.width]),[c,l]=[t+s[0],n+s[2]],u=[c-i[0],a[0]-c,l-i[2],a[2]-l],d=Math.min(...u);if(d<=0)continue;let f=u.indexOf(d),p=Math.min(d*f6,p6)/2;e[f<2?0:2]+=f%2==0?-p:p,this.speed*=.9}}return e}},g6=[`#c8452c`,.4],_6=[`#d9a02b`,.3],v6=[`#b98622`,.3],y6=[`#2c2f33`,.2],b6=[`#1b1c1e`,.08],x6=[`#9a9ea2`,.6],S6=[`#22323c`,1],C6=[`#fff3c8`,.9],w6=[`#ece8de`,.3],T6=4,E6=2.6,eb=1600,tb=1300,nb=.35,rb=.9,ib=16,ab=4e3,ob=[.12,9],sb={azimuth:24,elevation:24,zoom:.19},cb=[-6,0,8],lb={excavator:2.7,truck:2.2,boat:1.8},ub=[{height:.62,length:15,direction:[.35,1]},{height:.34,length:9.4,direction:[-.3,1]},{height:.2,length:6.1,direction:[.9,.7]},{height:.11,length:4.1,direction:[.1,1]}],db=5.5,fb={harbour:{excavator:[Ev,0],truck:[ty,0]},quarry:{excavator:[[-86,13.6],0],truck:[[-76.5,16.4],Math.PI]},beach:{excavator:[ay,-.9],truck:[[87,1.5],Math.PI/2]}},pb=[{at:[-22,-47],color:`#2f6f9e`,turn:.3},{at:[14,-50],color:`#d99a2b`,turn:-.5}],mb=[2.6,1.1,1.2],hb=330;document.body.insertAdjacentHTML(`beforeend`,`<details class="panel" open>
  <summary><span data-text="settings">Settings</span> · <output data-gauge="fps"></output></summary>
  <dl>
    <dt data-text="drops">Water particles</dt>
    <dd data-gauge="water"></dd>
    <dt data-text="grains">Sand and soil</dt>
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
  <label class="field"
    ><span data-text="waves">Waves</span>
    <input type="range" data-setting="waves" min="0" max="1" step="0.05" value="0.35" />
  </label>
  <div class="actions">
    <button type="button" data-reset data-text="reset">Start again</button>
    <button type="button" data-language lang="es">Español</button>
  </div>
</details>
<section class="controls operator">
  <div class="choice" role="group" aria-label="Machine">
    <button type="button" data-machine="excavator" aria-pressed="true" data-text="excavator">
      Excavator
    </button>
    <button type="button" data-machine="truck" aria-pressed="false" data-text="truck">Truck</button>
    <button type="button" data-machine="boat" aria-pressed="false" data-text="boat">Boat</button>
  </div>
  <div class="gauges" aria-live="off">
    <p data-for="excavator">
      <span data-text="bucket">Bucket</span> <output data-gauge="bucket">0 t</output>
    </p>
    <p data-for="truck boat">
      <span data-text="speed">Speed</span> <output data-gauge="speed"></output>
    </p>
    <p data-for="truck excavator">
      <span data-text="truckCargo">On the truck</span> <output data-gauge="truckCargo">0 t</output>
    </p>
    <p data-for="boat excavator">
      <span data-text="cargo">On the boat</span> <output data-gauge="cargo">0 t</output>
    </p>
  </div>
  <div class="levers">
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
  <div class="choice" data-for="excavator" role="group" aria-label="Autopilot">
    <button type="button" data-job="loadBoat" aria-pressed="false" data-text="loadBoat">
      Load the boat
    </button>
    <button type="button" data-job="loadTruck" aria-pressed="false" data-text="loadTruck">
      Load the truck
    </button>
    <button type="button" data-job="flood" aria-pressed="false" data-text="flood">
      Open the ditch
    </button>
  </div>
  <div class="choice" data-for="truck">
    <button type="button" data-tour aria-pressed="false" data-text="tour">
      Drive around the island
    </button>
  </div>
  <div class="choice" data-for="excavator truck" role="group" aria-label="Go to">
    <button type="button" data-place="harbour" data-text="harbour">Harbour</button>
    <button type="button" data-place="quarry" data-text="quarry">Quarry</button>
    <button type="button" data-place="beach" data-text="beach">Beach</button>
  </div>
  <div class="choice">
    <button type="button" data-overview aria-pressed="true" data-text="overview">
      Whole island
    </button>
  </div>
  <p class="keys" data-text="hint"></p>
</section>
`);var gb=e=>document.querySelector(e),_b=e=>gb(`[data-gauge="${e}"]`),vb=gb(`canvas`),yb=gb(`.loading`),bb=gb(`[data-setting="detail"]`),xb=gb(`[data-setting="waves"]`),Sb=document.querySelectorAll(`[data-job]`),Cb=gb(`[data-tour]`),wb=gb(`[data-overview]`),Tb=new hv(document.querySelectorAll(`[data-lever]`)),Eb=new E0,e8=new v2,Q=`excavator`,$=null,t8=e=>e.ariaPressed===`true`;function n8(e){e?Eb.start(b2[e]):Eb.stop();for(let t of Sb)t.ariaPressed=String(t.dataset.job===e)}function r8(e){e8.running=e,Cb.ariaPressed=String(e)}function i8(e){wb.ariaPressed=String(e),$&&($.goal=e?{...sb}:{zoom:lb[Q],elevation:20})}function a8(e){Q=e;for(let e of document.querySelectorAll(`[data-machine]`))e.ariaPressed=String(e.dataset.machine===Q);for(let e of document.querySelectorAll(`[data-for]`))e.hidden=!e.dataset.for.split(` `).includes(Q)}var o8,s8=class e{crates;water;layer;excavator;truck;barge;goal=null;lastDrag=-1/0;#e;#t=60;#n=0;#r=0;#i=-1;static async create(t){let{still:n,obstacles:r}=function(){if(!o8){let e=function(){let e=new i3,t=[];(function(e,t){let n=function(e){let t=new L;t.box([0,J.top/2-.1,0],[e,J.top+.2,.8],S4),t.box([0,J.top+.08,.1],[e,.2,1.1],C4);for(let n=-3.5;n<e/2;n+=3)t.cylinder([n,J.top-.75,-.52],[n,J.top-.75,-.3],.36,w4),t.cylinder([n+1.5,J.top,0],[n+1.5,J.top+.5,0],.13,T4,10),t.cylinder([n+1.5,J.top+.5,0],[n+1.5,J.top+.6,0],.2,T4,10);return t.build()}(9);for(let t=J.from+4.5;t<J.to;t+=9)e.add(n,[t,0,J.z-.1]);let r=function(){let e=new L;for(let t of[-3,3]){for(let n of[-3,3])e.box([t,5,n],[.5,10,.5],t3),e.box([t,.4,n],[.9,.8,1.3],T4);e.box([t,3.4,0],[.35,.35,6],t3),e.box([t,9.8,-3],[.5,.7,21],t3),e.cylinder([t,14.5,-.5],[t,10,-12.5],.08,T4,6),e.cylinder([t,14.5,-.5],[t,10,6.8],.08,T4,6),e.box([t,12.2,-.5],[.4,4.8,.4],t3)}for(let t of[-13,-8,-3,3,7.2])e.box([0,9.8,t],[6,.5,.4],t3);e.box([0,14.5,-.5],[6.4,.4,.4],t3),e.box([0,10.6,5.4],[3.4,1.7,2.6],E4),e.box([0,9.2,-6],[2,.9,1.8],T4),e.box([1.7,8.4,-4.4],[1.3,1.5,1.4],e3);for(let t of[-.8,.8])e.cylinder([t,9,-6],[t,6.4,-6],.03,T4,5);return e.box([0,6.3,-6],[5.6,.24,2.2],[`#e0a92f`,.3]),e.build()}();for(let n of[-22,21]){let i=[n,J.top,-36.4];e.add(r,i);for(let e of[-1,1])t.push(a3([n+e*3,-36.4],[.9,9,7]))}let i=vv(7),a=[`#2f6f9e`,`#d99a2b`,`#3c8a5d`,`#b4412c`,`#7d8590`,`#e0dccf`],o=[6,2.5,2.4],s=a.map(e=>l1(o,e));for(let[n,r,a]of[[-34,-31,3],[-34,-33.8,2],[-34,-36.6,2],[-14,-28.8,1],[22.5,-29.2,2]]){for(let t=0;t<a;t++){let a=s[Math.floor(i()*s.length)];e.add(a,[n,X(n,r)+(t+.5)*o[1],r],(i()-.5)*2)}t.push(a3([n,r],[o[0],o[1]*a,o[2]]))}})(e,t),function(e,t){let n=[{size:[8,3.4,6],wall:`#efe6d2`,roof:`#b5533a`},{size:[7,5.6,6.4],wall:`#e3c9a4`,roof:`#8d4a38`},{size:[9,3.2,6.6],wall:`#dfe5e4`,roof:`#59656c`},{size:[9,8.6,9],wall:`#d8cfc0`,roof:null}],r=n.map(({size:e,wall:t,roof:n})=>s3(e,t,n));for(let[i,a,o,s]of o3)dy(i,a)<5.5||(e.add(r[o],[i,X(i,a)-.15,a],s),t.push(a3([i,a],n[o].size,s===90)));let i=new L().box([0,.5,0],[.12,1,.12],[`#e06a2b`,.2]).box([0,.85,0],[.14,.16,.14],E4).build();for(let t=Y.min[0];t<=Y.max[0];t+=2.2)e.add(i,[t,X(t,Y.min[1]-.4),Y.min[1]-.4])}(e,t),function(e,t){let n=vv(3),[r,i,a]=[function(){let e=new L;e.cylinder([0,-.3,0],[0,1.4,0],.17,n3,6);for(let[t,n,r,i]of[[.9,1.45,1.9,`#33552f`],[2,1.15,1.7,`#3b6135`],[3.1,.8,1.6,`#446d3a`]])for(let a=0;a<8;a++){let o=e=>{let r=e/8*2*Math.PI+t,i=n*(e%2?.86:1);return[i*Math.cos(r),t,i*Math.sin(r)]},s=(a+1)%8;e.face([o(s),o(a),[0,t+r,0]],[i,.03]),e.face([o(a),o(s),[0,t+.1,0]],[i,.03])}return e.build()}(),function(){let e=new L;e.cylinder([0,-.3,0],[0,2.2,0],.18,n3,6);let t=([t,n,r],i,a)=>{let[o,s]=[5,8],c=(e,a)=>{let[c,l]=[e/o*Math.PI,(a+e/2)/s*2*Math.PI],u=i*(.92+(e===0||e===o?0:.12*Math.sin(5.3*e+a%s*2.7)));return[t+u*Math.sin(c)*Math.cos(l),n+u*.82*Math.cos(c),r+u*Math.sin(c)*Math.sin(l)]};for(let i=0;i<o;i++)for(let l=0;l<s;l++){let[s,u,d,f]=[c(i,l),c(i,l+1),c(i+1,l+1),c(i+1,l)],p=[t,n,r],m=[s,u,d,f].map(e=>c3(e,p));i>0&&e.face([s,u,d],[a,.03],[m[0],m[1],m[2]]),i<o-1&&e.face([s,d,f],[a,.03],[m[0],m[2],m[3]])}};return t([0,3.1,0],1.45,`#4d7a36`),t([.85,2.6,.5],1,`#567f3a`),t([-.7,2.75,-.6],1.05,`#446f33`),e.build()}(),function(){let e=new L,t=e=>[.9*e*e,3.6*e,0];for(let n=0;n<7;n++)e.cylinder(t(n/7),t((n+1.08)/7),.16-n*.011,o1,9);let[n,r]=t(1);for(let t=0;t<11;t++){let i=t/11*2*Math.PI+t%2*.2,[a,o]=[Math.cos(i),Math.sin(i)],s=t%2?.55:.2,c=(e,t)=>{let i=1.9*e,c=t*.26*Math.sin(Math.PI*Math.min(e*.9+.08,1)),l=r+s*1.8*e-1.75*e*e-Math.abs(t)*.1;return[n+a*i-o*c,l,o*i+a*c]},l=t%2?c1:s1;for(let t=0;t<5;t++){let[n,r]=[t/5,(t+1)/5];for(let t of[-1,1]){let i=[c(n,0),c(r,0),c(r,t),c(n,t)];e.face(i,l),e.face([...i].reverse(),l)}}}return e.cylinder([n,r-.15,.1],[n,r+.05,.1],.13,a1,8),e.build()}()],o=0;for(let s=0;s<6e3&&o<l3;s++){let s=(n()-.5)*(K.width-20),c=(n()-.5)*(K.depth-10),l=X(s,c);if(l<2.3||l>13||Math.hypot(X(s+1,c)-X(s-1,c),X(s,c+1)-X(s,c-1))>1.7||yy(s,c)||dy(s,c)<1.8||G(s,c,[J.from-3,-52],[J.to+8,-26.5])<0||G(s,c,cy.min,cy.max)<13||G(s,c,Y.min,Y.max)<2||G(s,c,[90,-4],[112,20])<1||t.some(({min:e,max:t})=>G(s,c,[e[0],e[2]],[t[0],t[2]])<1.6)||Math.hypot(s-ty[0],c-ty[1])<8||G(s,c,[-25,-18],[68,50])<0&&n()<.72)continue;let u=l<2.7?a:l>4.4||n()<.35?r:i;e.add(u,[s,l-.1,c],n()*360,.8+n()*.6),o++}}(e,t),function(e){let t=vv(11),n=[0,1,2].map(e=>{let t=new L,[n,r]=[4,6],i=(t,i)=>{let[a,o]=[t/n*Math.PI,i%r/r*2*Math.PI],s=t===0||t===n,c=.8+.25*Math.sin(3.1*t+1.9*(s?0:i%r)+e*2);return[c*Math.sin(a)*Math.cos(o),c*.75*Math.cos(a),c*Math.sin(a)*Math.sin(o)]},a=[[`#77736b`,`#6b6760`,`#858076`][e],.08];for(let e=0;e<n;e++)for(let o=0;o<r;o++){let[r,s]=[i(e,o),i(e,o+1)],[c,l]=[i(e+1,o+1),i(e+1,o)];e>0&&t.face([r,s,c],a),e<n-1&&t.face([r,c,l],a)}return t.build()});for(let r=0,i=0;r<4e4&&i<520;r++){let r=-52+t()*96,a=-90+t()*56,o=X(r,a);if(o<.5||o>2.3||dy(r,a)<.6)continue;let s=Math.hypot(X(r+.5,a)-X(r-.5,a),X(r,a+.5)-X(r,a-.5));s<.5||s>1.4||(e.add(n[i%3],[r,o,a],t()*360,.6+t()*.75),i++)}}(e),e.add(function(){let e=new L;e.cylinder([0,-1,0],[0,.7,0],1,E_,24);let[t,n,r]=[.7,5.5,5];for(let i=0;i<r;i++){let a=e=>t+(n-t)*e/r;e.cylinder([0,a(i),0],[0,a(i+1),0],.78-i*.07,i%2?n1:t1,24)}e.cylinder([0,n,0],[0,n+.12,0],.8,r1,24),e.cylinder([0,n+.12,0],[0,n+.8,0],.36,i1,16),e.cylinder([0,n+.8,0],[0,n+.95,0],.55,n1,24),e.cylinder([0,n+.95,0],[0,n+1.2,0],.3,n1,16);for(let t=0;t<10;t++){let r=t/10*2*Math.PI,[i,a]=[.72*Math.cos(r),.72*Math.sin(r)];e.cylinder([i,n,a],[i,n+.5,a],.02,r1,5)}return e.box([-.77,1.15,0],[.1,.9,.5],r1),e.build()}(),[ry[0],X(...ry)-.1,ry[1]],0,1.6),t.push(a3(ry,[3,9,3]));for(let t of u3)e.add(p3(),f3(t));return{models:e.build(),obstacles:t}}();o8={still:[...function(){let e=[];for(let t=-K.width/2;t<K.width/2;t+=i4)for(let n=-K.depth/2;n<K.depth/2;n+=i4){let r=h4(t,n);r&&e.push(r)}return e}(),...uy.flatMap((e,t)=>{let n=[];for(let r=0;r<e.points.length-1;r+=_4)n.push(x4(e,t,r));return n}),...e.models],obstacles:e.obstacles}}return o8}(),i=new m_({berth:ey,seaLevel:q,ground:c8,thrust:34e3,topSpeed:3.2}),a=new h6(e2(ty),r),o=new d0(e2(Ev),[i,a,...r],2.4),s=new uv(o),c={visible:!1,waterOnly:!0,position:[0,-9,0]},l={excavator:{...c,shape:`box`,size:[B.length,.9,3.2]},scoop:{...c,shape:`bucket`,size:p1},truck:{...c,shape:`box`,size:[6,1.4,2.5]}},u=pb.map(({at:[e,t],turn:n})=>({shape:`box`,position:[e,q+.15,t],rotation:[0,Math.sin(n),0,Math.cos(n)],size:mb,density:hb,visible:!1})),d={looks:s,hulks:l,traffic:new c2,regatta:new f2,turbines:new m3},f=t===`low`,p=rs({world:xv,materials:Ty,material:`topsoil`,fill:Ey,ground:(e,t)=>({height:xy(e,t)}),maxFill:.05,dryingTime:1/0,erosionSpeed:1.2,performance:{preset:f?`fast`:`balanced`,stepHeight:`tank`,firmness:2.5,sleepSpeed:.06,halfSurface:t!==`ultra`},colliders:[...o.colliders,...a.colliders],models:[...n,...s.models,...a.models,i.model,...u.map((e,t)=>({mesh:l1(mb,pb[t].color),body:e})),...d.traffic.models,...d.regatta.models,...d.turbines.models]}),m=Sv.width*Sv.depth*q,h=await bh(vb,{tank:Cv,endless:!0,horizon:eb,detailArea:{...Sv,center:Ev},seabed:{...K,height:Sy,exposure:Cy},fill:q/Cv.height,particles:m*T6/T_[t]**3,interaction:{stir:!1},camera:sb,appearance:{waterColor:`#3f9fb5`,clarity:4.5,foam:.55,floorColor:`#6f8f86`,background:`sky`,haze:tb},performance:{preset:f?`speed`:`balanced`,maxWaterDepth:E6,surfaceScale:t===`ultra`?1:.75,causticsInterval:3,maxFoam:f?2**15:2**17,targetFps:45,minPixelRatio:.6},colliders:[i.collider,l.excavator,l.scoop,l.truck,...u],extensions:[p],pixelRatio:w_?1.25:Math.min(Math.max(devicePixelRatio,1.5),2),realTimeFps:28,onError:l8});return new e(h,p,o,a,i,u,d)}constructor(e,t,n,r,i,a,o){this.crates=a,this.water=e,this.layer=t,this.excavator=n,this.truck=r,this.barge=i,this.#e=o,e.camera.target=cb,e.onFrame(e=>this.#o(e))}reset(){this.excavator.reset(),this.truck.reset(),this.water.reset(),this.barge.reset()}destroy(){this.water.destroy()}bring(e){if(Q===`boat`)return;let[t,n]=fb[e][Q];this[Q].place(e2(t),n)}get#a(){return Q===`boat`?this.barge.collider.position:this[Q].body.position}#o(e){let t=Tb.read();Object.values(t).some(e=>e!==0)&&(Q===`excavator`&&n8(null),Q===`truck`&&r8(!1),t8(wb)&&i8(!1));let n={throttle:0,rudder:0},r={drive:0,steer:0,tip:0};Q===`boat`&&(n.throttle=t.drive),Q===`boat`&&(n.rudder=t.steer),Q===`truck`&&(r={drive:t.drive,steer:t.steer,tip:t.boom}),Q!==`excavator`&&(t=w1);let{traffic:i,regatta:a,turbines:o,looks:s}=this.#e;e8.running&&(r=e8.read(this.truck,i.sameWay)),Eb.running&&(t=Eb.read(this.excavator,e)),this.excavator.update(t,e),s.update(),this.truck.update(r,e),this.#s();let c=this.layer.loadOn(this.barge.collider);this.barge.update(n,-(c?.force[1]??0),e),this.#c(),this.#l(),i.update(e,[this.excavator.body.position,this.truck.body.position]),a.update(this.water.time,this.water.swell,this.barge),o.update(e),this.#u(e),this.#f(e)}#s(){let[e,,t]=this.#a,n=(xv.width-Sv.width)/2-2,r=(xv.depth-Sv.depth)/2-2;this.water.detailCenter=[Math.min(Math.max(e,-n),n),Math.min(Math.max(t,-r),r)];let i=([n,,r],i)=>Math.abs(n-e)<Sv.width/2-i&&Math.abs(r-t)<Sv.depth/2-i;this.barge.hold(!i(this.barge.collider.position,db));for(let e of this.crates)e.density=i(e.position,2.5)?hb:void 0}#c(){let{body:e,colliders:t}=this.excavator,{hulks:n}=this.#e,r=e.rotation??[0,0,0,1],i=({position:e,rotation:t=[0,0,0,1]},n)=>{let[r,i,a]=j(t,n);return[e[0]+r,e[1]+i,e[2]+a]};n.excavator.position=i(e,[0,.45,0]),n.excavator.rotation=r;let a=t.find(({shape:e})=>e===`bucket`);n.scoop.position=i(e,a.position),n.scoop.rotation=vt(r,a.rotation??[0,0,0,1]),n.truck.position=i(this.truck.body,[0,.9,0]),n.truck.rotation=this.truck.body.rotation}#l(){let e=xb.valueAsNumber;e!==this.#i&&(this.#i=e,this.water.swell=ub.map(t=>({...t,height:t.height*e})))}#u(e){let{camera:t}=this.water,n=1-Math.exp(-e/nb),r=cb;if(!t8(wb)){let[e,t,n]=this.#a;r=[e,t+1.3,n]}let i=t.target;if(t.target=[0,1,2].map(e=>i[e]+(r[e]-i[e])*n),this.#d(e),!this.goal)return;let{zoom:a=t.zoom,azimuth:o,elevation:s}=this.goal;if(t.zoom*=(a/t.zoom)**n,s!==void 0&&(t.elevation+=(s-t.elevation)*n),o!==void 0){let e=((o-t.azimuth)%360+540)%360-180;t.azimuth+=e*n}Math.abs(t.zoom/a-1)<.005&&(this.goal=null)}#d(e){if(t8(wb)||Q===`excavator`||performance.now()-this.lastDrag<ab)return;let{speed:t,heading:n}=Q===`truck`?this.truck:this.barge,r=gv((t-.6)/2)*(1-Math.exp(-e/rb));if(r===0)return;let{camera:i}=this.water,a=((Math.atan2(-Math.cos(n),Math.sin(n))*180/Math.PI+ib-i.azimuth)%360+540)%360-180;i.azimuth+=a*r}#f(e){if(e>0&&(this.#t+=(1/e-this.#t)*.05),this.#n+=(this.excavator.payload-this.#n)*.08,performance.now()<this.#r)return;this.#r=performance.now()+250;let t=Q===`boat`?this.barge.speed:Math.abs(this.truck.speed);_b(`fps`).textContent=`${Math.round(this.#t)} fps`,_b(`water`).textContent=this.water.particleCount.toLocaleString(Z),_b(`grains`).textContent=this.layer.particleCount.toLocaleString(Z),_b(`bucket`).textContent=d8(this.#n),_b(`truckCargo`).textContent=d8(this.truck.cargo),_b(`cargo`).textContent=d8(this.barge.cargo),_b(`speed`).textContent=`${(t*3.6).toLocaleString(Z,u8)} km/h`}};function c8(e,t){let n=Math.max(Math.abs(e)-xv.width/2+30,Math.abs(t)-xv.depth/2+25);return n>0?n:Math.abs(e)<K.width/2&&Math.abs(t)<K.depth/2?Sy(e,t):0}function l8(e){console.error(e);let t=e instanceof M&&e.code===`unsupported`,n=e instanceof Error?e.message:String(e),r=document.createElement(`p`);r.className=`error`,r.textContent=t?_3(`unsupported`):`${_3(`failed`)} ${n}`,vb.replaceWith(r)}var u8={minimumFractionDigits:1,maximumFractionDigits:1};function d8(e){return`${(e/1e3).toLocaleString(Z,u8)} t`}var f8=Promise.resolve();function p8(e){return f8=f8.then(async()=>{yb.hidden=!1,$?.destroy(),$=null,n8(null),r8(!1),await new Promise(e=>setTimeout(e,30)),$=await s8.create(e),yb.hidden=!0,Object.assign(globalThis,{island:$,autopilot:Eb,running:$.water})}).catch(e=>{yb.hidden=!0,l8(e)})}for(let e of document.querySelectorAll(`[data-machine]`))e.addEventListener(`click`,()=>{a8(e.dataset.machine),i8(!1)});for(let e of Sb)e.addEventListener(`click`,()=>{n8(t8(e)?null:e.dataset.job),Eb.running&&i8(!1)});for(let e of document.querySelectorAll(`[data-place]`))e.addEventListener(`click`,()=>{n8(null),r8(!1),$?.bring(e.dataset.place),i8(!1)});Cb.addEventListener(`click`,()=>{r8(!t8(Cb)),e8.running&&i8(!1)}),wb.addEventListener(`click`,()=>i8(!t8(wb))),gb(`[data-reset]`).addEventListener(`click`,()=>{n8(null),r8(!1),$?.reset()});var m8=gb(`[data-language]`);function h8(){m8.textContent=Z===`en`?`Español`:`English`,m8.lang=Z===`en`?`es`:`en`}m8.addEventListener(`click`,()=>{(function(){Z=Z===`en`?`es`:`en`;try{localStorage.setItem(h3,Z)}catch{}v3()})(),h8()}),bb.addEventListener(`change`,()=>void p8(bb.value)),vb.addEventListener(`pointerdown`,()=>{$&&($.goal=null)}),vb.addEventListener(`pointermove`,({buttons:e})=>{$&&e>0&&($.lastDrag=performance.now())}),vb.addEventListener(`wheel`,e=>{if(e.preventDefault(),!$)return;$.goal=null;let t=$.water.camera.zoom*Math.exp(-e.deltaY*.0012);$.water.camera.zoom=Math.min(Math.max(t,ob[0]),ob[1])},{passive:!1}),v3(),h8(),a8(`excavator`),w_&&(gb(`.panel`).open=!1);var g8=new URLSearchParams(location.search).get(`detail`),_8=g8&&g8 in T_?g8:await async function(){if(w_)return`low`;let e=(await navigator.gpu?.requestAdapter({powerPreference:`high-performance`}))?.info.vendor??``;return e===`nvidia`?`high`:e===`apple`?`medium`:`low`}();bb.value=_8,await p8(_8);