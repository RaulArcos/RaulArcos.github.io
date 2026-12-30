import{d as h,f as s,p}from"./emitter-DgdtwfFl.js";/* empty css             */import{S as e,_ as i,a,b,d,f,g,h as ee,m,n as t,o as te,p as n,r as ne,s as r,t as re,u as ie,v,y}from"./detail-ehu1D7Fo.js";import{n as l,r as ae,t as oe}from"./water-Ccv7Wf51-CkdE95wk.js";import{n as _,t as x}from"./autopilot-CvQVcMqc.js";import{c,d as se,f as o,h as ce,l as le,m as ue,u}from"./terrain-BQbulMTk.js";import{t as S}from"./device-speed-BCQGWCyx.js";var C=.35,w=({to:e},t)=>t===7&&e.stick!==void 0,de={load:{from:{at:v,heading:0},moves:_.map((e,t)=>w(e,t)?{...e,to:{...e.to,stick:e.to.stick+C}}:e)},flood:{from:{at:r,heading:Math.atan2(r[1]-n.z,n.x-r[0])},moves:[{to:{swing:0,boom:.6,stick:-.6,bucket:-.6},within:6,returns:!0},{to:{boom:-.12},within:3.5},{to:{boom:.03,stick:-1.65,bucket:-.6},within:6,digs:!0},{to:{boom:.1,stick:-1.95,bucket:-1.9},within:3.5,digs:!0},{to:{boom:.8,stick:-1.65,bucket:-2.45},within:4},{to:{swing:1.4,boom:.7,bucket:-2.6},within:6},{to:{bucket:.2},within:3.5},{to:{bucket:-.5},within:1.5}]}},et=[`#a9a79f`,.05],tt=[`#c9c5b8`,.05],nt=[`#232425`,.1],rt=[`#f3efe6`,.25],T=[`#c23b2b`,.25],E=[`#35393c`,.3],it=[`#ffe9a3`,1],at=[`#9a744c`,.05],D=[`#7d5c3b`,.05],ot=[`#7a6248`,.05],st=[`#4f7f3a`,.15],ct=[`#6b9c46`,.15],lt=[[-16.2,.4,1.1,20],[-14.9,9.4,1,200],[-3.4,9.6,1.15,100],[3.6,9.2,.95,310],[-16.4,-3.9,.9,260]],O=[[[1.6,2.1,5],12,`#2f6f9e`],[[-2.2,2.1,5],-20,`#d99a2b`],[[-10.6,2.1,1.2],4,`#3c8a5d`],[[-14,2.1,5.2],85,`#b4412c`]];function ut([e,t,n],r){let i=new u,a=[r,.25];i.box([0,0,0],[e-.05,t-.05,n-.05],a);for(let r of[-1,1]){for(let b=-e/2+.14;b<e/2-.05;b+=.142)i.box([b,0,r*n/2-r*.02],[.07,t-.1,.04],a);for(let b of[-1,1]){let[d,f]=[r*t/2-r*.04,b*n/2-b*.04];i.box([0,d,f],[e,.08,.08],a),i.box([r*e/2-r*.04,0,f],[.08,t,.08],a)}i.box([e/2,0,r*.12],[.03,t-.15,.03],tt)}return i.build()}var k=`rah-lang`,A={en:{title:`The coast: water, sand and an excavator`,loading:`Filling the sea…`,settings:`Settings`,drops:`Water particles`,grains:`Sand and soil`,detail:`Detail`,low:`Low`,medium:`Medium`,high:`High`,ultra:`Ultra`,waves:`Waves`,apply:`Apply`,reset:`Start again`,excavator:`Excavator`,boat:`Cargo boat`,bucket:`Bucket`,speed:`Speed`,cargo:`Cargo on board`,boomUp:`Boom up`,boomDown:`Boom down`,stickIn:`Stick in`,stickOut:`Stick out`,curl:`Curl`,dump:`Dump`,swingLeft:`Swing left`,swingRight:`Swing right`,ahead:`Forward`,back:`Back`,left:`Turn left`,right:`Turn right`,load:`Load the boat`,flood:`Open the ditch`,overview:`Whole coast`,home:`← Raúl Arcos`,unsupported:`This needs WebGPU. Try a recent version of Chrome, Edge or Safari.`,failed:`The simulation could not start:`,hint:`Dig through the sand at the end of the ditch to let the sea in. Drag to look around, scroll to zoom.`},es:{title:`La costa: agua, arena y una excavadora`,loading:`Llenando el mar…`,settings:`Ajustes`,drops:`Partículas de agua`,grains:`Arena y tierra`,detail:`Detalle`,low:`Bajo`,medium:`Medio`,high:`Alto`,ultra:`Ultra`,waves:`Olas`,apply:`Aplicar`,reset:`Empezar de nuevo`,excavator:`Excavadora`,boat:`Barco de carga`,bucket:`Cazo`,speed:`Velocidad`,cargo:`Carga a bordo`,boomUp:`Subir pluma`,boomDown:`Bajar pluma`,stickIn:`Recoger brazo`,stickOut:`Estirar brazo`,curl:`Cerrar cazo`,dump:`Vaciar cazo`,swingLeft:`Girar a la izq.`,swingRight:`Girar a la dcha.`,ahead:`Avanzar`,back:`Atrás`,left:`Izquierda`,right:`Derecha`,load:`Cargar el barco`,flood:`Abrir la zanja`,overview:`Toda la costa`,home:`← Raúl Arcos`,unsupported:`Esto necesita WebGPU. Prueba con una versión reciente de Chrome, Edge o Safari.`,failed:`La simulación no pudo arrancar:`,hint:`Excava la arena al final de la zanja para que entre el mar. Arrastra para mirar y usa la rueda para acercarte.`}},j=function(){try{return localStorage.getItem(k)===`es`?`es`:`en`}catch{return`en`}}(),M=e=>A[j][e];function N(){let e=A[j];document.documentElement.lang=j,document.title=A[j].title;for(let t of document.querySelectorAll(`[data-text]`))t.textContent=e[t.dataset.text]??``}var dt=4,en=3,tn=4.2,nn=.75,P=28,rn=2.5,F=.1,an=.35,I=[.7,9],L={azimuth:32,elevation:27,zoom:1.12},on=S?[0,1.6,0]:[-1.6,1.4,1.2],sn={excavator:3,boat:2.4};document.body.insertAdjacentHTML(`beforeend`,`<details class="panel" open>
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
`);var R=e=>document.querySelector(e),z=e=>R(`[data-gauge="${e}"]`),B=R(`canvas`),V=R(`.loading`),H=R(`[data-setting="detail"]`),cn=R(`[data-setting="waves"]`),ln=document.querySelectorAll(`[data-job]`),U=R(`[data-overview]`),un=new c(document.querySelectorAll(`[data-lever]`)),W=new x,G=`excavator`,K=null,q=e=>e.ariaPressed===`true`;function J(e){e?W.start(de[e]):W.stop();for(let t of ln)t.ariaPressed=String(t.dataset.job===e)}function Y(e){U.ariaPressed=String(e),K&&(K.goal=e?{...L}:{zoom:sn[G]})}function X(e){G=e;for(let e of document.querySelectorAll(`[data-machine]`))e.ariaPressed=String(e.dataset.machine===G);for(let e of document.querySelectorAll(`[data-for]`))e.hidden=e.dataset.for!==G}var dn=class e{water;layer;excavator;barge;goal=null;#e;#t;#n;#r;#i=0;#a=0;#o=0;#s=60;#c=0;#l=0;static async create(t){let n=function(){let e=m.to-m.from,t=(m.from+m.to)/2,n=new u;n.box([0,m.top/2,0],[e,m.top,m.thickness],et),n.box([0,m.top,0],[e+.1,.16,m.thickness+.16],tt);for(let t=-e/2+1.2;t<e/2;t+=2.4){let e=-m.thickness/2-.1;n.cylinder([t,m.top-.75,e-.08],[t,m.top-.75,e+.1],.36,nt),n.cylinder([t+1.2,m.top,0],[t+1.2,m.top+.4,0],.12,E,10),n.cylinder([t+1.2,m.top+.4,0],[t+1.2,m.top+.5,0],.19,E,10)}return{collider:{shape:`box`,position:[t,m.top/2,m.z],size:[e,m.top,m.thickness],visible:!1},model:{mesh:n.build(),position:[t,0,m.z]}}}(),r=function(){let[e,t]=f;return{collider:{shape:`box`,position:[e,1.9,t],size:[1.4,3.8,1.4],visible:!1},model:{mesh:function(){let e=new u;e.cylinder([0,-1,0],[0,.7,0],1,et,24);let[t,n,r]=[.7,5.5,5];for(let i=0;i<r;i++){let a=e=>t+(n-t)*e/r;e.cylinder([0,a(i),0],[0,a(i+1),0],.78-i*.07,i%2?T:rt,24)}e.cylinder([0,n,0],[0,n+.12,0],.8,E,24),e.cylinder([0,n+.12,0],[0,n+.8,0],.36,it,16),e.cylinder([0,n+.8,0],[0,n+.95,0],.55,T,24),e.cylinder([0,n+.95,0],[0,n+1.2,0],.3,T,16);for(let t=0;t<10;t++){let r=t/10*2*Math.PI,[i,a]=[.72*Math.cos(r),.72*Math.sin(r)];e.cylinder([i,n,a],[i,n+.5,a],.02,E,5)}return e.box([-.77,1.15,0],[.1,.9,.5],E),e.build()}(),position:[e,2.7,t]}}}(),s=function(){let[e,t,n]=[3,2.1,3.6],r=new u;r.box([0,t/2,0],[e,t,n],at);for(let i=-n/2+.2;i<n/2;i+=.4)for(let n of[-1,1])r.box([n*e/2,t/2,i],[.05,t,.06],D);r.slab([[-e/2-.3,t-.1],[e/2+.3,t-.1],[0,t+1.1]],-n/2-.25,n/2+.25,T),r.box([e/2,.85,.4],[.08,1.7,.95],rt),r.box([e/2,1.25,-1],[.08,.6,.7],E);let[a,,d]=i,f=b(a,d),g={min:[a-e/2,f,d-n/2],max:[a+e/2,f+t,d+n/2]};return{collider:{shape:`box`,position:[a,f+t/2-.4,d],size:[e,t+.8,n],visible:!1},model:{mesh:r.build(),position:[a,f,d]},obstacle:{...g,walls:[g]}}}(),h=function(){let e=[1.7,.8,.85],t=O.map(([t,n])=>({shape:`box`,position:t,rotation:p([0,1,0],n),size:e,density:380,visible:!1}));return{colliders:t,models:O.map(([,,n],r)=>({mesh:ut(e,n),body:t[r]}))}}(),l=new ne,_=new se([v[0],b(...v),v[1]],[l,s.obstacle]),x=new le(_),c={visible:!1,waterOnly:!0},o={hulk:{...c,shape:`box`,position:[0,0,0],size:[ce.length,.9,3.2]},scoop:{...c,shape:`bucket`,position:[0,0,0],size:ue},paddle:{...c,shape:`box`,position:[y.width/2+F,2,0],size:[.6,4,y.depth+2]}},C=t===`low`,w=ae({materials:a,material:`topsoil`,fill:d,maxFill:.1,dryingTime:1/0,erosionSpeed:1.2,performance:{preset:C?`fast`:`balanced`,focus:{depth:te},stepHeight:`tank`,firmness:2.5,sleepSpeed:.06,halfSurface:t!==`ultra`},colliders:[..._.colliders,s.collider],models:[...x.models,l.model,n.model,r.model,s.model,...h.models,...function(){let e=function(){let e=new u,t=e=>[.9*e*e,3.6*e,0];for(let n=0;n<7;n++)e.cylinder(t(n/7),t((n+1.08)/7),.16-n*.011,ot,9);let[n,r]=t(1);for(let t=0;t<11;t++){let i=t/11*2*Math.PI+t%2*.2,[a,b]=[Math.cos(i),Math.sin(i)],d=t%2?.55:.2,f=(e,t)=>{let i=1.9*e,f=t*.26*Math.sin(Math.PI*Math.min(e*.9+.08,1)),g=r+d*1.8*e-1.75*e*e-Math.abs(t)*.1;return[n+a*i-b*f,g,b*i+a*f]},g=t%2?ct:st;for(let t=0;t<5;t++){let[n,r]=[t/5,(t+1)/5];for(let t of[-1,1]){let i=[f(n,0),f(r,0),f(r,t),f(n,t)];e.face(i,g),e.face([...i].reverse(),g)}}}return e.cylinder([n,r-.15,.1],[n,r+.05,.1],.13,D,8),e.build()}();return lt.map(([t,n,,r])=>({mesh:e,position:[t,Math.min(b(t,n),ie)-.1,n],rotation:p([0,1,0],r)}))}()]}),de=await oe(B,{tank:y,fill:[...ee],particles:g*dt/re[t]**3,maxFill:.13,interaction:{stir:!1},camera:L,appearance:{waterColor:`#4db0c0`,clarity:6,foam:.8,floorColor:`#8d7a5c`},performance:{preset:C?`speed`:`balanced`,reflections:!0,maxWaterDepth:en,surfaceScale:t===`ultra`?1:C?.5:.75,causticsInterval:3,maxFoam:C?2**15:2**17,targetFps:45,minPixelRatio:.6},colliders:[n.collider,r.collider,l.collider,o.hulk,o.scoop,o.paddle,...h.colliders],extensions:[w],pixelRatio:S?1.25:Math.min(Math.max(devicePixelRatio,1.5),2),realTimeFps:P,onError:er});return new e(de,w,_,x,l,o)}constructor(e,t,n,r,i,a){this.water=e,this.layer=t,this.excavator=n,this.barge=i,this.#e=r,this.#t=a.hulk,this.#n=a.scoop,this.#r=a.paddle,e.onFrame(e=>this.#u(e))}reset(){this.excavator.reset(),this.water.reset(),this.barge.reset(),this.#i=0,this.#a=this.#o=0}destroy(){this.water.destroy()}#u(e){this.#i+=Math.min(e,1/P),this.water.gravity=[0,-9.81*Math.min(.05+this.#i/rn,1),0];let t=un.read();Object.values(t).some(e=>e!==0)&&(J(null),q(U)&&Y(!1));let n={throttle:0,rudder:0};G===`boat`&&(n.throttle=t.drive,n.rudder=t.steer,t=o),W.running&&(t=W.read(this.excavator,e)),this.excavator.update(t,e),this.#e.update();let r=this.layer.loadOn(this.barge.collider);this.barge.update(n,-(r?.force[1]??0),e),this.#d(),this.#f(e),this.#p(e),this.#m(e)}#d(){let{body:e,colliders:t}=this.excavator,n=e.rotation??[0,0,0,1],r=t=>{let[r,i,a]=s(n,t);return[e.position[0]+r,e.position[1]+i,e.position[2]+a]};this.#t.position=r([0,.45,0]),this.#t.rotation=n;let i=t.find(({shape:e})=>e===`bucket`);this.#n.position=r(i.position),this.#n.rotation=h(n,i.rotation??[0,0,0,1])}#f(e){this.#o+=(cn.valueAsNumber-this.#o)*(1-Math.exp(-e/3)),this.#a+=e/tn*2*Math.PI;let t=1-Math.cos(this.#a)*(.75+.25*Math.sin(this.#a*.23));this.#r.position=[y.width/2+F-t/2*nn*this.#o,2,0]}#p(e){let{camera:t}=this.water,n=1-Math.exp(-e/an),r=on;if(!q(U)){let[e,t,n]=G===`boat`?this.barge.collider.position:this.excavator.body.position;r=[e,t+1.3,n]}let i=t.target;if(t.target=[0,1,2].map(e=>i[e]+(r[e]-i[e])*n),!this.goal)return;let{zoom:a=t.zoom,azimuth:b,elevation:d}=this.goal;if(t.zoom*=(a/t.zoom)**n,d!==void 0&&(t.elevation+=(d-t.elevation)*n),b!==void 0){let e=((b-t.azimuth)%360+540)%360-180;t.azimuth+=e*n}Math.abs(t.zoom/a-1)<.005&&(this.goal=null)}#m(e){e>0&&(this.#s+=(1/e-this.#s)*.05),this.#c+=(this.excavator.payload-this.#c)*.08,performance.now()<this.#l||(this.#l=performance.now()+250,z(`fps`).textContent=`${Math.round(this.#s)} fps`,z(`water`).textContent=this.water.particleCount.toLocaleString(j),z(`grains`).textContent=this.layer.particleCount.toLocaleString(j),z(`bucket`).textContent=nr(this.#c),z(`cargo`).textContent=nr(this.barge.cargo),z(`speed`).textContent=`${(this.barge.speed*3.6).toLocaleString(j,tr)} km/h`)}};function er(e){console.error(e);let t=e instanceof l&&e.code===`unsupported`,n=e instanceof Error?e.message:String(e),r=document.createElement(`p`);r.className=`error`,r.textContent=t?M(`unsupported`):`${M(`failed`)} ${n}`,B.replaceWith(r)}var tr={minimumFractionDigits:1,maximumFractionDigits:1};function nr(e){return`${(e/1e3).toLocaleString(j,tr)} t`}var rr=Promise.resolve();function ir(e){return rr=rr.then(async()=>{V.hidden=!1,K?.destroy(),K=null,J(null),await new Promise(e=>setTimeout(e,30)),K=await dn.create(e),V.hidden=!0,Object.assign(globalThis,{coast:K,autopilot:W,running:K.water})}).catch(e=>{V.hidden=!0,er(e)})}for(let e of document.querySelectorAll(`[data-machine]`))e.addEventListener(`click`,()=>{X(e.dataset.machine),Y(!1)});for(let e of ln)e.addEventListener(`click`,()=>{J(q(e)?null:e.dataset.job),W.running&&Y(!1)});U.addEventListener(`click`,()=>Y(!q(U))),R(`[data-reset]`).addEventListener(`click`,()=>{J(null),K?.reset()});var Z=R(`[data-language]`);function ar(){Z.textContent=j===`en`?`Español`:`English`,Z.lang=j===`en`?`es`:`en`}Z.addEventListener(`click`,()=>{(function(){j=j===`en`?`es`:`en`;try{localStorage.setItem(k,j)}catch{}N()})(),ar()}),B.addEventListener(`pointerdown`,()=>{K&&(K.goal=null)}),B.addEventListener(`wheel`,e=>{if(e.preventDefault(),!K)return;K.goal=null;let t=K.water.camera.zoom*Math.exp(-e.deltaY*.0012);K.water.camera.zoom=Math.min(Math.max(t,I[0]),I[1])},{passive:!1}),N(),ar(),X(`excavator`),S&&(R(`.panel`).open=!1);var Q=new URLSearchParams(location.search).get(`detail`),$=Q&&Q in re?Q:await t();H.value=$,e(R(`[data-apply]`),[H],()=>{ir(H.value)}),await ir($);