(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var a=class extends Error{code;name=`WaterError`;constructor(e,t,n){super(t,n),this.code=e}},s=new WeakMap,h=class{label;#e;#t=null;constructor(e,t,n,r){this.label=t,this.#e=n,s.get(e)?.push(r().then(e=>{this.#t??=e}))}get handle(){return this.#t??=this.#e()}},x=class{#e;#t=null;constructor(e){this.#e=e}get handle(){return this.#t??=this.#e()}};function i(e,t){let n=[];s.set(e,n);try{return{result:t(),compiled:Promise.all(n)}}finally{s.delete(e)}}async function e(e=[]){let t=globalThis.navigator?.gpu;if(!t)throw new a(`unsupported`,`WebGPU is not available in this browser`);let n=await t.requestAdapter({powerPreference:`high-performance`});if(!n)throw new a(`unsupported`,`No compatible GPU was found`);try{return await n.requestDevice({label:`webgpu-water-physics`,requiredFeatures:e.filter(e=>n.features.has(e)),requiredLimits:{maxBufferSize:n.limits.maxBufferSize,maxStorageBufferBindingSize:n.limits.maxStorageBufferBindingSize}})}catch(e){throw new a(`unsupported`,`The GPU device could not be created`,{cause:e})}}var o=[`validation`,`internal`,`out-of-memory`];async function t(e,t){for(let t of o)e.pushErrorScope(t);let n,r;try{n=i(e,t)}finally{r=o.map(()=>e.popErrorScope())}let s=n.compiled.then(()=>null,e=>e),c=[...await Promise.all(r),await s].find(e=>e!==null);if(c)throw new a(`gpu-error`,c.message);return n.result}var c=(e,t)=>[e[0]+t[0],e[1]+t[1],e[2]+t[2]],l=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],u=(e,t)=>[e[0]*t,e[1]*t,e[2]*t],d=(e,t)=>e[0]*t[0]+e[1]*t[1]+e[2]*t[2],f=e=>Math.sqrt(d(e,e)),p=(e,t)=>[e[1]*t[2]-e[2]*t[1],e[2]*t[0]-e[0]*t[2],e[0]*t[1]-e[1]*t[0]];function m(e){let t=f(e);if(t===0)throw RangeError(`Cannot normalize a zero-length vector`);return u(e,1/t)}function n(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),(((e^=e+Math.imul(e^e>>>7,e|61))^e>>>14)>>>0)/4294967296}}var g=[0,0,0,1];function _(e,t){let n=t*Math.PI/360,[r,i,a]=m(e),o=Math.sin(n);return[r*o,i*o,a*o,Math.cos(n)]}function v(e,t){let[n,r,i,a]=e,[o,s,c,l]=t;return[a*o+n*l+r*c-i*s,a*s-n*c+r*l+i*o,a*c+n*s-r*o+i*l,a*l-n*o-r*s-i*c]}var y=([e,t,n,r])=>[-e,-t,-n,r];function b([e,t,n,r],i){let a=[e,t,n],o=u(p(a,i),2);return c(c(i,u(o,r)),p(a,o))}var r={stepSize:.5,maxWaterDepth:`tank`,compactParticles:!1,keepSwirls:!0,maxFoam:2**18,liveFoamOnly:!0,rippleDetail:4,sortInterval:16,skipHiddenParticles:!0,largestDrop:6,smoothMotion:!0,surfaceScale:1,causticsInterval:1,reflections:!0,targetFps:0,minPixelRatio:.75},S={...r,stepSize:.6,compactParticles:!0,causticsInterval:2},C={quality:r,balanced:S,speed:{...S,stepSize:.65,maxWaterDepth:`water`,maxFoam:2**15,keepSwirls:!1,surfaceScale:.5,reflections:!1,targetFps:30}},w={stepSize:[.1,.7],maxFoam:[1,2**22],rippleDetail:[0,8],sortInterval:[0,1/0],surfaceScale:[.25,1],largestDrop:[0,1/0],causticsInterval:[1,1/0],targetFps:[0,1/0],minPixelRatio:[.1,1/0]};function T(e={}){let{preset:t=`quality`,...n}=typeof e==`string`?{preset:e}:e;if(!(t in C))throw new a(`invalid-option`,`Unknown performance preset "${String(t)}"`);return E(C[t],n)}function E(e,t){let n=Object.entries(t).filter(([,e])=>e!==void 0),r={...e,...Object.fromEntries(n)};for(let[e,[t,n]]of Object.entries(w)){let i=r[e];if(!(i>=t&&i<=n))throw new a(`invalid-option`,`${e} must be between ${t} and ${n}`)}if(typeof r.maxWaterDepth==`number`&&!(r.maxWaterDepth>0))throw new a(`invalid-option`,`maxWaterDepth must be greater than 0`);return r}var ee={f32:{size:4,align:4},u32:{size:4,align:4},vec2f:{size:8,align:8},vec3f:{size:12,align:16},vec2u:{size:8,align:8},vec2i:{size:8,align:8},vec3u:{size:12,align:16},vec3i:{size:12,align:16},vec4f:{size:16,align:16},vec4u:{size:16,align:16},mat3x3f:{size:48,align:16},mat4x4f:{size:64,align:16}},D=new Set([`u32`,`vec2u`,`vec2i`,`vec3u`,`vec3i`,`vec4u`]),O=(e,t)=>Math.ceil(e/t)*t;function k(e,t){let n={},r=[],i=0;for(let[e,a]of Object.entries(t)){let{size:t,align:o}=ee[a];i=O(i,o),n[e]=i,r.push(`  ${r.length===0?`@align(16) `:``}${e}: ${a},`),i+=t}return{name:e,fields:t,offsets:n,size:O(i,16),wgsl:`struct ${e} {
${r.join(`
`)}
}
`}}function A({name:e,fields:t},n){return`fn load${e}(index: u32) -> ${e} {
  var item: ${e};
${Object.keys(t).map(e=>`  item.${e} = ${n}[index].${e};
`).join(``)}  return item;
}
`}function te({name:e,fields:t},n){return`fn store${e}(index: u32, item: ${e}) {
${Object.keys(t).map(e=>`  ${n}[index].${e} = item.${e};
`).join(``)}}
`}var j=class{layout;length;data;#e;#t;constructor(e,t=1){this.layout=e,this.length=t,this.data=new ArrayBuffer(e.size*t),this.#e=new Float32Array(this.data),this.#t=new Uint32Array(this.data)}set(e,t){if(e<0||e>=this.length)throw RangeError(`Struct index ${e} is invalid`);for(let n of Object.keys(t)){let r=t[n],i=this.layout.fields[n];if(r===void 0||i===void 0)continue;let a=D.has(i)?this.#t:this.#e,o=(e*this.layout.size+this.layout.offsets[n])/4;typeof r==`number`?a[o]=r:a.set(r,o)}}},ne=[[1,0],[.77,.66],[.49,1],[.18,.83],[.03,.2]],M={sphere:1,box:2,workboat:3,dinghy:4,freighter:5,bucket:7,container:8,catamaran:9},re={dinghy:.3,workboat:.36,freighter:.41,catamaran:.23},ie=({model:e=`workboat`})=>e,ae=e=>e.shape===`bucket`||e.shape===`box`&&e.hollow===!0;function oe({position:e,rotation:t,size:n},r){let i=l(r,e),[a,o,s,c]=t??g;return b([-a,-o,-s,c],i).every((e,t)=>Math.abs(e)<n[t]/2)}function se(e){if(e.shape===`sphere`)return[e.radius,e.radius,e.radius];let[t,n,r]=e.size;return[t/2,n/2,r/2]}var ce={depth:.7,aft:.21},N=k(`SimulationParams`,{gridSize:`vec3u`,particleCount:`u32`,gravity:`vec3f`,restDensity:`f32`,stiffness:`f32`,viscosity:`f32`,stirOrigin:`vec3f`,stirRadius:`f32`,stirDirection:`vec3f`,stirStrength:`f32`,stirVelocity:`vec3f`,timeStep:`f32`,cellSize:`f32`,substeps:`u32`,densityCorrection:`f32`,isLooped:`u32`,streamSpeed:`f32`,streamStrength:`f32`,streamReach:`f32`,hasSea:`u32`,worldSize:`vec3f`,waterDepth:`f32`,windowOrigin:`vec3i`,edgeWidth:`f32`,previousOrigin:`vec3i`,openSides:`vec4f`,previousOpenSides:`vec4f`,drawnOrigin:`vec2f`,drawnInset:`f32`,isFresh:`u32`,foamSpeed:`f32`,unsquashedDepth:`f32`,tilt:`vec2f`,isEndless:`u32`,shift:`vec3i`,gridOffset:`vec3u`,seaOffset:`vec2u`,hasSeabed:`u32`,seabedCorner:`vec2f`,seabedScale:`f32`,colliderCount:`u32`,machineCount:`u32`,frame:`u32`}),P=k(`SwellWave`,{slope:`vec2f`,phase:`f32`,frequency:`f32`,amplitude:`f32`,steepness:`f32`}),F=k(`FoamParticle`,{position:`vec3f`,life:`f32`,velocity:`vec3f`,wetness:`f32`}),I=k(`Collider`,{center:`vec3f`,shape:`u32`,extent:`vec3f`,radius:`f32`,velocity:`vec3f`,inverseMass:`f32`,angularVelocity:`vec3f`,steady:`f32`,keelGap:`f32`,rotation:`vec4f`,inverseInertia:`vec3f`,ballast:`vec3f`,push:`vec3f`,twist:`vec3f`,lift:`vec3f`,rise:`vec3f`,stillness:`f32`,lastVelocity:`vec3f`}),L=F.wgsl+A(F,`foam`),le=te(F,`foam`),ue=ne.map(([e,t])=>`vec2f(${e}, ${t})`).join(`, `),R=I.wgsl+A(I,`colliders`)+`const MAX_COLLIDERS = 24;
var<private> BUCKET_PROFILE: array<vec2f, ${ne.length}> = array(${ue});
`,de=`${P.wgsl}const MAX_SWELLS = 8u;
`,et=te(I,`colliders`),z=`// Shapes of the solids. Used by the solver to push water and by the renderer to draw them.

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
`,tt=`// Waves that cross the whole sea. They are an exact solution on their own, so they are simply added to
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
`,nt=`// Between the four nearest pixels, since this format cannot be sampled. \`place\` is in pixels. Outside of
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
`,rt={low:4e4,medium:9e4,high:2e5,ultra:4e5},it=4,at=3,ot=1e3,st=7,ct=2.5,lt=.5,ut=4194240,dt=4,en=65500,tn=1.005,nn=9.81,rn=2.5,an=1;function on(e){let{tank:t,cells:n,gravity:r,viscosity:i,maxFill:o}=e;if(B(`tank.width`,t.width),B(`tank.height`,t.height),B(`tank.depth`,t.depth),B(`cells`,n),!(o>0&&o<=1))throw new a(`invalid-option`,`maxFill must be greater than 0 and at most 1`);if(!(i>=0))throw new a(`invalid-option`,`viscosity cannot be negative`);let{window:s,stepSize:c=lt}=e;s&&(B(`detailArea.width`,s.width),B(`detailArea.depth`,s.depth),B(`detailArea.edge`,s.edge));let l={width:Math.min(s?.width??1/0,t.width),depth:Math.min(s?.depth??1/0,t.depth)},d=l.width*t.height*l.depth,{windowStep:p=1}=e,m=e=>s?Math.max(Math.round(e/p),1)*p:e,h=(e,t)=>Math.max(it,Math.round(e/t)),g=e=>[m(h(l.width,e)),h(t.height,e),m(h(l.depth,e))],_=sn(Math.cbrt(d/n),g),v=e=>h(e,_),y=g(_),b=s!==void 0&&(e.isEndless??!1),x=b?80:0,S=[Math.max(m(v(t.width)),y[0]+x),y[1],Math.max(m(v(t.depth)),y[2]+x)],[C,w,T]=u(S,_),E={width:C,height:w,depth:T},ee=Math.max(f(r),nn),D=Math.min(e.maxWaterDepth??E.height,E.height);B(`maxWaterDepth`,D);let O=ct*Math.sqrt(ee*D),k=c*_/O,A=Math.min(e.fillDepth??D,D)/O;return{tank:E,tankOrigin:[-E.width/2,0,-E.depth/2],cellSize:_,particleSpacing:_/Math.cbrt(4),timeStep:k,gridSize:y,worldSize:S,sea:s?{edgeWidth:Math.max(s.edge/_,at),isEndless:b,windowStep:p,isSmooth:e.smoothWindow??!0,horizon:Math.max(e.horizon??rn*Math.max(C,T),C,T)}:null,maxParticles:Math.min(Math.ceil(y[0]*y[1]*y[2]*4*o),ut),stiffness:4*c**2/st,viscosity:i,isLooped:e.isLooped??!1,densityCorrection:1-Math.exp(-k/(an*A))}}function sn(e,t){let[n,r,i]=t(e).map(e=>Math.ceil(e/dt));return n*r*i>en?sn(e*tn,t):e}function cn({stiffness:e},t,n){let r=4*n/e;if(r<=0)return t;let i=1-1/st;return((1+r*t)**i-1)/(r*i)}function B(e,t){if(!(t>0&&Number.isFinite(t)))throw new a(`invalid-option`,`${e} must be a positive number`)}function ln({cellSize:e}){return ot*e**3/4}function un(e){return e.timeStep**2/(ln(e)*e.cellSize)}var dn=`// Propellers and fins of floating solids. They act on the water around them, which acts back.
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
`,V=`// The grid is a window onto the tank. Usually it covers all of it and starts at zero.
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
`,er=64;function H(e,t,n,r){return W(e,U(e,t,n),r)}function U(e,t,n){let r=[N.wgsl,...n].join(`
`),i={label:t,layout:`auto`,compute:{module:e.createShaderModule({label:t,code:r})}};return new h(e,t,()=>e.createComputePipeline(i),()=>e.createComputePipelineAsync(i))}function W(e,t,n){return{pipeline:t,bindings:new x(()=>e.createBindGroup({label:t.label,layout:t.handle.getBindGroupLayout(0),entries:n.map((e,t)=>({binding:t,resource:`mapAsync`in e?{buffer:e}:e}))}))}}function G(e,t,n=1){e.setPipeline(t.pipeline.handle),e.setBindGroup(0,t.bindings.handle),e.dispatchWorkgroups(Math.ceil(n/er))}var K=k(`Machine`,{position:`vec3f`,collider:`u32`,direction:`vec3f`,kind:`u32`,thrust:`f32`,area:`f32`,angle:`f32`,isOutboard:`u32`}),tr=[1,0,0],nr=0,rr=1,ir=`${K.wgsl}
const MAX_MACHINES = 96;
const PROPELLER = ${nr}u;
`,ar=3.2,or=class{count=0;#e;#t;#n=new j(K,96);buffer;#r;#i=new WeakMap;constructor(e,t,n){this.#e=e,this.#t=t,this.buffer=e.createBuffer({label:`machines`,size:K.size*96,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.#r=H(e,`run machinery`,[ir,R,z,V,dn],[n.params,this.buffer,n.colliders,n.grid])}update(e,t){if(this.count=0,e.forEach((e,n)=>{if(e?.density!==void 0){for(let r of e.propellers??[]){let{position:e,direction:i=tr,radius:a,thrust:o,mount:s}=r;this.#a(n,nr,e,i,Math.PI*a**2,{thrust:o*un(this.#t),angle:this.#o(r,t),isOutboard:+(s===`outboard`)})}for(let{position:t,normal:r,area:i}of e.fins??[])this.#a(n,rr,t,r,i)}}),this.count===0)return;let{data:n}=this.#n;this.#e.queue.writeBuffer(this.buffer,0,n,0,this.count*K.size)}step(e){this.count>0&&G(e,this.#r)}destroy(){this.buffer.destroy()}#a(e,t,n,r,i,{thrust:a=0,angle:o=0,isOutboard:s=0}={}){if(this.count===96)return;let{cellSize:c}=this.#t;this.#n.set(this.count++,{position:u(n,1/c),collider:e,direction:m(r),kind:t,thrust:a,area:i/c**2,angle:o,isOutboard:s})}#o(e,t){let{radius:n,thrust:r}=e,i=Math.sqrt(2*Math.abs(r)/(ot*Math.PI*n**2)),a=Math.sign(r)*2*Math.PI*i/(ar*n),o=((this.#i.get(e)??0)+a*t)%(2*Math.PI);return this.#i.set(e,o),o}},sr=`// Water at rest stays at rest until something disturbs it.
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
`,q=`// Quadratic B-spline kernel over the 3x3x3 nodes around a particle. Nodes sit at cell centres.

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
`,cr=`// Moves the foam with the water. Runs once per frame, so velocities cover several substeps.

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
`,lr=`// Without a sea there is no window that water could come into, see calm.wgsl.
fn unrestAt(cell: vec2i) -> f32 {
  return 1.0;
}

fn holdBack(cell: vec3i) -> f32 {
  return 0.0;
}
`,J=`// Water outside the window: a height for every cell of the tank, and the flow between them.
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
`,ur=`// Water that is torn or folded at the surface takes in air. Runs once per frame.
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
`,dr=`// Turns the list of foam that the last frame made into the one that this frame goes through, and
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
`,ei=new Uint32Array([4,0,0,0,0,0,0]),ti=e=>`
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
`,ni=ti(`u32`),ri=class{buffer;capacity;liveOnly;list;spawns=!0;#e=!0;#t;#n;#r;#i;#a;#o;#s;constructor(e,t){this.#t=e,this.capacity=t.capacity,this.liveOnly=t.liveOnly;let{STORAGE:n,INDIRECT:r,COPY_DST:i,COPY_SRC:a}=GPUBufferUsage,o=(t,r,o)=>e.createBuffer({label:t,size:r,usage:o|n|i|a});this.buffer=o(`foam`,this.capacity*F.size,0),this.list=o(`foam list`,ei.byteLength+2*this.capacity*4,r),this.#n=o(`foam cursor`,4,0),this.#r=o(`foam move arguments`,12,r),this.#i=o(`no sea flows`,8,0),this.#c();let s=`const CAPACITY = ${this.capacity}u;
const LIVE_ONLY = ${this.liveOnly};
`+ti(`atomic<u32>`);this.#a=H(e,`start foam list`,[s,dr],[this.list,this.#r]);let c=t.sea?.columns;this.#o=H(e,`spawn foam`,[s,t.format.wgsl,...c?[V,J,sr]:[lr],L,le,ur],[t.params,t.particles,this.buffer,this.#n,this.list,...c?[c]:[]]),this.#s=H(e,`move foam`,[s,R,z,L,le,V,J,q,cr],[t.params,this.buffer,t.grid,t.colliders,this.list,t.sea?.flows??this.#i])}get enabled(){return this.#e}set enabled(e){this.#e&&!e&&this.clear(),this.#e=e}step(e,t){this.#e&&(G(e,this.#a),this.liveOnly?function(e,t,n){e.setPipeline(t.pipeline.handle),e.setBindGroup(0,t.bindings.handle),e.dispatchWorkgroupsIndirect(n,0)}(e,this.#s,this.#r):G(e,this.#s,this.capacity),this.spawns&&G(e,this.#o,t))}clear(){this.#c();let e=this.#t.createCommandEncoder({label:`clear foam`});e.clearBuffer(this.buffer),this.#t.queue.submit([e.finish()])}destroy(){this.buffer.destroy(),this.list.destroy(),this.#n.destroy(),this.#r.destroy(),this.#i.destroy()}#c(){this.#t.queue.writeBuffer(this.list,0,ei)}},ii=`// The list of particles to draw. Close to the camera, a loose one is in it several times: once for each of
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
`,ai=4,oi=class{#e;#t;#n;#r=null;constructor(e,t,n){this.#e=n;let r=n.reduce((e,t)=>e+t.size,0);this.#n=Array.from({length:ai},()=>e.createBuffer({label:`${t} readback`,size:r,usage:GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST})),this.#t=[...this.#n]}record(e){if(this.#r??=this.#t.pop()??null,!this.#r)return;let t=0;for(let{buffer:n,size:r}of this.#e)e.copyBufferToBuffer(n,0,this.#r,t,r),t+=r}finish(e){let t=this.#r;t&&(this.#r=null,t.mapAsync(GPUMapMode.READ).then(()=>{let n=new Float32Array(t.getMappedRange().slice(0));t.unmap(),this.#t.push(t),e(n)},()=>void 0))}destroy(){for(let e of this.#n)e.destroy()}},si=.15;function ci({position:e,rotation:t=g},{motion:n,time:r},i){let a=Math.min(Math.max(i-r,0),si),o=u(n.spin,a),s=f(o);return{position:c(e,u(n.velocity,a)),rotation:s<1e-6?t:v(_(o,s*180/Math.PI),t)}}var Y=[0,0,0],li=1.4,ui=class{buffer;#e;#t;#n;#r=Array.from({length:24},()=>null);#i=Y;#a=0;constructor(e,t){this.#e=e,this.#t=t;let n=I.size*24,{STORAGE:r,COPY_DST:i,COPY_SRC:a}=GPUBufferUsage;this.buffer=e.createBuffer({label:`colliders`,size:n,usage:r|i|a}),this.#n=new oi(e,`colliders`,[{buffer:this.buffer,size:n}])}get slots(){return this.#r.map(e=>e?.collider??null)}get count(){return this.#r.findLastIndex(e=>e!==null)+1}update(e,t){let n=new Set(e);this.#r.forEach((e,t)=>{e&&!n.has(e.collider)&&(this.#r[t]=null,this.#e.queue.writeBuffer(this.buffer,t*I.size,ea))});let r=new Set(this.#r.map(e=>e?.collider));for(let e of n){if(r.has(e))continue;let t=this.#r.indexOf(null);if(t===-1)break;let{position:n,rotation:i=g}=e;this.#r[t]={collider:e,position:n,rotation:i,startPosition:n,startRotation:i,force:e.force??Y,torque:e.torque??Y,lift:0,tilt:g,moving:!1,velocity:Y,spin:Y,changedAt:0,seen:null},this.#l(t,[0,0,0],[0,0,0])}this.#r.forEach((e,n)=>{e&&(this.#o(e,n,t),this.#s(e,n))})}set drift(e){this.#i=e}jump(e){this.#i=e,this.#r.forEach((e,t)=>this.#l(t,Y,Y))}reset(){this.#r.forEach((e,t)=>{e?.collider.density!==void 0&&(e.collider.position=e.position=e.startPosition,e.collider.rotation=e.rotation=e.startRotation,e.lift=0,e.tilt=g,this.#l(t,[0,0,0],[0,0,0]))})}recordRead(e){this.#r.some(e=>e?.collider.density!==void 0)&&this.#n.record(e)}finishRead(e){let t=this.#i,n=++this.#a;this.#n.finish(r=>this.#u(r,{drift:t,read:n,time:e}))}poseAt(e,t){let n=this.#r.find(t=>t?.collider===e);return!n?.seen||e.position!==n.position?null:ci(e,n.seen,t)}destroy(){this.buffer.destroy(),this.#n.destroy()}#o(e,t,n){let{position:r,rotation:i=g,density:a}=e.collider,o=r!==e.position||i!==e.rotation;if(!o&&!e.moving)return;let{cellSize:s,timeStep:c}=this.#t,d=l(r,e.position),p=f(d)*c>li*s*n,m=a===void 0&&o&&!p&&n>0;m?(e.velocity=u(d,1/n),e.spin=function(e,t,n){if(n<=0)return[0,0,0];let[r,i,a,o]=t,[s,c,l,u]=[-e[0],-e[1],-e[2],e[3]],d=o*s+r*u+i*l-a*c,f=o*c-r*l+i*u+a*s,p=o*l+r*c-i*s+a*u,m=o*u-r*s-i*c-a*l,h=Math.hypot(d,f,p);if(h<1e-9)return[0,0,0];let g=2*Math.atan2(h,Math.abs(m))*Math.sign(m||1)/h/n;return[d*g,f*g,p*g]}(e.rotation,i,n)):(a===void 0||p||!e.moving)&&(e.velocity=e.spin=Y);let{velocity:h,spin:_}=e;e.position=r,e.rotation=i,e.moving=m,this.#l(t,h,_)}#s(e,t){let{force:n=Y,torque:r=Y}=e.collider;if(n===e.force&&r===e.torque)return;e.force=n,e.torque=r;let{offsets:i,size:a}=I,o=new j(I);o.set(0,this.#c(e)),this.#e.queue.writeBuffer(this.buffer,t*a+i.push,o.data,i.push,i.lift-i.push)}#c({force:e,torque:t}){let n=un(this.#t);return{push:u(e,n),twist:u(t,n/this.#t.cellSize)}}#l(e,t,n){var r;let i=this.#r[e];if(!i)return;i.changedAt=this.#a,i.seen=null;let{collider:o}=i;o.motion&&={velocity:t,spin:n};let s=v(y(i.tilt),i.rotation),d=l(i.position,[0,i.lift,0]),{cellSize:p,timeStep:m,tankOrigin:h}=this.#t,g=u(se(o),1/p),_=function(e){let{density:t}=e;if(t===void 0)return null;if(!(t>0))throw new a(`invalid-option`,`density must be greater than 0`);if(e.shape===`sphere`){let n=4/3*t*Math.PI*e.radius**3,r=.4*n*e.radius**2;return{mass:n,inertia:[r,r,r]}}let[n,r,i]=e.size,o=t*n*r*i*(e.shape===`boat`?re[ie(e)]:1);return{mass:o,inertia:[o*(r*r+i*i)/12,o*(n*n+i*i)/12,o*(n*n+r*r)/12]}}(o),b=ln(this.#t),x=e=>b*p**2/e,S=new j(I);S.set(0,{center:u(l(d,c(h,this.#i)),1/p),shape:(r=o).shape===`boat`?M[ie(r)]:r.shape===`box`&&r.hollow?M.container:M[r.shape],extent:g,radius:f(g),velocity:u(t,m/p),lastVelocity:u(t,m/p),inverseMass:_?b/_.mass:0,angularVelocity:u(n,m),steady:this.#t.sea?Math.min(Math.max(Number(o.steady??0),0),1):0,keelGap:o.shape===`boat`&&this.#t.sea?(o.keelGap??0)/p:0,rotation:s,ballast:u(function(e){if(e.ballast)return e.ballast;if(e.shape!==`boat`)return[0,0,0];let[t,n]=se(e);return[-ce.aft*t,-ce.depth*n,0]}(o),1/p),inverseInertia:_?_.inertia.map(x):Y,...this.#c(i)}),this.#e.queue.writeBuffer(this.buffer,e*I.size,S.data)}#u(e,{drift:t,read:n,time:r}){let{cellSize:i,timeStep:a}=this.#t,o=c(this.#t.tankOrigin,t),{offsets:s,size:l}=I;this.#r.forEach((t,d)=>{if(t?.collider.density===void 0||t.changedAt>=n||t.collider.position!==t.position)return;let p=d*l/4,m=t=>e[p+t/4],{center:h,rotation:y,lift:b,rise:x}=s,S=e=>[m(e),m(e+4),m(e+8)],C=di(S(b)),w=f(C);t.lift=m(b)*i,t.tilt=w>0?_(C,w*180/Math.PI):g,t.collider.position=t.position=[m(h)*i+o[0],m(h+4)*i+o[1]+t.lift,m(h+8)*i+o[2]],t.collider.rotation=t.rotation=v(t.tilt,[...S(y),m(y+12)]);let{velocity:T,angularVelocity:E}=s;t.collider.motion={velocity:u(c(S(T),[0,m(x),0]),i/a),spin:u(c(S(E),di(S(x))),1/a)},t.seen={motion:t.collider.motion,time:r}})}},di=([,e,t])=>[-t,0,e],ea=new ArrayBuffer(I.size),ta=`// Like shift-particles.wgsl, for solids.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> colliders: array<Collider, MAX_COLLIDERS>;

@compute @workgroup_size(MAX_COLLIDERS)
fn main(@builtin(global_invocation_id) id: vec3u) {
  colliders[id.x].center -= vec3f(params.shift);
}
`,na=`// Like shift-particles.wgsl, for foam.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> foam: array<FoamParticle>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < arrayLength(&foam)) {
    foam[id.x].position -= vec3f(params.shift);
  }
}
`,ra=`// The tank moved through an endless sea: everything that stays in place gets a new position in it.

