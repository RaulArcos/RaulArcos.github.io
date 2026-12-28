import{i as e}from"./seeding-W9_3SRZk.js";var t=8,n=400;function r(e){return{shape:`sphere`,position:e,radius:.16,density:300,color:`#e8b13a`}}function i(r,i,a){let[o,,s]=r.position,c=(i[0]-o)*t,l=(i[2]-s)*t,[u,,d]=a.size,[f,,p]=e(a.rotation??[0,0,0,1],[1,0,0]),m=(u-d)/2,h=o-a.position[0],g=s-a.position[2],_=Math.min(Math.max(h*f+g*p,-m),m),v=h-f*_,y=g-p*_,b=Math.hypot(v,y),x=d/2+r.radius-b;x>0&&b>0&&(c+=v/b*x*n,l+=y/b*x*n),r.force=[c,0,l]}var a={dinghy:{model:`dinghy`,size:[1.1,.52,.5],density:400,color:`#a5402d`,thrust:95,turnRate:2.4},workboat:{model:`workboat`,size:[1.6,.66,.62],density:420,color:`#1f4e6b`,thrust:220,turnRate:1.8},freighter:{model:`freighter`,size:[2.8,.8,.92],density:240,color:`#2b3a42`,thrust:300,turnRate:.9}},o=.18;function s({model:e,size:t,density:n,color:r},[i,a,s],c=0){return{shape:`boat`,model:e,position:[i,a+o*t[1],s],rotation:[0,Math.sin(c/2),0,Math.cos(c/2)],size:t,density:n,color:r}}function c(e,t){let n=[...e];for(let e of n)e.addEventListener(`click`,()=>{for(let t of n)t.ariaPressed=String(t===e);t(e)})}var l=.08,u=.5,d=class{heading=0;turnRate=0;sideSpeed=0;#e=0;#t=0;#n=null;update(t,n){let[r,,i]=t.position,[a,,o]=e(t.rotation??[0,0,0,1],[1,0,0]);this.heading=Math.atan2(-o,a);let s=this.#n;if(this.#n={x:r,z:i,heading:this.heading},!s||Math.hypot(r-s.x,i-s.z)>u){this.turnRate=this.sideSpeed=this.#e=this.#t=0;return}let c=1-Math.exp(-n/l);this.turnRate+=(f(this.heading-s.heading)/n-this.turnRate)*c,this.#e+=((r-s.x)/n-this.#e)*c,this.#t+=((i-s.z)/n-this.#t)*c,this.sideSpeed=-this.#e*Math.sin(this.heading)-this.#t*Math.cos(this.heading)}},f=e=>Math.atan2(Math.sin(e),Math.cos(e)),p={ArrowUp:`forward`,KeyW:`forward`,ArrowDown:`back`,KeyS:`back`,ArrowLeft:`left`,KeyA:`left`,ArrowRight:`right`,KeyD:`right`},m={slow:.45,normal:1,fast:1.9},h=.5,g=160,_=60,v=250,y=.35,b=class{#e=new Map;#t=null;#n=new d;#r=a.workboat;#i=m.normal;#a=0;#o=0;constructor(e,t){c(t,e=>this.#i=m[e.dataset.speed]),addEventListener(`keydown`,e=>this.#s(e)),addEventListener(`keyup`,e=>this.#e.delete(e.code)),addEventListener(`blur`,()=>this.#e.clear());for(let t of e){let e=t.dataset.command;t.addEventListener(`pointerdown`,n=>{t.setPointerCapture(n.pointerId),this.#e.set(`pointer ${n.pointerId}`,e)}),t.addEventListener(`lostpointercapture`,e=>{this.#e.delete(`pointer ${e.pointerId}`)}),t.addEventListener(`contextmenu`,e=>e.preventDefault())}}get heading(){return this.#n.heading}takeOver(e,t){this.#t=e,this.#r=t,this.#a=0,this.#o=0,this.#n=new d}update(e){if(!this.#t||e<=0)return;let t=1-Math.exp(-e/y);this.#a+=(this.#c(`forward`,`back`)-this.#a)*t,this.#o+=(this.#c(`left`,`right`)-this.#o)*t,this.#n.update(this.#t,e);let{heading:n,turnRate:r,sideSpeed:i}=this.#n,o=this.#a<-.1,s=this.#a*this.#i*this.#r.thrust*(o?h:1),c=-i*v*x(this.#r),l=[Math.cos(n),-Math.sin(n)],u=[-Math.sin(n),-Math.cos(n)];this.#t.force=[l[0]*s+u[0]*c,0,l[1]*s+u[1]*c];let d=this.#o*this.#r.turnRate*(o?-1:1),f=d*_+(d-r)*g;this.#t.torque=[0,f*function(e){let t=({size:[e,,t]})=>e*e+t*t;return x(e)*t(e)/t(a.workboat)}(this.#r),0]}#s(e){let t=p[e.code];!t||e.ctrlKey||e.metaKey||e.altKey||e.target instanceof HTMLInputElement&&e.code.startsWith(`Arrow`)||(e.preventDefault(),this.#e.set(e.code,t))}#c(e,t){let n=[...this.#e.values()];return Number(n.includes(e))-Number(n.includes(t))}};function x(e){let t=({size:[e,t,n],density:r})=>e*t*n*r;return t(e)/t(a.workboat)}var S=.4,C=20,w=class{#e;#t=a.workboat;#n=null;#r=0;#i=1;#a=s(this.#t,[0,0,0]);constructor(e){let t=t=>e.querySelectorAll(`[data-${t}]`);this.#e=new b(t(`command`),t(`speed`)),c(t(`boat`),e=>{this.#t=a[e.dataset.boat],this.#s()})}get boat(){return this.#a}board(e,t,n=1){this.#n=e,this.#i=n,this.#r=t,this.#a=this.#o([0,t,0]),e.colliders.push(this.#a),this.#e.takeOver(this.#a,this.#t)}update(e){this.#e.update(e);let[t,,n]=this.#a.position;this.#n&&(this.#n.detailCenter=[t,n])}follow({camera:e},t){let[n,,r]=this.#a.position,[i,a,o]=e.target,s=Math.hypot(n-i,r-o)>C?1:1-Math.exp(-t/S);e.target=[i+(n-i)*s,a,o+(r-o)*s]}#o(e,t=0){let{density:n}=this.#t;return s({...this.#t,density:n*this.#i},e,t)}#s(){if(!this.#n)return;let{colliders:e}=this.#n,[t,,n]=this.#a.position,r=[t,this.#r,n],i=this.#o(r,this.#e.heading);e.splice(e.indexOf(this.#a),1,i),this.#a=i,this.#e.takeOver(i,this.#t)}},T=`<section class="controls">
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
`;export{i as a,r as i,w as n,c as r,T as t};