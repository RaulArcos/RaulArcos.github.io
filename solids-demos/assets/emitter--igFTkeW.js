(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var i=class extends Error{code;name=`SolidsError`;constructor(e,t,n){super(t,n),this.code=e}},y=new WeakMap,C=class{label;#e;#t=null;constructor(e,t,n,r){this.label=t,this.#e=n,y.get(e)?.push(r().then(e=>{this.#t??=e}))}get handle(){return this.#t??=this.#e()}},R=class{#e;#t=null;constructor(e){this.#e=e}get handle(){return this.#t??=this.#e()}};function e(e,t){let n=[];y.set(e,n);try{return{result:t(),compiled:Promise.all(n)}}finally{y.delete(e)}}var a=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],o=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],s=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],c=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],l=e=>Math.sqrt(c(e,e)),u=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];function d(e){let t=l(e);if(t===0)throw RangeError(`Cannot normalize a zero-length vector`);return s(e,1/t)}var f=[0,0,0,1];function p(e,t){let n=t*Math.PI/360,[r,i,a]=d(e),o=Math.sin(n);return[r*o,i*o,a*o,Math.cos(n)]}function m(e,t){let[n,r,i,a]=e,[o,s,c,l]=t;return[a*o+n*l+r*c-i*s,a*s-n*c+r*l+i*o,a*c+n*s-r*o+i*l,a*l-n*o-r*s-i*c]}function h([e,t,n,r],i){let o=[e,t,n],c=s(u(o,i),2);return a(a(i,s(c,r)),u(o,c))}function g(e,t,n){if(n<=0)return[0,0,0];let[r,i,a,o]=t,[s,c,l,u]=[-e[0],-e[1],-e[2],e[3]],d=o*s+r*u+i*l-a*c,f=o*c-r*l+i*u+a*s,p=o*l+r*c-i*s+a*u,m=o*u-r*s-i*c-a*l,h=Math.hypot(d,f,p);if(h<1e-9)return[0,0,0];let g=2*Math.atan2(h,Math.abs(m))*Math.sign(m||1)/h/n;return[d*g,f*g,p*g]}var _={f32:{size:4,align:4},u32:{size:4,align:4},vec2f:{size:8,align:8},vec2u:{size:8,align:8},vec3f:{size:12,align:16},vec3u:{size:12,align:16},vec4u:{size:16,align:16},vec4f:{size:16,align:16},mat3x3f:{size:48,align:16},mat4x4f:{size:64,align:16}},v=(e,t)=>Math.ceil(e/t)*t;function t(e,t){let n={},r=[],i=0;for(let[e,a]of Object.entries(t)){let{size:t,align:o}=_[a];i=v(i,o),n[e]=i,r.push(`  ${r.length===0?`@align(16) `:``}${e}: ${a},`),i+=t}return{name:e,fields:t,offsets:n,size:v(i,16),wgsl:`struct ${e} {
${r.join(`
`)}
}
`}}function b({name:e,fields:t},n){return`fn load${e}(index: u32) -> ${e} {
  var item: ${e};
${Object.keys(t).map(e=>`  item.${e} = ${n}[index].${e};
`).join(``)}  return item;
}
`}function x({name:e,fields:t},n){return`fn store${e}(index: u32, item: ${e}) {
${Object.keys(t).map(e=>`  ${n}[index].${e} = item.${e};
`).join(``)}}
`}var S=class{layout;length;data;#e;#t;constructor(e,t=1){this.layout=e,this.length=t,this.data=new ArrayBuffer(e.size*t),this.#e=new Float32Array(this.data),this.#t=new Uint32Array(this.data)}set(e,t){if(e<0||e>=this.length)throw RangeError(`Struct index ${e} is invalid`);for(let n of Object.keys(t)){let r=t[n],i=this.layout.fields[n];if(r===void 0||i===void 0)continue;let a=i===`u32`||i===`vec2u`||i===`vec3u`||i===`vec4u`?this.#t:this.#e,o=(e*this.layout.size+this.layout.offsets[n])/4;typeof r==`number`?a[o]=r:a.set(r,o)}}},n=[[1,0],[.77,.66],[.49,1],[.18,.83],[.03,.2]],w=({density:e,body:t})=>e!==void 0&&t===void 0,T={sphere:1,box:2,track:6,bucket:7,container:8};function E(e){let{density:t}=e;if(t===void 0)return null;if(!(t>0))throw new i(`invalid-option`,`density must be greater than 0`);if(e.shape===`sphere`){let n=4/3*t*Math.PI*e.radius**3,r=.4*n*e.radius**2;return{mass:n,inertia:[r,r,r]}}let[n,r,a]=e.size,o=t*n*r*a;return{mass:o,inertia:[o*(r*r+a*a)/12,o*(n*n+a*a)/12,o*(n*n+r*r)/12]}}var D=`// A particle in 80 bytes instead of 112. Only values that are measured afresh every step go to half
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
`,O=t(`SimulationParams`,{gridSize:`vec3u`,particleCount:`u32`,gravity:`vec3f`,stiffness:`f32`,stirOrigin:`vec3f`,stirRadius:`f32`,stirDirection:`vec3f`,stirStrength:`f32`,stirVelocity:`vec3f`,timeStep:`f32`,cellSize:`f32`,isLooped:`u32`,isFloorRough:`u32`,colliderFriction:`f32`,blockCount:`vec3u`,sleepSpeed:`f32`,settling:`f32`,sleepDelay:`u32`,drying:`f32`,drag:`f32`,erosionSpeed:`f32`,worldSize:`vec3u`,windowOrigin:`vec3u`,previousOrigin:`vec3u`,borrowedShift:`vec3f`,ownColliders:`u32`,borrowedColliders:`u32`}),k=t(`Particle`,{position:`vec3f`,density:`f32`,velocity:`vec3f`,looseness:`f32`,strain:`vec3f`,wetness:`f32`,shear:`vec3f`,bond:`f32`,affineX:`vec3f`,kind:`u32`,affineY:`vec3f`,affineZ:`vec3f`}),ee={rows:1,rowWords:k.size/4,offsets:{velocity:k.offsets.velocity/4,strain:k.offsets.strain/4,wetness:k.offsets.wetness/4,density:k.offsets.density/4}},te={rows:5,rowWords:4,offsets:{velocity:4,strain:8,wetness:15,density:7}},ne=e=>e?te:ee;function A({rowWords:e},t,n,r){return(Math.floor(r/e)*t+n)*e+r%e}var re=t(`Material`,{color:`vec3f`,grainSize:`f32`,density:`f32`,frictionSlope:`f32`,tension:`f32`,dampTension:`f32`,brittleness:`f32`,healing:`f32`,viscosity:`f32`,variation:`f32`,springiness:`f32`,cohesion:`f32`,dampCohesion:`f32`,slope:`f32`,weight:`f32`,bearing:`vec3f`}),j=t(`Collider`,{center:`vec3f`,shape:`u32`,extent:`vec3f`,radius:`f32`,velocity:`vec3f`,inverseMass:`f32`,angularVelocity:`vec3f`,rotation:`vec4f`,inverseInertia:`vec3f`,push:`vec3f`,twist:`vec3f`}),M=t(`Attachment`,{offset:`vec3f`,body:`u32`,rotation:`vec4f`,friction:`f32`,lugs:`f32`,lugGap:`f32`,grip:`f32`,belt:`f32`,measured:`u32`,digs:`f32`,rolls:`u32`,axles:`vec4f`,axleCount:`u32`,steering:`vec4f`,isSprung:`u32`,springLoad:`vec4f`,springRate:`vec4f`,damping:`vec4f`,droop:`f32`,bump:`f32`,wheelMass:`f32`,drive:`vec4f`,brakes:`vec4f`,fullSpeed:`f32`,topSpeed:`f32`,moveRate:`f32`,turnRate:`f32`,heldOffset:`vec3f`,heldRotation:`vec4f`,force:`vec3f`,torque:`vec3f`,rise:`vec4f`,climb:`vec4f`,rim:`vec4f`,held:`vec4f`,sprung:`vec4f`}),N=t(`Body`,{position:`vec3f`,rotation:`vec4f`,velocity:`vec3f`,spin:`vec3f`,centerOfMass:`vec3f`,inverseMass:`f32`,inverseInertia:`mat3x3f`,push:`vec3f`,twist:`vec3f`,guided:`u32`,goal:`vec3f`,goalRotation:`vec4f`,lift:`vec3f`}),P=t(`Contact`,{drag:`vec3f`,push:`f32`}),F=`${re.wgsl}const MAX_MATERIALS = 8;
`,I=`alias StoredParticle = Particle;
fn particlePosition(index: u32) -> vec3f { return particles[index].position; }
fn particleVelocity(index: u32) -> vec3f { return particles[index].velocity; }
fn particleDensity(index: u32) -> f32 { return particles[index].density; }
fn particleWetness(index: u32) -> f32 { return particles[index].wetness; }
fn particleKind(index: u32) -> u32 { return particles[index].kind; }
`;function L(e,t=!1){let[n,r=``]=D.split(`// WRITE
`),i=e?`const PARTICLE_ROWS = ${te.rows}u;
`+n+(t?r:``):I+b(k,`particles`)+(t?x(k,`particles`):``);return k.wgsl+i}function ie(e){let{rows:t,rowWords:n}=ne(e);return t*n*4}var r=n.map(([e,t])=>`vec2f(${e}, ${t})`).join(`, `),z=j.wgsl+b(j,`colliders`)+`const MAX_COLLIDERS = 64;
const FIRST_BORROWED = 40u;
var<private> BUCKET_PROFILE: array<vec2f, 5> = array(${r});
`,ae=x(j,`colliders`),oe=j.wgsl.replace(`struct Collider`,`struct GrainCollider`),se=M.wgsl,B=`${N.wgsl}const MAX_BODIES = 8;
`,V=t(`Land`,{focus:`vec2f`,reach:`f32`,release:`f32`,blend:`f32`,seaLevel:`f32`,give:`f32`,holdCount:`u32`,capacity:`u32`,nextOrigin:`vec3u`,pavement:`u32`,edgeLine:`f32`,seabedCorner:`vec2f`,seabedFirst:`vec2u`,seabedSize:`vec2u`,seabedPixel:`f32`,surveyPixel:`f32`,surveyCorner:`vec2f`,surveySize:`vec2u`,wetnessLow:`vec4f`,wetnessHigh:`vec4f`}),ce=t(`Hold`,{low:`vec3f`,collider:`u32`,high:`vec3f`}),le=`${ce.wgsl}const MAX_HOLDS = 8;
`,ue={low:4e4,medium:9e4,high:2e5,ultra:4e5},de=4,et=2.5,tt=.5,nt=[.1,.7],rt=1/3,it=.2,at=4194240,ot=65500,st=1.005,ct=9.81;function lt(e){let{tank:t,cells:n,gravity:r,maxFill:i}=e;nn(`tank.width`,t.width),nn(`tank.height`,t.height),nn(`tank.depth`,t.depth),nn(`cells`,n);let a=t.width*t.height*t.depth,o=e=>{let n=t=>Math.max(de,Math.round(t/e));return[n(t.width),n(t.height),n(t.depth)]},c=ut(Math.cbrt(a/n),o),l=o(c),[u,d,f]=s(l,c),p={width:u,height:d,depth:f},m=tn(e.stepMargin),h=Math.min(Math.max(e.stepHeight??d,d*it),d),{firmness:g=1}=e;return en({tank:p,tankOrigin:[-u/2,0,-f/2],cellSize:c,timeStep:dt({cellSize:c,gravity:r,height:h,firmness:g,stepMargin:m}),gridSize:l},i,m)}function ut(e,t){let[n,r,i]=t(e).map(e=>Math.ceil(e/4));return n*r*i>ot?ut(e*st,t):e}function dt(e){let{cellSize:t,gravity:n,height:r,firmness:a,stepMargin:o}=e;if(!(a>=.25&&a<=100))throw new i(`invalid-option`,`firmness must be between 0.25 and 100`);let s=Math.max(l(n),ct),c=et*Math.sqrt(s*r*a);return o*t/c}function en(e,t,n=tt){if(!(t>0&&t<=1))throw new i(`invalid-option`,`maxFill must be greater than 0 and at most 1`);let[r,a,o]=e.gridSize;return{...e,isLooped:e.isLooped??!1,worldSize:e.worldSize??e.gridSize,isWindowed:e.worldSize!==void 0,particleSpacing:e.cellSize/Math.cbrt(4),maxParticles:Math.min(Math.ceil(r*a*o*4*t),at),stiffness:tn(n)**2}}function tn(e=tt){let[t,n]=nt;if(!(e>=t&&e<=n))throw new i(`invalid-option`,`stepMargin must be between ${t} and ${n}`);return e}function nn(e,t){if(!(t>0&&Number.isFinite(t)))throw new i(`invalid-option`,`${e} must be a positive number`)}var rn={targetFps:50,minScale:.5},an={sleep:!0,sleepSpeed:.01,activeLists:!0,sortEvery:12,packParticles:!0,cullHidden:!0,largestGrain:12,stepMargin:tt,stepHeight:`tank`,firmness:1,smoothMotion:!0,halfSurface:!1,lightEvery:1,autoResolution:null,focus:void 0,timings:!1},on={quality:an,balanced:{...an,sleepSpeed:.02,stepHeight:`fill`,lightEvery:2},fast:{...an,sleepSpeed:.03,stepHeight:`fill`,stepMargin:.65,halfSurface:!0,lightEvery:3,autoResolution:rn}};function sn(e={}){let{preset:t=`balanced`,...n}=typeof e==`string`?{preset:e}:e;if(!(t in on))throw new i(`invalid-option`,`Unknown performance preset "${String(t)}"`);let{autoResolution:r,...a}=n,o=Object.fromEntries(Object.entries(a).filter(([,e])=>e!==void 0)),s={...on[t],...o};if(!(s.sortEvery>=0&&s.lightEvery>=1&&s.sleepSpeed>0))throw new i(`invalid-option`,`sortEvery must be at least 0, lightEvery at least 1 and sleepSpeed above 0`);return{...s,sortEvery:Math.round(s.sortEvery),...r!==void 0&&{autoResolution:r?{...rn,...r===!0?{}:r}:null}}}var cn=[1,.85,.7,.6,.5,.4,.3,.25],ln=.7,un=1,dn=60,er=class{#e;#t=0;#n=0;#r=0;#i=0;#a=4;#o=!1;constructor(e){if(!(e.targetFps>0&&e.minScale>0&&e.minScale<=1))throw new i(`invalid-option`,`autoResolution needs a targetFps above 0 and a minScale from 0 to 1`);this.#e=e}get scale(){return Math.max(cn[this.#t],this.#e.minScale)}update(e){if(e<=0||e>un||(this.#n+=e,this.#r++,this.#n<ln))return!1;let t=this.#r/this.#n,n=this.#n;this.#n=0,this.#r=0;let r=this.scale;return t<this.#e.targetFps?(this.#o&&(this.#a=Math.min(this.#a*2,dn)),this.#o=!1,this.#i=0,r>this.#e.minScale&&this.#t<cn.length-1&&this.#t++):(this.#i+=n,this.#i>=this.#a&&this.#t>0&&(this.#t--,this.#i=0,this.#o=!0)),this.scale!==r}},H=`// Where cells and blocks of cells are in their buffers.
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
`,tr=`// Lists the blocks of the grid that anything can happen in. Around them is one more layer, which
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
`,nr=`// Lists the groups of 64 particles, side by side in memory, in which any is awake. Whole groups keep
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
`,rr=`// Before the lists are made it decides whether they have to be, and empties them. Afterwards it works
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
`,ir=64;function U(e,t,n,r,i){let a={label:t,layout:`auto`,compute:{module:e.createShaderModule({label:t,code:[O.wgsl,...n].join(`
`)}),...i&&{constants:i}}},o=new C(e,t,()=>e.createComputePipeline(a),()=>e.createComputePipelineAsync(a));return{pipeline:o,bindings:new R(()=>e.createBindGroup({label:t,layout:o.handle.getBindGroupLayout(0),entries:r.map((e,t)=>({binding:t,resource:`mapAsync`in e?{buffer:e}:e}))}))}}function W(e,t,n=1){G(e,t,Math.ceil(n/ir))}function G(e,t,n){e.setPipeline(t.pipeline.handle),e.setBindGroup(0,t.bindings.handle),e.dispatchWorkgroups(n)}function ar(e,t,n,r){e.setPipeline(t.pipeline.handle),e.setBindGroup(0,t.bindings.handle),e.dispatchWorkgroupsIndirect(n,r)}var or=0,sr=16,cr=32,lr=`struct ActiveWork {
  blockGroups: vec3u,
  blocks: atomic<u32>,
  particleGroups: vec3u,
  particles: atomic<u32>,
}
`,ur=`struct Listing {
  blockGroups: vec3u,
  // 1 when a block fell asleep or woke up.
  changed: atomic<u32>,
  particleGroups: vec3u,
}
`,dr=class{blockList;particleList;#e;listing;#t;#n;#r;#i;constructor(e,t){let{params:n,particles:r,blockStates:i,packed:a,maxParticles:o,blocks:s,constants:c}=t,{STORAGE:l,INDIRECT:u}=GPUBufferUsage,d=(t,n,r)=>e.createBuffer({label:t,size:n,usage:r});this.blockList=d(`active blocks`,s*4,l),this.particleList=d(`active particles`,Math.ceil(o/64)*4,l),this.#e=d(`active work`,cr,l|u),this.listing=d(`listing`,32,l|u);let f=(t,r)=>U(e,`size work`,[lr,ur,rr],[n,this.#e,this.listing],{isStart:t,isForced:r});this.#t={always:f(1,1),"if changed":f(1,0)},this.#i=f(0,0),this.#n=U(e,`list blocks`,[c,H,lr,tr],[n,i,this.blockList,this.#e]),this.#r=U(e,`list particles`,[c,H,L(a),lr,nr],[n,r,i,this.particleList,this.#e])}update(e,t){W(e,this.#t[t]),ar(e,this.#n,this.listing,or),ar(e,this.#r,this.listing,sr),W(e,this.#i)}runBlocks(e,t){ar(e,t,this.#e,or)}runParticles(e,t){ar(e,t,this.#e,sr)}destroy(){for(let e of[this.blockList,this.particleList,this.#e,this.listing])e.destroy()}},ei=`// Counts the particles in each cell.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> particles: array<StoredParticle>;
@group(0) @binding(2) var<storage, read_write> counts: array<atomic<u32>>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < params.particleCount) {
    atomicAdd(&counts[sortKey(particlePosition(id.x))], 1u);
  }
}
`,ti=`// Copies every particle to its place in the order of \`sortKey\`. The words are copied as they are, so this works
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
`,ni=`// Prefix sum, going down: adds what came before each run to every number in it.

@group(0) @binding(0) var<storage, read_write> values: array<u32>;
@group(0) @binding(1) var<storage, read> totals: array<u32>;

