import{d as a,p}from"./emitter-CuGCHxu_.js";import{t as _}from"./device-speed-BCQGWCyx.js";import{l as ue,n as i,o as e,r as o,t as s}from"./detail-HDq8ca65.js";import{r as M,t as l}from"./water-CDq_Iu3T-DgQ-m6-w.js";import{c as t,d,f,i as n,l as ee,m,u}from"./terrain-BFodk8E8.js";import{d as te,f as E,h,p as v,s as N,t as ne}from"./truck-yNExyQMP.js";import{A,C,D as re,E as ie,M as ae,N as oe,O,S,T as se,_ as ce,a as le,c,d as r,f as T,g,h as D,i as de,j,k as et,l as tt,m as k,n as nt,o as rt,p as b,r as it,s as at,t as ot,u as st,v as ct,w,x,y}from"./ships-DVlnQuuU.js";var P={radius:.46,width:.38,offset:.92,axle:1.3},F=[-P.axle,P.axle],lt=16,ut=2*Math.PI/lt,dt=.74,I={y:.52,z:.36},L={y:.98,z:.42},en=class extends et{colliders;models;belts;#e;#t=[];constructor(e){super(e,{topSpeed:20,reverseSpeed:5,acceleration:7,turnRate:2,curvature:.24,grip:9,axles:{at:F,steers:[!1,!0],pivot:-P.axle},offset:P.offset,halfLength:P.axle,pull:[1e5,2e5],motor:{drives:[.62,.38],force:9500,brakes:13e3,power:95e3,topSpeed:20,reverseSpeed:5}});let{body:t}=this,n=e=>({...this.belt([0,P.radius,e*P.offset],[2*(P.axle+P.radius),2*P.radius,P.width],240),axles:F}),r=this.box([.12,.62,0],[2.4,.4,.9],620),i=N([n(-1),n(1),r],F,{sag:.15,droop:.15,bump:.2,damping:.35,wheelMass:28}),a={...n(-1),suspension:i},o={...n(1),suspension:i};this.belts=[[a],[o]],this.connect(a,o),this.colliders=[a,o,r];let[s,M]=[ln(!0),ln(!1)],l=[cn(-1),cn(1)],p=function(){let e=new u;return e.cylinder([0,0,0],[0,-.5,0],.022,on,10),e.cylinder([0,-.03,0],[0,-.34,0],.05,[`#e8b93a`,.5],12),e.build()}();this.#e=[0,1].flatMap(e=>F.map((n,r)=>({side:e,axle:r,models:[{mesh:s,body:t},{mesh:M,body:t,visible:!1}],arm:{mesh:l[e],body:t},shock:{mesh:p,body:t}}))),this.models=[{mesh:function(){let e=new u,t=(t,n,r=.032)=>e.cylinder(t,n,r,nn,10);e.box([-.05,.5,0],[2.3,.08,1.1],R),e.slab([[.55,.5],[1.75,.58],[1.75,.72],[.55,.98]],-.42,.42,tn),e.box([-1.35,.78,0],[.7,.42,.66],R);for(let n of[-1,1]){e.box([-.15,.68,n*.56],[1.5,.3,.05],tn),e.box([-.35,.66,n*.27],[.46,.14,.42],rn),e.plate([-.62,.7],[-.78,1.32],.1,n*.27-.2,n*.27+.2,rn),e.cylinder([-1.7,.72,n*.2],[-2,.92,n*.2],.05,on,12),e.cylinder([1.72,.84,n*.3],[1.82,.84,n*.3],.1,sn,14);let r=n*.56;t([.6,.85,r],[.12,1.62,n*.5]),t([.12,1.62,n*.5],[-.8,1.66,n*.5]),t([-.8,1.66,n*.5],[-.85,.55,r]),t([-.8,1.66,n*.5],[-1.7,.75,n*.36])}for(let[e,n]of[[.12,1.62],[-.8,1.66],[-.85,.62]])t([e,n,-.5],[e,n,.5]);return e.cylinder([.42,.98,-.27],[.36,1.02,-.27],.16,R,16),t([-1.6,.9,.3],[-1.72,2.6,.3],.012),e.box([-1.9,2.48,.3],[.36,.22,.012],[`#e8b93a`,.2]),e.build()}(),body:t},...this.#e.flatMap(({models:e,arm:t,shock:n})=>[...e,t,n])],this.#n()}work(){this.#n()}get tool(){return[this.bend]}moveTool([e=0]){this.bend=e,this.#n()}park(){this.#n()}#n(){this.#e.forEach(({models:e,arm:t,shock:n,side:r,axle:i},o)=>{let s=this.turnOf(r,i,P.radius),M=Math.abs(s-(this.#t[o]??s))>.35*ut;this.#t[o]=s;let l=this.riseOf(r,i),d=r===0?-1:1,f=F[i],_=p([0,1,0],A(this.angles[r][i]??0));e.forEach((e,t)=>{e.visible=M===(t===1),e.position=[f,P.radius+l,d*P.offset],e.rotation=a(_,j(-s))});let ee=Math.atan2(P.radius+l-I.y,dt-I.z);t.position=[f,I.y,d*I.z],t.rotation=p([1,0,0],A(-d*ee));let m=Math.atan2(dt-L.z,L.y-P.radius-l);n.position=[f,L.y,d*L.z],n.rotation=p([1,0,0],A(-d*m))})}},tn=[`#d4572a`,.45],nn=[`#2a2d30`,.4],R=[`#33363a`,.2],rn=[`#3a3f45`,.1],an=[`#1b1c1e`,.08],on=[`#9a9ea2`,.6],sn=[`#fff3c8`,.9];function cn(e){let t=new u,n=dt-I.z;for(let r of[-.22,.22])t.cylinder([r,0,0],[0,0,e*n],.026,nn,10);return t.build()}function ln(e){let t=new u,{radius:n,width:r}=P,i=r/2;t.cylinder([0,0,-i],[0,0,i],n-(e?.04:.02),an,24);for(let r=0;e&&r<lt;r++){let e=r*ut,[a,o]=[Math.cos(e),Math.sin(e)],s=(e,t)=>[a*e-o*t,o*e+a*t];t.slab([s(n-.06,-.025),s(n,-.02),s(n,.02),s(n-.06,.025)],-i+.02,i-.02,an)}for(let e of[-1,1]){t.cylinder([0,0,e*(i-.06)],[0,0,e*(i+.01)],.24,on,18);for(let n=0;n<5;n++){let r=n/5*2*Math.PI,[a,o]=[.14*Math.cos(r),.14*Math.sin(r)];t.cylinder([a,o,e*i],[a,o,e*(i+.02)],.055,R,8)}}return t.build()}var un={low:{width:32,depth:24},medium:{width:38,depth:28},high:{width:48,depth:36},ultra:{width:48,depth:36}},dn={large:{width:48,depth:48,edge:4.4},huge:{width:64,depth:64,edge:4.4}},er=4e6,tr={area:.88,cell:1.17},nr={width:130,depth:110},rr={low:8,medium:9,high:11,ultra:11},ir=4,ar=2.6,or=1600,sr=1300,cr={excavator:2.7,truck:2.2,bulldozer:2.6,loader:2.5,roller:2.8,buggy:2.9,barge:1.8,dinghy:2.5,workboat:1.9,fireboat:1.5,freighter:1.25,container:.8,frigate:.7,hopper:.95},lr=[{height:.62,length:15,direction:[.35,1]},{height:.34,length:9.4,direction:[-.3,1]},{height:.2,length:6.1,direction:[.9,.7]},{height:.11,length:4.1,direction:[.1,1]}],ur=5.5,dr=.7,ei=12,ti=4,ni=.6,z;document.body.insertAdjacentHTML(`beforeend`,`<details class="panel" open>
  <summary><span data-text="settings">Settings</span> · <output data-gauge="fps"></output></summary>
  <dl>
    <dt data-text="drops">Water particles</dt>
    <dd data-gauge="water"></dd>
    <dt data-text="grains">Loose grains</dt>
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
    ><span data-text="amount">Particles</span>
    <select data-setting="amount">
      <option value="full" data-text="full">All</option>
      <option value="half" data-text="half">Half</option>
    </select>
  </label>
  <label class="field"
    ><span data-text="area">Detailed area</span>
    <select data-setting="area">
      <option value="small" data-text="small">Small</option>
      <option value="large" data-text="large">Large</option>
      <option value="huge" data-text="huge">Extra large</option>
    </select>
  </label>
  <label class="field"
    ><span data-text="edge">Edge of the area</span>
    <select data-setting="edge">
      <option value="smooth" data-text="smooth">Smooth</option>
      <option value="steps" data-text="steps">In steps</option>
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
  <label class="field"
    ><span data-text="drive">Drive</span>
    <select data-setting="machine">
      <optgroup data-label="onLand">
        <option value="excavator" data-text="excavator"></option>
        <option value="truck" data-text="truck"></option>
        <option value="bulldozer" data-text="bulldozer"></option>
        <option value="loader" data-text="loader"></option>
        <option value="roller" data-text="roller"></option>
        <option value="buggy" data-text="buggy"></option>
      </optgroup>
      <optgroup data-label="atSea">
        <option value="barge" data-text="barge"></option>
        <option value="hopper" data-text="hopper"></option>
        <option value="dinghy" data-text="dinghy"></option>
        <option value="workboat" data-text="workboat"></option>
        <option value="fireboat" data-text="fireboat"></option>
        <option value="freighter" data-text="freighter"></option>
        <option value="container" data-text="container"></option>
        <option value="frigate" data-text="frigate"></option>
      </optgroup>
    </select>
  </label>
  <div class="gauges" aria-live="off">
    <p data-for="excavator loader">
      <span data-text="bucket">Bucket</span> <output data-gauge="bucket">0 t</output>
    </p>
    <p data-for="truck bulldozer loader roller buggy sea">
      <span data-text="speed">Speed</span> <output data-gauge="speed"></output>
    </p>
    <p data-for="truck bulldozer loader roller buggy">
      <span data-text="wheels">Wheels</span> <output data-gauge="wheels"></output>
    </p>
    <p data-lap data-for="land">
      <span data-text="lap">Lap</span> <output data-gauge="lap"></output>
    </p>
    <p data-lap data-for="land">
      <span data-text="best">Best lap</span> <output data-gauge="best"></output>
    </p>
    <p data-for="truck excavator loader">
      <span data-text="truckCargo">On the truck</span> <output data-gauge="truckCargo">0 t</output>
    </p>
    <p data-for="barge hopper excavator">
      <span data-text="cargo">On the boat</span> <output data-gauge="cargo">0 t</output>
    </p>
  </div>
  <!-- levers -->
  <label class="field" data-for="land"
    ><span data-text="goTo">Go to</span>
    <select data-setting="place"></select>
  </label>
  <div class="choice">
    <button type="button" data-overview aria-pressed="true" data-text="overview">Whole zone</button>
  </div>
  <p class="keys" data-text="hint"></p>
</section>
`.replace(`<!-- levers -->`,w));var ri=T(`canvas`),ii=T(`[data-setting="detail"]`),B=T(`[data-setting="amount"]`),ai=T(`[data-setting="area"]`),oi=T(`[data-setting="edge"]`),si=T(`[data-setting="waves"]`),V=T(`[data-setting="machine"]`),H=T(`[data-setting="place"]`),U=T(`[data-overview]`),ci=new t(document.querySelectorAll(`[data-lever]`)),W=`excavator`,G=null,li={throttle:0,rudder:0};function K(e){U.ariaPressed=String(e),G&&(G.camera.goal=e?di():{zoom:cr[W],elevation:20})}function ui(e){W=e,V.value=e,ce(e,O(e)?`land`:`sea`)}var di=()=>({azimuth:14,elevation:30,zoom:z.overview.zoom}),ea=()=>[z.overview.target[0],0,z.overview.target[1]],q=([e,t])=>[e,z.surface(e,t),t],ta=class e{water;layer;land;barge;ships;camera;#e;#t;#n=ni;#r;#i;#a=60;#o=0;#s=0;#c=-1;#l=z.startLap?.()??null;#u=null;static async create({detail:t,isHalf:n,area:r,isSmooth:i}){let{seaLevel:a,surface:p,lineUp:f,world:u,berths:te}=z,{barge:E,...h}=te,v=E?new o({berth:E,seaLevel:a,ground:p}):null,N=Object.fromEntries(Object.entries(h).map(([e,t])=>[e,new nt({...ot[e],berth:t},{level:a,ground:p})])),A=[...v?[v]:[],...Object.values(N)],C=new ne(q(f.truck)),re=new at(q(f.bulldozer)),ie=new de(q(f.loader)),ae=new it(q(f.roller)),oe=new en(q(f.buggy)),O=[v,N.hopper,C].filter(e=>e!=null),S=new d(q(f.excavator),O,2.4),ce=new ee(S),c=new se({excavator:S,looks:ce,truck:C,bulldozer:re,loader:ie,roller:ae,buggy:oe}),T=new rt(c),g=n?tr.area:1,D={width:un[t].width*g,depth:un[t].depth*g},j=r===`small`?D:dn[r],et=Math.hypot(j.width,j.depth)/Math.hypot(D.width,D.depth),tt=j.width*j.depth*a,k=Math.max(s[t]*(n?tr.cell:1),Math.cbrt(tt*ir/er)),b=[J(S.colliders.find(({shape:e})=>e===`bucket`),m,.3),J(ie.bucket,le,.4),{solid:C.floor,min:[-1.9,.1,-1.2],max:[1.9,2.4,1.2]},...v?[J(v.collider,ue,1.2)]:[],...N.hopper?[J(N.hopper.collider,ot.hopper.size,2)]:[]],st=Object.values(N).flatMap(e=>e.cannon?[e.cannon]:[]),w=t===`low`,x=M({world:u,materials:z.soils,material:`topsoil`,terrain:{at:z.terrainAt,resolution:.5,seaLevel:a,depth:z.depth,reach:rr[t]*g,...!i&&{blend:0},give:.12,pavement:`asphalt`,edgeLine:.14},holds:b,dryingTime:1/0,erosionSpeed:1.2,performance:{preset:w?`fast`:`balanced`,stepHeight:`tank`,firmness:2.5,sleepSpeed:.06,halfSurface:t!==`ultra`},colliders:c.colliders,models:[...c.models,...A.map(e=>e.model),...st.map(({model:e})=>e)]}),y=await l(ri,{tank:{...nr,height:z.height},endless:!0,horizon:or,detailArea:{...j,center:f[z.first],smooth:i},seabed:{...u,height:p,exposure:z.exposure},fill:a/z.height,particles:tt*ir/k**3,interaction:{stir:!1},camera:{...di(),zoom:z.overview.zoom*et},appearance:{waterColor:`#3f9fb5`,clarity:4.5,foam:.55,foamSpeed:2.2,floorColor:`#6f8f86`,background:`sky`,haze:sr},performance:{preset:w?`speed`:`balanced`,keepSwirls:!_,reflections:!0,maxWaterDepth:ar,surfaceScale:t===`ultra`?1:.75,causticsInterval:3,maxFoam:w?2**15:2**17,targetFps:45,minPixelRatio:.6},colliders:[...A.map(e=>e.collider),...T.colliders],emitters:st.map(({emitter:e})=>e),extensions:[x],pixelRatio:_?1.25:Math.min(Math.max(devicePixelRatio,1.5),2),realTimeFps:28,onError:ct});return new e(y,x,{land:c,barge:v,ships:N},T,j,et)}constructor(e,t,n,r,i,a){this.water=e,this.layer=t,this.land=n.land,this.barge=n.barge,this.ships=n.ships,this.#e=r,this.#t=new c(n.land),this.#r=[...n.land.bulky,...n.barge?[ie(n.barge)]:[],...Object.values(n.ships).map(re)],this.#i=i,this.camera=new ae(e.camera,a),e.camera.target=ea(),e.onFrame(e=>this.#h(e))}get#d(){return[...this.barge?[this.barge]:[],...Object.values(this.ships)]}reset(){this.#n=ni,this.#l?.cancel(),this.land.reset(),this.#t.reset(),this.water.reset();for(let e of this.#d)e.reset()}destroy(){this.water.destroy()}bring(e){let t=z.places[e];if(!O(W)||!t)return;let[n,r,i]=t,a=W===`truck`?r:n,o=z.beside[W];if(o){let[e,t]=o,[r,s]=[Math.cos(i),Math.sin(i)];a=[n[0]+e*r+t*s,n[1]-e*s+t*r]}this.#t.reset(),this.#l?.cancel(),this.land.at(W).place(q(a),i)}get#f(){return O(W)?this.land.at(W).body.position:this.#m(W).collider.position}get#p(){return O(W)?this.land.speedOf(W):this.#m(W).speed}#m(e){let t=e===`barge`?this.barge:this.ships[e];if(!t)throw Error(`There is no ${e} here`);return t}#h(e){let t=ci.read();k(U)&&Object.values(t).some(e=>e!==0)&&K(!1);let{drive:n,steer:r}=t,i=O(W)?W:null;this.land.update(i,t,e),this.#t.update(i?[this.land.at(i).body]:[],e),this.#_(e);let a=O(W)?null:this.#m(W);for(let i of this.#d){let o=i===a?{throttle:n,rudder:r}:li,s=this.layer.loadOn(i.collider);if(i.update(o,-(s?.force[1]??0),e),!(i instanceof nt))continue;let{swing:M,boom:l,bucket:p}=i===a?t:f;i.cannon?.update({turn:M,raise:l,spray:p>0},e)}oe(this.#r),this.#e.update(),this.#v(),this.#g(e),this.#y(e),this.#b(e)}#g(e){if(!this.#l)return;W!==this.#u&&this.#l.cancel(),this.#u=W;let[t,,n]=this.#f;O(W)&&this.#l.update([t,n],e)}#_(e){let[t,,n]=this.#f,{width:r,depth:i}=this.#i,a=(z.world.width-r)/2-2,o=(z.world.depth-i)/2-2,[s,M]=[Math.min(Math.max(t,-a),a),Math.min(Math.max(n,-o),o)],[l,p]=this.water.detailCenter??z.lineUp[z.first];this.water.detailCenter=[s,M];let d=Math.hypot(s-l,M-p)>ti;this.#n=d?ni:Math.max(this.#n-e,0);let f=this.#n>0;this.layer.focus=[t,n],this.barge?.hold(f||!(([e,,a],o)=>Math.abs(e-t)<r/2-o&&Math.abs(a-n)<i/2-o)(this.barge.collider.position,ur));let{hopper:_,...ee}=this.ships,m=_?.isLoaded??!1;if(_&&m){let[e,,a]=_.collider.position,o=Math.abs(e-t)>r/2-_.reach[0]-dr||Math.abs(a-n)>i/2-_.reach[1]-dr;_.hold(f||o)}for(let e of Object.values(m?ee:this.ships)){let[t,,n]=e.collider.position,r=e.max[0]+ei;e.hold(f||Math.abs(t-s)>nr.width/2-r||Math.abs(n-M)>nr.depth/2-r)}}#v(){let e=si.valueAsNumber;e!==this.#c&&(this.#c=e,this.water.swell=lr.map(t=>({...t,height:t.height*e})))}#y(e){if(k(U)){this.camera.update(e,ea(),null);return}let[t,n,r]=this.#f,{heading:i}=O(W)?this.land.at(W):this.#m(W),a=this.#p,o=W===`excavator`||W===`bulldozer`;this.camera.update(e,[t,n+1.3,r],{speed:a,...!o&&{heading:i}})}#b(e){e>0&&(this.#a+=(1/e-this.#a)*.05);let t=this.land[W===`loader`?`loader`:`excavator`].payload;if(this.#o+=(t-this.#o)*.08,performance.now()<this.#s)return;this.#s=performance.now()+250;let n=W===`hopper`?this.ships.hopper:this.barge;b(`fps`).textContent=`${Math.round(this.#a)} fps`,b(`water`).textContent=this.water.particleCount.toLocaleString(x),b(`grains`).textContent=this.layer.particleCount.toLocaleString(x),b(`bucket`).textContent=y(this.#o),b(`truckCargo`).textContent=y(this.land.truck.cargo),b(`cargo`).textContent=y(n?.cargo??0),b(`speed`).textContent=D(this.#p),O(W)&&(b(`wheels`).textContent=D(this.land.wheelSpeedOf(W))),this.#l&&(b(`lap`).textContent=g(this.#l.time),b(`best`).textContent=g(this.#l.best))}};function J(e,[t,n,r],i){let a=[t/2,n/2,r/2];return{solid:e,min:[-a[0],-a[1],-a[2]],max:[a[0],a[1]+i,a[2]]}}var na=r(()=>{G?.destroy(),G=null},async()=>{G=await ta.create({detail:ii.value,isHalf:B.value===`half`,area:ai.value,isSmooth:oi.value===`smooth`}),Object.assign(globalThis,{zone:G,running:G.water})});V.addEventListener(`change`,()=>{ui(V.value),K(!1),V.blur()}),H.addEventListener(`change`,()=>{G?.bring(H.value),K(!1),H.blur()}),U.addEventListener(`click`,()=>K(!k(U))),T(`[data-reset]`).addEventListener(`click`,()=>{G?.reset()});for(let e of[ii,B,ai,oi])e.addEventListener(`change`,()=>void na());tt(ri,()=>G?.camera);function ra({places:e,berths:t,startLap:n}){for(let e of[...V.options])!O(e.value)&&!(e.value in t)&&e.remove();if(H.append(...Object.keys(e).map(e=>{let t=document.createElement(`option`);return t.value=t.dataset.text=e,t.textContent=C(e),t})),!n)for(let e of document.querySelectorAll(`[data-lap]`))e.remove()}async function ia(e,{area:t=`large`}={}){z=e,ra(z),S(),st(),ui(z.first),_&&(T(`.panel`).open=!1);let n=new URLSearchParams(location.search),r=n.get(`detail`),a=r&&r in s?r:await i();ii.value=a,B.value=n.get(`particles`)??(a===`low`?`full`:`half`),ai.value=n.get(`area`)??(_?`small`:t),oi.value=n.get(`edge`)??`smooth`,await na()}var aa={width:440,depth:400},Y=1.7,oa=2.75,sa={topsoil:e.topsoil,sand:e.sand,gravel:e.gravel,clay:{base:`clay`,cohesion:9e3,dampCohesion:9e3,brittleness:8,healing:.5},mud:n.mud,snow:{base:`snow`,color:`#e3e8ee`,cohesion:2e3,dampCohesion:2500},grass:{base:`dirt`,color:`#76853f`,variation:.5,grainSize:.03},asphalt:{base:`gravel`,color:`#4b4d50`,variation:.35,grainSize:.012}},X=(e,t,[n,r],i,a)=>a*v(1,.1,Math.hypot(e-n,t-r)/i),ca=[{material:`sand`,min:[-123,4],max:[-50,54],relief:(e,t)=>.55+.75*E(e+.4*t,t*.6,15)+.1*E(e,t,4)},{material:`topsoil`,min:[-36,4],max:[36,54],relief:(e,t)=>X(e,t,[-22,42],8,1.7)+X(e,t,[-4,44],7,1.4)+X(e,t,[13,42],8,1.7)+(e>2&&e<32&&t>10&&t<20?.16+.16*Math.sin(e*1.5):0)},{material:`gravel`,min:[50,4],max:[123,54],relief:(e,t)=>X(e,t,[70,40],9,1.8)+X(e,t,[88,43],8,1.5)+X(e,t,[106,39],9,1.8)+.08*E(e,t,6)},{material:`clay`,min:[-123,70],max:[-89,120],relief:(e,t)=>.3*E(e,t,12)+X(e,t,[-106,106],10,1.5)},{material:`mud`,min:[-84,70],max:[-50,120],relief:(e,t)=>-.25+.12*E(e,t,7)},{material:`snow`,min:[-36,70],max:[36,120],relief:(e,t)=>.2*E(e,t,10)+X(e,t,[6,100],20,1.75)}],Z={x:87,z:95,width:27,depth:17},Q={min:[-14,-42],max:[62,-27]},la=[20,-44.2];function ua(e,t,[n,r],[i,a]){let[o,s]=[i-n,a-r],M=Math.min(Math.max(((e-n)*o+(t-r)*s)/(o*o+s*s),0),1);return Math.hypot(e-n-o*M,t-r-s*M)}function da(e,t,[n,r],[i,a],o){let s=Math.abs(e-n)-i+o,M=Math.abs(t-r)-a+o;return Math.hypot(Math.max(s,0),Math.max(M,0))+Math.min(Math.max(s,M),0)-o}var $={center:[0,62],half:[130,66],corner:24,width:8},eo=[{from:[-130,62],to:[130,62],width:7},{from:[-43,-4],to:[-43,128],width:7},{from:[43,-4],to:[43,128],width:7},{from:[24,-4],to:[24,-30],width:9},{from:[-95,-4],to:[-95,-9.5],width:7}];function to(e,t){let n=Math.abs(da(e,t,$.center,$.half,$.corner))-$.width/2,r=h(e,t,[Q.min[0],Q.min[1]-.8],Q.max),i=Math.min(n,r);for(let{from:n,to:r,width:a}of eo)i=Math.min(i,ua(e,t,n,r)-a/2);return i}var no=(e,t)=>function(e){let[t,n]=[.06,.45];return e>t+n?e:t+n*Math.exp((e-t-n)/n)}(function(e,t){let n=function(e,t){let n=6*E(e,t,46)+2*E(e,t,15),r=n-da(e,t,[0,60],[172,95],60),i=Math.hypot(e+95,(t+47)*1.05)-35+.3*n,a=13-Math.hypot((e-120)*.6,t+112)+.5*n;return Math.max(Math.min(r,i),a)}(e,t),r=Y+n*.085;if(n>0){let i=oa+.25*E(e,t,70);r=te(Y,i,v(-4,15,n))}let i=to(e,t),a=v(1,7,i),o=ro(e,t);if(o){let n=-h(e,t,o.min,o.max);r+=o.relief(e,t)*v(0,5,n)*a}else n>14&&(r+=.12*E(e,t,9)*a);if(Math.abs(e-Z.x)<45&&Math.abs(t-Z.z)<30&&(r=Math.min(r,Math.max(1.5999999999999999+((Math.hypot((e-Z.x)/Z.width,(t-Z.z)/Z.depth)-1)*Z.depth+.8*E(e,t,9))*.3,-2))),t<5&&e>Q.min[0]-12&&e<Q.max[0]+12){let n=h(e,t,Q.min,Q.max);if(n<=.01)return oa;if(t<Q.min[1]){let t=Math.max(Q.min[0]-e,e-Q.max[0],0);return Math.min(r,t*.4)}r=te(oa,r,v(0,9,n))}return r}(e,t));function ro(e,t){return ca.find(({min:n,max:r})=>e>n[0]&&e<r[0]&&t>n[1]&&t<r[1])}function io(e,t){return t>40&&Math.abs(e)<130&&t<128?0:v(.1,1.4,Y-no(e,t))}var ao={sand:[[-86,26],[-85.1,31.5],0],dirt:[[-14,28],[-13.1,33.5],0],gravel:[[77,24],[77.9,29.5],0],clay:[[-107,86],[-106.1,91.5],0],mud:[[-68,90],[-67.1,95.5],0],snow:[[-10,80],[-9.1,85.5],0],beach:[[-95,-14.5],[-88,-10],Math.PI/2],lake:[[87,73],[96,70.5],-Math.PI/2],quay:[[20,-38.2],[20.9,-32.7],0]},oo={world:aa,height:7.5,seaLevel:Y,depth:1.9,soils:sa,surface:no,terrainAt:function(e,t){let n=no(e,t),r=to(e,t),i=ro(e,t),a=n<2.32+.12*E(e,t,5),o=i?.material??(a?`sand`:`topsoil`),s=!i&&!a;return{height:n,bed:r<0?n:Math.max(n-1.9,0),material:o,cover:s?`grass`:o,toPavement:r,exposure:io(e,t)}},exposure:io,places:ao,lineUp:{excavator:ao.quay[0],truck:ao.quay[1],loader:[31,-34],bulldozer:[40,-34],roller:[49,-34],buggy:[12,-34]},beside:{bulldozer:[-9,0],loader:[-9,6],roller:[-8,-6],buggy:[6,-5]},berths:{barge:la,...Object.fromEntries(Object.entries(ot).map(([e,{berth:t}])=>[e,t]))},first:`excavator`,overview:{target:[0,40],zoom:.24}};export{sa as n,ia as r,oo as t};