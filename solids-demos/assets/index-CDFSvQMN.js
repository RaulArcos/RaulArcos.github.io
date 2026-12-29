import"./emitter-Cwv1V1CG.js";/* empty css             */import{l,n as e,r as p,t as ne}from"./detail-DlVWeO6M.js";import{r,t as a}from"./water-BOrxYbui-jIL_3-jr.js";import{c as t,d,l as y,m as ee}from"./terrain-CYwZy_k8.js";import{t as _}from"./device-speed-BCQGWCyx.js";import{t as te}from"./truck-CSJlDHmE.js";import{B,C as n,D,E,I,L,M,O as re,P as ie,R,S as ae,T,V as oe,_ as se,a as ce,b,c,d as v,f,g as le,h as ue,i,j,k,l as de,m as et,n as tt,o,p as nt,r as rt,s,t as O,u as it,v as at,w,x,y as ot,z}from"./ships-DBt5b5Hc.js";var st={low:{width:32,depth:24},medium:{width:38,depth:28},high:{width:48,depth:36},ultra:{width:48,depth:36}},ct={large:{width:48,depth:48,edge:4.4},huge:{width:64,depth:64,edge:4.4}},lt=4e6,C={area:.88,cell:1.17},S={width:130,height:7.5,depth:110},ut={low:8,medium:9,high:11,ultra:11},N=4,dt=2.6,en=1600,tn=1300,P={azimuth:14,elevation:30,zoom:.24},F=[0,0,40],m={excavator:2.7,truck:2.2,bulldozer:2.6,loader:2.5,roller:2.8,barge:1.8,dinghy:2.5,workboat:1.9,freighter:1.25,container:.8,frigate:.7,hopper:.95},nn=[{height:.62,length:15,direction:[.35,1]},{height:.34,length:9.4,direction:[-.3,1]},{height:.2,length:6.1,direction:[.9,.7]},{height:.11,length:4.1,direction:[.1,1]}],rn=5.5,h=.7,an=12,on=4,g=.6,[A,sn]=o.quay,u={loader:[31,-34],bulldozer:[40,-34],roller:[49,-34]};document.body.insertAdjacentHTML(`beforeend`,`<details class="panel" open>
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
      </optgroup>
      <optgroup data-label="atSea">
        <option value="barge" data-text="barge"></option>
        <option value="hopper" data-text="hopper"></option>
        <option value="dinghy" data-text="dinghy"></option>
        <option value="workboat" data-text="workboat"></option>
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
    <p data-for="truck bulldozer loader roller sea">
      <span data-text="speed">Speed</span> <output data-gauge="speed"></output>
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
    <select data-setting="place">
      <option value="sand" data-text="sand">Sand</option>
      <option value="dirt" data-text="dirt">Dirt</option>
      <option value="gravel" data-text="gravel">Gravel</option>
      <option value="clay" data-text="clay">Clay</option>
      <option value="mud" data-text="mud">Mud</option>
      <option value="snow" data-text="snow">Snow</option>
      <option value="beach" data-text="beach">Beach</option>
      <option value="lake" data-text="lake">Lake</option>
      <option value="quay" data-text="quay">Quay</option>
    </select>
  </label>
  <div class="choice">
    <button type="button" data-overview aria-pressed="true" data-text="overview">Whole zone</button>
  </div>
  <p class="keys" data-text="hint"></p>
</section>
`.replace(`<!-- levers -->`,ie));var cn=n(`canvas`),V=n(`[data-setting="detail"]`),H=n(`[data-setting="amount"]`),U=n(`[data-setting="area"]`),W=n(`[data-setting="edge"]`),ln=n(`[data-setting="waves"]`),G=n(`[data-setting="machine"]`),K=n(`[data-setting="place"]`),q=n(`[data-overview]`),un=new t(document.querySelectorAll(`[data-lever]`)),J=`excavator`,Y=null,dn={throttle:0,rudder:0};function X(e){q.ariaPressed=String(e),Y&&(Y.camera.goal=e?{...P}:{zoom:m[J],elevation:20})}function er(e){J=e,G.value=e,D(e,z(e)?`land`:`sea`)}var tr=class e{water;layer;land;barge;ships;camera;#e;#t;#n=g;#r;#i;#a=60;#o=0;#s=0;#c=-1;static async create({detail:t,isHalf:n,area:M,isSmooth:B}){let D=new p({berth:rt,seaLevel:s,ground:f}),E=Object.fromEntries(Object.entries(O).map(([e,t])=>[e,new tt(t)])),L=new te(v(sn)),ie=new at(v(u.bulldozer)),R=new ue(v(u.loader)),ae=new et(v(u.roller)),T=new d(v(A),[D,E.hopper,L],2.4),oe=new y(T),b=new I({excavator:T,looks:oe,truck:L,bulldozer:ie,loader:R,roller:ae}),i=new se(b),j=n?C.area:1,k={width:st[t].width*j,depth:st[t].depth*j},o=M===`small`?k:ct[M],w=Math.hypot(o.width,o.depth)/Math.hypot(k.width,k.depth),x=o.width*o.depth*s,ot=Math.max(ne[t]*(n?C.cell:1),Math.cbrt(x*N/lt)),z=[Z(T.colliders.find(({shape:e})=>e===`bucket`),ee,.3),Z(R.bucket,le,.4),{solid:L.floor,min:[-1.9,.1,-1.2],max:[1.9,2.4,1.2]},Z(D.collider,l,1.2),Z(E.hopper.collider,O.hopper.size,2)],F=t===`low`,m=r({world:c,materials:de,material:`topsoil`,terrain:{at:nt,resolution:.5,seaLevel:s,depth:ce,reach:ut[t]*j,...!B&&{blend:0},give:.12,pavement:`asphalt`,edgeLine:.14},holds:z,dryingTime:1/0,erosionSpeed:1.2,performance:{preset:F?`fast`:`balanced`,stepHeight:`tank`,firmness:2.5,sleepSpeed:.06,halfSurface:t!==`ultra`},colliders:b.colliders,models:[...b.models,...[D,...Object.values(E)].map(e=>e.model)]}),nn=await a(cn,{tank:S,endless:!0,horizon:en,detailArea:{...o,center:A,smooth:B},seabed:{...c,height:f,exposure:it},fill:s/S.height,particles:x*N/ot**3,interaction:{stir:!1},camera:{...P,zoom:P.zoom*w},appearance:{waterColor:`#3f9fb5`,clarity:4.5,foam:.55,foamSpeed:2.2,floorColor:`#6f8f86`,background:`sky`,haze:tn},performance:{preset:F?`speed`:`balanced`,maxWaterDepth:dt,surfaceScale:t===`ultra`?1:.75,causticsInterval:3,maxFoam:F?2**15:2**17,targetFps:45,minPixelRatio:.6},colliders:[D.collider,...Object.values(E).map(e=>e.collider),...i.colliders],extensions:[m],pixelRatio:_?1.25:Math.min(Math.max(devicePixelRatio,1.5),2),realTimeFps:28,onError:re});return new e(nn,m,{land:b,barge:D,ships:E},i,o,w)}constructor(e,t,n,M,r,a){this.water=e,this.layer=t,this.land=n.land,this.barge=n.barge,this.ships=n.ships,this.#e=M,this.#t=new ot(n.land),this.#r=[...n.land.bulky,L(n.barge),...Object.values(n.ships).map(R)],this.#i=r,this.camera=new B(e.camera,a),e.camera.target=F,e.onFrame(e=>this.#f(e))}reset(){this.#n=g,this.land.reset(),this.#t.reset(),this.water.reset(),this.barge.reset();for(let e of Object.values(this.ships))e.reset()}destroy(){this.water.destroy()}bring(e){if(!z(J))return;let[t,n,M]=o[e],r=J===`truck`?n:t;if(J!==`truck`&&J!==`excavator`){let[e,n]=i[J],[a,l]=[Math.cos(M),Math.sin(M)];r=[t[0]+e*a+n*l,t[1]-e*l+n*a]}this.#t.reset(),this.land[J].place(v(r),M)}get#l(){return z(J)?this.land[J].body.position:J===`barge`?this.barge.collider.position:this.ships[J].position}get#u(){return z(J)?this.land.speedOf(J):this.#d(J).speed}#d(e){return e===`barge`?this.barge:this.ships[e]}#f(e){let t=un.read();T(q)&&Object.values(t).some(e=>e!==0)&&X(!1);let{drive:n,steer:M}=t,r=z(J)?J:null;this.land.update(r,t,e),this.#t.update(r?[this.land[r].body]:[],e),this.#p(e);let a=z(J)?null:this.#d(J);for(let t of[this.barge,...Object.values(this.ships)]){let r=t===a?{throttle:n,rudder:M}:dn,l=this.layer.loadOn(t.collider);t.update(r,-(l?.force[1]??0),e)}oe(this.#r),this.#e.update(),this.#m(),this.#h(e),this.#g(e)}#p(e){let[t,,n]=this.#l,{width:M,depth:r}=this.#i,a=(c.width-M)/2-2,l=(c.depth-r)/2-2,[d,y]=[Math.min(Math.max(t,-a),a),Math.min(Math.max(n,-l),l)],[ee,_]=this.water.detailCenter??A;this.water.detailCenter=[d,y];let te=Math.hypot(d-ee,y-_)>on;this.#n=te?g:Math.max(this.#n-e,0);let B=this.#n>0;this.layer.focus=[t,n],this.barge.hold(B||!(([e,,a],l)=>Math.abs(e-t)<M/2-l&&Math.abs(a-n)<r/2-l)(this.barge.collider.position,rn));let{hopper:p,...D}=this.ships,[E,,I]=p.collider.position,L=Math.abs(E-t)>M/2-p.reach[0]-h||Math.abs(I-n)>r/2-p.reach[1]-h;p.isLoaded&&p.hold(B||L);for(let e of p.isLoaded?Object.values(D):Object.values(this.ships)){let[t,,n]=e.collider.position,M=e.max[0]+an;e.hold(B||Math.abs(t-d)>S.width/2-M||Math.abs(n-y)>S.depth/2-M)}}#m(){let e=ln.valueAsNumber;e!==this.#c&&(this.#c=e,this.water.swell=nn.map(t=>({...t,height:t.height*e})))}#h(e){if(T(q)){this.camera.update(e,F,null);return}let[t,n,M]=this.#l,{heading:r}=z(J)?this.land[J]:this.#d(J),a=this.#u,l=J===`excavator`||J===`bulldozer`;this.camera.update(e,[t,n+1.3,M],{speed:a,...!l&&{heading:r}})}#g(e){e>0&&(this.#a+=(1/e-this.#a)*.05);let t=this.land[J===`loader`?`loader`:`excavator`].payload;if(this.#o+=(t-this.#o)*.08,performance.now()<this.#s)return;this.#s=performance.now()+250;let n=J===`hopper`?this.ships.hopper:this.barge;w(`fps`).textContent=`${Math.round(this.#a)} fps`,w(`water`).textContent=this.water.particleCount.toLocaleString(j),w(`grains`).textContent=this.layer.particleCount.toLocaleString(j),w(`bucket`).textContent=k(this.#o),w(`truckCargo`).textContent=k(this.land.truck.cargo),w(`cargo`).textContent=k(n.cargo),w(`speed`).textContent=E(this.#u)}};function Z(e,[t,n,M],r){let a=[t/2,n/2,M/2];return{solid:e,min:[-a[0],-a[1],-a[2]],max:[a[0],a[1]+r,a[2]]}}var nr=ae(()=>{Y?.destroy(),Y=null},async()=>{Y=await tr.create({detail:V.value,isHalf:H.value===`half`,area:U.value,isSmooth:W.value===`smooth`}),Object.assign(globalThis,{zone:Y,running:Y.water})});G.addEventListener(`change`,()=>{er(G.value),X(!1),G.blur()}),K.addEventListener(`change`,()=>{Y?.bring(K.value),X(!1),K.blur()}),q.addEventListener(`click`,()=>X(!T(q))),n(`[data-reset]`).addEventListener(`click`,()=>{Y?.reset()});for(let e of[V,H,U,W])e.addEventListener(`change`,()=>void nr());b(cn,()=>Y?.camera),M(),x(),er(`excavator`),_&&(n(`.panel`).open=!1);var Q=new URLSearchParams(location.search),$=Q.get(`detail`),rr=$&&$ in ne?$:await e();V.value=rr,H.value=Q.get(`particles`)??(rr===`low`?`full`:`half`),U.value=Q.get(`area`)??(_?`small`:`large`),W.value=Q.get(`edge`)??`smooth`,await nr();