const RUN = 64u;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < arrayLength(&values)) {
    values[id.x] += totals[id.x / RUN];
  }
}
`,ri=`// Prefix sum, going up: replaces each run of 64 numbers by their running total, without the number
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
`,ii=64,ai=class{#e;#t;#n=[];#r;#i=[];#a=[];#o;#s;constructor(e,t){let{params:n,particles:r,packed:i,blocks:a,constants:o}=t;this.#e=r,this.#s=ne(i);let{STORAGE:s,COPY_SRC:c,COPY_DST:l}=GPUBufferUsage;this.#t=e.createBuffer({label:`sorted particles`,size:r.size,usage:s|c});let u=[a*64+2];for(;u.at(-1)>1;)u.push(Math.ceil(u.at(-1)/ii));for(let t of u)this.#n.push(e.createBuffer({label:`cell sums`,size:Math.max(t*4,16),usage:s|l}));this.#r=U(e,`count particles`,[o,L(i),H,ei],[n,r,this.#n[0]]);for(let t=0;t+1<u.length;t++){let n=[this.#n[t],this.#n[t+1]];this.#i.push({stage:U(e,`sum cells`,[ri],n),items:u[t+1]}),t+2<u.length&&this.#a.unshift({stage:U(e,`spread sums`,[ni],n),items:u[t]})}this.#o=U(e,`place particles`,[o,`const ROWS = ${this.#s.rows}u;
const ROW_WORDS = ${this.#s.rowWords}u;
`,H,ti],[n,r,this.#n[0],this.#t])}record(e,t,n){for(let t of this.#n)e.clearBuffer(t);let r=e.beginComputePass({label:`sort particles`,...n});W(r,this.#r,t);for(let{stage:e,items:t}of this.#i)W(r,e,t);for(let{stage:e,items:t}of this.#a)W(r,e,t);W(r,this.#o,t),r.end();let{rows:i,rowWords:a}=this.#s;for(let n=0;n<i;n++){let r=n*this.#e.size/i,o=t*a*4;e.copyBufferToBuffer(this.#t,r,this.#e,r,o)}}destroy(){this.#t.destroy();for(let e of this.#n)e.destroy()}},oi=4,si=class{#e;#t;#n;#r=null;constructor(e,t,n){this.#e=n;let r=n.reduce((e,t)=>e+t.size,0);this.#n=Array.from({length:oi},()=>e.createBuffer({label:`${t} readback`,size:r,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST})),this.#t=[...this.#n]}record(e){if(this.#r??=this.#t.pop()??null,!this.#r)return;let t=0;for(let{buffer:n,size:r}of this.#e)e.copyBufferToBuffer(n,0,this.#r,t,r),t+=r}finish(e){let t=this.#r;t&&(this.#r=null,t.mapAsync(GPUMapMode.READ).then(()=>{let n=new Float32Array(t.getMappedRange().slice(0));t.unmap(),this.#t.push(t),e(n)},()=>void 0))}destroy(){for(let e of this.#n)e.destroy()}};function ci(e){let t=e.flatMap(e=>{let t=E(e);return t?[{...t,part:e}]:[]}),n=t.reduce((e,t)=>e+t.mass,0);if(!(n>0))throw new i(`invalid-option`,`A body needs a collider with a density`);let r=[0,0,0];for(let{part:e,mass:i}of t)r=a(r,s(e.position,i/n));let c=[0,0,0,0,0,0];for(let{part:e,mass:n,inertia:i}of t){let t=e.rotation??f,a=[h(t,[1,0,0]),h(t,[0,1,0]),h(t,[0,0,1])],[s,l,u]=o(e.position,r),d=[l*l+u*u,s*s+u*u,s*s+l*l,-s*l,-s*u,-l*u],p=(e,t)=>i[0]*a[0][e]*a[0][t]+i[1]*a[1][e]*a[1][t]+i[2]*a[2][e]*a[2][t];c[0]+=p(0,0)+n*d[0],c[1]+=p(1,1)+n*d[1],c[2]+=p(2,2)+n*d[2],c[3]+=p(0,1)+n*d[3],c[4]+=p(0,2)+n*d[4],c[5]+=p(1,2)+n*d[5]}let[l,u,d,p,m,g]=c,_=u*d-g*g,v=m*g-p*d,y=p*g-m*u,b=l*_+p*v+m*y,x=(l*d-m*m)/b,S=(p*m-l*g)/b,C=(l*u-p*p)/b;return{mass:n,centerOfMass:r,inverseInertia:[[_/b,v/b,y/b],[v/b,x,S],[y/b,S,C]]}}var li=.15;function ui({position:e,rotation:t=f},{motion:n,time:r},i){let o=Math.min(Math.max(i-r,0),li),c=s(n.spin,o),u=l(c);return{position:a(e,s(n.velocity,o)),rotation:u<1e-6?t:m(p(c,u*180/Math.PI),t)}}var di=[0,0,0],ea=M.size*64,ta=N.size*8,na=9.81,ra=1,ia={height:0,gap:1},aa=1e-6,oa=class{attachmentBuffer;bodyBuffer;#e;#t;#n;#r=Array.from({length:64},()=>null);#i=Array.from({length:8},()=>null);#a=[];#o=new WeakMap;#s=!1;#c=!1;#l=0;constructor(e,t){this.#e=e,this.#t=t;let{STORAGE:n,COPY_DST:r,COPY_SRC:i}=GPUBufferUsage,a=n|r|i;this.attachmentBuffer=e.createBuffer({label:`attachments`,size:ea,usage:a}),this.bodyBuffer=e.createBuffer({label:`bodies`,size:ta+N.size*24,usage:a}),this.#n=new si(e,`body`,[{buffer:this.attachmentBuffer,size:ea},{buffer:this.bodyBuffer,size:ta}])}get active(){return this.#s}indexOf(e){let t=this.#i.findIndex(t=>t?.body===e);if(t!==-1)return t;let n=this.#a.indexOf(e);return n===-1?-1:8+n}update(e,t){let n=new Map;for(let t of e){if(!t?.body)continue;let e=n.get(t.body);e?e.push(t):n.set(t.body,[t])}this.#i.forEach((e,t)=>{e&&!n.has(e.body)&&(this.#i[t]=null)});for(let[e,r]of n)this.#d(e,r,t);e.forEach((e,n)=>this.#h(e,n,t)),this.#s=this.#r.some(e=>e!==null),this.#c=!1}reset(){this.#c=!0;for(let e of this.#i)e&&(e.body.position=e.position=e.startPosition,e.body.rotation=e.rotation=e.startRotation,this.#p(e))}get#u(){return this.#s||this.#a.length>0}borrow(e){this.#a=e,e.forEach((e,t)=>{e&&this.#m(8+t,e.position,e.rotation)})}loadOn(e){return this.#o.get(e)}recordRead(e){this.#u&&this.#n.record(e)}finishRead(e){let t=++this.#l;this.#n.finish(n=>{this.#_(n),this.#v(n,t,e)})}poseAt(e,t){let n=this.#i.find(t=>t?.body===e);return!n?.seen||n.body.guided||e.position!==n.position?null:ui(e,n.seen,t)}destroy(){this.attachmentBuffer.destroy(),this.bodyBuffer.destroy(),this.#n.destroy()}#d(e,t,n){let r=this.indexOf(e);if(r===-1){if((r=this.#i.indexOf(null))===-1)throw new i(`invalid-option`,`At most 8 bodies can be used`);let{position:t,rotation:n=f}=e,a={body:e,position:t,rotation:n,startPosition:t,startRotation:n,isGuided:!1,centerOfMass:di,changedAt:0,seen:null};this.#i[r]=a,this.#p(a)}let a=this.#i[r],{position:c,rotation:u=f,force:d=di,torque:p=di}=e,m=e.guided===!0&&!e.parked,h={position:a.position,rotation:a.rotation};if(c!==a.position||u!==a.rotation){a.position=c,a.rotation=u;let e=l(o(c,h.position))>ra;(!m||e)&&this.#p(a),e&&(a.isGuided=!1)}let{cellSize:g,timeStep:_}=this.#t,{mass:v,centerOfMass:y,inverseInertia:b}=ci(t);a.centerOfMass=y;let x=this.#b(),C=_**2/(x*g),w=new S(N);w.set(0,{centerOfMass:s(y,1/g),inverseMass:e.parked||m?0:x/v,inverseInertia:b.flatMap(e=>[...s(e,x*g**2),0]),push:s(d,C),twist:s(p,C/g),...m&&this.#f(a.isGuided?h:a,a,n)}),a.isGuided=m;let{offsets:T,size:E}=N,D=T.centerOfMass;this.#y(this.bodyBuffer,r*E+D,w.data,D,E-D)}#f(e,t,n){let{cellSize:r,timeStep:i,tankOrigin:a}=this.#t,c=n>0?i/n:0;return{guided:1,goal:s(o(e.position,a),1/r),goalRotation:e.rotation,push:s(o(t.position,e.position),c/r),twist:s(g(e.rotation,t.rotation,1),c)}}#p(e){e.changedAt=this.#l,e.seen=null,this.#m(this.#i.indexOf(e),e.position,e.rotation)}#m(e,t,n=f){let{cellSize:r,tankOrigin:i}=this.#t,a=new S(N);a.set(0,{position:s(o(t,i),1/r),rotation:n});let{offsets:c,size:l}=N;this.#y(this.bodyBuffer,e*l,a.data,0,c.centerOfMass)}#h(e,t,n){let{size:r,offsets:i}=M,a=e&&!w(e)&&sa(e)?e:null,c=this.#r[t]??null;if(!a){c&&this.#y(this.attachmentBuffer,t*r,new ArrayBuffer(r)),this.#r[t]=null;return}let{position:u,rotation:d=f,body:p,belt:m=0,friction:h,measureLoad:_,digs:v=0}=a,y=c?.collider!==a||this.#c;(y||!c)&&(c={collider:a,position:u,rotation:d},this.#r[t]=c);let{cellSize:b,timeStep:x}=this.#t,C=n>0?x/n:0,T=g(c.rotation,d,1),E=a.shape===`track`?(a.axles??[]).slice(0,4):[],D=a.shape===`track`&&a.lugs||ia,O=new S(M),k=s(u,1/b);O.set(0,{offset:k,body:p?this.indexOf(p)+1:0,rotation:d,friction:h===void 0?0:Math.max(h,aa),lugs:D.height/b,lugGap:D.gap/b,grip:a.shape===`track`&&a.grip||1,belt:m*x/b,measured:p&&!p.parked||_?1:0,digs:Math.min(Math.max(v,0),1),rolls:a.shape===`track`&&p&&!p.parked&&!p.guided?1:0,axles:E.map(e=>e/b),axleCount:E.length,steering:E.map((e,t)=>a.shape===`track`&&a.steering?.[t]||0),...a.shape===`track`&&a.suspension&&this.#g(a,a.suspension),moveRate:l(o(u,c.position))/b*C,turnRate:l(T)*C,heldOffset:k,heldRotation:d}),c.position=u,c.rotation=d;let ee=y?r:i.heldOffset;this.#y(this.attachmentBuffer,t*r,O.data,0,ee)}#g({engine:e,brakes:t},{load:n,sag:r,droop:i,bump:a,damping:o,wheelMass:s}){let{cellSize:c,timeStep:l}=this.#t,u=this.#b(),d=l**2/(u*c),f=n.map(e=>e/r),p=n.map((e,t)=>2*Math.sqrt(f[t]*e/na)),m=Math.max(...(e?.force??[0]).map(Math.abs),1),h=l/c;return{isSprung:1,springLoad:K(n,d),springRate:K(f,l**2/u),damping:K(p,o*l/u),droop:i/c,bump:a/c,wheelMass:s/u,drive:K(e?.force??[],d),brakes:K(t??[],d),fullSpeed:(e?.power??0)/m*h,topSpeed:(e?.topSpeed??0)*h}}#_(e){let{cellSize:t,timeStep:n}=this.#t,{offsets:r,size:i}=M,a=this.#b()*t/n**2,o=n=>{let o=(t,r)=>s(ca(e,(n*i+t)/4),r);return{force:o(r.force,a),torque:o(r.torque,a*t)}};this.#r.forEach((a,s)=>{if(!a)return;let{collider:c}=a;if(c.load=o(s),c.shape!==`track`||!c.suspension)return;let l=s*i/4;c.wheels=(c.axles??[]).slice(0,4).map((i,a)=>({rise:e[l+r.rise/4+a]*t,speed:e[l+r.rim/4+a]*t/n}))}),this.#a.forEach((e,t)=>{e&&this.#o.set(e,o(40+t))})}#v(e,t,n){let{cellSize:r,tankOrigin:i,timeStep:c}=this.#t,{offsets:l,size:d}=N;this.#i.forEach((f,p)=>{if(!f||f.changedAt>=t)return;let m=(ea+p*d)/4,g=(t,n)=>s(ca(e,m+t/4),n),_=m+l.rotation/4,v=[e[_],e[_+1],e[_+2],e[_+3]],y=g(l.spin,1/c),b={velocity:o(g(l.velocity,r/c),u(y,h(v,f.centerOfMass))),spin:y};f.body.motion=b,f.body.guided||f.body.position!==f.position||(f.body.position=f.position=a(g(l.position,r),i),f.body.rotation=f.rotation=v,f.seen={motion:b,time:n})})}#y(e,t,n,r=0,i=n.byteLength){this.#e.queue.writeBuffer(e,t,n,r,i)}#b(){return 1e3*this.#t.cellSize**3/4}},K=(e,t)=>Array.from({length:4},(n,r)=>(e[r]??0)*t),sa=({body:e,belt:t,friction:n,measureLoad:r})=>e!==void 0||t!==void 0||n!==void 0||r===!0,ca=(e,t)=>[e[t],e[t+1],e[t+2]],la=1e3,ua=[0,0,0],da=class{capacity;buffer;bodies;#e;#t;#n;#r;#i=0;constructor(e,t,n=64){this.capacity=n,this.#e=e,this.#r=Array.from({length:n},()=>null),this.#t=t,this.bodies=new oa(e,t);let r=j.size*64,{STORAGE:i,COPY_DST:a,COPY_SRC:o}=GPUBufferUsage;this.buffer=e.createBuffer({label:`colliders`,size:r,usage:i|a|o}),this.#n=new si(e,`colliders`,[{buffer:this.buffer,size:r}])}get slots(){return this.#r.map(e=>e?.collider??null)}update(e,t){let n=new Set(e);this.#r.forEach((e,t)=>{e&&!n.has(e.collider)&&(this.#r[t]=null,this.#e.queue.writeBuffer(this.buffer,t*j.size,to))});let r=new Set(this.#r.map(e=>e?.collider));for(let e of n){if(r.has(e))continue;let t=this.#r.indexOf(null);if(t===-1)break;let{position:n,rotation:i=f}=e;this.#r[t]={collider:e,position:n,rotation:i,startPosition:n,startRotation:i,force:e.force??ua,torque:e.torque??ua,moving:!1,changedAt:0,seen:null},this.#l(t,[0,0,0],[0,0,0])}this.#r.forEach((e,n)=>{e&&(this.#a(e,n,t),this.#o(e,n))}),this.bodies.update(this.slots,t)}reset(){this.bodies.reset(),this.#r.forEach((e,t)=>{e&&w(e.collider)&&(e.collider.position=e.position=e.startPosition,e.collider.rotation=e.rotation=e.startRotation,this.#l(t,[0,0,0],[0,0,0]))})}recordRead(e){this.bodies.recordRead(e),this.#r.some(e=>e&&w(e.collider))&&this.#n.record(e)}finishRead(e){this.bodies.finishRead(e);let t=++this.#i;this.#n.finish(n=>this.#u(n,t,e))}poseAt(e,t){let n=this.#r.find(t=>t?.collider===e);return n?!n.seen||e.position!==n.position?null:ui(e,n.seen,t):this.bodies.poseAt(e,t)}destroy(){this.bodies.destroy(),this.buffer.destroy(),this.#n.destroy()}#a(e,t,n){if(e.collider.body)return;let{position:r,rotation:i=f,density:a}=e.collider,c=r!==e.position||i!==e.rotation;if(!c&&!e.moving)return;let l=a===void 0&&c&&n>0,u=l?s(o(r,e.position),1/n):[0,0,0],d=l?g(e.rotation,i,n):[0,0,0];e.position=r,e.rotation=i,e.moving=l,this.#l(t,u,d)}#o(e,t){let{force:n=ua,torque:r=ua}=e.collider;if(n===e.force&&r===e.torque)return;e.force=n,e.torque=r;let{offsets:i,size:a}=j,o=new S(j);o.set(0,this.#s(e)),this.#e.queue.writeBuffer(this.buffer,t*a+i.push,o.data,i.push,a-i.push)}#s({force:e,torque:t}){let{cellSize:n,timeStep:r}=this.#t,i=r**2/(this.#c()*n);return{push:s(e,i),twist:s(t,i/n)}}#c(){return la*this.#t.cellSize**3/4}#l(e,t,n){let r=this.#r[e];if(!r)return;r.changedAt=this.#i,r.seen=null;let{collider:i}=r,{position:a,rotation:c}=eo(r),{cellSize:u,timeStep:d,tankOrigin:f}=this.#t,p=s(function(e){if(e.shape===`sphere`)return[e.radius,e.radius,e.radius];let[t,n,r]=e.size;return[t/2,n/2,r/2]}(i),1/u),m=w(i)?E(i):null,h=this.#c(),g=e=>h*u**2/e,_=new S(j);_.set(0,{center:s(o(a,f),1/u),shape:function(e){return T[e.shape]}(i),extent:p,radius:function(e,t){return l(t)+(e.shape===`bucket`?1.7:0)}(i,p),velocity:s(t,d/u),inverseMass:m?h/m.mass:0,angularVelocity:s(n,d),rotation:c,inverseInertia:m?m.inertia.map(g):ua,...this.#s(r)}),this.#e.queue.writeBuffer(this.buffer,e*j.size,_.data)}#u(e,t,n){let{cellSize:r,tankOrigin:i,timeStep:a}=this.#t,{offsets:o,size:c}=j;this.#r.forEach((l,u)=>{if(!l||!w(l.collider)||l.changedAt>=t||l.collider.position!==l.position)return;let d=u*c/4,f=t=>e[d+t/4],{center:p,rotation:m}=o;l.collider.position=l.position=[f(p)*r+i[0],f(p+4)*r+i[1],f(p+8)*r+i[2]],l.collider.rotation=l.rotation=[f(m),f(m+4),f(m+8),f(m+12)];let{velocity:h,angularVelocity:g}=o,_=e=>[f(e),f(e+4),f(e+8)];l.collider.motion={velocity:s(_(h),r/a),spin:s(_(g),1/a)},l.seen={motion:l.collider.motion,time:n}})}};function eo({collider:e,position:t,rotation:n}){let{body:r}=e;if(!r)return{position:t,rotation:n};let i=r.rotation??f;return{position:a(r.position,h(i,t)),rotation:m(i,n)}}var to=new ArrayBuffer(j.size),q=`// Shapes of the solids. Used by the solver to push grains and by the renderer to draw them.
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
`,no=`// Footing, part 1: the highest grain of every column near a machine tells what it drives on.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> particles: array<StoredParticle>;
@group(0) @binding(2) var<storage, read> bodies: array<Body, MAX_BODIES>;
// Height in the upper half, so that the largest value belongs to the highest grain.
@group(0) @binding(3) var<storage, read_write> tops: array<atomic<u32>>;

// Metres above the wheels. Higher grains are on board of the machine.
const HEADROOM = 0.6;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= params.particleCount) {
    return;
  }
  let position = particlePosition(id.x);
  if (LIVING && position.x <= 0.0) {
    return;
  }
  for (var i = 0u; i < MAX_BODIES; i++) {
    if (bodies[i].inverseMass <= 0.0) {
      continue;
    }
    let offset = position - bodies[i].position;
    if (length(offset.xz) * params.cellSize > FOOTING_REACH || offset.y * params.cellSize > HEADROOM) {
      continue;
    }
    let cell = cellAt(position);
    if (isCovered(cell)) {
      let height = u32(clamp(position.y * 512.0, 0.0, 65535.0));
      let wetness = u32(round(clamp(particleWetness(id.x), 0.0, 1.0) * 255.0));
      atomicMax(&tops[columnIndex(cell.xz)], (height << 16u) | (wetness << 8u) | (particleKind(id.x) & 15u));
    }
    return;
  }
}
`,ro=`// The soil that a machine drives on, one entry for every column of cells.
struct Footing {
  // Cells above the floor, or 0 where nothing is known.
  height: f32,
  // How far something has pressed it down since then, or UNPRESSED.
  pressed: f32,
  // Material in the lowest 8 bits, then 8 for its wetness.
  soil: u32,
  // Cells by which wheels have pressed it together already.
  packed: f32,
}

// Metres that loose soil has to be pressed together before it bears all it can.
const COMPACTION = 0.12;
const UNPRESSED = 1e6;
// How far from its origin a machine can touch the ground, in metres.
const FOOTING_REACH = 4.5;

fn kindOf(soil: u32) -> u32 {
  return soil & 15u;
}

