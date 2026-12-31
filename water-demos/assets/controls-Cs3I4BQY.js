import{E as e}from"./seeding-1PKzB98y.js";var t=8,n=400;function r(e){return{shape:`sphere`,position:e,radius:.16,density:300,color:`#e8b13a`}}function i(r,i,a){let[o,,s]=r.position,c=(i[0]-o)*t,l=(i[2]-s)*t,[u,,d]=a.size,[f,,p]=e(a.rotation??[0,0,0,1],[1,0,0]),m=(u-d)/2,h=o-a.position[0],g=s-a.position[2],_=Math.min(Math.max(h*f+g*p,-m),m),v=h-f*_,y=g-p*_,b=Math.hypot(v,y),x=d/2+r.radius-b;x>0&&b>0&&(c+=v/b*x*n,l+=y/b*x*n),r.force=[c,0,l]}var a={dinghy:{model:`dinghy`,size:[1.1,.52,.5],density:460,color:`#a5402d`,thrust:160,steering:`outboard`,propellers:1,propellerRadius:.13,rudderArea:0,keelArea:.02},workboat:{model:`workboat`,size:[1.6,.66,.62],density:500,color:`#1f4e6b`,thrust:330,steering:`rudder`,propellers:1,propellerRadius:.18,rudderArea:.08,keelArea:.03},freighter:{model:`freighter`,size:[2.8,.8,.92],density:320,color:`#2b3a42`,thrust:640,steering:`rudder`,propellers:2,propellerRadius:.15,rudderArea:.13,keelArea:.06}},o=.18;function s({model:e,size:t,density:n,color:r},[i,a,s],c=0){return{shape:`boat`,model:e,position:[i,a+o*t[1],s],rotation:[0,Math.sin(c/2),0,Math.cos(c/2)],size:t,density:n,color:r}}function c(e,t){let n=[...e];for(let e of n)e.addEventListener(`click`,()=>{for(let t of n)t.ariaPressed=String(t===e);t(e)})}var l={ArrowUp:`forward`,KeyW:`forward`,ArrowDown:`back`,KeyS:`back`,ArrowLeft:`left`,KeyA:`left`,ArrowRight:`right`,KeyD:`right`},u={slow:.45,normal:1,fast:1.9},d=.7,f=.35,p=class{#e=new Map;#t=null;#n=u.normal;#r=0;#i=0;constructor(e,t){c(t,e=>this.#n=u[e.dataset.speed]),addEventListener(`keydown`,e=>this.#a(e)),addEventListener(`keyup`,e=>this.#e.delete(e.code)),addEventListener(`blur`,()=>this.#e.clear());for(let t of e){let e=t.dataset.command;t.addEventListener(`pointerdown`,n=>{t.setPointerCapture(n.pointerId),this.#e.set(`pointer ${n.pointerId}`,e)}),t.addEventListener(`lostpointercapture`,e=>{this.#e.delete(`pointer ${e.pointerId}`)}),t.addEventListener(`contextmenu`,e=>e.preventDefault())}}takeOver(e){this.#t=e,this.#r=0,this.#i=0}update(e){if(!this.#t||e<=0)return;let t=1-Math.exp(-e/f);this.#r+=(this.#o(`forward`,`back`)-this.#r)*t,this.#i+=(this.#o(`left`,`right`)-this.#i)*t;let n=this.#r*this.#n*(this.#r<0?d:1);this.#t.set(n,this.#i)}#a(e){let t=l[e.code];!t||e.ctrlKey||e.metaKey||e.altKey||e.target instanceof HTMLInputElement&&e.code.startsWith(`Arrow`)||(e.preventDefault(),this.#e.set(e.code,t))}#o(e,t){let n=[...this.#e.values()];return Number(n.includes(e))-Number(n.includes(t))}},m=.6,h=.08,g=.18,_=.22,v=.4,y=.25,b=[0,0,1];function x(e,t){let[n,r,i]=e.size,a=t.steering===`outboard`,o=a?h:0,s=t.propellers===1?[0]:[-.22*i,_*i],c=(e,t)=>[-.44*n-e,-.6*r,t],l=s.map(e=>({position:c(o,e),radius:t.propellerRadius,thrust:0,direction:S(0),mount:a?`outboard`:`shaft`})),u=(a?[]:s).map(e=>({position:c(g,e),normal:b,area:t.rudderArea/s.length})),d={position:[0,-.32*r,0],normal:b,area:t.keelArea};return e.propellers=l,e.fins=[d,...u],{set(e,n){let r=n*m,i=v*Math.max(1-Math.abs(e)/v,0);for(let o of l)o.thrust=(e+n*i*Math.sign(o.position[2]))*t.thrust/l.length,a&&(o.direction=S(r));for(let e of u)e.normal=[-Math.sin(r),0,Math.cos(r)]}}}function S(e){let t=Math.cos(y);return[t*Math.cos(e),Math.sin(y),t*Math.sin(e)]}var C=.4,w=20,T=class{#e;#t=a.workboat;#n=null;#r=0;#i=0;#a=s(this.#t,[0,0,0]);constructor(e){let t=t=>e.querySelectorAll(`[data-${t}]`);this.#e=new p(t(`command`),t(`speed`)),c(t(`boat`),e=>{this.#t=a[e.dataset.boat],this.#o()})}get boat(){return this.#a}board(e,t){this.#n=e,this.#i=e.time,this.#r=t,this.#a=s(this.#t,[0,t,0]),e.colliders.push(this.#a),this.#e.takeOver(x(this.#a,this.#t))}update(){if(!this.#n)return;let{time:e}=this.#n;this.#e.update(e-this.#i),this.#i=e;let[t,,n]=this.#n.poseOf(this.#a).position;this.#n.detailCenter=[t,n]}follow(e,t){let{camera:n}=e,[r,,i]=e.poseOf(this.#a).position,[a,o,s]=n.target,c=Math.hypot(r-a,i-s)>w?1:1-Math.exp(-t/C);n.target=[a+(r-a)*c,o,s+(i-s)*c]}#o(){if(!this.#n)return;let{colliders:e}=this.#n,[t,,n]=this.#a.position,r=[t,this.#r,n],i=s(this.#t,r,E(this.#a));e.splice(e.indexOf(this.#a),1,i),this.#a=i,this.#e.takeOver(x(i,this.#t))}};function E({rotation:t=[0,0,0,1]}){let[n,,r]=e(t,[1,0,0]);return Math.atan2(-r,n)}var D=`<section class="controls">
  <p id="boat-label">Boat</p>
  <div class="choice" role="group" aria-labelledby="boat-label">
    <button type="button" data-boat="dinghy" aria-pressed="false">Dinghy</button>
    <button type="button" data-boat="workboat" aria-pressed="true">Workboat</button>
    <button type="button" data-boat="freighter" aria-pressed="false">Freighter</button>
  </div>
  <p id="waves-label">Waves</p>
  <div class="choice" role="group" aria-labelledby="waves-label">
    <button type="button" data-waves="calm" aria-pressed="true">Calm</button>
    <button type="button" data-waves="gentle" aria-pressed="false">Gentle</button>
    <button type="button" data-waves="rough" aria-pressed="false">Rough</button>
  </div>
  <p id="speed-label">Boat speed</p>
  <div class="choice" role="group" aria-labelledby="speed-label">
    <button type="button" data-speed="slow" aria-pressed="false">Slow</button>
    <button type="button" data-speed="normal" aria-pressed="true">Normal</button>
    <button type="button" data-speed="fast" aria-pressed="false">Fast</button>
  </div>
  <p id="helm-label">Drive<span class="keys"> with WASD or arrow keys</span></p>
  <div class="helm" role="group" aria-labelledby="helm-label">
    <button type="button" data-command="forward" aria-label="Forward" style="grid-area: forward">
      ↑
    </button>
    <button type="button" data-command="left" aria-label="Turn left" style="grid-area: left">
      ←
    </button>
    <button type="button" data-command="back" aria-label="Reverse" style="grid-area: back">
      ↓
    </button>
    <button type="button" data-command="right" aria-label="Turn right" style="grid-area: right">
      →
    </button>
  </div>
</section>
`;export{i as a,r as i,T as n,c as r,D as t};