@group(0) @binding(0) var<uniform> params: SimulationParams;
@group(0) @binding(1) var<storage, read_write> particles: array<ParticleRow>;

@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3u) {
  if (id.x < params.particleCount) {
    placeParticle(id.x, particlePosition(id.x) - vec3f(params.shift));
  }
}
`,ia=`// The sea stays where it is in memory. Only the part that just came into the tank starts out flat.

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
`,aa=16,oa=class{#e;#t;#n;#r;constructor(e,t,n){let{params:r,particles:i,format:a,colliders:o,foam:s,sea:c}=n;this.#e=t,this.#t=s.size/F.size,this.#n=t.worldSize[0]*t.worldSize[2],this.#r={particles:H(e,`shift particles`,[a.wgsl,a.storeWgsl,ra],[r,i]),foam:H(e,`shift foam`,[F.wgsl,na],[r,s]),colliders:H(e,`shift colliders`,[R,ta],[r,o]),sea:H(e,`shift sea`,[V,J,ia],[r,c.heights,c.flows])}}shiftTowards([e,t]){let{cellSize:n}=this.#e,r=e=>Math.trunc(e/n/aa)*aa;return[r(e),r(t)]}record(e,t){G(e,this.#r.particles,t),G(e,this.#r.foam,this.#t),G(e,this.#r.colliders),G(e,this.#r.sea,this.#n)}};function sa([e,t],n){let r=(e,t)=>(e%t+t)%t;return[r(e,n[0]),r(t,n[2])]}var ca=k(`Particle`,{position:`vec3f`,density:`f32`,velocity:`vec3f`,id:`u32`,affine:`mat3x3f`,twist:`mat3x3f`}),la=(e,t,n)=>`
${ca.wgsl}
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
`,ua=`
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
`,da=(e,t)=>({rows:t?6:5,capacity:e,densityAtRest:new Uint32Array(new Float32Array([4]).buffer)[0],readDensity:e=>new Float32Array(new Uint32Array([e]).buffer)[0],wgsl:`${la(t?6:5,e,t)}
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
`,storeWgsl:`${ua}
fn storeParticle(index: u32, item: Particle) {
  particles[index] = bitcast<vec4u>(vec4f(item.position, item.density));
  storeVelocity(index, item.velocity);
  storeTwist(index, item.twist);
  particles[2u * ROW + index] = bitcast<vec4u>(vec4f(item.affine[0], 0.0));
  particles[3u * ROW + index] = bitcast<vec4u>(vec4f(item.affine[1], 0.0));
  particles[4u * ROW + index] = bitcast<vec4u>(vec4f(item.affine[2], 0.0));
}
`}),eo=(e,t)=>({rows:t?4:3,capacity:e,densityAtRest:0,readDensity:e=>4+new Float16Array(new Uint32Array([e]).buffer)[0],wgsl:`${la(t?4:3,e,t)}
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
`,storeWgsl:`${ua}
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
`});function to(e,t,n=!1){return e?eo(t,n):da(t,n)}function no({rows:e,capacity:t}){return e*t*16}var ro=`// Velocity and height of the water at its surface, for every column of the grid.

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
`,io=`// Waves too short for the grid, as heights on top of the surface of the particles.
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
`,ao=8,oo=class{#e;#t;#n;#r;#i;#a;#o=0;constructor(e,{gridSize:t},n){this.#e=e;let[r,,i]=t;this.#a=r*i;let a=()=>e.createTexture({label:`ripples`,size:[r*n.detail,i*n.detail],format:`rgba16float`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.COPY_DST|GPUTextureUsage.COPY_SRC});this.#t=[a(),a()],this.#n=e.createBuffer({label:`surface flow`,size:this.#a*16,usage:GPUBufferUsage.STORAGE}),this.#r=H(e,`find flow`,[V,ro],[n.params,n.grid,this.#n]);let o=U(e,`move ripples`,[R,z,V,io]),s=e.createSampler({magFilter:`linear`,minFilter:`linear`,addressModeU:`repeat`,addressModeV:`repeat`}),[c,l]=this.#t.map(e=>e.createView()),u=(t,r)=>W(e,o,[n.params,this.#n,n.colliders,t,s,r]);this.#i=[u(c,l),u(l,c)]}get current(){return this.#o}get textures(){return this.#t}step(e){G(e,this.#r,this.#a);let{pipeline:t,bindings:n}=this.#i[this.#o],{width:r,height:i}=this.#t[0];e.setPipeline(t.handle),e.setBindGroup(0,n.handle),e.dispatchWorkgroups(Math.ceil(r/ao),Math.ceil(i/ao)),this.#o=+(this.#o===0)}clear(){for(let e of this.#t){let{width:t,height:n}=e,r=t*8;this.#e.queue.writeTexture({texture:e},new Uint8Array(r*n),{bytesPerRow:r},[t,n])}}destroy(){for(let e of this.#t)e.destroy();this.#n.destroy()}},so=`// The way back: replaces every value by the sum of all values before it. \`sums\` already holds that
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
`,co=`// One level of a prefix sum: adds up every block of values.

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
`,lo=64,uo=class{#e=[];#t=[];constructor(e,t,n){let r=[],i=[],a=`const BLOCK_SIZE = ${lo}u;
`,o=t,s=n;do{s=Math.ceil(s/lo);let t=e.createBuffer({label:`prefix sums`,size:s*4,usage:GPUBufferUsage.STORAGE});if(this.#e.push(t),s>1){let n=H(e,`sum blocks`,[a,co],[o,t]);r.push({stage:n,blocks:s})}let n=H(e,`spread sums`,[a,so],[o,t]);i.unshift({stage:n,blocks:s}),o=t}while(s>1);this.#t=[...r,...i]}run(e){for(let{stage:t,blocks:n}of this.#t)G(e,t,n)}destroy(){for(let e of this.#e)e.destroy()}},es=`// Counts the particles with each sort key.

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
`,ts=`// Copies every particle to its place among the sorted ones. Copies whole rows, so it does not matter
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
`,ns=`// Sorts into blocks of 4 x 4 x 4 cells, and inside of those into 4 bars along x. The 64 particles of a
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
`,rs=4,is=class{#e;#t;#n;#r;#i;#a;#o;constructor(e,{params:t,particles:n,format:r,gridSize:i}){let{STORAGE:a,COPY_DST:o,COPY_SRC:s}=GPUBufferUsage,c=i.reduce((e,t)=>e*Math.ceil(t/rs)*rs,1);this.#e=n,this.#r=r,this.#t=e.createBuffer({label:`sorted particles`,size:n.size,usage:a|s}),this.#n=e.createBuffer({label:`particles per key`,size:c*4,usage:a|o}),this.#i=H(e,`count particles`,[V,ns,r.wgsl,es],[t,n,this.#n]),this.#a=new uo(e,this.#n,c),this.#o=H(e,`scatter particles`,[V,ns,r.wgsl,ts],[t,n,this.#t,this.#n])}record(e,t){e.clearBuffer(this.#n);let n=e.beginComputePass({label:`sort particles`});G(n,this.#i,t),this.#a.run(n),G(n,this.#o,t),n.end();let{rows:r,capacity:i}=this.#r;for(let n=0;n<r;n++){let r=n*i*16,a=t*16;e.copyBufferToBuffer(this.#t,r,this.#e,r,a)}}destroy(){this.#t.destroy(),this.#n.destroy(),this.#a.destroy()}},as=`// What sum-columns.wgsl hands to sea-columns.wgsl.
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
`,os=`// Parked particles come up in the inlets if water is missing, and others are parked if there is too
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
`,ss=`// Adds up the level of the particles along the open sides of the window, away from everything that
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
`,cs=`// After the window moved: particles that it left behind come in on the other side, as still water.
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
`,ls=`// Works out how much water the window is missing, or has too much of. Somebody may have dug a canal in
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
`,us=`// Looks up the land below every cell of the sea: its height in cells, and the share of the swell there.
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
`,ds=`// Turns the sums of sum-columns.wgsl into the height and flow of every column, with a small blur.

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
`,ec=`// Water flows from high to low. \`flows[i]\` are the speeds into cell i from the cells before it.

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
`,tc=`// Water that flows into a cell raises it.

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
`,nc=`// Everything a renderer needs to know about the sea, in cells:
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
`,rc=`// Floating solids at sea. Outside the window there are no particles to carry them, so there they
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
`,ic=`// After the window moved: the sea takes over the water that particles gave up, and hands back what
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
`,ac=`// Pulls water near the pointer ray towards the pointer's velocity.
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
`,Z=`// How far the level along the open sides of the window is from that of the sea.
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
`,oc=`// Adds up the momentum and mass of the particles in every column of the window, and finds out where the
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
`,sc=8,cc=8,lc=24,uc=20,dc=8,el=20,tl=class{map;#e;#t;#n;heights;#r;columns;flows;swells;#i;#a=!1;#o=!0;#s;#c;#l;#u;#d;#f;#p;#m;#h;#g;#_;constructor(e,t,n){let{worldSize:r,gridSize:i}=t,{params:a,particles:o,format:s,grid:c,colliders:l,seabed:u}=n;this.#e=e,this.#t=r[0]*r[2],this.#n=i[0]*i[2];let d=(t,n)=>e.createBuffer({label:t,size:n,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST|GPUBufferUsage.COPY_SRC});this.#r=d(`column sums`,this.#n*lc),this.columns=d(`water columns`,this.#n*uc),this.heights=d(`sea heights`,this.#t*sc),this.flows=d(`sea flows`,this.#t*cc),this.#l=d(`arrivals`,Uint32Array.BYTES_PER_ELEMENT),this.#i=d(`sea beds`,this.#t*dc),this.swells=e.createBuffer({label:`swells`,size:P.size*8,usage:GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST}),this.map=e.createTexture({label:`sea map`,size:[r[0],r[2]],format:`rgba16float`,usage:GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.TEXTURE_BINDING});let f=[V,J],p=de+tt,m=this.#i;if(this.#s=H(e,`sea beds`,[...f,nt,us],[a,m,u.createView()]),this.#c=H(e,`move window`,[...f,s.wgsl,s.storeWgsl,R,z,cs],[a,o,m,l,this.#l]),this.#u=H(e,`sea takes over`,[...f,X,ic],[a,this.columns,this.heights,this.flows,m]),this.#d=H(e,`sea flows`,[...f,X,ac,ec],[a,this.columns,this.heights,this.flows,m]),this.#f=H(e,`sea heights`,[...f,X,tc],[a,this.columns,this.flows,this.heights,m]),this.#p=H(e,`sea solids`,[...f,X,p,R,z,rc],[a,l,this.heights,this.swells,m,this.columns]),n.hasSeabed){let t=d(`tide`,el),n=d(`inlets`,this.#n*Uint32Array.BYTES_PER_ELEMENT);this.#h={buffer:t,inlets:n,measure:H(e,`measure tide`,[...f,R,z,Z,ss],[a,this.columns,m,l,t,n]),plan:H(e,`plan tide`,[Z,ls],[a,t]),follow:H(e,`follow tide`,[...f,s.wgsl,s.storeWgsl,Z,os],[a,o,this.columns,t,n])}}else this.#h=null;this.#m=H(e,`sum columns`,[...f,R,z,as,oc],[a,c,this.#r,m,this.columns,l]),this.#g=H(e,`sea columns`,[...f,as,ds],[a,this.#r,this.columns,m]),this.#_=H(e,`sea map`,[...f,X,p,nc],[a,this.columns,this.heights,this.swells,this.map.createView(),m])}markBedsOld(){this.#o=!0}noticeSeabed(){this.#o=this.#a=!0}prepare(e){this.#o&&G(e,this.#s,this.#t),this.#o=!1}expectArrivals(e){e.clearBuffer(this.#l)}moveWindow(e,t){G(e,this.#u,this.#t),G(e,this.#c,t)}leaveHulls(e,t){G(e,this.#c,t)}substep(e){G(e,this.#d,this.#t),G(e,this.#f,this.#t),G(e,this.#p)}finish(e,t){G(e,this.#m,this.#n),G(e,this.#g,this.#n),this.#h&&this.#a&&(G(e,this.#h.measure,this.#n),G(e,this.#h.plan),G(e,this.#h.follow,t)),G(e,this.#_,this.#t)}clear(){let e=this.#e.createCommandEncoder({label:`clear sea`});for(let t of[this.columns,this.heights,this.flows])e.clearBuffer(t);this.#h&&e.clearBuffer(this.#h.buffer),this.#e.queue.submit([e.finish()])}destroy(){let{heights:e,flows:t}=this;for(let n of[this.#r,this.columns,e,t,this.#i,this.#l])n.destroy();this.#h?.buffer.destroy(),this.#h?.inlets.destroy(),this.swells.destroy(),this.map.destroy()}},Q=.4,nl=1024,rl=class{texture;pixel;#e;#t;#n;constructor(e,t){let{width:n,depth:r}=t??{width:Q,depth:Q};this.pixel=Math.max(Q,Math.max(n,r)/nl);let[i,a]=[Math.ceil(n/this.pixel),Math.ceil(r/this.pixel)];this.#e=[i*this.pixel,a*this.pixel],this.texture=e.createTexture({label:`seabed`,size:[i,a],format:`rg32float`,usage:GPUTextureUsage.TEXTURE_BINDING|GPUTextureUsage.STORAGE_BINDING|GPUTextureUsage.COPY_DST});let o=new Float32Array(i*a*2);for(let e=0;e<a;e++)for(let n=0;n<i;n++){let r=(n+.5)*this.pixel-this.#e[0]/2,a=(e+.5)*this.pixel-this.#e[1]/2,s=(e*i+n)*2;o[s]=t?.height(r,a)??0,o[s+1]=t?.exposure?.(r,a)??1}this.#t=e,this.#n=o,this.restore()}get corner(){return[-this.#e[0]/2,-this.#e[1]/2]}restore(){let{width:e,height:t}=this.texture,n={bytesPerRow:e*8};this.#t.queue.writeTexture({texture:this.texture},this.#n,n,[e,t])}pixelAt(e,t){return[(e+this.#e[0]/2)/this.pixel,(t+this.#e[1]/2)/this.pixel]}destroy(){this.texture.destroy()}},il=`// WGSL has no floating point atomics, so particles add to the grid in fixed point.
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
`,al=`// Step 4 of 4: particles read the new velocity back from the grid and move.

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
`,ol=`// Step 3 of 4: floating solids react to the water, fall, turn and bounce off the tank, if it has walls.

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
`,sl=`// Step 1 of 4: every particle adds its mass, momentum and internal forces to nearby grid nodes.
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
`,cl=`// Gives a floating solid momentum at a point that is \`arm\` away from its centre. What it takes from the
// water this way is what makes things float.
fn react(index: u32, arm: vec3f, momentum: vec3f) {
  let torque = cross(arm, momentum) / colliders[index].radius;
  for (var axis = 0; axis < 3; axis++) {
    atomicAdd(&reactions[index].force[axis], i32(round(momentum[axis] * REACTION_SCALE)));
    atomicAdd(&reactions[index].torque[axis], i32(round(torque[axis] * REACTION_SCALE)));
  }
}
`,$=`// What the water did to each floating solid during a substep, in fixed point.
//
// Torque is divided by the solid's radius, so it stays in the same range as the force.
const REACTION_SCALE = 16384.0;

