import{d as s,f}from"./emitter-CuGCHxu_.js";/* empty css             */import{b as te,c as e,d,g,h,n as t,o as ee,p as n,r as ne,s as re,t as m,v,y}from"./detail-HDq8ca65.js";import{n as i,r as ie,t as ae}from"./water-CDq_Iu3T-DgQ-m6-w.js";import{n as r,t as p}from"./autopilot-D_nA08F2.js";import{c,d as oe,f as o,h as a,l as se,m as ce}from"./terrain-BFodk8E8.js";import{t as _}from"./device-speed-BCQGWCyx.js";import{a as le,i as ue,n as de,r as et,t as tt}from"./scenery-CFKQmIJ3.js";var l=.35,u=({to:e},t)=>t===7&&e.stick!==void 0,b={load:{from:{at:v,heading:0},moves:r.map((e,t)=>u(e,t)?{...e,to:{...e.to,stick:e.to.stick+l}}:e)},flood:{from:{at:e,heading:Math.atan2(e[1]-n.z,n.x-e[0])},moves:[{to:{swing:0,boom:.6,stick:-.6,bucket:-.6},within:6,returns:!0},{to:{boom:-.12},within:3.5},{to:{boom:.03,stick:-1.65,bucket:-.6},within:6,digs:!0},{to:{boom:.1,stick:-1.95,bucket:-1.9},within:3.5,digs:!0},{to:{boom:.8,stick:-1.65,bucket:-2.45},within:4},{to:{swing:1.4,boom:.7,bucket:-2.6},within:6},{to:{bucket:.2},within:3.5},{to:{bucket:-.5},within:1.5}]}},x=`rah-lang`,S={en:{title:`The coast: water, sand and an excavator`,loading:`Filling the sea…`,settings:`Settings`,drops:`Water particles`,grains:`Sand and soil`,detail:`Detail`,low:`Low`,medium:`Medium`,high:`High`,ultra:`Ultra`,waves:`Waves`,reset:`Start again`,excavator:`Excavator`,boat:`Cargo boat`,bucket:`Bucket`,speed:`Speed`,cargo:`Cargo on board`,boomUp:`Boom up`,boomDown:`Boom down`,stickIn:`Stick in`,stickOut:`Stick out`,curl:`Curl`,dump:`Dump`,swingLeft:`Swing left`,swingRight:`Swing right`,ahead:`Forward`,back:`Back`,left:`Turn left`,right:`Turn right`,load:`Load the boat`,flood:`Open the ditch`,overview:`Whole coast`,home:`← Raúl Arcos`,unsupported:`This needs WebGPU. Try a recent version of Chrome, Edge or Safari.`,failed:`The simulation could not start:`,hint:`Dig through the sand at the end of the ditch to let the sea in. Drag to look around, scroll to zoom.`},es:{title:`La costa: agua, arena y una excavadora`,loading:`Llenando el mar…`,settings:`Ajustes`,drops:`Partículas de agua`,grains:`Arena y tierra`,detail:`Detalle`,low:`Bajo`,medium:`Medio`,high:`Alto`,ultra:`Ultra`,waves:`Olas`,reset:`Empezar de nuevo`,excavator:`Excavadora`,boat:`Barco de carga`,bucket:`Cazo`,speed:`Velocidad`,cargo:`Carga a bordo`,boomUp:`Subir pluma`,boomDown:`Bajar pluma`,stickIn:`Recoger brazo`,stickOut:`Estirar brazo`,curl:`Cerrar cazo`,dump:`Vaciar cazo`,swingLeft:`Girar a la izq.`,swingRight:`Girar a la dcha.`,ahead:`Avanzar`,back:`Atrás`,left:`Izquierda`,right:`Derecha`,load:`Cargar el barco`,flood:`Abrir la zanja`,overview:`Toda la costa`,home:`← Raúl Arcos`,unsupported:`Esto necesita WebGPU. Prueba con una versión reciente de Chrome, Edge o Safari.`,failed:`La simulación no pudo arrancar:`,hint:`Excava la arena al final de la zanja para que entre el mar. Arrastra para mirar y usa la rueda para acercarte.`}},C=function(){try{return localStorage.getItem(x)===`es`?`es`:`en`}catch{return`en`}}(),w=e=>S[C][e];function T(){let e=S[C];document.documentElement.lang=C,document.title=S[C].title;for(let t of document.querySelectorAll(`[data-text]`))t.textContent=e[t.dataset.text]??``}var nt=4,rt=3,it=4.2,at=.75,E=28,ot=2.5,D=.1,st=.35,O=[.7,9],k={azimuth:32,elevation:27,zoom:1.12},ct=_?[0,1.6,0]:[-1.6,1.4,1.2],lt={excavator:3,boat:2.4};document.body.insertAdjacentHTML(`beforeend`,`<details class="panel" open>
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
`);var A=e=>document.querySelector(e),j=e=>A(`[data-gauge="${e}"]`),M=A(`canvas`),N=A(`.loading`),P=A(`[data-setting="detail"]`),F=A(`[data-setting="waves"]`),I=document.querySelectorAll(`[data-job]`),L=A(`[data-overview]`),ut=new c(document.querySelectorAll(`[data-lever]`)),R=new p,z=`excavator`,B=null,V=e=>e.ariaPressed===`true`;function H(e){e?R.start(b[e]):R.stop();for(let t of I)t.ariaPressed=String(t.dataset.job===e)}function U(e){L.ariaPressed=String(e),B&&(B.goal=e?{...k}:{zoom:lt[z]})}function W(e){z=e;for(let e of document.querySelectorAll(`[data-machine]`))e.ariaPressed=String(e.dataset.machine===z);for(let e of document.querySelectorAll(`[data-for]`))e.hidden=e.dataset.for!==z}var dt=class e{water;layer;excavator;barge;goal=null;#e;#t;#n;#r;#i=0;#a=0;#o=0;#s=60;#c=0;#l=0;static async create(t){let n=ue(),r=de(),f=le(),i=tt(),s=new ne,p=new oe([v[0],te(...v),v[1]],[s,f.obstacle]),c=new se(p),o={visible:!1,waterOnly:!0},l={hulk:{...o,shape:`box`,position:[0,0,0],size:[a.length,.9,3.2]},scoop:{...o,shape:`bucket`,position:[0,0,0],size:ce},paddle:{...o,shape:`box`,position:[y.width/2+D,2,0],size:[.6,4,y.depth+2]}},u=t===`low`,b=ie({materials:ee,material:`topsoil`,fill:d,maxFill:.1,dryingTime:1/0,erosionSpeed:1.2,performance:{preset:u?`fast`:`balanced`,focus:{depth:re},stepHeight:`tank`,firmness:2.5,sleepSpeed:.06,halfSurface:t!==`ultra`},colliders:[...p.colliders,f.collider],models:[...c.models,s.model,n.model,r.model,f.model,...i.models,...et()]}),x=await ae(M,{tank:y,fill:[...h],particles:g*nt/m[t]**3,maxFill:.13,interaction:{stir:!1},camera:k,appearance:{waterColor:`#4db0c0`,clarity:6,foam:.8,floorColor:`#8d7a5c`},performance:{preset:u?`speed`:`balanced`,reflections:!0,maxWaterDepth:rt,surfaceScale:t===`ultra`?1:u?.5:.75,causticsInterval:3,maxFoam:u?2**15:2**17,targetFps:45,minPixelRatio:.6},colliders:[n.collider,r.collider,s.collider,l.hulk,l.scoop,l.paddle,...i.colliders],extensions:[b],pixelRatio:_?1.25:Math.min(Math.max(devicePixelRatio,1.5),2),realTimeFps:E,onError:G});return new e(x,b,p,c,s,l)}constructor(e,t,n,r,d,g){this.water=e,this.layer=t,this.excavator=n,this.barge=d,this.#e=r,this.#t=g.hulk,this.#n=g.scoop,this.#r=g.paddle,e.onFrame(e=>this.#u(e))}reset(){this.excavator.reset(),this.water.reset(),this.barge.reset(),this.#i=0,this.#a=this.#o=0}destroy(){this.water.destroy()}#u(e){this.#i+=Math.min(e,1/E),this.water.gravity=[0,-9.81*Math.min(.05+this.#i/ot,1),0];let t=ut.read();Object.values(t).some(e=>e!==0)&&(H(null),V(L)&&U(!1));let n={throttle:0,rudder:0};z===`boat`&&(n.throttle=t.drive,n.rudder=t.steer,t=o),R.running&&(t=R.read(this.excavator,e)),this.excavator.update(t,e),this.#e.update();let r=this.layer.loadOn(this.barge.collider);this.barge.update(n,-(r?.force[1]??0),e),this.#d(),this.#f(e),this.#p(e),this.#m(e)}#d(){let{body:e,colliders:t}=this.excavator,n=e.rotation??[0,0,0,1],r=t=>{let[r,d,g]=f(n,t);return[e.position[0]+r,e.position[1]+d,e.position[2]+g]};this.#t.position=r([0,.45,0]),this.#t.rotation=n;let d=t.find(({shape:e})=>e===`bucket`);this.#n.position=r(d.position),this.#n.rotation=s(n,d.rotation??[0,0,0,1])}#f(e){this.#o+=(F.valueAsNumber-this.#o)*(1-Math.exp(-e/3)),this.#a+=e/it*2*Math.PI;let t=1-Math.cos(this.#a)*(.75+.25*Math.sin(this.#a*.23));this.#r.position=[y.width/2+D-t/2*at*this.#o,2,0]}#p(e){let{camera:t}=this.water,n=1-Math.exp(-e/st),r=ct;if(!V(L)){let[e,t,n]=z===`boat`?this.barge.collider.position:this.excavator.body.position;r=[e,t+1.3,n]}let d=t.target;if(t.target=[0,1,2].map(e=>d[e]+(r[e]-d[e])*n),!this.goal)return;let{zoom:g=t.zoom,azimuth:h,elevation:f}=this.goal;if(t.zoom*=(g/t.zoom)**n,f!==void 0&&(t.elevation+=(f-t.elevation)*n),h!==void 0){let e=((h-t.azimuth)%360+540)%360-180;t.azimuth+=e*n}Math.abs(t.zoom/g-1)<.005&&(this.goal=null)}#m(e){e>0&&(this.#s+=(1/e-this.#s)*.05),this.#c+=(this.excavator.payload-this.#c)*.08,performance.now()<this.#l||(this.#l=performance.now()+250,j(`fps`).textContent=`${Math.round(this.#s)} fps`,j(`water`).textContent=this.water.particleCount.toLocaleString(C),j(`grains`).textContent=this.layer.particleCount.toLocaleString(C),j(`bucket`).textContent=q(this.#c),j(`cargo`).textContent=q(this.barge.cargo),j(`speed`).textContent=`${(this.barge.speed*3.6).toLocaleString(C,K)} km/h`)}};function G(e){console.error(e);let t=e instanceof i&&e.code===`unsupported`,n=e instanceof Error?e.message:String(e),r=document.createElement(`p`);r.className=`error`,r.textContent=t?w(`unsupported`):`${w(`failed`)} ${n}`,M.replaceWith(r)}var K={minimumFractionDigits:1,maximumFractionDigits:1};function q(e){return`${(e/1e3).toLocaleString(C,K)} t`}var J=Promise.resolve();function Y(e){return J=J.then(async()=>{N.hidden=!1,B?.destroy(),B=null,H(null),await new Promise(e=>setTimeout(e,30)),B=await dt.create(e),N.hidden=!0,Object.assign(globalThis,{coast:B,autopilot:R,running:B.water})}).catch(e=>{N.hidden=!0,G(e)})}for(let e of document.querySelectorAll(`[data-machine]`))e.addEventListener(`click`,()=>{W(e.dataset.machine),U(!1)});for(let e of I)e.addEventListener(`click`,()=>{H(V(e)?null:e.dataset.job),R.running&&U(!1)});L.addEventListener(`click`,()=>U(!V(L))),A(`[data-reset]`).addEventListener(`click`,()=>{H(null),B?.reset()});var X=A(`[data-language]`);function Z(){X.textContent=C===`en`?`Español`:`English`,X.lang=C===`en`?`es`:`en`}X.addEventListener(`click`,()=>{(function(){C=C===`en`?`es`:`en`;try{localStorage.setItem(x,C)}catch{}T()})(),Z()}),P.addEventListener(`change`,()=>void Y(P.value)),M.addEventListener(`pointerdown`,()=>{B&&(B.goal=null)}),M.addEventListener(`wheel`,e=>{if(e.preventDefault(),!B)return;B.goal=null;let t=B.water.camera.zoom*Math.exp(-e.deltaY*.0012);B.water.camera.zoom=Math.min(Math.max(t,O[0]),O[1])},{passive:!1}),T(),Z(),W(`excavator`),_&&(A(`.panel`).open=!1);var Q=new URLSearchParams(location.search).get(`detail`),$=Q&&Q in m?Q:await t();P.value=$,await Y($);