fn wetnessOf(soil: u32) -> f32 {
  return f32((soil >> 8u) & 0xffu) / 255.0;
}

fn isNearMachine(place: vec2f) -> bool {
  for (var i = 0u; i < MAX_BODIES; i++) {
    if (bodies[i].inverseMass > 0.0 &&
      distance(place, bodies[i].position.xz) * params.cellSize < FOOTING_REACH) {
      return true;
    }
  }
  return false;
}
`,io=`// Footing, part 2: how high the soil reaches in every column near a machine.
//
// Below a wheel, the height from before it got there is kept. How deep the wheel is in it then decides
// how much the soil can carry. The grains cannot tell that, since the solver's are far softer than real
// soil and give way under any load.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> grid: array<vec4f>;
@group(0) @binding(2) var<storage, read> ground: array<vec2f>;
@group(0) @binding(3) var<uniform> materials: array<Material, MAX_MATERIALS>;
@group(0) @binding(4) var<storage, read> bodies: array<Body, MAX_BODIES>;
@group(0) @binding(5) var<storage, read> attachments: array<Attachment, MAX_COLLIDERS>;
@group(0) @binding(6) var<storage, read> colliders: array<Collider, MAX_COLLIDERS>;
@group(0) @binding(7) var<storage, read> tops: array<u32>;
@group(0) @binding(8) var<storage, read_write> footings: array<Footing>;

// Cells that the grains may differ from what is known before that counts as a change.
const UNEVEN = 0.3;
// Cells that they have to be missing below a wheel until it has nothing left to stand on.
const UNDERMINED = 1.2;
// Cells above the rock in which the grid is still half empty.
const BED_NODES = 2u;

// Where the mass per cell drops below half of that of material at rest, or 0 without any.
fn measuredHeight(column: vec2u, bed: f32, restingMass: f32) -> f32 {
  let first = u32(max(bed, 0.0));
  var below = 0.0;
  for (var y = first; y < params.gridSize.y; y++) {
    let mass = grid[cellIndex(vec3u(column.x, y, column.y))].w;
    if (mass < 0.5 * restingMass) {
      if (below >= 0.5 * restingMass) {
        return f32(y) - 0.5 + (below - 0.5 * restingMass) / (below - mass);
      }
      if (y >= first + BED_NODES) {
        return 0.0;
      }
    }
    below = mass;
  }
  return 0.0;
}

// How far a point of a part is above its lowest line, in cells, or a lot where no wheel is.
fn wheelRise(part: u32, along: f32) -> f32 {
  var lifted = 0.0;
  let extent = colliders[part].extent;
  let flat = max(extent.x - extent.y, 0.0);
  var off = abs(along) - flat;
  if (attachments[part].axleCount > 0u) {
    off = UNPRESSED;
    for (var i = 0u; i < attachments[part].axleCount; i++) {
      let away = abs(along - attachments[part].axles[i]);
      if (away < off) {
        off = away;
        lifted = attachments[part].rise[i];
      }
    }
  }
  off = max(off, 0.0);
  return select(UNPRESSED, lifted + extent.y - sqrt(max(extent.y * extent.y - off * off, 0.0)), off < extent.y);
}

struct Wheel {
  // Whether a machine is over the column, and how low its wheels are there.
  isThere: bool,
  bottom: f32,
}

fn wheelAbove(place: vec2f, known: f32) -> Wheel {
  var wheel = Wheel(false, UNPRESSED);
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
    if (attachments[i].rolls == 0u) {
      continue;
    }
    let center = colliders[i].center;
    let rotation = colliders[i].rotation;
    let away = vec3f(place.x - center.x, 0.0, place.y - center.z);
    let local = unrotate(rotation, away);
    if (abs(local.x) > colliders[i].extent.x || abs(local.z) > colliders[i].extent.z + 0.25) {
      continue;
    }
    let up = rotate(rotation, vec3f(0.0, 1.0, 0.0));
    let lowest = center.y - (dot(away, up) + colliders[i].extent.y) / max(up.y, 0.3);
    wheel.isThere = wheel.isThere || lowest < known + 1.0;
    wheel.bottom = min(wheel.bottom, lowest + wheelRise(i, local.x));
  }
  return wheel;
}

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x >= arrayLength(&footings)) {
    return;
  }
  let size = params.gridSize;
  let column = cellStoredAt(vec3u(id.x % size.x, 0u, id.x / size.x)).xz;
  let place = vec2f(column) + 0.5;
  if (tops[id.x] == 0u || !isNearMachine(place)) {
    footings[id.x].height = 0.0;
    footings[id.x].packed = 0.0;
    return;
  }
  let known = footings[id.x].height;
  let pressed = footings[id.x].pressed;
  let restingMass = PARTICLES_PER_CELL * materials[kindOf(tops[id.x])].density;
  let measured = measuredHeight(column, ground[id.x].x, restingMass);
  let wheel = wheelAbove(place, known);
  var height = known;
  var low = UNPRESSED;
  var packed = footings[id.x].packed;
  if (known == 0.0 || measured == 0.0) {
    height = measured;
    packed = 0.0;
  } else if (wheel.isThere) {
    low = min(pressed, wheel.bottom);
    if (measured < min(known, low) - UNDERMINED) {
      height = measured;
      low = UNPRESSED;
      packed = 0.0;
    }
  } else {
    // The wheel has left, and its track is the new surface.
    height = min(known, pressed);
    packed += known - height;
    let change = max(abs(measured - height) - UNEVEN, 0.0);
    height += sign(measured - height) * change;
    packed = max(packed - change, 0.0);
  }
  footings[id.x].height = height;
  footings[id.x].pressed = low;
  footings[id.x].packed = packed;
  footings[id.x].soil = tops[id.x] & 0xffffu;
}
`,ao=16,oo=96,so=`${ro}${P.wgsl}const MAX_CONTACTS = ${oo}u;
const MAX_WHEELS = 12u;
`,co=class{buffer;contacts;#e;#t;#n;#r;#i=!1;constructor(e,{gridSize:t},n){let{params:r,particles:i,bodies:a,constants:o,packed:s}=n;this.#t=t[0]*t[2];let c=GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST,l=(t,n)=>e.createBuffer({label:t,size:n,usage:c});this.buffer=l(`footings`,this.#t*ao),this.contacts=l(`soil contacts`,8*oo*P.size),this.#e=l(`soil tops`,this.#t*4);let u=[o,H,B,ro];this.#n=U(e,`find soil`,[...u,L(s),no],[r,i,a,this.#e]),this.#r=U(e,`survey footing`,[...u,F,se,z,q,io],[r,n.grid,n.ground,n.materials,a,n.attachments,n.colliders,this.#e,this.buffer])}record(e,t){this.#i&&=(e.clearBuffer(this.buffer),e.clearBuffer(this.contacts),!1),e.clearBuffer(this.#e);let n=e.beginComputePass({label:`footing`});W(n,this.#n,t),W(n,this.#r,this.#t),n.end()}reset(){this.#i=!0}destroy(){for(let e of[this.buffer,this.contacts,this.#e])e.destroy()}},lo=`// Tells the water where there is land now. Hollows that the sea does not get to count as land.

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
`,uo=`// Boxes that travel with a machine: a bucket, a bed or the hold of a ship. What is in them belongs to the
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
`,es=`// The ground of a whole world: one column for every column of cells. Near the machine at work, its loose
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
`,ts=`fn landIndex(column: vec2u) -> u32 {
  return column.x + params.worldSize.x * column.y;
}
`,ns=`// Survey, part 2: how high the grains reach in every column. Firm ground next to them counts as if it was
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
`,rs=`// Survey, part 4: grains of firm ground are not needed any more. Sorting moves them to the end of the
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
`,is=`// Survey, part 5: fills ground that has just become loose with grains, already under the strain that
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
`,as=`// Survey, part 3: writes down what changed, and decides which ground is loose from now on.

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
`,os=`// Fills in the whole world from a coarse survey, at the start and after a restart.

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
`,ss=`// Notes in which columns grains are moving, and where wheels and belts press on the ground. One invocation for each column of blocks.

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
`,cs=`// Survey, part 1: adds up the grains of every column of the grid.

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
`,ls=12,us=4,ds=40,ec=3;function tc(e,t){let n=2*e.reach/t+32;return Math.ceil(n**2*(e.depth/t+1)*4*1.1)}var nc=class{device;config;options;sources;columns;cover;settings;#e=new S(V);#t=new S(ce,8);#n;#r;#i;#a;#o;#s;#c;#l=[0,0];#u=!0;#d;#f=`free`;#p=0;constructor(e,t,n,r){this.device=e,this.config=t,this.options=n,this.sources=r;let{worldSize:i,gridSize:a,cellSize:o}=t,{params:s,particles:c,colliders:l,seabed:u,constants:d,packed:f}=r,{STORAGE:p,UNIFORM:m,COPY_DST:h,COPY_SRC:g}=GPUBufferUsage,_=(t,n,r)=>e.createBuffer({label:t,size:n,usage:r}),v=a[0]*a[2];this.columns=_(`land`,i[0]*i[2]*ls,p|g),this.cover=_(`cover`,v*8,p|g),this.settings=_(`land settings`,V.size,m|h),this.#n=_(`holds`,this.#t.data.byteLength,m|h),this.#i=_(`land sums`,v*ds,p|h),this.#a=_(`grain count`,4,p|h|g),this.#d=_(`grain tally`,4,GPUBufferUsage.MAP_READ|h),this.#o=_(`measured land`,v*8,p),this.#r=this.#h();let y=[...n.wetness,...Array(8).fill(0)];this.#e.set(0,{reach:n.reach/o,release:n.reach/o+ec*4,blend:n.blend/o,seaLevel:n.seaLevel/o,give:n.give/o,capacity:r.capacity,pavement:n.pavement,edgeLine:n.edgeLine,wetnessLow:y.slice(0,4),wetnessHigh:y.slice(4,8)});let{settings:b,columns:x,cover:S}=this,[C,w,T,E]=[this.#i,this.#a,this.#o,this.#n],D=[d,H,V.wgsl,es,ts],O=[z,q,le,uo],k=(t,n,r)=>U(e,t,[...D,...n],r);this.#s={start:k(`survey land`,[os],[s,b,this.#r,x]),touch:k(`touch land`,[z,q,ss],[s,r.restlessness,x,l]),weigh:k(`weigh land`,[L(f),...O,cs],[s,b,E,c,x,l,C]),measure:k(`measure land`,[ns],[s,x,C,T]),settle:k(`settle land`,[as],[s,b,C,T,x,r.ground,S,r.grid,r.waterGrid,r.restlessness]),remove:k(`remove grains`,[L(f,!0),...O,rs],[s,b,E,c,x,l,w]),seed:k(`seed grains`,[L(f,!0),F,is],[s,b,r.materials,c,x,w])},this.#c=u?k(`draw seabed`,[lo],[s,b,x,u.texture.createView()]):null}get isNew(){return this.#u}get grainCount(){return this.#p}get countBuffer(){return this.#a}update(e,t){this.#f===`copied`&&this.#m();let{cellSize:n,tankOrigin:r}=this.config;t.slice(0,8).forEach(({collider:e,min:t,max:r},i)=>{let a=e=>e.map(e=>e/n);this.#t.set(i,{collider:e,low:a(t),high:a(r)})}),this.device.queue.writeBuffer(this.#n,0,this.#t.data),this.#e.set(0,{focus:[(e[0]-r[0])/n,(e[1]-r[2])/n],holdCount:Math.min(t.length,8)}),this.device.queue.writeBuffer(this.settings,0,this.#e.data)}prepare(e){let{cellSize:t,tankOrigin:n,gridSize:r}=this.config,{seabed:i}=this.sources;if(this.#e.set(0,{nextOrigin:e}),i){let{corner:a,pixel:o,texture:s}=i,c=[a[0]-n[0],a[1]-n[2]],l=(n,i)=>{let a=[e[n*2],e[n*2]+r[n*2]],s=e=>(e*t-c[n])/o,l=Math.min(Math.max(Math.floor(s(a[0])),0),i);return[l,Math.min(Math.max(Math.ceil(s(a[1])),l),i)-l]},[u,d]=[l(0,s.width),l(1,s.height)];this.#l=[u[1],d[1]],this.#e.set(0,{seabedCorner:[c[0]/t,c[1]/t],seabedPixel:o/t,seabedFirst:[u[0],d[0]],seabedSize:this.#l})}this.device.queue.writeBuffer(this.settings,0,this.#e.data)}survey(e){let{worldSize:t,gridSize:n,isWindowed:r}=this.config;e.clearBuffer(this.#i),e.clearBuffer(this.#a),this.#u&&e.clearBuffer(this.sources.particles);let i=n[0]*n[2],a=e.beginComputePass({label:`survey`});this.#u&&=(a.setPipeline(this.#s.start.pipeline.handle),a.setBindGroup(0,this.#s.start.bindings.handle),a.dispatchWorkgroups(Math.ceil(t[0]/8),Math.ceil(t[2]/8)),!1),W(a,this.#s.touch,i/16),W(a,this.#s.weigh,this.sources.capacity),W(a,this.#s.measure,i),W(a,this.#s.settle,i),W(a,this.#s.remove,this.sources.capacity),this.#c&&r&&this.#l[0]*this.#l[1]>0&&(a.setPipeline(this.#c.pipeline.handle),a.setBindGroup(0,this.#c.bindings.handle),a.dispatchWorkgroups(...this.#l.map(e=>Math.ceil(e/8))),this.sources.seabed.changed()),a.end()}seed(e){let t=e.beginComputePass({label:`seed grains`});W(t,this.#s.seed,this.config.gridSize[0]*this.config.gridSize[2]),t.end(),this.#f===`free`&&(e.copyBufferToBuffer(this.#a,0,this.#d,0,4),this.#f=`copied`)}reset(){this.#u=!0}destroy(){for(let e of[this.columns,this.cover,this.settings,this.#n,this.#r,this.#i,this.#a,this.#o,this.#d])e.destroy()}async#m(){this.#f=`reading`;try{await this.#d.mapAsync(GPUMapMode.READ)}catch{return}let[e=0]=new Uint32Array(this.#d.getMappedRange());this.#p=Math.min(e,this.sources.capacity),this.#d.unmap(),this.#f=`free`}#h(){let{worldSize:e,tankOrigin:t,cellSize:n}=this.config,{resolution:r,pointAt:i}=this.options,[a,o]=[0,2].map(t=>Math.ceil(e[t]*n/r)+1),s=new Float32Array(a*o*us),c=new Uint32Array(s.buffer);for(let e=0;e<o;e++)for(let o=0;o<a;o++){let l=i(t[0]+o*r,t[2]+e*r),u=(e*a+o)*us;s[u]=l.height/n,s[u+1]=l.bed/n,s[u+2]=l.pavement,c[u+3]=l.material|l.cover<<4|Math.round(l.exposure*255)<<8|!!l.isDry<<16}this.#e.set(0,{surveyCorner:[0,0],surveyPixel:r/n,surveySize:[a,o]});let l=this.device.createBuffer({label:`land survey`,size:s.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});return this.device.queue.writeBuffer(l,0,s),l}};function rc(e){let t=/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.exec(e)?.[1];if(!t)throw new i(`invalid-option`,`"${e}" is not a #rgb or #rrggbb color`);let n=t.length===3?t.replace(/./g,`$&$&`):t,r=e=>{let t=parseInt(n.slice(e,e+2),16)/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4};return[r(0),r(2),r(4)]}var ic={sand:{density:1600,friction:34,cohesion:0,dampCohesion:900,brittleness:12,healing:.5,viscosity:0,springiness:0,wetness:0,color:`#d9b77e`,variation:.3,grainSize:.004},dampSand:{density:1750,friction:36,cohesion:300,dampCohesion:900,brittleness:8,healing:1,viscosity:0,springiness:0,wetness:.35,color:`#d9b77e`,variation:.26,grainSize:.004},gravel:{density:1700,friction:42,cohesion:0,dampCohesion:0,brittleness:20,healing:0,viscosity:0,springiness:0,wetness:0,color:`#8d8a85`,variation:.6,grainSize:.014},dirt:{density:1350,friction:33,cohesion:350,dampCohesion:1100,brittleness:6,healing:.5,viscosity:0,springiness:0,wetness:.1,color:`#6f4e34`,variation:.5,grainSize:.007},clay:{density:1800,friction:18,cohesion:2500,dampCohesion:1500,brittleness:.8,healing:3,viscosity:.002,springiness:0,wetness:.25,color:`#b56f4a`,variation:.1,grainSize:.005},mud:{density:1700,friction:6,cohesion:60,dampCohesion:60,brittleness:0,healing:5,viscosity:.008,springiness:0,wetness:.8,color:`#7d6148`,variation:.12,grainSize:.005},snow:{density:350,friction:32,cohesion:450,dampCohesion:700,brittleness:3,healing:2,viscosity:0,springiness:0,wetness:0,color:`#cfd6de`,variation:.07,grainSize:.004}},ac=1e3,oc=9.81,sc=.4,cc=.1,lc=`// WGSL has no floating point atomics, so particles add to the grid in fixed point.\r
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
`,uc=`// Speed of a belt that runs around a solid, like the track of a digger, where its surface faces
// \`normal\`. Forwards means that the solid drives towards its own x axis.
fn beltVelocity(speed: f32, rotation: vec4f, normal: vec3f) -> vec3f {
  return -speed * cross(rotate(rotation, vec3f(0.0, 0.0, 1.0)), normal);
}
`,dc=`// Copies the solids of the water engine to where the grains look for theirs. Runs before each substep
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
    // Only for drawing, so together with how the waves move it.
    let rise = collider.rise;
    bodies[MAX_BODIES + i].velocity = (collider.velocity + vec3f(0.0, rise.x, 0.0)) * pace;
    bodies[MAX_BODIES + i].spin = (collider.angularVelocity + vec3f(-rise.z, 0.0, rise.y)) * pace;
    bodies[MAX_BODIES + i].lift = collider.lift + rise * done;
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
`,el=`// Water and grains push each other. Runs between the grid update and the particle update of both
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
`,tl=`// After the window moved: what is stored for the blocks that it left behind is not about the ones that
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
`,nl=`// Sleep, part 1: blocks calm down by themselves, and anything that pushes them wakes them up.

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
`,rl=`// Step 4 of 4: particles read the new velocity back from the grid, move, and yield where the load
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
`,il=`// Quadratic B-spline kernel over the 3x3x3 nodes around a particle. Nodes sit at cell centres.\r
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
`,al=`// Step 3b of 4: machines made of several solids. All forces on the parts add up on the body. It
// moves, stands on the solid ground, and takes its parts along.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> colliders: array<Collider, MAX_COLLIDERS>;
@group(0) @binding(2) var<storage, read_write> reactions: array<Reaction, MAX_COLLIDERS>;
@group(0) @binding(3) var<storage, read_write> attachments: array<Attachment, MAX_COLLIDERS>;
@group(0) @binding(4) var<storage, read_write> bodies: array<Body, MAX_BODIES>;
// What most parts stand on, and in x of the other one the firm ground below what can be dug.
@group(0) @binding(5) var<storage, read> ground: array<vec2f>;
@group(0) @binding(6) var<storage, read> firmGround: array<vec2f>;
@group(0) @binding(7) var<storage, read> footings: array<Footing>;
// MAX_CONTACTS for each body. They keep what the soil gave in the last substep.
@group(0) @binding(8) var<storage, read_write> contacts: array<Contact>;
@group(0) @binding(9) var<uniform> materials: array<Material, MAX_MATERIALS>;

