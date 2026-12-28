import{d as p,u}from"./emitter-PSeMhVBL.js";/* empty css             */import{b,c as e,d,g,h,n as t,o as ee,p as n,r as te,s as ne,t as _,v,y}from"./detail-BlV4gm72.js";import{n as a,r as re,t as ie}from"./water-C0ZlYCl4-B-vVsnPe.js";import{n as r,t as s}from"./autopilot-DOxlafHT.js";import{c,d as ae,f,l,m,p as oe}from"./terrain-nhALRI7x.js";import{t as i}from"./device-speed-BCQGWCyx.js";import{a as se,i as ce,n as le,r as ue,t as de}from"./scenery-CMJJjplH.js";var o=.35,x=({to:e},t)=>t===7&&e.stick!==void 0,S={load:{from:{at:v,heading:0},moves:r.map((e,t)=>x(e,t)?{...e,to:{...e.to,stick:e.to.stick+o}}:e)},flood:{from:{at:e,heading:Math.atan2(e[1]-n.z,n.x-e[0])},moves:[{to:{swing:0,boom:.6,stick:-.6,bucket:-.6},within:6,returns:!0},{to:{boom:-.12},within:3.5},{to:{boom:.03,stick:-1.65,bucket:-.6},within:6,digs:!0},{to:{boom:.1,stick:-1.95,bucket:-1.9},within:3.5,digs:!0},{to:{boom:.8,stick:-1.65,bucket:-2.45},within:4},{to:{swing:1.4,boom:.7,bucket:-2.6},within:6},{to:{bucket:.2},within:3.5},{to:{bucket:-.5},within:1.5}]}},C=`rah-lang`,w={en:{title:`The coast: water, sand and an excavator`,loading:`Filling the sea…`,settings:`Settings`,drops:`Water particles`,grains:`Sand and soil`,detail:`Detail`,low:`Low`,medium:`Medium`,high:`High`,ultra:`Ultra`,waves:`Waves`,reset:`Start again`,excavator:`Excavator`,boat:`Cargo boat`,bucket:`Bucket`,speed:`Speed`,cargo:`Cargo on board`,boomUp:`Boom up`,boomDown:`Boom down`,stickIn:`Stick in`,stickOut:`Stick out`,curl:`Curl`,dump:`Dump`,swingLeft:`Swing left`,swingRight:`Swing right`,ahead:`Forward`,back:`Back`,left:`Turn left`,right:`Turn right`,load:`Load the boat`,flood:`Open the ditch`,overview:`Whole coast`,home:`← Raúl Arcos`,unsupported:`This needs WebGPU. Try a recent version of Chrome, Edge or Safari.`,failed:`The simulation could not start:`,hint:`Dig through the sand at the end of the ditch to let the sea in. Drag to look around, scroll to zoom.`},es:{title:`La costa: agua, arena y una excavadora`,loading:`Llenando el mar…`,settings:`Ajustes`,drops:`Partículas de agua`,grains:`Arena y tierra`,detail:`Detalle`,low:`Bajo`,medium:`Medio`,high:`Alto`,ultra:`Ultra`,waves:`Olas`,reset:`Empezar de nuevo`,excavator:`Excavadora`,boat:`Barco de carga`,bucket:`Cazo`,speed:`Velocidad`,cargo:`Carga a bordo`,boomUp:`Subir pluma`,boomDown:`Bajar pluma`,stickIn:`Recoger brazo`,stickOut:`Estirar brazo`,curl:`Cerrar cazo`,dump:`Vaciar cazo`,swingLeft:`Girar a la izq.`,swingRight:`Girar a la dcha.`,ahead:`Avanzar`,back:`Atrás`,left:`Izquierda`,right:`Derecha`,load:`Cargar el barco`,flood:`Abrir la zanja`,overview:`Toda la costa`,home:`← Raúl Arcos`,unsupported:`Esto necesita WebGPU. Prueba con una versión reciente de Chrome, Edge o Safari.`,failed:`La simulación no pudo arrancar:`,hint:`Excava la arena al final de la zanja para que entre el mar. Arrastra para mirar y usa la rueda para acercarte.`}},T=function(){try{return localStorage.getItem(C)===`es`?`es`:`en`}catch{return`en`}}(),E=e=>w[T][e];function D(){let e=w[T];document.documentElement.lang=T,document.title=w[T].title;for(let t of document.querySelectorAll(`[data-text]`))t.textContent=e[t.dataset.text]??``}var et=4,tt=3,nt=4.2,rt=.75,it=2.5,O=.1,at=.35,k=[.7,9],A={azimuth:32,elevation:27,zoom:1.12},ot=i?[0,1.6,0]:[-1.6,1.4,1.2],st={excavator:3,boat:2.4};document.body.insertAdjacentHTML(`beforeend`,`<details class="panel" open>
  <summary><span data-text="settings">Settings</span> · <output data-gauge="fps"></output></summary>
  <dl>
    <dt data-text="drops">Water particles</dt>
    <dd data-gauge="water"></dd>
    <dt data-text="grains">Grains</dt>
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
    <input type="range" data-setting="waves" min="0" max="1" step="0.05" value="0.2" />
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
    <button type="button" data-machine="boat" aria-pressed="false" data-text="boat">
      Cargo boat
    </button>
  </div>
  <div class="gauges" aria-live="off">
    <p data-for="excavator">
      <span data-text="bucket">Bucket</span> <output data-gauge="bucket">0 t</output>
    </p>
    <p data-for="boat"><span data-text="speed">Speed</span> <output data-gauge="speed"></output></p>
    <p><span data-text="cargo">Cargo on board</span> <output data-gauge="cargo">0 t</output></p>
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
    <button type="button" data-job="load" aria-pressed="false" data-text="load">
      Load the boat
    </button>
    <button type="button" data-job="flood" aria-pressed="false" data-text="flood">
      Open the ditch
    </button>
  </div>
  <div class="choice">
    <button type="button" data-overview aria-pressed="true" data-text="overview">
      Whole coast
    </button>
  </div>
  <p class="keys" data-text="hint"></p>
</section>
`);var j=e=>document.querySelector(e),M=e=>j(`[data-gauge="${e}"]`),N=j(`canvas`),P=j(`.loading`),F=j(`[data-setting="detail"]`),ct=j(`[data-setting="waves"]`),I=document.querySelectorAll(`[data-job]`),L=j(`[data-overview]`),lt=new c(document.querySelectorAll(`[data-lever]`)),R=new s,z=`excavator`,B=null,V=e=>e.ariaPressed===`true`;function H(e){e?R.start(S[e]):R.stop();for(let t of I)t.ariaPressed=String(t.dataset.job===e)}function U(e){L.ariaPressed=String(e),B&&(B.goal=e?{...A}:{zoom:st[z]})}function W(e){z=e;for(let e of document.querySelectorAll(`[data-machine]`))e.ariaPressed=String(e.dataset.machine===z);for(let e of document.querySelectorAll(`[data-for]`))e.hidden=e.dataset.for!==z}var ut=class e{water;layer;excavator;barge;goal=null;#e;#t;#n;#r;#i=0;#a=0;#o=0;#s=60;#c=0;#l=0;static async create(t){let n=ce(),r=le(),u=se(),a=de(),p=new te,s=new ae([v[0],b(...v),v[1]],[p,u.obstacle]),c=new l(s),f={visible:!1,waterOnly:!0},o={hulk:{...f,shape:`box`,position:[0,0,0],size:[m.length,.9,3.2]},scoop:{...f,shape:`bucket`,position:[0,0,0],size:oe},paddle:{...f,shape:`box`,position:[y.width/2+O,2,0],size:[.6,4,y.depth+2]}},x=t===`low`,S=re({materials:ee,material:`topsoil`,fill:d,maxFill:.1,dryingTime:1/0,erosionSpeed:1.2,performance:{preset:x?`fast`:`balanced`,focus:{depth:ne},stepHeight:`tank`,firmness:2.5,sleepSpeed:.06,halfSurface:t!==`ultra`},colliders:[...s.colliders,u.collider],models:[...c.models,p.model,n.model,r.model,u.model,...a.models,...ue()]}),C=await ie(N,{tank:y,fill:[...h],particles:g*et/_[t]**3,maxFill:.13,interaction:{stir:!1},camera:A,appearance:{waterColor:`#4db0c0`,clarity:6,foam:.8,floorColor:`#8d7a5c`},performance:{preset:x?`speed`:`balanced`,maxWaterDepth:tt,surfaceScale:t===`ultra`?1:x?.5:.75,causticsInterval:3,maxFoam:x?2**15:2**17,targetFps:45,minPixelRatio:.6},colliders:[n.collider,r.collider,p.collider,o.hulk,o.scoop,o.paddle,...a.colliders],extensions:[S],pixelRatio:i?1.25:Math.min(Math.max(devicePixelRatio,1.5),2),realTimeFps:28,onError:G});return new e(C,S,s,c,p,o)}constructor(e,t,n,r,d,g){this.water=e,this.layer=t,this.excavator=n,this.barge=d,this.#e=r,this.#t=g.hulk,this.#n=g.scoop,this.#r=g.paddle,e.onFrame(e=>this.#u(e))}reset(){this.excavator.reset(),this.water.reset(),this.barge.reset(),this.#i=0,this.#a=this.#o=0}destroy(){this.water.destroy()}#u(e){this.#i+=e,this.water.gravity=[0,-9.81*Math.min(.05+this.#i/it,1),0];let t=lt.read();Object.values(t).some(e=>e!==0)&&(H(null),V(L)&&U(!1));let n={throttle:0,rudder:0};z===`boat`&&(n.throttle=t.drive,n.rudder=t.steer,t=f),R.running&&(t=R.read(this.excavator,e)),this.excavator.update(t,e),this.#e.update();let r=this.layer.loadOn(this.barge.collider);this.barge.update(n,-(r?.force[1]??0),e),this.#d(),this.#f(e),this.#p(e),this.#m(e)}#d(){let{body:e,colliders:t}=this.excavator,n=e.rotation??[0,0,0,1],r=t=>{let[r,d,g]=p(n,t);return[e.position[0]+r,e.position[1]+d,e.position[2]+g]};this.#t.position=r([0,.45,0]),this.#t.rotation=n;let d=t.find(({shape:e})=>e===`bucket`);this.#n.position=r(d.position),this.#n.rotation=u(n,d.rotation??[0,0,0,1])}#f(e){this.#o+=(ct.valueAsNumber-this.#o)*(1-Math.exp(-e/3)),this.#a+=e/nt*2*Math.PI;let t=1-Math.cos(this.#a)*(.75+.25*Math.sin(this.#a*.23));this.#r.position=[y.width/2+O-t/2*rt*this.#o,2,0]}#p(e){let{camera:t}=this.water,n=1-Math.exp(-e/at),r=ot;if(!V(L)){let[e,t,n]=z===`boat`?this.barge.collider.position:this.excavator.body.position;r=[e,t+1.3,n]}let d=t.target;if(t.target=[0,1,2].map(e=>d[e]+(r[e]-d[e])*n),!this.goal)return;let{zoom:g=t.zoom,azimuth:h,elevation:u}=this.goal;if(t.zoom*=(g/t.zoom)**n,u!==void 0&&(t.elevation+=(u-t.elevation)*n),h!==void 0){let e=((h-t.azimuth)%360+540)%360-180;t.azimuth+=e*n}Math.abs(t.zoom/g-1)<.005&&(this.goal=null)}#m(e){e>0&&(this.#s+=(1/e-this.#s)*.05),this.#c+=(this.excavator.payload-this.#c)*.08,performance.now()<this.#l||(this.#l=performance.now()+250,M(`fps`).textContent=`${Math.round(this.#s)} fps`,M(`water`).textContent=this.water.particleCount.toLocaleString(T),M(`grains`).textContent=this.layer.particleCount.toLocaleString(T),M(`bucket`).textContent=q(this.#c),M(`cargo`).textContent=q(this.barge.cargo),M(`speed`).textContent=`${(this.barge.speed*3.6).toLocaleString(T,K)} km/h`)}};function G(e){console.error(e);let t=e instanceof a&&e.code===`unsupported`,n=e instanceof Error?e.message:String(e),r=document.createElement(`p`);r.className=`error`,r.textContent=t?E(`unsupported`):`${E(`failed`)} ${n}`,N.replaceWith(r)}var K={minimumFractionDigits:1,maximumFractionDigits:1};function q(e){return`${(e/1e3).toLocaleString(T,K)} t`}var J=Promise.resolve();function Y(e){return J=J.then(async()=>{P.hidden=!1,B?.destroy(),B=null,H(null),await new Promise(e=>setTimeout(e,30)),B=await ut.create(e),P.hidden=!0,Object.assign(globalThis,{coast:B,autopilot:R,running:B.water})}).catch(e=>{P.hidden=!0,G(e)})}for(let e of document.querySelectorAll(`[data-machine]`))e.addEventListener(`click`,()=>{W(e.dataset.machine),U(!1)});for(let e of I)e.addEventListener(`click`,()=>{H(V(e)?null:e.dataset.job),R.running&&U(!1)});L.addEventListener(`click`,()=>U(!V(L))),j(`[data-reset]`).addEventListener(`click`,()=>{H(null),B?.reset()});var X=j(`[data-language]`);function Z(){X.textContent=T===`en`?`Español`:`English`,X.lang=T===`en`?`es`:`en`}X.addEventListener(`click`,()=>{(function(){T=T===`en`?`es`:`en`;try{localStorage.setItem(C,T)}catch{}D()})(),Z()}),F.addEventListener(`change`,()=>void Y(F.value)),N.addEventListener(`pointerdown`,()=>{B&&(B.goal=null)}),N.addEventListener(`wheel`,e=>{if(e.preventDefault(),!B)return;B.goal=null;let t=B.water.camera.zoom*Math.exp(-e.deltaY*.0012);B.water.camera.zoom=Math.min(Math.max(t,k[0]),k[1])},{passive:!1}),D(),Z(),W(`excavator`),i&&(j(`.panel`).open=!1);var Q=new URLSearchParams(location.search).get(`detail`),$=Q&&Q in _?Q:await t();F.value=$,await Y($);