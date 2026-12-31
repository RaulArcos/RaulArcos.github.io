import{b as ee,v,y}from"./emitter--igFTkeW.js";/* empty css             */import{C as e,_ as i,b as a,c as t,d,f,g,h,m as n,n as r,o as te,p as ne,r as re,s as ie,t as o,v as ae,x,y as m}from"./detail-BqX36Rjm.js";import{n as oe,r as se,t as b}from"./water-BlwtzvvV-DilUnzqI.js";import{n as l,t as _}from"./autopilot-CyL6P4Ab.js";import{c,d as ce,f as s,h as le,l as ue,m as de,u}from"./terrain-D8ZneZDz.js";import{t as p}from"./device-speed-BCQGWCyx.js";var S=.35,C=({to:e},t)=>t===7&&e.stick!==void 0,et={load:{from:{at:m,heading:0},moves:l.map((e,t)=>C(e,t)?{...e,to:{...e.to,stick:e.to.stick+S}}:e)},flood:{from:{at:t,heading:Math.atan2(t[1]-n.z,n.x-t[0])},moves:[{to:{swing:0,boom:.6,stick:-.6,bucket:-.6},within:6,returns:!0},{to:{boom:-.12},within:3.5},{to:{boom:.03,stick:-1.65,bucket:-.6},within:6,digs:!0},{to:{boom:.1,stick:-1.95,bucket:-1.9},within:3.5,digs:!0},{to:{boom:.8,stick:-1.65,bucket:-2.45},within:4},{to:{swing:1.4,boom:.7,bucket:-2.6},within:6},{to:{bucket:.2},within:3.5},{to:{bucket:-.5},within:1.5}]}},tt=[`#a9a79f`,.05],nt=[`#c9c5b8`,.05],rt=[`#232425`,.1],it=[`#f3efe6`,.25],w=[`#c23b2b`,.25],T=[`#35393c`,.3],at=[`#ffe9a3`,1],ot=[`#9a744c`,.05],E=[`#7d5c3b`,.05],st=[`#7a6248`,.05],ct=[`#4f7f3a`,.15],lt=[`#6b9c46`,.15],ut=[[-16.2,.4,1.1,20],[-14.9,9.4,1,200],[-3.4,9.6,1.15,100],[3.6,9.2,.95,310],[-16.4,-3.9,.9,260]],D=[[[1.6,2.1,5],12,`#2f6f9e`],[[-2.2,2.1,5],-20,`#d99a2b`],[[-10.6,2.1,1.2],4,`#3c8a5d`],[[-14,2.1,5.2],85,`#b4412c`]];function dt([e,t,n],r){let i=new u,a=[r,.25];i.box([0,0,0],[e-.05,t-.05,n-.05],a);for(let r of[-1,1]){for(let v=-e/2+.14;v<e/2-.05;v+=.142)i.box([v,0,r*n/2-r*.02],[.07,t-.1,.04],a);for(let v of[-1,1]){let[d,f]=[r*t/2-r*.04,v*n/2-v*.04];i.box([0,d,f],[e,.08,.08],a),i.box([r*e/2-r*.04,0,f],[.08,t,.08],a)}i.box([e/2,0,r*.12],[.03,t-.15,.03],nt)}return i.build()}var O=`rah-lang`,k={en:{title:`The coast: water, sand and an excavator`,loading:`Filling the sea…`,settings:`Settings`,drops:`Water particles`,grains:`Sand and soil`,detail:`Detail`,low:`Low`,medium:`Medium`,high:`High`,ultra:`Ultra`,waves:`Waves`,apply:`Apply`,reset:`Start again`,excavator:`Excavator`,boat:`Cargo boat`,bucket:`Bucket`,speed:`Speed`,cargo:`Cargo on board`,boomUp:`Boom up`,boomDown:`Boom down`,stickIn:`Stick in`,stickOut:`Stick out`,curl:`Curl`,dump:`Dump`,swingLeft:`Swing left`,swingRight:`Swing right`,ahead:`Forward`,back:`Back`,left:`Turn left`,right:`Turn right`,load:`Load the boat`,flood:`Open the ditch`,overview:`Whole coast`,home:`← Raúl Arcos`,unsupported:`This needs WebGPU. Try a recent version of Chrome, Edge or Safari.`,failed:`The simulation could not start:`,hint:`Dig through the sand at the end of the ditch to let the sea in. Drag to look around, scroll to zoom.`},es:{title:`La costa: agua, arena y una excavadora`,loading:`Llenando el mar…`,settings:`Ajustes`,drops:`Partículas de agua`,grains:`Arena y tierra`,detail:`Detalle`,low:`Bajo`,medium:`Medio`,high:`Alto`,ultra:`Ultra`,waves:`Olas`,apply:`Aplicar`,reset:`Empezar de nuevo`,excavator:`Excavadora`,boat:`Barco de carga`,bucket:`Cazo`,speed:`Velocidad`,cargo:`Carga a bordo`,boomUp:`Subir pluma`,boomDown:`Bajar pluma`,stickIn:`Recoger brazo`,stickOut:`Estirar brazo`,curl:`Cerrar cazo`,dump:`Vaciar cazo`,swingLeft:`Girar a la izq.`,swingRight:`Girar a la dcha.`,ahead:`Avanzar`,back:`Atrás`,left:`Izquierda`,right:`Derecha`,load:`Cargar el barco`,flood:`Abrir la zanja`,overview:`Toda la costa`,home:`← Raúl Arcos`,unsupported:`Esto necesita WebGPU. Prueba con una versión reciente de Chrome, Edge o Safari.`,failed:`La simulación no pudo arrancar:`,hint:`Excava la arena al final de la zanja para que entre el mar. Arrastra para mirar y usa la rueda para acercarte.`}},A=function(){try{return localStorage.getItem(O)===`es`?`es`:`en`}catch{return`en`}}(),j=e=>k[A][e];function M(){let e=k[A];document.documentElement.lang=A,document.title=k[A].title;for(let t of document.querySelectorAll(`[data-text]`))t.textContent=e[t.dataset.text]??``}var en=4,tn=3,nn=4.2,rn=.75,N=28,an=2.5,P=.1,on=.35,F=[.7,9],I={azimuth:32,elevation:27,zoom:1.12},sn=p?[0,1.6,0]:[-1.6,1.4,1.2],cn={excavator:3,boat:2.4};document.body.insertAdjacentHTML(`beforeend`,`<details class="panel" open>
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
  <button type="button" class="apply" data-apply data-text="apply" disabled>Apply</button>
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
`);var L=e=>document.querySelector(e),R=e=>L(`[data-gauge="${e}"]`),z=L(`canvas`),B=L(`.loading`),V=L(`[data-setting="detail"]`),ln=L(`[data-setting="waves"]`),H=document.querySelectorAll(`[data-job]`),U=L(`[data-overview]`),un=new c(document.querySelectorAll(`[data-lever]`)),W=new _,G=`excavator`,K=null,q=e=>e.ariaPressed===`true`;function J(e){e?W.start(et[e]):W.stop();for(let t of H)t.ariaPressed=String(t.dataset.job===e)}function Y(e){U.ariaPressed=String(e),K&&(K.goal=e?{...I}:{zoom:cn[G]})}function X(e){G=e;for(let e of document.querySelectorAll(`[data-machine]`))e.ariaPressed=String(e.dataset.machine===G);for(let e of document.querySelectorAll(`[data-for]`))e.hidden=e.dataset.for!==G}var dn=class e{water;layer;excavator;barge;goal=null;#e;#t;#n;#r;#i=0;#a=0;#o=0;#s=60;#c=0;#l=0;static async create(t){let n=function(){let e=h.to-h.from,t=(h.from+h.to)/2,n=new u;n.box([0,h.top/2,0],[e,h.top,h.thickness],tt),n.box([0,h.top,0],[e+.1,.16,h.thickness+.16],nt);for(let t=-e/2+1.2;t<e/2;t+=2.4){let e=-h.thickness/2-.1;n.cylinder([t,h.top-.75,e-.08],[t,h.top-.75,e+.1],.36,rt),n.cylinder([t+1.2,h.top,0],[t+1.2,h.top+.4,0],.12,T,10),n.cylinder([t+1.2,h.top+.4,0],[t+1.2,h.top+.5,0],.19,T,10)}return{collider:{shape:`box`,position:[t,h.top/2,h.z],size:[e,h.top,h.thickness],visible:!1},model:{mesh:n.build(),position:[t,0,h.z]}}}(),r=function(){let[e,t]=ne;return{collider:{shape:`box`,position:[e,1.9,t],size:[1.4,3.8,1.4],visible:!1},model:{mesh:function(){let e=new u;e.cylinder([0,-1,0],[0,.7,0],1,tt,24);let[t,n,r]=[.7,5.5,5];for(let i=0;i<r;i++){let a=e=>t+(n-t)*e/r;e.cylinder([0,a(i),0],[0,a(i+1),0],.78-i*.07,i%2?w:it,24)}e.cylinder([0,n,0],[0,n+.12,0],.8,T,24),e.cylinder([0,n+.12,0],[0,n+.8,0],.36,at,16),e.cylinder([0,n+.8,0],[0,n+.95,0],.55,w,24),e.cylinder([0,n+.95,0],[0,n+1.2,0],.3,w,16);for(let t=0;t<10;t++){let r=t/10*2*Math.PI,[i,a]=[.72*Math.cos(r),.72*Math.sin(r)];e.cylinder([i,n,a],[i,n+.5,a],.02,T,5)}return e.box([-.77,1.15,0],[.1,.9,.5],T),e.build()}(),position:[e,2.7,t]}}}(),v=function(){let[e,t,n]=[3,2.1,3.6],r=new u;r.box([0,t/2,0],[e,t,n],ot);for(let i=-n/2+.2;i<n/2;i+=.4)for(let n of[-1,1])r.box([n*e/2,t/2,i],[.05,t,.06],E);r.slab([[-e/2-.3,t-.1],[e/2+.3,t-.1],[0,t+1.1]],-n/2-.25,n/2+.25,w),r.box([e/2,.85,.4],[.08,1.7,.95],it),r.box([e/2,1.25,-1],[.08,.6,.7],T);let[i,,a]=ae,v=x(i,a),d={min:[i-e/2,v,a-n/2],max:[i+e/2,v+t,a+n/2]};return{collider:{shape:`box`,position:[i,v+t/2-.4,a],size:[e,t+.8,n],visible:!1},model:{mesh:r.build(),position:[i,v,a]},obstacle:{...d,walls:[d]}}}(),y=function(){let e=[1.7,.8,.85],t=D.map(([t,n])=>({shape:`box`,position:t,rotation:ee([0,1,0],n),size:e,density:380,visible:!1}));return{colliders:t,models:D.map(([,,n],r)=>({mesh:dt(e,n),body:t[r]}))}}(),b=new re,l=new ce([m[0],x(...m),m[1]],[b,v.obstacle]),_=new ue(l),c={visible:!1,waterOnly:!0},s={hulk:{...c,shape:`box`,position:[0,0,0],size:[le.length,.9,3.2]},scoop:{...c,shape:`bucket`,position:[0,0,0],size:de},paddle:{...c,shape:`box`,position:[a.width/2+P,2,0],size:[.6,4,a.depth+2]}},S=t===`low`,C=se({materials:te,material:`topsoil`,fill:f,maxFill:.1,dryingTime:1/0,erosionSpeed:1.2,performance:{preset:S?`fast`:`balanced`,focus:{depth:ie},stepHeight:`tank`,firmness:2.5,sleepSpeed:.06,halfSurface:t!==`ultra`},colliders:[...l.colliders,v.collider],models:[..._.models,b.model,n.model,r.model,v.model,...y.models,...function(){let e=function(){let e=new u,t=e=>[.9*e*e,3.6*e,0];for(let n=0;n<7;n++)e.cylinder(t(n/7),t((n+1.08)/7),.16-n*.011,st,9);let[n,r]=t(1);for(let t=0;t<11;t++){let i=t/11*2*Math.PI+t%2*.2,[a,v]=[Math.cos(i),Math.sin(i)],d=t%2?.55:.2,f=(e,t)=>{let i=1.9*e,f=t*.26*Math.sin(Math.PI*Math.min(e*.9+.08,1)),g=r+d*1.8*e-1.75*e*e-Math.abs(t)*.1;return[n+a*i-v*f,g,v*i+a*f]},g=t%2?lt:ct;for(let t=0;t<5;t++){let[n,r]=[t/5,(t+1)/5];for(let t of[-1,1]){let i=[f(n,0),f(r,0),f(r,t),f(n,t)];e.face(i,g),e.face([...i].reverse(),g)}}}return e.cylinder([n,r-.15,.1],[n,r+.05,.1],.13,E,8),e.build()}();return ut.map(([t,n,,r])=>({mesh:e,position:[t,Math.min(x(t,n),d)-.1,n],rotation:ee([0,1,0],r)}))}()]}),et=await oe(z,{tank:a,fill:[...g],particles:i*en/o[t]**3,maxFill:.13,interaction:{stir:!1},camera:I,appearance:{waterColor:`#4db0c0`,clarity:6,foam:.8,floorColor:`#8d7a5c`},performance:{preset:S?`speed`:`balanced`,reflections:!0,maxWaterDepth:tn,surfaceScale:t===`ultra`?1:S?.5:.75,causticsInterval:3,maxFoam:S?2**15:2**17,targetFps:45,minPixelRatio:.6},colliders:[n.collider,r.collider,b.collider,s.hulk,s.scoop,s.paddle,...y.colliders],extensions:[C],pixelRatio:p?1.25:Math.min(Math.max(devicePixelRatio,1.5),2),realTimeFps:N,onError:er});return new e(et,C,l,_,b,s)}constructor(e,t,n,r,i,a){this.water=e,this.layer=t,this.excavator=n,this.barge=i,this.#e=r,this.#t=a.hulk,this.#n=a.scoop,this.#r=a.paddle,e.onFrame(e=>this.#u(e))}reset(){this.excavator.reset(),this.water.reset(),this.barge.reset(),this.#i=0,this.#a=this.#o=0}destroy(){this.water.destroy()}#u(e){this.#i+=Math.min(e,1/N),this.water.gravity=[0,-9.81*Math.min(.05+this.#i/an,1),0];let t=un.read();Object.values(t).some(e=>e!==0)&&(J(null),q(U)&&Y(!1));let n={throttle:0,rudder:0};G===`boat`&&(n.throttle=t.drive,n.rudder=t.steer,t=s),W.running&&(t=W.read(this.excavator,e)),this.excavator.update(t,e),this.#e.update();let r=this.layer.loadOn(this.barge.collider);this.barge.update(n,-(r?.force[1]??0),e),this.#d(),this.#f(e),this.#p(e),this.#m(e)}#d(){let{body:e,colliders:t}=this.excavator,n=e.rotation??[0,0,0,1],r=t=>{let[r,i,a]=y(n,t);return[e.position[0]+r,e.position[1]+i,e.position[2]+a]};this.#t.position=r([0,.45,0]),this.#t.rotation=n;let i=t.find(({shape:e})=>e===`bucket`);this.#n.position=r(i.position),this.#n.rotation=v(n,i.rotation??[0,0,0,1])}#f(e){this.#o+=(ln.valueAsNumber-this.#o)*(1-Math.exp(-e/3)),this.#a+=e/nn*2*Math.PI;let t=1-Math.cos(this.#a)*(.75+.25*Math.sin(this.#a*.23));this.#r.position=[a.width/2+P-t/2*rn*this.#o,2,0]}#p(e){let{camera:t}=this.water,n=1-Math.exp(-e/on),r=sn;if(!q(U)){let[e,t,n]=G===`boat`?this.barge.collider.position:this.excavator.body.position;r=[e,t+1.3,n]}let i=t.target;if(t.target=[0,1,2].map(e=>i[e]+(r[e]-i[e])*n),!this.goal)return;let{zoom:a=t.zoom,azimuth:v,elevation:d}=this.goal;if(t.zoom*=(a/t.zoom)**n,d!==void 0&&(t.elevation+=(d-t.elevation)*n),v!==void 0){let e=((v-t.azimuth)%360+540)%360-180;t.azimuth+=e*n}Math.abs(t.zoom/a-1)<.005&&(this.goal=null)}#m(e){e>0&&(this.#s+=(1/e-this.#s)*.05),this.#c+=(this.excavator.payload-this.#c)*.08,performance.now()<this.#l||(this.#l=performance.now()+250,R(`fps`).textContent=`${Math.round(this.#s)} fps`,R(`water`).textContent=this.water.particleCount.toLocaleString(A),R(`grains`).textContent=this.layer.particleCount.toLocaleString(A),R(`bucket`).textContent=nr(this.#c),R(`cargo`).textContent=nr(this.barge.cargo),R(`speed`).textContent=`${(this.barge.speed*3.6).toLocaleString(A,tr)} km/h`)}};function er(e){console.error(e);let t=e instanceof b&&e.code===`unsupported`,n=e instanceof Error?e.message:String(e),r=document.createElement(`p`);r.className=`error`,r.textContent=t?j(`unsupported`):`${j(`failed`)} ${n}`,z.replaceWith(r)}var tr={minimumFractionDigits:1,maximumFractionDigits:1};function nr(e){return`${(e/1e3).toLocaleString(A,tr)} t`}var rr=Promise.resolve();function ir(e){return rr=rr.then(async()=>{B.hidden=!1,K?.destroy(),K=null,J(null),await new Promise(e=>setTimeout(e,30)),K=await dn.create(e),B.hidden=!0,Object.assign(globalThis,{coast:K,autopilot:W,running:K.water})}).catch(e=>{B.hidden=!0,er(e)})}for(let e of document.querySelectorAll(`[data-machine]`))e.addEventListener(`click`,()=>{X(e.dataset.machine),Y(!1)});for(let e of H)e.addEventListener(`click`,()=>{J(q(e)?null:e.dataset.job),W.running&&Y(!1)});U.addEventListener(`click`,()=>Y(!q(U))),L(`[data-reset]`).addEventListener(`click`,()=>{J(null),K?.reset()});var Z=L(`[data-language]`);function ar(){Z.textContent=A===`en`?`Español`:`English`,Z.lang=A===`en`?`es`:`en`}Z.addEventListener(`click`,()=>{(function(){A=A===`en`?`es`:`en`;try{localStorage.setItem(O,A)}catch{}M()})(),ar()}),z.addEventListener(`pointerdown`,()=>{K&&(K.goal=null)}),z.addEventListener(`wheel`,e=>{if(e.preventDefault(),!K)return;K.goal=null;let t=K.water.camera.zoom*Math.exp(-e.deltaY*.0012);K.water.camera.zoom=Math.min(Math.max(t,F[0]),F[1])},{passive:!1}),M(),ar(),X(`excavator`),p&&(L(`.panel`).open=!1);var Q=new URLSearchParams(location.search).get(`detail`),$=Q&&Q in o?Q:await r();V.value=$,e(L(`[data-apply]`),[V],()=>{ir(V.value)}),await ir($);