// Seconds over which the loads that are read back are averaged.
const LOAD_SECONDS = 0.05;
const CONTACT_ROUNDS = 3;
// Invocations that share the work on one body.
const WORKERS = 32u;
// Share per substep of an overlap with the ground that is pushed out, and the most of it in cells.
const PUSH_OUT = 0.1;
const MAX_PUSH_OUT = 0.03;
// Seconds that wheels take for it, like tyres and springs that give. Any faster would throw a machine up.
const EASE_SECONDS = 0.08;
const GROUND_FRICTION = 0.8;
// Slope from which firm ground is the side of a step. Wheels roll over one that is lower than this share
// of their radius, such as the edge of a road.
const STEP_SLOPE = 0.7;
const CLIMBS = 0.5;
// Cells and radians per substep.
const MAX_BODY_SPEED = 0.7;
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
// Of the body, in world directions.
var<private> inverseMass: f32;
var<private> inverseInertia: mat3x3f;
// Speeds that each part has within the body, in world directions.
var<private> partVelocity: array<vec3f, MAX_COLLIDERS>;
var<private> partSpin: array<vec3f, MAX_COLLIDERS>;
// Slots of the solids that this body is made of.
var<private> parts: array<u32, MAX_COLLIDERS>;
var<private> partCount: u32;
// Places of its wheels and tracks that could touch the ground.
var<private> contactCount: u32;
var<private> forces: array<vec3f, MAX_COLLIDERS>;
var<private> torques: array<vec3f, MAX_COLLIDERS>;

fn multiply(a: vec4f, b: vec4f) -> vec4f {
  return vec4f(a.w * b.xyz + b.w * a.xyz + cross(a.xyz, b.xyz), a.w * b.w - dot(a.xyz, b.xyz));
}

fn turn(rotation: vec4f, by: vec3f) -> vec4f {
  return normalize(rotation + 0.5 * multiply(vec4f(by, 0.0), rotation));
}

// Reads what stays the same during a substep, since every contact needs it a few times.
fn weighBody(body: u32) {
  inverseMass = bodies[body].inverseMass;
  let own = bodies[body].inverseInertia;
  for (var axis = 0u; axis < 3u; axis++) {
    var along = vec3f(0.0);
    along[axis] = 1.0;
    inverseInertia[axis] = rotate(orientation, own * unrotate(orientation, along));
  }
}

