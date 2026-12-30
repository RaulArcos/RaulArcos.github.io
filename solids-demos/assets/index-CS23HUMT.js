import"./emitter-4TZzuMv8.js";/* empty css             */import{t as e}from"./run-demo-DqXf5O1h.js";import{t}from"./autopilot-UbMjKI6k.js";import{a as n,c as r,d,i as a,l as o,n as f,o as c,r as l,s,t as i,u}from"./terrain-Ckgis2VQ.js";var p=[`#2f6f5e`,.25],m=[`#24574a`,.3],h=.34,g=.2,_=.3,v=1,y=class{min;max;walls;colliders;model;#e=0;#t=0;#n=0;constructor([e,t,n],[r,d,a]){let o=t+_,f=h,[c,l]=[r/2+f,a/2+f];this.min=[e-c,o,n-l],this.max=[e+c,o+d+f,n+l];let s=o+d+f;this.walls=[{min:[e-c,o,n-l],max:[e+c,o+f,n+l]},{min:[e-c,o,n-l],max:[e-c+f,s,n+l]},{min:[e+c-f,o,n-l],max:[e+c,s,n+l]},{min:[e-c,o,n-l],max:[e+c,s,n-l+f]},{min:[e-c,o,n+l-f],max:[e+c,s,n+l]}],this.colliders=this.walls.map(({min:e,max:t})=>({shape:`box`,position:[(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2],size:[t[0]-e[0],t[1]-e[1],t[2]-e[2]],visible:!1,measureLoad:!0,friction:.4})),this.model={mesh:function(e,t,n){let r=new u,d=g,[a,o]=[e/2+d,n/2+d];r.box([0,h/2,0],[2*a,h,2*o],p);for(let e of[-1,1]){r.box([0,-.15,e*o*.6],[2*a,_,.14],m),r.box([e*(a-d/2),t/2,0],[d,t,2*o],p),r.box([0,t/2,e*(o-d/2)],[2*a,t,d],p),r.box([e*a,t,0],[.16,.12,2*o+.16],m),r.box([0,t,e*o],[2*a+.16,.12,.16],m);for(let n=0;n<5;n++){let d=-a+.3+n*(2*a-.6)/4;r.box([d,t/2,e*(o+.04)],[.1,t,.1],m)}for(let n of[-.6,0,.6])r.box([e*(a+.04),t/2,n],[.1,t,.1],m)}return r.build()}(r,d+f,a),position:[e,o,n]}}get weight(){return this.#n}reset(){this.#e=this.#t=this.#n=0}update(e){this.#e+=e;let t=this.colliders.reduce((e,{load:t})=>e-(t?.force[1]??0),0);this.#e<v&&(this.#t=t);let n=Math.max((t-this.#t)/9.81,0);this.#n+=(n-this.#n)*(1-Math.exp(-e/.4))}},b=9e5,x={width:15,height:6.5,depth:15},S=.35,C=1.4,w=[.8,7];document.body.insertAdjacentHTML(`beforeend`,`<section class="controls operator">
  <div class="gauges" aria-live="off">
    <p>Bucket <output data-gauge="bucket">0 kg</output></p>
    <p>Skip <output data-gauge="skip">0 kg</output></p>
    <p>Hydraulics <meter data-gauge="effort" min="0" max="1" high="0.85" optimum="0"></meter></p>
  </div>
  <div class="levers">
    <div role="group" aria-label="Arm" class="arm">
      <button type="button" data-lever="boom+">Boom up<kbd>↑</kbd></button>
      <button type="button" data-lever="boom-">Boom down<kbd>↓</kbd></button>
      <button type="button" data-lever="stick-">Stick in<kbd>F</kbd></button>
      <button type="button" data-lever="stick+">Stick out<kbd>R</kbd></button>
      <button type="button" data-lever="bucket-">Curl<kbd>Q</kbd></button>
      <button type="button" data-lever="bucket+">Dump<kbd>E</kbd></button>
      <button type="button" data-lever="swing+">Swing left<kbd>←</kbd></button>
      <button type="button" data-lever="swing-">Swing right<kbd>→</kbd></button>
    </div>
    <div role="group" aria-label="Tracks" class="tracks">
      <button type="button" data-lever="drive+">Forward<kbd>W</kbd></button>
      <button type="button" data-lever="drive-">Back<kbd>S</kbd></button>
      <button type="button" data-lever="steer+">Turn left<kbd>A</kbd></button>
      <button type="button" data-lever="steer-">Turn right<kbd>D</kbd></button>
    </div>
  </div>
  <div class="choice">
    <button type="button" data-autopilot aria-pressed="false">Show me a dig</button>
    <button type="button" data-chase aria-pressed="false">Camera behind cab</button>
  </div>
  <p class="keys">Drag to look around, scroll to zoom. A gamepad works too.</p>
</section>
`);var T=e=>document.querySelector(`[data-gauge="${e}"]`),E=T(`bucket`),D=T(`skip`),O=T(`effort`),k=new r(document.querySelectorAll(`[data-lever]`)),A=new t,j=document.querySelector(`[data-autopilot]`),M=document.querySelector(`[data-chase]`);function N(e){e?A.start():A.stop(),j.ariaPressed=String(e)}j.addEventListener(`click`,()=>N(!A.running)),M.addEventListener(`click`,()=>{M.ariaPressed=String(M.ariaPressed!==`true`)});var P=()=>{};await e({particles:b,phoneParticles:25e4,performance:{focus:{depth:i},stepHeight:`tank`,firmness:3},options:({particles:e})=>{let t=Math.min(Math.sqrt(e/b),1),n=e=>Math.max(c[e]*t,x[e]);return{tank:{width:n(`width`),height:n(`height`),depth:n(`depth`)},materials:a,material:`topsoil`,fill:f,maxFill:.4,dryingTime:1/0,interaction:{stir:!1},camera:{azimuth:38,elevation:24,zoom:2.4}}},onStart:e=>{let t=new y([l[0],s(...l)-.02,l[1]],[3.4,1,2.1]),r=new d([n[0],s(...n),n[1]],[t]),a=new o(r);e.colliders.push(...r.colliders,...t.colliders),e.models.push(...a.models,t.model),P=()=>{r.reset(),t.reset(),N(!1)},Object.assign(globalThis,{excavator:r,skip:t,autopilot:A}),e.onFrame(n=>{let d=k.read();Object.values(d).some(e=>e!==0)&&N(!1),A.running&&(d=A.read(r,n)),r.update(d,n),a.update(),t.update(n),F(e,r,n),function(e,t){let{boom:n,stick:r,bucket:d}=e.strain,a=Math.max(...[n,r,d].map(Math.abs));O.value+=(Math.min(a,1)-O.value)*.2,L+=(e.payload-L)*.08,performance.now()<I||(I=performance.now()+200,E.textContent=R(L),D.textContent=R(t.weight))}(r,t)})},onReset:()=>P()}),document.querySelector(`canvas`).addEventListener(`wheel`,e=>{e.preventDefault();let t=globalThis.running?.camera;if(!t)return;let n=t.zoom*Math.exp(-e.deltaY*.0012);t.zoom=Math.min(Math.max(n,w[0]),w[1])},{passive:!1});function F({camera:e},{body:t,heading:n,joints:r},d){let a=1-Math.exp(-d/S),o=[t.position[0],t.position[1]+C,t.position[2]],[f,c,l]=e.target;if(e.target=[f+(o[0]-f)*a,c+(o[1]-c)*a,l+(o[2]-l)*a],M.ariaPressed!==`true`)return;let s=(((n+r.swing)*180/Math.PI-90-e.azimuth)%360+540)%360-180;e.azimuth+=s*a*.6}var I=0,L=0,R=e=>`${(Math.round(e/10)*10).toLocaleString(`en`)} kg`;