struct Reaction {
  force: array<atomic<i32>, 3>,
  torque: array<atomic<i32>, 3>,
}
`,ll=`// Replaces the oldest particles by new ones. Only needed once sorting has mixed up the order.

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
`,ul=`// Step 2 of 4: turn accumulated momentum into velocity, then apply gravity, stirring and solids.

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
`,dl=`// Lists the particles that can be seen: those without full cells all around them.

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
`,eu=2**16,tu=8,nu=`
const MOST_SPLIT = ${eu}u;
struct SurfaceList {
  vertexCount: u32,
  count: atomic<u32>,
  firstVertex: u32,
  firstInstance: u32,
  splitCount: atomic<u32>,
  padding: array<u32, 3>,
  particles: array<u32>,
}
`,ru=new Uint32Array([4,0,0,0,0,0,0,0]),iu=class{buffer;#e;#t;#n;constructor(e,{params:t,particles:n,grid:r,format:i,maxParticles:a}){this.#e=e;let{STORAGE:o,INDIRECT:s,COPY_DST:c,COPY_SRC:l}=GPUBufferUsage;this.buffer=e.createBuffer({label:`surface particles`,size:ru.byteLength+(a+eu*tu)*4,usage:o|s|c|l}),this.#t=e.createBuffer({label:`viewer`,size:16,usage:GPUBufferUsage.UNIFORM|c}),this.#n=H(e,`find surface`,[V,i.wgsl,ii,nu,dl],[t,n,r,this.buffer,this.#t])}setViewer(e,t){this.#e.queue.writeBuffer(this.#t,0,new Float32Array([...e,t]))}reset(){this.#e.queue.writeBuffer(this.buffer,0,ru)}step(e,t){G(e,this.#n,t)}destroy(){this.buffer.destroy(),this.#t.destroy()}};function au(e,{cellSize:t,timeStep:n},{time:r,corner:i,depth:a,gravity:o}){let s=new j(P,8);return e.slice(0,8).forEach(({height:e,length:c,direction:l},u)=>{let d=Math.hypot(...l);if(!(e>0&&c>0&&d>0))return;let f=l[0]/d,p=l[1]/d,m=2*Math.PI/c,h=Math.sqrt(Math.max(o,0)*m*Math.tanh(m*a)),g=m*(f*i[0]+p*i[2])-h*r;s.set(u,{slope:[f*m*t,p*m*t],phase:g%(2*Math.PI),frequency:h*n,amplitude:e/2/t,steepness:m*e/2})}),s.data}var ou=({sea:e})=>e?.isSmooth?e.windowStep/2:0;function su({gridSize:e,worldSize:t,tankOrigin:n,cellSize:r,sea:i},a){let o=(a,o)=>{let s=i?.windowStep??1,c=(o-n[a])/r-e[a]/2,l=Math.round(c/s)*s;return Math.min(Math.max(l,0),t[a]-e[a])},s=(i,a)=>{let o=(a-n[i])/r-e[i]/2;return Math.min(Math.max(o,0),t[i]-e[i])},c=o(0,a[0]),l=o(2,a[1]),u=e=>e||i?.isEndless?1:0;return{origin:[c,0,l],smoothOrigin:i?.isSmooth?[s(0,a[0]),s(2,a[1])]:[c,l],openSides:[u(c>0),u(l>0),u(c+e[0]<t[0]),u(l+e[2]<t[2])]}}var cu=2**18,lu=R+z,uu=$,du=16,ed=16,td=24,nd=.02,rd=.08,id=.12,ad=.15,od=class{device;config;particleBuffer;colliders;foam;ripples;format;surface;sea;sortInterval=0;findsSurface=!1;gridBuffer;reactionBuffer;coupled=[];#e=new j(N);#t;#n;#r;#i;#a;#o;#s;machinery;#c=null;#l=0;#u=!1;#d=0;#f=0;#p=null;#m=0;#h=!1;#g=!1;#_;#v=[0,0];#y;#b=[0,0];#x=null;seabed;#S;#C=[];#w=null;#T=0;#E=0;constructor(e,t,n={}){this.device=e,this.config=t;let{gridSize:r,maxParticles:i}=t;this.format=to(n.compactParticles??!1,i,n.keepSwirls??!1),this.#_=su(t,this.#v),this.#S=n.seabed!==void 0,this.seabed=new rl(e,n.seabed??null),this.#r=r[0]*r[1]*r[2];let a=(t,n,r)=>e.createBuffer({label:t,size:n,usage:r}),{STORAGE:o,UNIFORM:s,COPY_DST:c,COPY_SRC:l}=GPUBufferUsage;this.particleBuffer=a(`particles`,no(this.format),o|c|l),this.#n=a(`grid accumulator`,this.#r*du,o),this.gridBuffer=a(`grid`,this.#r*ed,o),this.#t=a(`simulation params`,N.size,s|c),this.reactionBuffer=a(`collider reactions`,24*td,o),this.colliders=new ui(e,t),this.#e.set(0,{gridSize:r,restDensity:4,stiffness:t.stiffness,timeStep:t.timeStep,cellSize:t.cellSize,densityCorrection:t.densityCorrection,isLooped:+!!t.isLooped,streamStrength:1-Math.exp(-t.timeStep/rd),streamReach:r[0]*id,hasSea:+!!t.sea,worldSize:t.worldSize,edgeWidth:t.sea?.edgeWidth??2,isEndless:+!!t.sea?.isEndless,hasSeabed:+!!this.#S,seabedScale:t.cellSize/this.seabed.pixel}),this.setViscosity(t.viscosity),this.setFoamSpeed(1);let u={params:this.#t,particles:this.particleBuffer,format:this.format,grid:this.gridBuffer,colliders:this.colliders.buffer};this.sea=t.sea&&new tl(e,t,{...u,seabed:this.seabed.texture,hasSeabed:this.#S});let d=[R,z];this.#i=H(e,`particles to grid`,[V,this.format.wgsl,q,il,sl],[this.#t,this.particleBuffer,this.#n]),this.#a=H(e,`update grid`,[...d,V,ac,il,$,cl,...this.sea?[J,sr]:[lr],ul],[this.#t,this.#n,this.gridBuffer,this.colliders.buffer,this.reactionBuffer,...this.sea?[this.sea.columns]:[]]),this.#o=H(e,`move colliders`,[...d,V,et,$,ol],[this.#t,this.colliders.buffer,this.reactionBuffer]),this.#s=H(e,`grid to particles`,[...d,V,this.format.wgsl,this.format.storeWgsl,q,al],[this.#t,this.particleBuffer,this.gridBuffer,this.colliders.buffer]),this.machinery=new or(e,t,u),this.foam=new ri(e,{...u,sea:this.sea,capacity:Math.min(n.maxFoam??cu,i),liveOnly:n.liveFoamOnly??!0});let f=n.rippleDetail??0;this.ripples=f>0?new oo(e,t,{...u,detail:f}):null,this.surface=new iu(e,{...u,maxParticles:i}),this.#y=this.sea&&t.sea?.isEndless?new oa(e,t,{...u,foam:this.foam.buffer,sea:this.sea}):null}get particleCount(){return this.#l}get surfaceIsCurrent(){return this.#g}get coveredArea(){let{cellSize:e,gridSize:t}=this.config,n=c(this.#D,u(this.#_.origin,e));return{min:n,max:c(n,u(t,e))}}get drawnArea(){let{cellSize:e,gridSize:t}=this.config,n=ou(this.config),[r,i]=this.#_.smoothOrigin,a=this.#D,o=[a[0]+(r+n)*e,a[2]+(i+n)*e];return{min:o,max:[o[0]+(t[0]-2*n)*e,o[1]+(t[2]-2*n)*e]}}get drift(){let[e,t]=this.#b;return[e*this.config.cellSize,0,t*this.config.cellSize]}get gridStart(){let{origin:e}=this.#_;return[e[0]+this.#b[0],e[2]+this.#b[1]]}get driftCells(){return this.#b}get#D(){return c(this.config.tankOrigin,this.drift)}get waterDepth(){return cn(this.config,this.#O,this.#f)*this.config.cellSize}settledHeight(e,t){let{cellSize:n}=this.config,r=e=>cn(this.config,e/n,this.#f)*n;return r(t)-r(Math.max(t-e,0))}get#O(){let{gridSize:e}=this.config;return this.#l/(4*e[0]*e[2])}moveWindow(e){this.#v=e,this.#l>0||(this.#j().some(e=>e!==0)&&this.colliders.jump(this.drift),this.sea?.markBedsOld())}noticeSeabed(){this.sea?.noticeSeabed()}setSwells(e){this.#C=e}leaveHulls(){this.#u=!0}addParticles(e,t=[0,0,0]){let{maxParticles:n}=this.config,r=Math.min(e.length/3,n);if(r===0)return;let i=this.#P(e,r,t);this.#h&&this.#l===n?this.#I(i,r):this.#F(i,r),this.#d=(this.#d+r)%n,this.#l=Math.min(this.#l+r,n),this.#g=!1}clear(){this.#x=null,this.#l=0,this.#d=0,this.#h=!1,this.#m=0,this.#g=!1,this.foam.clear(),this.ripples?.clear(),this.sea?.clear()}setGravity(e){let{timeStep:t,cellSize:n}=this.config,[r,i,a]=u(e,t**2/n);this.#f=-i,this.#y?this.#e.set(0,{gravity:[0,i,0]}):this.#e.set(0,this.sea?{gravity:[0,i,0],tilt:[r,a]}:{gravity:[r,i,a]})}setViscosity(e){let{timeStep:t,cellSize:n}=this.config,r=e*t/n**2;this.#e.set(0,{viscosity:Math.min(r,ad)})}setStream(e){this.#e.set(0,{streamSpeed:this.#L([e,0,0])[0]})}setFoamSpeed(e){this.#e.set(0,{foamSpeed:e})}setStir(e){this.#w=e}#k(){let e=this.#w;e?this.#e.set(0,{stirOrigin:function(e,t){let{tankOrigin:n,cellSize:r}=e;return[(t[0]-n[0])/r,(t[1]-n[1])/r,(t[2]-n[2])/r]}(this.config,l(e.origin,this.drift)),stirDirection:e.direction,stirRadius:e.radius/this.config.cellSize,stirVelocity:this.#L(e.velocity),stirStrength:1-Math.exp(-this.config.timeStep/nd)}):this.#e.set(0,{stirStrength:0})}setColliders(e,t){this.colliders.update(e,t),this.machinery.update(this.colliders.slots,t)}placeGrid(e){if(this.#x||!this.#A(e))return;let t=this.#_;this.#x={previous:t,shift:this.#j()}}get isJumping(){let{sea:e}=this.config;if(!e||!this.#x)return!1;let{previous:t,shift:n}=this.#x,{origin:r}=this.#_,i=Math.abs(r[0]+n[0]-t.origin[0]),a=Math.abs(r[2]+n[1]-t.origin[2]);return Math.max(i,a)>e.edgeWidth}#A(e){return e>0&&(this.#l>0||this.coupled.length>0)}step(e,t){let n=this.#l>0;if(!this.#A(t))return;this.placeGrid(t);let{previous:r,shift:i}=this.#x;this.#x=null;let[a,o]=i,s=a!==0||o!==0,c=l(r.origin,[a,0,o]),u=sa(this.#b,this.config.gridSize);s&&(this.colliders.drift=this.drift,this.sea?.markBedsOld()),this.#k(),this.#M(t);let d=ou(this.config);if(this.#e.set(0,{particleCount:this.#l,substeps:t,frame:this.#E++,waterDepth:this.waterDepth/this.config.cellSize,unsquashedDepth:this.#O,windowOrigin:this.#_.origin,openSides:this.#_.openSides,previousOrigin:c,previousOpenSides:r.openSides,drawnOrigin:this.#_.smoothOrigin.map(e=>e+d),drawnInset:d,isFresh:+!!this.#u,shift:[a,0,o],gridOffset:[u[0],0,u[1]],colliderCount:this.colliders.count,machineCount:this.machinery.count,seaOffset:sa(this.#b,this.config.worldSize),seabedCorner:this.seabed.pixelAt(this.#D[0],this.#D[2])}),this.device.queue.writeBuffer(this.#t,0,this.#e.data),s){let t=e.beginComputePass({label:`drift`});this.#y?.record(t,this.#l),t.end()}this.#N(e);let f=this.#_.origin.some((e,t)=>e!==c[t]);f&&this.sea?.expectArrivals(e);let p=e.beginComputePass({label:`fluid simulation`});this.sea?.prepare(p),f?this.sea?.moveWindow(p,this.#l):this.#u&&this.sea?.leaveHulls(p,this.#l),this.#u=!1;for(let e=0;e<t;e++){n&&G(p,this.#i,this.#l),G(p,this.#a,this.#r),this.machinery.step(p);for(let e of this.coupled)e(p);G(p,this.#o),this.sea?.substep(p),n&&G(p,this.#s,this.#l)}n&&(this.foam.step(p,this.#l),this.ripples?.step(p)),this.sea?.finish(p,this.#l),this.findsSurface&&n&&(this.surface.reset(),this.surface.step(p,this.#l)),this.#g=this.findsSurface&&n,p.end()}destroy(){this.particleBuffer.destroy(),this.#n.destroy(),this.gridBuffer.destroy(),this.#t.destroy(),this.reactionBuffer.destroy(),this.colliders.destroy(),this.machinery.destroy(),this.foam.destroy(),this.ripples?.destroy(),this.surface.destroy(),this.sea?.destroy(),this.seabed.destroy(),this.#p?.destroy()}#j(){let{cellSize:e}=this.config,t=()=>[this.#v[0]-this.#b[0]*e,this.#v[1]-this.#b[1]*e],n=this.#y?.shiftTowards(t())??[0,0];return this.#b=[this.#b[0]+n[0],this.#b[1]+n[1]],this.#_=su(this.config,t()),n}#M(e){let{timeStep:t,cellSize:n}=this.config;if(this.#T+=e*t,!this.sea)return;let r=au(this.#C,this.config,{time:this.#T,corner:this.#D,depth:this.waterDepth,gravity:this.#f*n/t**2});this.device.queue.writeBuffer(this.sea.swells,0,r)}#N(e){this.sortInterval<=0||this.#m-->0||(this.#m=this.sortInterval-1,this.#p??=new is(this.device,{params:this.#t,particles:this.particleBuffer,format:this.format,gridSize:this.config.gridSize}),this.#p.record(e,this.#l),this.#h=!0)}#P(e,t,n){let{rows:r,densityAtRest:i}=this.format,{cellSize:a,maxParticles:o}=this.config,s=this.#D,c=new Uint32Array(t*r*16/4),l=new Float32Array(c.buffer),u=this.#L(n);for(let n=0;n<t;n++){let r=4*n;for(let t=0;t<3;t++){let i=e[n*3+t];l[r+t]=(i-s[t])/a}c[r+3]=i;let d=4*(t+n);l.set(u,d),c[d+3]=(this.#d+n)%o}return c}#F(e,t){let{rows:n,capacity:r}=this.format,{queue:i}=this.device,a=Math.min(t,r-this.#d);for(let o=0;o<n;o++){let n=o*t*16,s=o*r*16,c=a*16,l=s+this.#d*16;if(i.writeBuffer(this.particleBuffer,l,e.buffer,n,c),a<t){let r=t*16-c;i.writeBuffer(this.particleBuffer,s,e.buffer,n+c,r)}}}#I(e,t){let n=new Uint32Array([this.#d,t,0,0]),r=this.device.createBuffer({label:`incoming particles`,size:n.byteLength+e.byteLength,usage:GPUBufferUsage.STORAGE|GPUBufferUsage.COPY_DST});this.device.queue.writeBuffer(r,0,n),this.device.queue.writeBuffer(r,n.byteLength,e),this.#c??=U(this.device,`recycle particles`,[this.format.wgsl,ll]);let i=W(this.device,this.#c,[r,this.particleBuffer]),a=this.device.createCommandEncoder({label:`recycle particles`}),o=a.beginComputePass({label:`recycle particles`});G(o,i,this.#l),o.end(),this.device.queue.submit([a.finish()]),r.destroy()}#L(e){return u(e,this.config.timeStep/this.config.cellSize)}},sd=.25;function cd(e,t,n){let r=n=>Math.max(0,Math.floor((e.max[n]-e.min[n])/t+1e-6)),[i,a,o]=[r(0),r(1),r(2)],s=(t,n)=>(e.max[t]-e.min[t])/Math.max(n,1),[c,l]=[s(0,i),s(2,o)],u=new Float32Array(i*a*o*3),d=()=>.5+(n()-.5)*sd,f=0;for(let n=0;n<a;n++)for(let r=0;r<o;r++)for(let a=0;a<i;a++)u[f++]=e.min[0]+(a+d())*c,u[f++]=e.min[1]+(n+d())*t,u[f++]=e.min[2]+(r+d())*l;return u}function ld(){let e=document.createElement(`canvas`).getContext(`webgl2`),t=e?.getExtension(`WEBGL_debug_renderer_info`);if(!e||!t)return`Unknown`;let n=String(e.getParameter(t.UNMASKED_RENDERER_WEBGL));return e.getExtension(`WEBGL_lose_context`)?.loseContext(),/^ANGLE \([^,]+, (.+?)(?: \(0x| Direct3D|, |\)$)/.exec(n)?.[1]??n}export{p as A,a as B,k as C,b as D,g as E,l as F,t as I,e as L,f as M,m as N,n as O,u as P,x as R,j as S,T,R as _,uu as a,oe as b,ii as c,rt as d,on as f,F as g,z as h,lu as i,d as j,c as k,ni as l,tt as m,cd as n,no as o,nt as p,od as r,to as s,ld as t,ir as u,L as v,E as w,ae as x,de as y,h as z};