fn applyInverseInertia(torque: vec3f) -> vec3f {
  return inverseInertia * torque;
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

// For wheels: the gentler one of the slopes to both sides, so that a road is flat up to its edge. If
// both are steep it is the edge itself, and they roll over one that is low.
fn roadNormal(point: vec3f, height: f32, canClimb: bool) -> vec3f {
  var rise = vec2f(0.0);
  for (var axis = 0u; axis < 2u; axis++) {
    var step = vec3f(0.0);
    step[axis * 2u] = 1.0;
    let ahead = groundAt(point + step, true) - height;
    let behind = height - groundAt(point - step, true);
    rise[axis] = select(0.0, sign(ahead) * min(abs(ahead), abs(behind)), ahead * behind > 0.0);
  }
  if (canClimb && length(rise) > STEP_SLOPE) {
    rise = vec2f(0.0);
  }
  return normalize(vec3f(-rise.x, 1.0, -rise.y));
}

// Stops one point of a part at a surface that does not move, with friction.
fn stopAt(part: u32, point: vec3f, normal: vec3f, depth: f32) {
  if (depth <= 0.0) {
    return;
  }
  let arm = point - center;
  let partCenter = colliders[part].center;
  let surface = beltVelocity(attachments[part].belt, colliders[part].rotation, -normal);
  let moving = velocity + cross(spin, arm) + partVelocity[part] +
    cross(partSpin[part], point - partCenter) + surface;

  let across = cross(arm, normal);
  let give = inverseMass + dot(across, applyInverseInertia(across));
  let share = select(PUSH_OUT, min(params.timeStep / EASE_SECONDS, PUSH_OUT), attachments[part].rolls == 1u);
  let wanted = min(depth * share, MAX_PUSH_OUT);
  let push = max(wanted - dot(moving, normal), 0.0) / give;
  var impulse = normal * push;

  let along = moving - normal * dot(moving, normal);
  let speed = length(along);
  if (speed > 1e-7) {
    let direction = along / speed;
    let lever = cross(arm, direction);
    let giveAlong = inverseMass + dot(lever, applyInverseInertia(lever));
    impulse -= direction * min(speed / giveAlong, GROUND_FRICTION * push);
  }
  velocity += impulse * inverseMass;
  spin += applyInverseInertia(cross(arm, impulse));
  forces[part] += impulse;
  torques[part] += cross(point - partCenter, impulse);
}

// The solid ground below the grains, and the walls of the tank.
fn standOnGround(part: u32) {
  // Wheels on springs do that by themselves, unless the machine lies on its side.
  if (isSprung(part) && up.y > 0.5) {
    return;
  }
  let middle = colliders[part].center;
  // Soil carries wheels in its own way, so here they only touch what is firm.
  let digs = attachments[part].digs > 0.0 || attachments[part].rolls == 1u;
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
        if (attachments[part].rolls == 1u) {
          normal = roadNormal(point, height, height - point.y < CLIMBS * extent.y);
        } else {
          normal = groundNormal(point, digs);
        }
        depth = (height - point.y) * normal.y;
      } else {
        let axis = ((surface - 1u) / 2u) * 2u;
        let isLow = (surface & 1u) == 1u;
        normal[axis] = select(-1.0, 1.0, isLow);
        depth = select(point[axis] - size[axis], -point[axis], isLow);
      }
      stopAt(part, point, normal, depth);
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
      attachments[i].climb = vec4f(0.0);
      attachments[i].rim = vec4f(0.0);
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

fn readBody(body: u32) {
  orientation = bodies[body].rotation;
  center = bodies[body].position + rotate(orientation, bodies[body].centerOfMass);
  velocity = bodies[body].velocity;
  spin = bodies[body].spin;
  weighBody(body);
}

fn moveBody(body: u32) {
  var force = bodies[body].push;
  var torque = bodies[body].twist;
  for (var n = 0u; n < partCount; n++) {
    let i = parts[n];
    force += forces[i];
    torque += torques[i] + cross(colliders[i].center - center, forces[i]);
    advancePart(i);
  }
  velocity += force * inverseMass + params.gravity;
  spin += applyInverseInertia(torque);

  standOnSoil();
  for (var round = 0; round < CONTACT_ROUNDS; round++) {
    for (var n = 0u; n < partCount; n++) {
      let i = parts[n];
      standOnGround(i);
    }
  }
  velocity *= min(1.0, MAX_BODY_SPEED / max(length(velocity), 1e-9));
  spin *= min(1.0, MAX_BODY_SPIN / max(length(spin), 1e-9));

  center += velocity;
  orientation = turn(orientation, spin);
  let position = center - rotate(orientation, bodies[body].centerOfMass);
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

// Bodies do not touch each other here, so each has its own workgroup. Finding what it stands on is work for
// all of its invocations. The first one does the rest, since every contact depends on those before.
@compute @workgroup_size(WORKERS)
fn main(@builtin(workgroup_id) id: vec3u, @builtin(local_invocation_index) invocation: u32) {
  let body = id.x;
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
    if (attachments[i].body == body + 1u) {
      parts[partCount] = i;
      partCount++;
    }
  }
  let isFree = bodies[body].inverseMass > 0.0 && isBodyCovered(bodies[body].position);
  if (isFree) {
    readBody(body);
    prepareContacts(body, invocation);
  }
  // The others still read what the first one changes.
  storageBarrier();
  workgroupBarrier();
  if (invocation == 0u) {
    updateBody(body, isFree);
  }
  workgroupBarrier();
  if (isFree) {
    keepContacts(body, invocation);
  }
}

fn updateBody(body: u32, isFree: bool) {
  // The first one also measures the solids that belong to no body.
  let loose = select(body + 1u, 0u, body == 0u);
  for (var i = 0u; i < MAX_COLLIDERS; i++) {
    let owner = attachments[i].body;
    if (attachments[i].measured == 1u && (owner == body + 1u || owner == loose)) {
      forces[i] = takeForce(i);
      torques[i] = takeTorque(i) * colliders[i].radius;
    }
  }
  if (isFree) {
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
`,ol=`// Step 3 of 4: loose solids react to the grains, fall, turn and bounce off the tank.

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
`,sl=`// Step 1 of 4: every particle adds its mass, momentum and internal forces to nearby grid nodes.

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
`,cl=`// What the grains did to each loose solid during a substep, in fixed point.\r
//\r
// Torque is divided by the solid's radius, so it stays in the same range as the force.\r
const REACTION_SCALE = 16384.0;\r
\r
struct Reaction {\r
  force: array<atomic<i32>, 3>,\r
  torque: array<atomic<i32>, 3>,\r
}\r
`,ll=`// Hands what the grains did to the solids of the water engine over to that engine, which moves them.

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
`,ul=`// Sleep, part 2: blocks next to a restless one stay awake, and those around them keep pushing.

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
`,dl=`// Wheels on springs. Each one is a mass of its own that slides up and down on the machine and turns freely.
// Sideways it is one with the machine. The spring carries the machine, the engine and the brakes turn the
// wheel, and the ground acts on the wheel and not on the machine. All the rest comes from that: wheels that
// spin or lock, a nose that dives, leaning out of bends and jumps.

// Resistance of a tyre on firm ground, as a share of the load.
const ROLLING = 0.015;
// A tyre gives way before it slides. At the limit of its grip it slips by so many m/s, and by this share of
// the speed at which it turns. Stiffer wheels would lock each other in a tight bend.
const CREEP = 0.03;
const SLIP = 0.1;
// However hard the soil sticks together, rubber slides over it at this share of the load.
const BEST_GRIP = 1.1;
const NO_LIMIT = 1e9;
// As shares of the radius of a wheel: a step that is higher than this is a wall.
const HIGHEST_STEP = 0.6;
// Cells above firm ground from which a wheel is told not to move further than down to it.
const CLOSE = 0.05;

var<private> up: vec3f;

struct Wheel {
  // From the centre of mass to where it is mounted.
  arm: vec3f,
  part: u32,
  // How the machine turns when the spring pushes it.
  lever: vec3f,
  axle: u32,
  // How much faster wheel and machine move apart for each unit of momentum between them.
  give: f32,
  mass: f32,
  load: f32,
  rate: f32,
  damping: f32,
  // Most momentum per substep that the brakes and the tyre hold back.
  brakes: f32,
  droop: f32,
  bump: f32,
  // Like the fields of an attachment.
  rise: f32,
  climb: f32,
  rim: f32,
  held: f32,
  sprung: f32,
}

// Of this body.
var<workgroup> wheels: array<Wheel, MAX_WHEELS>;
var<private> wheelCount: u32;

fn isSprung(part: u32) -> bool {
  return attachments[part].isSprung == 1u;
}

// Once per substep, before the ground: gravity and the engine.
fn mountWheel(index: u32, part: u32, axle: u32) {
  let along = vec3f(attachments[part].axles[axle], 0.0, 0.0);
  var wheel = Wheel();
  wheel.part = part;
  wheel.axle = axle;
  wheel.arm = colliders[part].center + rotate(colliders[part].rotation, along) - center;
  wheel.lever = applyInverseInertia(cross(wheel.arm, up));
  wheel.mass = attachments[part].wheelMass;
  wheel.give = 1.0 / wheel.mass + giveAlong(wheel.arm, up);
  wheel.load = attachments[part].springLoad[axle];
  wheel.rate = attachments[part].springRate[axle];
  wheel.damping = attachments[part].damping[axle];
  wheel.brakes = attachments[part].brakes[axle] + ROLLING * wheel.load;
  wheel.droop = attachments[part].droop;
  wheel.bump = attachments[part].bump;
  wheel.rise = attachments[part].rise[axle];
  wheel.climb = attachments[part].climb[axle] + dot(params.gravity, up);
  wheel.held = attachments[part].held[axle];
  wheel.sprung = attachments[part].sprung[axle];

  let speed = attachments[part].rim[axle];
  let force = attachments[part].drive[axle];
  let isTooFast = speed * sign(force) > attachments[part].topSpeed;
  let share = min(attachments[part].fullSpeed / max(abs(speed), 1e-9), 1.0);
  wheel.rim = speed + (select(force * share, 0.0, isTooFast) + wheel.held) / wheel.mass;
  wheels[index] = wheel;
}

fn mountSpeed(index: u32) -> f32 {
  return dot(velocity + cross(spin, wheels[index].arm), up);
}

// Pushes a wheel and the machine apart along the spring.
fn pushSpring(index: u32, impulse: f32) {
  velocity += up * (impulse * inverseMass);
  spin += wheels[index].lever * impulse;
  wheels[index].climb -= impulse / wheels[index].mass;
}

// Without the way it turns.
fn wheelVelocity(touch: Touch) -> vec3f {
  let carried = velocity + cross(spin, touch.arm);
  return carried + up * (wheels[touch.wheel - 1u].climb - dot(carried, up));
}

fn pushWheel(touch: Touch, impulse: vec3f) {
  let index = touch.wheel - 1u;
  let along = dot(impulse, up);
  let sideways = impulse - along * up;
  velocity += sideways * inverseMass;
  spin += applyInverseInertia(cross(touch.arm, sideways));
  wheels[index].climb += along / wheels[index].mass;
  // The ground pushes through the axle, and only friction turns the wheel.
  wheels[index].rim += dot(impulse, touch.belt) / wheels[index].mass;
}

fn giveOfWheel(touch: Touch, direction: vec3f) -> f32 {
  let along = dot(direction, up);
  let sideways = direction - along * up;
  let turning = dot(direction, touch.belt);
  let lever = cross(touch.arm, sideways);
  return (along * along + turning * turning) / attachments[touch.part].wheelMass +
    dot(sideways, sideways) * inverseMass + dot(lever, applyInverseInertia(lever));
}

// Cells per substep that a wheel slips at the limit of its grip.
fn creepOf(touch: Touch) -> f32 {
  return CREEP * params.timeStep / params.cellSize + SLIP * abs(wheels[touch.wheel - 1u].rim);
}

// Firm ground under a place of a wheel, if there is any above the soil.
fn standOnRoad(touch: ptr<function, Touch>, point: vec3f, outward: vec3f) -> bool {
  let part = (*touch).part;
  let height = groundAt(point, true);
  let depth = height - point.y;
  if (depth < -CLOSE) {
    return false;
  }
  let radius = colliders[part].extent.y;
  let isWall = depth > HIGHEST_STEP * radius;
  let across = rotate(colliders[part].rotation, -outward);
  (*touch).normal = select(across, roadNormal(point, height, false), isWall);
  (*touch).limit = NO_LIMIT;
  (*touch).slope = attachments[part].friction;
  (*touch).rebound = select(min(depth * params.timeStep / EASE_SECONDS, MAX_PUSH_OUT), depth, depth < 0.0);
  return true;
}

// What the springs gave in the last substep.
fn driveWheels() {
  for (var i = 0u; i < wheelCount; i++) {
    pushSpring(i, wheels[i].sprung);
  }
}

// The springs and the brakes. They take turns with the ground until all of them agree: what a spring gives
// depends on how the wheel moves in this substep, and that on what the ground gives.
fn holdWheels() {
  for (var i = 0u; i < wheelCount; i++) {
    let wheel = wheels[i];
    let held = clamp(wheel.held - wheel.rim * wheel.mass, -wheel.brakes, wheel.brakes);
    wheels[i].rim += (held - wheel.held) / wheel.mass;
    wheels[i].held = held;

    let moving = wheel.climb - mountSpeed(i);
    let wanted = wheel.load + wheel.rate * (wheel.rise + moving) + wheel.damping * moving;
    let stiffness = (wheel.rate + wheel.damping) * wheel.give;
    let sprung = max(wheel.sprung + (wanted - wheel.sprung) / (1.0 + stiffness), 0.0);
    pushSpring(i, sprung - wheel.sprung);
    wheels[i].sprung = sprung;

    // The ends of the spring.
    let next = wheel.rise + wheels[i].climb - mountSpeed(i);
    let over = next - clamp(next, -wheel.droop, wheel.bump);
    if (over != 0.0) {
      pushSpring(i, over / wheel.give);
    }
  }
}

// Moves them, and keeps them for the next substep.
fn releaseWheels() {
  for (var i = 0u; i < wheelCount; i++) {
    let wheel = wheels[i];
    // What makes a wheel turn faster turns the machine the other way. In the air, the throttle lifts the nose
    // and the brakes lower it.
    let faster = wheel.rim - attachments[wheel.part].rim[wheel.axle];
    let axis = rotate(colliders[wheel.part].rotation, vec3f(0.0, 0.0, 1.0));
    spin += applyInverseInertia(axis * (wheel.mass * colliders[wheel.part].extent.y * faster));
    let next = wheel.rise + wheel.climb - mountSpeed(i);
    attachments[wheel.part].rise[wheel.axle] = clamp(next, -wheel.droop, wheel.bump);
    attachments[wheel.part].climb[wheel.axle] = wheel.climb;
    attachments[wheel.part].rim[wheel.axle] = wheel.rim;
    attachments[wheel.part].held[wheel.axle] = wheel.held;
    attachments[wheel.part].sprung[wheel.axle] = wheel.sprung;
  }
}
`,eu=`// Wheels and tracks on soil, after Terzaghi's formula for the load that soil can bear and Coulomb's for
// how well it holds sideways. Below that load they stand as on rock. Above it they sink, until enough of
// them touches the ground or they are deep enough.

// Points along the flat part of a track, and angles from the lowest point of a wheel or a round end.
const TRACK_POINTS = 8u;
const WHEEL_POINTS = 7u;
const WHEEL_ANGLE = 0.26;
const END_POINTS = 2u;
// Cells. A shorter flat part is that of a drum.
const SHORTEST_TRACK = 0.5;
const END_ANGLE = 0.4;
const SOIL_ROUNDS = 4u;
// Cells above the soil that still count as touching it, since its surface is only known once per frame.
const TOUCHING = 0.2;

// A place of a wheel or a track that touches the ground.
struct Touch {
  // From the centre of mass.
  arm: vec3f,
  part: u32,
  // Out of the ground.
  normal: vec3f,
  // Index of the wheel plus 1 if that is on a spring.
  wheel: u32,
  // Speed of the wheel or the belt over the ground if it does not slip, backwards. 1 for wheels on springs.
  belt: vec3f,
  // Most momentum per substep that the soil can give, or 0 without contact.
  limit: f32,
  // What it gives: sideways, and out of the ground.
  drag: vec3f,
  push: f32,
  // Most that it gives sideways: the part that is cohesion, and for every bit of \`push\`.
  hold: f32,
  slope: f32,
  // What it gives sideways on top of that, from the soil that the tread has to push away.
  bite: f32,
  // The same for each unit that presses down, since that presses the soil between the lugs together.
  grab: f32,
  // Speed at which it is pushed out of the ground.
  rebound: f32,
  // How much faster it gets along the normal for each unit of momentum.
  give: f32,
}

// Shared memory, because the solver goes through them many times.
var<workgroup> touches: array<Touch, MAX_CONTACTS>;
// Those that touch the ground in this substep.
var<private> touching: array<u32, MAX_CONTACTS>;
var<private> touchingCount: u32;

struct Soil {
  // Cells, or 0 for none.
  // Before a machine came, and now that it has pressed it down.
  height: f32,
  surface: f32,
  packed: f32,
  look: u32,
}

fn soilAt(place: vec2f) -> Soil {
  let last = vec2f(params.worldSize.xz) - 1.0;
  let p = clamp(place - 0.5, vec2f(0.0), last);
  let low = vec2u(p);
  let f = p - vec2f(low);
  var height = 0.0;
  var surface = 0.0;
  var packed = 0.0;
  var share = 0.0;
  for (var i = 0u; i < 4u; i++) {
    let side = vec2u(i & 1u, i >> 1u);
    let index = columnIndex(min(low + side, vec2u(last)));
    let weights = select(1.0 - f, f, side == vec2u(1u));
    let weight = weights.x * weights.y;
    if (footings[index].height > 0.0) {
      height += weight * footings[index].height;
      surface += weight * min(footings[index].height, footings[index].pressed);
      packed += weight * footings[index].packed;
      share += weight;
    }
  }
  if (share < 0.05) {
    return Soil(0.0, 0.0, 0.0, 0u);
  }
  return Soil(height / share, surface / share, packed / share, footings[columnIndex(vec2u(round(p)))].soil);
}

// How hard damp grains stick together, like tensionLimit in grid-to-particles.wgsl.
fn cohesionOf(kind: u32, wetness: f32) -> f32 {
  let damp = mix(materials[kind].cohesion, materials[kind].dampCohesion, smoothstep(0.0, 0.3, wetness));
  return damp * (1.0 - 0.85 * smoothstep(0.6, 1.0, wetness));
}

// How many places of a part can touch the ground.
fn pointCount(part: u32) -> u32 {
  if (attachments[part].axleCount > 0u) {
    return attachments[part].axleCount * 2u * WHEEL_POINTS;
  }
  let flat = colliders[part].extent.x - colliders[part].extent.y;
  return select(2u * (TRACK_POINTS + 2u * END_POINTS), 2u * WHEEL_POINTS, flat < SHORTEST_TRACK);
}

struct Place {
  // Along the part, and the angle from its lowest point.
  along: f32,
  angle: f32,
  // Length of the piece that it stands for.
  length: f32,
}

// The nth place seen from the side. A wheel has them on an arc, and a track below its flat part and on
// its round ends.
fn placeOf(part: u32, n: u32) -> Place {
  let extent = colliders[part].extent;
  let flat = extent.x - extent.y;
  let axles = attachments[part].axleCount;
  if (axles > 0u || flat < SHORTEST_TRACK) {
    let angle = (f32(n % WHEEL_POINTS) - f32(WHEEL_POINTS / 2u)) * WHEEL_ANGLE;
    let along = select(0.0, attachments[part].axles[(n / WHEEL_POINTS) & 3u], axles > 0u);
    return Place(along, angle, WHEEL_ANGLE * extent.y);
  }
  if (n < TRACK_POINTS) {
    let gap = 2.0 * flat / f32(TRACK_POINTS);
    return Place((f32(n) + 0.5) * gap - flat, 0.0, gap);
  }
  let side = select(-1.0, 1.0, (n & 1u) == 0u);
  return Place(side * flat, side * f32((n - TRACK_POINTS) / 2u + 1u) * END_ANGLE, END_ANGLE * extent.y);
}

// Which way the nth place of a part runs over the ground, seen from the part.
fn steered(part: u32, n: u32, outward: vec3f) -> vec3f {
  let speed = select(attachments[part].belt, 1.0, isSprung(part));
  let belt = beltVelocity(speed, vec4f(0.0, 0.0, 0.0, 1.0), outward);
  let isWheel = attachments[part].axleCount > 0u;
  let angle = select(0.0, attachments[part].steering[(n / WHEEL_POINTS) & 3u], isWheel);
  return vec3f(belt.x * cos(angle), belt.y, belt.z - belt.x * sin(angle));
}

// Share of the load on the tread that is still there where the soil gives way in front of a lug.
const LOAD_BEHIND = 0.4;

// What the soil between the lugs of a tread holds on top of friction: as much as a wall that is pushed into it
// (Rankine's passive pressure). x is for each cell across, from the weight of the soil and from how it sticks
// together, and y is for each unit of load on it. \`depth\` is that of the tips.
fn biteOf(part: u32, kind: u32, cohesion: f32, depth: f32, along: f32) -> vec2f {
  let engaged = min(attachments[part].lugs, depth);
  if (engaged <= 0.0) {
    return vec2f(0.0);
  }
  let slope = materials[kind].slope;
  let root = sqrt(1.0 + slope * slope) + slope;
  let pressure = root * root * materials[kind].weight * (depth - 0.5 * engaged) + 2.0 * cohesion * root;
  let lugs = engaged / attachments[part].lugGap;
  return vec2f(pressure * along, LOAD_BEHIND * root * root) * lugs;
}

fn findContact(part: u32, n: u32, slot: u32, firstWheel: u32) {
  let extent = colliders[part].extent;
  let place = placeOf(part, n / 2u);
  let across = (f32(n & 1u) - 0.5) * extent.z;
  let outward = vec3f(sin(place.angle), -cos(place.angle), 0.0);
  let local = vec3f(place.along, 0.0, across) + extent.y * outward;
  let onSpring = isSprung(part);
  let axle = ((n / 2u) / WHEEL_POINTS) & 3u;
  let rise = select(0.0, attachments[part].rise[axle], onSpring);
  let point = colliders[part].center + rotate(colliders[part].rotation, local + vec3f(0.0, rise, 0.0));
  var touch = Touch();
  touch.part = part;
  touch.wheel = select(0u, firstWheel + axle + 1u, onSpring);
  touch.arm = point - center;
  touch.belt = rotate(colliders[part].rotation, steered(part, n / 2u, outward));
  // Starting from the last substep, a few rounds are enough for many contacts.
  touch.push = contacts[slot].push;
  touch.drag = contacts[slot].drag;
  if (!(onSpring && standOnRoad(&touch, point, outward))) {
    sinkIntoSoil(&touch, point, outward, place.length);
  }
  if (onSpring) {
    touch.give = giveOfWheel(touch, touch.normal);
  } else {
    touch.give = giveAlong(touch.arm, touch.normal);
  }
  touches[slot % MAX_CONTACTS] = touch;
}

// Soil under a place of a wheel or a track that stands for a piece of so many cells.
fn sinkIntoSoil(touch: ptr<function, Touch>, point: vec3f, outward: vec3f, along: f32) {
  let part = (*touch).part;
  let extent = colliders[part].extent;
  let soil = soilAt(point.xz);
  let depth = soil.height - point.y;
  if (soil.height == 0.0 || depth <= 0.0 || point.y > soil.surface + TOUCHING) {
    (*touch).push = 0.0;
    (*touch).drag = vec3f(0.0);
    return;
  }
  let kind = kindOf(soil.look);
  let cohesion = cohesionOf(kind, wetnessOf(soil.look));
  let factors = materials[kind].bearing;
  let firmness = min((depth + soil.packed) * params.cellSize / COMPACTION, 1.0);
  let strength = firmness * (cohesion * factors.x + factors.y * depth + factors.z * 2.0 * extent.z);
  let area = along * extent.z;
  let bite = biteOf(part, kind, cohesion, depth, along);
  (*touch).normal = -rotate(colliders[part].rotation, outward);
  (*touch).limit = strength * area;
  (*touch).hold = cohesion * area;
  (*touch).bite = bite.x * extent.z;
  (*touch).grab = bite.y;
  (*touch).slope = min(materials[kind].slope, attachments[part].friction);
  (*touch).push = min((*touch).push, strength * area);
}

fn giveAlong(arm: vec3f, direction: vec3f) -> f32 {
  let lever = cross(arm, direction);
  return inverseMass + dot(lever, applyInverseInertia(lever));
}

fn pushAt(touch: Touch, impulse: vec3f) {
  if (touch.wheel > 0u) {
    pushWheel(touch, impulse);
    return;
  }
  velocity += impulse * inverseMass;
  spin += applyInverseInertia(cross(touch.arm, impulse));
}

fn solveContact(slot: u32) {
  let touch = touches[slot];
  let normal = touch.normal;
  let arm = touch.arm;
  let onSpring = touch.wheel > 0u;
  var own = vec3f(0.0);
  if (!onSpring) {
    let onPart = arm + center - colliders[touch.part].center;
    own = partVelocity[touch.part] + cross(partSpin[touch.part], onPart);
  }

  var approach = dot(velocity + cross(spin, arm) + own, normal);
  if (onSpring) {
    approach = dot(wheelVelocity(touch), normal) - touch.rebound;
  }
  let push = clamp(touch.push - approach / touch.give, 0.0, touch.limit);
  pushAt(touch, normal * (push - touch.push));

  var moving = velocity + cross(spin, arm) + own + touch.belt;
  if (onSpring) {
    moving = wheelVelocity(touch) + touch.belt * wheels[touch.wheel - 1u].rim;
  }
  let along = moving - normal * dot(moving, normal);
  let speed = length(along);
  var most = touch.slope * push + touch.hold;
  if (onSpring) {
    most = attachments[touch.part].grip * min(most, BEST_GRIP * push);
  }
  most += select(0.0, touch.bite + touch.grab * push, push > 0.0);
  var drag = touch.drag;
  if (speed > 1e-7) {
    if (onSpring) {
      let wheelGive = giveOfWheel(touch, along / speed);
      let creep = creepOf(touch) / max(most, 1e-9);
      drag = (drag - along / wheelGive) / (1.0 + creep / wheelGive);
    } else {
      drag -= along / giveAlong(arm, along / speed);
    }
  }
  drag *= min(1.0, most / max(length(drag), 1e-9));
  pushAt(touch, drag - touch.drag);
  touches[slot].push = push;
  touches[slot].drag = drag;
}

// Every invocation of a workgroup finds some of the contacts of its body, and some of its wheels.
fn prepareContacts(body: u32, invocation: u32) {
  up = rotate(orientation, vec3f(0.0, 1.0, 0.0));
  for (var n = 0u; n < partCount; n++) {
    let part = parts[n];
    if (attachments[part].rolls == 0u) {
      continue;
    }
    let firstWheel = wheelCount;
    if (isSprung(part)) {
      let axles = min(attachments[part].axleCount, MAX_WHEELS - wheelCount);
      for (var i = 0u; i < axles; i++) {
        if ((firstWheel + i) % WORKERS == invocation) {
          mountWheel(firstWheel + i, part, i);
        }
      }
      wheelCount += axles;
    }
    let count = min(pointCount(part), MAX_CONTACTS - contactCount);
    // The first one of them that is for this invocation.
    let first = (invocation + WORKERS - contactCount % WORKERS) % WORKERS;
    for (var i = first; i < count; i += WORKERS) {
      findContact(part, i, body * MAX_CONTACTS + contactCount + i, firstWheel);
    }
    contactCount += count;
  }
}

// For the next substep.
fn keepContacts(body: u32, invocation: u32) {
  for (var i = invocation; i < contactCount; i += WORKERS) {
    contacts[body * MAX_CONTACTS + i] = Contact(touches[i].drag, touches[i].push);
  }
}

fn standOnSoil() {
  // Most of the places are in the air.
  for (var i = 0u; i < contactCount; i++) {
    if (touches[i].limit > 0.0) {
      touching[touchingCount] = i;
      touchingCount++;
    }
  }
  driveWheels();
  // The first round only repeats what the soil gave before.
  for (var i = 0u; i < touchingCount; i++) {
    let touch = touches[touching[i]];
    pushAt(touch, touch.normal * touch.push + touch.drag);
  }
  for (var round = 0u; round < SOIL_ROUNDS; round++) {
    holdWheels();
    for (var i = 0u; i < touchingCount; i++) {
      solveContact(touching[i]);
    }
  }
  holdWheels();
  releaseWheels();
  for (var i = 0u; i < touchingCount; i++) {
    let touch = touches[touching[i]];
    let impulse = touch.normal * touch.push + touch.drag;
    forces[touch.part] += impulse;
    torques[touch.part] += cross(touch.arm + center - colliders[touch.part].center, impulse);
  }
}
`,tu=`// Reading what the grains did to a solid also empties it for the next substep.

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
`,nu=`// Blocks between a stored block and the nearest side of a window that starts at \`origin\`, or -1 when
// the window does not cover the block of the tank that is stored there now.
fn blocksToEdge(stored: vec3u, origin: vec3u) -> i32 {
  let block = vec3i(cellStoredAt(stored * BLOCK_SIZE) / BLOCK_SIZE);
  let place = block.xz - vec2i(origin.xz / BLOCK_SIZE);
  let toEdge = min(place, vec2i(params.blockCount.xz) - 1 - place);
  return max(min(toEdge.x, toEdge.y), -1);
}
`,ru=`// Step 2 of 4: turn accumulated momentum into velocity, then apply gravity, stirring and solids.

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
// How much the sides of a wheel look along its axle.
const BESIDE_WHEEL = 0.7;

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

// The tread of a wheel takes what is between its lugs along, where a smooth one would slide over it.
const LUG_HOLD = 1.5;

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
    var friction = select(params.colliderFriction, ownFriction, ownFriction > 0.0);
    if (attachments[i].lugs > 0.0) {
      friction *= LUG_HOLD;
    }
    let grip = min(friction * -approach / max(length(along), 1e-9), 1.0);
    let push = -surface.normal * approach - along * grip;
    result += push;
    if (collider.inverseMass > 0.0 || attachments[i].measured == 1u) {
      // A tool that digs is thinner than the grid allows, so the ground below hardly holds it up.
      var felt = select(1.0, 1.0 - attachments[i].digs, surface.normal.y < BELOW);
      // Below and in front of wheels, stand-on-soil.wgsl knows better than these soft grains.
      let sideways = dot(surface.normal, rotate(collider.rotation, vec3f(0.0, 0.0, 1.0)));
      felt = select(felt, 0.0, attachments[i].rolls == 1u && abs(sideways) < BESIDE_WHEEL);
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
`,iu={nothing:0,itself:65535},au=16,ou=16,su=24,cu=16384,lu=.02,uu=4,du=.5,ed=.4,td=.02,nd=0x80000000,rd=268435456,id=0xfffffff,ad=.08,od=.3,sd=64,cd=2,ld=15360,ud=class{device;config;particleBuffer;paramsBuffer;materialBuffer;groundBuffer;colliders;colliderBuffer;packed;hasGround;constantsWgsl;cellCount;blockTotal;materials;#e=new S(O);#t=[];#n;#r;#i;#a;#o;#s;#c=!0;#l;#u;land;#d;#f;#p;#m=null;#h;#g;#_=[0,0,0];#v=!1;#y=[0,0,0];#b=0;#x=[0,0];#S=!0;#C=[];#w=0;#T=0;#E=0;#D=[0,0,0];#O=[];#k=1;constructor(e,t,n){this.device=e,this.config=t;let{gridSize:r,maxParticles:a,cellSize:o,timeStep:s}=t,{shared:c,land:l}=n;if(l&&!c)throw new i(`invalid-option`,`Living ground needs water`);this.materials=n.materials,this.packed=n.packParticles??!0,this.hasGround=n.ground!==void 0||l!==void 0,this.#o=n.sleep??!0,this.#l=n.sortEvery??12,l&&this.#l<1&&(this.#l=12),this.cellCount=r[0]*r[1]*r[2],this.#i=r.map(e=>Math.ceil(e/4));let u=this.#i[0]*this.#i[1]*this.#i[2];this.blockTotal=u,this.#h=n.ground,this.#g=new Float32Array(r[0]*r[2]*2);let{STORAGE:d,UNIFORM:f,COPY_DST:p,COPY_SRC:m}=GPUBufferUsage,h=(t,n,r)=>{let i=e.createBuffer({label:t,size:n,usage:r});return this.#t.push(i),i};this.particleBuffer=h(`grains`,a*ie(this.packed),d|p|m);let g=this.cellCount,_=h(`grain accumulator`,g*au,d),v=h(`grain grid`,g*ou,d|p),y=h(`moisture`,g*4,d);this.paramsBuffer=h(`grain params`,O.size,f|p),this.#d=h(`next grain params`,O.size,m|p),this.materialBuffer=h(`materials`,re.size*8,f|p),this.groundBuffer=h(`ground`,r[0]*r[2]*8,d|p),this.#n=h(`restlessness`,u*4,d|p),this.#r=h(`block states`,u*4,d|p|m),e.queue.writeBuffer(this.#r,0,new Uint32Array(u).fill(cd));let b=c?40:64;this.colliders=new da(e,t,b),this.colliderBuffer=this.colliders.buffer;let{attachmentBuffer:x,bodyBuffer:S}=this.colliders.bodies,C=h(`grain reactions`,64*su,d);this.#a=Math.max(Math.round(ed/(s*uu)),2);let w=n.dryingTime??60,T=Math.max(n.seepage??.003,1e-6),E=n.stepsPerWaterStep??1;this.#e.set(0,{gridSize:r,worldSize:t.worldSize,stiffness:t.stiffness,timeStep:s,cellSize:o,isLooped:+!!t.isLooped,isFloorRough:n.floor===`smooth`?0:1,colliderFriction:n.colliderFriction??.5,blockCount:this.#i,sleepSpeed:(n.sleepSpeed??td)*s/o,settling:1-Math.exp(-s/ad),sleepDelay:this.#a,drying:Number.isFinite(w)?1-Math.exp(-s/Math.max(w,.01)):0,drag:9.81/T*s,erosionSpeed:(n.erosionSpeed??.25)*s*E/o}),this.#j(),this.#M(),this.constantsWgsl=[`const PARTICLES_PER_CELL = 4.0;`,`const SHEAR_SHARE = ${rt};`,`const BLOCK_SIZE = 4u;
`,`const TOUCHED = 0x${nd.toString(16)}u;`,`const ENTERING = 0x${rd.toString(16)}u;`,`const RESTLESS = 0x${id.toString(16)}u;`,`const WINDOWED = ${t.isWindowed};`,`const LIVING = ${l!==void 0};`,`const BODY_GROUND = ${+!!l}u;
`].join(`
`),this.#s=this.#o&&(n.activeLists??!0)?new dr(e,{params:this.paramsBuffer,particles:this.particleBuffer,blockStates:this.#r,packed:this.packed,maxParticles:a,blocks:u,constants:this.constantsWgsl}):null,this.land=l&&c?new nc(e,t,l,{params:this.paramsBuffer,particles:this.particleBuffer,materials:this.materialBuffer,colliders:this.colliderBuffer,restlessness:this.#n,grid:v,waterGrid:c.gridBuffer,ground:this.groundBuffer,packed:this.packed,capacity:a,constants:this.constantsWgsl,seabed:n.seabed??null}):null,this.#f=new co(e,t,{params:this.paramsBuffer,particles:this.particleBuffer,grid:v,ground:this.groundBuffer,materials:this.materialBuffer,bodies:S,attachments:x,colliders:this.colliderBuffer,packed:this.packed,constants:this.constantsWgsl}),l&&(this.#w=a);let D=+!!this.#s,k=this.#s?null:h(`no list`,32,d),ee=this.#s?.blockList??k,te=this.#s?.particleList??k,ne=this.#s?.listing??k,A=[this.constantsWgsl,H],j=[z,q],{paramsBuffer:N,particleBuffer:P,colliderBuffer:I,groundBuffer:R,materialBuffer:V}=this;this.#p={particlesToGrid:U(e,`grains to grid`,[...A,L(this.packed),F,il,lc,sl],[N,P,_,this.#r,V,te],{usesList:D,usesBox:+(this.#l>0)}),updateGrid:U(e,`update grain grid`,[...A,...j,se,uc,lc,cl,ru],[N,_,v,I,C,this.#r,R,x,ee],{usesList:D}),moveColliders:U(e,`move colliders`,[...A,...j,ae,cl,tu,ol],[N,I,C],{ownSlots:b}),moveBodies:U(e,`move bodies`,[...A,...j,se,B,uc,cl,tu,F,so,al,dl,eu],[N,I,C,x,S,this.land?.cover??R,R,this.#f.buffer,this.#f.contacts,V]),coupling:c?function(e,t,n,r){let{base:i,params:a,grid:o,moisture:s,blockStates:c,restlessness:l,ground:u}=r,{activeBlocks:d,roles:f,colliders:p,bodies:m,turn:h,reactions:g,attachments:_,timeStep:v}=r,y=`const FIRST_BORROWED = 40u;
`,b=r=>U(e,`couple water`,[...i,el],[a,t.gridBuffer,o,s,c,l,u,d],{steps:n,isLast:r});return{borrowColliders:U(e,`borrow colliders`,[t.colliderWgsl,oe,B,y,`const ROLE_SAME = ${iu.itself}u;
`,dc],[t.colliderBuffer,f,p,m,h,a],{steps:n}),coupleAwake:b(0),coupleAll:b(1),returnReactions:U(e,`return reactions`,[`const MAX_COLLIDERS = 24;
`,t.reactionWgsl,y,`const GRAIN_REACTION_SCALE = ${cu}.0;
`,M.wgsl,ll],[g,t.reactionBuffer,_],{steps:n,loadShare:Math.min(v/du,1)})}}(e,c,E,{base:A,params:N,grid:v,moisture:y,blockStates:this.#r,restlessness:this.#n,ground:R,activeBlocks:ee,roles:this.#m=h(`roles`,96,d|p),colliders:I,bodies:S,turn:h(`turn`,4,d),reactions:C,attachments:x,timeStep:s}):null,gridToParticles:U(e,`grid to grains`,[...A,...j,L(this.packed,!0),F,il,rl],[N,P,v,I,this.#r,R,y,V,this.#n,te],{usesList:D}),disturbBlocks:U(e,`disturb blocks`,[...A,...j,se,nl],[N,this.#n,I,x,v]),sleepBlocks:U(e,`sleep blocks`,[...A,nu,ur,ul],[N,this.#n,this.#r,ne]),enterBlocks:U(e,`enter blocks`,[...A,nu,tl],[N,this.#n,v,y])},this.#u=this.#l>0?new ai(e,{params:N,particles:P,packed:this.packed,blocks:u,constants:this.constantsWgsl}):null,this.wake()}get particleCount(){return this.#w}get room(){return this.config.maxParticles-this.#w}get origin(){return this.#_}moveWindow(e){if(e.every((e,t)=>e===this.#_[t]))return;let t=this.#v?null:this.#_;t&&(this.#y=t),this.#_=e,this.#v=!0,this.#e.set(0,{windowOrigin:e,...t&&{previousOrigin:t}}),this.#M(t??void 0)}setFocus(e,t){this.land&&(this.land.update(e,t),Math.hypot(e[0]-this.#x[0],e[1]-this.#x[1])<4*this.config.cellSize||(this.#x=e,this.#S=!0))}setBorrowedShift(e){this.#e.set(0,{borrowedShift:e})}get blockStates(){return this.#r}addSeeds(e,t){this.addParticles({positions:e.positions,material:e.materials,wetness:e.wetness,strain:t})}addParticles(e){let{positions:t,material:n,wetness:r=0,velocity:i=[0,0,0],strain:a}=e,o=Math.min(t.length/3,this.room);if(o===0)return;let{tankOrigin:s,cellSize:c}=this.config,l=this.#P(i),u=ne(this.packed),d=u.offsets,f=(e,t)=>A(u,o,e,t),p=new Float32Array(o*ie(this.packed)/4),m=new Uint32Array(p.buffer),{offsets:h}=k,g=new Set;for(let e=0;e<o;e++){let i=0,o=1;for(let n=0;n<3;n++){let r=(t[e*3+n]-s[n])/c;p[f(e,n)]=r,p[f(e,d.velocity+n)]=l[n],p[f(e,d.strain+n)]=a?.[e*3+n]??0;let u=this.#i[n],m=Math.ceil(this.config.worldSize[n]/4)-1,h=Math.min(Math.max(Math.floor(r/4),0),m)%u;i+=o*h,o*=u}g.size<=sd&&g.add(i),p[f(e,d.wetness)]=typeof r==`number`?r:r[e];let u=(typeof n==`number`?n:n[e])|this.#N()<<4;this.packed?(m[f(e,d.density)]=ld<<16,m[f(e,3)]=u|-65536):(p[f(e,d.density)]=1,p[f(e,h.bond/4)]=1,m[f(e,h.kind/4)]=u)}let{rows:_,rowWords:v}=u;for(let e=0;e<_;e++){let t=A(u,this.config.maxParticles,this.#w,e*v),n=e*o*v;this.device.queue.writeBuffer(this.particleBuffer,t*4,p,n,o*v)}if(this.#w+=o,this.#c=!0,g.size>sd){this.wake();return}let y=new Uint32Array([this.#a]);for(let e of g)this.device.queue.writeBuffer(this.#n,e*4,y)}async readGrains(){let{config:e,device:t,particleBuffer:n,packed:r}=this,i=this.#w,a=ne(r),o=Math.max(i*a.rowWords*4,4),s=t.createBuffer({label:`grain copy`,size:o,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST}),c=t.createCommandEncoder();c.copyBufferToBuffer(n,0,s,0,o),t.queue.submit([c.finish()]),await s.mapAsync(GPUMapMode.READ);let l=new Float32Array(s.getMappedRange()),u=new Uint32Array(l.buffer),d=new Float32Array(i*3),f=new Uint8Array(i),p=r?3:k.offsets.kind/4;for(let t=0;t<i;t++){let n=t*a.rowWords;for(let r=0;r<3;r++)d[t*3+r]=l[n+r]*e.cellSize+e.tankOrigin[r];f[t]=u[n+p]&15}return s.destroy(),{positions:d,materials:f}}clear(){this.land?.reset(),this.#f.reset(),this.#S=!0,this.land||(this.#w=0),this.#k=1,this.#c=!0,this.wake()}wake(){let e=new Uint32Array(this.#n.size/4).fill(this.#a);this.device.queue.writeBuffer(this.#n,0,e)}setGravity(e){if(e.every((e,t)=>e===this.#D[t]))return;this.#D=e;let{timeStep:t,cellSize:n}=this.config;this.#e.set(0,{gravity:s(e,t**2/n)}),this.wake()}setStir(e){e?this.#e.set(0,{stirOrigin:function(e,t){let{tankOrigin:n,cellSize:r}=e;return[(t[0]-n[0])/r,(t[1]-n[1])/r,(t[2]-n[2])/r]}(this.config,e.origin),stirDirection:e.direction,stirRadius:e.radius/this.config.cellSize,stirVelocity:this.#P(e.velocity),stirStrength:1-Math.exp(-this.config.timeStep/lu)}):this.#e.set(0,{stirStrength:0})}setColliders(e,t){this.noticeColliders(e),this.colliders.update(e,t)}borrowColliders(e){if(e.length===this.#C.length&&e.every((e,t)=>e===this.#C[t])||!this.#m)return;this.#C=e,this.colliders.bodies.borrow(e);let t=e.map(e=>!e||e.waterOnly?iu.nothing:e.hollow?T.container:iu.itself);this.device.queue.writeBuffer(this.#m,0,new Uint32Array(t)),this.wake()}noticeColliders(e){e.length===this.#O.length&&e.every((e,t)=>e===this.#O[t])||(this.#O=[...e],this.wake())}step(e,t,n){if(t===0)return;this.beginFrame(e,n);let r=e.beginComputePass({label:`granular simulation`,...n?.pass(`solver`)});for(let e=0;e<t;e++)this.substep(r);r.end()}beginFrame(e,t){this.#e.set(0,{particleCount:this.#w,ownColliders:dd(this.colliders.slots),borrowedColliders:dd(this.#C)});let{land:n}=this;if(n?.prepare(this.#_),this.#v&&n&&!n.isNew?(this.#e.set(0,{windowOrigin:this.#y}),this.device.queue.writeBuffer(this.paramsBuffer,0,this.#e.data),this.#e.set(0,{windowOrigin:this.#_}),this.device.queue.writeBuffer(this.#d,0,this.#e.data),n.survey(e),e.copyBufferToBuffer(this.#d,0,this.paramsBuffer,0,O.size)):this.device.queue.writeBuffer(this.paramsBuffer,0,this.#e.data),this.#v){let t=e.beginComputePass({label:`enter blocks`});G(t,this.#p.enterBlocks,this.blockTotal),t.end(),this.#c=!0}let r=(this.#T-this.#b)*this.config.timeStep,i=this.#E++%this.#l===0||this.#v||n!==null&&(this.#S||r>od);this.#v=!1,this.#u&&this.#w>0&&i&&this.#A(e,this.#u,t),this.colliders.bodies.active&&this.#f.record(e,this.#w)}#A(e,t,n){let{land:r}=this;this.#S=!1,this.#b=this.#T,r?.survey(e),t.record(e,this.#w,n?.pass(`sort`)),r?.seed(e),this.#c=!0}substep(e,t=!0){let{coupling:n,...r}=this.#p;n&&W(e,n.borrowColliders);let i=this.#T++%uu===0&&this.#o;i&&(W(e,r.disturbBlocks,this.#n.size/4),W(e,r.sleepBlocks,this.#r.size/4));let a=this.#r.size/4;this.#s?(this.#c?this.#s.update(e,`always`):i&&this.#s.update(e,`if changed`),this.#c=!1,this.#s.runParticles(e,r.particlesToGrid),this.#s.runBlocks(e,r.updateGrid)):(this.#w>0&&W(e,r.particlesToGrid,this.#w),G(e,r.updateGrid,a)),n&&(t?G(e,n.coupleAll,a):this.#s?this.#s.runBlocks(e,n.coupleAwake):G(e,n.coupleAwake,a),W(e,n.returnReactions)),W(e,r.moveColliders),this.colliders.bodies.active&&G(e,r.moveBodies,8),this.#s?this.#s.runParticles(e,r.gridToParticles):this.#w>0&&W(e,r.gridToParticles,this.#w)}destroy(){for(let e of this.#t)e.destroy();this.#u?.destroy(),this.#s?.destroy(),this.#f.destroy(),this.land?.destroy(),this.colliders.destroy()}#j(){let e=new S(re,8);this.materials.forEach((t,n)=>{e.set(n,{...function(e,t){let{cellSize:n,timeStep:r,stiffness:i}=t,a=Math.sin(e.friction*Math.PI/180),o=Math.SQRT2*a*(5/6),s=5/3*(i*rt),c=Math.max(a/Math.sqrt(1-a*a),.1),l=t=>{let i=t/e.density*(r/n)**2;return Math.min(i/c/s,sc)},u=4*r**2/(ac*n**2),[d,f,p]=function(e){let t=Math.max(e,.1)*Math.PI/180,n=Math.exp(Math.PI*Math.tan(t))*Math.tan(Math.PI/4+t/2)**2;return[(n-1)/Math.tan(t),n,2*(n+1)*Math.tan(t)]}(e.friction),m=e.density*oc*n;return{cohesion:e.cohesion*u,dampCohesion:e.dampCohesion*u,slope:Math.tan(e.friction*Math.PI/180),weight:m*u,bearing:[d,f*m*u,.5*p*m*u],density:e.density/ac,frictionSlope:o,tension:l(e.cohesion),dampTension:l(e.dampCohesion),brittleness:e.brittleness,healing:1-Math.exp(-e.healing*r),viscosity:Math.min(e.viscosity*r/n**2,cc),springiness:e.springiness,variation:e.variation,color:rc(e.color),grainSize:e.grainSize}}(t,this.config)})}),this.device.queue.writeBuffer(this.materialBuffer,0,e.data)}#M(e){if(!this.#h||this.land)return;let{gridSize:t,cellSize:n,tankOrigin:r}=this.config,[i,,a]=this.#_,o=(n,r)=>e&&n>=e[r]&&n<e[r]+t[r];for(let e=a;e<a+t[2];e++)for(let a=i;a<i+t[0];a++){if(o(a,0)&&o(e,2))continue;let{height:i,material:s}=this.#h(r[0]+(a+.5)*n,r[2]+(e+.5)*n),c=(a%t[0]+t[0]*(e%t[2]))*2;this.#g[c]=i/n,this.#g[c+1]=s}this.device.queue.writeBuffer(this.groundBuffer,0,this.#g)}#N(){return this.#k=Math.imul(this.#k,0x41c64e6d)+12345,this.#k>>>16&4095}#P(e){return s(e,this.config.timeStep/this.config.cellSize)}},dd=e=>e.findLastIndex(e=>e!==null)+1,ef=.25,tf=.6,nf=.618034,rf=.754878,af=(e,t)=>((e*nf+t*rf)%1-.5)*tf,of=e=>typeof e==`number`?()=>e:e;function sf(e,t,n,r=0){let{wetness:i=r}=e,[a,o]=[n.width/2,n.depth/2],s=e=>Math.min(Math.max(e,0),n.height);if(`min`in e){let[n,r]=[s(e.min[1]),s(e.max[1])];return{material:t,wetness:i,min:[Math.max(e.min[0],-a),Math.max(e.min[2],-o)],max:[Math.min(e.max[0],a),Math.min(e.max[2],o)],base:()=>n,top:()=>r}}let c=of(e.base??0),l=of(e.height),{min:u=[-1/0,-1/0],max:d=[1/0,1/0]}=e.area??{};return{material:t,wetness:i,min:[Math.max(u[0],-a),Math.max(u[1],-o)],max:[Math.min(d[0],a),Math.min(d[1],o)],base:(e,t)=>s(c(e,t)),top:(e,t)=>s(l(e,t))}}var cf=({min:e,max:t},n,r)=>n>=e[0]&&n<=t[0]&&r>=e[1]&&r<=t[1];function lf(e,t,n,r){return e.some(e=>cf(e,t,r)&&n>=e.base(t,r)&&n<=e.top(t,r))}var uf=.35,df=.3,ep=.6,tp=class{materials;layers;ground;height;share;#e;#t;#n;#r=null;constructor(e,t,n){let{fill:r=df,material:a=`sand`,materials:o={},emitters:s=[]}=e;if(typeof r==`number`&&!(r>=0&&r<=1))throw new i(`invalid-option`,`fill must be between 0 and 1`);this.#t=e,this.#n=n;let c=typeof r==`number`?r>0?[{height:t.height*r}]:[]:r,l=[a,...c.map(e=>e.material??a)];for(let e of s)l.push(e.material??a);let u=new Set([...l,...Object.keys(o)]);if(u.size>8)throw new i(`invalid-option`,`At most 8 materials can be used`);this.#e=[...new Set([...u,...Object.keys(ic)])].slice(0,8),this.materials=this.#e.map(e=>function(e){let{base:t=`sand`,...n}=typeof e==`string`?{base:e}:e;if(!(t in ic))throw new i(`invalid-option`,`Unknown material "${String(t)}"`);let r=Object.entries(n).filter(([,e])=>e!==void 0),a={...ic[t],...Object.fromEntries(r)};if(!(a.density>0))throw new i(`invalid-option`,`density must be greater than 0`);if(!(a.friction>=0&&a.friction<80))throw new i(`invalid-option`,`friction must be between 0 and 80 degrees`);for(let e of[`cohesion`,`dampCohesion`,`brittleness`,`healing`,`viscosity`])if(!(a[e]>=0))throw new i(`invalid-option`,`${e} cannot be negative`);if(!(a.springiness>=0&&a.springiness<=1))throw new i(`invalid-option`,`springiness must be between 0 and 1`);if(!(a.grainSize>0))throw new i(`invalid-option`,`grainSize must be greater than 0`);return a}(o[e]??e)),this.layers=c.map(e=>{let n=this.materialIndex(e.material??a);return sf(e,n,t,this.materials[n].wetness)});let{volume:d,height:f}=function(e){let t=0,n=0;for(let{min:r,max:a,base:o,top:s}of e){let[e,c]=[a[0]-r[0],a[1]-r[1]];if(e<=0||c<=0)continue;let l=0;for(let t=0;t<48;t++)for(let a=0;a<48;a++){let u=r[0]+(t+.5)/48*e,d=r[1]+(a+.5)/48*c,[f,p]=[o(u,d),s(u,d)];if(Number.isNaN(f)||Number.isNaN(p))throw new i(`invalid-option`,`A fill height is not a number`);p<=f||(l+=p-f,n=Math.max(n,p))}t+=l/2304*e*c}return{volume:t,height:n}}(this.layers);this.height=f,this.share=d/(t.width*t.height*t.depth);let{ground:p}=e;this.ground=p?(e,t)=>{let{height:n,material:r}=p(e,t);return{height:n,material:this.materialIndex(r)}}:n.focus&&function(e,t){let{depth:n,center:r=[0,0],radius:a=1/0}=t;if(!(n>0))throw new i(`invalid-option`,`focus.depth must be greater than 0`);if(!(a>0))throw new i(`invalid-option`,`focus.radius must be greater than 0`);return(t,i)=>{let o=0,s=e.filter(e=>cf(e,t,i)).map(e=>({base:e.base(t,i),top:e.top(t,i),material:e.material})).sort((e,t)=>e.base-t.base);for(let e of s)if(!(e.top<=e.base||e.top<=o)){if(e.base>o+.001)break;o=e.top}let c=Math.hypot(t-r[0],i-r[1])/a,l=Math.min(Math.max((1-c)/uf,0),1),u=n*l*l*(3-2*l),d=Math.max(o-u,0);return{height:d,material:s.findLast(e=>e.base<d-.001&&e.top>e.base)?.material??0}}}(this.layers,n.focus)}get maxFill(){return this.#t.maxFill??ep}get materialNames(){return this.#e}materialIndex(e=this.#t.material??`sand`){let t=this.#e.indexOf(e);if(t===-1)throw new i(`invalid-option`,`Unknown material "${e}"`);return t}createSimulation(e,t,n,r={}){let{sleep:a,sleepSpeed:o,activeLists:s,sortEvery:c,packParticles:l}=this.#n,u=function(e,t,n,r){let i=1024,a=0,o=new Float32Array(i*3),s=new Uint8Array(i),c=new Float32Array(i),l=(e,t)=>(t.set(e),t),u=(e,t,n,r)=>{a===i&&(i*=2,o=l(o,new Float32Array(i*3)),s=l(s,new Uint8Array(i)),c=l(c,new Float32Array(i))),o.set([e,t,n],a*3),s[a]=r.material,c[a]=r.wetness,a++},d=()=>.5+(n()-.5)*ef;for(let n of e){let{min:e,max:i}=n,a=n=>{let r=i[n]-e[n],a=r>0?Math.max(Math.round(r/t),1):0;return{steps:a,step:r/a}},[o,s]=[a(0),a(1)];for(let i=0;i<s.steps;i++)for(let a=0;a<o.steps;a++){let[c,l]=[e[0]+(a+.5)*o.step,e[1]+(i+.5)*s.step],f=n.top(c,l),p=r?.(c,l).height??0,m=Math.max(n.base(c,l),p),h=Math.round((f-m)/t);for(let t=0;t<h;t++)u(e[0]+(a+d()+af(i,t))*o.step,m+(t+d())*(f-m)/h,e[1]+(i+d()+af(a,t))*s.step,n)}}return{count:a,positions:o.subarray(0,a*3),materials:s.subarray(0,a),wetness:c.subarray(0,a)}}(this.layers,t.particleSpacing,function(e){let t=1;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}(1),this.ground);this.#r={seeds:u,strain:function(e,t,n,r){let i=new Float32Array(e.count*3),{worldSize:a,cellSize:o,tankOrigin:s,timeStep:c,stiffness:l}=n,u=-r[1]*(c**2/o);if(!(u>0))return i;let[d,f,p]=a,m=(t,n)=>{let r=(e.positions[t*3+n]-s[n])/o;return Math.min(Math.max(Math.floor(r),0),a[n]-1)},h=new Int32Array(d*p).fill(-1),g=0;for(let t=0;t<e.count;t++){let e=m(t,0)+d*m(t,2);h[e]===-1&&(h[e]=g++)}let _=new Float32Array(g*f),v=e=>h[m(e,0)+d*m(e,2)]*f+m(e,1),y=t.map(e=>e.density/1e3);for(let t=0;t<e.count;t++)_[v(t)]+=y[e.materials[t]];for(let e=0;e<g;e++){let t=0;for(let n=f-1;n>=0;n--){let r=_[e*f+n];_[e*f+n]=t+r/2,t+=r}}let b=l*rt;for(let n=0;n<e.count;n++){let r=t[e.materials[n]],a=(e.positions[n*3+1]-s[1])/o,c=v(n),l=a-Math.floor(a)-.5,d=4*(r.density/1e3),f=Math.max(_[c]-l*d,0)*u/d,p=f*(1-Math.sin(r.friction*Math.PI/180)),m=-(f+2*p)/(5*b),h=(-p-b*m)/(2*b);i[n*3]=h,i[n*3+1]=(-f-b*m)/(2*b),i[n*3+2]=h}return i}(u,this.materials,t,n)};let d={...t,maxParticles:Math.max(t.maxParticles,u.count)},f=d.maxParticles*ie(l),{maxStorageBufferBindingSize:p,maxComputeWorkgroupsPerDimension:m}=e.limits;if(f>p||d.maxParticles>m*64)throw new i(`invalid-option`,`This GPU cannot hold that many particles`);let{floor:h,colliderFriction:g,dryingTime:_}=this.#t;return new ud(e,d,{materials:this.materials,ground:this.ground,floor:h,colliderFriction:g,dryingTime:_,sleep:a,sleepSpeed:o,activeLists:s,sortEvery:c,packParticles:l,...r})}pour(e){this.#r&&e.addSeeds(this.#r.seeds,this.#r.strain)}emit(e,t,n,r){for(let i of n){if(e.room===0)return;let n=this.materialIndex(i.material),a=t.emit(i,r,e.config.particleSpacing);e.addParticles({positions:a,material:n,wetness:i.wetness??this.materials[n].wetness,velocity:i.velocity})}}};function np({quality:e=`medium`,particles:t},n){if(t===void 0){if(!(e in ue))throw new i(`invalid-option`,`Unknown quality "${String(e)}"`);return ue[e]}if(!(t>0))throw new i(`invalid-option`,`particles must be greater than 0`);if(!(n.share>0))throw new i(`invalid-option`,`particles needs some material to size the grid`);return t/(4*n.share)}function rp(e){let{floorColor:t=`#d3dcdb`,colliderColor:n=`#3f7fa6`,grain:r=1,background:i=`transparent`}=e;return{floor:t===null?null:rc(t),solid:rc(n),grain:Math.max(r,0),background:i===`transparent`?[0,0,0,0]:[...rc(i),1]}}function ip(e,t,n,r){let i=1/Math.tan(e/2),a=r/(n-r);return[i/t,0,0,0,0,i,0,0,0,0,a,-1,0,0,n*a,0]}function ap(e,t,n=[0,1,0]){let r=d(o(e,t)),i=d(u(n,r)),a=u(r,i);return[i[0],a[0],r[0],0,i[1],a[1],r[1],0,i[2],a[2],r[2],0,-c(i,e),-c(a,e),-c(r,e),1]}var J=t(`Frame`,{view:`mat4x4f`,projection:`mat4x4f`,cameraPosition:`vec3f`,particleRadius:`f32`,cameraForward:`vec3f`,cellSize:`f32`,cameraRight:`vec3f`,lead:`f32`,cameraUp:`vec3f`,hasGround:`u32`,tankMin:`vec3f`,tileSize:`f32`,tankMax:`vec3f`,floorThickness:`f32`,floorColor:`vec3f`,grain:`f32`,background:`vec4f`,resolution:`vec2f`,speedUnit:`f32`,thinWalls:`vec4u`,windowMin:`vec2f`,windowMax:`vec2f`,gridSize:`vec2u`,isWindowed:`u32`,splitReach:`f32`});function Y(e,t){let{label:n,geometry:r,depthFormat:i,constants:a}=t,o=e.createShaderModule({label:n,code:t.code.join(`
`)}),s={label:n,layout:`auto`,vertex:{module:o,entryPoint:r===`quads`?`vertexMain`:`fullscreenVertex`,...a&&r===`quads`&&{constants:a}},fragment:{module:o,entryPoint:t.fragment??`fragmentMain`,targets:[...t.targets],...a&&{constants:a}},primitive:{topology:r===`quads`?`triangle-strip`:`triangle-list`},...i&&{depthStencil:{format:i,depthCompare:`less`,depthWriteEnabled:!0}}};return new C(e,n,()=>e.createRenderPipeline(s),()=>e.createRenderPipelineAsync(s))}function X(e,t,n){return new R(()=>e.createBindGroup({layout:t.handle.getBindGroupLayout(0),entries:n.flatMap((e,t)=>e?[{binding:t,resource:e}]:[])}))}function op(e,t){let{pipeline:n,bindings:r,targets:i,depth:a,quads:o,timing:s}=t,c=e.beginRenderPass({label:n.label,colorAttachments:i.map(e=>({view:e,loadOp:`clear`,storeOp:`store`})),...s,...a&&{depthStencilAttachment:{view:a,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`discard`}}});c.setPipeline(n.handle),c.setBindGroup(0,r.handle),o===void 0?c.draw(3):c.drawIndirect(o,0),c.end()}var sp=class{device;width;height;#e=[];constructor(e,t,n){this.device=e,this.width=t,this.height=n}createView(e,t,n=1){let r=this.device.createTexture({label:e,format:t,size:[Math.ceil(this.width/n),Math.ceil(this.height/n)],usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING});return this.#e.push(r),r.createView()}destroy(){for(let e of this.#e)e.destroy()}},cp=`// Gaussian blur of the height along one axis. The first pass also puts the solid ground in.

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
`,lp=`@vertex
fn fullscreenVertex(@builtin(vertex_index) vertex: u32) -> @builtin(position) vec4f {
  // One triangle that covers the screen.
  let corner = vec2f(f32((vertex << 1u) & 2u), f32(vertex & 2u));
  return vec4f(corner * 2.0 - 1.0, 0.0, 1.0);
}
`,up=`// The solid ground under the particles. Needs \`ground\`, with heights in cells.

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
`,dp=`// How much light reaches each place, worked out from the height of the material seen from above.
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
`,em=`// The same light as in webgpu-water-physics, so both look right in one picture.

const SUN_DIRECTION = vec3f(0.42, 0.82, 0.38);
const SUN_COLOR = vec3f(1.0, 0.97, 0.92);
`,tm=`// Close to the camera, a loose particle is drawn as several smaller ones, or thrown soil would look like it is
// made of balls. The pieces start out in the place of their particle and spread as the camera comes closer.
// They only exist in the picture.

const PIECES = 8u;
// An entry of the list to draw is the index of a particle, and above that the number of the piece plus 1, or 0
// for all of it.
const PIECE_SHIFT = 28u;
const INDEX_MASK = (1u << PIECE_SHIFT) - 1u;

// Densities between which a particle counts as loose. In anything denser, the gaps between the pieces would
// show as cracks.
const LOOSE = vec2f(0.25, 0.4);

// How far a particle is on its way from one lump to pieces, 0 to 1. \`reach\` is the distance from the camera at
// which that starts.
fn splitShare(density: f32, distance: f32, reach: f32) -> f32 {
  if (distance >= reach) {
    return 0.0;
  }
  let looseness = 1.0 - smoothstep(LOOSE.x, LOOSE.y, density);
  return looseness * (1.0 - smoothstep(0.5, 1.0, distance / reach));
}
`,nm=`// Looks straight down and records the height of the material, in metres above the floor.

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
  let entry = visible[instance];
  let index = entry & INDEX_MASK;
  let corner = vec2f(f32(vertex & 1u), f32(vertex >> 1u)) * 2.0 - 1.0;
  let center = particlePosition(index) * frame.cellSize + frame.tankMin;
  // Flying grains would throw shadows as thick as walls.
  // The pieces of a particle are all in the same place here, so one is enough.
  let isDrawn = particleDensity(index) > 0.35 && entry >> PIECE_SHIFT <= 1u;
  let radius = select(0.0, frame.particleRadius, isDrawn);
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
`,rm=2,im=`r32float`,am=`depth32float`,om=`rgba16float`,sm=class{output;#e;#t;constructor(e,t,n){let{device:r,config:i}=e;this.#e=new sp(r,i.gridSize[0]*rm,i.gridSize[2]*rm);let a=this.#e.createView(`height`,im),o=this.#e.createView(`height scratch`,im),s=this.#e.createView(`height depth`,am);this.output=this.#e.createView(`light map`,om);let c=Y(r,{label:`height`,code:[J.wgsl,L(e.packed),tm,nm],geometry:`quads`,targets:[{format:im}],depthFormat:am}),l=(e,t)=>Y(r,{label:`blur height`,code:[J.wgsl,lp,up,cp],geometry:`fullscreen`,targets:[{format:im}],constants:{directionX:e,directionY:t}}),u=Y(r,{label:`light map`,code:[J.wgsl,em,lp,dp],geometry:`fullscreen`,targets:[{format:om}]}),d={buffer:n},f={buffer:e.land?.cover??e.groundBuffer},p=(e,t,n)=>({pipeline:e,bindings:X(r,e,t),targets:[n]});this.#t=[{pipeline:c,bindings:X(r,c,[d,{buffer:e.particleBuffer},{buffer:t.list}]),targets:[a],depth:s,quads:t.draw},p(l(1,0),[d,a,f],o),p(l(0,1),[d,o,f],a),p(u,[d,a],this.output)]}render(e,t){for(let n of this.#t)op(e,{...n,timing:t?.pass(`light`)})}destroy(){this.#e.destroy()}},cm=`// The look of single grains. Far more of them are drawn than are simulated.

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
`,lm=`// Color and relief of the material at a place. One pattern runs through all of the ground, so nothing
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
`,um=`// Draws the living ground: rings of a grid around the camera, each with cells twice as large as the one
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
`,dm=t(`Ring`,{corner:`vec2f`,spacing:`f32`,across:`u32`,half:`f32`}),Z=80,eh=161,th=class{#e;#t;#n;#r=new S(dm,9);#i;#a;#o;#s;#c;#l=[];#u;#d;constructor(e,t,n,r){let{device:i,config:a}=e;this.#e=i,this.#t=e,this.#n=t;let{worldSize:o,gridSize:s}=a,c=2*Math.max(o[0],o[2])/Z;this.#i=Math.min(Math.ceil(Math.log2(c))+1,8);let{UNIFORM:l,COPY_DST:u,INDEX:d}=GPUBufferUsage;this.#a=i.createBuffer({label:`land rings`,size:this.#r.data.byteLength,usage:l|u});let f=[],p=(e,t,n)=>{let r=f.length;for(let r=0;r<t-1;r++)for(let t=0;t<e-1;t++){if(n(t,r))continue;let[i,a]=[r*e+t,(r+1)*e+t];f.push(i,a,i+1,i+1,a,a+1)}return{first:r,count:f.length-r}},m=(e,t)=>e>=Z/2+t&&e<Z*1.5+t;this.#s=[p(eh,eh,()=>!1),...[0,1,2,3].map(e=>p(eh,eh,(t,n)=>m(t,e&1)&&m(n,e>>1)))],this.#c=p(s[0],s[2],()=>!1);let h=new Uint32Array(f);this.#o=i.createBuffer({label:`land triangles`,size:h.byteLength,usage:d|u}),i.queue.writeBuffer(this.#o,0,h);let g=i.createShaderModule({label:`land surface`,code:[J.wgsl,dm.wgsl,`const BLOCK_SIZE = 4u;`,V.wgsl,F,es,cm,lm,um].join(`
`)});this.#u=i.createRenderPipeline({label:`land surface`,layout:`auto`,vertex:{module:g,entryPoint:`vertexMain`},fragment:{module:g,entryPoint:`fragmentMain`,targets:r.targets.map(e=>({format:e}))},depthStencil:{format:r.depth,depthCompare:`less`,depthWriteEnabled:!0}}),this.#d=i.createBindGroup({layout:this.#u.getBindGroupLayout(0),entries:[n,t.settings,e.materialBuffer,this.#a,t.columns].map((e,t)=>({binding:t,resource:{buffer:e}}))})}place({position:e,forward:t}){let{config:n,origin:r}=this.#t,{cellSize:i,tankOrigin:a}=n,o=e[1]-a[1]-this.#n.options.seaLevel,s=Math.min(t[1]<-.05?o/-t[1]:1/0,Z*i*.7),c=[0,2].map(n=>(e[n]+t[n]*s-a[n])/i),l=[];for(let e=0;e<this.#i;e++){let t=2**e,n=c.map(e=>Math.floor(e/(2*t))*2*t),r=l.map((e,r)=>(e-n[r])/t);this.#l[e]=e===0?0:1+r[0]+2*r[1],l=n,this.#r.set(e,{corner:n.map(e=>e-Z*t),spacing:t,across:eh,half:Z})}this.#r.set(8,{corner:[r[0]+.5,r[2]+.5],spacing:1,across:n.gridSize[0],half:0}),this.#e.queue.writeBuffer(this.#a,0,this.#r.data)}draw(e){e.setPipeline(this.#u),e.setBindGroup(0,this.#d),e.setIndexBuffer(this.#o,`uint32`);let t=({first:t,count:n},r)=>e.drawIndexed(n,1,t,0,r);for(let e=0;e<this.#i;e++)t(this.#s[this.#l[e]],e);t(this.#c,8)}destroy(){this.#a.destroy(),this.#o.destroy()}},nh=`// Draws the models: triangles that move with a body or stand still.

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

// Where a body has turned to by the time of the frame, which can be a part of a substep after the solver.
fn rotationNow(body: u32) -> vec4f {
  let half = 0.5 * frame.lead * bodies[body].spin;
  let own = bodies[body].rotation;
  return normalize(own + vec4f(half * own.w + cross(half, own.xyz), -dot(half, own.xyz)));
}

fn worldPosition(index: u32, local: vec3f) -> vec3f {
  let position = instances[index].position + turned(instances[index].rotation, local);
  let body = instances[index].body;
  if (body == 0u) {
    return position;
  }
  // The GPU has the newest pose, so the parts never lag behind the grains around them.
  let lift = bodies[body - 1u].lift;
  // The velocity is that of the centre of mass, which the rest swings around.
  let mass = bodies[body - 1u].centerOfMass;
  let center = bodies[body - 1u].position + turned(bodies[body - 1u].rotation, mass) +
    bodies[body - 1u].velocity * frame.lead + vec3f(0.0, lift.x, 0.0);
  return center * frame.cellSize + frame.tankMin +
    tilt(lift, turned(rotationNow(body - 1u), position - mass * frame.cellSize));
}

fn worldNormal(index: u32, local: vec3f) -> vec3f {
  let normal = turned(instances[index].rotation, local);
  let body = instances[index].body;
  if (body == 0u) {
    return normal;
  }
  return normalize(tilt(bodies[body - 1u].lift, turned(rotationNow(body - 1u), normal)));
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
`,rh=1024,Q=2048,ih=26,ah=60,oh=d([.42,.82,.38]),sh=`r32float`,ch=`rgba8unorm`,lh=`rgba16float`,uh=`depth32float`,dh=t(`Instance`,{position:`vec3f`,body:`u32`,rotation:`vec4f`,grain:`f32`}),eg=t(`ShadowFrame`,{projection:`mat4x4f`,pixel:`f32`,farProjection:`mat4x4f`,farPixel:`f32`}),tg=class{shadowBuffer;shadowMap;shadowSampler;#e;#t;#n=new S(dh,rh);#r=new S(eg);#i;#a;#o;#s=new Map;#c=null;#l=[];#u;#d=[];#f=!0;#p;constructor(e,t){let{device:n}=e;this.#e=n,this.#t=e,this.#a=t,this.#p=e.land?new th(e,e.land,t,{targets:[sh,ch,lh],depth:uh}):null;let{STORAGE:r,UNIFORM:i,COPY_DST:a}=GPUBufferUsage;this.#i=n.createBuffer({label:`models`,size:dh.size*rh,usage:r|a}),this.shadowBuffer=n.createBuffer({label:`model shadow frame`,size:eg.size,usage:i|a}),this.#o=n.createTexture({label:`model shadows`,format:uh,size:[Q,Q,2],usage:GPUTextureUsage.RENDER_ATTACHMENT|GPUTextureUsage.TEXTURE_BINDING}),this.shadowMap=this.#o.createView({dimension:`2d-array`}),this.#u=[0,1].map(e=>this.#o.createView({dimension:`2d`,baseArrayLayer:e,arrayLayerCount:1})),this.shadowSampler=n.createSampler({compare:`less`,magFilter:`linear`,minFilter:`linear`})}setModels(e){if(this.#l=e.filter(e=>e.visible!==!1),this.#l.length>rh)throw new i(`invalid-option`,`At most ${rh} models can be drawn`);let t=new Set(e.map(e=>e.mesh));for(let[e,{buffer:n}]of this.#s)t.has(e)||(n.destroy(),this.#s.delete(e));for(let e of t)this.#s.has(e)||this.#s.set(e,this.#v(e));if(this.#l.length===0)return;this.#l.forEach((e,t)=>{let n=e.body?this.#t.colliders.bodies.indexOf(e.body):-1;this.#n.set(t,{position:e.position??[0,0,0],rotation:e.rotation??f,body:n+1,grain:e.mesh.grain??0})});let n=dh.size*this.#l.length;this.#e.queue.writeBuffer(this.#i,0,this.#n.data,0,n)}createImages(e){return{distance:e.createView(`model distance`,sh),color:e.createView(`model color`,ch),normal:e.createView(`model normal`,lh),depth:e.createView(`model depth`,uh)}}render(e,t,n,r){let i=this.#l.length>0;if(!i&&!this.#f&&!this.#p)return;this.#p?.place(n),this.#f=i;let a=this.#l.map(e=>this.#h(e)),o=this.#_(a),s=i?this.#c??=this.#y():null,c=e.beginRenderPass({label:`model shadows`,colorAttachments:[],depthStencilAttachment:{view:this.#u[0],depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`store`},...r?.pass(`models`)});s&&this.#g(c,s.shadow,s.shadowBindings,o),c.end(),s&&this.#m(e,s);let l=e.beginRenderPass({label:`models`,colorAttachments:[t.distance,t.color,t.normal].map(e=>({view:e,loadOp:`clear`,storeOp:`store`})),depthStencilAttachment:{view:t.depth,depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`discard`},...r?.pass(`models`)});if(this.#p?.draw(l),s){let e=a.map(e=>ig(e,n));this.#g(l,s.image,s.imageBindings,e)}l.end()}invalidate(){this.#f=!0}destroy(){this.#i.destroy(),this.shadowBuffer.destroy(),this.#o.destroy(),this.#p?.destroy();for(let{buffer:e}of this.#s.values())e.destroy();this.#s.clear()}#m(e,t){if(!this.#t.config.isWindowed)return;let n=this.#l.filter(e=>e.still);if(n.length===this.#d.length&&n.every((e,t)=>e===this.#d[t]))return;this.#d=n;let r=e.beginRenderPass({label:`far model shadows`,colorAttachments:[],depthStencilAttachment:{view:this.#u[1],depthClearValue:1,depthLoadOp:`clear`,depthStoreOp:`store`}}),i=this.#l.map(e=>e.still===!0);this.#g(r,t.farShadow,t.farShadowBindings,i),r.end()}#h({mesh:e,body:t,position:n=[0,0,0]}){let{radius:r}=this.#s.get(e);if(!t)return{center:n,radius:r};let i=h(t.rotation??f,n);return{center:a(t.position,i),radius:r+.5}}#g(e,t,n,r){e.setPipeline(t),e.setBindGroup(0,n),this.#l.forEach((t,n)=>{if(!r[n])return;let{buffer:i,vertices:a}=this.#s.get(t.mesh);e.setVertexBuffer(0,i),e.draw(a,1,0,n)})}#_(e){let{config:t,origin:n}=this.#t,r=e.map(()=>!0);if(e.length===0)this.#r.set(0,{pixel:0,farPixel:0});else if(t.isWindowed){let{gridSize:i,tankOrigin:l,cellSize:u}=t,d=a(l,s(a(n,[i[0]/2,0,i[2]/2]),u)),f=[d[0],t.tank.height/2,d[2]];this.#r.set(0,{projection:rg(f,ih,ah),pixel:52/Q}),r=e.map(e=>{let t=o(e.center,f),n=c(t,oh);return Math.sqrt(Math.max(c(t,t)-n**2,0))<ih*Math.SQRT2+e.radius});let p=e.filter((e,t)=>this.#l[t].still);if(p.length>0){let{center:e,radius:t}=ng(p);this.#r.set(0,{farProjection:rg(e,t,0),farPixel:2*t/Q})}else this.#r.set(0,{farPixel:0})}else{let{center:t,radius:n}=ng(e);this.#r.set(0,{projection:rg(t,n,0),pixel:2*n/Q})}return this.#e.queue.writeBuffer(this.shadowBuffer,0,this.#r.data),r}#v({positions:e,normals:t,colors:n}){let r=e.length/3;if(r%3!=0||t.length!==e.length||n.length!==r*4)throw new i(`invalid-option`,`The arrays of a mesh do not have matching lengths`);let a=new Float32Array(r*10),o=0;for(let i=0;i<r;i++){let r=e.subarray(i*3,i*3+3);a.set(r,i*10),a.set(t.subarray(i*3,i*3+3),i*10+3),a.set(n.subarray(i*4,i*4+4),i*10+6),o=Math.max(o,Math.hypot(...r))}let s=this.#e.createBuffer({label:`mesh`,size:Math.max(a.byteLength,4),usage:GPUBufferUsage.VERTEX|GPUBufferUsage.COPY_DST});return this.#e.queue.writeBuffer(s,0,a),{buffer:s,vertices:r,radius:o}}#y(){let e=this.#e,t=e.createShaderModule({label:`models`,code:[J.wgsl,dh.wgsl,eg.wgsl,B,nh].join(`
`)}),n=[{arrayStride:40,attributes:[{shaderLocation:0,offset:0,format:`float32x3`},{shaderLocation:1,offset:12,format:`float32x3`},{shaderLocation:2,offset:24,format:`float32x4`}]}],r=e.createRenderPipeline({label:`models`,layout:`auto`,vertex:{module:t,entryPoint:`vertexMain`,buffers:n},fragment:{module:t,entryPoint:`fragmentMain`,targets:[{format:sh},{format:ch},{format:lh}]},primitive:{cullMode:`back`},depthStencil:{format:uh,depthCompare:`less`,depthWriteEnabled:!0}}),i=r=>e.createRenderPipeline({label:`model shadows`,layout:`auto`,vertex:{module:t,entryPoint:r,buffers:n},depthStencil:{format:uh,depthCompare:`less`,depthWriteEnabled:!0,depthBias:1,depthBiasSlopeScale:2}}),a=i(`shadowMain`),o=i(`farShadowMain`),s=this.#t.colliders.bodies.bodyBuffer,c=(t,n)=>e.createBindGroup({layout:t.getBindGroupLayout(0),entries:[{binding:0,resource:{buffer:this.#a}},{binding:1,resource:{buffer:this.#i}},{binding:2,resource:{buffer:s}},...n?[{binding:3,resource:{buffer:this.shadowBuffer}}]:[]]});return{image:r,shadow:a,farShadow:o,imageBindings:c(r,!1),shadowBindings:c(a,!0),farShadowBindings:c(o,!0)}}};function ng(e){let t=t=>[0,1,2].map(n=>e.reduce((e,{center:r,radius:i})=>t*Math.max(t*e,t*r[n]+i),-t*(1/0))),[n,r]=[t(-1),t(1)],i=Math.ceil(l(o(r,n))/2+.5);return{center:s(a(n,r),.5),radius:i}}function rg(e,t,n){let r=2*t/Q,i=d(u([0,1,0],oh)),o=u(oh,i),l=t=>{let n=c(e,t);return s(t,Math.round(n/r)*r-n)},f=a(a(e,l(i)),l(o)),p=a(f,s(oh,t+n));return function(e,t){return Array.from({length:16},(n,r)=>{let[i,a]=[r%4,Math.floor(r/4)];return[0,1,2,3].reduce((n,r)=>n+e[i+4*r]*t[r+4*a],0)})}(function(e,t,n){let r=1/(t-n);return[1/e,0,0,0,0,1/e,0,0,0,0,r,0,0,0,t*r,1]}(t,0,2*t+n),ap(p,f))}function ig({center:e,radius:t},{position:n,forward:r,right:i,up:a}){let s=o(e,n),u=c(s,r);return u<-t?!1:[i,a].every(e=>{let n=l(e);return Math.abs(c(s,e))/n<u*n+t*Math.hypot(1,n)})}var ag=`// Unnormalised ray whose length along the camera axis is 1, so \`depth * ray\` is a position.
fn cameraRay(pixel: vec2f) -> vec3f {
  let screen = pixel / frame.resolution * vec2f(2.0, -2.0) + vec2f(-1.0, 1.0);
  return frame.cameraForward + frame.cameraRight * screen.x + frame.cameraUp * screen.y;
}
`,og=`// Final image: lights the grains and puts them in the scene.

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
`,sg=`// Finds which particle is in front at each pixel, and how far away. Particles are quads that face the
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
  // For everything random about its shape.
  @location(5) @interpolate(flat) seed: u32,
}

struct SurfaceOutput {
  // From the camera plane, in metres.
  @location(0) distance: f32,
  // Index of the particle plus 1, or 0 for none.
  @location(1) particle: u32,
  @builtin(frag_depth) depth: f32,
}

// Below this density a particle is drawn as the few grains that it stands for.
const LOOSE_DENSITY = LOOSE.y;
const MOST_GRAINS = 6.0;
// The same for one of its pieces.
const MOST_IN_PIECE = 4.0;
// Share of those grains that are left out.
const MISSING = 0.4;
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

// Cells across which the pieces of a particle spread.
const SPREAD = 1.2;
// Substeps over which the motion around a particle has pulled its pieces apart.
const STRETCH_STEPS = 6.0;

// Where a piece is around its particle, in cells. The motion there stretches
// them apart.
fn pieceOffset(index: u32, piece: u32, chance: vec3f) -> vec3f {
  let particle = loadParticle(index);
  let gradient = mat3x3f(particle.affineX, particle.affineY, particle.affineZ);
  let corner = vec3f(vec3u(piece, piece >> 1u, piece >> 2u) & vec3u(1u)) - 0.5;
  let place = SPREAD * (corner + 0.9 * (chance - 0.5));
  let pulled = STRETCH_STEPS * (gradient * place);
  return place + pulled * min(1.0, 1.0 / max(length(pulled), 1e-6));
}

@vertex
fn vertexMain(
  @builtin(vertex_index) vertex: u32,
  @builtin(instance_index) instance: u32,
) -> QuadVertex {
  let index = visible[instance] & INDEX_MASK;
  let piece = visible[instance] >> PIECE_SHIFT;
  let corner = vec2f(f32(vertex & 1u), f32(vertex >> 1u)) * 2.0 - 1.0;
  var seed = particleKind(index) >> 4u;
  var radius = frame.particleRadius;
  var ahead = particlePosition(index) + particleVelocity(index) * frame.lead;
  if (piece > 0u) {
    let away = distance(ahead * frame.cellSize + frame.tankMin, frame.cameraPosition);
    let share = splitShare(particleDensity(index), away, frame.splitReach);
    seed += piece * 4099u;
    let chance = random(vec3u(seed, 3u, 7u));
    ahead += share * pieceOffset(index, piece - 1u, chance);
    // Many small ones and a few that are nearly half as large as the particle.
    radius *= mix(1.0, mix(0.2, 0.55, chance.x * chance.y), share);
  }
  let position = liftedWithBoats(insideWalls(ahead));
  let center = (frame.view * vec4f(position * frame.cellSize + frame.tankMin, 1.0)).xyz;
  let size = materials[particleKind(index) & 15u].grainSize;
  let pixels = radius * 0.5 * frame.resolution.y * frame.projection[1].y / max(-center.z, 1e-3);
  var grains = round(clamp(min(2.0 * radius / size, pixels), 2.0, 3.0 * MOST_GRAINS));
  if (particleDensity(index) < LOOSE_DENSITY) {
    // A whole one stands for a few large lumps, and a piece for grains of their real size.
    let isPiece = piece > 0u;
    let most = select(MOST_GRAINS, MOST_IN_PIECE, isPiece);
    grains = -clamp(round(select(0.5, 1.0, isPiece) * grains), 2.0, most);
  }
  // Leaves room to turn the square that loose grains are in.
  let reach = corner * select(1.0, sqrt(2.0), grains < 0.0);
  let clip = frame.projection * vec4f(center + vec3f(reach * radius, 0.0), 1.0);
  return QuadVertex(clip, reach, center.z, radius, index, grains, seed);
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
    let seed = in.seed;
    let turned = turn(in.corner, random(vec3u(seed, 1u, 2u)).x * TURN);
    if (any(abs(turned) >= vec2f(1.0))) {
      discard;
    }
    let scaled = (turned * 0.5 + 0.5) * across;
    let cell = floor(scaled);
    let chance = random(vec3u(vec2u(cell), seed));
    let middle = (cell + 0.5) / across * 2.0 - 1.0;
    // Without the corners and with gaps, or one would see squares full of grains fly by.
    let isMissing = random(vec3u(vec2u(cell), seed + 8192u)).x < MISSING;
    if (dot(middle, middle) > 1.0 || (isMissing && across > 2.0)) {
      discard;
    }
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
    if (squared > 1.0 - FRAY * random(vec3u(cell, in.seed)).x) {
      discard;
    }
  }
  let viewZ = in.viewZ + sqrt(1.0 - squared) * size * in.radius;
  let clip = frame.projection * vec4f(0.0, 0.0, viewZ, 1.0);
  return SurfaceOutput(-viewZ, in.index + 1u, clip.z / clip.w);
}
`,cg=`// The solid world around the grains, traced analytically.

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
`,lg=`// Halves the size of the depth image. Keeps the nearest of four, since an average of near and far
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
`,ug=`// Melts the separate spheres into one surface.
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
`,dg=`// Lists the particles worth drawing. Those behind full cells cannot be seen.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read> particles: array<StoredParticle>;
@group(0) @binding(2) var<storage, read> counts: array<u32>;
@group(0) @binding(3) var<storage, read> ground: array<vec2f>;
@group(0) @binding(4) var<storage, read_write> visible: array<u32>;
// Arguments of an indirect draw, of which the second one is the number of instances. After them comes how many
// particles are drawn in pieces.
@group(0) @binding(5) var<storage, read_write> draw: array<atomic<u32>, 5>;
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
  let place = particlePosition(id.x) * frame.cellSize + frame.tankMin;
  let away = distance(place, frame.cameraPosition);
  let share = splitShare(particleDensity(id.x), away, frame.splitReach);
  if (share > 0.0 && atomicAdd(&draw[4], 1u) < MOST_SPLIT) {
    let first = atomicAdd(&draw[1], PIECES);
    for (var i = 0u; i < PIECES; i++) {
      visible[first + i] = id.x | ((i + 1u) << PIECE_SHIFT);
    }
    return;
  }
  visible[atomicAdd(&draw[1], 1u)] = id.x;
}
`,e_=2**14,t_=8,n_=new Uint32Array([4,0,0,0,0]),r_=class{list;draw;#e;#t;#n;#r;constructor(e,t,n){let{device:r,config:i,paramsBuffer:a,particleBuffer:o,groundBuffer:s,packed:c}=e;this.#e=e;let{STORAGE:l,COPY_DST:u,COPY_SRC:d,INDIRECT:f}=GPUBufferUsage,p=(e,t,n)=>r.createBuffer({label:e,size:t,usage:n});this.list=p(`visible particles`,(i.maxParticles+e_*t_)*4,l),this.draw=p(`particle draw`,n_.byteLength,l|f|u|d),this.#t=p(`cell counts`,(e.blockTotal*64+2)*4,l|u);let m=[e.constantsWgsl,L(c),H];this.#n=U(r,`count visible`,[...m,ei],[a,o,this.#t]),this.#r=U(r,`select visible`,[...m,J.wgsl,tm,`const MOST_SPLIT = ${e_}u;
`,dg],[a,o,this.#t,s,this.list,this.draw,t,e.land?.cover??s],{hidesBuried:+!!n})}record(e,t){let{device:n,particleCount:r}=this.#e;if(n.queue.writeBuffer(this.draw,0,n_),r===0)return;e.clearBuffer(this.#t);let i=e.beginComputePass({label:`visible particles`,...t?.pass(`cull`)});W(i,this.#n,r),W(i,this.#r,r),i.end()}destroy(){this.list.destroy(),this.draw.destroy(),this.#t.destroy()}},i_=.85,a_=8,o_=.05,$=`r32float`,s_=`r32uint`,c_=`depth32float`,l_=`rgba16float`,u_=`r32float`,d_=class{#e;#t;#n;#r;#i;#a;#o=new S(J);#s=new Float32Array(256);#c;#l;#u;#d;#f;#p;#m;#h;#g=null;#_=[0,0,0];#v=0;#y=null;#b=!1;constructor(e,t,n){let{device:r}=e;this.#e=r,this.#t=e,this.#n=t,this.#r=n.halfSurface??!1,this.#i=n.largestGrain??0,this.#a=Math.max(Math.round(n.lightEvery??1),1);let i=(e,t)=>r.createBuffer({label:e,size:t,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST});this.#c=i(`grain frame`,J.size),this.#l=i(`collider colors`,this.#s.byteLength),this.#u=r.createSampler({magFilter:`linear`,minFilter:`linear`}),this.#x(),this.setAppearance(n.appearance),this.#d=new r_(e,this.#c,n.cullHidden??!0),this.#f=new sm(e,this.#d,this.#c),this.#p=new tg(e,this.#c),this.#m=function(e,t,n){let r=(t,n,r)=>Y(e,{label:`smooth grains`,code:[J.wgsl,lp,ug],geometry:`fullscreen`,targets:[{format:$}],constants:{directionX:t,directionY:n,skipsPixels:r}});return{particles:Y(e,{label:`grains`,code:[J.wgsl,F,L(n),z,q,B,cm,tm,sg],geometry:`quads`,targets:[{format:$},{format:s_}],depthFormat:c_}),shrink:Y(e,{label:`shrink grains`,code:[lp,lg],geometry:`fullscreen`,targets:[{format:$}]}),smoothWide:[r(1,0,1),r(0,1,1)],smoothFine:[r(1,0,0),r(0,1,0)],composite:Y(e,{label:`grain composite`,code:[J.wgsl,eg.wgsl,z,q,F,L(n),em,lp,ag,cm,lm,up,cg,og],geometry:`fullscreen`,...t.kind===`canvas`?{targets:[{format:t.format}]}:{fragment:`layerMain`,targets:[{format:l_},{format:u_}]}})}}(r,t,e.packed),this.#h=X(r,this.#m.particles,[{buffer:this.#c},{buffer:e.particleBuffer},{buffer:this.#d.list},{buffer:e.materialBuffer},{buffer:e.colliderBuffer},{buffer:e.colliders.bodies.bodyBuffer}])}render(e,t,n,r,i,a){let o=this.#w(n.width,n.height);this.#C(t,n,r),this.#d.record(e,a);let s=this.#v++%this.#a===0||this.#b;this.#b=!1,s&&this.#f.render(e,a);let c=this.#m;op(e,{pipeline:c.particles,bindings:this.#h,targets:[o.raw,o.particles],depth:o.depth,quads:this.#d.draw,timing:a?.pass(`grains`)}),o.shrink&&op(e,{pipeline:c.shrink,bindings:o.shrink,targets:[o.surface],timing:a?.pass(`smoothing`)}),[c.smoothWide,c.smoothFine].forEach((t,n)=>{t.forEach((t,r)=>{op(e,{pipeline:t,bindings:o.smooth[n][r],targets:[r===0?o.scratch:o.surface],timing:a?.pass(`smoothing`)})})}),this.#p.render(e,o.models,t,a);let l=i?[i]:o.layer;return op(e,{pipeline:c.composite,bindings:o.composite,targets:l,timing:a?.pass(`composite`)}),l}destroy(){this.#c.destroy(),this.#l.destroy(),this.#d.destroy(),this.#f.destroy(),this.#p.destroy(),this.#g?.textures.destroy(),this.#g=null}setAppearance(e){let{tank:t}=this.#t.config;this.#_=e.solid,this.#o.set(0,{floorThickness:e.floor?t.height*o_:0,floorColor:e.floor??[0,0,0],background:e.background,grain:e.grain})}setColliders(e,t=[]){let n=[...e,...t];n.forEach((e,t)=>{let n=e?.color?rc(e.color):this.#_;this.#s.set(n,t*4),this.#s[t*4+3]=+(e?.visible===!1)}),this.#e.queue.writeBuffer(this.#l,0,this.#s);let r=n.flatMap((e,t)=>!(!e||`waterOnly`in e&&e.waterOnly)&&(`hollow`in e&&e.hollow||`shape`in e&&(e.shape===`bucket`||e.shape===`container`))?[t+1]:[]);this.#o.set(0,{thinWalls:[0,1,2,3].map(e=>r[e]??0)})}setModels(e){this.#p.setModels(e)}#x(){let{config:e}=this.#t,{tank:t,tankOrigin:n,cellSize:r,particleSpacing:i,timeStep:o,gridSize:c,worldSize:l}=e;this.#o.set(0,{particleRadius:i*i_,cellSize:r,tankMin:n,tankMax:a(n,s(l,r)),gridSize:[c[0],c[2]],isWindowed:+!!e.isWindowed,tileSize:Math.max(t.width,t.depth)/a_,speedUnit:r/o,hasGround:+!!this.#t.hasGround})}#S(){let{origin:e,config:t}=this.#t;if(e===this.#y)return;this.#y=e,this.#b=!0;let n=a(t.tankOrigin,s(e,t.cellSize)),r=a(n,s(t.gridSize,t.cellSize));this.#o.set(0,{windowMin:[n[0],n[2]],windowMax:[r[0],r[2]]})}#C(e,t,n){this.#S();let r=this.#t.config.particleSpacing*i_;this.#o.set(0,{splitReach:this.#i?r*t.height*e.projection[5]/this.#i:0,view:e.view,projection:e.projection,cameraPosition:e.position,cameraForward:e.forward,cameraRight:e.right,cameraUp:e.up,resolution:[t.width,t.height],lead:n}),this.#e.queue.writeBuffer(this.#c,0,this.#o.data)}#w(e,t){let n=this.#g;if(n?.textures.width===e&&n.textures.height===t)return n;n?.textures.destroy();let r=this.#e,i=this.#n.kind===`layer`,a=this.#r?2:1,o=new sp(r,e,t),s=o.createView(`raw surface`,$),c=o.createView(`grain surface`,$,a),l=o.createView(`grain surface scratch`,$,a),u=o.createView(`front particles`,s_),d=o.createView(`grain depth`,c_),f=i?[o.createView(`grain layer color`,l_),o.createView(`grain layer distance`,u_)]:[],p=this.#p.createImages(o);this.#p.invalidate();let m={buffer:this.#c},{shrink:h,smoothWide:g,smoothFine:_,composite:v}=this.#m,y=this.#r?c:s;return this.#g={textures:o,raw:s,surface:c,scratch:l,particles:u,depth:d,layer:f,models:p,shrink:this.#r?X(r,h,[s]):null,smooth:[g,_].map(([e,t],n)=>[X(r,e,[m,n===0?y:c]),X(r,t,[m,l])]),composite:X(r,v,[m,{buffer:this.#t.colliderBuffer},c,s,u,this.#f.output,this.#u,{buffer:this.#t.materialBuffer},{buffer:this.#t.groundBuffer},{buffer:this.#l},{buffer:this.#p.shadowBuffer},this.#p.shadowMap,this.#p.shadowSampler,p.distance,p.color,p.normal,{buffer:this.#t.particleBuffer}])},this.#g}},e1=Math.PI*(3-Math.sqrt(5)),t1=class{#e=new WeakMap;emit(e,t,n){let r=l(e.velocity);if(e.enabled===!1||r===0)return new Float32Array;let i=this.#e.get(e)??{remainder:0,emitted:0};this.#e.set(e,i);let o=r*t,c=Math.PI*e.radius**2*o/n**3+i.remainder,f=Math.floor(c);i.remainder=c-f;let p=d(e.velocity),m=d(u(p,Math.abs(p[1])<.9?[0,1,0]:[1,0,0])),h=u(m,p),g=new Float32Array(f*3);for(let t=0;t<f;t++){let n=i.emitted++,r=n*e1,c=e.radius*Math.sqrt(n*.754877666%1),l=a(s(p,(t+.5)/f*o),a(s(m,Math.cos(r)*c),s(h,Math.sin(r)*c)));g.set(a(e.position,l),t*3)}return g}};export{c as C,o as D,s as E,e as O,u as S,d as T,f as _,rp as a,p as b,lf as c,er as d,sn as f,n as g,dt as h,ip as i,i as k,tc as l,lt as m,d_ as n,tp as o,en as p,ap as r,np as s,t1 as t,ci as u,m as v,l as w,a as x,h as y};