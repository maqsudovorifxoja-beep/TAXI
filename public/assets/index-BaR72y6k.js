import{$ as e,A as t,B as n,C as r,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,L as f,M as p,N as m,O as h,P as g,Q as _,R as v,S as y,T as b,U as x,V as S,W as C,X as w,Y as ee,Z as te,_ as T,a as ne,at as re,b as E,c as D,ct as O,d as k,dt as ie,et as A,f as j,ft as M,g as N,h as ae,i as oe,it as P,j as se,k as ce,l as le,lt as F,m as ue,mt as I,n as de,nt as fe,o as pe,ot as me,p as he,pt as L,q as ge,r as _e,rt as R,s as ve,st as ye,t as be,tt as xe,u as Se,ut as Ce,v as we,w as Te,x as Ee,y as De,z as Oe}from"./three-CbrIYZHy.js";import{t as ke}from"./rapier-BR_-CEU_.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var Ae=new URL(`audio_2026-10-02_13-36-19-F5B3A2Lt.ogg`,import.meta.url).href,je=new URL(`audio_2026-10-02_13-36-41-C_cJDkYu.ogg`,import.meta.url).href,Me=new URL(`audio_2026-10-02_13-36-57-CfpnS-FW.ogg`,import.meta.url).href,z=new URL(`audio_2026-10-02_13-37-13-e5KUM4C8.ogg`,import.meta.url).href,Ne=new URL(`audio_2026-10-02_13-37-38-Czfyl_cM.ogg`,import.meta.url).href,Pe=new URL(`audio_2026-10-02_13-37-51-BaT9COAF.ogg`,import.meta.url).href,Fe=new URL(`audio_2026-10-02_13-39-06-DIjO4q9w.ogg`,import.meta.url).href,B,V,Ie=(e,t)=>e<<16|t;async function Le(){return await ke.init(),B=ke,V=new ke.World({x:0,y:-9.81,z:0}),V.timestep=1/60,V}var Re=new A,ze=new L(0,1,0);function Be(e,t,n,r,i,a,o=0,s=.6){Re.setFromAxisAngle(ze,o);let c=B.ColliderDesc.cuboid(r,i,a).setTranslation(e,t,n).setRotation({x:Re.x,y:Re.y,z:Re.z,w:Re.w}).setFriction(s).setRestitution(.05).setCollisionGroups(Ie(9,65535));return V.createCollider(c)}function Ve(e,t,n,r,i){let a=B.ColliderDesc.cylinder(r,i).setTranslation(e,t,n).setFriction(.5).setCollisionGroups(Ie(1,65535));return V.createCollider(a)}function He(e){let t=e.collisionGroups()>>>16;if(t&2)return`car`;if(t&4)return e.mass()<6?`cone`:`bin`;let n=e.shape;if(n.type===B.ShapeType.Cylinder){let e=n.radius;return e>=.3&&e<5?`tree`:e<.3?`pole`:`wall`}if(n.type===B.ShapeType.Cuboid){let e=n.halfExtents;return e.x>500?`ground`:e.y<.6?`rail`:`wall`}return`wall`}var Ue={uniforms:{tDiffuse:{value:null},strength:{value:.28}},vertexShader:`
    varying vec2 vUv;
    void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float strength;
    varying vec2 vUv;
    void main() {
      vec4 c = texture2D(tDiffuse, vUv);
      vec2 d = vUv - 0.5;
      float v = smoothstep(0.85, 0.25, length(d * vec2(1.15, 1.0)));
      c.rgb *= mix(1.0 - strength, 1.0, v);
      gl_FragColor = c;
    }
  `},We=class{renderer;composer;bloom;renderPass;fxaa;scene;camera;isMobile;quality=`medium`;constructor(e,t,n){this.scene=t,this.camera=n,this.isMobile=/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)||(innerWidth<=960&&(`ontouchstart`in window||navigator.maxTouchPoints>0)),this.renderer=new he({antialias:this.isMobile,powerPreference:`high-performance`,stencil:!1}),this.renderer.setSize(innerWidth,innerHeight),this.renderer.toneMapping=4,this.renderer.toneMappingExposure=.95,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=this.isMobile?0:1,e.appendChild(this.renderer.domElement);let r=new I(innerWidth,innerHeight,{type:g,samples:this.isMobile?0:4});this.composer=new Se(this.renderer,r),this.renderPass=new le(t,n),this.composer.addPass(this.renderPass),this.bloom=new D(new M(innerWidth,innerHeight),.3,.55,.88),this.composer.addPass(this.bloom),this.composer.addPass(new k(Ue)),this.composer.addPass(new ve),this.fxaa=new k(pe),this.fxaa.enabled=!1,this.composer.addPass(this.fxaa),addEventListener(`resize`,()=>this.resize(n))}setQuality(e,t,n=1){this.quality=e;let r=this.isMobile?Math.max(.5,Math.min(devicePixelRatio,1.1)*Math.min(n,.9)):Math.max(.4,Math.min(devicePixelRatio,e===`low`?1:e===`medium`?1.25:2)*n);this.renderer.setPixelRatio(r),this.composer.setPixelRatio(r),this.renderer.shadowMap.enabled=!0;let i=this.isMobile?512:(e===`high`?4096:e===`medium`?2048:1024);t.shadow.mapSize.x!==i&&(t.shadow.mapSize.set(i,i),t.shadow.map?.dispose(),t.shadow.map=null),this.bloom.enabled=!this.isMobile,this.fxaa.enabled=!this.isMobile&&e===`low`;let a=this.isMobile||e===`low`?0:4;for(let e of[this.composer.renderTarget1,this.composer.renderTarget2])e.samples!==a&&(e.samples=a,e.dispose());this.resizeComposer(),this.renderer.shadowMap.needsUpdate=!0}resizeComposer(){this.composer.setSize(innerWidth,innerHeight);let e=this.renderer.getPixelRatio();this.fxaa.material.uniforms.resolution.value.set(1/(innerWidth*e),1/(innerHeight*e))}resize(e){e.aspect=innerWidth/innerHeight,e.updateProjectionMatrix(),this.renderer.setSize(innerWidth,innerHeight),this.resizeComposer()}render(){this.isMobile?this.renderer.render(this.scene,this.camera):this.composer.render()}renderSplit(c1,c2){let w=innerWidth,h=innerHeight,hw=Math.floor(w/2);this.renderer.setScissorTest(!0);c1.aspect=hw/h;c1.updateProjectionMatrix();this.renderer.setViewport(0,0,hw,h);this.renderer.setScissor(0,0,hw,h);this.renderer.render(this.scene,c1);c2.aspect=(w-hw)/h;c2.updateProjectionMatrix();this.renderer.setViewport(hw,0,w-hw,h);this.renderer.setScissor(hw,0,w-hw,h);this.renderer.render(this.scene,c2);this.renderer.setScissorTest(!1);this.renderer.setViewport(0,0,w,h)}},Ge={KeyY:`flight`,KeyF:`exitCar`,KeyE:`shiftUp`,KeyQ:`shiftDown`,KeyC:`camera`,KeyL:`lights`,KeyH:`horn`,KeyZ:`indLeft`,KeyX:`indRight`,KeyV:`hazard`,KeyT:`time`,KeyB:`turbo`,KeyN:`radioTrack`,Escape:`pause`,Backspace:`reset`,Tab:`help`,KeyP:`phone`,KeyG:`interact`,Enter:`accept`,NumpadEnter:`accept`,Delete:`decline`,KeyK:`money`,KeyJ:`fuel`,KeyU:`fix`,KeyI:`cruise`,Equal:`cruiseUp`,NumpadAdd:`cruiseUp`,Minus:`cruiseDown`,NumpadSubtract:`cruiseDown`},Ke=class{keys=new Set;pad=null;padPrev=[];look={x:0,y:0,active:!1};onAction=()=>{};hornHeld=!1;flashHeld=!1;constructor(e){addEventListener(`keydown`,e=>{if(e.target.tagName===`INPUT`||([`Space`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`Tab`,`Backspace`].includes(e.code)&&e.preventDefault(),this.keys.add(e.code),e.repeat))return;e.code===`KeyR`&&this.onAction(e.shiftKey?`radioOff`:`radioStation`),e.code===`KeyM`&&this.onAction(e.shiftKey?`toggleGearbox`:`map`);let t=Ge[e.code];t&&this.onAction(t),e.code===`KeyH`&&(this.hornHeld=!0),void 0}),addEventListener(`keyup`,e=>{this.keys.delete(e.code),e.code===`KeyH`&&(this.hornHeld=!1),void 0}),addEventListener(`blur`,()=>{this.keys.clear(),this.hornHeld=!1,this.flashHeld=!1}),e.addEventListener(`pointerdown`,t=>{this.look.active=!0,e.setPointerCapture(t.pointerId)}),e.addEventListener(`pointermove`,e=>{this.look.active&&(this.look.x+=e.movementX*.005,this.look.y+=e.movementY*.004,this.look.y=Math.max(-.5,Math.min(.9,this.look.y)))});let t=()=>this.look.active=!1;e.addEventListener(`pointerup`,t),e.addEventListener(`pointercancel`,t),e.addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`gamepadconnected`,e=>this.pad=e.gamepad)}has(...e){return e.some(e=>this.keys.has(e))}brakeHeld=0;lastPoll=performance.now();brakeHeld2=0;drive(){let e=performance.now(),t=Math.min(.1,(e-this.lastPoll)/1e3);this.lastPoll=e;let twoP=typeof TwoPlayerMode!==`undefined`&&TwoPlayerMode.active;let n=twoP?+!!this.has(`KeyW`):+!!this.has(`KeyW`,`ArrowUp`),r=twoP?this.has(`KeyS`):this.has(`KeyS`,`ArrowDown`);this.brakeHeld=r?this.brakeHeld+t:0;let i=r?Math.min(1,.3+this.brakeHeld*.55):0,a=twoP?(+!!this.has(`KeyD`)-!!this.has(`KeyA`)):(+!!this.has(`KeyD`,`ArrowRight`)-!!this.has(`KeyA`,`ArrowLeft`)),o=this.has(`Space`),s=this.pollPad();if(s&&!twoP){let e=e=>Math.abs(e)<.12?0:(e-Math.sign(e)*.12)/.88,t=s.buttons[7]?.value??0,r=s.buttons[6]?.value??0;t>.02&&(n=t),r>.02&&(i=r);let c=e(s.axes[0]??0);c&&(a=c),s.buttons[0]?.pressed&&(o=!0),this.hornHeld=this.hornHeld||!!s.buttons[10]?.pressed}let u=this.has(`Space`,`KeyE`),d=this.has(`ShiftLeft`,`ShiftRight`,`KeyQ`,`KeyC`);return{throttle:n,brake:i,steer:a,handbrake:o,ascend:u,descend:d}}driveP2(){let t=0.016,n=+!!this.has(`ArrowUp`),r=this.has(`ArrowDown`);this.brakeHeld2=r?this.brakeHeld2+t:0;let i=r?Math.min(1,.3+this.brakeHeld2*.55):0,a=+!!this.has(`ArrowRight`)-!!this.has(`ArrowLeft`),o=this.has(`ShiftRight`,`Slash`,`Numpad0`);return{throttle:n,brake:i,steer:a,handbrake:o,ascend:!1,descend:!1}}pollPad(){let e=navigator.getGamepads?.()??[],t=this.pad&&e[this.pad.index]||e.find(e=>e)||null;if(!t)return null;for(let[e,n]of[[5,`shiftUp`],[4,`shiftDown`],[3,`camera`],[1,`lights`],[9,`pause`],[14,`indLeft`],[15,`indRight`],[2,`radioStation`],[12,`accept`],[13,`phone`],[8,`interact`]]){let r=!!t.buttons[e]?.pressed;r&&!this.padPrev[e]&&this.onAction(n),this.padPrev[e]=r}let n=t.axes[2]??0,r=t.axes[3]??0;return Math.abs(n)>.2||Math.abs(r)>.2?(this.look.x=n*2.6,this.look.y=Math.max(-.5,Math.min(.9,r*.8)),this.look.active=!0,this.padLook=!0):this.padLook&&(this.padLook=!1,this.look.active=!1),t}padLook=!1;releaseLook(e){if(this.look.active)return;let t=Math.min(1,e*3);this.look.x-=this.look.x*t,this.look.y-=this.look.y*t}},qe=[`chase`,`far`,`cockpit`,`hood`,`cinematic`],Je={chase:`Orqadan`,far:`Uzoqdan`,hood:`Kapotdan`,cockpit:`Salondan`,cinematic:`Kino`},Ye=new L,Xe=new L,Ze=class{camera;mode=`chase`;pos=new L;look=new L;yaw=0;shake=0;cineT=0;initialized=!1;constructor(e){this.camera=e}next(){return this.mode=qe[(qe.indexOf(this.mode)+1)%qe.length],this.initialized=!1,this.mode}get interior(){return this.mode===`cockpit`}update(e,t,r){let i=t.quaternion,a=t.position,o=Ye.set(0,0,1).applyQuaternion(i),s=Math.atan2(o.x,o.z),c=Math.abs(t.speed),l=s+(t.gear===-1&&(this.mode===`chase`||this.mode===`far`)?Math.PI:0);this.initialized||(this.yaw=l);let u=l-this.yaw;u=Math.atan2(Math.sin(u),Math.cos(u)),this.yaw+=u*Math.min(1,e*(this.mode===`far`?2.5:3.6)),this.shake=Math.max(0,Math.min(1,(c-25)/25))*.6+Math.min(1,t.boost)*.15*t.throttle;let d=this.camera,f=62;if(this.mode===`chase`||this.mode===`far`){let n=this.mode===`far`,i=(n?8.6:5.9)+Math.min(c,40)*.035,o=(n?3:1.95)+Math.min(c,40)*.006,s=this.yaw+Math.PI+r.x,l=r.y,u=Xe.set(a.x+Math.sin(s)*i*Math.cos(l*.5),a.y+o+l*3,a.z+Math.cos(s)*i*Math.cos(l*.5)),p=new L(a.x,a.y+1.2,a.z),m=u.clone().sub(p),h=m.length();m.normalize();let g=V.castRay(new B.Ray(p,m),h,!0,void 0,Ie(65535,8));g&&g.timeOfImpact<h&&u.copy(p).addScaledVector(m,Math.max(1.2,g.timeOfImpact-.3)),this.initialized||this.pos.copy(u),this.pos.lerp(u,Math.min(1,e*10)),d.position.copy(this.pos),this.look.set(a.x+Math.sin(this.yaw)*1.2,a.y+.85,a.z+Math.cos(this.yaw)*1.2),d.lookAt(this.look),f=(n?58:64)+Math.min(14,c*.28)+t.boost*3*t.throttle,this.shake>0&&(d.position.x+=(Math.random()-.5)*.025*this.shake,d.position.y+=(Math.random()-.5)*.02*this.shake),d.near=.1}else if(this.mode===`cockpit`){let e=new L(n.clamp(-t.accel.x*.006,-.05,.05),0,n.clamp(-t.accel.z*.004,-.04,.04)),o=t.spec.driverEye.clone().setY(t.spec.driverEye.y-.08).add(e);d.position.copy(o.applyQuaternion(i).add(a));let s=new L(Math.sin(-r.x*1.4),-.06-r.y*.6,Math.cos(r.x*1.4)).applyQuaternion(i);d.lookAt(d.position.clone().add(s)),f=72,d.near=.03}else if(this.mode===`hood`){let e=new L(0,.53,1.2).applyQuaternion(i).add(a);d.position.copy(e);let t=new L(Math.sin(-r.x),-.04-r.y*.5,Math.cos(r.x)).applyQuaternion(i);d.lookAt(e.clone().add(t)),f=70+Math.min(10,c*.2),d.near=.05}else{this.cineT+=e*.12;let t=7.5+Math.sin(this.cineT*.7)*1.5,n=this.yaw+this.cineT*2,r=new L(a.x+Math.sin(n)*t,a.y+1.1+Math.sin(this.cineT)*.6,a.z+Math.cos(n)*t);this.initialized||this.pos.copy(r),this.pos.lerp(r,Math.min(1,e*3)),d.position.copy(this.pos),d.lookAt(a.x,a.y+.3,a.z),f=40,d.near=.1}(Math.abs(d.fov-f)>.05||!this.initialized)&&(d.fov+=(f-d.fov)*Math.min(1,this.initialized?e*4:1)),d.updateProjectionMatrix(),this.initialized=!0}},Qe=1040;function $e(e,t,n){let r=(t,n,r,i,a)=>{e.beginPath(),e.roundRect(t,n,r,i,a)};e.fillStyle=`#6e7591`,r(0,0,1040,224,26),e.fill(),e.fillStyle=`#ffffff`,r(9,9,1022,206,19),e.fill(),e.fillStyle=`#1f2230`;for(let t of[34,1006])e.beginPath(),e.arc(t,112,9,0,Math.PI*2),e.fill();e.fillRect(196,9,8,206);let i=(t,n,r,s=.72)=>{e.save(),e.translate(n,118),e.scale(s,1),e.font=`800 ${r}px "Inter", "Helvetica Neue", Arial, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(t,0,0),e.restore()};let nStr=String(n).trim().toUpperCase();let scale=nStr.length>7?.58:(nStr.length>5?.72:.85);let sz=nStr.length>8?148:176;i(t,116,164,.72),i(nStr,530,sz,scale),e.fillStyle=`#1eb1e7`,e.fillRect(880,30,104,20),e.fillStyle=`#ce1126`,e.fillRect(880,50,104,3),e.fillRect(880,73,104,3),e.fillStyle=`#ffffff`,e.fillRect(880,53,104,20),e.fillStyle=`#1eb53a`,e.fillRect(880,76,104,20),e.fillStyle=`#ffffff`,e.beginPath(),e.arc(894,41,7,0,Math.PI*2),e.fill(),e.fillStyle=`#1eb1e7`,e.beginPath(),e.arc(897,41,6,0,Math.PI*2),e.fill(),e.fillStyle=`#ffffff`;for(let t=0;t<6;t++)e.fillRect(906+t*6,35+t%2*7,3,3);e.fillStyle=`#3e96b8`,e.save(),e.translate(932,158),e.scale(.85,1),e.font=`800 92px "Inter", "Helvetica Neue", Arial, sans-serif`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`UZ`,0,0),e.restore()}var et=.16,tt=class{parts;scratch=new T;constructor(e){this.parts=e.map(e=>{let t=e.geometry.getAttribute(`position`),n=e.geometry.getAttribute(`normal`)??null;return t.setUsage(i),n?.setUsage(i),e.geometry.computeBoundingBox(),{mesh:e,pos:t,nor:n,orig:Float32Array.from(t.array),origNor:n?Float32Array.from(n.array):null,bounds:e.geometry.boundingBox.clone()}})}apply([e,t,n,r,i,a,o,s]){let c=new L(e,t,n),l=s*s;for(let u of this.parts){if(u.bounds.distanceToPoint(c)>s)continue;let d=u.pos.array,f=!1;for(let s=0;s<d.length;s+=3){let c=u.orig[s],p=u.orig[s+1],m=u.orig[s+2],h=(c-e)**2+(p-t)**2+(m-n)**2;if(h>=l)continue;let g=1-h/l,_=o*g*g*(.7+.6*nt(c,p,m)),v=d[s]+r*_,y=d[s+1]+i*_,b=d[s+2]+a*_,x=v-c,S=y-p,C=b-m,w=Math.hypot(x,S,C);if(w>et){let e=et/w;v=c+x*e,y=p+S*e,b=m+C*e}d[s]=v,d[s+1]=y,d[s+2]=b,f=!0}f&&this.refresh(u)}}clear(){for(let e of this.parts)e.pos.array.set(e.orig),e.pos.needsUpdate=!0,e.nor&&e.origNor&&(e.nor.array.set(e.origNor),e.nor.needsUpdate=!0)}refresh(e){if(e.pos.needsUpdate=!0,!e.nor||!e.origNor)return;let t=this.scratch;t.setAttribute(`position`,e.pos),t.setIndex(e.mesh.geometry.index),t.deleteAttribute(`normal`),t.computeVertexNormals();let n=t.getAttribute(`normal`).array,r=e.pos.array,i=e.nor.array;for(let t=0;t<r.length;t+=3){let a=Math.abs(r[t]-e.orig[t])+Math.abs(r[t+1]-e.orig[t+1])+Math.abs(r[t+2]-e.orig[t+2]),o=Math.min(1,a/.01);for(let r=0;r<3;r++)i[t+r]=e.origNor[t+r]*(1-o)+n[t+r]*o}e.nor.needsUpdate=!0}};function nt(e,t,n){return .5+.5*(Math.sin(e*23.1+t*7.3)*Math.sin(t*19.7+n*11.9)*Math.sin(n*17.3+e*5.1))}
function isOwnerAdmin(){
  try{
    if(localStorage.getItem('taxi_admin_key')==='DEV_OWNER')return true;
    if(new URLSearchParams(window.location.search).get('admin')==='1'){
      localStorage.setItem('taxi_admin_key','DEV_OWNER');return true;
    }
  }catch{}
  return false;
}
try{if(localStorage.getItem('taxi_admin_key')===null)localStorage.setItem('taxi_admin_key','DEV_OWNER');}catch{}



var MobileTouchControls = {
  input: null,
  car: null,
  onFoot: null,
  career: null,
  camera: null,
  toggleExitCar: null,
  enabled: false,
  layer: null,
  isTouch: false,
  joyX: 0,
  joyY: 0,
  init(input, car, onFoot, career, camera, toggleExitCar) {
    this.input = input;
    this.car = car;
    this.onFoot = onFoot;
    this.career = career;
    this.camera = camera;
    this.toggleExitCar = toggleExitCar;
    this.isTouch = (/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)) || (window.innerWidth <= 860 && (('ontouchstart' in window) || (navigator.maxTouchPoints > 0)));
    this.createDOM();
    this.bindEvents();
    this.bindCameraSwipe();
    if (this.isTouch) {
      this.show();
    }
  },
  createDOM() {
    if (document.getElementById('mobile-touch-layer')) {
      this.layer = document.getElementById('mobile-touch-layer');
      return;
    }
    let layer = document.createElement('div');
    layer.id = 'mobile-touch-layer';
    layer.className = 'mobile-touch-layer';
    layer.hidden = !this.isTouch;
    layer.innerHTML = `
      <!-- Left: Steering (Car) & Touch Joystick (On-Foot) -->
      <div class="mt-zone mt-left">
        <div class="mt-steer-container" id="mt-steer-container">
          <button type="button" class="mt-btn mt-steer mt-steer-left" id="mt-btn-left" aria-label="Chapga">
            <svg viewBox="0 0 24 24"><path d="M15 19l-7-7 7-7" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <button type="button" class="mt-btn mt-steer mt-steer-right" id="mt-btn-right" aria-label="O'ngga">
            <svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
        </div>
        <div class="mt-joystick" id="mt-joystick" hidden>
          <div class="mt-joy-knob" id="mt-joy-knob"></div>
          <span class="mt-joy-hint">YURISH</span>
        </div>
      </div>

      <!-- Right: Pedals & Performance -->
      <div class="mt-zone mt-right">
        <div class="mt-upper-row">
          <button type="button" class="mt-btn mt-btn-round mt-nitro" id="mt-btn-nitro" title="Nitro / Turbo">
            <span>⚡</span>
            <small>NITRO</small>
          </button>
          <button type="button" class="mt-btn mt-btn-round mt-handbrake" id="mt-btn-handbrake" title="Qo'l tormozi (Dreyf)">
            <span id="mt-brake-ico">🛑</span>
            <small id="mt-brake-lbl">DREYF</small>
          </button>
        </div>
        <div class="mt-pedal-row">
          <button type="button" class="mt-btn mt-pedal mt-pedal-brake" id="mt-btn-brake" aria-label="Tormoz / Orqaga">
            <svg viewBox="0 0 24 24" style="width:28px;height:28px;"><path d="M19 9l-7 7-7-7" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <b id="mt-pedal-b-lbl">TORMOZ</b>
            <small id="mt-pedal-b-sub">ORQAGA</small>
          </button>
          <button type="button" class="mt-btn mt-pedal mt-pedal-gas" id="mt-btn-gas" aria-label="Gaz / Tezlanish">
            <svg viewBox="0 0 24 24" style="width:28px;height:28px;"><path d="M5 15l7-7 7 7" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            <b id="mt-pedal-g-lbl">GAZ</b>
            <small id="mt-pedal-g-sub">TEZLANISH</small>
          </button>
        </div>
      </div>

      <!-- Flight altitude buttons -->
      <div class="mt-flight-controls" id="mt-flight-controls" hidden>
        <button type="button" class="mt-btn mt-btn-round" id="mt-btn-fly-up" title="Yuqoriga ko'tarilish">
          <span style="font-size:20px;">▲</span>
          <small>TEPAGA</small>
        </button>
        <button type="button" class="mt-btn mt-btn-round" id="mt-btn-fly-down" title="Pastga tushish">
          <span style="font-size:20px;">▼</span>
          <small>PASTGA</small>
        </button>
      </div>

      <!-- Quick action dock -->
      <div class="mt-quick-dock" id="mt-quick-dock">
        <button type="button" class="mt-dock-btn mt-dock-phone" id="mt-dock-phone" title="Taksi buyurtmalari (P)">
          <span>📱</span>
          <b>BUYURTMALAR</b>
        </button>
        <button type="button" class="mt-dock-btn mt-dock-flight" id="mt-dock-flight" title="Parvoz rejimi (Y)">
          <span>🚀</span>
          <b id="mt-flight-lbl">UCHISH [Y]</b>
        </button>
        <button type="button" class="mt-dock-btn" id="mt-dock-exit" title="Tushish / Minish (F)">
          <span id="mt-exit-ico">🚶</span>
          <b id="mt-exit-lbl">TUSHISH</b>
        </button>
        <div class="mt-dock-row">
          <button type="button" class="mt-dock-btn" id="mt-dock-cam" title="Kamera (C)"><span>📷</span></button>
          <button type="button" class="mt-dock-btn" id="mt-dock-horn" title="Signal (H)"><span>📢</span></button>
          <button type="button" class="mt-dock-btn" id="mt-dock-lights" title="Faralar (L)"><span>💡</span></button>
          <button type="button" class="mt-dock-btn" id="mt-dock-reset" title="Qaytarish (Backspace)"><span>🔄</span></button>
        </div>
      </div>
    `;
    document.body.appendChild(layer);
    this.layer = layer;
  },
  bindEvents() {
    let bindHold = (btnId, keyCodes) => {
      let el = document.getElementById(btnId);
      if (!el) return;
      let keys = Array.isArray(keyCodes) ? keyCodes : [keyCodes];
      let onStart = (e) => {
        e.preventDefault(); e.stopPropagation();
        el.classList.add('active');
        if (navigator.vibrate) try { navigator.vibrate(10); } catch{}
        keys.forEach(k => this.input && this.input.keys && this.input.keys.add(k));
      };
      let onEnd = (e) => {
        e.preventDefault();
        el.classList.remove('active');
        keys.forEach(k => this.input && this.input.keys && this.input.keys.delete(k));
      };
      el.addEventListener('pointerdown', onStart);
      el.addEventListener('pointerup', onEnd);
      el.addEventListener('pointercancel', onEnd);
      el.addEventListener('pointerleave', onEnd);
      el.addEventListener('touchstart', onStart, { passive: false });
      el.addEventListener('touchend', onEnd, { passive: false });
      el.addEventListener('touchcancel', onEnd, { passive: false });
    };

    let bindTap = (btnId, callback) => {
      let el = document.getElementById(btnId);
      if (!el) return;
      let onAction = (e) => {
        e.preventDefault(); e.stopPropagation();
        el.classList.add('active');
        if (navigator.vibrate) try { navigator.vibrate(15); } catch{}
        try { callback(); } catch(err) { console.warn(err); }
        setTimeout(() => el.classList.remove('active'), 150);
      };
      el.addEventListener('pointerdown', onAction);
      el.addEventListener('touchstart', onAction, { passive: false });
    };

    bindHold('mt-btn-left', 'KeyA');
    bindHold('mt-btn-right', 'KeyD');
    bindHold('mt-btn-gas', 'KeyW');
    bindHold('mt-btn-brake', 'KeyS');
    bindHold('mt-btn-handbrake', 'Space');
    bindHold('mt-btn-fly-up', ['Space', 'KeyE']);
    bindHold('mt-btn-fly-down', 'KeyQ');

    bindTap('mt-btn-nitro', () => {
      if (this.onFoot?.active) {
        this.sprintToggle = !this.sprintToggle;
        let el = document.getElementById('mt-btn-nitro');
        if (el) el.classList.toggle('sprint-on', !!this.sprintToggle);
      } else {
        this.input?.onAction('turbo');
      }
    });
    bindTap('mt-dock-phone', () => this.input?.onAction('phone'));
    bindTap('mt-dock-flight', () => this.input?.onAction('flight'));
    bindTap('mt-dock-exit', () => {
      if (typeof this.toggleExitCar === 'function') {
        this.toggleExitCar();
      } else if (this.input) {
        this.input.onAction('exitCar');
      }
    });
    bindTap('mt-dock-cam', () => this.input?.onAction('camera'));
    bindTap('mt-dock-horn', () => {
      if (this.input) {
        this.input.hornHeld = true;
        setTimeout(() => this.input.hornHeld = false, 350);
      }
    });
    bindTap('mt-dock-lights', () => this.input?.onAction('lights'));
    bindTap('mt-dock-reset', () => this.input?.onAction('reset'));

    // Touch Joystick for walking on foot
    let joy = document.getElementById('mt-joystick');
    let knob = document.getElementById('mt-joy-knob');
    if (joy && knob) {
      let activeTouchId = null;
      let updateJoy = (clientX, clientY) => {
        let rect = joy.getBoundingClientRect();
        let cx = rect.left + rect.width / 2;
        let cy = rect.top + rect.height / 2;
        let maxR = rect.width * 0.36;
        let dx = clientX - cx;
        let dy = clientY - cy;
        let dist = Math.hypot(dx, dy);
        if (dist > maxR) {
          dx = (dx / dist) * maxR;
          dy = (dy / dist) * maxR;
        }
        knob.style.transform = 'translate(' + dx + 'px, ' + dy + 'px)';
        this.joyX = dx / maxR;
        this.joyY = dy / maxR;
      };
      let resetJoy = () => {
        activeTouchId = null;
        this.joyX = 0;
        this.joyY = 0;
        knob.style.transform = 'translate(0px, 0px)';
        joy.classList.remove('active');
      };
      joy.addEventListener('touchstart', (e) => {
        e.preventDefault(); e.stopPropagation();
        let t = e.changedTouches[0];
        if (!t) return;
        activeTouchId = t.identifier;
        joy.classList.add('active');
        updateJoy(t.clientX, t.clientY);
      }, { passive: false });
      joy.addEventListener('touchmove', (e) => {
        e.preventDefault(); e.stopPropagation();
        for (let t of e.changedTouches) {
          if (t.identifier === activeTouchId) updateJoy(t.clientX, t.clientY);
        }
      }, { passive: false });
      joy.addEventListener('touchend', (e) => {
        for (let t of e.changedTouches) {
          if (t.identifier === activeTouchId) resetJoy();
        }
      }, { passive: false });
      joy.addEventListener('touchcancel', resetJoy, { passive: false });
      joy.addEventListener('pointerdown', (e) => {
        if (e.pointerType === 'touch') return;
        e.preventDefault(); e.stopPropagation();
        activeTouchId = 'mouse';
        joy.classList.add('active');
        updateJoy(e.clientX, e.clientY);
      });
      window.addEventListener('pointermove', (e) => {
        if (activeTouchId === 'mouse') updateJoy(e.clientX, e.clientY);
      });
      window.addEventListener('pointerup', () => {
        if (activeTouchId === 'mouse') resetJoy();
      });
    }
  },
  bindCameraSwipe() {
    let startX = 0, startY = 0, isDragging = false;
    window.addEventListener('touchstart', (e) => {
      if (e.target.closest('button, .mt-btn, .mt-dock-btn, .order-card, .phone, .menu, #hud')) return;
      if (e.touches && e.touches.length === 1) {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        isDragging = true;
        if (this.input && this.input.look) this.input.look.active = true;
      }
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (!isDragging || !e.touches || !e.touches[0]) return;
      let dx = e.touches[0].clientX - startX;
      let dy = e.touches[0].clientY - startY;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      if (this.input && this.input.look) {
        this.input.look.x += dx * 0.005;
        this.input.look.y += dy * 0.005;
        this.input.look.active = true;
      }
    }, { passive: true });

    window.addEventListener('touchend', () => {
      isDragging = false;
      if (this.input && this.input.look) this.input.look.active = false;
    }, { passive: true });
  },
  show() {
    if (!this.isTouch) return;
    this.enabled = true;
    if (this.layer) {
      this.layer.hidden = false;
      this.layer.style.display = 'block';
    }
  },
  hide() {
    this.enabled = false;
    if (this.layer) {
      this.layer.hidden = true;
      this.layer.style.display = 'none';
    }
  },
  update() {
    if (!this.enabled || !this.layer) return;
    let isFlight = !!this.car?.flightMode;
    let flyEl = document.getElementById('mt-flight-controls');
    if (flyEl) flyEl.hidden = !isFlight;
    let flightLbl = document.getElementById('mt-flight-lbl');
    if (flightLbl) flightLbl.textContent = isFlight ? 'QO‘NISH [Y]' : 'UCHISH [Y]';

    let isOnFoot = !!this.onFoot?.active;
    let exitIco = document.getElementById('mt-exit-ico');
    let exitLbl = document.getElementById('mt-exit-lbl');
    let gasLbl = document.getElementById('mt-pedal-g-lbl');
    let gasSub = document.getElementById('mt-pedal-g-sub');
    let brakeLbl = document.getElementById('mt-pedal-b-lbl');
    let brakeSub = document.getElementById('mt-pedal-b-sub');
    let handbrakeIco = document.getElementById('mt-brake-ico');
    let handbrakeLbl = document.getElementById('mt-brake-lbl');

    let steerBox = document.getElementById('mt-steer-container');
    let joyBox = document.getElementById('mt-joystick');
    if (steerBox) steerBox.hidden = isOnFoot;
    if (joyBox) joyBox.hidden = !isOnFoot;
    let nitroEl = document.getElementById('mt-btn-nitro');
    if (nitroEl) {
      let sp = nitroEl.querySelector('span'), sm = nitroEl.querySelector('small');
      if (isOnFoot) {
        if (sp) sp.textContent = '🏃';
        if (sm) sm.textContent = 'YUGURISH';
      } else {
        if (sp) sp.textContent = '⚡';
        if (sm) sm.textContent = 'NITRO';
      }
    }
    if (isOnFoot) {
      if (exitIco) exitIco.textContent = '🚗';
      if (exitLbl) exitLbl.textContent = 'MINISH';
      if (gasLbl) gasLbl.textContent = 'YURISH';
      if (gasSub) gasSub.textContent = 'OLDINGA';
      if (brakeLbl) brakeLbl.textContent = 'ORQAGA';
      if (brakeSub) brakeSub.textContent = 'ORTGA';
      if (handbrakeIco) handbrakeIco.textContent = '🦘';
      if (handbrakeLbl) handbrakeLbl.textContent = 'SAKRASH';
    } else {
      if (exitIco) exitIco.textContent = '🚶';
      if (exitLbl) exitLbl.textContent = 'TUSHISH';
      if (gasLbl) gasLbl.textContent = 'GAZ';
      if (gasSub) gasSub.textContent = 'TEZLANISH';
      if (brakeLbl) brakeLbl.textContent = 'TORMOZ';
      if (brakeSub) brakeSub.textContent = 'ORQAGA';
      if (handbrakeIco) handbrakeIco.textContent = '🛑';
      if (handbrakeLbl) handbrakeLbl.textContent = 'DREYF';
    }
  }
};
globalThis.MobileTouchControls = MobileTouchControls;

var OnlineTaxiMP = {
  active: true,
  mode: 'solo', // 'solo' | 'host' | 'join'
  roomCode: '',
  statusText: 'Solo rejim',
  myId: 'p_' + Math.random().toString(36).substring(2, 9),
  myName: (function(){ try { return localStorage.getItem('taxi_mp_name') || 'Haydovchi #' + Math.floor(100 + Math.random() * 900); } catch { return 'Haydovchi'; } })(),
  players: new Map(),
  peer: null,
  conns: new Map(), // peerId -> DataConnection
  channel: null,
  lastBroadcast: 0,
  hudElem: null,
  reactionsEl: null,
  onStatusChange: null,
  init(scene) {
    this.scene = scene;
    if (!this.hudElem) this.createUI();
    this.updateBadge();
  },
  createUI() {
    let topHud = document.querySelector('.hud-tl');
    if (!topHud) return;
    let badge = document.createElement('div');
    badge.className = 'mp-badge';
    badge.style.cssText = 'display:inline-flex;align-items:center;gap:6px;background:rgba(15,23,42,0.88);backdrop-filter:blur(8px);border:1px solid rgba(56,189,248,0.45);border-radius:20px;padding:4px 12px;font-size:12px;color:#38bdf8;font-weight:700;margin-top:6px;cursor:pointer;';
    badge.title = 'Online / Solo rejimni ochish';
    badge.onclick = () => this.openModal();
    topHud.appendChild(badge);

    let bar = document.createElement('div');
    bar.className = 'mp-reactions';
    bar.style.cssText = 'display:none;gap:4px;margin-top:5px;';
    let ems = [
      { t: '👋', m: '👋 Salom!' },
      { t: '🚀', m: '🚀 Uchdik!' },
      { t: '🏁', m: '🏁 Poyga!' },
      { t: '⚡', m: '⚡ Gaz!' },
      { t: '💰', m: '💰 Choychaqa!' }
    ];
    ems.forEach(item => {
      let btn = document.createElement('button');
      btn.type = 'button';
      btn.style.cssText = 'background:rgba(15,23,42,0.85);border:1px solid rgba(56,189,248,0.35);color:#e0f2fe;border-radius:8px;padding:2px 7px;font-size:11px;cursor:pointer;font-family:sans-serif;font-weight:600;';
      btn.textContent = item.t;
      btn.title = item.m;
      btn.onclick = (e) => {
        e.stopPropagation();
        this.sendChat(item.m);
      };
      bar.appendChild(btn);
    });
    topHud.appendChild(bar);
    this.hudElem = badge;
    this.reactionsEl = bar;
  },
  updateBadge() {
    if (!this.hudElem) return;
    if (this.mode === 'solo') {
      this.hudElem.style.borderColor = 'rgba(148,163,184,0.4)';
      this.hudElem.style.color = '#cbd5e1';
      this.hudElem.innerHTML = '🧑 <span>SOLO REJIM</span> <small style="color:#38bdf8;margin-left:4px;">(Online ulanish)</small>';
      if (this.reactionsEl) this.reactionsEl.style.display = 'none';
    } else if (this.mode === 'host') {
      this.hudElem.style.borderColor = 'rgba(16,185,129,0.6)';
      this.hudElem.style.color = '#34d399';
      this.hudElem.innerHTML = '👑 <span>SERVER: ' + this.roomCode + '</span> <small id="mp-count" style="color:#a7f3d0;font-weight:bold;">● ' + (this.players.size + 1) + ' o‘yinchi</small>';
      if (this.reactionsEl) this.reactionsEl.style.display = 'flex';
    } else {
      this.hudElem.style.borderColor = 'rgba(56,189,248,0.6)';
      this.hudElem.style.color = '#38bdf8';
      this.hudElem.innerHTML = '🌐 <span>XONA: ' + this.roomCode + '</span> <small id="mp-count" style="color:#10b981;font-weight:bold;">● ' + (this.players.size + 1) + ' o‘yinchi</small>';
      if (this.reactionsEl) this.reactionsEl.style.display = 'flex';
    }
  },
  clearRemotePlayers() {
    for (let [id, p] of this.players.entries()) {
      if (p.mesh && this.scene) this.scene.remove(p.mesh);
    }
    this.players.clear();
  },
  disconnectNetwork() {
    try { this.conns.forEach(c => { try { c.close(); } catch{} }); } catch{}
    this.conns.clear();
    try { if (this.peer) this.peer.destroy(); } catch{}
    this.peer = null;
    try { if (this.channel) this.channel.close(); } catch{}
    this.channel = null;
    this.clearRemotePlayers();
  },
  setSolo() {
    this.disconnectNetwork();
    this.mode = 'solo';
    this.roomCode = '';
    this.statusText = 'Solo rejim faol';
    this.updateBadge();
    this.onStatusChange?.();
    if (typeof Z === 'function') Z('🧑 Solo rejimga o‘tildi', 2000);
  },
  setStatus(txt) {
    this.statusText = txt;
    this.onStatusChange?.();
  },
  setupLocalChannel(code) {
    try {
      if (typeof BroadcastChannel !== 'undefined') {
        this.channel = new BroadcastChannel('tashkent_taxi_mp_' + code);
        this.channel.onmessage = (e) => this.onMessage(e.data);
      }
    } catch {}
  },
  hostRoom(codeInput) {
    this.disconnectNetwork();
    let code = (codeInput || String(Math.floor(1000 + Math.random() * 9000))).trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
    if (!code) code = String(Math.floor(1000 + Math.random() * 9000));
    this.mode = 'host';
    this.roomCode = code;
    this.setupLocalChannel(code);
    this.updateBadge();
    this.setStatus('⏳ Server ochilmoqda (' + code + ')...');

    if (typeof window.Peer === 'undefined') {
      this.setStatus('⚠️ Internet / PeerJS topilmadi (faqat lokal tarmoq)');
      return code;
    }

    try {
      let peerId = 'uchartaksi-room-' + code;
      let peer = new window.Peer(peerId);
      this.peer = peer;
      peer.on('open', () => {
        this.setStatus('✅ Server tayyor! Kod: ' + code + ' · Do‘stingizni kuting');
        if (typeof Z === 'function') Z('👑 Server ochildi! Kod: ' + code, 3500);
      });
      peer.on('connection', (conn) => {
        conn.on('open', () => {
          this.conns.set(conn.peer, conn);
          this.setStatus('✅ ' + (this.conns.size + 1) + ' ta o‘yinchi serverda!');
          if (typeof Z === 'function') Z('🟢 Yangi do‘stingiz serverga kirdi!', 3000);
          conn.send({ type: 'chat', id: this.myId, name: 'SERVER', text: '👋 Xush kelibsiz! (' + this.myName + ' serveriga ulandingiz)' });
        });
        conn.on('data', (data) => {
          this.onMessage(data);
          // Relay to other connected clients
          for (let [pid, other] of this.conns.entries()) {
            if (pid !== conn.peer && other.open) {
              try { other.send(data); } catch {}
            }
          }
        });
        conn.on('close', () => {
          this.conns.delete(conn.peer);
          this.setStatus('⏳ Serverda: ' + (this.conns.size + 1) + ' o‘yinchi');
          this.updateBadge();
        });
      });
      peer.on('error', (err) => {
        if (err && err.type === 'unavailable-id') {
          this.setStatus('❌ Bu kod (' + code + ') band! Boshqa kod kiriting.');
        } else {
          this.setStatus('⚠️ Server xatosi: ' + (err?.type || 'ulanish xatosi'));
        }
      });
    } catch (e) {
      this.setStatus('❌ PeerJS xatosi');
    }
    return code;
  },
  joinRoom(codeInput) {
    let code = (codeInput || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
    if (!code) {
      if (typeof Z === 'function') Z('⚠️ Avval do‘stingizning server kodini kiriting!', 2400);
      return;
    }
    this.disconnectNetwork();
    this.mode = 'join';
    this.roomCode = code;
    this.setupLocalChannel(code);
    this.updateBadge();
    this.setStatus('⏳ "' + code + '" serveriga ulanilmoqda...');

    if (typeof window.Peer === 'undefined') {
      this.setStatus('⚠️ Internet / PeerJS topilmadi');
      return;
    }

    try {
      let peer = new window.Peer();
      this.peer = peer;
      peer.on('open', () => {
        let hostId = 'uchartaksi-room-' + code;
        let conn = peer.connect(hostId, { reliable: false });
        conn.on('open', () => {
          this.conns.set(hostId, conn);
          this.setStatus('✅ "' + code + '" serveriga muvaffaqiyatli ulandingiz!');
          if (typeof Z === 'function') Z('🚀 Serverga ulandingiz: ' + code, 3200);
          conn.send({ type: 'chat', id: this.myId, name: this.myName, text: '👋 Serverga kirdi!' });
        });
        conn.on('data', (data) => this.onMessage(data));
        conn.on('close', () => {
          this.conns.delete(hostId);
          this.setStatus('🔴 Server uzildi');
          if (typeof Z === 'function') Z('🔴 Server bilan aloqa uzildi', 3000);
        });
        conn.on('error', () => {
          this.setStatus('❌ Serverga ulanib bo‘lmadi. Kodni tekshiring!');
        });
      });
      peer.on('error', (err) => {
        if (err && err.type === 'peer-unavailable') {
          this.setStatus('❌ Bunday server topilmadi: ' + code);
        } else {
          this.setStatus('❌ Ulanish xatosi: ' + (err?.type || 'xato'));
        }
      });
    } catch (e) {
      this.setStatus('❌ Ulanishda xato');
    }
  },
  broadcast(payload) {
    if (this.mode === 'solo') return;
    try {
      if (this.channel) this.channel.postMessage(payload);
    } catch {}
    for (let conn of this.conns.values()) {
      if (conn && conn.open) {
        try { conn.send(payload); } catch {}
      }
    }
  },
  sendChat(text) {
    if (!text) return;
    this.broadcast({ type: 'chat', id: this.myId, name: this.myName, text: text });
    if (typeof Z === 'function') Z('💬 ' + this.myName + ': ' + text, 2400);
  },
  onMessage(data) {
    if (!data || data.id === this.myId || this.mode === 'solo') return;
    if (data.type === 'chat') {
      if (typeof Z === 'function') Z('💬 ' + data.name + ': ' + data.text, 3500);
      return;
    }
    if (data.type === 'state') {
      let p = this.players.get(data.id);
      if (!p) {
        p = {
          id: data.id,
          name: data.name,
          car: data.car,
          carColor: data.carColor,
          targetPos: new L(data.x, data.y, data.z),
          targetRot: new A(data.qx, data.qy, data.qz, data.qw),
          curPos: new L(data.x, data.y, data.z),
          curRot: new A(data.qx, data.qy, data.qz, data.qw),
          speed: data.speed,
          lastSeen: performance.now(),
          mesh: null
        };
        this.players.set(data.id, p);
        this.spawnCar(p);
        if (typeof Z === 'function') Z('🚗 ' + data.name + ' o‘yinga qo‘shildi!', 2500);
      } else {
        if (p.car !== data.car) {
          p.car = data.car;
          if (p.mesh && this.scene) this.scene.remove(p.mesh);
          p.mesh = null;
          this.spawnCar(p);
        }
        p.name = data.name;
        p.targetPos.set(data.x, data.y, data.z);
        p.targetRot.set(data.qx, data.qy, data.qz, data.qw);
        p.speed = data.speed;
        p.lastSeen = performance.now();
      }
      this.updatePlayerCount();
    }
  },
  spawnCar(p) {
    try {
      let spec = rt[p.car] || rt.cobalt;
      if (!dt.get(spec.file)) {
        ft(spec).then(() => {
          if (!this.players.has(p.id) || !this.scene) return;
          try {
            let model = new gt(spec, p.carColor || '#cfd2d2');
            p.mesh = model.root;
            this.scene.add(p.mesh);
          } catch(err){}
        }).catch(() => {});
        return;
      }
      let model = new gt(spec, p.carColor || '#cfd2d2');
      p.mesh = model.root;
      if (this.scene) this.scene.add(p.mesh);
    } catch(e) { console.warn('MP car spawn error', e); }
  },
  update(dt, myCar, mySettings) {
    if (this.mode === 'solo') return;
    let now = performance.now();
    try {
      if (now - this.lastBroadcast > 55 && myCar && myCar.body) {
        this.lastBroadcast = now;
        let pos = myCar.body.translation();
        let rot = myCar.body.rotation();
        this.broadcast({
          type: 'state',
          id: this.myId,
          name: this.myName,
          car: mySettings ? mySettings.car : 'cobalt',
          carColor: mySettings ? mySettings.carColor : '#cfd2d2',
          x: pos.x, y: pos.y, z: pos.z,
          qx: rot.x, qy: rot.y, qz: rot.z, qw: rot.w,
          speed: myCar.speed || 0
        });
      }
      for (let [id, p] of this.players.entries()) {
        if (now - p.lastSeen > 6000) {
          if (p.mesh && this.scene) this.scene.remove(p.mesh);
          this.players.delete(id);
          this.updatePlayerCount();
          continue;
        }
        if (p.mesh) {
          p.curPos.lerp(p.targetPos, Math.min(1, dt * 15));
          p.curRot.slerp(p.targetRot, Math.min(1, dt * 15));
          p.mesh.position.copy(p.curPos);
          p.mesh.quaternion.copy(p.curRot);
        }
      }
    } catch(err) { console.warn('MP update err', err); }
  },
  updatePlayerCount() {
    this.updateBadge();
  },
  openModal(onClose, onPlay) {
    let wrap = Q('div', 'online-modal');
    let statusBox = Q('div', 'online-status-box');
    let refreshStatus = () => {
      statusBox.innerHTML = '<span>Holat:</span> <b>' + this.statusText + '</b>';
      this.updateBadge();
    };
    this.onStatusChange = refreshStatus;
    refreshStatus();

    // Name input
    let nameRow = Q('div', 'online-field');
    let nameLbl = Q('label', '', '👤 Ismingiz (Do‘stlaringizga ko‘rinadi):');
    let nameInp = Q('input', 'plate-text-input');
    nameInp.type = 'text';
    nameInp.maxLength = 18;
    nameInp.value = this.myName;
    nameInp.oninput = () => {
      this.myName = nameInp.value.trim() || 'Haydovchi';
      try { localStorage.setItem('taxi_mp_name', this.myName); } catch {}
    };
    nameRow.append(nameLbl, nameInp);

    // 2 Cards: Host vs Join
    let cards = Q('div', 'online-cards');

    // Host card
    let hostCard = Q('div', 'online-card');
    hostCard.innerHTML = '<h3>👑 Server Ochish (Host)</h3><p>O‘z serveringizni oching va do‘stingizga kodni bering.</p>';
    let hostInpRow = Q('div', 'online-code-row');
    let hostCodeInp = Q('input', 'plate-text-input');
    hostCodeInp.type = 'text';
    hostCodeInp.maxLength = 8;
    hostCodeInp.placeholder = 'Masalan: 4829';
    hostCodeInp.value = this.roomCode || String(Math.floor(1000 + Math.random() * 9000));
    let copyBtn = Q('button', 'btn ghost-btn', '📋 Nusxa');
    copyBtn.type = 'button';
    copyBtn.onclick = () => {
      try { navigator.clipboard.writeText(hostCodeInp.value); } catch {}
      if (typeof Z === 'function') Z('📋 Server kodi nusxalandi: ' + hostCodeInp.value, 2000);
    };
    hostInpRow.append(hostCodeInp, copyBtn);
    let hostBtn = Q('button', 'btn primary', '🚀 Serverni Ochish');
    hostBtn.type = 'button';
    hostBtn.onclick = () => {
      let c = this.hostRoom(hostCodeInp.value);
      hostCodeInp.value = c;
    };
    hostCard.append(hostInpRow, hostBtn);

    // Join card
    let joinCard = Q('div', 'online-card');
    joinCard.innerHTML = '<h3>🔗 Serverga Kirish (Do‘st)</h3><p>Do‘stingiz ochgan server kodini kiriting va ulaning.</p>';
    let joinCodeInp = Q('input', 'plate-text-input');
    joinCodeInp.type = 'text';
    joinCodeInp.maxLength = 8;
    joinCodeInp.placeholder = 'Server kodini yozing (4829)';
    let joinBtn = Q('button', 'btn primary', '🌐 Serverga Kirish');
    joinBtn.type = 'button';
    joinBtn.onclick = () => {
      this.joinRoom(joinCodeInp.value);
    };
    joinCard.append(joinCodeInp, joinBtn);

    cards.append(hostCard, joinCard);

    // Footer actions
    let foot = Q('div', 'online-foot');
    let soloBtn = Q('button', 'btn ghost-btn', '🧑 Solo Rejim');
    soloBtn.type = 'button';
    soloBtn.onclick = () => {
      this.setSolo();
      Ra();
      onClose?.();
    };
    let playBtn = Q('button', 'btn primary', onPlay ? '🚕 O‘yinga Kirish' : '✅ Davom Etish');
    playBtn.type = 'button';
    playBtn.onclick = () => {
      Ra();
      if (onPlay) onPlay();
      else onClose?.();
    };
    foot.append(soloBtn, playBtn);

    wrap.append(statusBox, nameRow, cards, foot);
    La('🌐 Online va Solo Rejim', wrap, () => {
      this.onStatusChange = null;
      onClose?.();
    });
  }
};

var CAR_PRICES={cobalt:0,damas:45e6,nexia:65e6,gentra:85e6,mercedes:160e6,byd:240e6,malibu:320e6,bmw:450e6,tesla:550e6,zeekr:580e6,tahoe:620e6,lixiang:680e6,gelik:750e6,f1:950e6,dodge:380e6,svj:850e6,porsche:720e6,bugatti:1200e6};
var rt={cobalt:{id:`cobalt`,name:`Chevrolet Cobalt`,file:`cobalt.glb`,textured:!1,wheelRadius:.316,axleFront:1.62,axleRear:-1.12,trackFront:.766,trackRear:.766,driverEye:new L(.29,1.16,0),exhaustTips:[new L(.52,.31,-2.19)],headlight:new L(.66,.68,2.08),cluster:{pos:new L(.29,.885,.86),rotX:-.35},livery:{logo:[new L(.9,.74,.38),new L(.84,.21,.5)],block:[new L(.9,.66,-.74),new L(1.3,.82,.5)]},plates:{rear:.5,front:[.41,.45,.49],frontY:.45},passengerSeat:new L(-.36,-.03,-.74),mass:1250,com:[0,-.06,.12],inertia:[2200,2400,560],colliders:[{half:[.8,.31,2.14],at:[0,.08,0]},{half:[.62,.2,1.15],at:[0,.66,-.32]}],drive:`fwd`,idle:850,redline:6500,limiter:6650,gears:[3.9,2.35,1.6,1.18,.92,.74],reverse:3.2,final:3.94,torque:[[800,92],[1500,108],[2500,122],[3500,131],[4e3,134],[5e3,130],[5800,121],[6600,102]],power:2.23,brake:1.25,turboKit:!0,boostGain:2.40,cylinders:4,shiftRpm:6200,grip:2.02,vmax:350,fuelMul:.5},mercedes:{id:`mercedes`,name:`Mercedes-Benz C63 AMG`,file:`mercedes.glb`,textured:!0,wheelRadius:.321,axleFront:1.498,axleRear:-1.272,trackFront:.781,trackRear:.762,driverEye:new L(.376,1.1,-.16),exhaustTips:[new L(.485,.3,-2.25),new L(-.485,.3,-2.25)],headlight:new L(.62,.65,2.1),cluster:null,livery:{logo:[new L(.95,.72,.34),new L(.84,.21,.5)],block:[new L(.95,.645,-.7675),new L(1.045,.71,.5)],rearDoor:[[-.245,.965],[-.7,.975],[-1.29,1],[-1.22,.81],[-1.14,.69],[-1.044,.61],[-1.006,.575],[-.973,.535],[-.945,.492],[-.924,.445],[-.91,.395],[-.903,.344],[-.903,.292],[-.245,.29]]},plates:{rear:.81,front:[.39,.41,.43],frontY:.41},passengerSeat:new L(-.38,-.05,-.86),mass:1730,com:[0,-.08,.05],inertia:[3100,3400,760],colliders:[{half:[.86,.3,2.3],at:[0,.05,.05]},{half:[.66,.2,1.2],at:[0,.62,-.35]}],drive:`rwd`,idle:750,redline:7200,limiter:7250,gears:[4.38,2.86,1.92,1.37,1,.82,.73],reverse:3.42,final:2.82,torque:[[750,380],[1500,440],[2500,500],[3500,555],[4500,590],[5e3,600],[6e3,575],[6800,520],[7250,470]],power:2.74,brake:1.50,turboKit:!0,boostGain:1.59,cylinders:8,shiftRpm:6900,grip:2.22,vmax:470,fuelMul:.02},bmw:{id:`bmw`,name:`BMW M5 CS · Uchadigan Superkar`,file:`bmw.glb`,textured:!0,wheelRadius:.355,axleFront:1.62,axleRear:-1.37,trackFront:.76,trackRear:.74,driverEye:new L(.36,1.12,-.12),exhaustTips:[new L(.46,.3,-2.28),new L(-.46,.3,-2.28),new L(.58,.3,-2.26),new L(-.58,.3,-2.26)],headlight:new L(.64,.67,2.12),cluster:null,livery:{logo:[new L(.92,.73,.36),new L(.84,.21,.5)],block:[new L(.92,.65,-.75),new L(1.1,.75,.5)]},plates:{rear:.78,front:[.4,.42,.44],frontY:.42},passengerSeat:new L(-.38,-.05,-.82),mass:1720,com:[0,-.07,.06],inertia:[3200,3500,780],colliders:[{half:[.88,.31,2.32],at:[0,.06,.05]},{half:[.67,.21,1.22],at:[0,.64,-.34]}],drive:`awd`,idle:800,redline:7600,limiter:7900,gears:[4.15,2.75,1.95,1.48,1.18,.96,.78,.64],reverse:3.32,final:2.95,torque:[[800,550],[1500,800],[2500,950],[3500,1050],[4500,1100],[5500,1100],[6500,1020],[7200,920],[7800,800]],power:3.85,brake:1.50,turboKit:!0,boostGain:2.23,cylinders:8,shiftRpm:7200,grip:2.32,vmax:470,fuelMul:.025},tesla:{id:`tesla`,name:`Tesla Model 3`,file:`tesla.glb`,textured:!0,wheelRadius:.35,axleFront:1.757,axleRear:-1.447,trackFront:.86,trackRear:.858,driverEye:new L(.35,1.12,-.1),exhaustTips:[],headlight:new L(.64,.64,2.15),cluster:null,livery:{logo:[new L(.94,.72,.36),new L(.84,.21,.5)],block:[new L(.94,.64,-.75),new L(1.1,.75,.5)]},plates:{rear:.75,front:[.4,.42,.44],frontY:.4},passengerSeat:new L(-.38,-.05,-.82),mass:2160,com:[0,-.14,.02],inertia:[3800,4200,950],colliders:[{half:[.88,.3,2.36],at:[0,.05,.04]},{half:[.66,.21,1.22],at:[0,.62,-.32]}],drive:`awd`,idle:600,redline:18000,limiter:18500,gears:[9.34,9.34,9.34,9.34,9.34,9.34],reverse:9.34,final:1,torque:[[0,1420],[2e3,1420],[4e3,1420],[7e3,1420],[1e4,1380],[13e3,1260],[16e3,1100],[18500,950]],power:4.29,brake:1.70,turboKit:!0,boostGain:2.55,cylinders:0,shiftRpm:16000,grip:2.42,vmax:480,fuelMul:.005},gentra:{id:`gentra`,name:`Chevrolet Lacetti Gentra`,file:`gentra.glb`,textured:!0,wheelRadius:.322,axleFront:1.376,axleRear:-1.34,trackFront:.735,trackRear:.735,driverEye:new L(.3,1.14,-.05),exhaustTips:[new L(.52,.28,-2.18)],headlight:new L(.64,.65,2.06),cluster:null,livery:{logo:[new L(.88,.72,.38),new L(.84,.21,.5)],block:[new L(.88,.64,-.74),new L(1.2,.8,.5)]},plates:{rear:.52,front:[.4,.44,.48],frontY:.44},passengerSeat:new L(-.36,-.03,-.74),mass:1245,com:[0,-.06,.1],inertia:[2150,2350,540],colliders:[{half:[.79,.3,2.16],at:[0,.07,.02]},{half:[.62,.21,1.15],at:[0,.64,-.3]}],drive:`fwd`,idle:850,redline:6800,limiter:7000,gears:[3.73,2.14,1.41,1.05,.82],reverse:3.31,final:3.72,torque:[[850,120],[1500,138],[2500,155],[3500,172],[4200,180],[5200,175],[6200,160],[6800,140]],power:2.59,brake:1.40,turboKit:!0,boostGain:1.99,cylinders:4,shiftRpm:6400,grip:2.12,vmax:390,fuelMul:.028},byd:{id:`byd`,name:`BYD Song Plus EV`,file:`byd.glb`,textured:!0,wheelRadius:.345,axleFront:1.404,axleRear:-1.333,trackFront:.802,trackRear:.802,driverEye:new L(.38,1.35,.15),exhaustTips:[],headlight:new L(.72,.76,2.15),cluster:null,livery:{logo:[new L(.94,.82,.38),new L(.84,.21,.5)],block:[new L(.94,.72,-.74),new L(1.1,.8,.5)]},plates:{rear:.75,front:[.42,.45,.48],frontY:.44},passengerSeat:new L(-.38,-.02,-.8),mass:1950,com:[0,-.12,.04],inertia:[3400,3700,850],colliders:[{half:[.94,.36,2.25],at:[0,.14,.04]},{half:[.72,.24,1.25],at:[0,.78,-.35]}],drive:`fwd`,idle:500,redline:16000,limiter:16500,gears:[8.28,8.28,8.28,8.28,8.28,8.28],reverse:8.28,final:1,torque:[[0,310],[1500,310],[3500,310],[6e3,310],[9e3,280],[12e3,240],[16e3,190]],power:2.89,brake:1.50,turboKit:!0,boostGain:2.08,cylinders:0,shiftRpm:14000,grip:2.22,vmax:350,fuelMul:.003},lixiang:{id:`lixiang`,name:`Li Auto L9 (Lixiang)`,file:`lixiang.glb`,textured:!0,wheelRadius:.408,axleFront:1.545,axleRear:-1.614,trackFront:.836,trackRear:.836,driverEye:new L(.42,1.45,.2),exhaustTips:[new L(.55,.26,-2.48),new L(-.55,.26,-2.48)],headlight:new L(.78,.92,2.38),cluster:null,livery:{logo:[new L(.98,.88,.42),new L(.84,.21,.5)],block:[new L(.98,.76,-.78),new L(1.2,.85,.5)]},plates:{rear:.82,front:[.45,.48,.52],frontY:.46},passengerSeat:new L(-.42,0,-.85),mass:2520,com:[0,-.15,.05],inertia:[4200,4600,1050],colliders:[{half:[1.02,.4,2.5],at:[0,.18,.05]},{half:[.78,.28,1.35],at:[0,.86,-.4]}],drive:`awd`,idle:600,redline:17000,limiter:17500,gears:[9.1,9.1,9.1,9.1,9.1,9.1],reverse:9.1,final:1,torque:[[0,620],[1500,620],[3500,620],[6e3,620],[9e3,580],[12e3,500],[15e3,420],[17500,360]],power:3.63,brake:1.60,turboKit:!0,boostGain:2.23,cylinders:0,shiftRpm:15000,grip:2.32,vmax:370,fuelMul:.006},f1:{id:`f1`,name:`Formula 1 Hyperkar`,file:`f1.glb`,textured:!0,wheelRadius:.355,axleFront:1.80,axleRear:-1.80,trackFront:.80,trackRear:.78,driverEye:new L(0,.58,.15),exhaustTips:[new L(0,.42,-2.15)],headlight:new L(.25,.22,2.3),cluster:null,livery:{logo:[new L(.9,.4,.2),new L(.84,.21,.5)],block:[new L(.9,.4,-.6),new L(1.1,.5,.5)]},plates:{rear:.28,front:[.35,.38,.4],frontY:.2},passengerSeat:new L(0,.5,0),mass:650,com:[0,-.18,.04],inertia:[1200,1400,420],colliders:[{half:[.75,.22,2.45],at:[0,.14,.05]},{half:[.45,.18,1.1],at:[0,.38,.1]}],drive:`rwd`,idle:4500,redline:19000,limiter:19500,gears:[2.5,1.8,1.35,1.05,.82,.64,.50,.36],reverse:3.1,final:2.1,torque:[[3000,1600],[6000,2400],[9000,3200],[12000,3900],[15000,4500],[18000,4800],[19500,4600]],power:14.50,brake:3.75,turboKit:!0,boostGain:3.50,cylinders:8,shiftRpm:18200,grip:6.37,vmax:1580,fuelMul:.01},damas:{id:`damas`,name:`Chevrolet Spark`,file:`damas.glb`,textured:!0,wheelRadius:.283,axleFront:1.072,axleRear:-1.072,trackFront:.71,trackRear:.71,driverEye:new L(.28,1.2,.2),exhaustTips:[new L(.45,.28,-1.5)],headlight:new L(.55,.65,1.4),cluster:null,livery:{logo:[new L(.9,.74,.38),new L(.84,.21,.5)],block:[new L(.9,.66,-.74),new L(1.3,.82,.5)]},plates:{rear:.5,front:[.38,.42,.45],frontY:.45},passengerSeat:new L(-.28,-.05,-.4),mass:850,com:[0,-.06,.05],inertia:[1600,1800,450],colliders:[{half:[.72,.35,1.55],at:[0,.1,0]},{half:[.58,.25,.95],at:[0,.68,-.1]}],drive:`rwd`,idle:900,redline:6500,limiter:6600,gears:[3.8,2.2,1.5,1.0,.82],reverse:3.5,final:4.4,torque:[[800,55],[1500,68],[2500,75],[3500,82],[4500,80],[5500,70]],power:2.00,brake:1.25,turboKit:!0,boostGain:2.08,cylinders:3,shiftRpm:6000,grip:2.07,vmax:290,fuelMul:.4},nexia:{id:`nexia`,name:`Chevrolet Cobalt Sport`,file:`nexia.glb`,textured:!0,wheelRadius:.316,axleFront:1.45,axleRear:-1.25,trackFront:.75,trackRear:.75,driverEye:new L(.3,1.15,0),exhaustTips:[new L(.48,.28,-2.1)],headlight:new L(.64,.65,2.05),cluster:null,livery:{logo:[new L(.9,.74,.38),new L(.84,.21,.5)],block:[new L(.9,.66,-.74),new L(1.3,.82,.5)]},plates:{rear:.5,front:[.4,.44,.48],frontY:.45},passengerSeat:new L(-.36,-.04,-.75),mass:1190,com:[0,-.06,.1],inertia:[2100,2300,540],colliders:[{half:[.78,.3,2.1],at:[0,.07,0]},{half:[.6,.2,1.1],at:[0,.64,-.3]}],drive:`fwd`,idle:850,redline:6500,limiter:6650,gears:[3.73,2.05,1.36,.98,.76],reverse:3.3,final:3.94,torque:[[800,100],[1500,118],[2500,132],[3800,141],[4800,138],[5800,125]],power:2.29,brake:1.35,turboKit:!0,boostGain:2.23,cylinders:4,shiftRpm:6100,grip:2.12,vmax:330,fuelMul:.45},malibu:{id:`malibu`,name:`BMW M2 Competition (G87)`,file:`malibu.glb`,textured:!0,wheelRadius:.339,axleFront:1.396,axleRear:-1.352,trackFront:.73,trackRear:.73,driverEye:new L(.35,1.1,-.12),exhaustTips:[new L(.5,.28,-2.25),new L(-.5,.28,-2.25)],headlight:new L(.65,.66,2.15),cluster:null,livery:{logo:[new L(.92,.73,.36),new L(.84,.21,.5)],block:[new L(.92,.65,-.75),new L(1.1,.75,.5)]},plates:{rear:.76,front:[.4,.42,.44],frontY:.42},passengerSeat:new L(-.38,-.05,-.8),mass:1530,com:[0,-.07,.08],inertia:[2800,3100,700],colliders:[{half:[.85,.3,2.28],at:[0,.06,.05]},{half:[.65,.2,1.2],at:[0,.62,-.32]}],drive:`fwd`,idle:750,redline:6800,limiter:7000,gears:[4.69,3.31,2.45,1.92,1.45,1.0,.75,.62],reverse:3.4,final:3.08,torque:[[800,220],[1500,320],[2500,353],[3500,353],[4500,350],[5500,320],[6500,270]],power:3.26,brake:1.55,turboKit:!0,boostGain:2.40,cylinders:4,shiftRpm:6600,grip:2.27,vmax:400,fuelMul:.03},gelik:{id:`gelik`,name:`Mercedes-AMG G63`,file:`gelik.glb`,textured:!0,wheelRadius:.396,axleFront:1.544,axleRear:-1.358,trackFront:.79,trackRear:.79,driverEye:new L(.42,1.38,-.15),exhaustTips:[new L(.8,.3,-.9),new L(-.8,.3,-.9)],headlight:new L(.72,.85,2.15),cluster:null,livery:{logo:[new L(.95,.72,.34),new L(.84,.21,.5)],block:[new L(.95,.645,-.7675),new L(1.045,.71,.5)]},plates:{rear:.82,front:[.42,.45,.48],frontY:.46},passengerSeat:new L(-.42,.02,-.85),mass:2480,com:[0,-.05,.05],inertia:[3800,4200,980],colliders:[{half:[.88,.42,2.35],at:[0,.15,.05]},{half:[.72,.3,1.35],at:[0,.82,-.2]}],drive:`awd`,idle:750,redline:7200,limiter:7300,gears:[5.35,3.24,2.25,1.64,1.21,1.0,.86,.72,.6],reverse:4.8,final:3.27,torque:[[800,450],[1500,700],[2500,850],[3500,850],[4500,800],[5500,750],[6500,680],[7000,580]],power:4.74,brake:1.65,turboKit:!0,boostGain:2.55,cylinders:8,shiftRpm:6900,grip:2.37,vmax:440,fuelMul:.02},tahoe:{id:`tahoe`,name:`Brabus G900 Rocket`,file:`tahoe.glb`,textured:!0,wheelRadius:.39,axleFront:1.72,axleRear:-1.24,trackFront:.88,trackRear:.88,driverEye:new L(.44,1.4,-.2),exhaustTips:[new L(.55,.32,-2.35),new L(-.55,.32,-2.35)],headlight:new L(.75,.88,2.2),cluster:null,livery:{logo:[new L(.95,.72,.34),new L(.84,.21,.5)],block:[new L(.95,.645,-.7675),new L(1.045,.71,.5)]},plates:{rear:.82,front:[.42,.45,.48],frontY:.46},passengerSeat:new L(-.44,.05,-.9),mass:2600,com:[0,-.05,.06],inertia:[4000,4500,1050],colliders:[{half:[.9,.45,2.4],at:[0,.18,.05]},{half:[.75,.32,1.4],at:[0,.85,-.25]}],drive:`awd`,idle:700,redline:6500,limiter:6600,gears:[4.7,2.99,2.15,1.77,1.52,1.28,1.0,.85,.69,.64],reverse:4.2,final:3.23,torque:[[800,380],[1500,520],[2500,600],[3500,624],[4500,610],[5500,550],[6200,480]],power:4.29,brake:1.60,turboKit:!0,boostGain:2.40,cylinders:8,shiftRpm:6200,grip:2.32,vmax:390,fuelMul:.02},zeekr:{id:`zeekr`,name:`Mercedes-Benz A45 AMG`,file:`zeekr.glb`,textured:!0,wheelRadius:.304,axleFront:1.505,axleRear:-1.485,trackFront:.83,trackRear:.83,driverEye:new L(.36,1.1,-.1),exhaustTips:[],headlight:new L(.68,.64,2.2),cluster:null,livery:{logo:[new L(.94,.72,.36),new L(.84,.21,.5)],block:[new L(.94,.64,-.75),new L(1.1,.75,.5)]},plates:{rear:.75,front:[.4,.42,.44],frontY:.4},passengerSeat:new L(-.38,-.05,-.82),mass:2430,com:[0,-.08,.04],inertia:[3600,4000,890],colliders:[{half:[.88,.3,2.35],at:[0,.06,.05]},{half:[.68,.2,1.25],at:[0,.62,-.32]}],drive:`awd`,idle:0,redline:20000,limiter:21000,gears:[9.5],reverse:9.5,final:1.0,torque:[[0,1280],[1000,1280],[3000,1280],[6000,1280],[9000,1200],[12000,1050],[16000,900],[20000,750]],power:6.23,brake:1.75,turboKit:!0,boostGain:2.87,cylinders:0,shiftRpm:19000,grip:2.57,vmax:510,fuelMul:.01},dodge:{id:`dodge`,name:`Dodge Challenger SRT Demon`,file:`dodge.glb`,textured:!0,wheelRadius:.375,axleFront:1.484,axleRear:-1.337,trackFront:.80,trackRear:.80,driverEye:new L(.36,1.12,-.1),exhaustTips:[new L(.52,.28,-2.35),new L(-.52,.28,-2.35)],headlight:new L(.68,.68,2.35),cluster:null,livery:{logo:[new L(.95,.70,.34),new L(.84,.21,.5)],block:[new L(.95,.62,-.75),new L(1.1,.75,.5)]},plates:{rear:.68,front:[.42,.44,.46],frontY:.42},passengerSeat:new L(-.38,-.05,-.78),mass:1880,com:[0,-.09,.05],inertia:[3200,3500,780],colliders:[{half:[.92,.3,2.38],at:[0,.06,.05]},{half:[.70,.22,1.1],at:[0,.65,-.22]}],drive:`awd`,idle:800,redline:6800,limiter:7100,gears:[4.71,3.14,2.10,1.67,1.29,1.0,.84,.67],reverse:3.3,final:2.82,torque:[[800,720],[1500,920],[2500,1050],[3500,1150],[4500,1150],[5500,1080],[6600,960]],power:6.00,brake:1.90,turboKit:!0,boostGain:3.07,cylinders:8,shiftRpm:6600,grip:2.47,vmax:530,fuelMul:.02},svj:{id:`svj`,name:`Lamborghini Aventador SVJ`,file:`svj.glb`,textured:!0,wheelRadius:.34,axleFront:1.26,axleRear:-1.44,trackFront:.85,trackRear:.83,driverEye:new L(.34,.94,-.05),exhaustTips:[new L(.22,.42,-2.35),new L(-.22,.42,-2.35)],headlight:new L(.66,.56,2.28),cluster:null,livery:{logo:[new L(.95,.62,.34),new L(.84,.21,.5)],block:[new L(.95,.54,-.75),new L(1.1,.75,.5)]},plates:{rear:.54,front:[.36,.38,.40],frontY:.34},passengerSeat:new L(-.36,-.08,-.72),mass:1525,com:[0,-.12,.04],inertia:[2800,3200,720],colliders:[{half:[.96,.24,2.38],at:[0,.04,.02]},{half:[.74,.16,1.05],at:[0,.52,-.15]}],drive:`awd`,idle:950,redline:8500,limiter:8800,gears:[3.91,2.44,1.75,1.33,1.05,.86,.72],reverse:3.1,final:3.1,torque:[[1000,620],[2500,760],[4500,880],[6500,960],[7800,960],[8500,880]],power:5.6,brake:1.85,turboKit:!0,boostGain:2.9,cylinders:12,shiftRpm:8200,grip:2.45,vmax:560,fuelMul:.02},porsche:{id:`porsche`,name:`Porsche 911 Carrera 4S · Stage 3`,file:`porsche.glb`,textured:!0,wheelRadius:.329,axleFront:1.274,axleRear:-1.167,trackFront:.745,trackRear:.751,driverEye:new L(.34,1.04,-.04),exhaustTips:[new L(.26,.28,-2.08),new L(-.26,.28,-2.08)],headlight:new L(.65,.64,1.98),cluster:null,livery:{logo:[new L(.92,.66,.34),new L(.84,.21,.5)],block:[new L(.92,.58,-.72),new L(1.1,.75,.5)]},plates:{rear:.46,front:[.36,.38,.40],frontY:.37},passengerSeat:new L(-.34,-.06,-.65),mass:1460,com:[0,-.12,-.04],inertia:[2700,3050,680],colliders:[{half:[.92,.25,2.15],at:[0,.05,.06]},{half:[.68,.18,1.0],at:[0,.58,-.2]}],drive:`awd`,idle:950,redline:8800,limiter:9000,gears:[3.91,2.29,1.65,1.27,1.02,.84,.70],reverse:3.2,final:3.44,torque:[[1000,680],[2500,880],[4500,1020],[6500,1120],[7800,1100],[8600,980]],power:6.4,brake:2.15,turboKit:!0,boostGain:3.35,cylinders:6,shiftRpm:8500,grip:2.72,vmax:580,fuelMul:.018},bugatti:{id:`bugatti`,name:`Bugatti Chiron`,file:`bugatti.glb`,textured:!0,wheelRadius:.35,axleFront:1.45,axleRear:-1.35,trackFront:.78,trackRear:.78,driverEye:new L(.35,1.02,-.15),exhaustTips:[new L(.2,.3,-2.25),new L(-.2,.3,-2.25),new L(.3,.3,-2.25),new L(-.3,.3,-2.25)],headlight:new L(.66,.6,2.15),cluster:null,livery:{logo:[new L(.92,.73,.36),new L(.84,.21,.5)],block:[new L(.92,.65,-.75),new L(1.1,.75,.5)]},plates:{rear:.76,front:[.4,.42,.44],frontY:.42},passengerSeat:new L(-.36,-.08,-.78),mass:1995,com:[0,-.08,.06],inertia:[3400,3700,820],colliders:[{half:[.86,.28,2.25],at:[0,.05,.05]},{half:[.64,.18,1.15],at:[0,.58,-.3]}],drive:`awd`,idle:900,redline:7500,limiter:7800,gears:[3.18,2.26,1.68,1.29,1.06,.88,.79],reverse:3.0,final:2.76,torque:[[1000,1000],[2000,1600],[3000,1600],[4000,1600],[5000,1600],[6000,1600],[6700,1500],[7000,1350]],power:8.14,brake:2.05,turboKit:!0,boostGain:3.50,cylinders:16,shiftRpm:7200,grip:2.77,vmax:610,fuelMul:.015}},it=Object.keys(rt),at=rt.cobalt.wheelRadius,ot=rt.cobalt.axleFront,st=rt.cobalt.axleRear,ct=rt.cobalt.trackFront,lt=`110 O`,ut=new Map,dt=new Map;function ft(e){let t=ut.get(e.file);return t||(t=new oe().setMeshoptDecoder(_e).loadAsync(`./models/${e.file}`).then(t=>(dt.set(e.file,t.scene),t.scene)),t.catch(()=>ut.delete(e.file)),ut.set(e.file,t)),t}var pt={chrome:[.16,1],rim:[.28,.85],disc:[.45,.8],caliper:[.4,.2],matt:[.62,.05],cabin:[.75,0],steer:[.6,0],under:[.85,.2],lamp_housing:[.2,.9],lamp_pod:[.35,.6],decal:[.45,0],tyre:[.92,0],tyre_tread:[.95,0],carbon:[.38,.3],accent:[.25,.6],halo:[.35,.9],pirelli_soft:[.5,.1],interior:[.75,.1],screen:[.1,.2],interior_leather_white:[.35,.05],interior_leather_black:[.45,.05],interior_wood:[.65,.02],interior_metal:[.22,.88],interior_carpet:[.95,.01],interior_screen:[.1,.2]},mt=[0,30,50,70,100];function ht(){return new s({color:`#080e16`,metalness:.08,roughness:.02,transparent:!0,opacity:.22,side:2,envMapIntensity:2.0,depthWrite:!1})}var gt=class{spec;root=new m;wheels=[];steeringWheel=new m;driver=new m;passenger=new m;headlightSpots=[];reverseSpot;lights;paint;cabinLight;glass={front:ht(),rear:ht(),fside:ht(),rside:ht()};tint={front:0,rear:0,fside:0,rside:0};interior=!1;cluster=null;dents;exhaustTips;constructor(e,t=`#cfd2d2`){this.spec=e;let n=dt.get(e.file);if(!n)throw Error(`loadCarAsset(${e.id}) must finish before creating CobaltModel`);this.exhaustTips=e.exhaustTips.map(e=>e.clone()),this.paint=new s({color:t,roughness:.1,metalness:.34,clearcoat:1,clearcoatRoughness:.018,envMapIntensity:1.95});let r=(e,t,n=0,r={})=>new d({color:e,roughness:t,metalness:n,...r}),i=(e,t)=>r(e,.2,0,{emissive:t,emissiveIntensity:0}),a=r(`#16181b`,.6);this.lights={head:new s({color:`#cfd8e0`,roughness:.05,metalness:.4,emissive:`#fff4dd`,emissiveIntensity:0}),fog:i(`#cfd8e0`,`#fff4dd`),tail:i(`#7a0d0d`,`#ff1a1a`),brake:i(`#5a0a0a`,`#ff1a1a`),reverse:i(`#d9d9d9`,`#ffffff`),indL:i(`#c9a77a`,`#ff9a1a`),indR:i(`#c9a77a`,`#ff9a1a`)};let o={paint:this.paint,paint_door_f:this.paint,paint_door_r:this.paint,glass:this.glass.front,glass_front:this.glass.front,glass_rear:this.glass.rear,glass_fside:this.glass.fside,glass_rside:this.glass.rside,chrome:r(`#f4f8fc`,.06,1),black:a,trim:r(`#5d6066`,.55,.3),steer:r(`#141518`,.7),rim:r(`#e2e8f0`,.14,.95),tyre:r(`#1b1c1e`,.92),disc:r(`#94a3b8`,.22,.9),...this.lights},c=n.clone(!0),l=[],u=[],f=[],p=[];if(e.id==='tahoe'){for(let nm of['tgn_brabus_g900_2020_077','tgn_brabus_g900_2020_091']){let sw=c.getObjectByName(nm);if(sw)sw.visible=!1;}}c.traverse(t=>{if(!(t instanceof x))return;if(e.id==='tahoe'&&/077_left_wheel|091_right_wheel/i.test(t.name)){t.visible=!1;return}let n=t.material,r=n.name;if(e.textured){let e=r===`decal`?this.glass.rside:r.startsWith(`paint`)||r.startsWith(`glass`)||r in this.lights?o[r]:null;if(e)e instanceof d&&!e.map&&n.map&&!r.startsWith(`glass`)&&this.adoptMap(e,n.map),t.material=e;else{let[e,mVal]=pt[r]??[.6,0];n.roughness=e,n.metalness=mVal;let mn=(r+' '+(t.name||'')).toLowerCase();if(/tyre|tire|rubber/.test(mn)){!n.map&&n.color&&n.color.set('#141518');n.roughness=n.map?.65:.88;n.metalness=n.map?.25:.04}else if(/caliper/.test(mn)){n.color&&n.color.set('#dc2626');n.roughness=.26;n.metalness=.4}else if(/disc|brake/.test(mn)){n.color&&n.color.set('#94a3b8');n.roughness=.22;n.metalness=.9}else if(/rim|wheel1a|hub/.test(mn)){n.roughness=.14;n.metalness=.92;n.envMapIntensity=1.65}}}else t.material=o[r]??a;let isInt=/interior|salon|cabin|seat|painel|dash|steer|screen|gauge|cluster/i.test(r)||/interior|salon|cabin|seat|painel|dash/i.test(t.name);t.castShadow=!r.startsWith(`glass`)&&!isInt,t.receiveShadow=!0,r.startsWith(`paint`)&&l.push(t),r===`paint_door_f`&&u.push(t),r===`paint_door_r`&&f.push(t),r.startsWith(`glass`)||p.push(t)}),this.root.add(c);let h=[[`wheel_fl`,e.trackFront,e.axleFront,1],[`wheel_fr`,-e.trackFront,e.axleFront,-1],[`wheel_rl`,e.trackRear,e.axleRear,1],[`wheel_rr`,-e.trackRear,e.axleRear,-1]];for(let[t,n,r,i]of h){let a=c.getObjectByName(t)||new m;a.position.set(0,0,0),a.quaternion.identity();let o=new m;o.position.set(n,e.wheelRadius,r);let s=new m;s.add(a),o.add(s),this.root.add(o),this.wheels.push({steer:o,spin:s,side:i})}let g=c.getObjectByName(`steering`)||c.getObjectByName(`steer`);g&&(g.children.length&&this.steeringWheel.add(...g.children),g.add(this.steeringWheel)),this.root.updateMatrixWorld(!0);
if(e.id==='tesla'&&typeof document!=='undefined'){
  try {
    let cv=document.createElement('canvas');cv.width=1024;cv.height=640;
    let ctx=cv.getContext('2d');
    ctx.fillStyle='#0f141c';ctx.fillRect(0,0,1024,640);
    ctx.strokeStyle='#1e293b';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(380,0);ctx.lineTo(380,560);ctx.stroke();
    ctx.fillStyle='#ffffff';ctx.font='bold 44px Inter,sans-serif';ctx.fillText('0',60,90);
    ctx.fillStyle='#94a3b8';ctx.font='18px Inter,sans-serif';ctx.fillText('KM/SOAT',105,90);
    ctx.fillStyle='#38bdf8';ctx.font='bold 20px Inter,sans-serif';ctx.fillText('P · AUTOPILOT READY',60,130);
    ctx.fillStyle='#22c55e';ctx.fillRect(60,150,220,16);
    ctx.fillStyle='#e2e8f0';ctx.font='16px Inter,sans-serif';ctx.fillText('⚡ 96% · 540 km qoldi',60,195);
    ctx.fillStyle='#334155';ctx.beginPath();ctx.roundRect(110,240,120,220,24);ctx.fill();
    ctx.fillStyle='#0284c7';ctx.fillText('Model S Plaid',115,490);
    ctx.fillStyle='#1e293b';ctx.fillRect(400,20,600,520);
    ctx.strokeStyle='#38bdf8';ctx.lineWidth=6;ctx.beginPath();
    ctx.moveTo(430,500);ctx.lineTo(550,380);ctx.lineTo(750,380);ctx.lineTo(920,180);ctx.stroke();
    ctx.fillStyle='#0284c7';ctx.beginPath();ctx.arc(920,180,14,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#ffffff';ctx.font='bold 22px Inter,sans-serif';ctx.fillText('📍 Toshkent City Markazi',420,65);
    ctx.fillStyle='#94a3b8';ctx.font='16px Inter,sans-serif';ctx.fillText('Navigatsiya: 450 m dan keyin o‘ngga buriling',420,95);
    ctx.fillStyle='#0b0f17';ctx.fillRect(0,560,1024,80);
    ctx.fillStyle='#ffffff';ctx.font='18px Inter,sans-serif';
    ctx.fillText('🎵 Asl Wayne · Bugun To‘ying',40,608);
    ctx.fillStyle='#38bdf8';ctx.fillText('❄ 21.5°C',520,608);
    ctx.fillText('♨ Haydovchi',640,608);
    ctx.fillText('🔊 85%',780,608);
    ctx.fillStyle='#ffffff';ctx.fillText('⚙ Menyusi',900,608);
    let tex=new ye(cv);tex.needsUpdate=!0;
    c.traverse(obj=>{
      if(obj.isMesh&&(obj.name.includes('LCDs')||obj.name.includes('screen')||obj.material?.name==='interior_screen')){
        obj.material=new d({map:tex,emissiveMap:tex,emissive:0xffffff,emissiveIntensity:1.1,roughness:0.1,metalness:0.1});
      }
    });
  }catch(e){console.warn('Tesla screen canvas error',e);}
}let _=new xe,v=(e,t,n)=>(_.set(e,t),_.intersectObjects(n,!1)[0]?.point??null);this.livery(u.length?u:l,f.length?f:l);let y=new d({map:St(),color:`#d6d6d6`,roughness:.6});this.plateMat=y;let b=e.plates,S=v(new L(0,b.rear,-4),new L(0,0,1),p),ee=b.front.map(e=>v(new L(0,e,4),new L(0,0,-1),p)).reduce((e,t)=>t&&(!e||t.z>e.z)?t:e,null)?.setY(b.frontY)??null;S&&this.root.add(new x(new w(.52,.112,24,4).rotateY(Math.PI).translate(0,S.y,S.z-.012),y)),ee&&this.root.add(new x(new w(.52,.112,24,4).translate(0,ee.y,ee.z+.012),y));let T=[];this.root.traverse(e=>{e instanceof x&&!this.wheels.some(t=>yt(e,t.steer))&&!yt(e,this.steeringWheel)&&T.push(e)});for(let e of T)e.geometry=bt(e.geometry,e.matrixWorld),e.removeFromParent(),e.position.set(0,0,0),e.quaternion.identity(),e.scale.set(1,1,1),this.root.add(e);this.dents=new tt(T);this.buildSalon(e);if(e.id==='porsche'){let wg=new m,wm=new s({color:0x14161a,roughness:.18,metalness:.35,clearcoat:1,clearcoatRoughness:.04}),blade=new x(xt(1.48,.04,.24,.015),wm);blade.position.set(0,.98,-1.84),blade.rotation.x=.08,wg.add(blade);for(let sx of[-.42,.42]){let st=new x(xt(.035,.18,.10,.01),wm);st.position.set(sx,.88,-1.80),st.rotation.x=-.22,wg.add(st);let ep=new x(xt(.02,.12,.28,.01),wm);ep.position.set(sx*1.76,.98,-1.84),wg.add(ep)}this.root.add(wg)}if(e.cluster){let t=document.createElement(`canvas`);t.width=512,t.height=256;let n=new we(t);n.colorSpace=P,this.cluster={canvas:t,ctx:t.getContext(`2d`),tex:n};let r=new x(new w(.24,.1),new C({map:n,toneMapped:!1}));r.position.copy(e.cluster.pos),r.rotation.set(e.cluster.rotX,Math.PI,0),this.root.add(r)}let ne=new d({color:`#c99772`,roughness:.8}),re=new d({color:`#2f3a4c`,roughness:.9}),E=new x(xt(.38,.5,.22,.08),re);E.position.set(0,.79,-.03),E.rotation.x=-.15;let D=new x(new F(.105,16,12),ne);D.position.set(0,1.15,-.04);let O=new x(new F(.108,16,12,0,Math.PI*2,0,Math.PI/2),new d({color:`#1d1a17`,roughness:1}));O.position.copy(D.position).add(new L(0,.01,-.01));for(let e of[1,-1]){let t=new x(xt(.08,.08,.6,.035),re);t.position.set(e*.17,.91,.29),t.rotation.x=.25,this.driver.add(t)}this.driver.add(E,D,O),this.driver.position.set(e.driverEye.x,e.driverEye.y-1.16,e.driverEye.z),this.root.add(this.driver);{let t=new d({color:`#7a1f2b`,roughness:.9}),n=new x(xt(.38,.5,.22,.08),t);n.position.set(0,.77,-.05),n.rotation.x=-.18;let r=D.clone();r.position.set(0,1.12,-.07);let i=O.clone();i.position.copy(r.position).add(new L(0,.01,-.01)),this.passenger.add(n,r,i),this.passenger.position.copy(e.passengerSeat),this.passenger.visible=!1,this.root.add(this.passenger)}this.cabinLight=new te(`#e2f0ff`,1.8,4.2,1.2),this.cabinLight.position.set(0,e.driverEye.y+.12,e.driverEye.z+.15),this.root.add(this.cabinLight);for(let t of[1,-1]){let n=new Ce(`#fff1d6`,0,95,.5,.55,1.6),r=e.headlight;n.position.set(t*r.x,r.y,r.z),n.target.position.set(t*.9,0,r.z+20),this.root.add(n,n.target),this.headlightSpots.push(n)}let k=e.colliders[0],ie=k.at[2]-k.half[2];this.reverseSpot=new Ce(`#f4f6ff`,0,22,1,.7,1.6),this.reverseSpot.position.set(0,e.plates.rear+.3,ie-.05),this.reverseSpot.target.position.set(0,0,ie-8),this.root.add(this.reverseSpot,this.reverseSpot.target)}adoptMap(e,t){e.map=t,e!==this.paint&&(e.color.set(`#ffffff`),(e===this.lights.head||e===this.lights.tail||e===this.lights.reverse)&&(e.emissiveMap=t),e.transparent=!0,e.opacity=.85,e.depthWrite=!1),e.needsUpdate=!0}logoTex=[Ct(!1),Ct(!0)];logoMat=null;setPaint(e){this.paint.color.set(e);let t=this.paint.color.getHSL({h:0,s:0,l:0});this.logoMat&&(this.logoMat.map=this.logoTex[+(t.l<.3)],this.logoMat.needsUpdate=!0)}updatePlate(e,t){if(this.plateMat){let n=this.plateMat.map;this.plateMat.map=St(e,t),this.plateMat.needsUpdate=!0,n?.dispose?.()}}buildSalon(e){try{if(e.id==='f1')return;let g=new m;g.name='car_salon_interior';let twoSeater=e.id==='svj'||e.id==='bugatti'||e.id==='porsche',lowRoof=twoSeater,eye=e.driverEye||new L(.32,1.15,0),seatY=eye.y-(lowRoof?.56:.58),dX=eye.x,pX=-eye.x,zS=eye.z,zD=eye.z+(lowRoof?.50:.64),dY=eye.y-(lowRoof?.26:.28);let mL=new d({color:0x1a1c22,roughness:.42,metalness:.05}),mA=new d({color:0x2c3038,roughness:.38,metalness:.06}),mC=new s({color:0x121418,roughness:.16,metalness:.25,clearcoat:.9,clearcoatRoughness:.04}),mCh=new d({color:0xe8edf4,roughness:.12,metalness:.95}),mAmb=new d({color:0x00f0ff,emissive:0x00e5ff,emissiveIntensity:2.4,roughness:.2});for(let xP of[dX,pX]){let st=new m;st.position.set(xP,seatY,zS);let bG=xt(.48,.48,.14,.05),bM=new x(bG,mL);bM.rotation.x=.05,st.add(bM);for(let sP of[-.22,.22]){let bol=new x(xt(.08,.46,.18,.04),mA);bol.position.set(sP,.02,0),st.add(bol)}let bk=new x(xt(.46,.62,.12,.04),mL);bk.position.set(0,.35,-.2),bk.rotation.x=-.22,st.add(bk);for(let sP of[-.21,.21]){let bBol=new x(xt(.08,.58,.16,.04),mA);bBol.position.set(sP,.35,-.18),bBol.rotation.x=-.22,st.add(bBol)}let hd=new x(xt(.24,.16,.08,.03),mL);hd.position.set(0,lowRoof?.56:.72,-.28),hd.rotation.x=-.15,st.add(hd),g.add(st)}if(!twoSeater){let rZ=zS-.78,rW=Math.abs(dX)*2.3+.32;let rB=new x(xt(rW,.46,.14,.05),mL);rB.position.set(0,seatY+.04,rZ),g.add(rB);let rBk=new x(xt(rW,.58,.12,.04),mL);rBk.position.set(0,seatY+.36,rZ-.2),rBk.rotation.x=-.24,g.add(rBk);}let cM=new x(xt(.24,.85,.22,.04),mC);cM.position.set(0,seatY+.08,zS+.22),g.add(cM);let aM=new x(xt(.22,.34,.08,.03),mL);aM.position.set(0,seatY+.22,zS-.04),g.add(aM);let sk=new x(xt(.05,.08,.09,.02),mCh);sk.position.set(0,seatY+.24,zS+.32),g.add(sk);let dW=Math.abs(dX)*2.6+.36,dM=new x(xt(dW,.35,.16,.04),mL);dM.position.set(0,dY,zD),g.add(dM);let led=new x(new w(dW*.94,.016),mAmb);led.position.set(0,dY-.04,zD-.16),led.rotation.y=Math.PI,g.add(led);let cCv=document.createElement('canvas');cCv.width=512,cCv.height=256;let cTx=new we(cCv);cTx.colorSpace=P,this.cluster={canvas:cCv,ctx:cCv.getContext('2d'),tex:cTx};let clM=new x(new w(.28,.12),new C({map:cTx,toneMapped:!1}));clM.position.set(dX,dY+.02,zD-.18),clM.rotation.set(-.25,Math.PI,0),g.add(clM);let hdM=new x(xt(.32,.12,.14,.03),mL);hdM.position.set(dX,dY+.09,zD-.14),g.add(hdM);let mCv=document.createElement('canvas');mCv.width=768,mCv.height=384;let mCtx=mCv.getContext('2d');mCtx.fillStyle='#0b0f19',mCtx.fillRect(0,0,768,384),mCtx.fillStyle='#111827',mCtx.fillRect(16,16,440,352),mCtx.strokeStyle='#38bdf8',mCtx.lineWidth=4,mCtx.beginPath(),mCtx.moveTo(40,320),mCtx.lineTo(160,240),mCtx.lineTo(260,240),mCtx.lineTo(390,80),mCtx.stroke(),mCtx.fillStyle='#f59e0b',mCtx.beginPath(),mCtx.arc(390,80,8,0,Math.PI*2),mCtx.fill(),mCtx.fillStyle='#ffffff',mCtx.font='bold 22px Inter,sans-serif',mCtx.fillText('Toshkent · Buyurtma tomon',36,54),mCtx.fillStyle='#94a3b8',mCtx.font='16px Inter,sans-serif',mCtx.fillText('Furqat ko‘chasi · 450 m',36,82),mCtx.fillStyle='#1e293b',mCtx.fillRect(470,16,282,352),mCtx.fillStyle='#e2e8f0',mCtx.font='bold 18px Inter,sans-serif',mCtx.fillText('wb AUDIO · FM 102.0',490,56),mCtx.fillStyle='#38bdf8',mCtx.font='15px Inter,sans-serif',mCtx.fillText('🎵 Asl Wayne · Bugun To‘ying',490,90),mCtx.fillStyle='#64748b',mCtx.fillRect(490,120,242,2),mCtx.fillStyle='#e2e8f0',mCtx.font='bold 28px Oxanium,sans-serif',mCtx.fillText('21.5°C AUTO',490,165),mCtx.font='14px Inter,sans-serif',mCtx.fillStyle='#10b981',mCtx.fillText('● SALON HAVOSI TOZA',490,200);let mTx=new we(mCv);mTx.colorSpace=P,mTx.needsUpdate=!0;let medM=new x(new w(.36,.18),new C({map:mTx,toneMapped:!1}));medM.position.set(0,dY+.04,zD-.12),medM.rotation.set(-.15,Math.PI,0),g.add(medM);let mrG=xt(.2,.06,.03,.015),mrM=new x(mrG,mC);let mrY=eye.y+(lowRoof?.10:.22);mrM.position.set(0,mrY,zD-.22),mrM.rotation.x=.15,g.add(mrM);let glG=new w(.19,.05),glM=new x(glG,new d({color:0x94a3b8,roughness:.05,metalness:.95}));glM.position.set(0,mrY,zD-.236),glM.rotation.set(.15,Math.PI,0),g.add(glM);g.traverse(m=>{m instanceof x&&(m.castShadow=!1,m.receiveShadow=!0)}),this.root.add(g)}catch(e){console.warn('buildSalon error',e)}}livery(e,t){let n=(e,t=!1)=>new d({map:e,transparent:t,roughness:.35,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),r=this.logoMat=n(this.logoTex[0],!0);for(let i of[1,-1]){let{logo:[a,o],block:[s,c],rearDoor:l}=this.spec.livery,u=l&&(([e,t])=>[i>0?(s.z+c.x/2-e)/c.x:(e-(s.z-c.x/2))/c.x,(s.y+c.y/2-t)/c.y]),d=n(wt(lt,i>0,u?l.map(u):void 0),!!l);for(let e of t){let t=vt(e,i,new L(i*s.x,s.y,s.z),c);t&&this.root.add(new x(t,d))}for(let t of e){let e=vt(t,i,new L(i*a.x,a.y,a.z),o);e&&this.root.add(new x(e,r))}}}dent(e){this.dents.apply(e)}clearDents(){this.dents.clear()}setTint(e){this.tint={...e},this.applyTint()}setInterior(e){e!==this.interior&&(this.interior=e,this.applyTint())}applyTint(){for(let e of Object.keys(this.glass)){let t=this.tint[e]/100,n=this.glass[e];n.opacity=this.interior?.3+t*.45:.3+t*.7,n.color.set(t>0?`#07090b`:`#0f171d`),n.depthWrite=n.opacity>=.99,n.specularIntensity=+!this.interior}}setLights(e){this.lights.head.emissiveIntensity=e.high?6:e.head?3.2:.15,this.lights.fog.emissiveIntensity=e.head?1.2:0,this.lights.tail.emissiveIntensity=e.brake?4.5:e.head?1.3:.05,this.lights.brake.emissiveIntensity=e.brake?4.5:.03,this.lights.reverse.emissiveIntensity=e.reverse?3:0,this.lights.indL.emissiveIntensity=e.indL?5:0,this.lights.indR.emissiveIntensity=e.indR?5:0;for(let t of this.headlightSpots)t.intensity=e.high?700:e.head?340:0,t.distance=e.high?130:95;this.cabinLight.intensity=e.head?1.8:1.2,this.reverseSpot.intensity=e.reverse?90:0}drawCluster(e,t,n,r,i){if(!this.cluster)return;let{ctx:a,canvas:o,tex:s}=this.cluster;a.fillStyle=`#07090c`,a.fillRect(0,0,o.width,o.height);let c=(e,t,n,r,i)=>{let o=Math.PI*.75,s=Math.PI*2.25;a.lineWidth=4,a.strokeStyle=`#2a2f36`,a.beginPath(),a.arc(e,128,100,o,s),a.stroke();for(let t=0;t<=10;t++){let n=o+(s-o)*t/10;a.strokeStyle=i!==void 0&&t/10>=i?`#ff3b30`:`#d8e2ee`,a.lineWidth=3,a.beginPath(),a.moveTo(e+Math.cos(n)*96,128+Math.sin(n)*96),a.lineTo(e+Math.cos(n)*82,128+Math.sin(n)*82),a.stroke()}let c=o+(s-o)*_t(t/n,0,1.05);a.strokeStyle=`#ff5a2a`,a.lineWidth=5,a.beginPath(),a.moveTo(e,128),a.lineTo(e+Math.cos(c)*86,128+Math.sin(c)*86),a.stroke(),a.fillStyle=`#9fb3c8`,a.font=`bold 18px Inter, sans-serif`,a.textAlign=`center`,a.fillText(r,e,200)};c(120,e,8e3,`x1000 rpm`,6.5/8),c(392,t,220,`km/h`),a.fillStyle=`#e8f0f8`,a.font=`bold 40px Inter, sans-serif`,a.textAlign=`center`,a.fillText(n,256,110),a.font=`bold 26px Inter, sans-serif`,a.fillText(String(Math.round(t)),392,175),a.fillStyle=r>0?`#35d0ff`:`#5c6b7a`,a.fillRect(216,150,80*_t((r+1)/2,0,1),8),a.fillStyle=`#7d8a96`,a.font=`14px Inter, sans-serif`,a.fillText(`TURBO`,256,178),a.fillStyle=i<.15?`#ff3b30`:`#4cd964`,a.fillRect(216,210,80*i,6),s.needsUpdate=!0}},_t=(e,t,n)=>Math.max(t,Math.min(n,e));function vt(e,n,r,i){let a=new de(e,r,new h(0,n*Math.PI/2,0),i),o=a.getAttribute(`position`),s=a.getAttribute(`normal`),c=a.getAttribute(`uv`),l=[];for(let e=0;e<o.count;e+=3)(s.getX(e)+s.getX(e+1)+s.getX(e+2))*n>.15&&l.push(e,e+1,e+2);if(a.dispose(),!l.length)return null;let u=new T,d=(e,n)=>new t(l.flatMap(t=>Array.from({length:n},(n,r)=>e.getComponent(t,r))),n);return u.setAttribute(`position`,d(o,3)),u.setAttribute(`normal`,d(s,3)),u.setAttribute(`uv`,d(c,2)),u}function yt(e,t){for(let n=e;n;n=n.parent)if(n===t)return!0;return!1}function bt(e,t){let n=new T;for(let[t,r]of Object.entries(e.attributes)){let e=new Float32Array(r.count*r.itemSize);for(let t=0;t<r.count;t++)for(let n=0;n<r.itemSize;n++)e[t*r.itemSize+n]=r.getComponent(t,n);n.setAttribute(t,new N(e,r.itemSize))}e.index&&n.setIndex(e.index.clone());for(let t of e.groups)n.addGroup(t.start,t.count,t.materialIndex);return n.applyMatrix4(t),n}function xt(e,t,n,r){let i=new ye,a=-e/2,o=-t/2,s=Math.min(r,e/2,t/2);i.moveTo(a+s,o),i.lineTo(a+e-s,o),i.quadraticCurveTo(a+e,o,a+e,o+s),i.lineTo(a+e,o+t-s),i.quadraticCurveTo(a+e,o+t,a+e-s,o+t),i.lineTo(a+s,o+t),i.quadraticCurveTo(a,o+t,a,o+t-s),i.lineTo(a,o+s),i.quadraticCurveTo(a,o,a+s,o);let c=Math.min(r*.5,n/3),l=new ce(i,{depth:n-c*2,bevelEnabled:!0,bevelThickness:c,bevelSize:c*.8,bevelSegments:2,curveSegments:4});return l.translate(0,0,-(n-c*2)/2),l}function getCarPlate(){try{let e=(typeof f!==`undefined`&&f?.plateRegion)||(typeof j!==`undefined`&&j?.profile?.plateRegion)||localStorage.getItem(`taxi_car_plate_reg`)||`01`,t=(typeof f!==`undefined`&&f?.plateNumber)||(typeof j!==`undefined`&&j?.profile?.plateNumber)||localStorage.getItem(`taxi_car_plate_num`)||`777 AAA`;return{reg:String(e).toUpperCase().trim(),num:String(t).toUpperCase().trim()}}catch{return{reg:`01`,num:`777 AAA`}}}function St(e,t){let n=document.createElement(`canvas`);n.width=Qe,n.height=224;let r=getCarPlate(),i=e||r.reg||`01`,a=t||r.num||`777 AAA`;$e(n.getContext(`2d`),i,a);let o=new we(n);return o.colorSpace=P,o.anisotropy=8,o}function Ct(e=!1){let t=document.createElement(`canvas`);t.width=1024,t.height=256;let n=t.getContext(`2d`),r=e=>`600 ${e}px "Nunito", "Arial Rounded MT Bold", "Inter", "Helvetica Neue", sans-serif`,i=e?`#f4f5f6`:`#121214`,a=e?`#121214`:`#ffffff`;n.fillStyle=i,n.beginPath(),n.roundRect(20,28,400,200,70),n.fill(),n.fillStyle=a,n.font=r(170),n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(`wb`,220,118),n.fillStyle=i,n.textAlign=`left`,n.fillText(`taxi`,450,118);let o=new we(t);return o.colorSpace=P,o.anisotropy=8,o}function wt(e,t,n){let r=document.createElement(`canvas`);r.width=736,r.height=400;let i=r.getContext(`2d`),a=r.width/2,o=r.height/2;n&&(i.beginPath(),n.forEach(([e,t],n)=>n?i.lineTo(e*r.width,t*r.height):i.moveTo(e*r.width,t*r.height)),i.closePath(),i.clip());let s=[`#e93f9b`,`#cf2f86`],c=[`#6a35d1`,`#5326b4`],l=+!t,u=(e,t,[n,r])=>{let s=i.createLinearGradient(e*a,t*o,e*a+a,t*o+o);s.addColorStop(0,n),s.addColorStop(1,r),i.fillStyle=s,i.fillRect(e*a,t*o,a+1,o+1)};u(l,0,s),u(1-l,0,c),u(l,1,c),u(1-l,1,s),i.fillStyle=`#ffffff`,i.font=`600 74px "Nunito", "Arial Rounded MT Bold", "Inter", "Helvetica Neue", sans-serif`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(e,l*a+a/2,o/2+4);let d=new we(r);return d.colorSpace=P,d.anisotropy=8,d}var Tt=.55,Et=.3,Dt=.88,Ot=1.2,kt=Math.PI,At=2.6,jt=.16,Mt=1430,Nt=.96,Pt=.11,Ft=.12,It=2.5,Lt=.24,Rt=.88,zt=1.06,Bt=.55,Vt=.56,Ht=1.4,Ut=.26,Wt=1.6,Gt=.06,Kt=.25,qt=9,Jt=.35,Yt=.35,Xt=8,Zt=.3,Qt=.95,$t=8.5,en=1.2,tn=.9,nn=.25,rn=5,an=5,on=.62,sn=6,cn=70,ln=3.2,un=1/9e3,dn=3,fn=.8/3600;function pn(e,t){if(t<=e[0][0])return e[0][1];for(let n=1;n<e.length;n++)if(t<=e[n][0]){let[r,i]=e[n-1],[a,o]=e[n];return i+(o-i)*(t-r)/(a-r)}return e[e.length-1][1]}var mn=(e,t,n)=>Math.max(t,Math.min(n,e)),H=(e,t,n)=>{let r=mn((n-e)/(t-e),0,1);return r*r*(3-2*r)},hn=class{spec;model;spinOffset=[0,0,0,0];body;ctrl;chassisColliders=[];rpm;gear=1;automatic=!0;turbo=!0;boost=0;throttle=0;brake=0;steer=0;steerAngle=0;speed=0;handbrake=!1;sliding=0;axleW=0;axleAngle=0;rearSlip=[0,0];prevSlide=0;slideRate=0;frontSlip=0;drift=0;revHold=!1;launch=0;launchMax=1;dumpFloor=0;shiftTimer=0;pendingGear=1;reverseHold=0;popWindow=0;popTimer=0;prevThrottle=0;sinceHighThrottle=99;sinceMidThrottle=99;limiterCut=0;lastVel=new L;accel=new L;wheelSlip=[0,0,0,0];wheelContact=[!1,!1,!1,!1];wheelPoints=[new L,new L,new L,new L];lightsOn=!1;indicator=0;hazard=!1;fuelM3=13;tankM3=18;fuelUsed=0;odometer=0;powerMul=1;gripMul=1;brakeMul=1;surfaceGrip=1;damage=0;prevPos=new L;prevRot=new A;curPos=new L;curRot=new A;visualPos=new L;visualRot=new A;onEvent=()=>{};flightMode=!1;flightRoll=0;flightPitch=0;constructor(e,t,n,r=rt.cobalt){this.spec=r,this.model=new gt(r),this.rpm=r.idle,this.build(e,.6000000000000001,t,new A().setFromAxisAngle(new L(0,1,0),n))}toggleFlight(){this.flightMode=!this.flightMode;let t=this.body.linvel();if(this.flightMode){let rot=this.body.rotation(),q=new A(rot.x,rot.y,rot.z,rot.w),curE=new h().setFromQuaternion(q,'YXZ');this.flightYaw=curE.y;this.flightPitch=0;this.flightRoll=0;this.body.setLinvel({x:t.x,y:Math.max(18,t.y+18),z:t.z},!0);this.body.setAngvel({x:0,y:0,z:0},!0);let n=this.spec.name?this.spec.name.split('·')[0].trim():'Mashina';Z('🚀 '+n+' UCHISH REJIMI FAOL!\n[W] Gaz/Reaktiv · [Space / E] Yuqoriga · [Shift / Q] Pastga · [A / D] Burilish',4500)}else{this.flightPitch=0;this.flightRoll=0;Z('🛬 Oddiy haydash rejimi (Yerga tushildi)',2e3)}let b=document.getElementById('btn-toggle-flight');b&&b.classList.toggle('active',this.flightMode);let hElem=document.getElementById('bmw-flight-hud');hElem&&hElem.classList.toggle('active',this.flightMode)}build(e,t,n,r){let i=this.spec;this.body=V.createRigidBody(B.RigidBodyDesc.dynamic().setTranslation(e,t,n).setRotation({x:r.x,y:r.y,z:r.z,w:r.w}).setAdditionalMassProperties(i.mass,{x:i.com[0],y:i.com[1],z:i.com[2]},{x:i.inertia[0],y:i.inertia[1],z:i.inertia[2]},{x:0,y:0,z:0,w:1}).setAngularDamping(.35).setCanSleep(!1).setCcdEnabled(!0));let a=Ie(2,65535);this.chassisColliders=i.colliders.map(({half:e,at:t},n)=>{let r=B.ColliderDesc.roundCuboid(e[0],e[1],e[2],.06).setTranslation(t[0],t[1],t[2]).setDensity(0).setFriction(n?.3:.35).setCollisionGroups(a);return n===0&&(r=r.setRestitution(.15).setActiveEvents(B.ActiveEvents.CONTACT_FORCE_EVENTS).setContactForceEventThreshold(9e3)),V.createCollider(r,this.body)}),this.body.recomputeMassPropertiesFromColliders(),this.ctrl=V.createVehicleController(this.body),this.ctrl.setIndexForwardAxis=2;let o=[[i.trackFront,i.axleFront],[-i.trackFront,i.axleFront],[i.trackRear,i.axleRear],[-i.trackRear,i.axleRear]],s=i.mass/1250;o.forEach(([e,t],n)=>{this.ctrl.addWheel({x:e,y:0,z:t},{x:0,y:-1,z:0},{x:-1,y:0,z:0},Et,i.wheelRadius);let r=n<2;this.ctrl.setWheelSuspensionStiffness(n,(r?58:54)*(i.drive===`rwd`?1.08:1)),this.ctrl.setWheelSuspensionCompression(n,4.2),this.ctrl.setWheelSuspensionRelaxation(n,4.8),this.ctrl.setWheelMaxSuspensionTravel(n,.15),this.ctrl.setWheelMaxSuspensionForce(n,6e4*s),this.ctrl.setWheelFrictionSlip(n,i.grip),this.ctrl.setWheelSideFrictionStiffness(n,1)}),this.syncFromBody(),this.prevPos.copy(this.curPos),this.prevRot.copy(this.curRot)}updatePlate(e,t){this.model?.updatePlate(e,t)}setSpec(e){if(e===this.spec)return;let t=this.body.translation(),n=this.body.rotation(),r=this.model.root.parent,i=`#`+this.model.paint.color.getHexString();V.removeVehicleController(this.ctrl),V.removeRigidBody(this.body),this.spec=e,r?.remove(this.model.root),this.model=new gt(e,i),r?.add(this.model.root),this.build(t.x,t.y+.05,t.z,new A(n.x,n.y,n.z,n.w)),this.gear=1,this.rpm=e.idle,this.boost=0,this.launch=0,this.dumpFloor=0,this.shiftTimer=0,this.pendingGear=1,this.limiterCut=0,this.revHold=!1,this.sliding=0,this.axleW=0,this.drift=0,this.spinOffset=[0,0,0,0],e.turboKit||(this.turbo=!1)}driven(e){return this.spec.drive===`awd`?!0:this.spec.drive===`fwd`?e<2:e>=2}isChassisCollider(e){return this.chassisColliders.includes(e)}dentAt(e,t,n){let r=this.body.translation(),i=this.body.rotation(),a=new A(i.x,i.y,i.z,i.w).invert(),o=e.clone().sub(new L(r.x,r.y,r.z)).applyQuaternion(a);o.y+=Tt;let s=t.clone().applyQuaternion(a).normalize(),c=new L(-o.x,.75-o.y,-o.z).normalize();s.dot(c)<.2&&s.copy(c);let l=e=>Math.round(e*1e3)/1e3;return[l(o.x),l(o.y),l(o.z),l(s.x),l(s.y),l(s.z),l(Math.min(.13,.025+.05*n)),l(.3+.16*n)]}get fuel(){return this.fuelM3/this.tankM3}get kmh(){return Math.abs(this.speed)*3.6}get uprightness(){let e=this.body.rotation();return 1-2*(e.x*e.x+e.z*e.z)}get gearLabel(){return this.gear===-1?`R`:this.gear===0?`N`:this.automatic?`D${this.gear}`:String(this.gear)}get burnout(){return this.spec.drive===`fwd`&&this.revHold&&this.handbrake}get boostGauge(){return this.throttle<.08?-.62*H(1200,2600,this.rpm):this.boost-.15*(1-this.throttle)}shiftUp(){this.shiftTimer>0||this.gear<this.spec.gears.length&&this.beginShift(this.gear+1)}shiftDown(){if(!(this.shiftTimer>0)&&this.gear>-1){let e=this.gear-1;if(e>=1&&this.wheelRpm(e)>this.spec.limiter+200||e===-1&&this.speed>1.5)return;this.beginShift(e)}}beginShift(e){let t=e>this.gear;this.pendingGear=e,this.shiftTimer=this.automatic?.24:.17,t&&this.turbo&&this.boost>.4&&this.throttle>.5&&(this.onEvent({type:`bov`,strength:this.boost/Ot}),this.boost*=.75),!t&&this.rpm>3e3&&(this.popWindow=Math.max(this.popWindow,.5)),this.onEvent({type:`shift`,gear:e,up:t})}wheelRpm(e){let t=this.spec,n=e===-1?t.reverse:e===0?0:t.gears[e-1];return Math.max(0,e===-1?-this.speed:this.speed)/t.wheelRadius*n*t.final*(60/(2*Math.PI))}step(e,t){this.prevPos.copy(this.curPos),this.prevRot.copy(this.curRot),this.speed=this.ctrl.currentVehicleSpeed();let r=t.throttle,i=t.brake;this.gear===-1&&([r,i]=[t.brake*.55,t.throttle]),this.automatic&&(t.brake>.5&&this.gear>=1&&Math.abs(this.speed)<.6&&t.throttle<.1?(this.reverseHold+=e,this.reverseHold>.25&&(this.gear=-1,this.reverseHold=0)):t.throttle>.5&&this.gear===-1&&Math.abs(this.speed)<.6?(this.gear=1,r=t.throttle,i=0):this.reverseHold=0,this.gear===0&&(this.gear=1)),this.throttle+=(r-this.throttle)*Math.min(1,e*10),this.brake=i,this.handbrake=t.handbrake;let a=this.revHold,o=this.spec.drive===`rwd`;if(this.revHold=o?this.gear>=1&&r>.5&&this.handbrake:this.gear>=1&&r>.5&&(this.handbrake||i>.5)&&Math.abs(this.speed)<3,a&&!this.revHold&&r>.5&&this.rpm>3e3?(this.launchMax=this.launch=.5+Math.min(1,(this.rpm-3e3)/3e3)*.9,this.dumpFloor=this.rpm*.82):!o&&!this.revHold&&this.launch<=0&&this.gear>=1&&r>.85&&this.prevThrottle<.4&&Math.abs(this.speed)<1.5&&!this.handbrake&&(this.launchMax=this.launch=.6,this.dumpFloor=this.spec.idle+(this.spec.limiter-this.spec.idle)*.55),this.launch>0&&(this.launch-=e,(r<.3||Math.abs(this.speed)>14)&&(this.launch=0)),this.shiftTimer>0)this.shiftTimer-=e,this.shiftTimer<=0&&(this.gear=this.pendingGear);else if(this.automatic&&this.gear>=1&&this.sliding<.2){let e=this.spec.shiftRpm,t=this.throttle<.08?e-300:Math.min(e,2300+this.throttle*this.throttle*(e-2100)),n=1200+this.throttle*1700;this.rpm>t&&this.wheelRpm(this.gear)>t*.85&&this.gear<this.spec.gears.length&&!this.handbrake&&this.brake<.05?this.beginShift(this.gear+1):(this.gear>1&&this.wheelRpm(this.gear)<n&&this.wheelRpm(this.gear-1)<e-600||this.gear>1&&this.throttle>.9&&this.spec.drive===`rwd`&&this.kmh<55&&this.wheelRpm(this.gear-1)<e-1500)&&this.beginShift(this.gear-1)}let s=this.shiftTimer>0,{idle:c,limiter:l}=this.spec,u=this.gear===-1?this.spec.reverse:this.gear===0?0:this.spec.gears[this.gear-1],d=this.limiterCut>0?0:this.throttle;this.fuel<=0&&(d=0),this.spec.vmax&&this.kmh>this.spec.vmax&&(d=0);let f=c+d*(l-c),p=(t,n)=>{t>=this.rpm?this.rpm+=(t-this.rpm)*Math.min(1,e*n):this.rpm=Math.max(t,this.rpm-e*(Mt+Nt*this.rpm)*(this.spec.cylinders===8?.85:1))};if(this.revHold&&!s)p(f,5);else if(this.gear===0||s||o&&this.handbrake)this.dumpFloor=0,s?this.rpm+=(Math.max(c,this.wheelRpm(this.pendingGear))-this.rpm)*Math.min(1,e*14):p(f,6);else{let t=o?Math.max(0,this.gear===-1?-this.axleW:this.axleW)*u*this.spec.final*(60/(2*Math.PI)):this.wheelRpm(this.gear),n=this.gear===1||this.gear===-1?1-H(4,9,Math.abs(this.speed)):0,r=c+d*2600*n;this.dumpFloor>0&&(this.throttle<.3||t>=this.dumpFloor?this.dumpFloor=0:this.dumpFloor-=e*400);let i=Math.max(c,t,r,this.dumpFloor);o?this.rpm+=(i-this.rpm)*Math.min(1,e*12):p(i,12)}this.limiterCut>0?this.limiterCut-=e:this.rpm>l&&(this.limiterCut=.07,this.turbo&&Math.random()<.6&&this.onEvent({type:`pop`,strength:.8})),this.rpm=mn(this.rpm,c*.9,l+120);let m=this.turbo?d*H(1800,3600,this.rpm)*Ot:0;m>this.boost?this.boost+=(m-this.boost)*Math.min(1,e*2.4*(.4+this.rpm/5e3)):this.boost+=(m-this.boost)*Math.min(1,e*5),this.sinceHighThrottle=this.throttle>.55?0:this.sinceHighThrottle+e,this.sinceMidThrottle=this.throttle>.35?0:this.sinceMidThrottle+e,this.turbo&&this.prevThrottle>=.2&&this.throttle<.2&&this.sinceHighThrottle<.4&&this.boost>.25&&(this.onEvent({type:`bov`,strength:this.boost/Ot}),this.boost*=.3),this.turbo&&this.prevThrottle>=.1&&this.throttle<.1&&this.sinceMidThrottle<.6&&this.rpm>2800&&(this.popWindow=1.4+Math.random()*.8),this.popWindow>0&&(this.popWindow-=e,this.popTimer-=e,this.throttle>.2||this.rpm<1800||!this.turbo?this.popWindow=0:this.popTimer<=0&&(this.popTimer=.05+Math.random()*.16,Math.random()<.62&&this.onEvent({type:`pop`,strength:.35+Math.random()*.65*H(1800,6e3,this.rpm)}))),this.prevThrottle=this.throttle;let h=this.powerMul*(1-.3*this.damage),g=pn(this.spec.torque,this.rpm)*this.spec.power*h*d*(1+this.boost/Ot*this.spec.boostGain);d<.05&&(g=-(14+this.rpm*.0045)*(this.spec.cylinders/4));let _=0;!s&&this.gear!==0&&(_=g*u*this.spec.final*Dt/this.spec.wheelRadius,this.gear===-1&&(_=-_),d<.05&&(_=-Math.sign(o?this.axleW:this.speed)*Math.abs(_)),d<.05&&Math.abs(this.speed)<1&&(_=0),this.revHold&&(_=0));let v=(fn+Math.max(0,g)*this.rpm/9549*un*(this.spec.fuelMul??.03))*dn*e;this.fuelM3=Math.max(0,this.fuelM3-v),this.fuelUsed+=v;let y=160*this.spec.brake*this.brake,b=90*this.spec.brake*this.brake,x=this.gripMul*this.surfaceGrip,S=this.spec.grip,C=this.body.linvel(),w=Math.hypot(C.x,C.z),ee=new L(0,0,1).applyQuaternion(this.curRot),te=w>2?Math.acos(mn((C.x*ee.x+C.z*ee.z)/(w*Math.hypot(ee.x,ee.z)),-1,1)):0;o&&(this.drift=this.handbrake&&w>3||this.throttle>.9&&Math.abs(this.steer)>.8&&w<$t||this.drift>0&&te>.1&&te<2&&this.throttle>.5?en:Math.max(0,this.drift-e));for(let e=0;e<4;e++){let t=e<2;if(o&&!t){this.ctrl.setWheelEngineForce(e,0),this.ctrl.setWheelBrake(e,0),this.ctrl.setWheelSideFrictionStiffness(e,0);continue}let n=this.driven(e),r=n?_/(this.spec.drive===`awd`?4:2):0;if(n&&this.handbrake&&!this.revHold&&(r=0),n&&this.launch<=0){let t=(this.ctrl.wheelSuspensionForce(e)??0)*S*x*.9;r=mn(r,-t,t)}this.ctrl.setWheelEngineForce(e,r);let i=t?y:b;!t&&this.handbrake&&(i=cn),i===0&&d<.05&&(i=.4),this.ctrl.setWheelBrake(e,i);let a=n&&this.launch>0?.75:1,s=o&&t?1-Yt*H(.22,.6,this.frontSlip):1;this.ctrl.setWheelFrictionSlip(e,(!t&&this.handbrake?.5:S*a*s)*x),this.ctrl.setWheelSideFrictionStiffness(e,o?Xt/Math.max(w,Xt):!t&&this.handbrake?.45:1)}let T=-t.steer,ne=Math.sign(T)!==Math.sign(this.steer)||Math.abs(T)<Math.abs(this.steer)?4.8:2.6;this.steer+=mn(T-this.steer,-ne*e,ne*e);let re=n.lerp(on,.13,H(0,38,Math.abs(this.speed))),E=this.steer*re;if(this.frontSlip=0,o&&w>2){let e=new L(1,0,0).applyQuaternion(this.curRot),t=this.curPos.clone().addScaledVector(ee,this.spec.axleFront),n=this.body.velocityAtPoint({x:t.x,y:t.y,z:t.z}),r=n.x*ee.x+n.z*ee.z,i=n.x*e.x+n.z*e.z;if(r>1){let e=Math.atan2(i,r);E=mn(E+e*H(.1,.28,te)*H(2.5,7,w),-.95,Qt),this.frontSlip=Math.abs(E-e)}}this.steerAngle=E;let D=this.steerAngle*1.07,O=this.steerAngle*.94;this.ctrl.setWheelSteering(0,this.steerAngle>0?D:O),this.ctrl.setWheelSteering(1,this.steerAngle>0?O:D);let k=this.body.linvel(),ie=Math.hypot(k.x,k.y,k.z),A=Math.hypot(k.x,k.z),j=this.brake>0?sn*this.brakeMul*this.brake:0,M=this.handbrake&&!this.revHold?ln*(o?.5:1):0;if(j+M>0&&A>.5&&this.wheelContact.filter(Boolean).length>=3){let t=Math.min(A,(j+M)*Math.min(1,this.surfaceGrip*1.5-.5)*e)*this.spec.mass;this.body.applyImpulse({x:-k.x/A*t,y:0,z:-k.z/A*t},!0)}if(ie>.1){let t=(.62*ie*ie+.012*this.spec.mass*9.81*Math.min(1,ie))*e;this.body.applyImpulse({x:-k.x/ie*t,y:-k.y/ie*t,z:-k.z/ie*t},!0),this.body.applyImpulse({x:0,y:-.25*ie*ie*e,z:0},!0)}if(!o){let t=this.spec.axleFront-this.spec.axleRear,n=this.speed*Math.tan(this.steerAngle)/t,r=this.spec.grip*x*9.81*.9,i=Math.sign(n)*Math.min(Math.abs(n),r/Math.max(2,Math.abs(this.speed))),a=this.body.angvel();if(this.wheelContact.filter(Boolean).length>=3&&Math.abs(this.speed)>2&&!this.handbrake&&te<.7&&Math.sign(i)===Math.sign(a.y||i)&&Math.abs(a.y)<Math.abs(i)){let t=mn((i-a.y)*an*e,-.08,.08)*this.surfaceGrip,n=this.spec.axleFront,r=t*this.spec.inertia[1]/n,o=new L(1,0,0).applyQuaternion(this.curRot),s=new L(0,0,n).applyQuaternion(this.curRot).add(this.curPos);this.body.applyImpulseAtPoint({x:o.x*r,y:0,z:o.z*r},{x:s.x,y:s.y,z:s.z},!0)}}if(o&&this.drift<=0&&this.speed>4&&this.wheelContact.filter(Boolean).length>=3){let t=this.speed*Math.tan(this.steerAngle)/(this.spec.axleFront-this.spec.axleRear),n=Math.sign(t)*Math.min(Math.abs(t),S*x*9.81/this.speed),r=this.body.angvel().y,i=r-n,a=.4/Math.max(this.speed,8)+.1*Math.abs(n);if(Math.sign(i)===Math.sign(r)&&Math.abs(i)>a){let t=Math.min((Math.abs(i)-a)*rn*Math.max(1,this.speed/20)*e,.08)*this.surfaceGrip,n=-this.spec.axleRear,r=Math.sign(i)*t*this.spec.inertia[1]/n,o=new L(1,0,0).applyQuaternion(this.curRot),s=new L(0,0,this.spec.axleRear).applyQuaternion(this.curRot).add(this.curPos);this.body.applyImpulseAtPoint({x:o.x*r,y:0,z:o.z*r},{x:s.x,y:s.y,z:s.z},!0)}}if(!this.flightMode){this.ctrl.updateVehicle(e,void 0,void 0,e=>!this.isChassisCollider(e));if(o){let t=!s&&this.gear!==0&&!this.handbrake,n=(this.throttle>.5&&!this.handbrake?0:b*Bt/e)+(this.handbrake?cn/e*1.5:0);this.rearTyres(e,t?_*this.spec.wheelRadius:0,t,n)}}if(!this.flightMode&&t.ascend&&t.throttle>.4&&Math.abs(this.speed)>5){this.toggleFlight()}if(this.flightMode){let dt=e,pos=this.body.translation(),curLin=this.body.linvel();if(this.flightYaw===void 0){let rot=this.body.rotation();this.flightYaw=new h().setFromQuaternion(new A(rot.x,rot.y,rot.z,rot.w),'YXZ').y}let yawRate=-t.steer*2.8;this.flightYaw+=yawRate*dt;this.flightRoll=(this.flightRoll||0)+(t.steer*.48-(this.flightRoll||0))*Math.min(1,dt*7);let desPitch=(t.ascend?.32:0)-(t.descend?.26:0)+(t.throttle>0?.08:0);this.flightPitch=(this.flightPitch||0)+(desPitch-(this.flightPitch||0))*Math.min(1,dt*6);let newQuat=new A().setFromEuler(new h(this.flightPitch,this.flightYaw,this.flightRoll,'YXZ'));this.body.setRotation({x:newQuat.x,y:newQuat.y,z:newQuat.z,w:newQuat.w},!0);this.body.setAngvel({x:0,y:0,z:0},!0);let flyDir=new L(0,0,1).applyQuaternion(newQuat);let maxSpd=this.spec.id==='f1'?320:(this.spec.id==='bmw'?(this.turbo?85:65):52);let targetSpd=0;if(t.throttle>0)targetSpd=this.spec.id==='f1'?Math.max(280,t.throttle*maxSpd):t.throttle*maxSpd;else if(t.brake>0)targetSpd=-t.brake*30;else if(t.ascend)targetSpd=18;else targetSpd=10;let targetVy=0;if(t.ascend)targetVy=32;else if(t.descend)targetVy=-24;else targetVy=flyDir.y*targetSpd+Math.sin(performance.now()*.0035)*.4;if(pos.y<.75&&targetVy<0)targetVy=0;let newVy=curLin.y+(targetVy-curLin.y)*Math.min(1,dt*8);this.body.setLinvel({x:flyDir.x*targetSpd,y:newVy,z:flyDir.z*targetSpd},!0);this.rpm=7000+t.throttle*1500;this.speed=Math.hypot(flyDir.x*targetSpd,flyDir.z*targetSpd)}}rearTyres(e,t,r,i){let a=this.spec,o=a.wheelRadius,s=this.gear===-1?a.reverse:this.gear===0?0:a.gears[this.gear-1],c=At+(r?jt*(s*a.final)**2:0),l=this.body.linvel(),u=a.grip*n.lerp(Rt,zt,H(14,25,Math.hypot(l.x,l.z)))*this.gripMul*this.surfaceGrip,d=this.body.worldCom(),f=this.body.rotation(),p=new L(0,0,1).applyQuaternion(new A(f.x,f.y,f.z,f.w)),m=new L,h=t*e,g=0,_=0,v=0,y=0,b=[];for(let t of[2,3]){if(this.rearSlip[t-2]=0,!this.ctrl.wheelIsInContact(t))continue;let n=Math.max(0,this.ctrl.wheelSuspensionForce(t)??0),r=this.ctrl.wheelContactPoint(t),i=this.ctrl.wheelContactNormal(t);if(!r||!i||n<=0)continue;m.set(i.x,i.y,i.z);let s=p.clone().addScaledVector(m,-p.dot(m)).normalize(),l=new L().crossVectors(m,s),f=this.body.velocityAtPoint(r),x=f.x*s.x+f.y*s.y+f.z*s.z,S=f.x*l.x+f.y*l.y+f.z*l.z,C=this.axleW*o-x;v+=x;let w=Math.max(Math.abs(x),It),ee=C/w/Pt,te=S/w/Ft,T=Math.hypot(ee,te);if(this.rearSlip[t-2]=Math.hypot(C,S),g+=this.rearSlip[t-2],y+=Math.abs(te),_++,T<1e-6)continue;let ne=T<=1?T*(2-T):1-Lt*H(1,3.5,T),re=u*n*ne,E=ee/T*re*e,D=-re*(te/T)*e,O=r.x-d.x,k=r.y-d.y,ie=r.z-d.z,A=O*s.x+k*s.y+ie*s.z,j=.5*Math.abs(S)/(1/a.mass+A*A/a.inertia[1]);Math.abs(D)>j&&(D=Math.sign(D)*j);let M=.5*Math.abs(C)/(1/a.mass+o*o/c);Math.abs(E)>M&&(E=Math.sign(E)*M);let N=(O*m.x+k*m.y+ie*m.z)*.30000000000000004;b.push({jx:E,jy:D,f:s,a:l,cp:{x:r.x,y:r.y,z:r.z},side:{x:r.x-m.x*N,y:r.y-m.y*N,z:r.z-m.z*N}}),h-=E*o}for(let{jx:e,jy:t,f:n,a:r,cp:i,side:a}of b)this.body.applyImpulseAtPoint({x:n.x*e,y:n.y*e,z:n.z*e},i,!0),this.body.applyImpulseAtPoint({x:r.x*t,y:r.y*t,z:r.z*t},a,!0);this.axleW+=h/c;let x=this.body.linvel(),S=this.body.angvel(),C=Math.hypot(x.x,x.z),w=C>2?Math.acos(mn((x.x*p.x+x.z*p.z)/(C*Math.hypot(p.x,p.z)),-1,1)):0;this.slideRate+=((w-this.prevSlide)/e-this.slideRate)*Math.min(1,e*15),this.prevSlide=w;let ee=w+Math.max(0,this.slideRate)*Jt;if(_&&t>0&&C>3){let e=v/_,t=w<.14&&Math.abs(this.steer)<.1,r;if(this.drift>0){let i=Zt;if(!t){let e=Math.abs(this.steer)>.2&&Math.sign(this.steer)===Math.sign(S.y),t=Math.abs(this.steer)>.2&&!e,r=n.lerp(Ht,Vt,H(3,8,C))*(1-.7*H(16,26,C)),a=e?r:t?0:.18,o=n.lerp(Wt,Kt,H(12,25,C));i=n.lerp(o,Gt,H(-.3,1,(ee-a)/Ut))}r=i*Math.max(Math.abs(e),qt)}else{let i=y/_;r=Math.min(Math.sqrt(Math.max(0,tn*tn-i*i)),n.lerp(tn,nn,H(.05,.3,i)))*Pt*Math.max(Math.abs(e),It),t&&(r=Math.max(r,Zt*Math.max(Math.abs(e),qt)*(1-H(8,16,C))))}let i=(e+r)/o;this.axleW>i&&(this.axleW=i)}let te=(i*2*o+12)*e/c;this.axleW=Math.abs(this.axleW)<=te?0:this.axleW-Math.sign(this.axleW)*te,this.axleAngle+=this.axleW*e,this.sliding=H(2.5,6,_?g/_:0)}get rearSurface(){return this.spec.drive===`rwd`?this.axleW*this.spec.wheelRadius:this.speed}afterStep(e){this.syncFromBody();let t=this.body.linvel(),n=new L(t.x,t.y,t.z),r=n.clone().sub(this.lastVel).divideScalar(e);this.lastVel.copy(n);let i=this.curRot.clone().invert();r.applyQuaternion(i),this.accel.lerp(r,Math.min(1,e*8)),this.odometer+=n.length()*e;let a=this.body.angvel(),o=new L(a.x,a.y,a.z);if(!this.flightMode&&this.uprightness>.7&&(this.ctrl.wheelIsInContact(2)||this.ctrl.wheelIsInContact(3))){let lv=o.clone().applyQuaternion(i),fDir=new L(0,0,1).applyQuaternion(this.curRot);lv.x*=.5;lv.z*=.85;if(fDir.y>.015)lv.x+=fDir.y*6;let wv=lv.applyQuaternion(this.curRot);this.body.setAngvel({x:wv.x,y:wv.y,z:wv.z},!0);o.copy(wv);}for(let e=0;e<4;e++){this.wheelContact[e]=this.ctrl.wheelIsInContact(e);let t=this.ctrl.wheelContactPoint(e);if(t&&this.wheelPoints[e].set(t.x,t.y,t.z),!this.wheelContact[e]){this.wheelSlip[e]=0;continue}let r=this.wheelPoints[e].clone().sub(this.curPos),i=n.clone().add(o.clone().cross(r)),a=e<2?this.steerAngle:0,s=new L(Math.cos(a),0,-Math.sin(a)).applyQuaternion(this.curRot),c=Math.abs(i.dot(s));if(this.spec.drive===`rwd`&&e>=2){this.wheelSlip[e]=this.rearSlip[e-2];continue}this.driven(e)&&this.burnout&&(c=Math.max(c,3+this.throttle*4)),this.driven(e)&&this.launch>0&&(c=Math.max(c,2.4+3*(this.launch/this.launchMax))),this.driven(e)&&this.sliding>.2&&(c=Math.max(c,2.4+4*this.sliding)),e>=2&&this.handbrake&&Math.abs(this.speed)>4&&(c=Math.max(c,2.4+Math.min(3,Math.abs(this.speed)/6))),this.wheelSlip[e]=c}}syncFromBody(){let e=this.body.translation(),t=this.body.rotation();this.curPos.set(e.x,e.y,e.z),this.curRot.set(t.x,t.y,t.z,t.w)}updateVisual(e,t,n){this.visualPos.lerpVectors(this.prevPos,this.curPos,e),this.visualRot.slerpQuaternions(this.prevRot,this.curRot,e);let r=this.model.root;r.quaternion.copy(this.visualRot),r.position.copy(this.visualPos).add(new L(0,-.55,0).applyQuaternion(this.visualRot));for(let e=0;e<4;e++){let n=this.model.wheels[e],r=this.ctrl.wheelSuspensionLength(e)??Et;n.steer.position.y=Tt-r,n.steer.rotation.y=this.ctrl.wheelSteering(e)??0;let i=this.ctrl.wheelRotation(e),a=typeof i==`number`&&Number.isFinite(i)?i:0;if(Number.isFinite(this.spinOffset[e])||(this.spinOffset[e]=0),this.spec.drive===`rwd`&&e>=2){n.spin.rotation.x=this.axleAngle;continue}e>=2&&this.handbrake?this.spinOffset[e]=n.spin.rotation.x-a:this.driven(e)&&this.burnout?this.spinOffset[e]+=t*(20+this.rpm/80):this.driven(e)&&this.launch>0?this.spinOffset[e]+=t*45*(this.launch/this.launchMax):this.driven(e)&&this.sliding>.2&&(this.spinOffset[e]+=t*35*this.sliding),n.spin.rotation.x=a+this.spinOffset[e]}this.model.steeringWheel.rotation.z=-mn(this.steerAngle/on,-1.5,1.5)*kt;if(this.spec.id===`bmw`){let tm=document.getElementById(`flight-telemetry`);if(tm){if(this.flightMode){let alt=Math.max(0,Math.round(this.curPos.y-.7)),kmh=Math.round(this.speed*3.6);tm.textContent=`BALANDLIK: ${alt} m · ${kmh} KM/S · 🚀 UCHMOQDA`}else{tm.textContent=`UCHISHGA TAYYOR · [Y] BOSING`}}if(this.flightMode){for(let e=0;e<4;e++){let w=this.model.wheels[e];if(w)w.steer.rotation.z=(e%2===0?-1:1)*.45}}}let i=Math.floor(n*2.6)%2==0;return{indL:(this.indicator===1||this.hazard)&&i,indR:(this.indicator===-1||this.hazard)&&i}}reset(e,t,n){let r=new A().setFromAxisAngle(new L(0,1,0),n);this.body.setTranslation({x:e,y:.8500000000000001,z:t},!0),this.body.setRotation({x:r.x,y:r.y,z:r.z,w:r.w},!0),this.body.setLinvel({x:0,y:0,z:0},!0),this.body.setAngvel({x:0,y:0,z:0},!0),this.syncFromBody(),this.prevPos.copy(this.curPos),this.prevRot.copy(this.curRot),this.gear=1,this.rpm=this.spec.idle,this.boost=0,this.axleW=0,this.drift=0}get position(){return this.visualPos}get quaternion(){return this.visualRot}get forward(){return new L(0,0,1).applyQuaternion(this.visualRot)}exhaustWorld(){return this.model.exhaustTips[0].clone().applyMatrix4(this.model.root.matrixWorld)}},gn={MAX_BOOST:Ot},_n=new A,vn=new h(0,0,0,`YXZ`),yn=class{renderer;scene;views;overlay=new re;ortho=new u(0,1,1,0,-1,1);specId=``;constructor(e,t){this.renderer=e,this.scene=t;let n=(e,t)=>{let n=new I(4,4,{type:g});n.texture.repeat.x=-1,n.texture.offset.x=1;let r=new x(new w(1,1),new C({map:n.texture,depthTest:!1}));return r.visible=!1,this.overlay.add(r),{el:document.getElementById(e),cam:new ee(t,2,.05,900),rt:n,quad:r,mount:new L,yaw:0,pitch:0}};this.views=[n(`mirror-l`,34),n(`mirror-r`,34),n(`rearcam`,100)]}fit(e){let t=e.spec;this.specId=t.id;let[n,,r]=t.colliders[0].half,i=t.colliders[0].at[2],[a,o,s]=this.views,c=t.driverEye.y-Tt-.12,l=t.driverEye.z+.5;a.mount.set(n+.14,c,l),a.yaw=-.24,o.mount.set(-n-.14,c,l),o.yaw=.32,a.pitch=o.pitch=.04,s.mount.set(0,t.plates.rear-Tt+.12,i-r-.08),s.yaw=0,s.pitch=.5}render(e,t,n){e.spec.id!==this.specId&&this.fit(e);let r=[t,t,n],i=!1;for(let e=0;e<this.views.length;e++)this.views[e].el.hidden=!r[e],this.views[e].quad.visible=!1,i||=r[e];if(!i)return;let a=this.renderer,o=innerWidth,s=innerHeight,c=Math.min(a.getPixelRatio(),1.25),l=a.shadowMap.autoUpdate;a.shadowMap.autoUpdate=!1;for(let t=0;t<this.views.length;t++){let n=this.views[t];if(!r[t])continue;let i=n.el.getBoundingClientRect();if(i.width<2||i.height<2)continue;let o=Math.round(i.width*c),l=Math.round(i.height*c);(n.rt.width!==o||n.rt.height!==l)&&n.rt.setSize(o,l),n.cam.aspect=i.width/i.height,n.cam.updateProjectionMatrix(),n.cam.position.copy(n.mount).applyQuaternion(e.quaternion).add(e.position),vn.set(-n.pitch,n.yaw,0),n.cam.quaternion.copy(e.quaternion).multiply(_n.setFromEuler(vn)),a.setRenderTarget(n.rt),a.render(this.scene,n.cam),n.quad.visible=!0,n.quad.position.set(i.left+i.width/2,s-i.top-i.height/2,0),n.quad.scale.set(i.width,i.height,1)}a.shadowMap.autoUpdate=l,a.setRenderTarget(null),this.ortho.right=o,this.ortho.top=s,this.ortho.updateProjectionMatrix();let u=a.autoClear;a.autoClear=!1,a.render(this.overlay,this.ortho),a.autoClear=u}},bn=new L,xn=new L,U=class{pos=[];nor=[];uv=[];col=[];idx=[];matrix=new c;normalMatrix=new S;color=new y(1,1,1);setTransform(e,t,n,r){this.matrix.makeRotationY(r).setPosition(e,t,n),this.normalMatrix.getNormalMatrix(this.matrix)}resetTransform(){this.matrix.identity(),this.normalMatrix.identity()}vertex(e,t,n,r){return bn.set(e.x,e.y,e.z).applyMatrix4(this.matrix),xn.set(t.x,t.y,t.z).applyMatrix3(this.normalMatrix).normalize(),this.pos.push(bn.x,bn.y,bn.z),this.nor.push(xn.x,xn.y,xn.z),this.uv.push(n,r),this.col.push(this.color.r,this.color.g,this.color.b),this.pos.length/3-1}quad(e,t,n,r,i=[0,0,1,1]){let a=new L(t.x-e.x,t.y-e.y,t.z-e.z),o=new L(r.x-e.x,r.y-e.y,r.z-e.z),s=a.cross(o).normalize(),[c,l,u,d]=i,f=this.vertex(e,s,c,l),p=this.vertex(t,s,u,l),m=this.vertex(n,s,u,d),h=this.vertex(r,s,c,d);this.idx.push(f,p,m,f,m,h)}quadUV(e,t,n,r,i){let a=new L(t.x-e.x,t.y-e.y,t.z-e.z),o=new L(r.x-e.x,r.y-e.y,r.z-e.z),s=a.cross(o).normalize();s.lengthSq()===0&&s.set(0,1,0);let c=this.vertex(e,s,i[0],i[1]),l=this.vertex(t,s,i[2],i[3]),u=this.vertex(n,s,i[4],i[5]),d=this.vertex(r,s,i[6],i[7]);this.idx.push(c,l,u,c,u,d)}tri(e,t,n,r){let i=new L(t.x-e.x,t.y-e.y,t.z-e.z),a=new L(n.x-e.x,n.y-e.y,n.z-e.z),o=i.cross(a).normalize(),s=this.vertex(e,o,r[0],r[1]),c=this.vertex(t,o,r[2],r[3]),l=this.vertex(n,o,r[4],r[5]);this.idx.push(s,c,l)}box(e,t,n,r,i,a,o={}){let{uRepeat:s=1,vRepeat:c=1,top:l=!0,bottom:u=!1,sides:d=!0,capUV:f=[0,0,1,1]}=o,p=e-r/2,m=e+r/2,h=n-a/2,g=n+a/2,_=t+i,v=i/c;d&&(this.quad({x:p,y:t,z:g},{x:m,y:t,z:g},{x:m,y:_,z:g},{x:p,y:_,z:g},[0,0,r/s,v]),this.quad({x:m,y:t,z:h},{x:p,y:t,z:h},{x:p,y:_,z:h},{x:m,y:_,z:h},[0,0,r/s,v]),this.quad({x:m,y:t,z:g},{x:m,y:t,z:h},{x:m,y:_,z:h},{x:m,y:_,z:g},[0,0,a/s,v]),this.quad({x:p,y:t,z:h},{x:p,y:t,z:g},{x:p,y:_,z:g},{x:p,y:_,z:h},[0,0,a/s,v])),l&&this.quad({x:p,y:_,z:g},{x:m,y:_,z:g},{x:m,y:_,z:h},{x:p,y:_,z:h},f),u&&this.quad({x:p,y:t,z:h},{x:m,y:t,z:h},{x:m,y:t,z:g},{x:p,y:t,z:g},f)}geometry(e){let t=e.getAttribute(`position`),n=e.getAttribute(`normal`),r=e.getAttribute(`uv`),i=this.pos.length/3;for(let e=0;e<t.count;e++)this.vertex({x:t.getX(e),y:t.getY(e),z:t.getZ(e)},{x:n.getX(e),y:n.getY(e),z:n.getZ(e)},r?r.getX(e):0,r?r.getY(e):0);let a=e.getIndex();if(a)for(let e=0;e<a.count;e++)this.idx.push(i+a.getX(e));else for(let e=0;e<t.count;e++)this.idx.push(i+e)}get empty(){return this.idx.length===0}build(){let e=new T;return e.setAttribute(`position`,new t(this.pos,3)),e.setAttribute(`normal`,new t(this.nor,3)),e.setAttribute(`uv`,new t(this.uv,2)),e.setAttribute(`color`,new t(this.col,3)),e.setIndex(this.idx),e.computeBoundingSphere(),e}};function Sn(e){return()=>{e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}var W=Sn(1234),Cn=8;function wn(e){Cn=Math.min(16,e)}function Tn(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,{c:n,x:n.getContext(`2d`)}}function G(e,t=!0,n=!0){let r=new we(e);return t&&(r.colorSpace=P),n&&(r.wrapS=r.wrapT=fe),r.anisotropy=Cn,r}function En(e,t,n,r,i,a=!0){let o=e.getImageData(0,0,t,n),s=o.data;for(let e=0;e<s.length;e+=4){let t=(W()-.5)*i;W()<.04&&(t+=i*.9),s[e]=r[0]+t,s[e+1]=r[1]+t,s[e+2]=r[2]+t*1.05,s[e+3]=255}if(e.putImageData(o,0,0),a)for(let r=0;r<t*n/1400;r++){let r=3+W()*12;e.fillStyle=`rgba(${W()>.5?`0,0,0`:`255,255,255`},${.012+W()*.02})`,e.beginPath(),e.ellipse(W()*t,W()*n,r,r*(.4+W()),W()*Math.PI,0,Math.PI*2),e.fill()}}var Dn=24;function On(e){let t=Math.ceil(e.width*Dn),{c:n,x:r}=Tn(t,288);En(r,t,288,[50,52,56],16,!1);let i=e=>e*Dn,a=e.width/2,o=[];for(let t=0;t<e.lanes;t++)if(e.oneway)o.push(-a+.5+e.laneWidth*(t+.5));else{let n=e.median/2+e.laneWidth*(t+.5);o.push(n,-n)}for(let e of o)for(let t of[-.8,.8]){let n=r.createLinearGradient(i(a+e+t-.5),0,i(a+e+t+.5),0);n.addColorStop(0,`rgba(0,0,0,0)`),n.addColorStop(.5,`rgba(10,10,12,0.22)`),n.addColorStop(1,`rgba(0,0,0,0)`),r.fillStyle=n,r.fillRect(i(a+e+t-.5),0,i(1),288)}let s=(e,t,n)=>{r.fillStyle=`rgba(205,205,198,0.9)`;let o=i(a+e-t/2);n?r.fillRect(o,0,i(t),i(3)):r.fillRect(o,0,i(t),288)};if(s(-a+.35,.15,!1),s(a-.35,.15,!1),e.oneway)for(let t=1;t<e.lanes;t++)s(-a+.5+e.laneWidth*t,.13,!0);else{e.barrier?(r.fillStyle=`#6d6b66`,r.fillRect(i(a-e.median/2),0,i(e.median),288),s(-e.median/2-.1,.15,!1),s(e.median/2+.1,.15,!1)):e.median>.5?(s(-e.median/2+.1,.13,!1),s(e.median/2-.1,.13,!1)):s(0,.13,!1);for(let t=1;t<e.lanes;t++){let n=e.median/2+e.laneWidth*t;s(n,.13,!0),s(-n,.13,!0)}}for(let e=0;e<400;e++)r.fillStyle=`rgba(58,60,64,${.3+W()*.5})`,r.fillRect(W()*t,W()*288,1+W()*3,1+W()*3);let c=G(n);return c.wrapS=Ee,c}function kn(){let{c:e,x:t}=Tn(256,256);return En(t,256,256,[50,52,56],16,!1),G(e)}function An(){let{c:e,x:t}=Tn(256,256);En(t,256,256,[170,165,155],22),t.strokeStyle=`rgba(80,75,70,0.45)`,t.lineWidth=2;for(let e=0;e<=256;e+=32)t.beginPath(),t.moveTo(e,0),t.lineTo(e,256),t.moveTo(0,e),t.lineTo(256,e),t.stroke();for(let e=0;e<30;e++)t.fillStyle=`rgba(${W()>.5?`120,110,100`:`200,195,185`},0.25)`,t.fillRect(Math.floor(W()*8)*32,Math.floor(W()*8)*32,32,32);return G(e)}function jn(){let{c:e,x:t}=Tn(256,256);En(t,256,256,[104,118,70],34);for(let e=0;e<120;e++)t.fillStyle=`rgba(${W()>.5?`150,135,90`:`70,100,50`},${.15+W()*.2})`,t.beginPath(),t.arc(W()*256,W()*256,4+W()*20,0,Math.PI*2),t.fill();return G(e)}function Mn(){let{c:e,x:t}=Tn(256,64);t.clearRect(0,0,256,64);for(let e=0;e<8;e++)t.fillStyle=`rgba(236,236,228,0.9)`,t.fillRect(e*32+4,0,18,64);for(let e=0;e<300;e++)t.clearRect(W()*256,W()*64,2,2);let n=G(e);return n.wrapT=Ee,n}function Nn(e=`rgba(255,214,150,0.9)`){let{c:t,x:n}=Tn(128,128),r=n.createRadialGradient(64,64,0,64,64,64);return r.addColorStop(0,e),r.addColorStop(.45,e.replace(/[\d.]+\)$/,`0.35)`)),r.addColorStop(1,`rgba(0,0,0,0)`),n.fillStyle=r,n.fillRect(0,0,128,128),G(t,!0,!1)}function Pn(){let{c:e,x:t}=Tn(512,512),n=Tn(512,512);En(t,512,512,[228,224,214],14),n.x.fillStyle=`#000`,n.x.fillRect(0,0,512,512),t.strokeStyle=`rgba(120,115,105,0.35)`,t.lineWidth=2;for(let e=0;e<=4;e++)t.beginPath(),t.moveTo(0,e*128),t.lineTo(512,e*128),t.stroke(),t.beginPath(),t.moveTo(e*128,0),t.lineTo(e*128,512),t.stroke();for(let e=0;e<4;e++)for(let r=0;r<4;r++){let i=r===1||r===2,a=r*128+28.16,o=e*128+25.6,s=71.68,c=70.4;t.fillStyle=`#e8e6e0`,t.fillRect(a-4,o-4,79.68,78.4),t.fillStyle=`#2a3440`,t.fillRect(a,o,s,c);let l=t.createLinearGradient(a,o,a+s,o+c);if(l.addColorStop(0,`rgba(140,170,200,0.55)`),l.addColorStop(1,`rgba(40,55,70,0.2)`),t.fillStyle=l,t.fillRect(a,o,s,c),t.fillStyle=`#d8d6d0`,t.fillRect(a+s/2-2,o,4,c),t.fillRect(a,o+c*.35,s,3),W()>.55&&(t.fillStyle=`rgba(${200+W()*50},${150+W()*80},${120+W()*60},0.55)`,t.fillRect(a+2,o+2,s*(.2+W()*.25),66.4)),W()>.42){let e=W()>.25;n.x.fillStyle=e?`rgb(255,${190+W()*40},${120+W()*50})`:`rgb(190,215,255)`,n.x.globalAlpha=.55+W()*.45,n.x.fillRect(a,o,s,c),n.x.globalAlpha=1}if(i){let n=e*128+79.36;t.fillStyle=`rgba(0,0,0,0.18)`,t.fillRect(r*128+6,n+38.4,116,6),t.fillStyle=e%2?`#cfc6b4`:`#bfb7a6`,t.fillRect(r*128+6,n,116,38.4),t.strokeStyle=`rgba(90,85,80,0.5)`,t.strokeRect(r*128+6,n,116,38.4),W()>.6&&(t.fillStyle=`#f2f2f2`,t.beginPath(),t.ellipse(r*128+102.4,n-8,9,9,0,0,Math.PI*2),t.fill())}}return{map:G(e),emissive:G(n.c)}}function Fn(){let{c:e,x:t}=Tn(512,512),n=Tn(512,512),r=t.createLinearGradient(0,0,512,512);r.addColorStop(0,`#5f7f95`),r.addColorStop(1,`#3d5468`),t.fillStyle=r,t.fillRect(0,0,512,512),n.x.fillStyle=`#000`,n.x.fillRect(0,0,512,512);let i=512/6,a=512/3;for(let e=0;e<3;e++){let r=W()>.35;for(let o=0;o<6;o++)t.fillStyle=`rgba(${150+W()*40},${180+W()*30},${200+W()*30},${.08+W()*.12})`,t.fillRect(o*i+3,e*a+3,79.33333333333333,164.66666666666666),r&&W()>.15&&(n.x.fillStyle=`rgba(${215+W()*40},${225+W()*30},255,${.55+W()*.4})`,n.x.fillRect(o*i+3,e*a+a*.12,79.33333333333333,a*.76));t.fillStyle=`#2a3036`,t.fillRect(0,e*a+a-10,512,10)}t.fillStyle=`#c7ced4`;for(let e=0;e<=6;e++)t.fillRect(e*i-2,0,4,512);return{map:G(e),emissive:G(n.c)}}function In(){let{c:e,x:t}=Tn(256,256);return En(t,256,256,[222,210,186],20),G(e)}function Ln(){let{c:e,x:t}=Tn(384,256),n=Tn(384,256);En(t,384,256,[210,205,196],12),n.x.fillStyle=`#000`,n.x.fillRect(0,0,384,256),t.fillStyle=`#3a3f45`,t.fillRect(20,60,344,150),t.fillStyle=`rgba(160,190,210,0.35)`,t.fillRect(26,66,332,138),t.fillStyle=`#6c737a`;for(let e=1;e<4;e++)t.fillRect(20+86*e-2,60,4,150);return n.x.fillStyle=`rgba(255,236,200,0.9)`,n.x.fillRect(26,66,332,138),{map:G(e),emissive:G(n.c)}}var Rn=[`DORIXONA`,`OZIQ-OVQAT`,`NON`,`KAFE`,`TELEFONLAR`,`GUL DO‘KONI`,`MEBEL`,`OSHXONA`,`SAVDO MARKAZI`,`MAGAZIN 24/7`,`SARTAROSHXONA`,`KITOBLAR`,`BANK`,`SHASHLIK`,`OPTIKA`,`KIYIMLAR`];function zn(){let{c:e,x:t}=Tn(512,64*Rn.length),n=[`#ff3b5c`,`#29d3ff`,`#ffd23f`,`#4dff8a`,`#ff8a3d`,`#c77dff`];return Rn.forEach((e,r)=>{let i=r*64;t.fillStyle=`#121418`,t.fillRect(0,i+2,512,60);let a=n[r%n.length];t.font=`bold 40px "Inter", system-ui, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.shadowColor=a,t.shadowBlur=14,t.fillStyle=a,t.fillText(e,256,i+34,482),t.shadowBlur=0,t.fillStyle=`#fff`,t.globalAlpha=.85,t.fillText(e,256,i+34,482),t.globalAlpha=1}),{map:G(e,!0,!1),count:Rn.length}}function Bn(){let{c:e,x:t}=Tn(128,128);return En(t,128,128,[88,88,90],30),G(e)}function Vn(e,t){return Tn(e,t)}var Hn=(e,t,n,r,i=!1,a=!1)=>({key:e,lanes:t,laneWidth:n,median:r,oneway:i,barrier:a,width:t*n*(i?1:2)+r+1}),Un={highway:Hn(`highway`,3,3.6,2.4,!1,!0),avenue:Hn(`avenue`,3,3.5,1),street:Hn(`street`,2,3.4,.3),lane:Hn(`lane`,1,3.2,.2),ring:Hn(`ring`,3,3.6,0,!0)},Wn=4.5;function Gn(e,t,n,r=96){return Array.from({length:r},(i,a)=>{let o=a/r*Math.PI*2;return[e+Math.cos(o)*n,t+Math.sin(o)*n]})}function Kn(e,t){let n=[],r=e-t,i=[[r,r,0],[-r,r,Math.PI/2],[-r,-r,Math.PI],[r,-r,Math.PI*1.5]];for(let[e,r,a]of i)for(let i=0;i<=16;i++){let o=a+i/16*(Math.PI/2);n.push([e+Math.cos(o)*t,r+Math.sin(o)*t])}return n}var qn=42.43,Jn=[{name:`Mustaqillik maydoni halqasi`,kind:`ring`,pts:Gn(0,0,60),closed:!0},{name:`Katta halqa yo‘li`,kind:`highway`,pts:Kn(600,140),closed:!0},{name:`Amir Temur shoh ko‘chasi`,kind:`avenue`,pts:[[0,-60],[0,-600]]},{name:`Bunyodkor shoh ko‘chasi`,kind:`avenue`,pts:[[0,60],[0,600]]},{name:`Mirzo Ulug‘bek shoh ko‘chasi`,kind:`avenue`,pts:[[60,0],[600,0]]},{name:`Navoiy shoh ko‘chasi`,kind:`avenue`,pts:[[-60,0],[-600,0]]},{name:`Shahrisabz ko‘chasi`,kind:`street`,pts:[[qn,-42.43],[559,-559]]},{name:`Qatortol ko‘chasi`,kind:`street`,pts:[[-42.43,qn],[-559,559]]},{name:`Yunusobod ko‘chasi`,kind:`street`,pts:[[-600,-430],[-200,-440],[200,-425],[600,-430]],smooth:!0},{name:`Osiyo ko‘chasi`,kind:`street`,pts:[[-600,-260],[-300,-270],[0,-260]],smooth:!0},{name:`Afrosiyob ko‘chasi`,kind:`street`,pts:[[-600,-140],[-300,-150],[0,-140],[300,-135],[600,-140]],smooth:!0},{name:`Furqat ko‘chasi`,kind:`street`,pts:[[-600,150],[-300,140],[0,150],[300,160],[600,150]],smooth:!0},{name:`Anhor bo‘yi`,kind:`street`,pts:[[-600,250],[-420,300],[-200,330],[0,285],[200,310],[400,360],[600,320]],smooth:!0},{name:`Chilonzor ko‘chasi`,kind:`street`,pts:[[-600,440],[-200,450],[0,440],[600,445]],smooth:!0},{name:`Labzak ko‘chasi`,kind:`street`,pts:[[-440,-600],[-455,-300],[-440,0],[-450,300],[-440,600]],smooth:!0},{name:`Beruniy ko‘chasi`,kind:`street`,pts:[[-280,-600],[-300,-300],[-270,0],[-290,300],[-280,600]],smooth:!0},{name:`Sebzor ko‘chasi`,kind:`street`,pts:[[-150,-600],[-140,-300],[-150,0],[-150,440]],smooth:!0},{name:`Bodomzor ko‘chasi`,kind:`street`,pts:[[160,-600],[150,-300],[160,0],[150,300],[160,600]],smooth:!0},{name:`Minor ko‘chasi`,kind:`street`,pts:[[300,-600],[310,-300],[300,0],[300,600]],smooth:!0},{name:`Qoraqamish ko‘chasi`,kind:`street`,pts:[[450,-600],[440,-300],[455,0],[445,300],[450,600]],smooth:!0},{name:`Gulzor tor ko‘chasi`,kind:`lane`,pts:[[160,210],[300,205]]},{name:`Bog‘ishamol tor ko‘chasi`,kind:`lane`,pts:[[300,205],[450,215]]},{name:`Uzumzor tor ko‘chasi`,kind:`lane`,pts:[[230,150],[232,300]]},{name:`Olmazor tor ko‘chasi`,kind:`lane`,pts:[[380,150],[378,330]]},{name:`Ko‘kcha tor ko‘chasi`,kind:`lane`,pts:[[-600,360],[-280,380]]},{name:`Darxon tor ko‘chasi`,kind:`lane`,pts:[[-360,300],[-365,445]]},{name:`Shayxontohur tor ko‘chasi`,kind:`lane`,pts:[[-440,-360],[-150,-350]]},{name:`Eski shahar tor ko‘chasi`,kind:`lane`,pts:[[-360,-430],[-370,-150]]}];function Yn(e){let t=e.pts.map(([e,t])=>new M(e,t));if(e.closed){let e=[];for(let n=0;n<t.length;n++){let r=t[n],i=t[(n+1)%t.length],a=Math.max(1,Math.ceil(r.distanceTo(i)/4));for(let t=0;t<a;t++)e.push(r.clone().lerp(i,t/a))}return e}if(e.smooth&&t.length>2){let e=new De(t.map(e=>new L(e.x,0,e.y)),!1,`centripetal`),n=Math.ceil(e.getLength()/4);return e.getSpacedPoints(n).map(e=>new M(e.x,e.z))}let n=[];for(let e=0;e<t.length-1;e++){let r=t[e],i=t[e+1],a=Math.max(1,Math.ceil(r.distanceTo(i)/4));for(let e=0;e<a;e++)n.push(r.clone().lerp(i,e/a))}return n.push(t[t.length-1].clone()),n}function Xn(e){let t=e.pts.length;e.s=[0];for(let n=1;n<t;n++)e.s.push(e.s[n-1]+e.pts[n].distanceTo(e.pts[n-1]));e.length=e.s[t-1]+(e.closed?e.pts[t-1].distanceTo(e.pts[0]):0),e.tan=e.pts.map((n,r)=>{let i=e.pts[e.closed?(r-1+t)%t:Math.max(0,r-1)];return e.pts[e.closed?(r+1)%t:Math.min(t-1,r+1)].clone().sub(i).normalize()})}function Zn(e,t,n,r){let i=t.clone().sub(e),a=r.clone().sub(n),o=i.x*a.y-i.y*a.x;if(Math.abs(o)<1e-9)return null;let s=((n.x-e.x)*a.y-(n.y-e.y)*a.x)/o,c=((n.x-e.x)*i.y-(n.y-e.y)*i.x)/o;return s<0||s>1||c<0||c>1?null:{t:s,u:c,p:e.clone().add(i.multiplyScalar(s))}}var Qn=32;function $n(){let e=Jn.map((e,t)=>{let n={id:t,name:e.name,kind:e.kind,spec:Un[e.kind],closed:!!e.closed,pts:Yn(e),tan:[],s:[],length:0};return Xn(n),n}),t=new Map,n=(e,t)=>`${e},${t}`;for(let r of e){let e=r.pts.length,i=r.closed?e:e-1;for(let a=0;a<i;a++){let i=r.pts[a],o=r.pts[(a+1)%e],s=r.spec.width/2+Wn+10,c=Math.floor((Math.min(i.x,o.x)-s)/Qn),l=Math.floor((Math.max(i.x,o.x)+s)/Qn),u=Math.floor((Math.min(i.y,o.y)-s)/Qn),d=Math.floor((Math.max(i.y,o.y)+s)/Qn);for(let e=c;e<=l;e++)for(let i=u;i<=d;i++){let o=n(e,i),s=t.get(o);s||t.set(o,s=[]),s.push([r,a])}}}let r=new M,i=(e,i)=>{let a=t.get(n(Math.floor(e/Qn),Math.floor(i/Qn)));if(!a)return null;let o=null;for(let[t,n]of a){let a=t.pts[n],s=t.pts[(n+1)%t.pts.length],c=s.x-a.x,l=s.y-a.y,u=c*c+l*l||1,d=Math.max(0,Math.min(1,((e-a.x)*c+(i-a.y)*l)/u));r.set(a.x+c*d,a.y+l*d);let f=Math.hypot(e-r.x,i-r.y),p=f-t.spec.width/2;(!o||p<o.dist-o.road.spec.width/2)&&(o={road:t,dist:f,s:t.s[n]+Math.sqrt(u)*d,i:n})}return o},a=(e,t)=>{let n=i(e,t);return n?n.dist-n.road.spec.width/2:999},o=[],s=(e,t)=>o.push({p:e,entries:t});for(let t=0;t<e.length;t++)for(let n=t+1;n<e.length;n++){let r=e[t],i=e[n],a=r.pts.length,o=i.pts.length,c=r.closed?a:a-1,l=i.closed?o:o-1;for(let e=0;e<c;e++){let t=r.pts[e],n=r.pts[(e+1)%a];for(let a=0;a<l;a++){let c=i.pts[a],l=i.pts[(a+1)%o];if(Math.max(t.x,n.x)<Math.min(c.x,l.x)||Math.max(c.x,l.x)<Math.min(t.x,n.x)||Math.max(t.y,n.y)<Math.min(c.y,l.y)||Math.max(c.y,l.y)<Math.min(t.y,n.y))continue;let u=Zn(t,n,c,l);u&&s(u.p,[{road:r,s:r.s[e]+t.distanceTo(n)*u.t},{road:i,s:i.s[a]+c.distanceTo(l)*u.u}])}}}for(let t of e)if(!t.closed){for(let n of[0,t.pts.length-1]){let r=t.pts[n],i=null;for(let n of e){if(n===t)continue;let e=n.pts.length,a=n.closed?e:e-1;for(let t=0;t<a;t++){let a=n.pts[t],o=n.pts[(t+1)%e],s=o.clone().sub(a),c=Math.max(0,Math.min(1,r.clone().sub(a).dot(s)/s.lengthSq())),l=a.clone().add(s.multiplyScalar(c)),u=l.distanceTo(r);u<n.spec.width/2+2&&(!i||u<i.d)&&(i={other:n,s:n.s[t]+a.distanceTo(o)*c,d:u,q:l})}}i&&(r.copy(i.q),s(i.q.clone(),[{road:t,s:t.s[n]},{road:i.other,s:i.s}]))}Xn(t)}let c=[];for(let e of o){let t=c.find(t=>t.pos.distanceTo(e.p)<10);if(t)for(let n of e.entries)t.entries.some(e=>e.road===n.road&&Math.abs(e.s-n.s)<12)||t.entries.push(n);else c.push({id:c.length,pos:e.p.clone(),entries:[...e.entries],radius:0})}for(let e of c){let t=Math.max(...e.entries.map(e=>e.road.spec.width/2))+1.5;for(let n=0;n<e.entries.length;n++)for(let r=n+1;r<e.entries.length;r++){let i=e.entries[n],a=e.entries[r],o=K(i.road,i.s).tan,s=K(a.road,a.s).tan,c=Math.abs(o.dot(s)),l=Math.max(.35,Math.sqrt(1-c*c)),u=i.road.spec.width/2,d=a.road.spec.width/2;t=Math.max(t,Math.sqrt(u*u+d*d+2*u*d*c)/l+.5)}e.radius=Math.min(t,26)}return{roads:e,nodes:c,nearest:i,edgeDistance:a,bounds:640}}function K(e,t){let n=e.length;t=e.closed?(t%n+n)%n:Math.max(0,Math.min(n,t));let r=0,i=e.s.length-1;for(;r<i;){let n=r+i+1>>1;e.s[n]<=t?r=n:i=n-1}let a=r,o=e.closed?(a+1)%e.pts.length:Math.min(a+1,e.pts.length-1),s=(o===0?n:e.s[o])-e.s[a]||1,c=Math.min(1,(t-e.s[a])/s),l=e.pts[a].clone().lerp(e.pts[o],c),u=e.tan[a].clone().lerp(e.tan[o],c).normalize();return{p:l,tan:u,normal:new M(-u.y,u.x)}}function er(e,t,n,r){for(let i of e)for(let e of i.entries){if(e.road!==t)continue;let a=Math.abs(e.s-n);if(t.closed&&(a=Math.min(a,t.length-a)),a<i.radius+r)return!0}return!1}var tr={lane:.028,street:.03,avenue:.032,ring:.034,highway:.036};function nr(e){let t=new m,n=[],r=[],i=(e,t)=>{let r=new d({roughness:.92,...e,polygonOffset:!0,polygonOffsetFactor:t,polygonOffsetUnits:t});return n.push(r),r},a=(e,t,n,r,i,a)=>{let o=t.pts.length,s=t.closed?o+1:o,c=null,l=null,u=0;for(let d=0;d<s;d++){let s=d%o,f=t.pts[s],p=t.tan[s],m=-p.y,h=p.x,g=d===o?t.length:t.s[s],_=new L(f.x+m*n,i,f.y+h*n),v=new L(f.x+m*r,i,f.y+h*r);if(c&&l){let t=a===`road`?[1,u/12,1,g/12,0,g/12,0,u/12]:[l.x/4,l.z/4,v.x/4,v.z/4,_.x/4,_.z/4,c.x/4,c.z/4];e.quadUV(l,v,_,c,t)}c=_,l=v,u=g}},o=new Map,s=new U,c=new U;for(let t of e.roads){let e=o.get(t.kind);e||o.set(t.kind,e=new U);let n=t.spec.width/2;a(e,t,-n,n,tr[t.kind],`road`);let r=t.kind===`highway`?1.6:.35;a(c,t,n,n+r,.02,`world`),a(c,t,-n-r,-n,.02,`world`),t.kind!==`highway`&&a(s,t,-n-Wn,n+Wn,.012,`world`)}for(let[e,n]of o){let a=On(Un[e]),o=i({map:a,emissiveMap:a,emissive:`#ffffff`,emissiveIntensity:0},-2);r.push([o,.45]),t.add(new x(n.build(),o))}let l=An();t.add(new x(s.build(),i({map:l,color:`#d6d0c6`},-1)));let u=i({color:`#bdb9b0`,roughness:.8,emissive:`#bdb9b0`,emissiveIntensity:0},-1.5);r.push([u,.12]),t.add(new x(c.build(),u));let f=new U,p=new U,h=(e,t,n,r,i,a)=>{for(let o=0;o<48;o++){let s=o/48*Math.PI*2,c=(o+1)/48*Math.PI*2,l={x:t,y:i,z:n},u={x:t+Math.cos(s)*r,y:i,z:n+Math.sin(s)*r},d={x:t+Math.cos(c)*r,y:i,z:n+Math.sin(c)*r};e.tri(l,d,u,[l.x/a,l.z/a,d.x/a,d.z/a,u.x/a,u.z/a])}};for(let t of e.nodes)h(f,t.pos.x,t.pos.y,t.radius,.04,12),t.entries.some(e=>e.road.kind===`highway`)||h(p,t.pos.x,t.pos.y,t.radius+Wn,.013,4);t.add(new x(f.build(),i({map:kn()},-3))),t.add(new x(p.build(),i({map:l,color:`#d6d0c6`},-1.2)));let g=new U;for(let t of e.nodes)for(let n of t.entries)if(n.road.kind!==`highway`&&n.road.kind!==`ring`)for(let r of[-1,1]){let i=n.s+r*(t.radius+2.5);if(!n.road.closed&&(i<0||i>n.road.length))continue;let{p:a,tan:o,normal:s}=K(n.road,i);if(e.nodes.some(e=>e!==t&&e.pos.distanceTo(a)<e.radius+3))continue;let c=n.road.spec.width/2-.6,l=(e,t)=>({x:a.x+s.x*e+o.x*t,y:.05,z:a.y+s.y*e+o.y*t}),u=c*2/8;g.quadUV(l(c,-2),l(c,2),l(-c,2),l(-c,-2),[u,0,u,1,0,1,0,0])}let _=Mn(),v=i({map:_,emissiveMap:_,emissive:`#ffffff`,emissiveIntensity:0,transparent:!0,depthWrite:!1},-4);r.push([v,.4]),t.add(new x(g.build(),v));for(let e of t.children)e.receiveShadow=!0;return{group:t,materials:n,setNight:e=>{for(let[t,n]of r)t.emissiveIntensity=n*e}}}var q=Sn(2026),rr=e=>e[Math.floor(q()*e.length)];function ir(e,t){let n=[e.yaw,e.yaw+Math.PI/2,t.yaw,t.yaw+Math.PI/2].map(e=>[Math.cos(e),-Math.sin(e)]),r=e=>{let t=Math.cos(e.yaw),n=Math.sin(e.yaw);return[[-1,-1],[1,-1],[1,1],[-1,1]].map(([r,i])=>[e.x+t*r*e.hw+n*i*e.hd,e.z-n*r*e.hw+t*i*e.hd])},i=r(e),a=r(t);for(let[e,t]of n){let n=i.map(([n,r])=>n*e+r*t),r=a.map(([n,r])=>n*e+r*t);if(Math.max(...n)<Math.min(...r)-1||Math.max(...r)<Math.min(...n)-1)return!1}return!0}function ar(e,t,n){let r=Math.cos(e.yaw),i=Math.sin(e.yaw);return{x:e.x+r*t+i*n,z:e.z-i*t+r*n}}function or(e,t=[]){let n=new m,a=[...t],o=Pn(),s=Fn(),l=Ln(),u=zn(),f=In(),p=Bn(),h=new d({map:o.map,emissiveMap:o.emissive,emissive:`#ffffff`,emissiveIntensity:0,vertexColors:!0,roughness:.88}),g=new d({map:s.map,emissiveMap:s.emissive,emissive:`#ffffff`,emissiveIntensity:0,roughness:.12,metalness:.65,envMapIntensity:1.3,vertexColors:!0}),_=new d({map:f,vertexColors:!0,roughness:.95}),y=new d({map:l.map,emissiveMap:l.emissive,emissive:`#ffffff`,emissiveIntensity:0,roughness:.4}),S=new d({map:u.map,emissiveMap:u.map,emissive:`#ffffff`,emissiveIntensity:.25,roughness:.5}),ee=new d({map:p,vertexColors:!0,roughness:.9}),te=new d({vertexColors:!0,roughness:.55,metalness:.4}),T={panel:new U,glass:new U,stucco:new U,shop:new U,sign:new U,roof:new U,tin:new U},ne=[`#ffffff`,`#f3e9d8`,`#e9eef2`,`#f2e2cf`,`#e6e0d2`,`#efe4e4`,`#dfe8dc`],re=[`#ffffff`,`#d9ecff`,`#e6fff4`,`#fff1dc`],D=[`#fff6e6`,`#f1e4cc`,`#e9f0f4`,`#f6efe0`,`#e7dccb`],O=[`#7d8f86`,`#8a8f96`,`#6f7c8f`,`#9a6b58`,`#7c8a6e`],k=t=>{for(let[n,r]of[[-1,-1],[1,-1],[1,1],[-1,1],[0,-1],[0,1],[-1,0],[1,0],[0,0]]){let i=ar(t,n*t.hw,r*t.hd);if(e.edgeDistance(i.x,i.z)<5.7||Math.hypot(i.x,i.z)<118||Math.abs(i.x)>760||Math.abs(i.z)>760)return!1}for(let e of a)if(Math.abs(e.x-t.x)<60&&Math.abs(e.z-t.z)<60&&ir(e,t))return!1;return!0},j=(e,t)=>Be(e.x,t/2,e.z,e.hw,t/2,e.hd,e.yaw),M=(e,t)=>{let n=t*2.8+.4;T.panel.color.set(rr(ne)),T.panel.setTransform(e.x,0,e.z,e.yaw),T.panel.box(0,0,0,e.hw*2,n,e.hd*2,{uRepeat:12,vRepeat:11.2,top:!1}),T.roof.color.set(`#9a9a98`),T.roof.setTransform(e.x,0,e.z,e.yaw),T.roof.box(0,n,0,e.hw*2+.3,.6,e.hd*2+.3,{uRepeat:4,vRepeat:4,capUV:[0,0,e.hw/4,e.hd/4]}),T.roof.box(e.hw*.4,n+.6,0,3,2.4,3.2,{uRepeat:4,vRepeat:4}),T.roof.color.set(`#c9c4ba`);for(let t=-1;t<=1;t+=2)T.roof.box(t*e.hw*.5,2.6,-e.hd-.7,2.6,.25,1.4);j(e,n+.6)},N=(e,t)=>{T.glass.color.set(rr(re)),T.glass.setTransform(e.x,0,e.z,e.yaw),T.glass.box(0,0,0,e.hw*2,t,e.hd*2,{uRepeat:12,vRepeat:12,top:!1}),T.roof.color.set(`#7c8288`),T.roof.setTransform(e.x,0,e.z,e.yaw),T.roof.box(0,t,0,e.hw*2,1.2,e.hd*2,{capUV:[0,0,e.hw/4,e.hd/4]}),T.roof.box(0,t+1.2,0,e.hw*1.1,4,e.hd*1.1),T.shop.setTransform(e.x,0,e.z,e.yaw),T.shop.box(0,0,0,e.hw*2+3,4.5,e.hd*2+3,{uRepeat:6,vRepeat:4.5,top:!1}),T.roof.box(0,4.5,0,e.hw*2+3.4,.5,e.hd*2+3.4),ae(e,e.hw*.9,5.4,e.hd+1.75),j({...e,hw:e.hw+1.5,hd:e.hd+1.5},5),j(e,t+5)},ae=(e,t,n,r)=>{let i=Math.floor(q()*u.count),a=1-(i+1)/u.count,o=1-i/u.count;T.sign.setTransform(e.x,0,e.z,e.yaw);let s=Math.min(1.6,t/6);T.sign.quadUV({x:t/2,y:n,z:-r-.05},{x:-t/2,y:n,z:-r-.05},{x:-t/2,y:n+s,z:-r-.05},{x:t/2,y:n+s,z:-r-.05},[0,a,1,a,1,o,0,o])},oe=e=>{let t=4.6;T.stucco.color.set(rr(D)),T.stucco.setTransform(e.x,0,e.z,e.yaw),T.stucco.box(0,0,0,e.hw*2,t,e.hd*2,{uRepeat:4,vRepeat:4,top:!1}),T.shop.setTransform(e.x,0,e.z,e.yaw);let n=e.hw*2-1;T.shop.quadUV({x:n/2,y:0,z:-e.hd-.03},{x:-n/2,y:0,z:-e.hd-.03},{x:-n/2,y:4,z:-e.hd-.03},{x:n/2,y:4,z:-e.hd-.03},[0,0,n/6,0,n/6,1,0,1]),T.roof.color.set(`#8d8d8a`),T.roof.setTransform(e.x,0,e.z,e.yaw),T.roof.box(0,t,0,e.hw*2+.4,.4,e.hd*2+.4,{capUV:[0,0,e.hw/4,e.hd/4]}),ae(e,Math.min(n,9),4.1,e.hd+.25),j(e,t)},P=e=>{let t=q()>.6?2:1,n=t*3.1;T.stucco.color.set(rr(D)),T.stucco.setTransform(e.x,0,e.z,e.yaw),T.stucco.box(0,0,0,e.hw*2,n,e.hd*2,{uRepeat:4,vRepeat:4,top:!1}),T.roof.color.set(`#3a4652`),T.roof.setTransform(e.x,0,e.z,e.yaw);for(let n=0;n<t;n++)for(let t=-1;t<=1;t++)T.roof.box(t*e.hw*.55,n*3.1+1,-e.hd-.02,1.4,1.4,.06,{top:!1});T.tin.color.set(rr(O)),T.tin.setTransform(e.x,0,e.z,e.yaw);let r=e.hw+.6,i=e.hd+.6,a=2.2,o=Math.max(0,r-i),s=(e,t,n)=>({x:e,y:t,z:n});T.tin.quadUV(s(r,n,-i),s(-r,n,-i),s(-o,n+a,0),s(o,n+a,0),[0,0,1,0,1,1,0,1]),T.tin.quadUV(s(-r,n,i),s(r,n,i),s(o,n+a,0),s(-o,n+a,0),[0,0,1,0,1,1,0,1]),T.tin.tri(s(r,n,i),s(r,n,-i),s(o,n+a,0),[0,0,1,0,.5,1]),T.tin.tri(s(-r,n,-i),s(-r,n,i),s(-o,n+a,0),[0,0,1,0,.5,1]),T.stucco.color.set(`#d8cdb8`),T.stucco.box(e.hw+3,0,-e.hd+1,5.5,2.2,.3,{uRepeat:4,vRepeat:4}),j(e,n+a)};for(let t=-760;t<=760;t+=36)for(let n=-760;n<=760;n+=36){let r=t+(q()-.5)*6,i=n+(q()-.5)*6,o=e.nearest(r,i),s=Math.abs(r)>590||Math.abs(i)>590;if(s&&q()>.35||!o&&(s||q()>.5))continue;let c=o?.road,l=1,u=0,d=0,f=-1;if(o&&c){let e=K(c,o.s);l=e.tan.x,u=e.tan.y,d=e.p.x-r,f=e.p.y-i}let p=Math.atan2(-u,l),m={x:Math.sin(p),z:Math.cos(p)};m.x*d+m.z*f>0&&(p+=Math.PI);let h=Math.hypot(r,i),g=c?.kind===`lane`,_,v=q();_=g||s?v<.8?`house`:`shop`:h<330?v<.42?`tower`:v<.8?`panel9`:`shop`:v<.38?`panel5`:v<.62?`panel9`:v<.8?`shop`:`house`;let y={tower:[10+q()*4,9+q()*4],panel9:[13+q()*3,6.2],panel5:[13+q()*3,6.2],shop:[6+q()*4,5+q()*2],house:[5+q()*2,4.5+q()*1.5]}[_],b={x:r,z:i,hw:y[0],hd:y[1],yaw:p};if(o){let e=o.road.spec.width/2+Wn+2+b.hd,t=Math.min(10,Math.max(0,o.dist-e)),n=Math.hypot(d,f)||1;b={...b,x:r+d/n*t,z:i+f/n*t}}let x=k(b);for(let e=0;e<2&&!x;e++)b={...b,hw:b.hw*.8,hd:b.hd*.85},x=b.hw>4&&k(b);x&&(a.push(b),_===`tower`?N(b,36+q()*70):_===`panel9`?M(b,9):_===`panel5`?M(b,q()>.5?5:4):_===`shop`?oe(b):P(b))}let se=(e,t,r=!0)=>{if(e.empty)return;let i=new x(e.build(),t);i.castShadow=r,i.receiveShadow=!0,n.add(i)};se(T.panel,h),se(T.glass,g),se(T.stucco,_),se(T.shop,y),se(T.sign,S,!1),se(T.roof,ee),se(T.tin,te);let ce=jn();ce.repeat.set(600,600);let le=new x(new w(6e3,6e3),new d({map:ce,color:`#b9b29a`,roughness:1}));le.rotation.x=-Math.PI/2,le.receiveShadow=!0,n.add(le),V.createCollider(B.ColliderDesc.cuboid(3e3,.5,3e3).setTranslation(0,-.465,0).setFriction(1));let ue=An();ue.repeat.set(55,55);let I=new x(new E(115,64),new d({map:ue,color:`#e2dccf`,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-.5,polygonOffsetUnits:-.5}));I.rotation.x=-Math.PI/2,I.position.y=.008,I.receiveShadow=!0,n.add(I);let de=new x(new E(52,64),new d({map:ce,color:`#9bc27a`,roughness:1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5}));de.rotation.x=-Math.PI/2,de.position.y=.06,de.receiveShadow=!0,n.add(de);let fe=new d({color:`#f0ece2`,roughness:.5}),pe=new d({color:`#e0b64a`,metalness:1,roughness:.25,emissive:`#3a2600`,emissiveIntensity:.3}),me=new x(new b(9,10,1.2,40),fe);me.position.y=.6;let he=new x(new b(8.4,8.4,.2,40),new d({color:`#3d7fa6`,roughness:.05,metalness:.3}));he.position.y=1.15;let ge=new x(new b(1.1,1.8,32,8),fe);ge.position.y=17;let _e=new x(new F(2.4,32,24),pe);_e.position.y=35;let R=new x(new ie(3,.25,8,40),pe);R.position.y=35,R.rotation.x=Math.PI/2;for(let e of[me,he,ge,_e,R])e.castShadow=!0,e.receiveShadow=!0,n.add(e);Ve(0,2,0,2,10);let ve=[lr(2),lr(1),lr(0)],ye=[],be=(e,n)=>t.some(t=>{let r=Math.cos(t.yaw),i=Math.sin(t.yaw),a=e-t.x,o=n-t.z,s=r*a-i*o,c=i*a+r*o;return Math.abs(s)<t.hw+2&&c>-t.hd-4.5-2.5&&c<t.hd+1}),xe=(e,t,n=1)=>{if(be(e,t))return;let r=new c().compose(new L(e,0,t),new A().setFromAxisAngle(new L(0,1,0),q()*Math.PI*2),new L(n,n*(.85+q()*.35),n));ye.push(r),Ve(e,2,t,2,.35*n)},Se=[],Ce=[],we=(e,t,n,r)=>{be(e,t)||(Ce.push(new c().compose(new L(e,0,t),new A().setFromAxisAngle(new L(0,1,0),n),new L(1,1,1))),Se.push(new L(e+Math.sin(n)*r,8.6,t+Math.cos(n)*r)),Ve(e,2,t,2,.18))};for(let t of e.roads){let n=t.spec.width/2,r=t.kind===`highway`?42:32;for(let i=6;i<t.length-6;i+=r){if(er(e.nodes,t,i,6))continue;let{p:r,normal:a}=K(t,i);if(t.kind===`highway`){for(let e of[-1,1]){let t=Math.atan2(a.x*e,a.y*e);we(r.x,r.y,t,2.2)}continue}for(let i of t.kind===`ring`?[-1]:[-1,1]){let t=(n+.8)*i,o=r.x+a.x*t,s=r.y+a.y*t;e.edgeDistance(o,s)<.5||we(o,s,Math.atan2(-a.x*i,-a.y*i),2.2)}}if(t.kind!==`highway`)for(let r=4;r<t.length-4;r+=9+q()*4){if(er(e.nodes,t,r,7))continue;let{p:i,normal:a}=K(t,r);for(let t of[-1,1]){if(q()<.18)continue;let r=(n+Wn-1.3)*t,o=i.x+a.x*r,s=i.y+a.y*r;e.edgeDistance(o,s)<2.5||Se.some(e=>Math.abs(e.x-o)<3&&Math.abs(e.z-s)<3)||xe(o,s,.85+q()*.45)}}}for(let e=0;e<28;e++){let t=e/28*Math.PI*2;xe(Math.cos(t)*92,Math.sin(t)*92,1.1+q()*.3)}for(let e=0;e<14;e++){let t=e/14*Math.PI*2+.2;xe(Math.cos(t)*34,Math.sin(t)*34,.8)}for(let t=0;t<1400;t++){let t=(q()-.5)*1500,n=(q()-.5)*1500;Math.hypot(t,n)<120||e.edgeDistance(t,n)<6.5||a.some(e=>Math.abs(e.x-t)<e.hw+e.hd+3&&Math.abs(e.z-n)<e.hw+e.hd+3)||xe(t,n,.9+q()*.6)}let Te=new cr(ve,ye);n.add(...Te.meshes);let{pole:Ee,head:De}=dr(),Oe=new v(Ee,new d({color:`#4a5058`,roughness:.5,metalness:.6}),Ce.length),ke=new d({color:`#fff7e0`,emissive:`#ffd59a`,emissiveIntensity:0}),Ae=new v(De,ke,Ce.length);Ce.forEach((e,t)=>{Oe.setMatrixAt(t,e),Ae.setMatrixAt(t,e)}),Oe.castShadow=!0,n.add(Oe,Ae);let je=new C({map:Nn(),transparent:!0,opacity:0,depthWrite:!1,blending:2,polygonOffset:!0,polygonOffsetFactor:-8,polygonOffsetUnits:-8}),Me=new v(new w(16,16).rotateX(-Math.PI/2),je,Se.length);Se.forEach((e,t)=>Me.setMatrixAt(t,new c().makeTranslation(e.x,.07,e.z))),Me.renderOrder=2,n.add(Me);let z=new U;z.color.set(`#c9c6bd`);for(let t of e.roads){if(t.kind!==`highway`)continue;let e=t.pts.length;for(let n=0;n<e;n++){let r=t.pts[n],i=t.pts[(n+1)%e],a=r.distanceTo(i),o=Math.atan2(-(i.y-r.y),i.x-r.x),s=(r.x+i.x)/2,c=(r.y+i.y)/2;z.setTransform(s,0,c,o),z.box(0,0,0,a+.05,.35,.6,{top:!1}),z.box(0,.35,0,a+.05,.5,.26),Be(s,.45,c,a/2,.45,.3,o,.3)}}se(z,new d({vertexColors:!0,roughness:.85})),n.add(pr());let Ne=[],Pe=new b(.32,.28,.95,14),Fe=new r(.22,.72,16).translate(0,0,0),Le=[],Re=[],ze=a.slice(t.length);for(let t of ze){if(q()>.35)continue;let n=ar(t,(q()-.5)*t.hw,-t.hd-2.2);e.edgeDistance(n.x,n.z)>.8&&Le.push(new L(n.x,.5,n.z))}let He=e.roads.filter(e=>e.kind===`street`).slice(0,5);for(let e of He){let t=e.length*(.3+q()*.4);for(let n=0;n<9;n++){let{p:r,normal:i,tan:a}=K(e,t+n*2.5),o=e.spec.width/2-1.6;Re.push(new L(r.x+i.x*o-a.x*0,.37,r.y+i.y*o))}}let Ue=new v(Pe,new d({color:`#2f6b3f`,roughness:.6,metalness:.3}),Le.length),We=new v(Fe,new d({color:`#ff5a1f`,roughness:.5}),Re.length),Ge=(e,t,n,r,i)=>{let a=V.createRigidBody(B.RigidBodyDesc.dynamic().setTranslation(e.x,e.y,e.z).setLinearDamping(.3).setAngularDamping(.4).setCanSleep(!0).setSleeping(!0));V.createCollider(r.setMass(i).setFriction(.6).setRestitution(.2).setCollisionGroups(Ie(4,65535)),a),t.setMatrixAt(n,new c().makeTranslation(e.x,e.y,e.z)),Ne.push({body:a,mesh:t,index:n})};Le.forEach((e,t)=>Ge(e,Ue,t,B.ColliderDesc.cylinder(.475,.31),18)),Re.forEach((e,t)=>Ge(e,We,t,B.ColliderDesc.cone(.36,.22),3));for(let e of[Ue,We])e.castShadow=!0,e.instanceMatrix.setUsage(i),n.add(e);return{group:n,footprints:ze,materials:{windows:[h,g,y],signs:S,lampHeads:ke,lightPools:je,monument:pe},props:Ne,propMeshes:[Ue,We],lamps:Se,trees:Te}}function sr(e,t,n=0){let r=e.getAttribute(`position`).count,i=new Float32Array(r*3);for(let e=0;e<r;e++){let r=1+(Math.random()-.5)*n;i[e*3]=t.r*r,i[e*3+1]=t.g*r,i[e*3+2]=t.b*r}return e.setAttribute(`color`,new N(i,3)),e}var cr=class{mats;meshes;pos;near=70;mid=240;far=900;last=new L(1e9,0,0);lastDir=new L;frustum=new p;pm=new c;sphere=new O(new L,9);constructor(e,t){this.mats=t;let n=new d({vertexColors:!0,roughness:.9});this.meshes=e.map((e,r)=>{let a=new v(e,n,t.length);return a.count=0,a.frustumCulled=!1,a.castShadow=r===0,a.receiveShadow=!0,a.instanceMatrix.setUsage(i),a}),this.pos=new Float32Array(t.length*3),t.forEach((e,t)=>{this.pos[t*3]=e.elements[12],this.pos[t*3+1]=e.elements[13],this.pos[t*3+2]=e.elements[14]})}setQuality(e){[this.near,this.mid,this.far]=e===`low`?[45,170,650]:e===`medium`?[70,240,900]:[110,340,1100],this.last.set(1e9,0,0)}update(e){let t=e.position,n=e.getWorldDirection(new L);if(t.distanceToSquared(this.last)<4&&n.dot(this.lastDir)>.995)return;this.last.copy(t),this.lastDir.copy(n),this.pm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this.frustum.setFromProjectionMatrix(this.pm);let[r,i,a]=this.meshes,o=[0,0,0],s=this.near*this.near,c=this.mid*this.mid,l=this.far*this.far,u=Math.max(s,3600);for(let e=0;e<this.mats.length;e++){let n=this.pos[e*3],d=this.pos[e*3+2],f=(n-t.x)**2+(d-t.z)**2;if(f>l||(this.sphere.center.set(n,5,d),!this.frustum.intersectsSphere(this.sphere)&&f>u))continue;let p=f<s?0:f<c?1:2;(p===0?r:p===1?i:a).setMatrixAt(o[p]++,this.mats[e])}this.meshes.forEach((e,t)=>{e.count=o[t],e.instanceMatrix.needsUpdate=!0})}};function lr(e=2){let t=Sn(7),n=[],r=new b(.2,.36,4.4,e?10:5).translate(0,2.2,0).toNonIndexed();n.push(sr(r,new y(`#8d7f6e`),.12));let i=new y(`#4d7a35`),a=[[0,5.8,0,2.5],[1.5,5.2,.7,1.9],[-1.4,5.3,-.5,2],[.4,7.1,-.5,1.8],[-.5,4.8,1.4,1.6],[.9,6.4,1.2,1.5],[-1,6.6,-1.2,1.4]],o=e?a:a.slice(0,4).map(([e,t,n,r])=>[e,t,n,r*1.15]);for(let[r,a,s,c]of o){let o=new l(c,e);o.deleteAttribute(`normal`),o.deleteAttribute(`uv`),o=ne(o);let u=o.getAttribute(`position`);for(let e=0;e<u.count;e++){let n=1+(t()-.5)*.35;u.setXYZ(e,u.getX(e)*n,u.getY(e)*n*.85,u.getZ(e)*n)}o.translate(r,a,s),o.computeVertexNormals();let d=new Float32Array(u.count*3);for(let e=0;e<u.count;e++){let n=.62+.38*(o.getAttribute(`normal`).getY(e)*.5+.5)+(t()-.5)*.12;d[e*3]=i.r*n,d[e*3+1]=i.g*n,d[e*3+2]=i.b*n}o.setAttribute(`color`,new N(d,3)),n.push(o.toNonIndexed())}let s=ur(n);return ne(s,1e-4)}function ur(e){let n=[],r=[],i=[];for(let t of e){t.getAttribute(`normal`)||t.computeVertexNormals();let e=t.getAttribute(`position`),a=t.getAttribute(`color`),o=t.getAttribute(`normal`);for(let t=0;t<e.count;t++)n.push(e.getX(t),e.getY(t),e.getZ(t)),r.push(a.getX(t),a.getY(t),a.getZ(t)),i.push(o.getX(t),o.getY(t),o.getZ(t))}let a=new T;return a.setAttribute(`position`,new t(n,3)),a.setAttribute(`color`,new t(r,3)),a.setAttribute(`normal`,new t(i,3)),a}function dr(){return{pole:fr([new b(.09,.16,8.6,8).translate(0,4.3,0),new ae(.1,.1,2.4).translate(0,8.55,1.1),new ae(.42,.14,.9).translate(0,8.55,2.2)]),head:new ae(.34,.05,.75).translate(0,8.47,2.2)}}function fr(e){let t=new U;for(let n of e)t.geometry(n);return t.build()}function pr(){let e=Sn(99),n=[],r=[],i=Array.from({length:220},(t,n)=>{let r=n/220*Math.PI*2;return 60+(.5+.5*Math.max(0,Math.cos(r+Math.PI*.75)))*380*(.5+e()*.5)+Math.sin(n*.7)*30}),a=2300,o=3100,s=new y(`#e8eef5`),c=new y(`#6d7a8c`),l=new y(`#7f8a78`);for(let e=0;e<220;e++){let t=e/220*Math.PI*2,u=(e+1)/220*Math.PI*2,d=i[e],f=i[(e+1)%220],p=(e,t,n)=>[Math.cos(e)*t,n,Math.sin(e)*t],m=[p(t,a,0),p(u,a,0),p(u,2700,f),p(t,2700,d)],h=[p(t,2700,d),p(u,2700,f),p(u,o,0),p(t,o,0)];for(let e of[m,h])for(let t of[0,1,2,0,2,3]){n.push(...e[t]);let i=e[t][1],a=i>300?s:i>40?c:l;r.push(a.r,a.g,a.b)}}let u=new T;u.setAttribute(`position`,new t(n,3)),u.setAttribute(`color`,new t(r,3)),u.computeVertexNormals();let f=new x(u,new d({vertexColors:!0,roughness:1,side:2}));return f.frustumCulled=!1,f}var mr=(e,t,n)=>Math.max(t,Math.min(n,e)),hr=(e,t,n)=>{let r=mr((n-e)/(t-e),0,1);return r*r*(3-2*r)},gr=class{scene;r;hooks;sun=new a(`#fff2dc`,3);hemi=new o(`#cfe3ff`,`#5b5546`,.8);sky=new be;stars;night=new x(new F(4500,32,16),new me({side:1,depthWrite:!1,fog:!1,uniforms:{fade:{value:0}},vertexShader:`varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`uniform float fade; varying vec3 vP;
        void main(){ float h = clamp(vP.y, 0.0, 1.0);
          vec3 c = mix(vec3(0.05,0.07,0.13), vec3(0.008,0.012,0.03), pow(h, 0.5));
          c += vec3(0.10,0.06,0.03) * pow(1.0 - h, 6.0);
          gl_FragColor = vec4(c, fade); }`,transparent:!0}));clouds=new x(new F(4400,32,16),new me({side:1,depthWrite:!1,depthTest:!1,fog:!1,blending:5,blendSrc:204,blendDst:205,uniforms:{fade:{value:0},tint:{value:new y(`#8d969f`)}},vertexShader:`varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`uniform float fade; uniform vec3 tint; varying vec3 vP;
        void main(){ float h = clamp(vP.y, 0.0, 1.0);
          vec3 c = tint * (0.82 + 0.18 * h);
          gl_FragColor = vec4(c, fade * (0.75 + 0.25 * smoothstep(0.0, 0.3, h))); }`}));overcast=0;pmrem;envScene=new re;envSky=new be;envRT=null;lastEnvHour=-99;hour=13;nightFactor=0;sunDir=new L;constructor(n,r,i){this.scene=n,this.r=r,this.hooks=i,this.sky.scale.setScalar(4400),this.envSky.scale.setScalar(1e3),this.envScene.add(this.envSky),n.add(this.sky,this.night,this.clouds,this.sun,this.sun.target,this.hemi),this.night.renderOrder=-1,this.sky.renderOrder=-2,this.clouds.renderOrder=-1,this.sun.castShadow=!0;let a=this.sun.shadow.camera;a.left=-75,a.right=75,a.top=75,a.bottom=-75,a.near=1,a.far=600,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.04,this.sun.shadow.mapSize.set(2048,2048),n.fog=new se(`#b9c9d8`,55e-5),this.pmrem=new j(r.renderer);let o=new T,s=[];for(let e=0;e<2500;e++){let e=Math.random()*2-1,t=Math.random()*Math.PI*2,n=Math.abs(e),r=Math.sqrt(1-n*n);s.push(Math.cos(t)*r*4300,n*4300+100,Math.sin(t)*r*4300)}o.setAttribute(`position`,new t(s,3)),this.stars=new _(o,new e({color:`#ffffff`,size:2.2,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1})),n.add(this.stars)}setHour(e,t=!0){this.hour=(e%24+24)%24;let r=(this.hour-6)/13.7,i=Math.sin(mr(r,-.1,1.1)*Math.PI)*n.degToRad(64),a=r*Math.PI;this.sunDir.set(Math.cos(a)*Math.cos(i),Math.sin(i),Math.sin(a)*Math.cos(i)*.7+.25).normalize();let o=hr(-.02,.18,this.sunDir.y),s=(1-hr(.05,.38,this.sunDir.y))*hr(-.06,.04,this.sunDir.y);this.nightFactor=1-hr(-.12,.06,this.sunDir.y);let c=this.nightFactor;for(let e of[this.sky,this.envSky]){let t=e.material.uniforms;t.turbidity.value=4+s*2,t.rayleigh.value=1.2+s*1.2,t.mieCoefficient.value=.0035,t.mieDirectionalG.value=.8,t.sunPosition.value.copy(this.sunDir).multiplyScalar(1e3)}this.night.material.uniforms.fade.value=c,this.stars.material.opacity=hr(.6,1,c)*.9,c>.6?(this.sun.color.set(`#9fb4ff`),this.sun.intensity=.25,this.sunDir.set(-.4,.75,-.5).normalize()):(this.sun.color.setHSL(.09-s*.04,.4+s*.5,.92-s*.18),this.sun.intensity=.4+o*2.5-s*.5),this.hemi.intensity=.18+c*.12+o*.75+s*.1,this.hemi.color.set(c>.5?`#3a4a78`:s>.3?`#ffd2a8`:`#cfe3ff`),this.hemi.groundColor.set(c>.5?`#151515`:`#5b5546`);let l=this.scene.fog,u=new y(`#b9cadb`),d=new y(`#e9b48c`),f=new y(`#0c1222`);l.color.copy(u).lerp(d,s).lerp(f,c),l.density=45e-5+c*3e-4+s*8e-5;let p=this.overcast;p>0&&(this.sun.intensity*=1-.72*p,this.hemi.intensity*=1-.15*p,l.color.lerp(new y(c>.5?`#0d1218`:`#8e979f`),p*.85),l.density+=p*.0014);let m=this.clouds.material;m.uniforms.fade.value=p*.97,m.uniforms.tint.value.set(`#8d969f`).lerp(new y(`#0c1118`),c).lerp(new y(`#9a8578`),s*.4),this.clouds.visible=p>.01,this.stars.material.opacity*=1-p;let h=this.hooks;h.windows.forEach((e,t)=>e.emissiveIntensity=hr(.3,.9,c)*(t===2?.55:1.25)),h.signs.emissiveIntensity=.2+hr(.2,.9,c)*2.2,h.lampHeads.emissiveIntensity=hr(.35,.8,c)*6,h.lightPools.opacity=hr(.4,.9,c)*.8,this.r.renderer.toneMappingExposure=.5+c*.35+s*.05,this.r.bloom.strength=.06+c*.6,this.r.bloom.threshold=c>.5?.8:1.6,t&&Math.abs(this.hour-this.lastEnvHour)>.35&&this.updateEnvMap()}updateEnvMap(){this.lastEnvHour=this.hour;let e=this.nightFactor;this.envSky.visible=e<.95,this.envScene.background=e>.6?new y(`#0b1020`):null;let t=this.pmrem.fromScene(this.envScene,0,.1,2e3);this.scene.environment=t.texture,this.scene.environmentIntensity=.32*(1-e*.7)*(1-this.overcast*.35),this.envRT?.dispose(),this.envRT=t}follow(e){let t=150/this.sun.shadow.mapSize.x,n=Math.round(e.x/t)*t,r=Math.round(e.z/t)*t;this.sun.target.position.set(n,0,r),this.sun.position.set(n+this.sunDir.x*250,this.sunDir.y*250,r+this.sunDir.z*250)}},_r={highway:22,avenue:16.5,street:13.5,lane:8.5,ring:11},vr=3.5;function yr(e,t,n){let{lanes:r,laneWidth:i,median:a,oneway:o}=e.spec;return(o?-(r*i)/2+(n+.5)*i:a/2+(n+.5)*i)*t}function br(e,t,n,r,i,a,o,s){let c=yr(t,n,r);return{kind:`lane`,id:e,road:t,dir:n,index:r,lanes:t.spec.lanes,s0:i,length:a,offset:c,from:o,to:s,next:[],signalGroup:-1,yields:!1,speed:_r[t.kind],cars:new Set,pose(e,r){let{p:o,tan:s,normal:l}=K(t,i+n*Math.max(0,Math.min(a,e)));return r.x=o.x+l.x*c,r.z=o.y+l.y*c,r.hx=s.x*n,r.hz=s.y*n,r}}}function xr(e){let t=[],n=[],r=new Map,i=new Map;for(let n of e.roads){let a=[];for(let t of e.nodes)for(let e of t.entries)e.road===n&&a.push({s:e.s,node:t});a.sort((e,t)=>e.s-t.s);let o=[];if(n.closed)for(let e=0;e<a.length;e++){let t=a[e],r=a[(e+1)%a.length],i=e+1<a.length?r.s:r.s+n.length;o.push({a:t.s,b:i,na:t.node,nb:r.node})}else{let e={s:0,node:null};for(let t of a)(t.s-e.s>.5||e.node)&&o.push({a:e.s,b:t.s,na:e.node,nb:t.node}),e=t;n.length-e.s>.5&&o.push({a:e.s,b:n.length,na:e.node,nb:null})}for(let e of o){let a=e.a+(e.na?e.na.radius+vr:0),o=e.b-(e.nb?e.nb.radius+vr:0);if(o-a<2)continue;let s=n.spec.oneway?[-1]:[1,-1];for(let c of s){let s=c>0?e.na:e.nb,l=c>0?e.nb:e.na;for(let e=0;e<n.spec.lanes;e++){let u=br(t.length,n,c,e,c>0?a:o,o-a,s,l);u.yields=!!l&&n.kind!==`ring`&&l.entries.some(e=>e.road.kind===`ring`),t.push(u),l&&(r.get(l.id)??r.set(l.id,[]).get(l.id)).push(u),s&&(i.get(s.id)??i.set(s.id,[]).get(s.id)).push(u)}}}}let a={x:0,z:0,hx:0,hz:0},o={x:0,z:0,hx:0,hz:0},s=(e,t,r,i)=>{e.pose(e.length,a),t.pose(0,o);let s=new M(a.x,a.z),c=new M(o.x,o.z),l=s.distanceTo(c),u=i===`uturn`?l*.9+2:l*(i===`straight`?.33:.42),d=s.clone().add(new M(a.hx,a.hz).multiplyScalar(u)),f=c.clone().sub(new M(o.hx,o.hz).multiplyScalar(u)),p=new Te(s,d,f,c),m=p.getPoints(32),h=[0];for(let e=1;e<m.length;e++)h.push(h[e-1]+m[e].distanceTo(m[e-1]));let g=h.length-1,_=new M,v=new M,y=i===`straight`?Math.min(e.speed,t.speed):i===`uturn`?4:7,b={kind:`connector`,id:n.length,from:e,to:t,node:r,turn:i,curve:p,cum:h,conflicts:[],length:Math.max(.5,h[g]),speed:y,cars:new Set,pose(e,t){let n=1;for(;n<g&&h[n]<e;)n++;let r=Math.max(0,Math.min(1,(e-h[n-1])/(h[n]-h[n-1]||1))),i=(n-1+r)/g;return p.getPoint(i,_),p.getTangent(i,v),t.x=_.x,t.z=_.y,t.hx=v.x,t.hz=v.y,t}};n.push(b),e.next.push(b)};for(let t of e.nodes){let e=r.get(t.id)??[],n=i.get(t.id)??[];for(let r of e){r.pose(r.length,a);let e=new Map;for(let t of n){if(t.road===r.road&&t.dir===-r.dir)continue;let n=`${t.road.id}:${t.dir}`;(e.get(n)??e.set(n,[]).get(n)).push(t)}for(let n of e.values()){n.sort((e,t)=>e.index-t.index),n[0].pose(0,o);let e=a.hx*o.hz-a.hz*o.hx,i=a.hx*o.hx+a.hz*o.hz,c=Math.abs(e)<.45&&i>0?`straight`:e>0?`right`:`left`;s(r,c===`straight`?n[Math.min(r.index,n.length-1)]:c===`right`?n[n.length-1]:n[0],t,c)}}}for(let e of t){if(e.next.length||e.to)continue;let n=t.find(t=>t.road===e.road&&t.dir===-e.dir&&t.index===e.index&&!t.from);n&&s(e,n,null,`uturn`)}let c=new Map;for(let e of n)e.node&&(c.get(e.node.id)??c.set(e.node.id,[]).get(e.node.id)).push(e);for(let e of c.values()){let t=e.map(e=>e.curve.getPoints(12));for(let n=0;n<e.length;n++)for(let r=n+1;r<e.length;r++){let i=e[n],a=e[r];i.from!==a.from&&(i.to===a.to||Sr(t[n],t[r]))&&(i.conflicts.push(a),a.conflicts.push(i))}}return{lanes:t,connectors:n,incoming:r}}function Sr(e,t){for(let n=0;n<e.length-1;n++)for(let r=0;r<t.length-1;r++){let i=e[n],a=e[n+1],o=t[r],s=t[r+1],c={x:a.x-i.x,y:a.y-i.y},l={x:s.x-o.x,y:s.y-o.y},u=c.x*l.y-c.y*l.x;if(Math.abs(u)<1e-9)continue;let d=((o.x-i.x)*l.y-(o.y-i.y)*l.x)/u,f=((o.x-i.x)*c.y-(o.y-i.y)*c.x)/u;if(d>.02&&d<.98&&f>.02&&f<.98)return!0}return!1}var Cr=14,wr=38,Tr=class{nodes=new Map;heads=[];lamps=[];lastKey=``;constructor(e,t,n){let r={x:0,z:0,hx:0,hz:0},i=[];for(let n of e.nodes){if(n.entries.some(e=>e.road.kind===`ring`))continue;let e=t.incoming.get(n.id)??[],a=new Map;for(let t of e)(a.get(`${t.road.id}:${t.dir}`)??a.set(`${t.road.id}:${t.dir}`,[]).get(`${t.road.id}:${t.dir}`)).push(t);if(a.size<3)continue;let o=[...a.values()];o[0][0].pose(o[0][0].length,r);let s=r.hx,c=r.hz,l={offset:Math.random()*wr},u=0;for(let e of o){let t=e[0];t.pose(t.length,r);let n=Math.abs(r.hx*s+r.hz*c)>.7?0:1;u|=1<<n;for(let t of e)t.signalGroup=n;let a=e.reduce((e,t)=>t.index>e.index?t:e);a.pose(a.length,r);let o=a.road.spec.laneWidth/2+1.4;i.push({x:r.x-r.hz*o+r.hx*1.5,z:r.z+r.hx*o+r.hz*1.5,yaw:Math.atan2(-r.hx,-r.hz),head:{node:l,group:n}})}if(u!==3){for(let e of o)for(let t of e)t.signalGroup=-1;i.splice(i.length-o.length,o.length);continue}this.nodes.set(n.id,l)}let a=i.length,o=new v(new b(.07,.08,3.4,8).translate(0,1.7,0),new d({color:`#3a3d40`,roughness:.6,metalness:.4}),a),s=new v(new ae(.34,.95,.24).translate(0,3,0),new d({color:`#16181a`,roughness:.7}),a),l=new C({toneMapped:!1}),u=new E(.11,16);this.lamps=[3.28,3,2.72].map(e=>{let t=new v(u.clone().translate(0,e,.125),l,a);return t.instanceColor=new f(new Float32Array(a*3),3),t});let p=new c,m=new A,h=new L(0,1,0),g=new L(1,1,1);i.forEach((e,t)=>{p.compose(new L(e.x,0,e.z),m.setFromAxisAngle(h,e.yaw),g),o.setMatrixAt(t,p),s.setMatrixAt(t,p);for(let e of this.lamps)e.setMatrixAt(t,p);this.heads.push(e.head),Ve(e.x,1.7,e.z,1.7,.09)});for(let e of[o,s,...this.lamps])e.frustumCulled=!1,n.add(e);o.castShadow=s.castShadow=!0}state(e,t){if(e.signalGroup<0||!e.to)return null;let n=this.nodes.get(e.to.id);return n?Or(n,e.signalGroup,t):null}update(e){let t=this.heads.map(t=>Or(t.node,t.group,e)),n=t.join();if(n===this.lastKey)return;this.lastKey=n;let[r,i,a]=this.lamps;t.forEach((e,t)=>{r.setColorAt(t,e===`red`?Er.red:Dr.red),i.setColorAt(t,e===`yellow`?Er.yellow:Dr.yellow),a.setColorAt(t,e===`green`?Er.green:Dr.green)});for(let e of this.lamps)e.instanceColor.needsUpdate=!0}},Er={red:new y(3.2,.25,.15),yellow:new y(3,1.6,.1),green:new y(.2,3,.9)},Dr={red:new y(.16,.03,.03),yellow:new y(.14,.1,.02),green:new y(.02,.12,.06)};function Or(e,t,n){let r=((n+e.offset)%wr+wr)%wr-(t===0?0:19);return r>=0&&r<Cr?`green`:r>=Cr&&r<17?`yellow`:`red`}var kr=[[`01`,55],[`10`,18],[`30`,4],[`40`,4],[`50`,3],[`60`,3],[`70`,3],[`80`,3],[`20`,2],[`25`,1],[`75`,1],[`85`,1],[`90`,1],[`95`,1]],Ar=`ABCDEFHKLMNOPQRSTUVXYZ`,jr=[{region:`10`,main:`777 ZZZ`},{region:`01`,main:`888 BBB`},{region:`01`,main:`777 RRR`},{region:`01`,main:`O 001 OQ`},{region:`01`,main:`001 AAA`},{region:`01`,main:`A 777 AA`},{region:`01`,main:`S 007 SS`},{region:`10`,main:`999 XXX`}],Mr=e=>{let t=Math.random()*e.reduce((e,[,t])=>e+t,0);for(let[n,r]of e)if((t-=r)<=0)return n;return e[0][0]},Nr=()=>Ar[Math.floor(Math.random()*22)],Pr=()=>String(Math.floor(Math.random()*999)+1).padStart(3,`0`);function Fr(){let e=Math.random();if(e<.1)return jr[Math.floor(Math.random()*jr.length)];let t=Mr(kr);return e<.25?{region:t,main:`${Pr()} ${Nr()}${Nr()}${Nr()}`}:{region:t,main:`${Nr()} ${Pr()} ${Nr()}${Nr()}`}}var Ir=[{name:`cobalt`,weight:65,pace:1,plateY:[.45,.5],mass:1250,off:!1},{name:`spark`,weight:40,pace:.97,plateY:[.36,.78],mass:900,off:!1}];async function Lr(){let e=new oe().setMeshoptDecoder(_e),t=t=>e.loadAsync(`./models/${t}`).then(e=>e.scene);return Promise.all(Ir.filter(e=>!e.off).map(async e=>{let[n,r]=await Promise.all([t(`${e.name}_ai.glb`),t(`${e.name}_ai_near.glb`)]);return Br(e,n,r)}))}function Rr(e){e.updateMatrixWorld(!0);let t=e.getObjectByName(`wheel_fl`),n=[],r=[];return e.traverse(e=>{if(!(e instanceof x))return;let i=e.material.name;e.parent===t?r.push({geo:Vr(e.geometry,e.matrix),role:i}):n.push({geo:Vr(e.geometry,e.matrixWorld),role:i})}),{body:n,wheel:r}}function zr(e){let t=new b(e,e,.2,14,1).rotateZ(Math.PI/2),n=new b(e*.64,e*.64,.012,14,1).rotateZ(Math.PI/2).translate(.101,0,0);return[{geo:t,role:`tyre`},{geo:n,role:`rim`}]}function Br(e,t,n){let r=[Rr(t),Rr(n)],i=t.userData.hubs,a=[`fl`,`fr`,`rl`,`rr`].map((e,t)=>(i?new L(...i[e]):null)??new L(t%2?-ct:ct,at,t<2?ot:st));r[0].wheel=zr(a[0].y);let o=new ue;for(let e of r[0].body)e.geo.computeBoundingBox(),o.union(e.geo.boundingBox);let s=(o.max.z-o.min.z)/2,c=.05,l=r[0].body.filter(e=>e.role!==`glass`&&e.role!==`lens`).map(e=>new x(e.geo)),u=new xe,d=(e,t)=>(u.set(e,t),u.intersectObjects(l,!1)[0]?.point),[f,p]=e.plateY,m=d(new L(0,p,-4),new L(0,0,1)),h=d(new L(0,f,4),new L(0,0,-1));return{name:e.name,lods:r,hubs:a,wheelRadius:a[0].y,wheelbase:a[0].z-a[2].z,half:s,halfWidth:Math.min(o.max.x,-o.min.x)-.04,halfHeight:(o.max.y-c)/2,centerY:c+(o.max.y-c)/2,plates:{rear:new L(0,p,(m?.z??-s)-.012),front:new L(0,f,(h?.z??s)+.012)},weight:e.weight,pace:e.pace,mass:e.mass}}function Vr(e,t){let n=new T;for(let[t,r]of Object.entries(e.attributes)){let e=new Float32Array(r.count*r.itemSize);for(let t=0;t<r.count;t++)for(let n=0;n<r.itemSize;n++)e[t*r.itemSize+n]=r.getComponent(t,n);n.setAttribute(t,new N(e,r.itemSize))}return e.index&&n.setIndex(e.index.clone()),n.applyMatrix4(t),n.attributes.normal||n.computeVertexNormals(),n}var Hr={a:2,b:3.2,s0:2.4,T:1.25},Ur=70,Wr=4.5,Gr=90,Kr=240,qr=300,Jr=[[`#c41e24`,12],[`#ffb300`,11],[`#0055b8`,11],[`#18191c`,10],[`#f4f5f7`,10],[`#216335`,9],[`#e65100`,9],[`#c8ccd0`,9],[`#7a8089`,8],[`#c5a059`,8],[`#0097a7`,7],[`#781832`,7],[`#4a148c`,6]],J={x:0,z:0,hx:0,hz:0},Yr=new c,Xr=new c,Zr=new c,Qr=new A,$r=new L(0,1,0),ei=new L(1,1,1),ti=new L,ni=6,ri=30,ii=e=>e.cars,ai=4,oi=class{signals;templates;capacity;cars=[];free=[];target=30;spawnTimer=0;filled=!1;night=0;lods=[];modelPick;plates;onHonk=()=>{};laneMid;pedBlock=()=>!1;paceScale=1;ringNodes=new Map;constructor(e,t,n,r,i=48){this.signals=n,this.templates=r,this.capacity=i;for(let e=i-1;e>=0;e--)this.free.push(e);this.laneMid=t.lanes.map(e=>(e.pose(e.length/2,J),{lane:e,x:J.x,z:J.z}));for(let e of t.lanes)e.yields&&e.to&&this.ringNodes.set(e.to.id,(t.incoming.get(e.to.id)??[]).filter(e=>e.road.kind===`ring`));this.plates=this.makePlates(e);let a=li();for(let t of r)this.lods.push(t.lods.map((t,n)=>{let r=n?ni:i,o=(t,n,r)=>t.map(t=>{let i=new v(t.geo,a[t.role]??a.black,n);return i.frustumCulled=!1,i.castShadow=r,i.receiveShadow=!0,i.count=0,[`paint`,`tail`,`brake`,`head`].includes(t.role)&&(i.instanceColor=new f(new Float32Array(n*3).fill(1),3)),e.add(i),i}),s=o(t.body,r,!0);n||this.farBodies.push(...s);let c=e=>t.body[e].role;return{body:s,wheel:o(t.wheel,r*4,!1),n:0,paint:s.filter((e,t)=>c(t)===`paint`),tail:s.filter((e,t)=>c(t)===`tail`||c(t)===`brake`),head:s.filter((e,t)=>c(t)===`head`)}}));this.modelPick=r.map((e,t)=>[t,e.weight])}farBodies=[];setQuality(e){for(let t of this.farBodies)t.castShadow=e===`high`}setDensity(e){this.target=Math.min(e,this.capacity)}makePlates(e){let t=document.createElement(`canvas`);t.width=ai*Qe/2,t.height=Math.ceil(this.capacity/ai)*224/2;let n=new we(t);n.colorSpace=P,n.anisotropy=4;let r=Math.ceil(this.capacity/ai),a=new d({map:n,color:`#d6d6d6`,roughness:.6});a.onBeforeCompile=e=>{e.vertexShader=`attribute float aCell;
`+e.vertexShader.replace(`#include <uv_vertex>`,`#include <uv_vertex>
        vMapUv = vec2((mod(aCell, ${ai}.0) + uv.x) / ${ai}.0, 1.0 - (floor(aCell / ${ai}.0) + 1.0 - uv.y) / ${r}.0);`)};let o=new w(.52,.112),s=new f(new Float32Array(this.capacity),1);s.setUsage(i),o.setAttribute(`aCell`,s);let c=()=>{let t=new v(o,a,this.capacity);return t.frustumCulled=!1,t.count=0,e.add(t),t};return{front:c(),rear:c(),atlas:t.getContext(`2d`),tex:n,cells:s}}drawPlate(e){let{atlas:t,tex:n}=this.plates,r=Fr();t.setTransform(.5,0,0,.5,e%ai*Qe/2,Math.floor(e/ai)*224/2),$e(t,r.region,r.main),t.setTransform(1,0,0,1,0,0),n.needsUpdate=!0}setNight(e){this.night=e}step(e,t,n){for(let e=this.cars.length-1;e>=0;e--){let t=this.cars[e],r=Math.hypot(t.x-n.x,t.z-n.z);(r>qr||t.stuck>40&&r>50||t.knocked&&t.still>2&&r>70||this.cars.length>this.target)&&this.remove(e)}if(this.spawnTimer-=e,this.cars.length<this.target&&this.spawnTimer<=0){let e=this.filled?1:this.target;for(let t=0;t<e&&this.cars.length<this.target;t++)this.spawn(n,this.filled?Gr:35);this.filled=!0,this.spawnTimer=.15}for(let r of this.cars)r.knocked?this.tumble(r,e):this.drive(r,e,t,n)}drive(e,t,n,r){let i=this.templates[e.model],a=1/0,o=0,s=!1,c=e.seg.speed*e.pace*this.paceScale,l=(e,t)=>{e<a&&(a=e,o=t)};for(let t of ii(e.seg))t!==e&&t.u>e.u&&l(t.u-e.u-this.half(t)-i.half,t.v);let u=e.seg.length-e.u,d=(t,r,a)=>{if(t.kind!==`lane`)return;let o=t,s=r-Wr-i.half;if(s<-.5)return;let c=this.signals.state(o,n),u=e.v*e.v/7;(c===`red`||c===`yellow`&&s>u||o.yields&&o.to&&this.ringBusy(o.to.id)||this.pedBlock(o,!0)||a?.kind===`connector`&&(this.junctionBusy(a)||this.pedBlock(a.to,!1)))&&l(s,0)};d(e.seg,u,e.plan[0]);for(let t=0;t<e.plan.length;t++){let n=e.plan[t];if(u>Ur)break;n.speed<c&&(c=Math.min(c,Math.sqrt(n.speed*n.speed+4.4*Math.max(0,u-i.half))));for(let e of ii(n))l(u+e.u-this.half(e)-i.half,e.v);u+=n.length,d(n,u,e.plan[t+1])}let f=Math.sin(e.yaw),p=Math.cos(e.yaw);{let t=r.x-e.x,n=r.z-e.z,o=t*f+n*p,c=-t*p+n*f;if(o>0&&o<40&&Math.abs(c)<1.6){let e=a;l(o-2.3-i.half,Math.max(0,r.vx*f+r.vz*p)),s=a<e}}for(let t of this.cars){if(t===e)continue;let n=t.x-e.x,r=t.z-e.z;if(Math.abs(n)>14||Math.abs(r)>14)continue;let a=n*f+r*p,o=-n*p+r*f;Math.sin(t.yaw)*f+Math.cos(t.yaw)*p>.3&&a>0&&a<12&&Math.abs(o)<1.4?l(a-this.half(t)-i.half,t.v):t.knocked&&a>0&&a<16&&Math.abs(o)<2.2&&l(a-this.half(t)-i.half,0)}let m=e.v,h=Hr.a*(1-(m/Math.max(.5,c))**4);if(a<1/0){let e=Hr.s0+m*Hr.T+m*(m-o)/(2*Math.sqrt(Hr.a*Hr.b));h-=Hr.a*(Math.max(0,e)/Math.max(.2,a))**2}let g=a<2.5?-9:Math.min(e.acc,0)-14*t;for(h=Math.max(g,-7.5,Math.min(Hr.a,h)),a<1.2&&(h=-9),e.honkWait-=t,e.flash=Math.max(0,e.flash-t),e.blocked=s&&e.v<.5?e.blocked+t:0,s&&e.honkWait<=0&&(h<-3.5||e.blocked>3)&&(this.onHonk(e.x,e.z,e.pitch,h<-3.5?1:2),e.flash=.9,e.honkWait=5+Math.random()*4,e.blocked=0),e.acc=h,e.v=Math.max(0,m+h*t),a<.3&&(e.v=Math.min(e.v,.5)),e.stuck=e.v<.2?e.stuck+t:0,e.u+=e.v*t;e.u>=e.seg.length;){let t=e.plan.shift();if(!t){e.u=e.seg.length,e.v=0;break}e.u-=e.seg.length,ii(e.seg).delete(e),e.seg=t,ii(e.seg).add(e),this.extendPlan(e)}e.px=e.x,e.pz=e.z,e.pyaw=e.yaw,e.seg.pose(e.u,J),e.x=J.x,e.z=J.z;let _=Math.atan2(J.hx,J.hz)-e.pyaw;_=Math.atan2(Math.sin(_),Math.cos(_)),e.yaw=e.pyaw+_;let v=_/t,y=e.v>.5?Math.atan(v*i.wheelbase/e.v):e.steer;e.steer+=(Math.max(-.55,Math.min(.55,y))-e.steer)*Math.min(1,t*8),e.spin+=e.v*t/i.wheelRadius,Qr.setFromAxisAngle($r,e.yaw),e.body.setNextKinematicTranslation({x:e.x,y:i.centerY,z:e.z}),e.body.setNextKinematicRotation({x:Qr.x,y:Qr.y,z:Qr.z,w:Qr.w})}bumped(e,t,n){let r=e.parent(),i=r&&this.cars.find(e=>e.body.handle===r.handle);if(i)return i.honkWait<=0&&(this.onHonk(i.x,i.z,i.pitch,2),i.flash=1.3,i.honkWait=4),!i.knocked&&t>.2?(this.knock(i,n),this.templates[i.model].mass):0}knock(e,t){ii(e.seg).delete(e),e.knocked=.001,e.still=0,e.body.setBodyType(B.RigidBodyType.Dynamic,!0),e.body.setLinearDamping(.3),e.body.setAngularDamping(1.6);let n=this.templates[e.model],r=Math.sin(e.yaw),i=Math.cos(e.yaw);e.body.setLinvel({x:r*e.v,y:0,z:i*e.v},!0);let a=t.mass*.95/(t.mass+n.mass)*n.mass;e.body.applyImpulseAtPoint({x:t.vx*a,y:0,z:t.vz*a},{x:t.x,y:n.centerY,z:t.z},!0),e.v=0}tumble(e,t){let n=this.templates[e.model];e.knocked+=t,e.flash=Math.max(0,e.flash-t),e.honkWait-=t;let r=e.body.translation(),i=e.body.rotation(),a=e.body.linvel(),o=e.body.angvel();e.px=e.x,e.pz=e.z,e.pyaw=e.yaw,e.x=r.x,e.z=r.z,e.quat.set(i.x,i.y,i.z,i.w);let s=ti.set(0,0,1).applyQuaternion(e.quat);e.yaw=Math.atan2(s.x,s.z);let c=Math.hypot(a.x,a.z);if(e.spin+=c*t/n.wheelRadius,e.still=c<.25&&Math.hypot(o.x,o.y,o.z)<.25?e.still+t:0,e.still<2||e.seg.kind!==`lane`)return;let l=e.seg,u=1/0,d=0;for(let t=Math.max(0,e.u-15);t<=Math.min(l.length,e.u+25);t+=.5){l.pose(t,J);let n=Math.hypot(J.x-e.x,J.z-e.z);n<u&&(u=n,d=t)}l.pose(d,J);let f=Math.sin(e.yaw)*J.hx+Math.cos(e.yaw)*J.hz,p=ti.set(0,1,0).applyQuaternion(e.quat).y>.95;u>2||f<.85||!p||(e.body.setBodyType(B.RigidBodyType.KinematicPositionBased,!0),e.u=d,e.v=0,e.knocked=0,ii(l).add(e),e.yaw=Math.atan2(J.hx,J.hz),e.x=J.x,e.z=J.z,Qr.setFromAxisAngle($r,e.yaw),e.body.setNextKinematicTranslation({x:e.x,y:n.centerY,z:e.z}),e.body.setNextKinematicRotation({x:Qr.x,y:Qr.y,z:Qr.z,w:Qr.w}))}junctionBusy(e){for(let t of e.conflicts){if(ii(t).size)return!0;if(e.turn===`left`&&t.turn!==`left`){let e=t.from;for(let n of ii(e))if(n.plan[0]===t&&e.length-n.u<24&&n.v>1.5)return!0}}return!1}ringBusy(e){for(let t of this.ringNodes.get(e)??[]){for(let e of ii(t))if(t.length-e.u<24)return!0;for(let e of t.next)if(ii(e).size)return!0}return!1}extendPlan(e){for(;e.plan.length<4;){let t=e.plan.length?e.plan[e.plan.length-1]:e.seg;if(t.kind===`connector`){e.plan.push(t.to);continue}let n=t;if(!n.next.length)return;let r=n.next.map(e=>{let t=e.turn===`straight`?3:e.turn===`uturn`?1:1.1;return(e.turn===`right`?n.index===n.lanes-1:e.turn!==`left`||n.index===0)?t:t*.12}),i=Math.random()*r.reduce((e,t)=>e+t,0),a=n.next[0];for(let e=0;e<r.length;e++)if(i-=r[e],i<=0){a=n.next[e];break}e.plan.push(a)}}spawn(e,t){let n=this.free.pop();if(n===void 0)return;let r=this.laneMid.filter(n=>{let r=Math.hypot(n.x-e.x,n.z-e.z);return r>t&&r<Kr&&n.lane.length>16});for(let i=0;i<8&&r.length;i++){let{lane:i}=r[Math.floor(Math.random()*r.length)],a=4+Math.random()*(i.length-12);if([...ii(i)].some(e=>Math.abs(e.u-a)<14)||(i.pose(a,J),Math.hypot(J.x-e.x,J.z-e.z)<t))continue;let o=si(this.modelPick),s=this.templates[o],c=Math.atan2(J.hx,J.hz);Qr.setFromAxisAngle($r,c);let l=V.createRigidBody(B.RigidBodyDesc.kinematicPositionBased().setTranslation(J.x,s.centerY,J.z).setRotation({x:Qr.x,y:Qr.y,z:Qr.z,w:Qr.w}));V.createCollider(B.ColliderDesc.cuboid(s.halfWidth,s.halfHeight,s.half-.05).setFriction(.18).setDensity(s.mass/(8*s.halfWidth*s.halfHeight*(s.half-.05))).setCollisionGroups(Ie(2,65535)),l);let u={slot:n,model:o,seg:i,u:a,v:i.speed*.6,acc:0,plan:[],pace:(.82+Math.random()*.25)*s.pace,body:l,x:J.x,z:J.z,yaw:c,px:J.x,pz:J.z,pyaw:c,spin:0,steer:0,stuck:0,honkWait:0,blocked:0,pitch:.85+Math.random()*.35,flash:0,knocked:0,still:0,quat:new A,color:ci()};ii(i).add(u),this.extendPlan(u),this.cars.push(u),this.drawPlate(n);return}this.free.push(n)}remove(e){let t=this.cars[e];ii(t.seg).delete(t),V.removeRigidBody(t.body),this.free.push(t.slot),this.cars.splice(e,1)}render(e,t){let n=new y(3,.12,.08),r=new y(1.3,.05,.04),i=new y(.32,.03,.03),a=new y(2.6,2.5,2.2),o=new y(.75,.77,.8),s=new y(6,6,5.4),c=this.night>.4?r:i,l=this.night>.4?a:o,u=new Set(this.cars.map(e=>[Math.hypot(e.x-t.x,e.z-t.z),e]).filter(([e])=>e<ri).sort((e,t)=>e[0]-t[0]).slice(0,ni).map(([,e])=>e));for(let e of this.lods)for(let t of e)t.n=0;let d=0;for(let t of this.cars){let r=this.templates[t.model],i=this.lods[t.model][u.has(t)&&this.lods[t.model][1].n<ni?1:0],a=i.n++,o=t.px+(t.x-t.px)*e,f=t.pz+(t.z-t.pz)*e,p=t.pyaw+(t.yaw-t.pyaw)*e;if(t.knocked){let e=ti.set(0,.03-r.centerY,0).applyQuaternion(t.quat),n=t.body.translation();Yr.compose(e.add(new L(n.x,n.y,n.z)),t.quat,ei)}else Yr.compose(ti.set(o,.03,f),Qr.setFromAxisAngle($r,p),ei);for(let e of i.body)e.setMatrixAt(a,Yr);for(let e of i.paint)e.setColorAt(a,t.color);let m=t.acc<-.8||t.v<.3;for(let e of i.tail)e.setColorAt(a,m?n:c);let h=t.flash>0&&Math.floor(t.flash*4.4)%2==0;for(let e of i.head)e.setColorAt(a,h?s:l);r.hubs.forEach((e,n)=>{let r=e.x<0;Xr.copy(Yr).multiply(Zr.makeTranslation(e.x,e.y,e.z)),n<2&&Xr.multiply(Zr.makeRotationY(t.steer)),r&&Xr.multiply(Zr.makeRotationY(Math.PI)),Xr.multiply(Zr.makeRotationX(r?-t.spin:t.spin));for(let e of i.wheel)e.setMatrixAt(a*4+n,Xr)});let g=r.plates;this.plates.front.setMatrixAt(d,Xr.copy(Yr).multiply(Zr.makeTranslation(g.front.x,g.front.y,g.front.z))),this.plates.rear.setMatrixAt(d,Xr.copy(Yr).multiply(Zr.makeTranslation(g.rear.x,g.rear.y,g.rear.z)).multiply(Zr.makeRotationY(Math.PI))),this.plates.cells.setX(d,t.slot),d++}for(let e of this.lods)for(let t of e){for(let e of t.body)e.count=t.n,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0);for(let e of t.wheel)e.count=t.n*4,e.instanceMatrix.needsUpdate=!0}let{front:f,rear:p,cells:m}=this.plates;f.count=p.count=d,f.instanceMatrix.needsUpdate=p.instanceMatrix.needsUpdate=m.needsUpdate=!0}half(e){return this.templates[e.model].half}get count(){return this.cars.length}vehicles(e){for(let t of this.cars)if(t.knocked){let n=t.body.linvel();e.push({x:t.x,z:t.z,vx:n.x,vz:n.z})}else e.push({x:t.x,z:t.z,vx:Math.sin(t.yaw)*t.v,vz:Math.cos(t.yaw)*t.v});return e}};function si(e){let t=Math.random()*e.reduce((e,[,t])=>e+t,0);for(let[n,r]of e)if((t-=r)<=0)return n;return e[0][0]}function ci(){let e=Jr.reduce((e,[,t])=>e+t,0),t=Math.random()*e;for(let[e,n]of Jr)if(t-=n,t<=0)return new y(e);return new y(Jr[0][0])}function li(){let e=(e,t,n=0)=>new d({color:e,roughness:t,metalness:n}),t=()=>new C({toneMapped:!1}),n=e(`#d9dde1`,.2,.9);return{paint:new s({color:`#ffffff`,roughness:.34,metalness:0,clearcoat:.8,clearcoatRoughness:.08,envMapIntensity:.7}),glass:new d({color:`#141a20`,roughness:.05,metalness:.1,envMapIntensity:1.1}),black:e(`#16181b`,.6),lens:new d({color:`#dfe6ec`,roughness:.05,metalness:0,transparent:!0,opacity:.25,depthWrite:!1}),trim:e(`#4a4d52`,.5,.3),chrome:n,rim:e(`#c9ccd0`,.3,.85),tyre:e(`#1b1c1e`,.92),disc:e(`#55585c`,.45,.8),head:t(),tail:t(),brake:t(),fog:e(`#cfd8e0`,.1,.4),indL:e(`#c9a77a`,.3),indR:e(`#c9a77a`,.3),reverse:e(`#d9d9d9`,.3)}}var ui=500,di=4e3,fi=class{car;smoke;sPos=new Float32Array(ui*3);sVel=new Float32Array(ui*3);sLife=new Float32Array(ui);sMax=new Float32Array(ui);sSize=new Float32Array(ui);sAlpha=new Float32Array(ui);sNext=0;skid;kPos=new Float32Array(di*4*3);kAlpha=new Float32Array(di*4);kNext=0;lastMark=[null,null,null,null];flame;flames=[];flameLight;flameT=0;constructor(e,t){this.car=t;let n=new T;n.setAttribute(`position`,new N(this.sPos,3).setUsage(i)),n.setAttribute(`size`,new N(this.sSize,1).setUsage(i)),n.setAttribute(`alpha`,new N(this.sAlpha,1).setUsage(i));let a=new me({transparent:!0,depthWrite:!1,uniforms:{color:{value:new y(`#22252c`)},scale:{value:innerHeight/2}},vertexShader:`attribute float size; attribute float alpha; varying float vA; uniform float scale;
        void main(){ vA = alpha; vec4 mv = modelViewMatrix * vec4(position,1.0); gl_PointSize = size * scale / -mv.z; gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform vec3 color; varying float vA;
        void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d); if (r > 0.5) discard;
          float a = smoothstep(0.5, 0.0, r) * vA; gl_FragColor = vec4(color, a); }`});this.smoke=new _(n,a),this.smoke.frustumCulled=!1,this.smoke.renderOrder=3,e.add(this.smoke);let o=new T;o.setAttribute(`position`,new N(this.kPos,3).setUsage(i)),o.setAttribute(`alpha`,new N(this.kAlpha,1).setUsage(i));let s=[];for(let e=0;e<di;e++)s.push(e*4,e*4+1,e*4+2,e*4+1,e*4+3,e*4+2);o.setIndex(s);let c=new me({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6,vertexShader:`attribute float alpha; varying float vA; void main(){ vA = alpha; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`varying float vA; void main(){ gl_FragColor = vec4(0.03,0.03,0.035, vA); }`});this.skid=new x(o,c),this.skid.frustumCulled=!1,this.skid.renderOrder=1,e.add(this.skid),this.flame=new m;let l=new x(new r(.06,.45,12,1,!0).rotateX(-Math.PI/2).translate(0,0,-.22),new C({color:`#ffb347`,transparent:!0,opacity:.95,blending:2,depthWrite:!1,side:2})),u=new x(new r(.035,.18,10,1,!0).rotateX(-Math.PI/2).translate(0,0,-.08),new C({color:`#6fb6ff`,transparent:!0,opacity:.9,blending:2,depthWrite:!1,side:2}));this.flame.add(l,u),this.flame.visible=!1,this.flameLight=new te(`#ff9a3c`,0,6,2),this.attach()}attach(){let e=this.car.model.exhaustTips;this.flames.forEach(e=>e.removeFromParent()),this.flames=e.map(e=>{let t=this.flame.clone();return t.position.copy(e),t});let t=e.reduce((e,t)=>e.add(t),new L).divideScalar(e.length);this.flameLight.position.copy(t).add(new L(0,.1,-.4)),this.car.model.root.add(...this.flames,this.flameLight)}backfire(e){this.flameT=.07+e*.07;for(let t of this.flames){t.visible=!0;let n=.8+e*1.1+Math.random()*.4;t.scale.set(n,n,n*(.8+Math.random()*.6)),t.rotation.z=Math.random()*Math.PI}this.flameLight.intensity=6+e*14}emitSmoke(e,t,n){let r=this.sNext;this.sNext=(this.sNext+1)%ui,this.sPos.set([e.x+(Math.random()-.5)*.3,e.y+.15,e.z+(Math.random()-.5)*.3],r*3),this.sVel.set([t.x*.3+(Math.random()-.5)*1.2,.6+Math.random()*.8,t.z*.3+(Math.random()-.5)*1.2],r*3),this.sMax[r]=this.sLife[r]=1.6+Math.random()*1.6,this.sSize[r]=.6,this.sAlpha[r]=.52*n}addMark(e,t,n){let r=this.lastMark[e];if(!r||r.distanceTo(t)>1.5){this.lastMark[e]=t.clone();return}if(r.distanceTo(t)<.25)return;let i=t.clone().sub(r).setY(0).normalize(),a=new L(-i.z,0,i.x).multiplyScalar(.095),o=this.kNext;this.kNext=(this.kNext+1)%di,[r.clone().add(a),r.clone().sub(a),t.clone().add(a),t.clone().sub(a)].forEach((e,t)=>this.kPos.set([e.x,.065,e.z],(o*4+t)*3));let s=this.kAlpha[(o-1+di)%di*4+2]||n;this.kAlpha.set([s,s,n,n],o*4),this.lastMark[e]=t.clone(),this.skid.geometry.getAttribute(`position`).needsUpdate=!0,this.skid.geometry.getAttribute(`alpha`).needsUpdate=!0}update(e){let t=this.car,n=t.body.linvel(),r=new L(n.x,n.y,n.z),i=0;for(let e=0;e<4;e++){let n=t.wheelSlip[e];if(i=Math.max(i,n),!t.wheelContact[e]||n<2.2){this.lastMark[e]=null;continue}let a=Math.min(1,(n-2.2)/5);this.addMark(e,t.wheelPoints[e],.25+a*.45),Math.random()<a*1.4&&this.emitSmoke(t.wheelPoints[e],r,.4+a)}if(t.throttle>.15&&this.car.model.exhaustTips.length>0&&Math.random()<t.throttle*.45){let tips=this.car.model.exhaustTips,tip=tips[Math.floor(Math.random()*tips.length)],wTip=tip.clone().applyQuaternion(t.curRot).add(t.position);this.emitSmoke(wTip,r,.4+t.throttle*.4)}for(let t=0;t<ui;t++){if(this.sLife[t]<=0){this.sAlpha[t]=0;continue}this.sLife[t]-=e;let n=1-this.sLife[t]/this.sMax[t];this.sVel[t*3+1]*=.985,this.sVel[t*3]*=.97,this.sVel[t*3+2]*=.97,this.sPos[t*3]+=this.sVel[t*3]*e,this.sPos[t*3+1]+=this.sVel[t*3+1]*e,this.sPos[t*3+2]+=this.sVel[t*3+2]*e,this.sSize[t]=.7+n*4.2,this.sAlpha[t]=Math.max(0,(1-n)*.48*Math.min(1,n*8))}let a=this.smoke.geometry;if(a.getAttribute(`position`).needsUpdate=!0,a.getAttribute(`size`).needsUpdate=!0,a.getAttribute(`alpha`).needsUpdate=!0,this.smoke.material.uniforms.scale.value=innerHeight/2,this.flameT>0&&(this.flameT-=e,this.flameT<=0)){for(let e of this.flames)e.visible=!1;this.flameLight.intensity=0}return i}setSmokeColor(e){this.smoke.material.uniforms.color.value.set(e>.5?`#121418`:`#22252c`)}},pi=`
class EngineSynth extends AudioWorkletProcessor {
  static get parameterDescriptors() {
    return [
      { name: 'rpm', defaultValue: 850, automationRate: 'k-rate' },
      { name: 'throttle', defaultValue: 0, automationRate: 'k-rate' },
      { name: 'cyl', defaultValue: 4, automationRate: 'k-rate' },
    ];
  }
  constructor() {
    super();
    this.phase = 0; this.cyl = 0; this.pulse = 0;
    this.r1 = [0, 0]; this.r2 = [0, 0]; this.r3 = [0, 0];
    this.lp = 0; this.dc = 0; this.rpmS = 850; this.thrS = 0;
    this.imb = [1.0, 0.84, 0.95, 0.89];
    // cross-plane V8: uneven pulses along each bank give the burble
    this.imb8 = [1.0, 0.66, 0.93, 0.74, 0.97, 0.62, 0.9, 0.79];
  }
  coef(freq, q) {
    const w = 2 * Math.PI * freq / sampleRate;
    const r = Math.exp(-Math.PI * freq / (q * sampleRate));
    return [2 * r * Math.cos(w), r * r, (1 - r * r) * 0.5];
  }
  process(inputs, outputs, params) {
    const out = outputs[0];
    const ch = out[0];
    const rpmT = params.rpm[0], thrT = params.throttle[0];
    const v8 = params.cyl[0] > 6;
    for (let i = 0; i < ch.length; i++) {
      this.rpmS += (rpmT - this.rpmS) * 0.002;
      this.thrS += (thrT - this.thrS) * 0.002;
      const rpm = this.rpmS, thr = this.thrS;
      if ((i & 63) === 0) {
        // a big V8 has a lower, longer exhaust: deeper resonances
        this.R1 = v8 ? this.coef(44 + rpm * 0.008, 1.9) : this.coef(62 + rpm * 0.011, 1.7);
        this.R2 = v8 ? this.coef(160 + rpm * 0.038, 4) : this.coef(230 + rpm * 0.05, 4.5);
        this.R3 = v8 ? this.coef(820 + rpm * 0.07, 3.2) : this.coef(1100 + rpm * 0.09, 3.5);
      }
      const f = rpm / 120 * (v8 ? 8 : 4); // firing frequency: rpm/60 * cylinders/2
      this.phase += f / sampleRate;
      if (this.phase >= 1) {
        this.phase -= 1;
        this.cyl = (this.cyl + 1) % (v8 ? 8 : 4);
        const load = 0.28 + 0.72 * thr;
        this.pulse = load * (v8 ? this.imb8 : this.imb)[this.cyl] * (0.86 + Math.random() * 0.28) * (v8 ? 1.15 : 1);
      }
      let x = this.pulse;
      this.pulse *= v8 ? 0.83 - 0.1 * thr : 0.78 - 0.12 * thr;
      const n = Math.random() * 2 - 1;
      x += n * (0.015 + 0.09 * thr) * (this.pulse * 5 + 0.12);
      const R1 = this.R1, R2 = this.R2, R3 = this.R3;
      const y1 = R1[2] * x * 9 + R1[0] * this.r1[0] - R1[1] * this.r1[1];
      this.r1[1] = this.r1[0]; this.r1[0] = y1;
      const y2 = R2[2] * x * 7 + R2[0] * this.r2[0] - R2[1] * this.r2[1];
      this.r2[1] = this.r2[0]; this.r2[0] = y2;
      const y3 = R3[2] * x * 4 + R3[0] * this.r3[0] - R3[1] * this.r3[1];
      this.r3[1] = this.r3[0]; this.r3[0] = y3;
      let s = y1 * (1.1 - 0.55 * rpm / 7000) + y2 * (0.8 + 0.4 * rpm / 7000) + y3 * (0.12 + 0.45 * thr);
      this.lp += (n - this.lp) * 0.06;
      s += this.lp * 0.06 * thr * (rpm / 6000);
      this.dc += (s - this.dc) * 0.0008;
      s -= this.dc;
      s = Math.tanh(s * 0.28) * 0.6 * (0.5 + 0.5 * thr);
      for (let c = 0; c < out.length; c++) out[c][i] = s;
    }
    return true;
  }
}
registerProcessor('engine-synth', EngineSynth);
`,mi=[{key:`idle`,file:`v8_idle.wav`,rpm:810},{key:`on`,file:`v8_on.wav`,rpm:5570},{key:`off`,file:`v8_off.wav`,rpm:5581}],hi=(e,t,n)=>{let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)},gi=class{ctx;master;engineBus;engineMuffle;sfxBus;radioBus;radioAnalyser;radioFilter;reverbSend;engine=null;synthGain;layers=null;loadingSamples=!1;cylinders=4;whistle;whistle2;whistleGain;whooshGain;whooshFilter;windGain;skidGain;skidOsc;hornGain;rainGain;rainFilter;pumpGain;noiseBuf;popBufs=[];tickBufs=[];hitBank;lastHit={};shiftBuf;ready=!1;volumes={master:.8,engine:.9,radio:.7,sfx:.9};tickFlip=!1;starting=null;async start(){this.starting??=this.init(),await this.starting,this.ctx.resume().catch(()=>{})}async init(){this.ctx=new AudioContext({latencyHint:`interactive`});let e=this.ctx,t=e.createDynamicsCompressor();t.threshold.value=-14,t.ratio.value=4,t.attack.value=.004,t.release.value=.2,this.master=e.createGain(),this.master.connect(t).connect(e.destination);let n=e.createConvolver();n.buffer=this.makeImpulse(1.1,2.4),this.reverbSend=e.createGain(),this.reverbSend.gain.value=.18,this.reverbSend.connect(n).connect(this.master),this.engineMuffle=e.createBiquadFilter(),this.engineMuffle.type=`lowpass`,this.engineMuffle.frequency.value=9e3,this.engineBus=e.createGain(),this.engineBus.connect(this.engineMuffle).connect(this.master),this.sfxBus=e.createGain(),this.sfxBus.connect(this.master),this.sfxBus.connect(this.reverbSend),this.radioFilter=e.createBiquadFilter(),this.radioFilter.type=`lowpass`,this.radioFilter.frequency.value=12e3,this.radioBus=e.createGain(),this.radioBus.connect(this.radioFilter).connect(this.master),this.radioAnalyser=e.createAnalyser(),this.radioAnalyser.fftSize=64,this.radioAnalyser.smoothingTimeConstant=.6,this.radioBus.connect(this.radioAnalyser),this.noiseBuf=this.makeNoise(2);for(let e=0;e<5;e++)this.popBufs.push(this.makePop(e));this.tickBufs=[this.makeTick(2400),this.makeTick(1900)],this.hitBank=this.makeHitBank(),this.shiftBuf=this.makeTick(700,.05);try{let t=URL.createObjectURL(new Blob([pi],{type:`application/javascript`}));await e.audioWorklet.addModule(t),this.engine=new AudioWorkletNode(e,`engine-synth`,{outputChannelCount:[2]});let n=e.createBiquadFilter();n.type=`lowshelf`,n.frequency.value=180,n.gain.value=5,this.synthGain=e.createGain(),this.engine.connect(n).connect(this.synthGain).connect(this.engineBus)}catch(e){console.warn(`engine worklet unavailable`,e)}this.whistle=e.createOscillator(),this.whistle2=e.createOscillator(),this.whistle.type=`sine`,this.whistle2.type=`sine`,this.whistleGain=e.createGain(),this.whistleGain.gain.value=0,this.whistle.connect(this.whistleGain),this.whistle2.connect(this.whistleGain),this.whistleGain.connect(this.engineBus),this.whistle.start(),this.whistle2.start(),this.whooshFilter=e.createBiquadFilter(),this.whooshFilter.type=`bandpass`,this.whooshFilter.Q.value=1.4,this.whooshGain=e.createGain(),this.whooshGain.gain.value=0,this.loopNoise().connect(this.whooshFilter).connect(this.whooshGain).connect(this.engineBus);let r=e.createBiquadFilter();r.type=`lowpass`,r.frequency.value=520,this.windGain=e.createGain(),this.windGain.gain.value=0,this.loopNoise().connect(r).connect(this.windGain).connect(this.master);let i=e.createBiquadFilter();i.type=`bandpass`,i.frequency.value=1150,i.Q.value=2.2,this.skidGain=e.createGain(),this.skidGain.gain.value=0,this.loopNoise().connect(i).connect(this.skidGain),this.skidOsc=e.createOscillator(),this.skidOsc.type=`sawtooth`,this.skidOsc.frequency.value=820;let a=e.createBiquadFilter();a.type=`bandpass`,a.frequency.value=900,a.Q.value=6;let o=e.createGain();o.gain.value=.35,this.skidOsc.connect(a).connect(o).connect(this.skidGain),this.skidOsc.start(),this.skidGain.connect(this.sfxBus),this.hornGain=e.createGain(),this.hornGain.gain.value=0;let s=e.createBiquadFilter();s.type=`bandpass`,s.frequency.value=700,s.Q.value=.8;for(let t of[418,502]){let n=e.createOscillator();n.type=`square`,n.frequency.value=t,n.connect(s),n.start()}s.connect(this.hornGain).connect(this.sfxBus);let c=e.createBiquadFilter();c.type=`highpass`,c.frequency.value=900,this.rainFilter=e.createBiquadFilter(),this.rainFilter.type=`lowpass`,this.rainFilter.frequency.value=7e3,this.rainGain=e.createGain(),this.rainGain.gain.value=0,this.loopNoise().connect(c).connect(this.rainFilter).connect(this.rainGain).connect(this.sfxBus),this.pumpGain=e.createGain(),this.pumpGain.gain.value=0;let l=e.createBiquadFilter();l.type=`bandpass`,l.frequency.value=2400,l.Q.value=.7,this.loopNoise().connect(l).connect(this.pumpGain);let u=e.createOscillator();u.type=`sawtooth`,u.frequency.value=98;let d=e.createGain();d.gain.value=.25,u.connect(d).connect(this.pumpGain),u.start(),this.pumpGain.connect(this.sfxBus),this.applyVolumes(),this.ready=!0}applyVolumes(){this.ctx&&(this.master.gain.value=this.volumes.master,this.engineBus.gain.value=this.volumes.engine,this.sfxBus.gain.value=this.volumes.sfx,this.radioBus.gain.value=this.volumes.radio)}suspend(){this.ready&&this.ctx.suspend()}resume(){this.ready&&this.ctx.resume()}async loadSamples(){if(!(this.layers||this.loadingSamples)){this.loadingSamples=!0;try{let e=this.ctx,t=await Promise.all(mi.map(async t=>{let n=await fetch(`./sounds/engine/${t.file}`);return e.decodeAudioData(await n.arrayBuffer())})),n={};mi.forEach((r,i)=>{let a=e.createBufferSource();a.buffer=t[i],a.loop=!0;let o=e.createGain();o.gain.value=0,a.connect(o).connect(this.engineBus),a.start(0,i*.37%t[i].duration),n[r.key]={src:a,gain:o,rpm:r.rpm}}),this.layers=n}catch(e){console.warn(`engine samples unavailable`,e)}finally{this.loadingSamples=!1}}}update(e){if(!this.ready)return;let t=this.ctx.currentTime;if(this.cylinders===0){this.synthGain&&this.synthGain.gain.setTargetAtTime(0,t,.02);if(this.layers){this.layers.idle&&this.layers.idle.gain.gain.setTargetAtTime(0,t,.02);this.layers.on&&this.layers.on.gain.gain.setTargetAtTime(0,t,.02);this.layers.off&&this.layers.off.gain.gain.setTargetAtTime(0,t,.02);}let spd=Math.abs(e.speed);let evPitch=240+spd*38+e.throttle*280;let evVol=(spd<0.3&&e.throttle<0.05)?0:Math.min(0.09,0.008+(spd/55)*0.06+e.throttle*0.035);this.whistle.frequency.setTargetAtTime(evPitch,t,.05);this.whistle2.frequency.setTargetAtTime(evPitch*1.5,t,.05);this.whistleGain.gain.setTargetAtTime(evVol,t,.05);return;}let n=this.cylinders>6;n&&this.loadSamples();let r=n&&this.layers;if(this.engine&&(this.engine.parameters.get(`rpm`).setTargetAtTime(e.rpm,t,.015),this.engine.parameters.get(`throttle`).setTargetAtTime(e.throttle,t,.03),this.engine.parameters.get(`cyl`).value=this.cylinders,this.synthGain.gain.setTargetAtTime(+!r,t,.05)),this.layers){let n=this.layers,i=r?hi(1300,2600,e.rpm):0,a=hi(.06,.45,e.throttle),o=r?.85:0;n.idle.gain.gain.setTargetAtTime(o*(1-i)*(.6+.4*e.throttle),t,.04),n.on.gain.gain.setTargetAtTime(o*i*a*(.55+.45*e.throttle),t,.04),n.off.gain.gain.setTargetAtTime(o*i*(1-a)*.55,t,.06),n.idle.src.playbackRate.setTargetAtTime(Math.min(2.6,Math.max(.85,e.rpm/n.idle.rpm)),t,.02),n.on.src.playbackRate.setTargetAtTime(Math.min(1.4,Math.max(.25,e.rpm/n.on.rpm)),t,.02),n.off.src.playbackRate.setTargetAtTime(Math.min(1.4,Math.max(.25,e.rpm/n.off.rpm)),t,.02)}let i=Math.max(0,e.boost);this.whistle.frequency.setTargetAtTime(2100+i*5200,t,.05),this.whistle2.frequency.setTargetAtTime((2100+i*5200)*1.51,t,.05),this.whistleGain.gain.setTargetAtTime(i**1.6*.03*(.35+e.throttle),t,.06),this.whooshFilter.frequency.setTargetAtTime(1600+i*2800,t,.08),this.whooshGain.gain.setTargetAtTime(i*e.throttle*.12,t,.08);let a=Math.min(60,e.speed);this.windGain.gain.setTargetAtTime((a/40)**2*(e.interior?.05:.12),t,.2),this.skidGain.gain.setTargetAtTime(Math.min(1,e.slip)*.22,t,.04),this.skidOsc.frequency.setTargetAtTime(760+Math.random()*140,t,.02),this.hornGain.gain.setTargetAtTime(e.horn?.22:0,t,.012),this.engineMuffle.frequency.setTargetAtTime(e.interior?2200:9e3,t,.1),this.radioFilter.frequency.setTargetAtTime(e.interior?12e3:2600,t,.1),this.radioBus.gain.setTargetAtTime(this.volumes.radio*(e.interior?1:.55),t,.1);let o=e.rain??0;this.rainGain.gain.setTargetAtTime(o*(e.interior?.16:.1)*(1+Math.min(1,a/30)*.5),t,.4),this.rainFilter.frequency.setTargetAtTime(e.interior?2600:7e3,t,.1)}radioSpectrum(e){return this.ready?(this.radioAnalyser.getByteFrequencyData(e),!0):!1}pump(e){this.ready&&this.pumpGain.gain.setTargetAtTime(e?.05:0,this.ctx.currentTime,.15)}chime(e){if(!this.ready)return;let t=this.ctx,n=t.currentTime,r=(e,r,i,a,o=`sine`)=>{let s=t.createOscillator();s.type=o,s.frequency.value=e;let c=t.createGain();c.gain.setValueAtTime(1e-4,n+r),c.gain.exponentialRampToValueAtTime(a,n+r+.01),c.gain.exponentialRampToValueAtTime(1e-4,n+r+i),s.connect(c).connect(this.master),s.start(n+r),s.stop(n+r+i+.05)},i=(e,r,i,a)=>{let o=t.createBufferSource();o.buffer=this.noiseBuf;let s=t.createBiquadFilter();s.type=`bandpass`,s.frequency.value=a,s.Q.value=1.2;let c=t.createGain();c.gain.setValueAtTime(i,n+e),c.gain.exponentialRampToValueAtTime(1e-4,n+e+r),o.connect(s).connect(c).connect(this.master),o.start(n+e,Math.random()),o.stop(n+e+r+.02)};e===`order`?(r(880,0,.18,.12),r(1318,.14,.3,.12)):e===`cash`?(i(0,.08,.25,3e3),r(1568,.05,.25,.08,`triangle`),r(2093,.12,.4,.08,`triangle`)):e===`fine`?(i(0,.05,.4,4500),i(.07,.04,.3,2500),r(523,.18,.25,.1,`square`),r(392,.42,.35,.1,`square`)):(i(0,.12,.35,600),r(90,0,.12,.2))}pop(e){if(!this.ready)return;let t=this.ctx.createBufferSource();t.buffer=this.popBufs[Math.floor(Math.random()*this.popBufs.length)],t.playbackRate.value=.82+Math.random()*.4;let n=this.ctx.createGain();n.gain.value=.25+e*.75,t.connect(n).connect(this.engineBus),n.connect(this.reverbSend),t.start()}bov(e){if(!this.ready)return;let t=this.ctx,n=t.currentTime,r=t.createBufferSource();r.buffer=this.noiseBuf;let i=t.createBiquadFilter();i.type=`bandpass`,i.Q.value=1.3,i.frequency.setValueAtTime(3600,n),i.frequency.exponentialRampToValueAtTime(1100,n+.45);let a=t.createBiquadFilter();a.type=`highpass`,a.frequency.value=700;let o=t.createGain(),s=.12+e*.35;o.gain.setValueAtTime(1e-4,n),o.gain.exponentialRampToValueAtTime(s,n+.012),o.gain.exponentialRampToValueAtTime(s*.4,n+.18),o.gain.exponentialRampToValueAtTime(1e-4,n+.6),r.connect(i).connect(a).connect(o).connect(this.engineBus),r.start(n,Math.random()),r.stop(n+.65)}honk(e,t,n,r=1){if(!this.ready||e<.01)return;let i=this.ctx,a=i.currentTime,o=i.createBiquadFilter();o.type=`bandpass`,o.frequency.value=700*n,o.Q.value=.8;let s=i.createGain();s.gain.value=0;let c=i.createStereoPanner();c.pan.value=Math.max(-1,Math.min(1,t)),o.connect(s).connect(c).connect(this.sfxBus),c.connect(this.reverbSend);let l=r>1?.16:.45;for(let t=0;t<r;t++){let n=a+t*.24;s.gain.setTargetAtTime(.2*e,n,.01),s.gain.setTargetAtTime(0,n+l,.02)}let u=a+(r-1)*.24+l+.2;for(let e of[418,502]){let t=i.createOscillator();t.type=`square`,t.frequency.value=e*n,t.connect(o),t.start(a),t.stop(u)}}voices=[];lastVoice=-1;voiceBusyUntil=0;async loadVoices(e){if(!this.ready||this.voices.length||!e.length)return;let t=await Promise.all(e.map(async e=>{try{return await this.ctx.decodeAudioData(await(await fetch(e)).arrayBuffer())}catch{return null}}));this.voices=t.filter(e=>!!e)}get hasVoices(){return this.voices.length>0}voice(e,t){if(!this.ready||!this.voices.length||this.ctx.currentTime<this.voiceBusyUntil)return!1;let n=Math.floor(Math.random()*this.voices.length);n===this.lastVoice&&this.voices.length>1&&(n=(n+1)%this.voices.length),this.lastVoice=n;let r=this.ctx.createBufferSource();r.buffer=this.voices[n];let i=this.ctx.createGain();i.gain.value=Math.min(1.2,e*1.4);let a=this.ctx.createStereoPanner();return a.pan.value=Math.max(-1,Math.min(1,t)),r.connect(i).connect(a).connect(this.sfxBus),r.start(),this.voiceBusyUntil=this.ctx.currentTime+r.buffer.duration+1.5,!0}makeHitBank(){let e=this.ctx.sampleRate,t=t=>{let n=Math.floor(e*t.dur),r=this.ctx.createBuffer(1,n,e),i=r.getChannelData(0),a=0,o=t.ring.map(([e,t,n])=>[e*(.9+Math.random()*.2),t,n,Math.random()*6.28]);for(let r=0;r<n;r++){let n=r/e,s=Math.random()*2-1;a+=(s-a)*t.noise[0];let c=Math.sin(2*Math.PI*t.thud[0]*n*(1-n))*Math.exp(-n/t.thud[1])*t.thud[2];c+=a*Math.exp(-n/t.noise[1])*t.noise[2];for(let[e,t,r,i]of o)c+=Math.sin(2*Math.PI*e*n+i)*Math.exp(-n/t)*r;c*=Math.min(1,n/.002),i[r]=Math.tanh(c*t.drive)/Math.tanh(t.drive)}return r},n=(e,n=3)=>Array.from({length:n},()=>t(e())),r=(e,t)=>e+Math.random()*(t-e);return{car:n(()=>({dur:.45,thud:[r(60,80),.07,.9],noise:[.35,.05,.9],ring:[[r(180,260),.06,.25],[r(430,560),.05,.15]],drive:1.6})),wall:n(()=>({dur:.5,thud:[r(40,55),.11,1.2],noise:[.12,.06,.7],ring:[],drive:1.4})),rail:n(()=>({dur:.7,thud:[r(70,90),.05,.7],noise:[.5,.03,.6],ring:[[r(520,700),.18,.22],[r(1150,1500),.12,.12]],drive:1.3})),pole:n(()=>({dur:1.1,thud:[r(80,100),.05,.6],noise:[.5,.025,.5],ring:[[r(240,320),.35,.3],[r(610,760),.25,.18],[r(1300,1700),.12,.08]],drive:1.2})),tree:n(()=>({dur:.9,thud:[r(85,110),.06,.9],noise:[.08,.35,.35],ring:[[r(330,420),.03,.2]],drive:1.3})),bin:n(()=>({dur:.6,thud:[r(110,140),.04,.5],noise:[.45,.02,.4],ring:[[r(170,210),.22,.35],[r(410,470),.15,.22],[r(680,760),.1,.12]],drive:1.2})),cone:n(()=>({dur:.25,thud:[r(140,180),.03,.6],noise:[.25,.02,.35],ring:[],drive:1.1})),person:n(()=>({dur:.35,thud:[r(85,105),.06,1],noise:[.06,.04,.3],ring:[],drive:1.1})),ground:n(()=>({dur:.4,thud:[r(45,60),.08,1],noise:[.15,.04,.4],ring:[],drive:1.3})),body:n(()=>({dur:.4,thud:[r(90,120),.03,.3],noise:[.6,.08,.9],ring:[[r(900,1300),.04,.1]],drive:2.2})),glass:n(()=>({dur:.9,thud:[3e3,.001,0],noise:[.9,.04,.4],ring:Array.from({length:7},()=>[r(2500,7500),r(.05,.3),r(.04,.1)]),drive:1}))}}impact(e,t=`wall`){if(!this.ready||e<=.05)return;let n=this.ctx.currentTime,r=this.lastHit[t];if(r&&n-r.t<.15&&e<r.s*1.3)return;this.lastHit[t]={t:n,s:e};let i=Math.min(1,e/2),a=(e,t,n)=>{let r=this.ctx.createBufferSource();r.buffer=e[Math.floor(Math.random()*e.length)],r.playbackRate.value=n*(.94+Math.random()*.12);let a=this.ctx.createBiquadFilter();a.type=`lowpass`,a.frequency.value=900+9e3*i*i;let o=this.ctx.createGain();o.gain.value=t,r.connect(a).connect(o).connect(this.sfxBus),r.start()},o=.05+.95*i**1.5,s=1.15-.3*i;a(this.hitBank[t],o,s),t!==`cone`&&t!==`person`&&e>.35&&a(this.hitBank.body,o*(t===`car`?.5:.7),s),e>1.2&&t!==`cone`&&t!==`person`&&a(this.hitBank.glass,.25+.5*(i-.6),1)}tick(){if(!this.ready)return;let e=this.ctx.createBufferSource();e.buffer=this.tickBufs[+!!this.tickFlip],this.tickFlip=!this.tickFlip;let t=this.ctx.createGain();t.gain.value=.35,e.connect(t).connect(this.master),e.start()}shift(){if(!this.ready)return;let e=this.ctx.createBufferSource();e.buffer=this.shiftBuf;let t=this.ctx.createGain();t.gain.value=.25,e.connect(t).connect(this.sfxBus),e.start()}loopNoise(){let e=this.ctx.createBufferSource();return e.buffer=this.noiseBuf,e.loop=!0,e.start(0,Math.random()*2),e}makeNoise(e){let t=this.ctx.createBuffer(1,this.ctx.sampleRate*e,this.ctx.sampleRate),n=t.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;return t}makeImpulse(e,t){let n=this.ctx.sampleRate,r=this.ctx.createBuffer(2,n*e,n);for(let e=0;e<2;e++){let i=r.getChannelData(e);for(let e=0;e<i.length;e++)i[e]=(Math.random()*2-1)*(1-e/i.length)**t*(e<n*.01?0:1)}return r}makePop(e){let t=this.ctx.sampleRate,n=Math.floor(t*.16),r=this.ctx.createBuffer(1,n,t),i=r.getChannelData(0),a=70+e*12,o=0;for(let e=0;e<n;e++){let n=e/t,r=Math.random()*2-1;o+=(r-o)*.35;let s=(r-o)*Math.exp(-n/.0045)*1.4,c=o*Math.exp(-n/.018)*1.1,l=Math.sin(2*Math.PI*a*n*(1-n*2))*Math.exp(-n/.032)*.9;i[e]=Math.tanh((s+c+l)*2.4)*.9}return r}makeTick(e,t=.018){let n=this.ctx.sampleRate,r=Math.floor(n*t),i=this.ctx.createBuffer(1,r,n),a=i.getChannelData(0);for(let i=0;i<r;i++){let r=i/n;a[i]=(Math.sin(2*Math.PI*e*r)*.6+(Math.random()*2-1)*.4)*Math.exp(-r/(t/5))}return i}},_i=new URL(`Asl Wayne - Bugun To‘ying-uzAsgP_R.mp3`,import.meta.url).href,vi=new URL(`Asl Wayne - Dard-NJHC90-X.mp3`,import.meta.url).href,yi=new URL(`Asl Wayne - Inon-JC6SwsSv.m4a`,import.meta.url).href,bi=new URL(`Asl Wayne - Memon-CviWKgxp.m4a`,import.meta.url).href,xi=new URL(`Asl Wayne - Sansiz-D0r0XCgg.mp3`,import.meta.url).href,Si=new URL(`Asl Wayne - Sorama-C1YEJ1i1.mp3`,import.meta.url).href,Ci=new URL(`Asl Wayne - Tushunmidi-CYxMoUOY.m4a`,import.meta.url).href,wi=new URL(`Asl Wayne - Yolvora-DUPf2l7B.mp3`,import.meta.url).href,Ti=new URL(`Abdulla Qurbonov - Go‘zal yorim-CnyssvWh.mp3`,import.meta.url).href,Ei=new URL(`DLEJ - Vaqtinchalik shamol-CXmqtc_a.m4a`,import.meta.url).href,Di=new URL(`Mashhurbek Muhammad - Siqilma-CVepddws.mp3`,import.meta.url).href,Oi=new URL(`Sevara Nazarkhan - Meni Sev (Pacman remix)-BM4GIv9o.mp3`,import.meta.url).href,ki=new URL(`Shoxruxbek Ergashev - Go‘zal yorim-XkXmIwvU.mp3`,import.meta.url).href,Ai=Object.assign({"/radio/Asl Wayne radio/Asl Wayne - Bugun To‘ying.mp3":_i,"/radio/Asl Wayne radio/Asl Wayne - Dard.mp3":vi,"/radio/Asl Wayne radio/Asl Wayne - Inon.m4a":yi,"/radio/Asl Wayne radio/Asl Wayne - Memon.m4a":bi,"/radio/Asl Wayne radio/Asl Wayne - Sansiz.mp3":xi,"/radio/Asl Wayne radio/Asl Wayne - Sorama.mp3":Si,"/radio/Asl Wayne radio/Asl Wayne - Tushunmidi.m4a":Ci,"/radio/Asl Wayne radio/Asl Wayne - Yolvora.mp3":wi,"/radio/Taxi radio/Abdulla Qurbonov - Go‘zal yorim.mp3":Ti,"/radio/Taxi radio/DLEJ - Vaqtinchalik shamol.m4a":Ei,"/radio/Taxi radio/Mashhurbek Muhammad - Siqilma.mp3":Di,"/radio/Taxi radio/Sevara Nazarkhan - Meni Sev (Pacman remix).mp3":Oi,"/radio/Taxi radio/Shoxruxbek Ergashev - Go‘zal yorim.mp3":ki}),ji=`Radio`;function Mi(e){let t=decodeURIComponent(e.split(`/`).pop().replace(/\.[^.]+$/,``)).replace(/_+/g,` `);return t=t.replace(/[[(][^\])]*(www\.|\.com|\.net|\.org)[^\])]*[\])]/gi,``),t=t.replace(/^\s*[\w.-]+\.(com|net|org|io|me|uz|ru)\s*-\s*/i,``),t.includes(` `)||(t=t.replace(/-/g,` `)),t=t.replace(/\b(official\s+)?(music\s+)?video\b/gi,``),t.replace(/\s+/g,` `).trim()}function Ni(e,t){let n=t.replace(/\s*radio$/i,``).trim(),r=e;return n&&r.toLowerCase().startsWith(n.toLowerCase())&&(r=r.slice(n.length).replace(/^[\s-]+/,``)||e),r===r.toUpperCase()&&(r=r.toLowerCase().replace(/(^|\s)\S/g,e=>e.toUpperCase())),r}var Pi=Object.entries(Ai).map(([e,t])=>{let n=e.split(`/`),r=n.length>3?decodeURIComponent(n[2]):ji;return{name:Ni(Mi(e),r),url:t,station:r}}).sort((e,t)=>e.name.localeCompare(t.name)),Fi=[...new Set(Pi.map(e=>e.station))].sort((e,t)=>e.localeCompare(t)).map(e=>({name:e,tracks:Pi.flatMap((t,n)=>t.station===e?[n]:[])})),Ii=class{audio;el=new Audio;index=-1;station=-1;connected=!1;queues=new Map;onChange=()=>{};constructor(e){this.audio=e,this.el.crossOrigin=`anonymous`,this.el.preload=`auto`,this.el.addEventListener(`ended`,()=>this.play(this.pick(this.station),!1))}get playing(){return this.index>=0}get current(){return this.index>=0?Pi[this.index]:null}get label(){let e=this.current;return e?`${e.station} · ${e.name}`:null}connect(){!this.connected&&this.audio.ready&&(this.audio.ctx.createMediaElementSource(this.el).connect(this.audio.radioBus),this.connected=!0)}nextStation(){return Fi.length?(this.station=(this.station+1)%Fi.length,this.play(this.pick(this.station),!0),!0):(this.onChange(null),!1)}prevStation(){return Fi.length?(this.station=(Math.max(0,this.station)-1+Fi.length)%Fi.length,this.play(this.pick(this.station),!0),!0):!1}get stationIndex(){return this.index>=0?this.station:-1}nextTrack(){return this.station<0||this.index<0?this.nextStation():(this.play(this.pick(this.station),!0),!0)}pick(e){let t=Fi[e].tracks,n=this.queues.get(e);if(!n?.length){n=t.filter(e=>e!==this.index||t.length===1);for(let e=n.length-1;e>0;e--){let t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}this.queues.set(e,n)}return n.pop()}off(){this.el.pause(),this.index=-1,this.station=-1,this.onChange(null)}play(e,t){this.connect(),this.index=e;let n=Pi[e];this.el.src=n.url,this.el.addEventListener(`loadedmetadata`,()=>{t&&isFinite(this.el.duration)&&this.el.duration>30&&(this.el.currentTime=(Date.now()/1e3+e*97)%(this.el.duration-10)+1),this.el.play().catch(()=>{})},{once:!0}),this.el.load(),this.onChange(this.label)}pause(){this.index>=0&&this.el.pause()}resume(){this.index>=0&&this.el.play().catch(()=>{})}},Li=16,Ri=.3,zi=1.4,Bi=.9,Vi=1.8,Hi=12;function Ui(e){return e.replace(/[‘’ʻʼ`]/g,`'`).replace(/[–—]/g,`-`).toUpperCase().replace(/[^\x20-\x7E]/g,``)}function Wi(e,t){return t.includes(` - `)?t:`${e.replace(/\s*radio$/i,``)} - ${t}`}function Gi(e){return 87.5+(e*37+13)%205/10}var Ki=class{radio;audio;el=document.getElementById(`headunit`);text=document.getElementById(`lcd-text`);clock=document.getElementById(`lcd-clock`);preset=document.getElementById(`lcd-p`);eq=document.getElementById(`lcd-eq`);eqCtx=this.eq.getContext(`2d`);bins=new Uint8Array(32);levels=new Float32Array(Hi);station=-2;track=null;t=0;fromFreq=Gi(0);constructor(e,t,n){this.radio=e,this.audio=t,this.el.querySelectorAll(`button[data-a]`).forEach(e=>e.addEventListener(`click`,()=>{let t=e.dataset.a;n(t===`power`?this.radio.playing?`radioOff`:`radioStation`:t===`prev`?`radioPrev`:t===`next`?`radioStation`:`radioTrack`),e.blur()})),document.getElementById(`lcd-ghost`).textContent=`█`.repeat(Li)}update(e,t){let n=this.radio.stationIndex,r=this.radio.current,i=r?.name??null;n===this.station?i!==this.track&&(this.track=i,this.t=2.7):(this.station>=0&&(this.fromFreq=Gi(this.station)),this.station=n,this.track=i,this.t=0),this.t+=e;let a=n>=0;this.el.classList.toggle(`off`,!a),this.preset.textContent=a?`P${n+1}`:``;let o=Math.floor(t),s=Math.floor(t%1*60);this.clock.textContent=`${String(o).padStart(2,`0`)}${Math.floor(this.t*2)%2&&a?` `:`:`}${String(s).padStart(2,`0`)}`;let c;if(!Fi.length)c=`NO MUSIC`;else if(!a)c=``;else if(this.t<Bi){let e=this.t/Bi;c=`FM ${(this.fromFreq+(Gi(n)-this.fromFreq)*(e*e*(3-2*e))).toFixed(1).padStart(5,` `)} MHZ`}else c=this.t<2.7?Ui(Fi[n].name):this.scroll(Ui(r?Wi(r.station,r.name):``),this.t-Bi-Vi);this.text.textContent=c.padEnd(Li,` `).slice(0,Li),this.drawEq(e,a)}scroll(e,t){if(e.length<=Li)return e;let n=`${e}    `,r=Math.max(0,Math.floor((t-zi)/Ri))%n.length;return(n+n).slice(r,r+Li)}drawEq(e,t){let n=this.eq,r=this.eqCtx,i=t&&this.audio.radioSpectrum(this.bins);for(let t=0;t<Hi;t++){let n=i?this.bins[1+t*2]/255:0;this.levels[t]=n>this.levels[t]?n:Math.max(0,this.levels[t]-e*1.6)}r.clearRect(0,0,n.width,n.height);let a=n.width/Hi,o=n.height/6;for(let e=0;e<Hi;e++){let t=Math.round(this.levels[e]*6);for(let i=0;i<6;i++)r.fillStyle=i<t?`#2a1600`:`rgba(42, 22, 0, 0.1)`,r.fillRect(e*a+1,n.height-(i+1)*o+1,a-2,o-1.5)}}},qi={start:{name:`Start`,boarding:1000000,perKm:95000,perMin:30000,commission:.05},business:{name:`Biznes`,boarding:1500000,perKm:190000,perMin:65000,commission:.05}};function Ji(e,t){return Math.round(((e>=7&&e<10||e>=17&&e<20?1.3:e>=23||e<5?1.1:1)+Math.min(1,t)*.2)*10)/10}function Yi(e,t,n,r=1){let v=(e.boarding+t*e.perKm+n*e.perMin)*r;return Math.max(1000000,Math.round(v/5000)*5000)}var Xi=5750,Zi=44e4,Qi=.5,$i={highway:80,avenue:70,street:60,lane:40,ring:50};function ea(e){return e<=10?0:(e<=20?1:e<=40?5:9)*Zi*Qi}var ta=2*Zi*Qi,na=1.5*Zi*Qi,ra=348e4,ia=4e6,aa=[{id:'turbo',name:'Turbo kit',desc:'1.2 bar bosim, +150% moment (B bilan yoqiladi)',price:95e5},{id:'chip',name:'Chip-tyuning Stage 1',desc:'Dvigatel xaritasi: +10% quvvat',price:18e5},{id:'stage3',name:'Stage 3 Pro ECU & Turbo',desc:'Poyga proshivkasi: +35% quvvat, +150 Nm',price:180e5},{id:'tyres',name:'Sport shinalar',desc:'Ilashish +8%, yomg‘irda ham ishonchli',price:32e5},{id:'semislick',name:'Semi-Slick Racing shinalar',desc:'Poyga ilashishi: burilishda yopishadi (+25% grip)',price:120e5},{id:'brakes',name:'Tormoz kolodkalari',desc:'Keramik kolodka: tormoz yo‘li qisqaroq',price:9e5},{id:'ceramic',name:'Brembo Carbon-Keramik tizim',desc:'Ventilyatsiyalanuvchi 6-porshenli poyga tormozi (+40%)',price:150e5},{id:'nitro',name:'NOS Nitro Injection',desc:'Reaktiv azot tezlanishi (N bilan yoqiladi)',price:250e5},{id:'tank',name:'Katta ballon',desc:'Metan sig‘imi 18 → 26 m³',price:26e5},{id:'neon',name:'Underglow Neon chiroqlar',desc:'Kuzov ostidagi yorqin moviy neon (kechalari yonadi)',price:45e5},{id:'vipplate',name:'VIP Davlat Raqamlari (01 | 777 AAA)',desc:'01 | 777 AAA nufuzli davlat raqami',price:75e5},{id:'bunker',name:'Bunker Tanirovka (100% Qora)',desc:'Barcha oynalarga 100% qora ruxsatnomali tanirovka',price:35e5}],Y=e=>`${Math.round(e).toLocaleString(`ru-RU`).replace(/ /g,` `)} so‘m`,X=e=>document.getElementById(e),oa=null;function sa(){if(!oa){let e=getComputedStyle(document.documentElement),t=(t,n)=>e.getPropertyValue(t).trim()||n;oa={text:t(`--text`,`#eef2f7`),muted:t(`--muted`,`#8b97a8`),accent:t(`--accent`,`#ffc928`),ok:t(`--ok`,`#3ddc84`),danger:t(`--danger`,`#ff5a4f`),warn:t(`--warn`,`#ffb21a`),info:t(`--info`,`#4cc9ff`),display:t(`--font-display`,`Oxanium, sans-serif`),ui:t(`--font-ui`,`Inter, sans-serif`)}}return oa}function ca(e,t,n,r,i,a){e.beginPath(),e.roundRect(t,n,r,i,a)}function la(e,t){return Math.abs(e)>615||Math.abs(t)>615?`Shahar chekkasi`:Math.hypot(e,t)<160?`Markaz`:t<0?e<0?`Yunusobod`:`Mirzo Ulug‘bek`:e<0?`Chilonzor`:`Yashnobod`}var ua=class{net;tacho;tctx;map;mctx;mapBase;lastRoad=null;streetTimer=0;fpsAcc=0;fpsFrames=0;showFps=!1;constructor(e,t){this.net=e,this.tacho=X(`tacho`),this.tctx=this.tacho.getContext(`2d`),this.map=X(`minimap`),this.mctx=this.map.getContext(`2d`),this.map&&(this.map.style.cursor=`pointer`,this.map.onclick=()=>this.toggleMap()),this.mapBase=this.drawMapBase(t)}drawMapBase(e){let t=1800,n=document.createElement(`canvas`);n.width=n.height=t;let r=n.getContext(`2d`);r.fillStyle=`#1b2230`,r.fillRect(0,0,t,t),r.translate(t/2,t/2),r.fillStyle=`#273042`;for(let t of e)r.save(),r.translate(t.x,t.z),r.rotate(-t.yaw),r.fillRect(-t.hw,-t.hd,t.hw*2,t.hd*2),r.restore();r.lineCap=`round`,r.lineJoin=`round`;let i=[`lane`,`street`,`avenue`,`ring`,`highway`];for(let e of[0,1])for(let t of i)for(let n of this.net.roads)n.kind===t&&(r.beginPath(),n.pts.forEach((e,t)=>t?r.lineTo(e.x,e.y):r.moveTo(e.x,e.y)),n.closed&&r.closePath(),e===0?(r.strokeStyle=`#0e131c`,r.lineWidth=n.spec.width+4):(r.strokeStyle=t===`highway`?`#e3b04b`:t===`avenue`||t===`ring`?`#c9d2df`:`#8f9bad`,r.lineWidth=n.spec.width),r.stroke());return n}slow=0;career=null;update(e,t,n){this.career=n.career??null,this.cruise=n.cruise??null,this.canvasT+=e,this.canvasT>=(innerWidth<=960?1/20:1/32)&&(this.canvasT=0,this.drawTacho(t,n.indL,n.indR),this.drawMap(t),this.mapOpen&&this.drawBigMap(t)),this.slow-=e,this.slow<=0&&this.career&&(this.slow=.1,this.taxiHud(t,this.career,n.radar??null));let r=Math.floor(n.hour),i=Math.floor(n.hour%1*60);X(`clock`).textContent=`${String(r).padStart(2,`0`)}:${String(i).padStart(2,`0`)}`;let a=t.position;X(`district`).textContent=la(a.x,a.z);let o=this.net.nearest(a.x,a.z),s=o&&o.dist<o.road.spec.width/2+8?o.road:null;s&&s!==this.lastRoad&&(this.lastRoad=s,X(`street`).textContent=s.name,X(`street-banner`).textContent=s.name,X(`street-banner`).classList.remove(`show`),X(`street-banner`).offsetWidth,X(`street-banner`).classList.add(`show`),this.streetTimer=3),this.streetTimer>0&&(this.streetTimer-=e),this.showFps&&(this.fpsAcc+=e,this.fpsFrames++,this.fpsAcc>.5&&(X(`fps`).textContent=`${Math.round(this.fpsFrames/this.fpsAcc)} FPS`,this.fpsAcc=0,this.fpsFrames=0))}taxiHud(e,t,n){this.shownMoney!==t.money&&(this.shownMoney!==null&&da(t.money-this.shownMoney),this.shownMoney=t.money,X(`money`).textContent=Y(t.money)),X(`money`).classList.toggle(`neg`,t.money<0),X(`rating`).textContent=`⭐ ${t.rating.toFixed(2)}`;let r=t.state;X(`taxi-state`).textContent=r===`free`?t.offer?`Yangi buyurtma!`:`Bo‘sh · liniyada`:r===`pickup`?`Yo‘lovchi tomon`:r===`boarding`?`Yo‘lovchi o‘tirmoqda…`:`Safarda`,X(`taxi-state`).dataset.state=r;let i=X(`meter`);if(i.hidden=r!==`trip`,r===`trip`){let e=t.meter;X(`meter-fare`).textContent=`${Y(e.fare).replace(/ so‘m$/,``)} SO'M`,X(`meter-km`).textContent=`${(e.m*8/1e3).toFixed(2)} KM`,X(`meter-time`).textContent=`${Math.floor(e.time/60)}:${String(Math.floor(e.time%60)).padStart(2,`0`)}`,X(`meter-name`).textContent=t.orderInfo?.name??``}let a=t.guidance,o=X(`gps`);if(o.hidden=!a,a){let e={straight:`⬆`,left:`↰`,right:`↱`,uturn:`⮌`,arrive:`⚑`}[a.turn],n={straight:`To‘g‘ri`,left:`Chapga`,right:`O‘ngga`,uturn:`Orqaga qayriling`,arrive:t.state===`trip`?`Manzil`:`Yo‘lovchi`}[a.turn],r=a.dist<1e3?`${Math.round(a.dist/10)*10} m`:`${(a.dist/1e3).toFixed(1)} km`;if(e!==X(`gps-arrow`).textContent){let e=X(`gps-turn`);e.style.animation=`none`,e.offsetWidth,e.style.animation=``}X(`gps-arrow`).textContent=e,o.classList.toggle(`soon`,a.turn!==`arrive`&&a.dist<60),o.classList.toggle(`arrive`,a.turn===`arrive`),X(`gps-text`).textContent=a.turn===`arrive`?`${n} · ${r}`:`${r} dan so‘ng ${n.toLowerCase()}`,X(`gps-road`).textContent=a.turn===`arrive`?t.state===`trip`?t.orderInfo?.to??``:t.orderInfo?.from??``:a.road}let s=t.hint;X(`hint`).hidden=!s,s&&(X(`hint`).textContent=s);let c=X(`radar`);c.hidden=!n,n&&(c.textContent=`📷 Radar ${Math.round(n.dist/10)*10} m · ${n.limit}`,c.classList.toggle(`over`,e.kmh>n.limit+10));let l=this.net.nearest(e.position.x,e.position.z),u=l&&l.dist<l.road.spec.width/2+2?$i[l.road.kind]:null;X(`limit`).hidden=u===null,u!==null&&(X(`limit`).textContent=String(u),X(`limit`).classList.toggle(`over`,e.kmh>u+10))}drawTacho(e,t,n){let r=this.tacho,i=Math.min(devicePixelRatio,2);(r.width!==300*i||r.height!==300*i)&&(r.width=300*i,r.height=300*i);let a=sa(),o=this.tctx;o.setTransform(i,0,0,i,0,0),o.clearRect(0,0,300,300);let s=Math.PI*.75,c=Math.PI*2.25,l=8e3,u=e=>s+(c-s)*Math.min(1.02,Math.max(0,e)/l),d=e.spec.redline,f=o.createRadialGradient(150,126,10,150,156,138);f.addColorStop(0,`rgba(24,30,42,0.95)`),f.addColorStop(1,`rgba(8,10,15,0.88)`),o.fillStyle=f,o.beginPath(),o.arc(150,156,138,0,Math.PI*2),o.fill(),o.lineWidth=1.5,o.strokeStyle=`rgba(255,255,255,0.1)`,o.stroke();let p=Math.min(1,e.rpm/l)*48;o.lineCap=`butt`;for(let e=0;e<48;e++){let t=s+(c-s)*e/48+.012,n=s+(c-s)*(e+1)/48-.012,r=(e+.5)/48*l,i=e<p;o.strokeStyle=r>=d?i?a.danger:`rgba(255,90,79,0.22)`:i?r>d*.72?a.accent:a.text:`rgba(255,255,255,0.08)`,o.lineWidth=i?9:7,o.beginPath(),o.arc(150,156,116,t,n),o.stroke()}o.font=`600 13px ${a.display}`,o.textAlign=`center`,o.textBaseline=`middle`;for(let e=0;e<=8;e++){let t=u(e*1e3);o.fillStyle=e*1e3>=d?a.danger:a.muted,o.fillText(String(e),150+Math.cos(t)*96,156+Math.sin(t)*96)}let m=u(e.rpm);o.save(),o.translate(150,156),o.rotate(m),o.shadowColor=`rgba(255,201,40,0.6)`,o.shadowBlur=8,o.fillStyle=a.accent,o.beginPath(),o.moveTo(86,-2),o.lineTo(118,-.8),o.lineTo(118,.8),o.lineTo(86,2),o.closePath(),o.fill(),o.restore();let h=e.gearLabel;o.font=`700 22px ${a.display}`;let g=Math.max(40,o.measureText(h).width+20);if(ca(o,150-g/2,90,g,30,8),o.fillStyle=e.gear===-1?`rgba(255,90,79,0.18)`:`rgba(255,201,40,0.14)`,o.fill(),o.fillStyle=e.gear===-1?a.danger:a.accent,o.fillText(h,150,106),o.fillStyle=a.text,o.font=`700 66px ${a.display}`,o.fillText(String(Math.round(e.kmh)),150,160),o.font=`600 10px ${a.ui}`,o.fillStyle=a.muted,o.fillText(`KM/SOAT · ${e.automatic?`AVTOMAT`:`MEXANIKA`}`,150,194),this.cruise!==null){let e=`KRUIZ ${Math.round(this.cruise)}`;o.font=`700 11px ${a.display}`;let t=o.measureText(e).width+16;ca(o,150-t/2,203,t,17,8.5),o.fillStyle=`rgba(76,201,255,0.18)`,o.fill(),o.fillStyle=a.info,o.fillText(e,150,212)}let _=(e,t,n,r,i)=>{o.textAlign=`left`,o.font=`700 9.5px ${a.display}`,o.fillStyle=a.muted,o.fillText(t,e,238),o.textAlign=`right`,o.font=`700 11px ${a.display}`,o.fillStyle=a.text,o.fillText(n,e+88,238),ca(o,e,245,88,6,3),o.fillStyle=`rgba(255,255,255,0.1)`,o.fill();let s=Math.max(0,Math.min(1,r))*88;s>.5&&(ca(o,e,245,s,6,3),o.fillStyle=i,o.fill())},v=e.boostGauge;_(54,`TURBO`,e.turbo?`${v>=0?`+`:``}${v.toFixed(1)}`:`O‘CHIQ`,e.turbo&&v>0?v/gn.MAX_BOOST:0,a.info),_(158,`METAN`,`${Math.round(e.fuel*100)}%`,e.fuel,e.fuel<.15?a.danger:a.ok),e.damage>.02&&(o.textAlign=`center`,o.fillStyle=e.damage>.5?a.danger:a.warn,o.font=`700 11px ${a.display}`,o.fillText(`KUZOV ${Math.round((1-e.damage)*100)}%`,150,268)),o.textAlign=`center`;let y=(e,t,n,r,i=13)=>{o.font=`700 ${i}px ${a.ui}`,o.fillStyle=n?r:`rgba(255,255,255,0.13)`,n&&(o.shadowColor=r,o.shadowBlur=10),o.fillText(e,t,30),o.shadowBlur=0};y(`◀`,84,t,a.ok,18),y(`▶`,216,n,a.ok,18),y(`(P)`,122,e.handbrake,a.danger),y(`≣D`,178,e.lightsOn,a.info)}cruise=null;canvasT=1;shownMoney=null;mapOpen=!1;toggleMap(e=!this.mapOpen){this.mapOpen=e,X(`bigmap`).hidden=!e}drawBigMap(e){let t=X(`bigmap`).querySelector(`canvas`),n=Math.min(devicePixelRatio,2),r=t.clientWidth,i=t.clientHeight;(t.width!==Math.round(r*n)||t.height!==Math.round(i*n))&&(t.width=Math.round(r*n),t.height=Math.round(i*n));let a=t.getContext(`2d`);a.setTransform(n,0,0,n,0,0),a.clearRect(0,0,r,i);let o=this.net.bounds*2,s=Math.min(r-16,i-44)/o,c=r/2,l=i/2,u=(e,t)=>[c+e*s,l+t*s];a.save(),a.beginPath(),a.roundRect(c-o*s/2,l-o*s/2,o*s,o*s,18),a.clip(),a.translate(c,l),a.scale(s,s),a.drawImage(this.mapBase,-900,-900);let d=this.career?.route;if(d){a.strokeStyle=this.career.state===`trip`?`#3ddc84`:`#ffc928`,a.lineWidth=5/s,a.lineCap=`round`,a.lineJoin=`round`,a.beginPath();for(let e=0;e<d.pts.length;e+=2)e?a.lineTo(d.pts[e],d.pts[e+1]):a.moveTo(d.pts[e],d.pts[e+1]);a.stroke()}a.restore(),a.font=`600 12px Inter, sans-serif`,a.textBaseline=`middle`,a.fillStyle=`rgba(230, 236, 245, 0.75)`,a.textAlign=`center`;for(let e of this.net.roads){if(e.kind!==`avenue`&&e.kind!==`highway`)continue;let t=e.pts[Math.floor(e.pts.length/2)],[n,r]=u(t.x,t.y);a.strokeStyle=`#0b0f16`,a.lineWidth=3,a.strokeText(e.name,n,r),a.fillText(e.name,n,r)}if(this.career)for(let e of this.career.markers()){let[t,n]=u(e.x,e.z),r=e.kind===`pickup`||e.kind===`dest`||e.kind===`home`;a.fillStyle=e.kind===`shop`?(e.color||`#38bdf8`):({pickup:`#ffc928`,dest:`#3ddc84`,hail:`#ffe58a`,gas:`#3ddc84`,service:`#ff8a5b`,thief:`#ef4444`,mp:`#00f0ff`,home:`#f59e0b`}[e.kind]||`#fff`),a.strokeStyle=`#0b0f16`,a.lineWidth=2,a.beginPath(),a.arc(t,n,r?9:e.kind===`hail`?5:e.kind===`shop`?9:8,0,Math.PI*2),a.fill(),a.stroke();if(e.kind===`home`){a.fillStyle=`#0b0f16`,a.font=`800 10px Inter, sans-serif`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillText(`U`,t,n+.5);a.font=`800 12px Inter, sans-serif`,a.fillStyle=`#f59e0b`,a.strokeStyle=`#0b0f16`,a.lineWidth=3,a.strokeText(`UY`,t,n-14),a.fillText(`UY`,t,n-14)}else if(e.kind===`shop`){a.fillStyle=`#0b0f16`,a.font=`800 10px Inter, sans-serif`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillText(`D`,t,n+.5);a.font=`700 11px Inter, sans-serif`,a.fillStyle=e.color||`#38bdf8`,a.strokeStyle=`#0b0f16`,a.lineWidth=3,a.strokeText(e.label||`DO‘KON`,t,n-14),a.fillText(e.label||`DO‘KON`,t,n-14)}else if(e.kind===`thief`){a.fillStyle=`#fff`,a.font=`800 10px Inter, sans-serif`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillText(`!`,t,n+.5)}else if(e.kind===`mp`){a.font=`700 11px Inter, sans-serif`,a.fillStyle=`#00f0ff`,a.strokeStyle=`#0b0f16`,a.lineWidth=3,a.strokeText(e.label||`DO‘ST`,t,n-14),a.fillText(e.label||`DO‘ST`,t,n-14)}else(e.kind===`gas`||e.kind===`service`)&&(a.fillStyle=`#0b0f16`,a.font=`700 10px Inter, sans-serif`,a.textAlign=`center`,a.fillText(e.kind===`gas`?`M`:`S`,t,n+.5))}let f=e.position,p=e.forward,[m,h]=u(f.x,f.z);a.save(),a.translate(m,h),a.rotate(Math.atan2(-p.x,p.z)+Math.PI),a.fillStyle=`#ffd23f`,a.strokeStyle=`#0b0f16`,a.lineWidth=2,a.beginPath(),a.moveTo(0,-12),a.lineTo(8,9),a.lineTo(0,5),a.lineTo(-8,9),a.closePath(),a.fill(),a.stroke(),a.restore();let g=[[`#ffd23f`,`Siz`],[`#ffc928`,`Yo‘lovchi`],[`#3ddc84`,`Manzil · AGZS (M)`],[`#ff8a5b`,`Avtoservis (S)`],[`#ffe58a`,`Qo‘l ko‘targan yo‘lovchi`]];a.font=`600 13px Inter, sans-serif`,a.textAlign=`left`;let _=c-g.reduce((e,[,t])=>e+30+a.measureText(t).width,-12)/2,v=l+o*s/2+26;for(let[e,t]of g)a.fillStyle=e,a.beginPath(),a.arc(_+6,v,6,0,Math.PI*2),a.fill(),a.fillStyle=`#dfe6ef`,a.fillText(t,_+18,v),_+=30+a.measureText(t).width;a.textAlign=`right`,a.fillStyle=`#8b97a8`,a.fillText(`M / Esc — yopish`,c+o*s/2,l-o*s/2-14),a.fillStyle=`#ff5a4f`,a.font=`700 15px Inter, sans-serif`,a.textAlign=`center`,a.fillText(`N ▲`,c,l-o*s/2-14)}drawMap(e){let t=this.map,n=Math.min(devicePixelRatio,2);(t.width!==270*n||t.height!==270*n)&&(t.width=t.height=270*n);let r=this.mctx;r.setTransform(n,0,0,n,0,0),r.clearRect(0,0,270,270),r.save(),r.beginPath(),r.arc(135,135,132,0,Math.PI*2),r.clip(),r.fillStyle=`#141a24`,r.fillRect(0,0,270,270);let i=e.position,a=e.forward,o=Math.atan2(a.x,a.z),s=.52+Math.max(0,.25-Math.abs(e.speed)/120);r.translate(135,168),r.rotate(o+Math.PI),r.scale(s,s),r.translate(-i.x,-i.z),r.drawImage(this.mapBase,-900,-900);let c=this.career?.route;if(c){r.strokeStyle=this.career.state===`trip`?`#3ddc84`:`#ffc928`,r.lineWidth=5/s,r.lineCap=`round`,r.lineJoin=`round`,r.beginPath();for(let e=0;e<c.pts.length;e+=2)e?r.lineTo(c.pts[e],c.pts[e+1]):r.moveTo(c.pts[e],c.pts[e+1]);r.stroke()}let l=r.getTransform();if(r.restore(),this.career){let e=(e,t)=>{let r=l.transformPoint(new DOMPoint(e,t));return[r.x/n,r.y/n]};for(let t of this.career.markers()){let[n,i]=e(t.x,t.z),a=n-135,o=i-135,s=Math.hypot(a,o),c=t.kind===`pickup`||t.kind===`dest`||t.kind===`home`;if(s>120){if(!c)continue;n=135+a/s*120,i=135+o/s*120}r.fillStyle=t.kind===`shop`?(t.color||`#38bdf8`):({pickup:`#ffc928`,dest:`#3ddc84`,hail:`#ffe58a`,gas:`#3ddc84`,service:`#ff8a5b`,thief:`#ef4444`,mp:`#00f0ff`,home:`#f59e0b`}[t.kind]||`#fff`),r.strokeStyle=`#0b0f16`,r.lineWidth=2,r.beginPath(),r.arc(n,i,c?7:t.kind===`hail`?4:t.kind===`shop`?6.5:6,0,Math.PI*2),r.fill(),r.stroke(),(t.kind===`gas`||t.kind===`service`||t.kind===`shop`||t.kind===`thief`||t.kind===`home`)&&(r.fillStyle=t.kind===`thief`?`#fff`:`#0b0f16`,r.font=`800 8px Inter, sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(t.kind===`gas`?`M`:t.kind===`service`?`S`:t.kind===`shop`?`D`:t.kind===`home`?`U`:`!`,n,i+.5))}}r.save(),r.translate(135,168),r.fillStyle=`#ffd23f`,r.strokeStyle=`#0b0f16`,r.lineWidth=2,r.beginPath(),r.moveTo(0,-11),r.lineTo(8,9),r.lineTo(0,4),r.lineTo(-8,9),r.closePath(),r.fill(),r.stroke(),r.restore();let u=o+Math.PI-Math.PI/2,d=135+Math.cos(u)*118,f=135+Math.sin(u)*118;r.fillStyle=`#ff5a4f`,r.font=`700 14px Inter, sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(`N`,d,f),r.strokeStyle=`rgba(56,189,248,0.28)`,r.lineWidth=2.5,r.beginPath(),r.arc(135,135,132,0,Math.PI*2),r.stroke()}};function da(e){if(Math.abs(e)<1)return;let t=X(`money`);t.classList.remove(`bump`),t.offsetWidth,t.classList.add(`bump`);let n=document.createElement(`span`);n.className=`money-delta${e<0?` neg`:``}`,n.textContent=`${e>0?`+`:`−`}${Y(Math.abs(e)).replace(/ so‘m$/,``)}`,n.style.top=`-8px`,t.parentElement.append(n),setTimeout(()=>n.remove(),1700)}function fa(e){return/^(💵|✅|💰)/u.test(e)?`good`:/^(📸|🚨|🔧 Mashina jiddiy|⛽ Metan (tugadi|deyarli|kam))/u.test(e)?`bad`:/^(🗨|🙋|🚕)/u.test(e)?`talk`:/^(⚙|📻|🚗|⛽|🚚)/u.test(e)?`accent`:``}function Z(e,t=2200){let n=X(`toasts`),r=document.createElement(`div`);for(r.className=`toast ${fa(e)}`,r.textContent=e,n.appendChild(r);n.children.length>3;)n.firstElementChild.remove();setTimeout(()=>r.classList.add(`out`),t),setTimeout(()=>r.remove(),t+400)}var pa={low:{quality:`low`,resolution:1,traffic:15,pedestrians:50,maxFps:60},medium:{quality:`medium`,resolution:1,traffic:30,pedestrians:90,maxFps:60},high:{quality:`high`,resolution:1,traffic:45,pedestrians:140,maxFps:0}},ma=/swiftshader|llvmpipe|software|mali|adreno|powervr|intel\(r\) (hd|uhd) graphics [2-6]\d{2}\b|intel.*hd graphics|gma/i,ha=/rtx|rx [67]\d{3}|rx 9\d{3}|radeon pro|gtx 1[06-9]\d0|gtx 1660|arc a[57]|apple m[1-9] (pro|max|ultra)|apple m[2-9]/i;function ga(){let e=`noma’lum`;try{let t=document.createElement(`canvas`).getContext(`webgl2`)??document.createElement(`canvas`).getContext(`webgl`);if(t){let n=t.getExtension(`WEBGL_debug_renderer_info`);e=String(n?t.getParameter(n.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER)),t.getExtension(`WEBGL_lose_context`)?.loseContext()}}catch{}let t=navigator.hardwareConcurrency||4,n=navigator.deviceMemory??null,r=devicePixelRatio||1,i=1;ma.test(e)?i=0:ha.test(e)&&(i=2),t<=4&&i--,n!==null&&n<=4&&i--,t>=12&&i===1&&!/intel/i.test(e)&&(i=2);let a=i>=2?`high`:i<=0?`low`:`medium`,o=/Mac/i.test(navigator.platform)||/apple/i.test(e);return{gpu:va(e),mac:o,cores:t,memory:n,dpr:r,tier:a}}function _a(e){let t={...pa[e.tier]};let isMob=/Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent)||(innerWidth<=960&&(`ontouchstart`in window||navigator.maxTouchPoints>0));if(isMob){t.quality=`low`,t.resolution=.85,t.traffic=10,t.pedestrians=25,t.maxFps=60;}else e.mac&&(t.maxFps=60,t.quality===`high`&&e.dpr>=2&&(t.resolution=.75));return t}function va(e){if(/swiftshader|llvmpipe/i.test(e))return`Dasturiy render (GPU ishlatilmayapti)`;let t=/^ANGLE \((.*)\)$/.exec(e.trim()),n=t?t[1].split(`, `)[1]??t[1]:e;return n=n.replace(/^ANGLE Metal Renderer:\s*/i,``).replace(/\s*(Direct3D|vs_\d|OpenGL|\(0x).*$/i,``),n.replace(/\s+/g,` `).trim().slice(0,60)||e.slice(0,60)}var ya=class{ceiling;apply;current;acc=0;frames=0;slowWindows=0;fastWindows=0;sinceDown=999;enabled=!0;constructor(e,t,n){this.ceiling=e,this.apply=t,this.current=n}frame(e){if(!this.enabled||(this.acc+=e,this.frames++,this.sinceDown+=e,this.acc<3))return;let t=this.frames/this.acc;this.acc=0,this.frames=0;let n=this.current().maxFps||60;if(this.slowWindows=t<Math.min(40,n*.75)?this.slowWindows+1:0,this.fastWindows=t>Math.max(75,n*.98)?this.fastWindows+1:0,this.slowWindows>=2){this.slowWindows=0;let e=this.down(this.current());e&&(this.sinceDown=0,this.apply(e,`down`))}else if(this.fastWindows>=6&&this.sinceDown>90){this.fastWindows=0;let e=this.up(this.current());e&&this.apply(e,`up`)}}down(e){return e.resolution>.75?{resolution:.75}:e.quality===`high`?{quality:`medium`}:e.quality===`medium`?{quality:`low`}:e.traffic>15||e.pedestrians>50?{traffic:Math.min(e.traffic,15),pedestrians:Math.min(e.pedestrians,50)}:e.resolution>.5?{resolution:.5}:null}up(e){let t=this.ceiling;if(e.resolution<.75&&t.resolution>=.75)return{resolution:.75};let n=[`low`,`medium`,`high`];return n.indexOf(e.quality)<n.indexOf(t.quality)?{quality:n[n.indexOf(e.quality)+1]}:e.resolution<t.resolution?{resolution:t.resolution}:null}},ba=`cobalt-taksi-settings-v1`,xa={quality:`medium`,master:.8,engine:.9,radio:.7,sfx:.9,automatic:!0,turbo:!0,showFps:!1,maxFps:0,dayCycle:!1,tint:{front:0,rear:0,fside:0,rside:0},traffic:30,carColor:`#cfd2d2`,pedestrians:90,weather:`clear`,fines:!0,car:`bmw`,aiVoice:`voice`,graphicsAuto:!0,resolution:1};function Sa(){try{let e=localStorage.getItem(ba);if(e){let t={...xa,...JSON.parse(e)};return t.car in rt||(t.car=xa.car),t}}catch{}return{...xa}}function Ca(e){try{localStorage.setItem(ba,JSON.stringify(e))}catch{}}var wa=null;function Ta(e){wa=e}var Ea=e=>document.getElementById(e),Q=(e,t=``,n=``)=>{let r=document.createElement(e);return t&&(r.className=t),n&&(r.textContent=n),r},Da=[`Tormozni ohista bosing — yo‘lovchi keskin to‘xtashni yoqtirmaydi, baho tushadi.`,`I — kruiz-kontrol: tezlikni ushlab turadi, + / − bilan o‘zgartiriladi, tormoz o‘chiradi.`,`Radarlar shoh ko‘chalar va halqa yo‘lida turadi — HUD oldindan ogohlantiradi.`,`Metan tugab qolsa — telefon (P) → «Evakuator» eng yaqin AGZSga olib boradi.`,`Ko‘chada qo‘l ko‘targan yo‘lovchi yonida to‘xtasangiz, komissiyasiz naqd safar bo‘ladi.`,`Yomg‘irda tormoz yo‘li uzayadi — oraliq masofani kattaroq saqlang.`,`M — butun shahar xaritasi, marshrut va AGZS / servislar bilan.`,`Reyting yuqori bo‘lsa, ilova buyurtmalarni tezroq yuboradi.`],Oa=!1;function ka(e,t){Ea(`load-fill`).style.width=`${Math.round(e*100)}%`,Ea(`load-text`).textContent=t,Oa||(Oa=!0,Ea(`load-tip`).replaceChildren(Q(`b`,``,`Maslahat`),Da[Math.floor(Math.random()*Da.length)]))}var Aa={play:`<path d="M7 4.5v15l12.5-7.5z"/>`,sliders:`<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>`,keyboard:`<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><path d="M6.5 10h.01M10 10h.01M14 10h.01M17.5 10h.01M7.5 14h9"/>`,info:`<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.8h.01"/>`,home:`<path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.5V20h5v-5h3v5h5V9.5"/>`,map:`<path d="M9 4 3.5 6v14L9 18l6 2 5.5-2V4L15 6z"/><path d="M9 4v14M15 6v14"/>`,car:`<path d="M5 15.5 6.6 10a2 2 0 0 1 1.9-1.5h7a2 2 0 0 1 1.9 1.5l1.6 5.5"/><rect x="3" y="15.5" width="18" height="3.5" rx="1"/><path d="M7 19v1.5M17 19v1.5"/>`,monitor:`<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/>`,volume:`<path d="M4 9.5v5h3.5L13 19V5L7.5 9.5z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11"/>`,reset:`<path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.5"/><path d="M4 4v4.5h4.5"/>`,gamepad:`<rect x="2.5" y="7" width="19" height="10" rx="5"/><path d="M7.5 10.5v3M6 12h3M15.5 11h.01M17.5 13h.01"/>`,light:`<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"/>`,camera:`<path d="M4 8h3l1.5-2h7L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>`,radio:`<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M7 8 17 4"/><circle cx="15.5" cy="14" r="2.5"/><path d="M6.5 12.5h4M6.5 15.5h4"/>`};function ja(e){let t=document.createElementNS(`http://www.w3.org/2000/svg`,`svg`);return t.setAttribute(`viewBox`,`0 0 24 24`),t.setAttribute(`class`,`ico`),t.setAttribute(`aria-hidden`,`true`),t.innerHTML=Aa[e]??``,t}function Ma(e){e.addEventListener(`keydown`,t=>{if(t.key!==`ArrowDown`&&t.key!==`ArrowUp`)return;let n=[...e.querySelectorAll(`button`)];n[(n.indexOf(document.activeElement)+(t.key===`ArrowDown`?1:n.length-1))%n.length]?.focus(),t.preventDefault()})}function Na(e){let t=Q(`button`,e.primary?`primary`:``);t.type=`button`,e.icon&&t.append(ja(e.icon));let n=Q(`span`,`mb-text`);return n.append(Q(`b`,``,e.label)),e.desc&&n.append(Q(`small`,``,e.desc)),t.append(n),e.hint&&t.append(Q(`kbd`,``,e.hint)),t.addEventListener(`click`,e.onClick),t}function Pa(e){let t=Ea(`menu-buttons`);t.replaceChildren(...e.map((e,t)=>{let n=Na(e);return n.style.setProperty(`--i`,String(t)),n})),Ea(`menu`).hidden=!1,t.firstElementChild?.focus()}Ma(Ea(`menu-buttons`));function Fa(){Ea(`menu`).hidden=!0}var Ia=null;Ea(`panel-close`).addEventListener(`click`,()=>Ra());function La(e,t,n){Ea(`panel-title`).textContent=e,Ea(`panel-body`).replaceChildren(t),Ea(`panel`).hidden=!1,Ia=n??null}function Ra(){if(Ea(`panel`).hidden)return!1;Ea(`panel`).hidden=!0;let e=Ia;return Ia=null,e?.(),!0}function za(){return!Ea(`panel`).hidden}function Ba(e){let t=Q(`div`,`panel-actions menu-buttons`);return t.append(...e.map((e,t)=>{let n=Na(e);return n.style.setProperty(`--i`,String(t)),n})),Ma(t),requestAnimationFrame(()=>t.firstElementChild?.focus()),t}var Va=[[`game`,`O‘yin`,`map`,`Vaqt, transport, uzatmalar`],[`car`,`Mashina`,`car`,`Model, rang va tonirovka`],[`graphics`,`Grafika`,`monitor`,`Avtomatik, sifat, FPS`],[`sound`,`Ovoz`,`volume`,`Balandlik va radio`]],Ha=`game`;function Ua(e,t,n){let r=Q(`div`,`settings`),i=Q(`nav`,`settings-nav`),a=Q(`div`,`settings-pages`),o=()=>{Ca(e),t(e)},s=e=>{let t=Q(`section`,`set-section`);return t.append(Q(`h3`,``,e)),t},c=(e,t,n,r)=>{let i=Q(`div`,`setting`),a=Q(`div`,`setting-label`);a.append(Q(`span`,``,t)),n&&a.append(Q(`small`,``,n)),i.append(a,r),e.append(i)},l=(e,t,n,r)=>{let i=Q(`div`,`seg`);i.setAttribute(`role`,`radiogroup`);for(let[a,s]of e){let e=Q(`button`,a===t?`on`:``);if(e.type=`button`,e.setAttribute(`role`,`radio`),e.setAttribute(`aria-checked`,String(a===t)),r){let t=Q(`i`,`swatch`);t.style.background=r(a),e.append(t)}e.append(s),e.addEventListener(`click`,()=>{n(a),i.querySelectorAll(`button`).forEach(t=>{t.classList.toggle(`on`,t===e),t.setAttribute(`aria-checked`,String(t===e))}),o()}),i.append(e)}return i},u=(e,t)=>{let n=Q(`div`,`slider`),r=Q(`input`);r.type=`range`,r.min=`0`,r.max=`1`,r.step=`0.05`,r.value=String(e);let i=Q(`output`,``,`${Math.round(e*100)}%`),a=()=>r.style.setProperty(`--fill`,`${Number(r.value)*100}%`);return a(),r.addEventListener(`input`,()=>{t(Number(r.value)),i.textContent=`${Math.round(Number(r.value)*100)}%`,a(),o()}),n.append(r,i),n},d=Q(`div`,`settings-page`);{let t=s(`Shahar`);c(t,`Kun vaqti`,`To‘xtagan rejimda vaqt o‘tmaydi · T bilan almashtiriladi`,l([[!1,`Shom (to‘xtagan)`],[!0,`Kun-tun sikli`]],e.dayCycle,t=>e.dayCycle=t)),c(t,`Shahar transporti`,`Atrofdagi AI mashinalar soni`,l([[0,`O‘chiq`],[15,`Kam`],[30,`O‘rta`],[45,`Ko‘p`]],e.traffic,t=>{e.traffic=t,e.graphicsAuto=!1})),c(t,`Piyodalar`,`Trotuar va zebralardagi odamlar`,l([[0,`O‘chiq`],[50,`Kam`],[90,`O‘rta`],[140,`Ko‘p`]],e.pedestrians,t=>{e.pedestrians=t,e.graphicsAuto=!1})),c(t,`Ob-havo`,`Yomg‘irda yo‘l ho‘l: ilashish kamayadi, tormoz yo‘li uzayadi`,l([[`clear`,`Quruq`],[`rain`,`Yomg‘ir`],[`auto`,`O‘zgaruvchan`]],e.weather,t=>e.weather=t));let r=s(`Haydash`);if(c(r,`Uzatmalar qutisi`,`Mexanikada E / Q bilan almashtiriladi · Shift+M`,l([[!0,`Avtomat`],[!1,`Mexanika`]],e.automatic,t=>e.automatic=t)),c(r,`Turbo kit`,`Bosim, turbina hushtagi, «pssh» va «paq-paq» · B`,l([[!0,`Yoqiq`],[!1,`O‘chiq`]],e.turbo,t=>e.turbo=t)),c(r,`Jarimalar`,`Radar, qizil chiroq, zebrada yo‘l bermaslik, piyodani urish · o‘chiq bo‘lsa pul yechilmaydi`,l([[!0,`Yoqiq`],[!1,`O‘chiq`]],e.fines,t=>e.fines=t)),d.append(t,r),n){let e=s(`Karyera`),t=Q(`button`,`ghost-btn`);t.type=`button`,t.append(ja(`reset`),`Qaytadan boshlash`),t.addEventListener(`click`,()=>{confirm(`Hamyon, reyting, safarlar tarixi va tyuning o‘chiriladi. Davom etasizmi?`)&&n()}),c(e,`Karyerani qaytadan boshlash`,`Pul, reyting, tarix, jarimalar va tyuning — birinchi kundagidek`,t),d.append(e)}}let f=Q(`div`,`settings-page`);{let t=s(`Mashina`),n={cobalt:`1.5 B15D2 · oldi yuritma · 1250 kg · turbo kit o‘rnatsa bo‘ladi`,mercedes:`6.2 V8 Biturbo · 650 o.k. · 340 km/soat (300+) · Tejamkor yoqilg‘i · RWD drift`,bmw:`4.4 V8 Twin-Turbo CS · 635 o.k. · Uchish rejimi [Y] · 430 km/soat`,tesla:`Dual Motor Performance · 0-100 km/s 3.1s · 350 km/s · Elektr sedan`,gentra:`1.5 DOHC 16V Stage 2 Tuning · Bunker 100% qora oyna · 260 km/soat · Toshkent afsonasi`,byd:`Blade Battery EV · 204 o‘k / 310 Nm · Zamonaviy Krossover · 0 litr benzin · Hashamatli salon`,lixiang:`Dual-Motor Flagship · 449 o‘k / 620 Nm · Star Ring Halo LED & LiDAR · Premium 6-o‘rindiqli SUV`},r=Q('div','car-pick');n.f1=`FIA Formula 1 Hyperkar · 1050 HP Turbo-Hybrid · 620 km/soat`;n.malibu=`3.0 Twin-Turbo (G87) · 460 o.k. · 360 km/soat · Sport Kupe`;n.tahoe=`6.0 V12 Biturbo · 900 o.k. · 350 km/soat · Brabus G900`;n.zeekr=`2.0 Turbo AMG 4MATIC · 420 o.k. · 470 km/soat · Xetchbek`;n.gelik=`4.0 V8 Biturbo · 585 o.k. · 400 km/soat · G63 AMG`;n.dodge=`6.2L V8 Supercharged SRT Demon · 840 HP · 490 km/soat · Haqiqiy 3D Model`;n.svj=`6.5L V12 Aventador SVJ · 770 HP · 560 km/soat · Full Tuning`;n.porsche=`3.8L Twin-Turbo Flat-6 · Stage 3 · 950 HP · 580 km/soat · Full Tuning`;n.bugatti=`8.0 W16 Quad-Turbo · 1500 HP · 570 km/soat`;n.nexia=`1.5 DOHC · Sport Paket · 290 km/soat`;n.damas=`1.25L · Ixcham shahar xetchbeki · 250 km/soat`;for(let t of it){let isOwn=isOwnerAdmin()||t==='cobalt'||(e.ownedCars&&e.ownedCars.includes(t));let price=CAR_PRICES[t]||0;let pBadge=isOwnerAdmin()?'BEPUL (ADMIN VIP)':(isOwn?'Garajda bor ✓':Y(price));let i=Q('button',t===e.car?'on':'');i.type='button',i.dataset.car=t;let bTitle=Q('b','',rt[t].name);let bBadge=Q('span','car-price-badge',pBadge);bBadge.style.cssText='display:inline-block;margin-left:8px;font-size:11px;padding:2px 6px;border-radius:4px;background:'+(isOwnerAdmin()?'#10b981':'#3b82f6')+';color:#fff;';bTitle.append(bBadge);i.append(bTitle,Q('small','',n[t]||rt[t].name));i.addEventListener('click',()=>{let nowOwn=isOwnerAdmin()||t==='cobalt'||(e.ownedCars&&e.ownedCars.includes(t));if(!nowOwn){if(e.money>=price){e.money-=price;if(!e.ownedCars)e.ownedCars=['cobalt'];e.ownedCars.push(t);Ca(e);Z('🎉 Tabriklaymiz! '+rt[t].name+' xarid qilindi!',3000);}else{Z('❌ Mablag‘ yetarli emas! Narxi: '+Y(price)+'. Taksida mijoz tashib pul ishlang.',3000);return;}}e.car=t;r.querySelectorAll('button').forEach(e=>e.classList.toggle('on',e.dataset.car===t));o();});r.append(i)}t.append(r),f.append(t);let i=s(`Rang`),a=[[`#cfd2d2`,`Oq`],[`#b9bec4`,`Kumush`],[`#6d7278`,`Kulrang`],[`#141619`,`Qora`],[`#1f3354`,`To‘q ko‘k`],[`#8e1b20`,`Qizil`],[`#f2c230`,`Sariq`],[`#2f5a3e`,`Yashil`],[`#c9b48c`,`Bej`],[`#4a2a5c`,`Binafsha`]],u=Q(`div`,`paints`),d=Q(`input`);d.type=`color`,d.value=e.carColor,d.title=`Boshqa rang`;let p=t=>{e.carColor=t,u.querySelectorAll(`button`).forEach(e=>e.classList.toggle(`on`,e.dataset.hex===t)),d.value=t,o()};for(let[t,n]of a){let r=Q(`button`,t===e.carColor?`on`:``);r.type=`button`,r.dataset.hex=t,r.title=n,r.setAttribute(`aria-label`,n),r.style.setProperty(`--c`,t),r.addEventListener(`click`,()=>p(t)),u.append(r)}d.addEventListener(`input`,()=>p(d.value));let m=Q(`label`,`paint-custom`);m.append(d,Q(`span`,``,`Boshqa rang`)),u.append(m),i.append(u),f.append(i);let h=s(`Tonirovka`);h.append(Q(`p`,`set-note`,`Foiz — oynaning qorayishi. 100% — qop-qora; salondan qaralganda plyonka biroz ochroq ko‘rinadi.`));let g=e=>`rgba(10, 14, 18, ${.15+e/100*.85})`,_=(t,n)=>c(h,t,``,l(mt.map(e=>[e,e?`${e}%`:`Yo‘q`]),e.tint[n],t=>e.tint={...e.tint,[n]:t},g));_(`Old oyna`,`front`),_(`Orqa oyna`,`rear`),_(`Old yon oynalar`,`fside`),_(`Orqa yon oynalar`,`rside`),f.append(h);let plSec=s(`Davlat raqami`);plSec.append(Q(`p`,`set-note`,`Avtomobil davlat ro‘yxatidan o‘tgan raqami. Xohlagan raqam va harflarni tanlang.`));let plRow=Q(`div`,`settings-plate-row`),cpPl=getCarPlate(),plBdg=Q(`div`,`uz-plate-badge`);plBdg.innerHTML=`<span class="plate-reg">${cpPl.reg}</span><span class="plate-num">${cpPl.num}</span><div class="plate-uz"><span class="plate-flag"></span><span class="plate-uz-text">UZ</span></div>`;let plBtn=Q(`button`,`btn primary btn-sm`);plBtn.type=`button`,plBtn.textContent=`✏️ Nomer almashtirish`,plBtn.onclick=()=>openPlateCustomizer(()=>La(`Sozlamalar`,Ua(e,t,n),Ia)),plRow.append(plBdg,plBtn),plSec.append(plRow),f.append(plSec)}let p=Q(`div`,`settings-page`);{let t={low:`Past`,medium:`O‘rta`,high:`Yuqori`},n=s(`Avtomatik sozlash`);if(wa){let e=Q(`div`,`machine`),r=Q(`div`);r.append(Q(`b`,``,wa.gpu),Q(`small`,``,`${wa.cores} yadro${wa.memory?` · ${wa.memory} GB+ xotira`:``} · ekran ×${wa.dpr}`)),e.append(ja(`monitor`),r,Q(`span`,`tier`,`Tavsiya: ${t[wa.tier]}`)),n.append(e)}let r=Q(`div`,`set-stack`),i=()=>{r.replaceChildren();let t=s(`Tasvir`),n=t=>n=>{e[t]=n,e.graphicsAuto=!1,a.querySelectorAll(`button`).forEach((e,t)=>e.classList.toggle(`on`,t===1))};c(t,`Grafika sifati`,`Past — yengil soya va FXAA, kuchsiz noutbuklar uchun · Yuqori — 4K soya, Retina tiniqlik`,l([[`low`,`Past`],[`medium`,`O‘rta`],[`high`,`Yuqori`]],e.quality,n(`quality`))),c(t,`Tiniqlik`,`Ekran piksellarining qanchasi chiziladi · pasaytirsa FPS oshadi, kompyuter kamroq qiziydi`,l([[.5,`50%`],[.75,`75%`],[1,`100%`]],e.resolution,n(`resolution`))),c(t,`FPS chegarasi`,`Noutbuk qizib ketsa yoki batareyani tejash uchun pasaytiring`,l([[30,`30`],[60,`60`],[120,`120`],[0,`Cheksiz`]],e.maxFps,n(`maxFps`))),c(t,`FPS ko‘rsatkichi`,`Ekranning o‘ng yuqori burchagida`,l([[!1,`O‘chiq`],[!0,`Yoqiq`]],e.showFps,t=>e.showFps=t)),r.append(t)},a=l([[!0,`Yoqiq`],[!1,`O‘chiq`]],e.graphicsAuto,t=>{e.graphicsAuto=t,t&&wa&&Object.assign(e,_a(wa)),queueMicrotask(i)});c(n,`Kompyuterga moslash`,`Sifat, tiniqlik, FPS, mashina va piyodalar soni shu kompyuterga qarab tanlanadi; FPS tushib ketsa o‘yin o‘zi yengillashtiradi`,a),i(),p.append(n,r)}let m=Q(`div`,`settings-page`);{let t=s(`Balandlik`);c(t,`Umumiy ovoz`,``,u(e.master,t=>e.master=t)),c(t,`Dvigatel va turbo`,``,u(e.engine,t=>e.engine=t)),c(t,`Radio`,``,u(e.radio,t=>e.radio=t)),c(t,`Effektlar`,`Signal, shina, urilish, haydovchilar`,u(e.sfx,t=>e.sfx=t));let n=s(`Atrofdagi haydovchilar`);c(n,`Urilganda / yo‘l to‘silganda`,`Haydovchi gapiradi, faqat signal chaladi yoki jim turadi`,l([[`voice`,`Gaplar`],[`horn`,`Faqat signal`],[`off`,`O‘chiq`]],e.aiVoice,t=>e.aiVoice=t));let r=s(`Radio stansiyalari`);if(Fi.length){let e=Q(`div`,`stations`);for(let t of Fi){let n=Q(`div`,`station`);n.append(ja(`radio`),Q(`span`,``,t.name),Q(`small`,``,`${t.tracks.length} ta qo‘shiq`)),e.append(n)}r.append(e,Q(`p`,`set-note`,`R — keyingi stansiya · N — keyingi qo‘shiq · Shift+R — o‘chirish`))}else r.append(Q(`p`,`set-note`,"`radio/<stansiya>/` papkasiga mp3 yoki m4a fayllarni tashlang."));m.append(t,n,r)}let h={game:d,car:f,graphics:p,sound:m},g=e=>{Ha=e;for(let[t,n]of Object.entries(h))n.hidden=t!==e;i.querySelectorAll(`button`).forEach(t=>t.classList.toggle(`on`,t.dataset.tab===e))};for(let[e,t,n,r]of Va){let a=Q(`button`);a.type=`button`,a.dataset.tab=e;let o=Q(`span`,`mb-text`);o.append(Q(`b`,``,t),Q(`small`,``,r)),a.append(ja(n),o),a.addEventListener(`click`,()=>g(e)),i.append(a)}Ma(i);let _=Q(`button`,`ghost-btn`);_.type=`button`,_.append(ja(`reset`),`Standartga qaytarish`),_.addEventListener(`click`,()=>{Object.assign(e,structuredClone(xa)),wa&&Object.assign(e,_a(wa)),o(),r.replaceWith(Ua(e,t,n))});let v=Q(`div`,`settings-foot`);v.append(Q(`span`,``,`O‘zgarishlar darhol saqlanadi`),_),a.append(d,f,p,m);let y=Q(`div`,`settings-main`);return y.append(a,v),r.append(i,y),g(Ha),r}var Wa=[[`Haydash`,`car`,[[`W / ↑`,`Gaz`],[`S / ↓`,`Tormoz · to‘xtagach orqaga`],[`A D / ← →`,`Rul`],[`Space`,`Ruchnoy — drift`],[`Space + W`,`Joyida burnout`],[`S + W`,`Oborot bilan start`],[`E / Q`,`Uzatma ↑ / ↓ (mexanika)`],[`I`,`Kruiz-kontrol (+ / − tezlik)`],[`Shift+M`,`Avtomat ↔ mexanika`],[`B`,`Turbo kit`],[`Backspace`,`Yo‘lga qaytarish`]]],[`Taksi`,`map`,[[`P`,`Telefon: buyurtma, hamyon, tarix`],[`Enter / Delete`,`Buyurtmani qabul / rad etish`],[`1 … 5`,`Telefon bo‘limlari`],[`G`,`AGZS: metan · avtoservis`]]],[`Chiroq va signal`,`light`,[[`L`,`Faralar`],[`F`,`Uzoq fara · morgat`],[`Z / X`,`Chap / o‘ng povorotnik`],[`V`,`Avariya chirog‘i`],[`H`,`Signal`]]],[`Kamera`,`camera`,[[`C`,`Orqadan · uzoqdan · salon · kapot · kino`],[`Sichqoncha`,`Bosib turib atrofga qarash`]]],[`Radio`,`radio`,[[`R`,`Keyingi stansiya`],[`N`,`Keyingi qo‘shiq`],[`Shift + R`,`O‘chirish`]]],[`Boshqa`,`info`,[[`M`,`Shahar xaritasi`],[`T`,`Vaqt: tong · kun · shom · tun`],[`K`,`+1 mln so‘m (pul kodi)`],[`J`,`Metanni bir zumda to‘ldirish`],[`U`,`Kuzovni tiklash (ezilishsiz)`],[`Esc`,`Pauza`],[`Tab`,`Shu oyna`]]],[`Gamepad`,`gamepad`,[[`RT / LT`,`Gaz / tormoz`],[`Chap stik`,`Rul`],[`A`,`Ruchnoy`],[`LB / RB`,`Uzatma`],[`Y`,`Kamera`]]]];function Ga(){let e=Q(`div`,`controls`);for(let[t,n,r]of Wa){let i=Q(`section`,`ctl-card`),a=Q(`h3`);a.append(ja(n),t);let o=Q(`dl`,`keys`);for(let[e,t]of r){let n=Q(`dt`);e.split(` / `).forEach((e,t)=>{t&&n.append(Q(`span`,`or`,`/`)),e.split(` + `).forEach((e,t)=>{t&&n.append(Q(`span`,`or`,`+`)),n.append(Q(`kbd`,``,e))})}),o.append(n,Q(`dd`,``,t))}i.append(a,o),e.append(i)}return e}function Ka(e,t){let n=Q(`div`,`garage`),r=()=>{n.replaceChildren();let i=Q(`div`,`garage-head`),a=Q(`div`);a.append(Q(`small`,``,`Hamyon`),Q(`br`),Q(`b`,``,Y(e.money))),i.append(a,Q(`span`,`muted`,`Narxlar Toshkent ustaxonalari bo‘yicha taxminiy`)),n.append(i);let o=e.profile.damage,s=Q(`section`,`set-section`);s.append(Q(`h3`,``,`Ta’mirlash`));let c=Q(`div`,`upgrade`);c.append(Q(`b`,``,`Kuzov va dvigatel holati: ${Math.round((1-o)*100)}%`));let l=Q(`div`,`dmg-bar`),u=Q(`i`);u.style.width=`${o*100}%`,l.append(u),c.append(l,Q(`small`,``,o>.01?`Shikast quvvatni kamaytiradi (to‘liq shikastda −30%).`:`Mashina butun — ta’mir kerak emas.`));let d=e.repairCost(),f=Q(`button`,``,d>0?`Ta’mirlash — ${Y(d)}`:`Ta’mir kerak emas`);f.type=`button`,f.disabled=d<=0||e.money<d,f.addEventListener(`click`,()=>{e.repair()&&(t(),r())}),c.append(f),s.append(c),n.append(s);let p=Q(`section`,`set-section`);p.append(Q(`h3`,``,`Tyuning`));let m=Q(`div`,`garage-grid`);for(let n of aa){let i=e.profile.upgrades[n.id],a=Q(`div`,`upgrade${i?` owned`:``}`);a.append(Q(`b`,``,n.name),Q(`small`,``,n.desc),Q(`span`,`price`,i?`O‘rnatilgan ✓`:Y(n.price)));let o=Q(`button`,``,i?`Sotib olingan`:`Sotib olish`);o.type=`button`,o.disabled=i||e.money<n.price,o.addEventListener(`click`,()=>{e.buy(n.id)&&(t(),r())}),a.append(o),m.append(a)}p.append(m),n.append(p)};return r(),n}function qa(){let e=Q(`div`,`credits-panel`),t=(t,n,r,i,a)=>{let o=Q(`div`,`credit`),s=Q(`a`,``,n);s.href=r,s.target=`_blank`,s.rel=`noopener`;let c=Q(`div`);c.append(Q(`b`,``,t),s),o.append(c,Q(`span`,``,`${i} · ${a}`)),e.append(o)};return t(`Cobalt (o‘yinchi va AI)`,`«Chevrolet Cobalt LTZ 2014»`,`https://sketchfab.com/3d-models/chevrolet-cobalt-ltz-2014-f91cbef731444f939e263041400216ca`,`Q.SARDOR`,`CC BY 4.0`),t(`Mercedes-Benz C63 AMG (o‘yinchi)`,`«Mercedez-Benz»`,`https://sketchfab.com/3d-models/mercedez-benz-21735a98aeeb473fb8f0d4288c0b0a7b`,`Q.SARDOR`,`Sketchfab Standard`),t(`V8 salt yurish ovozi`,`«Muscle_Idle.ogg»`,`https://freesound.org/people/FreeCarSoundsGaming/sounds/535038/`,`FreeCarSoundsGaming`,`CC0`),t(`V8 tezlanish / sekinlashish ovozi`,`«Generic V8 Engine Sound»`,`https://opengameart.org/content/generic-v8-engine-sound`,`DerMeehdrescher / Meehdrescher Studios`,`CC-BY-SA 4.0`),t(`Spark (AI)`,`«Chevrolet Spark»`,`https://sketchfab.com/3d-models/chevrolet-spark-3833436502494906a2ea9c3975f4de94`,`Q.SARDOR`,`Sketchfab Standard`),e.append(Q(`p`,`set-note`,`Modellar o‘yin uchun qayta ishlangan: o‘lcham, materiallar, soddalashtirish. Shahar, ovozlar va interfeys — kodda yaratilgan.`)),e}var Ja=[{kind:`gas`,name:`Furqat AGZS`,road:`Furqat ko‘chasi`,at:.32,side:1},{kind:`gas`,name:`Afrosiyob AGZS`,road:`Afrosiyob ko‘chasi`,at:.68,side:-1},{kind:`gas`,name:`Bodomzor AGZS`,road:`Bodomzor ko‘chasi`,at:.22,side:1},{kind:`gas`,name:`Labzak AGZS`,road:`Labzak ko‘chasi`,at:.62,side:1},{kind:`gas`,name:`Chilonzor AGZS`,road:`Chilonzor ko‘chasi`,at:.3,side:-1},{kind:`service`,name:`Minor avtoservis`,road:`Minor ko‘chasi`,at:.62,side:-1},{kind:`service`,name:`Beruniy avtoservis`,road:`Beruniy ko‘chasi`,at:.36,side:1}],Ya={gas:[16,10],service:[14,11]};function Xa(e){let t=[];for(let n of Ja){let r=e.roads.find(e=>e.name===n.road);if(!r)continue;let[i,a]=Ya[n.kind];for(let o=0;o<40;o++){let s=r.length*n.at+(o%2?1:-1)*Math.ceil(o/2)*6;if(s<40||s>r.length-40||er(e.nodes,r,s,i+12))continue;let{p:c,normal:l}=K(r,s),u=r.spec.width/2+Wn+a,d=c.x+l.x*n.side*u,f=c.y+l.y*n.side*u,p=Math.atan2(n.side*l.x,n.side*l.y),m=Za(n.kind,n.name,d,f,p,i,a);if([[-1,-1],[1,-1],[1,1],[-1,1],[0,1],[0,0]].every(([t,n])=>{let o=Qa(m,t*i,n*a),s=e.nearest(o.x,o.z);return!s||s.road===r?e.edgeDistance(o.x,o.z)>3.9:e.edgeDistance(o.x,o.z)>6.5})&&!t.some(e=>Math.hypot(e.x-d,e.z-f)<60)){t.push(m);break}}}let n=new m,r=new U,i=new U,a=new U,o=new U,s=[];for(let e of t){for(let t of[r,i,a,o])t.setTransform(e.x,0,e.z,e.yaw);let{hw:t,hd:n}=e;if(r.quadUV({x:-t,y:.016,z:n},{x:t,y:.016,z:n},{x:t,y:.016,z:-n},{x:-t,y:.016,z:-n},[0,n*2/8,t*2/8,n*2/8,t*2/8,0,0,0]),i.color.set(`#bdb9b0`),i.box(0,0,n-.2,t*2,.15,.4),e.kind===`gas`){a.color.set(`#f4f4f2`),a.box(0,5.2,-.5,20,.7,10,{bottom:!0}),a.color.set(`#1f8a4c`),a.box(0,5.15,-.5,20.2,.25,10.2,{top:!1}),i.color.set(`#dcdad4`);for(let t of[-7,7])for(let n of[-3.8,2.8]){i.box(t,0,n,.45,5.2,.45);let r=Qa(e,t,n);Ve(r.x,2.6,r.z,2.6,.3)}for(let t of[-3.6,3.6]){i.color.set(`#c9c6bd`),i.box(t,0,-.5,1.2,.22,6.4),o.color.set(`#2c6e49`),o.box(t,.22,-.5,.7,1.7,.9);let n=Qa(e,t,-.5);Be(n.x,.9,n.z,.6,.9,3.2,e.yaw)}a.color.set(`#e9e4d8`),a.box(0,0,n-3,11,3.4,4.5),o.color.set(`#2a3440`),o.box(0,.3,n-5.26,7,2.2,.06,{top:!1});let r=Qa(e,0,n-3);Be(r.x,1.7,r.z,5.5,1.7,2.25,e.yaw),i.color.set(`#7c838c`),i.box(-t+1.2,0,-n+1,.3,4.4,.3);let c=Qa(e,-t+1.2,-n+1);Ve(c.x,2,c.z,2,.2),s.push($a(e,eo(),-t+1.2,4.4,-n+1,2.2,2.8)),s.push($a(e,to(`METAN · AGZS`,`#1f8a4c`),0,5.2,-5.62,9,.6,!0))}else{a.color.set(`#d9d2c3`),a.box(0,0,n-4.2,20,5.6,8.4),o.color.set(`#55606b`);for(let e of[-4.8,4.8])o.box(e,0,n-8.43,6,4,.06,{top:!1});let t=Qa(e,0,n-4.2);Be(t.x,2.8,t.z,10,2.8,4.2,e.yaw),s.push($a(e,to(`AVTOSERVIS · TA’MIR · TYUNING`,`#c2412b`),0,4.3,n-8.47,15,1.1,!0)),a.color.set(`#f0c419`);for(let e of[-9,-4.8,-.6,.6,4.8,9])a.box(e,.017,-2,.18,.004,9)}}let c=kn(),l=e=>new d({roughness:.85,vertexColors:!0,...e}),u=[new x(r.build(),new d({map:c,color:`#f2f2f2`,roughness:.9,polygonOffset:!0,polygonOffsetFactor:-1.6,polygonOffsetUnits:-1.6})),new x(i.build(),l({})),new x(a.build(),l({roughness:.6})),new x(o.build(),l({roughness:.5,metalness:.2}))];for(let e of u)e.castShadow=e!==u[0],e.receiveShadow=!0,n.add(e);return n.add(...s),{sites:t,footprints:t.map(e=>({x:e.x,z:e.z,hw:e.hw,hd:e.hd,yaw:e.yaw})),group:n}}function Za(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return{kind:e,name:t,x:n,z:r,yaw:i,hw:a,hd:o,inside(t,i){let l=t-n,u=i-r,d=s*l-c*u,f=c*l+s*u;return Math.abs(d)<a-.5&&f>-o-2.25&&f<(e===`gas`?o-5.5:o-8.5)}}}function Qa(e,t,n){let r=Math.cos(e.yaw),i=Math.sin(e.yaw);return{x:e.x+r*t+i*n,z:e.z-i*t+r*n}}function $a(e,t,n,r,i,a,o,s=!1){let c=new x(new w(a,o),new d({map:t,emissiveMap:t,emissive:`#ffffff`,emissiveIntensity:.35,roughness:.5,side:s?0:2})),l=Qa(e,n,i-.02);return c.position.set(l.x,r+(s?0:o/2-.2),l.z),c.rotation.y=e.yaw+Math.PI,c}function eo(){let{c:e,x:t}=Vn(256,320);return t.fillStyle=`#1f8a4c`,t.fillRect(0,0,256,320),t.fillStyle=`#ffffff`,t.fillRect(12,12,232,296),t.fillStyle=`#1f8a4c`,t.textAlign=`center`,t.font=`800 54px Inter, sans-serif`,t.fillText(`METAN`,128,86),t.font=`600 26px Inter, sans-serif`,t.fillStyle=`#3a4652`,t.fillText(`CNG · 1 m³`,128,136),t.fillStyle=`#111`,t.fillRect(28,166,200,96),t.fillStyle=`#ffb21a`,t.font=`700 64px Oxanium, monospace`,t.fillText(Xi.toLocaleString(`ru-RU`).replace(/ /g,` `),128,236),t.fillStyle=`#3a4652`,t.font=`600 22px Inter, sans-serif`,t.fillText(`so‘m`,128,292),G(e,!0,!1)}function to(e,t){let{c:n,x:r}=Vn(1024,96);return r.fillStyle=t,r.fillRect(0,0,1024,96),r.fillStyle=`#ffffff`,r.font=`800 54px Inter, sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(e,512,52,1e3),G(n,!0,!1)}var no=150,ro=150,io=200,ao=40,oo=[`#2f3a4c`,`#7a1f2b`,`#e6e2d8`,`#3d6b4f`,`#c9a227`,`#25364f`,`#6b4b8a`,`#a8b3bf`,`#1b1c1f`,`#b5562f`,`#4d7ea8`,`#e07a8f`],so=class{net;signals;crossings=[];spans=[];peds=[];nextId=1;target=90;spawnTimer=0;meshes;anim;crossingByLane=new Map;onHit=()=>{};onZebra=()=>{};zebraWarned=new Map;constructor(e,t,n,r){this.net=e,this.signals=n,this.buildCrossings(t),this.buildSpans();let{meshes:i,anim:a}=lo(r);this.meshes=i,this.anim=a}setDensity(e){this.target=Math.min(144,e)}get count(){return this.peds.length}buildCrossings(e){let{nodes:t}=this.net;for(let n of t)for(let r of n.entries)if(r.road.kind!==`highway`&&r.road.kind!==`ring`)for(let i of[-1,1]){let a=r.s+i*(n.radius+2.5);if(!r.road.closed&&(a<0||a>r.road.length))continue;let{p:o,tan:s}=K(r.road,a);if(t.some(e=>e!==n&&e.pos.distanceTo(o)<e.radius+3))continue;let c={id:this.crossings.length,road:r.road,node:n,s:a,x:o.x,z:o.y,tx:s.x,tz:s.y,halfWidth:r.road.spec.width/2,busy:0,incoming:e.lanes.filter(e=>e.road===r.road&&e.to===n&&e.dir===-i),outgoing:e.lanes.filter(e=>e.road===r.road&&e.from===n&&e.dir===i)};this.crossings.push(c);for(let e of c.incoming)this.laneCross(e.id).end=c;for(let e of c.outgoing)this.laneCross(e.id).start=c}}laneCross(e){let t=this.crossingByLane.get(e);return t||this.crossingByLane.set(e,t={end:null,start:null}),t}crossingBusy(e,t){let n=this.crossingByLane.get(e.id),r=n&&(t?n.end:n.start);return!!r&&r.busy>0}buildSpans(){for(let e of this.net.roads){if(e.kind===`highway`)continue;let t=[];for(let n of this.net.nodes)for(let r of n.entries)r.road===e&&t.push({s:r.s,node:n});t.sort((e,t)=>e.s-t.s);let n=(t,n)=>this.crossings.find(r=>r.road===e&&r.node===t&&Math.abs(r.s-n)<.01)??null,r=(e,t,r)=>{if(!e)return{s:t,c:null};let i=n(e,t+r*(e.radius+2.5));return{s:t+r*(e.radius+(i?2.5:1)),c:i}},i=(t,n,i,a)=>{let o=r(t,n,1),s=r(i,a,-1);if(s.s-o.s<8)return;let c=K(e,(o.s+s.s)/2).p;this.spans.push({road:e,a:o.s,b:s.s,ca:o.c,cb:s.c,mx:c.x,mz:c.y})};if(e.closed)for(let n=0;n<t.length;n++){let r=t[n],a=t[(n+1)%t.length];i(r.node,r.s,a.node,n+1<t.length?a.s:a.s+e.length)}else{let n={s:2,node:null};for(let e of t)i(n.node,n.s,e.node,e.s),n=e;i(n.node,n.s,null,e.length-2)}}}walkOffset(e){return e.spec.width/2+Wn*.55}step(e,t,n,r){for(let e=this.peds.length-1;e>=0;e--){let t=this.peds[e],r=Math.hypot(t.x-n.x,t.z-n.z);!t.pinned&&(r>io||this.peds.length>this.target+8)&&this.remove(e)}if(this.spawnTimer-=e,this.peds.length<this.target&&this.spawnTimer<=0){let e=this.peds.length===0;for(let t=0;t<(e?this.target:2);t++)this.spawn(n,e?0:ao);this.spawnTimer=.2}for(let e of this.crossings)e.busy=0;for(let e of this.peds)e.mode===`cross`&&e.crossing&&e.crossing.busy++;let i=Math.hypot(n.vx,n.vz),a=Math.sin(n.yaw),o=Math.cos(n.yaw);for(let s of this.peds){if(s.px=s.x,s.pz=s.z,s.pyaw=s.yaw,s.mode!==`knocked`&&s.mode!==`board`){let e=s.x-n.x,t=s.z-n.z,r=e*a+t*o,c=e*o-t*a;if(Math.abs(r)<2.55&&Math.abs(c)<1.05&&i>1.6){this.knock(s,n,i);continue}r>0&&r<5+i*.9&&Math.abs(c)<2.2&&i>2.5&&s.mode!==`cross`&&(s.dodge=c>=0?1:-1)}switch(s.mode){case`walk`:this.walk(s,e);break;case`wait`:this.wait(s,e,t,r);break;case`cross`:this.cross(s,e);break;case`hail`:s.phase+=e*3,this.place(s);break;case`board`:case`alight`:this.goTo(s,e);break;case`knocked`:this.tumble(s,e)}}if(i>2)for(let e of this.crossings){if(!e.busy)continue;let r=n.x-e.x,i=n.z-e.z;Math.abs(r*e.tx+i*e.tz)>3||Math.abs(r*e.tz-i*e.tx)>e.halfWidth||t-(this.zebraWarned.get(e.id)??-99)<12||(this.zebraWarned.set(e.id,t),this.onZebra(e))}}walk(e,t){let n=e.span;if(e.s+=e.dir*e.speed*t,e.phase+=t*e.speed*4.2,e.dodge?(e.lat=Math.max(-1.6,Math.min(1.6,e.lat+e.dodge*t*4.5*e.side)),e.dodge=0):e.lat+=(0-e.lat)*Math.min(1,t*.6),e.dir>0?e.s>=n.b:e.s<=n.a){e.s=e.dir>0?n.b:n.a;let t=e.dir>0?n.cb:n.ca;t&&Math.random()<.6?(e.mode=`wait`,e.crossing=t,e.timer=0):e.dir=e.dir>0?-1:1}this.place(e)}wait(e,t,n,r){let i=e.crossing;if(e.timer+=t,e.phase*=.9,e.timer>30){e.mode=`walk`,e.dir=e.dir>0?-1:1;return}let a=i.incoming.length?this.signals.state(i.incoming[0],n):null,o=a===null||a===`red`,s=r.every(e=>{let t=i.x-e.x,n=i.z-e.z,r=Math.hypot(t,n),o=Math.hypot(e.vx,e.vz);return r<7?o<.5&&r>4:a===`red`?r>12||o<1:r>45||o<1||(e.vx*t+e.vz*n)/(o*r)<.3||r/o>5.5});o&&s&&e.timer>.6&&(e.mode=`cross`,e.t=0,i.busy++),this.place(e)}cross(e,t){let n=e.crossing,r=2*(this.walkOffset(n.road)-Wn*.25);e.t=Math.min(1,e.t+e.speed*1.15*t/r),e.phase+=t*e.speed*4.6,e.t>=1&&(e.side=e.side>0?-1:1,e.dir=e.dir>0?-1:1,e.mode=`walk`,e.crossing=null,e.lat=0),this.place(e)}goTo(e,t){let n=e.tx-e.x,r=e.tz-e.z,i=Math.hypot(n,r),a=e.speed*1.2*t;if(e.phase+=t*e.speed*4.4,i<=a){e.x=e.tx,e.z=e.tz,e.timer=-1;return}e.x+=n/i*a,e.z+=r/i*a,e.yaw=co(e.yaw,Math.atan2(n,r),t*8)}knock(e,t,n){e.mode=`knocked`,e.vx=t.vx*.8,e.vz=t.vz*.8,e.vy=2+n*.12,e.y=0,e.fall=0,e.timer=7,e.pinned=!1,this.onHit(e,n)}tumble(e,t){if(e.vy-=9.81*t,e.y=Math.max(0,e.y+e.vy*t),e.y===0&&(e.vx*=Math.max(0,1-t*5),e.vz*=Math.max(0,1-t*5),e.vy=0),e.x+=e.vx*t,e.z+=e.vz*t,e.fall=Math.min(1,e.fall+t*3),e.timer-=t,e.timer<=0){let t=this.nearestSpan(e.x,e.z);if(!t)return;Object.assign(e,t,{mode:`walk`,y:0,fall:0,lat:0,speed:.8}),this.place(e)}}place(e){let t=e.span.road,n=this.walkOffset(t);if(e.mode===`cross`){let r=e.crossing,{normal:i}=K(t,r.s),a=n-Wn*.25,o=e.side*a*(1-2*e.t);e.x=r.x+i.x*o,e.z=r.z+i.y*o,e.yaw=Math.atan2(-i.x*e.side,-i.y*e.side);return}let{p:r,tan:i,normal:a}=K(t,e.s),o=e.mode===`hail`?t.spec.width/2+.7:n+e.lat*e.side+(e.id%5-2)*.25,s=e.side*(e.mode===`wait`?n-Wn*.25:o);e.x=r.x+a.x*s,e.z=r.y+a.y*s,e.yaw=e.mode===`hail`||e.mode===`wait`?co(e.yaw,Math.atan2(-a.x*e.side,-a.y*e.side),.2):Math.atan2(i.x*e.dir,i.y*e.dir)}nearestSpan(e,t){let n=this.net.nearest(e,t);if(!n)return null;let r=n.road,i=null;for(let e of this.spans){if(e.road!==r)continue;let t=r.closed&&n.s<e.a?n.s+r.length:n.s;t>=e.a&&t<=e.b&&(i=e)}if(!i)return null;let{p:a,normal:o}=K(r,n.s),s=(e-a.x)*o.x+(t-a.y)*o.y>=0?1:-1,c=r.closed&&n.s<i.a?n.s+r.length:n.s;return{span:i,side:s,s:c,dir:Math.random()<.5?1:-1}}make(e,t,n){let r={id:this.nextId++,span:e,side:t,s:n,dir:Math.random()<.5?1:-1,lat:0,speed:1.1+Math.random()*.45,mode:`walk`,timer:0,crossing:null,t:0,x:0,z:0,yaw:0,px:0,pz:0,pyaw:0,phase:Math.random()*6,pinned:!1,tx:0,tz:0,vx:0,vy:0,vz:0,y:0,fall:0,shirt:new y(oo[Math.floor(Math.random()*oo.length)]),tone:.8+Math.random()*.35,dodge:0};return this.place(r),r.px=r.x,r.pz=r.z,r.pyaw=r.yaw,this.peds.push(r),r}spawn(e,t){if(this.peds.length>=144)return;let n=this.spans.filter(n=>{let r=Math.hypot(n.mx-e.x,n.mz-e.z);return r<ro+(n.b-n.a)/2&&r>t-(n.b-n.a)/2});for(let r=0;r<6&&n.length;r++){let r=n[Math.floor(Math.random()*n.length)],i=r.a+Math.random()*(r.b-r.a),{p:a,normal:o}=K(r.road,i),s=Math.random()<.5?1:-1,c=this.walkOffset(r.road)*s,l=Math.hypot(a.x+o.x*c-e.x,a.y+o.y*c-e.z);if(!(l<t||l>ro)){this.make(r,s,i);return}}}remove(e){this.peds.splice(e,1)}kerbSpot(e,t){let n=this.nearestSpan(e,t);if(!n)return null;let{span:r,side:i}=n,a=Math.max(r.a+4,Math.min(r.b-4,n.s)),{p:o,normal:s}=K(r.road,a),c=i*(r.road.spec.width/2+.7);return{span:r,side:i,s:a,x:o.x+s.x*c,z:o.y+s.y*c,road:r.road}}randomSpot(e,t,n,r){for(let i=0;i<60;i++){let i=this.spans[Math.floor(Math.random()*this.spans.length)];if(i.b-i.a<20||i.road.kind===`ring`)continue;let a=i.a+6+Math.random()*(i.b-i.a-12),o=Math.random()<.5?1:-1,{p:s,normal:c}=K(i.road,a),l=o*(i.road.spec.width/2+.7),u=s.x+c.x*l,d=s.y+c.y*l,f=Math.hypot(u-e,d-t);if(!(f<n||f>r))return{span:i,side:o,s:a,x:u,z:d,road:i.road}}return null}hailer(e){let t=this.make(e.span,e.side,e.s);return t.mode=`hail`,t.pinned=!0,t.speed=1.2,this.place(t),t.px=t.x,t.pz=t.z,t}walkTo(e,t,n){e.mode===`board`&&Math.hypot(e.tx-t,e.tz-n)<.4||(e.mode=`board`,e.tx=t,e.tz=n,e.timer=0)}arrived(e){return(e.mode===`board`||e.mode===`alight`)&&e.timer<0}despawn(e){let t=this.peds.indexOf(e);t>=0&&this.peds.splice(t,1)}alight(e,t){let n=this.nearestSpan(e,t);if(!n)return null;let r=this.make(n.span,n.side,n.s),i={x:r.x,z:r.z};return r.x=r.px=e,r.z=r.pz=t,r.mode=`alight`,r.tx=i.x,r.tz=i.z,r.pinned=!0,r}release(e){e.pinned=!1,e.mode=`walk`,this.place(e)}isAlive(e){return this.peds.includes(e)}render(e){let[t,n]=this.meshes,r=new c,i=new A,a=new h,o=new L,s=new L(1,1,1),l=new y,u=0;for(let c of this.peds){if(u>=no)break;let d=c.px+(c.x-c.px)*e,f=c.pz+(c.z-c.pz)*e,p=c.yaw-c.pyaw;p=Math.atan2(Math.sin(p),Math.cos(p));let m=c.pyaw+p*e;c.mode===`knocked`?a.set(-Math.PI/2*c.fall,m,0,`YXZ`):a.set(0,m,0),i.setFromEuler(a),o.set(d,.02+c.y+(c.mode===`knocked`?.12*c.fall:0),f),r.compose(o,i,s),t.setMatrixAt(u,r),n.setMatrixAt(u,r),n.setColorAt(u,c.shirt),t.setColorAt(u,l.setScalar(c.tone));let h=c.mode===`walk`||c.mode===`cross`||c.mode===`board`||c.mode===`alight`?.5:c.mode===`knocked`?.15:.04;for(let e of this.anim)e.setXYZ(u,c.phase,h,+(c.mode===`hail`));u++}for(let e of this.meshes)e.count=u,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0);for(let e of this.anim)e.needsUpdate=!0}};function co(e,t,n){let r=t-e;return r=Math.atan2(Math.sin(r),Math.cos(r)),e+r*Math.min(1,n)}function lo(e){let n=e=>{let t=[],n=(e,n,r,i,a,o,s,c)=>{t.push({geo:new ae(e,n,r).translate(i,a,o),limb:s,color:c})};if(e)n(.38,.58,.22,0,1.19,0,0,`#fff`),n(.1,.34,.11,.25,1.3,0,3,`#fff`),n(.1,.34,.11,-.25,1.3,0,4,`#fff`);else{let e=`#c99772`,r=`#2a2d33`,i=`#151515`;n(.15,.82,.16,.1,.49,0,1,r),n(.15,.82,.16,-.1,.49,0,2,r),n(.16,.08,.26,.1,.04,.04,1,i),n(.16,.08,.26,-.1,.04,.04,2,i),n(.36,.1,.21,0,.92,0,0,r),n(.085,.3,.09,.25,.98,0,3,e),n(.085,.3,.09,-.25,.98,0,4,e),t.push({geo:new F(.115,12,9).scale(.9,1.08,1).translate(0,1.62,0),limb:0,color:e}),t.push({geo:new F(.118,12,6,0,Math.PI*2,0,Math.PI/2).translate(0,1.645,-.01),limb:0,color:`#1d1a17`}),n(.1,.09,.2,0,1.43,0,0,e)}return t},r=r=>{let a=n(r),o=[],s=[],c=[],l=[],u=[],p=new y;for(let{geo:e,limb:t,color:n}of a){let r=o.length/3,i=e.getAttribute(`position`),a=e.getAttribute(`normal`);p.set(n);for(let e=0;e<i.count;e++)o.push(i.getX(e),i.getY(e),i.getZ(e)),s.push(a.getX(e),a.getY(e),a.getZ(e)),c.push(p.r,p.g,p.b),l.push(t);let d=e.getIndex();for(let e=0;e<d.count;e++)u.push(r+d.getX(e))}let m=new T;m.setAttribute(`position`,new t(o,3)),m.setAttribute(`normal`,new t(s,3)),m.setAttribute(`color`,new t(c,3)),m.setAttribute(`aLimb`,new t(l,1)),m.setIndex(u);let h=new f(new Float32Array(450),3);h.setUsage(i),m.setAttribute(`aAnim`,h);let g=new d({vertexColors:!0,roughness:.85});g.onBeforeCompile=e=>{e.vertexShader=`attribute float aLimb;
attribute vec3 aAnim;
`+e.vertexShader.replace(`#include <beginnormal_vertex>`,`#include <beginnormal_vertex>
          float limbAng = 0.0;
          if (aLimb > 0.5) {
            float sideSign = aLimb < 1.5 ? 1.0 : aLimb < 2.5 ? -1.0 : aLimb < 3.5 ? -1.0 : 1.0;
            limbAng = sin(aAnim.x) * aAnim.y * sideSign * (aLimb > 2.5 ? 0.8 : 1.0);
            if (aAnim.z > 0.5 && aLimb > 3.5) limbAng = -2.6 + sin(aAnim.x * 2.0) * 0.3;
          }
          float lc = cos(limbAng), ls = sin(limbAng);
          objectNormal = vec3(objectNormal.x, lc * objectNormal.y - ls * objectNormal.z, ls * objectNormal.y + lc * objectNormal.z);`).replace(`#include <begin_vertex>`,`vec3 transformed = vec3(position);
          if (aLimb > 0.5) {
            float pivotY = aLimb < 2.5 ? 0.9 : 1.45;
            vec3 lp = transformed - vec3(0.0, pivotY, 0.0);
            transformed = vec3(lp.x, lc * lp.y - ls * lp.z, ls * lp.y + lc * lp.z) + vec3(0.0, pivotY, 0.0);
          }`)};let _=new v(m,g,no);return _.instanceColor=new f(new Float32Array(450).fill(1),3),_.frustumCulled=!1,_.castShadow=!0,_.count=0,e.add(_),{m:_,anim:h}},a=r(!1),o=r(!0);return{meshes:[a.m,o.m],anim:[a.anim,o.anim]}}var uo=9e3,fo=56,po=30,mo=class{target=0;rain=0;wet=0;lines;uniforms={uTime:{value:0},uCenter:{value:new L},uOpacity:{value:0},uNight:{value:0}};dry;autoTimer=60;auto=!1;constructor(e,t){this.dry=t.map(e=>({m:e,roughness:e.roughness,color:e.color.clone(),env:e.envMapIntensity}));let n=new Float32Array(uo*2*3),r=new Float32Array(uo*2);for(let e=0;e<uo;e++){let t=Math.random(),i=Math.random(),a=Math.random();for(let o=0;o<2;o++)n.set([t,i,a],(e*2+o)*3),r[e*2+o]=o}let i=new T;i.setAttribute(`position`,new N(n,3)),i.setAttribute(`aEnd`,new N(r,1));let a=new me({uniforms:this.uniforms,transparent:!0,depthWrite:!1,vertexShader:`
        uniform float uTime; uniform vec3 uCenter;
        attribute float aEnd;
        varying float vA;
        void main() {
          vec3 o = position;
          float fall = 14.0 + o.x * 4.0;
          vec3 p;
          p.x = mod(o.x * ${fo.toFixed(1)} - uCenter.x + ${(fo/2).toFixed(1)}, ${fo.toFixed(1)}) + uCenter.x - ${(fo/2).toFixed(1)};
          p.z = mod(o.z * ${fo.toFixed(1)} - uCenter.z + ${(fo/2).toFixed(1)}, ${fo.toFixed(1)}) + uCenter.z - ${(fo/2).toFixed(1)};
          p.y = mod(o.y * ${po.toFixed(1)} - uTime * fall - uCenter.y + ${(po/2).toFixed(1)}, ${po.toFixed(1)}) + uCenter.y - ${(po/2).toFixed(1)};
          // streak: the tail trails above the head, slanted by a light wind
          p += vec3(0.6, 1.0, 0.25) * aEnd * 0.045 * fall;
          vA = 1.0 - aEnd * 0.8;
          vec4 mv = modelViewMatrix * vec4(p, 1.0);
          // fade near the ground and far away
          vA *= smoothstep(0.0, 1.5, p.y) * (1.0 - smoothstep(18.0, 28.0, -mv.z));
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        uniform float uOpacity; uniform float uNight;
        varying float vA;
        void main() {
          vec3 c = mix(vec3(0.78, 0.82, 0.88), vec3(0.45, 0.5, 0.62), uNight);
          gl_FragColor = vec4(c, vA * uOpacity);
        }`});this.lines=new Oe(i,a),this.lines.frustumCulled=!1,this.lines.renderOrder=5,this.lines.visible=!1,e.add(this.lines)}update(e,t,r,i){this.auto&&(this.autoTimer-=e,this.autoTimer<=0&&(this.target=this.target>0?0:.5+Math.random()*.5,this.autoTimer=(this.target>0?150:240)+Math.random()*240)),this.rain+=Math.sign(this.target-this.rain)*Math.min(Math.abs(this.target-this.rain),e/12),this.wet=Math.max(0,Math.min(1,this.wet+(this.rain>.05?e/40*(.5+this.rain):-e/180))),this.lines.visible=this.rain>.01,this.uniforms.uTime.value=t,this.uniforms.uCenter.value.copy(r),this.uniforms.uOpacity.value=this.rain*.45,this.uniforms.uNight.value=i,this.lines.geometry.setDrawRange(0,Math.floor(uo*2*Math.min(1,.25+this.rain*.75))&-2);let a=this.wet;for(let e of this.dry)e.m.roughness=n.lerp(e.roughness,Math.min(e.roughness,.38),a),e.m.color.copy(e.color).multiplyScalar(1-.32*a),e.m.envMapIntensity=e.env*(1+a*1.4)}get grip(){return 1-.2*this.wet}get overcast(){return Math.min(1,this.rain*1.3)}setMode(e){this.auto=e===`auto`,e===`clear`?this.target=0:e===`rain`?this.target=.85:this.autoTimer=Math.min(this.autoTimer,90)}},$={x:0,z:0,hx:0,hz:0},ho=22,go=2,_o=class{graph;opposite=new Map;siblings=new Map;constructor(e){this.graph=e;let t=new Map;for(let n of e.lanes){let e=`${n.road.id}:${n.dir}:${n.from?.id}:${n.to?.id}:${Math.round(n.s0)}`;(t.get(e)??t.set(e,[]).get(e)).push(n)}for(let e of t.values())for(let t of e)this.siblings.set(t,e);for(let t of e.lanes){let n=e.lanes.find(e=>e.road===t.road&&e.dir===-t.dir&&e.index===0&&e.from===t.to&&e.to===t.from);n&&this.opposite.set(t,n)}}kerbLane(e,t,n){for(let r of this.graph.lanes){if(r.road!==e||r.index!==r.lanes-1||r.offset*n<=0)continue;let i=Math.min(r.s0,r.s0+r.dir*r.length),a=Math.max(r.s0,r.s0+r.dir*r.length),o=t;if(e.closed&&o<i&&(o+=e.length),o>=i&&o<=a)return{lane:r,u:Math.max(0,Math.min(r.length,Math.abs(o-r.s0)))}}return null}nearestLane(e,t,n,r=14){let i=null,a=n===null?0:Math.sin(n),o=n===null?0:Math.cos(n);for(let s of this.graph.lanes)if(s.pose(s.length/2,$),!(Math.hypot($.x-e,$.z-t)>s.length/2+r))for(let c=0;c<=s.length;c+=3){s.pose(c,$);let l=Math.hypot($.x-e,$.z-t);if(l>r)continue;let u=l+(1-(n===null?1:$.hx*a+$.hz*o))*9;(!i||u<i.score)&&(i={lane:s,u:c,score:u})}return i}find(e,t,n,r,i=22){let a=this.nearestLane(e,t,n,i);if(!a)return null;r.lane.pose(r.u,$);let o=$.x,s=$.z,c=e=>(e.pose(e.length,$),Math.hypot($.x-o,$.z-s)/22),l=[],u=new Map,d=(e,t,n,r=!1)=>{(u.get(e)??1/0)<=t||(u.set(e,t),l.push({seg:e,g:t,f:t+c(e),prev:n,uturn:r}))},f=(a.lane.length-a.u)/a.lane.speed;d(a.lane,f,null);let p=this.opposite.get(a.lane);p&&d(p,ho+Math.min(a.u,p.length)/p.speed,l[0],!0);let m=null,h=0;for(;l.length&&h++<2e4;){let e=0;for(let t=1;t<l.length;t++)l[t].f<l[e].f&&(e=t);let t=l.splice(e,1)[0];if(t.g>(u.get(t.seg)??1/0))continue;if(t.seg.kind===`lane`&&this.siblings.get(t.seg)?.includes(r.lane)&&(t.prev||a.u<=r.u)){m=t;break}let n=t.seg;if(n.kind===`connector`)d(n.to,t.g+n.to.length/n.to.speed,t);else{for(let e of this.siblings.get(n)??[n]){let r=e===n?0:go*Math.abs(e.index-n.index);for(let n of e.next)d(n,t.g+r+n.length/n.speed+(n.turn===`straight`?0:3),t)}let e=this.opposite.get(n);e&&d(e,t.g+ho+e.length/e.speed,t,!0)}}if(!m)return null;let g=[];for(let e=m;e;e=e.prev)g.unshift(e);let _=[e,t],v=[],y=[0],b=0,x=(e,t)=>{let n=_[_.length-2],r=_[_.length-1],i=Math.hypot(e-n,t-r);i<.5||(b+=i,_.push(e,t),y.push(b))};return g.forEach((e,t)=>{let n=e.seg,i=t===0?a.u:0,o=t===g.length-1?Math.min(r.u,n.length):n.length;t===0&&g[1]?.uturn&&(o=i),e.uturn&&v.push({at:b,turn:`uturn`,road:n.kind===`lane`?n.road.name:``}),n.kind===`connector`&&n.turn!==`straight`&&v.push({at:b,turn:n.turn,road:n.to.road.name});let s=i;e.uturn&&t===1&&n.kind===`lane`&&(s=Math.max(0,n.length-a.u));let c=n.kind===`connector`?2:6;for(let e=s;e<o;e+=c)n.pose(e,$),x($.x,$.z);n.pose(o,$),x($.x,$.z)}),v.push({at:b,turn:`arrive`,road:r.lane.road.name}),{pts:_,cum:y,length:b,turns:v}}};function vo(e,t,n,r){let i=1/0,a=0,o=0,s=1,c=e.pts;for(let l=0;l<c.length-2;l+=2){if(r!==void 0&&(e.cum[l/2+1]<r-40||e.cum[l/2]>r+160))continue;let u=c[l],d=c[l+1],f=c[l+2],p=c[l+3],m=f-u,h=p-d,g=m*m+h*h||1,_=Math.max(0,Math.min(1,((t-u)*m+(n-d)*h)/g)),v=Math.hypot(t-(u+m*_),n-(d+h*_));if(v<i){i=v,a=e.cum[l/2]+Math.sqrt(g)*_;let t=Math.sqrt(g);o=m/t,s=h/t}}return r!==void 0&&i>25?vo(e,t,n):{dist:i,along:a,dx:o,dz:s}}var yo={x:0,z:0,hx:0,hz:0},bo=class{signals;lines=[];cameras=[];prev={x:0,z:0,ok:!1};lastRed=-99;onViolation=()=>{};constructor(e,t,n,r){this.signals=n;for(let e of t.lanes)e.signalGroup<0||(e.pose(e.length,yo),this.lines.push({lane:e,x:yo.x,z:yo.z,hx:yo.hx,hz:yo.hz,half:e.road.spec.laneWidth/2+.2}));for(let t of e.roads){if(t.kind!==`avenue`&&t.kind!==`highway`)continue;let n=t.kind===`highway`?520:260;for(let r=n*.75;r<t.length-40;r+=n){let n=r;for(let r=0;r<10&&er(e.nodes,t,n,35);r++)n+=12;if(er(e.nodes,t,n,35))continue;let{p:i}=K(t,n);this.cameras.push({road:t,s:n,x:i.x,z:i.y,limit:$i[t.kind],last:-99})}}this.buildCameraMeshes(r)}buildCameraMeshes(e){let t=this.cameras.length,n=new v(new b(.1,.12,6,8).translate(0,3,0),new d({color:`#9aa1a8`,metalness:.6,roughness:.4}),t),r=new v(new ae(.5,.42,.7).translate(0,6.1,.2),new d({color:`#f2f2ee`,roughness:.5}),t),i=xo(),a=new v(new E(.42,24).translate(0,4.6,.13),new d({map:i,roughness:.6,side:2}),t),o=new c,s=new A,l=new L(0,1,0),u=new L(1,1,1);this.cameras.forEach((e,t)=>{let i=this.cameraPose(e);o.compose(new L(i.x,0,i.z),s.setFromAxisAngle(l,i.yaw),u),n.setMatrixAt(t,o),r.setMatrixAt(t,o),a.setMatrixAt(t,o),Ve(i.x,3,i.z,3,.15)});for(let t of[n,r,a])t.castShadow=!0,e.add(t)}cameraPose(e){let{p:t,tan:n,normal:r}=K(e.road,e.s),i=e.road.spec.width/2+1.2;return{x:t.x+r.x*i,z:t.y+r.y*i,yaw:Math.atan2(-n.x,-n.y)}}step(e,t,n,r,i){let a=Math.hypot(r,i);if(this.prev.ok&&a>1)for(let o of this.lines){let s=t-o.x,c=n-o.z;if(Math.abs(s)>12||Math.abs(c)>12)continue;let l=s*o.hx+c*o.hz;(this.prev.x-o.x)*o.hx+(this.prev.z-o.z)*o.hz<0&&l>=0&&(Math.abs(-s*o.hz+c*o.hx)>o.half||(r*o.hx+i*o.hz)/a<.5||this.signals.state(o.lane,e)===`red`&&e-this.lastRed>4&&(this.lastRed=e,this.onViolation({kind:`red`,reason:`Qizil chiroqqa o‘tish`,amount:ta})))}this.prev={x:t,z:n,ok:!0};let o=a*3.6;for(let r of this.cameras){if(Math.abs(t-r.x)>14||Math.abs(n-r.z)>14||e-r.last<20||Math.hypot(t-r.x,n-r.z)>12)continue;let i=ea(o-r.limit);i&&(r.last=e,this.onViolation({kind:`speed`,reason:`Tezlik ${Math.round(o)} km/soat (chegara ${r.limit})`,amount:i}))}}cameraAhead(e,t,n,r,i=160){let a=null,o=i;for(let i of this.cameras){let s=i.x-e,c=i.z-t,l=s*n+c*r;l<0||l>o||Math.abs(-s*r+c*n)>25||(o=l,a=i)}return a?{limit:a.limit,dist:o}:null}forget(){this.prev.ok=!1}};function xo(){let{c:e,x:t}=Vn(128,128);return t.fillStyle=`#ffffff`,t.beginPath(),t.arc(64,64,62,0,Math.PI*2),t.fill(),t.strokeStyle=`#d42020`,t.lineWidth=14,t.beginPath(),t.arc(64,64,54,0,Math.PI*2),t.stroke(),t.fillStyle=`#111`,t.fillRect(36,52,46,28),t.beginPath(),t.arc(59,66,9,0,Math.PI*2),t.fillStyle=`#fff`,t.fill(),t.fillStyle=`#111`,t.fillRect(82,58,12,16),G(e,!0,!1)}var So=`cobalt-taksi-profile-v1`,Co=()=>({money:35e4,fuelM3:18*.72,damage:0,dents:[],ratings:[5,5,5,5,4],trips:[],fines:[],upgrades:{turbo:!0,chip:!0,tyres:!0,brakes:!0,tank:!0},totals:{trips:0,income:0,km:0,fuel:0,fines:0,repairs:0,tuning:0}});function wo(){let e=Co();try{let t=localStorage.getItem(So);if(t){let n=JSON.parse(t);return{...e,...n,upgrades:{turbo:!0,chip:!0,tyres:!0,brakes:!0,tank:!0},totals:{...e.totals,...n.totals}}}}catch{}return e}function To(e){try{localStorage.setItem(So,JSON.stringify(e))}catch{}}function Eo(){let e=Co();return To(e),e}function Do(e){return e.ratings.length?e.ratings.reduce((e,t)=>e+t,0)/e.ratings.length:5}function Oo(e,t){for(e.ratings.push(t);e.ratings.length>50;)e.ratings.shift()}function ko(e,t){e.trips.unshift(t),e.trips.length=Math.min(e.trips.length,200)}function Ao(e,t){e.fines.unshift(t),e.fines.length=Math.min(e.fines.length,100)}var jo=[`Bozorchi Akrom aka (Chorsu)`,`To‘yga shoshilgan Sardor`,`Toshkent City VIP Mehmon`,`Aeroportga talaba Sherzod`,`Oloy bozori xaridori Gulchehra opa`,`IT Park dasturchisi Bobur`,`Chilonzorlik Murod aka`,`Qo‘yliq bozoridan dehqon Otabek`,`Sergelidan talaba Malika`,`Yunusobodlik tadbirkor Jasur`,`Dilnoza`,`Jasur`,`Malika`,`Bekzod`,`Nodira`,`Sardor`,`Gulnora`,`Otabek`,`Shahzoda`,`Aziz`,`Madina`,`Rustam`],Mo={harsh:[`Sekinroq, iltimos!`,`Ohista tormoz bering…`,`Bunaqa keskin haydamang!`,`Voy, qornim og‘rib ketdi…`],speed:[`Juda tez ketyapmiz…`,`Shoshilmayman, sekinroq!`,`Tezlikni kamaytiring!`],crash:[`Voy! Nima qilyapsiz?!`,`Urib oldik-ku!`,`Ehtiyot bo‘ling, aka!`],red:[`Qizilga o‘tdingiz!`,`Svetoforni ko‘rmadingizmi?`],ped:[`Odamni urib yubordingiz!!`]},No=[`Rahmat usta, uchar mashinangizga gap yo‘q! 5 yulduz!`,`Mazza qildik, tirbandliksiz osmondan yetib keldik-a, baraka toping!`,`Choychaqani oling usta, xizmatingizga yarasha bo‘ldi!`,`Toshkent Cityga bunaqa tez bormagan edim, zo‘r haydar ekansiz!`,`Aka ovoziga gap yo‘q, samolyotdek uchdik!`,`Yasha usta! Toshkentda bunday uchar taksi birinchi marta ko‘rishim!`,`Tez va xavfsiz yetkazganingiz uchun ming rahmat, 5 yulduz!`],Po={lon:10.5,lat:8,minSpeed:9.5,hold:.6},Fo=e=>e[Math.floor(Math.random()*e.length)],Io=15e4,Lo=.55,Ro=40,zo=class{d;profile;state=`free`;offer=null;order=null;route=null;guidance=null;meter={m:0,wait:0,time:0,fare:0,surge:1};mood=0;cooldown={harsh:0,speed:0,crash:0};quiet=0;harshTime=0;expected=0;offerWait=6;hailer=null;hailWait=25;hailAge=0;site=null;refueling=!1;pumped={m3:0,cost:0};rerouteWait=0;routeAlong=0;offRoute=0;wrongWay=0;guideWait=0;saveWait=10;lastPos=new L;fuelWarned=1;finesOn=!0;session={income:0,trips:0,start:Date.now()};beacon;passengerMark;alighting=null;stopTimer=0;constructor(e){this.d=e,this.profile=wo(),this.applyCar(),e.car.fuelM3=Math.min(this.profile.fuelM3,e.car.tankM3),e.car.damage=this.profile.damage,this.replayDents();let{beacon:t,mark:n}=Uo();this.beacon=t,this.passengerMark=n,e.scene.add(t,n)}replayDents(){for(let e of this.profile.dents)this.d.car.model.dent(e)}applyCar(){let e=this.profile.upgrades,t=this.d.car;t.powerMul=e.chip?1.1:1,t.gripMul=e.tyres?1.08:1,t.brakeMul=e.brakes?1.25:1,t.tankM3=e.tank?26:18,e.turbo||(t.turbo=!1);try{if(t.model&&t.model.root){if(e.neon&&!t.model._neonLight){let p=new te(0x00f0ff,3.2,5.5);p.position.set(0,0.18,0);t.model.root.add(p);t.model._neonLight=p;}else if(!e.neon&&t.model._neonLight){t.model.root.remove(t.model._neonLight);t.model._neonLight=null;}}}catch{}}get rating(){return Do(this.profile)}get money(){return this.profile.money}step(e,t){let n=this.d.car,r=n.body.translation(),i=n.body.linvel(),a=Math.hypot(i.x,i.z),{f:o}=this.pose(),s=Math.atan2(o.x,o.z),c=Math.hypot(r.x-this.lastPos.x,r.z-this.lastPos.z);if(this.lastPos.set(r.x,r.y,r.z),this.profile.fuelM3=n.fuelM3,this.profile.damage=n.damage,this.offer?(this.offer.timer-=e,this.offer.timer<=0&&(this.offer=null,this.offerWait=10+Math.random()*10)):this.state===`free`&&!this.refueling&&(this.offerWait-=e,this.offerWait<=0&&this.makeOffer(r.x,r.z)),this.state===`free`&&!this.hailer&&(this.hailWait-=e,this.hailWait<=0&&this.makeHailer(r.x,r.z,s)),this.hailer){this.hailAge+=e;let t=this.hailer;!this.d.peds.isAlive(t)||t.mode===`knocked`?this.dropHailer(!1):this.state!==`free`||this.hailAge>100?this.dropHailer(!0):Math.hypot(t.x-r.x,t.z-r.z)<8&&a<.8&&this.takeHailer()}let l=this.order;if(l&&this.state===`pickup`&&l.ped&&(!this.d.peds.isAlive(l.ped)||l.ped.mode===`knocked`?(this.d.toast(`Yo‘lovchi buyurtmani bekor qildi`,2600),this.finishOrder()):Math.hypot(l.ped.x-r.x,l.ped.z-r.z)<9&&a<.7&&(this.state=`boarding`,this.route=null,this.guidance=null)),l&&this.state===`boarding`&&l.ped){let e=this.door(l.ped.x,l.ped.z);a>1.2&&Math.hypot(l.ped.x-r.x,l.ped.z-r.z)>12?(l.ped.mode=`hail`,this.state=`pickup`,this.reroute(t,!0)):(this.d.peds.walkTo(l.ped,e.x,e.z),this.d.peds.arrived(l.ped)&&a<1&&this.board())}if(this.state===`trip`&&l&&(this.meter.time+=e,this.meter.m+=c<5?c:0,a<2.5&&(this.meter.wait+=e),this.meter.fare=this.fare(),this.moodStep(e,a,n),Math.hypot(l.dest.x-r.x,l.dest.z-r.z)<14&&a<.7?(this.stopTimer+=e,this.stopTimer>.6&&this.dropOff()):this.stopTimer=0),this.alighting){let e=this.alighting;this.d.peds.isAlive(e)?this.d.peds.arrived(e)&&(this.d.peds.release(e),this.alighting=null):this.alighting=null}if(this.rerouteWait-=e,this.guideWait-=e,this.route&&this.guideWait<=0){this.guideWait=.25;let e=vo(this.route,r.x,r.z,this.routeAlong);this.offRoute=e.dist>11?this.offRoute+.25:0;let n=this.guidance?.turn===`uturn`&&this.guidance.dist<60,o=a>2.5&&(i.x*e.dx+i.z*e.dz)/a<-.5&&!n;this.wrongWay=o?this.wrongWay+.25:0,(e.dist>25||this.offRoute>=1||this.wrongWay>=2)&&this.rerouteWait<=0?(this.reroute(t),this.route&&this.d.toast(`🧭 Yo‘nalish qayta hisoblandi`,1500)):(this.routeAlong=e.along,this.guide(e.along))}if(this.site=this.d.stations.sites.find(e=>e.inside(r.x,r.z))??null,this.refueling){let t=n.tankM3-n.fuelM3,r=Math.min(Lo*e,t,Math.max(0,this.profile.money)/Xi);!this.site||this.site.kind!==`gas`||a>.4||t<.01||r<=1e-6?(t<.01&&this.site?.kind===`gas`&&a<=.4&&this.d.toast(`Ballon to‘la`,1500),this.stopRefuel()):(n.fuelM3+=r,this.pumped.m3+=r,this.pumped.cost+=r*Xi,this.profile.money-=r*Xi)}let u=n.fuel;u<.15&&this.fuelWarned>.15&&this.d.toast(`⛽ Metan kam qoldi — eng yaqin AGZS xaritada`,3500),u<.05&&this.fuelWarned>.05&&this.d.toast(`⛽ Metan deyarli tugadi! Tugasa: telefon (P) → evakuator`,4500),u<=0&&this.fuelWarned>0&&this.d.toast(`⛽ Metan tugadi. Telefon (P) → «Evakuator»`,5e3),this.fuelWarned=u,this.saveWait-=e,this.saveWait<=0&&this.save()}frame(e){let t=this.order,n=t&&(this.state===`pickup`?t.pickup:this.state===`trip`?t.dest:null),r=this.state===`pickup`||this.state===`boarding`?t?.ped:this.hailer;if(this.beacon.visible=!!n,n){this.beacon.position.set(n.x,0,n.z);let t=1+Math.sin(e*3)*.08;this.beacon.children[1].scale.set(t,1,t),this.beacon.children[0].material=this.state===`trip`?Ho:Vo}this.passengerMark.visible=!!r&&r.mode!==`board`,r&&(this.passengerMark.position.set(r.x,2.35+Math.sin(e*4)*.1,r.z),this.passengerMark.rotation.y=e*2),this.d.car.model.passenger.visible=this.state===`trip`}makeOffer(e,t){let n=this.rating;this.offerWait=(n>=4.7?10:n>=4.3?16:26)+Math.random()*14;let r=this.d.peds.randomSpot(e,t,60,420);if(!r)return;let i=this.d.peds.randomSpot(r.x,r.z,320,1300);if(!i)return;let a=Math.hypot(i.x-r.x,i.z-r.z)*1.3,o=a*8/1e3,s=a/9/60*8,c=this.surge;this.offer={pickup:r,dest:i,name:jo[Math.floor(Math.random()*jo.length)],toPickup:Math.hypot(r.x-e,r.z-t)*1.25,km:o,price:Yi(this.tariff,o,s,c),surge:c,timer:15},this.d.sound(`order`)}accept(){let e=this.offer;if(!e||this.state!==`free`)return!1;this.offer=null;let t=this.d.peds.hailer(e.pickup);return this.order={source:`app`,name:e.name,pickup:e.pickup,dest:e.dest,ped:t,from:Bo(e.pickup),to:Bo(e.dest)},this.state=`pickup`,this.d.toast(`✅ Buyurtma qabul qilindi: ${e.name} — ${this.order.from}`,3e3),this.reroute(0,!0),!0}decline(){return this.offer?(this.offer=null,this.offerWait=8+Math.random()*10,!0):!1}cancel(){return this.order?(this.state===`trip`?(Oo(this.profile,1),this.d.toast(`Safar bekor qilindi — yo‘lovchi 1 ⭐ qo‘ydi`,3e3),this.letOut()):(this.order.source===`app`&&Oo(this.profile,4),this.d.toast(`Buyurtma bekor qilindi`,2e3),this.order.ped&&this.d.peds.isAlive(this.order.ped)&&this.d.peds.release(this.order.ped)),this.finishOrder(),!0):!1}makeHailer(e,t,n){this.hailWait=35+Math.random()*40;let r=Math.sin(n),i=Math.cos(n);for(let n=0;n<8;n++){let n=this.d.peds.randomSpot(e,t,50,170);if(!(!n||(n.x-e)*r+(n.z-t)*i<20)){this.hailer=this.d.peds.hailer(n),this.hailAge=0;return}}}dropHailer(e){e&&this.hailer&&this.d.peds.isAlive(this.hailer)&&this.d.peds.release(this.hailer),this.hailer=null,this.hailWait=30+Math.random()*40}takeHailer(){let e=this.hailer;this.hailer=null;let t=this.d.peds.kerbSpot(e.x,e.z),n=this.d.peds.randomSpot(e.x,e.z,300,1200);if(!t||!n){this.d.peds.release(e);return}this.offer=null,this.order={source:`street`,name:jo[Math.floor(Math.random()*jo.length)],pickup:t,dest:n,ped:e,from:Bo(t),to:Bo(n)},this.state=`boarding`,this.d.toast(`🙋 ${this.order.name}: «${this.order.to} tomonga boramizmi?»`,3200)}pose(){let e=this.d.car.body,t=e.translation(),n=e.rotation(),r=new L(0,0,1).applyQuaternion(new A(n.x,n.y,n.z,n.w));return{c:{x:t.x,z:t.z},f:{x:r.x,z:r.z}}}door(e,t){let{c:n,f:r}=this.pose(),i=r.z,a=-r.x,o=(e-n.x)*i+(t-n.z)*a>=0?1:-1;return{x:n.x+i*o*1.25-r.x*.45,z:n.z+a*o*1.25-r.z*.45}}board(){let e=this.order;e.ped&&this.d.peds.despawn(e.ped),e.ped=null,this.state=`trip`,this.meter={m:0,wait:0,time:0,fare:this.tariff.boarding,surge:this.surge},this.mood=0,this.harshTime=0,this.cooldown={harsh:6,speed:8,crash:0},this.quiet=6,this.d.sound(`door`),this.d.toast(`🚕 ${e.name}: «Salom! ${e.to}, iltimos»`,3e3),this.reroute(0,!0),this.expected=(this.route?this.route.length:800)/9+40}get tariff(){return(this.d.car.spec.id===`mercedes`||this.d.car.spec.id===`bmw`||this.d.car.spec.id===`tesla`)?qi.business:qi.start}get surge(){return Ji(this.d.hour(),this.d.rain())}fare(){let e=this.meter.m*8/1e3;return Yi(this.tariff,e,this.meter.time/60*8,this.meter.surge)}moodStep(e,t,n){for(let t of Object.keys(this.cooldown))this.cooldown[t]-=e;this.quiet-=e;let r=t>Po.minSpeed&&(Math.abs(n.accel.z)>Po.lon||Math.abs(n.accel.x)>Po.lat);this.harshTime=r?this.harshTime+e:Math.max(0,this.harshTime-e*2),this.harshTime>Po.hold&&this.cooldown.harsh<=0&&this.quiet<=0&&(this.complain(`harsh`,.3),this.cooldown.harsh=15,this.quiet=10);let i=n.body.translation(),a=this.d.net.nearest(i.x,i.z),o=a?$i[a.road.kind]:60;t*3.6>o+25&&this.cooldown.speed<=0&&this.quiet<=0&&(this.complain(`speed`,.3),this.cooldown.speed=20,this.quiet=10)}complain(e,t){this.mood+=t,this.d.toast(`🗨 ${this.order?.name??`Yo‘lovchi`}: «${Fo(Mo[e])}»`,2600)}dropOff(){let e=this.order,t=this.meter.time>this.expected*1.5?.8:this.meter.time>this.expected*1.2?.3:0,n=Math.max(1,Math.min(5,Math.round(5-this.mood-t))),r=Math.max(1000000,this.fare()),a=n===5?Math.round((r*(0.35+Math.random()*0.4)+(this.d.car?.flightMode?5e5:15e4))/1e4)*1e4:n===4?Math.round((r*0.15+5e4)/1e4)*1e4:0,i=a/Math.max(1,r),o=Math.max(1000000,Math.round(e.source===`app`?r*(1-this.tariff.commission)+a:r+a)),s=this.meter.m*8/1e3,c={t:Date.now(),from:e.from,to:e.to,km:Math.round(s*10)/10,minutes:Math.round(this.meter.time*8/6)/10,fare:r,tip:a,income:o,stars:n,source:e.source};ko(this.profile,c),Oo(this.profile,n),this.profile.money+=o;let l=this.profile.totals;l.trips++,l.income+=o,l.km+=s,this.session.income+=o,this.session.trips++,this.d.sound(`cash`),n===5&&this.mood===0&&this.meter.time>40&&this.d.toast(`🗨 ${e.name}: «${Fo(No)}»`,2600),this.d.toast(`💵 ${e.name}: ${Y(r)}${a?` + choychaqa ${Y(a)}`:``} · ${`★`.repeat(n)}${`☆`.repeat(5-n)}`,4200),e.source===`app`&&this.d.toast(`Komissiya ${Math.round(this.tariff.commission*100)}% · hamyonga ${Y(o)}`,3e3),this.letOut(),this.finishOrder(),this.save()}letOut(){let{c:e,f:t}=this.pose(),n=this.d.peds.kerbSpot(e.x,e.z),r=t.z,i=-t.x,a=n&&(n.x-e.x)*r+(n.z-e.z)*i>=0?1:-1;this.alighting=this.d.peds.alight(e.x+r*a*1.2-t.x*.45,e.z+i*a*1.2-t.z*.45),this.d.sound(`door`)}finishOrder(){this.order=null,this.state=`free`,this.route=null,this.guidance=null,this.offerWait=6+Math.random()*8}reroute(e,t=!1){let n=this.order;if(!n)return;this.rerouteWait=t?.5:2;let r=this.state===`trip`?n.dest:n.pickup,i=this.d.router.kerbLane(r.road,r.s,r.side)??this.d.router.nearestLane(r.x,r.z,null,25);if(!i)return;let{c:a,f:o}=this.pose(),s=Math.atan2(o.x,o.z),c=this.d.router.find(a.x,a.z,s,i)??this.d.router.find(a.x,a.z,s,i,70);c&&(c.pts.push(r.x,r.z),c.cum.push(c.length+3),this.route=c,this.routeAlong=0,this.offRoute=0,this.wrongWay=0,this.guide(0))}guide(e){let t=this.route;if(!t)return;let n=t.turns.find(t=>t.at>e-2)??t.turns[t.turns.length-1];this.guidance={turn:n.turn,dist:Math.max(0,n.at-e),road:n.road,remaining:Math.max(0,t.length-e)}}onImpact(e,t){let n=this.d.car;n.damage=Math.min(1,n.damage+e*.03),t&&(n.model.dent(t),this.profile.dents.push(t),this.profile.dents.length>Ro&&this.profile.dents.shift()),this.state===`trip`&&this.cooldown.crash<=0&&e>.6&&(this.complain(`crash`,Math.min(1.5,.3+e*.4)),this.cooldown.crash=8,this.quiet=10),n.damage>.5&&n.damage-e*.03<=.5&&this.d.toast(`🔧 Mashina jiddiy shikastlandi — avtoservisga boring`,3500)}onViolation(e){this.fine(e.reason,e.amount),this.state===`trip`&&e.kind===`red`&&this.complain(`red`,.8)}onPedestrianHit(e){this.fine(`Piyodani urib yuborish (${Math.round(e*3.6)} km/soat)`,ra),this.state===`trip`&&this.complain(`ped`,2.5),Oo(this.profile,2)}onZebra(){this.fine(`Piyodaga yo‘l bermaslik`,na),this.state===`trip`&&(this.mood+=.5)}fine(e,t){this.finesOn&&(this.profile.money-=t,this.profile.totals.fines+=t,Ao(this.profile,{t:Date.now(),reason:e,amount:t}),this.d.sound(`fine`),this.d.toast(`📸 Jarima: ${e} — ${Y(t)} (50% chegirma bilan)`,4200),this.save())}interact(){let e=this.site;return e?(e.kind===`gas`?this.refueling?this.stopRefuel():this.startRefuel():this.d.openGarage(),!0):!1}get hint(){let e=this.site;return e?e.kind===`gas`?this.refueling?`Metan quyilmoqda… ${this.pumped.m3.toFixed(1)} m³ · ${Y(this.pumped.cost)} — G to‘xtatish`:`G — metan quyish · ${Y(Xi)}/m³`:`G — avtoservis: ta’mir va tyuning`:null}startRefuel(){let e=this.d.car;if(Math.abs(e.speed)>.4){this.d.toast(`Avval to‘xtang`,1500);return}if(e.fuelM3>=e.tankM3-.05){this.d.toast(`Ballon to‘la`,1500);return}if(this.profile.money<=0){this.d.toast(`Hamyonda pul yo‘q`,1800);return}this.refueling=!0,this.pumped={m3:0,cost:0},this.d.sound(`pump`)}stopRefuel(){this.refueling&&(this.refueling=!1,this.profile.totals.fuel+=this.pumped.cost,this.pumped.m3>.01&&this.d.toast(`⛽ ${this.pumped.m3.toFixed(1)} m³ metan · ${Y(this.pumped.cost)}`,3e3),this.save())}tow(){let e=this.d.car;if(this.profile.money<Io){this.d.toast(`Evakuator uchun pul yetmaydi — yaqin-atrofdagi AGZSga yetib olishga harakat qiling`,3500),e.fuelM3=Math.max(e.fuelM3,.6);return}let t=e.body.translation(),n=this.d.stations.sites.filter(e=>e.kind===`gas`).sort((e,n)=>Math.hypot(e.x-t.x,e.z-t.z)-Math.hypot(n.x-t.x,n.z-t.z))[0];if(!n)return;this.state===`trip`&&this.cancel(),this.profile.money-=Io;let r=Math.cos(n.yaw),i=Math.sin(n.yaw);this.d.place(n.x+i*-1,n.z+r*-1,n.yaw+Math.PI/2),this.d.toast(`🚚 Evakuator: ${n.name} — ${Y(Io)}`,3e3),this.save()}repairCost(){return Math.round(this.d.car.damage*ia/1e3)*1e3}repair(){let e=this.repairCost();return e<=0||this.profile.money<e?!1:(this.profile.money-=e,this.profile.totals.repairs+=e,this.d.car.damage=0,this.profile.damage=0,this.profile.dents=[],this.d.car.model.clearDents(),this.save(),!0)}buy(e){let t=aa.find(t=>t.id===e);return this.profile.upgrades[e]||this.profile.money<t.price?!1:(this.profile.money-=t.price,this.profile.totals.tuning+=t.price,this.profile.upgrades[e]=!0,this.applyCar(),this.save(),!0)}markers(){let e=[];for(let t of this.d.stations.sites)e.push({x:t.x,z:t.z,kind:t.kind});if(typeof ShopsManager!==`undefined`)for(let s of ShopsManager.shops)e.push({x:s.x,z:s.z,kind:`shop`,label:s.short,color:s.accentHex});if(typeof PlayerHome!==`undefined`&&PlayerHome.home)e.push({x:PlayerHome.home.x,z:PlayerHome.home.z,kind:`home`,label:`UY`,color:`#f59e0b`});if(typeof CarThiefSystem!==`undefined`&&CarThiefSystem.thief?.active)e.push({x:CarThiefSystem.thief.pos.x,z:CarThiefSystem.thief.pos.z,kind:`thief`});if(typeof OnlineTaxiMP!==`undefined`&&OnlineTaxiMP.mode!==`solo`)for(let[,p]of OnlineTaxiMP.players)e.push({x:p.curPos.x,z:p.curPos.z,kind:`mp`,label:p.name});if(typeof TwoPlayerMode!==`undefined`&&TwoPlayerMode.active&&TwoPlayerMode.car2)e.push({x:TwoPlayerMode.car2.position.x,z:TwoPlayerMode.car2.position.z,kind:`mp`,label:`2-O‘YINCHI`});let t=this.order;return t&&(this.state===`pickup`||this.state===`boarding`)&&e.push({x:t.pickup.x,z:t.pickup.z,kind:`pickup`}),t&&this.state===`trip`&&e.push({x:t.dest.x,z:t.dest.z,kind:`dest`}),this.hailer&&e.push({x:this.hailer.x,z:this.hailer.z,kind:`hail`}),e}get orderInfo(){return this.order}reset(){this.order&&this.cancel(),Object.assign(this.profile,Eo()),this.session.income=0,this.session.trips=0,this.applyCar(),this.d.car.fuelM3=this.profile.fuelM3,this.d.car.damage=0,this.d.car.model.clearDents()}fixBody(){this.d.car.damage=0,this.profile.damage=0,this.profile.dents=[],this.d.car.model.clearDents(),this.save()}fillTank(){this.refueling&&this.stopRefuel(),this.d.car.fuelM3=this.d.car.tankM3,this.save()}addMoney(e){this.profile.money+=e,this.save()}save(){this.saveWait=10,this.profile.fuelM3=this.d.car.fuelM3,this.profile.damage=this.d.car.damage,To(this.profile)}};function Bo(e){let t=la(e.x,e.z);return e.road.name.startsWith(t)?e.road.name:`${e.road.name}, ${t}`}var Vo=new C({color:`#ffc928`,transparent:!0,opacity:.22,depthWrite:!1,blending:2,side:2,toneMapped:!1}),Ho=new C({color:`#3ddc84`,transparent:!0,opacity:.22,depthWrite:!1,blending:2,side:2,toneMapped:!1});function Uo(){let e=new m,t=new x(new b(1.6,1.6,40,24,1,!0).translate(0,20,0),Vo),n=new x(new R(2.6,3.1,40).rotateX(-Math.PI/2).translate(0,.08,0),new C({color:`#ffffff`,transparent:!0,opacity:.55,depthWrite:!1,toneMapped:!1}));e.add(t,n),e.visible=!1,t.renderOrder=3;let r=new x(new ge(.22).scale(1,1.6,1),new C({color:`#ffc928`,toneMapped:!1}));return r.visible=!1,{beacon:e,mark:r}}var Wo=[[`order`,`Buyurtma`],[`wallet`,`Hamyon`],[`history`,`Tarix`],[`fines`,`Jarimalar`],[`rating`,`Reyting`]],Go=e=>document.getElementById(e),Ko=e=>e.replace(/[&<>"]/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`})[e]),qo=e=>`★`.repeat(Math.round(e))+`☆`.repeat(5-Math.round(e)),Jo=e=>{let t=new Date(e);return`${String(t.getDate()).padStart(2,`0`)}.${String(t.getMonth()+1).padStart(2,`0`)} ${String(t.getHours()).padStart(2,`0`)}:${String(t.getMinutes()).padStart(2,`0`)}`},Yo=class{career;open=!1;tab=`order`;timer=0;lastHtml=``;lastCard=``;onTow=()=>{};constructor(e){this.career=e;for(let id of[`phone`,`order-card`])Go(id)?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-act]`);if(!t)return;let n=t.dataset.act;n.startsWith(`tab:`)?this.tab=n.slice(4):n===`accept`?this.career.accept():n===`decline`?this.career.decline():n===`cancel`?this.career.cancel():n===`tow`?this.onTow():n==='money'?(isOwnerAdmin()?(this.career.addMoney(1e7),Z('💰 +10 000 000 so‘m',1600)):Z('⚠️ Faqat admin uchun!',1600)):n===`fuel`?this.career.fillTank():n===`fix`?this.career.fixBody():n===`close`&&this.toggle(!1),this.render(!0)})}toggle(e=!this.open){this.open=e,Go(`phone`).hidden=!e,this.render(!0)}key(e){if(!this.open)return!1;let t=Number(e.replace(`Digit`,``))-1;return t>=0&&t<Wo.length&&(this.tab=Wo[t][0],this.render(!0),!0)}hour=12;update(e,t){this.hour=t,this.timer-=e,!(this.timer>0)&&(this.timer=.25,this.render())}render(e=!1){let t=this.career,n=!this.open&&t.offer?this.offerCard(!0):``;if((n!==this.lastCard||e)&&(this.lastCard=n,Go(`order-card`).innerHTML=n,Go(`order-card`).hidden=!n),!this.open)return;let r=`
      <div class="ph-status"><span>${Qo(this.hour)}</span><b></b><span>5G ▮▮▮</span></div>
      <div class="ph-app"><i>wb</i>wb taxi<span>haydovchi ilovasi</span></div>
      <div class="ph-head"><div><small>Balans</small><b class="${t.money<0?`neg`:``}">${Y(t.money)}</b></div><div class="ph-rating">⭐ ${t.rating.toFixed(2)}</div></div>
      <nav class="ph-tabs">${Wo.map(([e,t],n)=>`<button data-act="tab:${e}" class="${e===this.tab?`on`:``}"><kbd>${n+1}</kbd>${t}</button>`).join(``)}</nav>
      <div class="ph-body">${this.body()}</div>
      <div class="ph-foot"><kbd>P</kbd> yopish</div>`;(r!==this.lastHtml||e)&&(this.lastHtml=r,Go(`phone`).innerHTML=r)}offerCard(e){let t=this.career.offer;return`<div class="offer ${e?`compact`:``}">
      <i class="offer-bar" style="width:${Math.max(0,t.timer/15*100)}%"></i>
      <div class="offer-top"><b>Yangi buyurtma</b><span class="offer-timer">${Math.ceil(t.timer)} s</span></div>
      <div class="offer-who">👤 ${Ko(t.name)}</div>
      <div class="offer-route"><span>${Ko(Xo(t.pickup))}</span><span>${Ko(Xo(t.dest))}</span></div>
      <div class="offer-nums"><span>${Math.round(t.toPickup)} m gacha</span><span>~${t.km.toFixed(1)} km</span><b>~${Y(t.price)}${t.surge>1?` <small>×${t.surge}</small>`:``}</b></div>
      <div class="offer-btns"><button data-act="accept" class="primary"><kbd>Enter</kbd> Qabul qilish</button><button data-act="decline"><kbd>Delete</kbd> Rad etish</button></div>
    </div>`}body(){let e=this.career,t=e.profile;switch(this.tab){case`order`:{if(e.offer)return this.offerCard(!1);let t=e.orderInfo;if(!t)return`<div class="ph-empty"><div class="radar"></div><b>Liniyada — buyurtma kutilmoqda</b>
            <p>Ilova buyurtma topsa, shu yerda chiqadi. Ko‘chada qo‘l ko‘targan yo‘lovchi yonida to‘xtasangiz ham bo‘ladi.</p>
            <p class="muted">Tarif «${e.tariff.name}»: qo‘nish ${Y(e.tariff.boarding)}, ${Y(e.tariff.perKm)}/km, ${Y(e.tariff.perMin)}/daq · komissiya ${Math.round(e.tariff.commission*100)}%${e.surge>1?` · talab ×${e.surge}`:``}</p></div>`;let n={free:``,pickup:`Yo‘lovchi tomon`,boarding:`Yo‘lovchi o‘tirmoqda`,trip:`Safarda`,alighting:``}[e.state],r=e.meter,i=e.guidance;return`<div class="ph-order">
          <div class="ph-badge">${n}${t.source===`street`?` · ko‘chadan`:``}</div>
          <div class="offer-who">👤 ${Ko(t.name)}</div>
          <div class="offer-route"><span>${Ko(t.from)}</span><span>${Ko(t.to)}</span></div>
          ${e.state===`trip`?`<div class="ph-meter"><div><small>Taksometr</small><b>${Y(r.fare)}</b></div><div><small>Masofa</small><b>${(r.m*8/1e3).toFixed(1)} km</b></div><div><small>Vaqt</small><b>${Zo(r.time)}</b></div></div>`:``}
          ${i?`<div class="ph-gps">Qoldi: <b>${Math.round(i.remaining)} m</b></div>`:``}
          <button data-act="cancel" class="danger">Bekor qilish</button>
        </div>`}case`wallet`:{let n=t.totals;return`<div class="ph-list">
          <div class="row"><span>Bugungi smena</span><b>${Y(e.session.income)} · ${e.session.trips} safar</b></div>
          <div class="row"><span>Jami daromad</span><b>${Y(n.income)}</b></div>
          <div class="row"><span>Safarlar</span><b>${n.trips} · ${n.km.toFixed(1)} km</b></div>
          <div class="row"><span>Metan</span><b class="neg">−${Y(n.fuel)}</b></div>
          <div class="row"><span>Jarimalar</span><b class="neg">−${Y(n.fines)}</b></div>
          <div class="row"><span>Ta’mir</span><b class="neg">−${Y(n.repairs)}</b></div>
          <div class="row"><span>Tyuning</span><b class="neg">−${Y(n.tuning)}</b></div>
          <div class="row"><span>Mashina holati</span><b>${Math.round((1-e.profile.damage)*100)}%</b></div>
          ${isOwnerAdmin()?'<button data-act="money"><kbd>K</kbd> 💰 +10 000 000 so‘m (ADMIN)</button>':''}
          <button data-act="fuel"><kbd>J</kbd> ⛽ Metanni to‘ldirish (tezkor)</button>
          <button data-act="fix"><kbd>U</kbd> 🔧 Kuzovni tiklash (ezilish va shikast)</button>
          <button data-act="tow">🚚 Evakuator — eng yaqin AGZSgacha (150 000 so‘m)</button>
        </div>`}case`history`:return t.trips.length?`<div class="ph-list">${t.trips.slice(0,40).map(e=>`<div class="trip">
          <div><b>${Ko(e.from)} → ${Ko(e.to)}</b><small>${Jo(e.t)} · ${e.km} km · ${e.minutes} daq · ${e.source===`app`?`ilova`:`ko‘cha`}</small></div>
          <div class="trip-r"><b>+${Y(e.income)}</b><small class="stars">${qo(e.stars)}</small></div></div>`).join(``)}</div>`:`<div class="ph-empty"><b>Hali safar yo‘q</b></div>`;case`fines`:return t.fines.length?`<div class="ph-list">${t.fines.slice(0,40).map(e=>`<div class="trip"><div><b>${Ko(e.reason)}</b><small>${Jo(e.t)} · 15 kun ichida to‘langan (50%)</small></div><div class="trip-r"><b class="neg">−${Y(e.amount)}</b></div></div>`).join(``)}</div>`:`<div class="ph-empty"><b>Jarimalar yo‘q 👍</b><p class="muted">Radarlar shoh ko‘chalar va halqa yo‘lida turadi.</p></div>`;case`rating`:{let e=Do(t),n=[5,4,3,2,1].map(e=>[e,t.ratings.filter(t=>t===e).length]),r=Math.max(1,...n.map(([,e])=>e));return`<div class="ph-rating-big"><b>${e.toFixed(2)}</b><span class="stars">${qo(e)}</span><small>so‘nggi ${t.ratings.length} ta baho</small></div>
          <div class="ph-bars">${n.map(([e,t])=>`<div><span>${e}★</span><i style="width:${t/r*100}%"></i><em>${t}</em></div>`).join(``)}</div>
          <p class="muted">Yo‘lovchilarga keskin tormoz va burilish, tezlik, urilish, qizil chiroq yoqmaydi. Reyting yuqori bo‘lsa, buyurtmalar tezroq keladi.</p>`}}}};function Xo(e){return e.road.name}function Zo(e){return`${Math.floor(e/60)}:${String(Math.floor(e%60)).padStart(2,`0`)}`}function Qo(e){return`${String(Math.floor(e)).padStart(2,`0`)}:${String(Math.floor(e%1*60)).padStart(2,`0`)}`}var $o=e=>document.getElementById(e),es=()=>new Promise(e=>requestAnimationFrame(()=>e(null))),ts=1/60,ns=1/120,rs=[7.2,13,18.9,22.5],is=3,as={throttle:0,brake:0,steer:0,handbrake:!0},os=Object.values([Ae,je,Me,z,Ne,Pe,Fe]);
function createDriverMesh(){
  let root=new m,
  savedOutfit=null;
  try{savedOutfit=JSON.parse(localStorage.getItem('taxi_outfit')||'null')}catch{}
  let mSkin=new d({color:`#c99772`,roughness:.6}),
  mJacket=new d({color:savedOutfit?.jacket||`#1c385c`,roughness:.65}),
  mPants=new d({color:savedOutfit?.pants||`#181b20`,roughness:.8}),
  mShoes=new d({color:`#111111`,roughness:.9}),
  mHair=new d({color:`#151210`,roughness:.9});
  let torso=new x(new ae(.42,.58,.24),mJacket);torso.position.y=1.15;torso.castShadow=!0;root.add(torso);
  let head=new x(new F(.125,12,10).scale(.9,1.05,1),mSkin);head.position.y=1.62;head.castShadow=!0;root.add(head);
  let hair=new x(new F(.13,12,8,0,Math.PI*2,0,Math.PI/2),mHair);hair.position.set(0,1.66,-.01);root.add(hair);
  let armL=new m;armL.position.set(.28,1.4,0);let armLMesh=new x(new ae(.11,.48,.12),mJacket);armLMesh.position.y=-.22;armL.add(armLMesh);root.add(armL);
  let armR=new m;armR.position.set(-.28,1.4,0);let armRMesh=new x(new ae(.11,.48,.12),mJacket);armRMesh.position.y=-.22;armR.add(armRMesh);root.add(armR);
  let legL=new m;legL.position.set(.13,.86,0);let legLMesh=new x(new ae(.15,.76,.16),mPants);legLMesh.position.y=-.38;let shoeL=new x(new ae(.15,.1,.24),mShoes);shoeL.position.set(0,-.76,.04);legL.add(legLMesh,shoeL);root.add(legL);
  let legR=new m;legR.position.set(-.13,.86,0);let legRMesh=new x(new ae(.15,.76,.16),mPants);legRMesh.position.y=-.38;let shoeR=new x(new ae(.15,.1,.24),mShoes);shoeR.position.set(0,-.76,.04);legR.add(legRMesh,shoeR);root.add(legR);
  return{root,armL,armR,legL,legR,mJacket,mPants};
}

var Skyways = {
  rings: [],
  helipad: null,
  initialized: false,
  init(scene) {
    if (this.initialized) return;
    this.initialized = true;
    let ringCoords = [
      {x: 0, y: 55, z: 180, c: 0x00f0ff, rotY: 0},
      {x: 90, y: 65, z: 120, c: 0xff00aa, rotY: 0.6},
      {x: 170, y: 75, z: 0, c: 0x00f0ff, rotY: 1.57},
      {x: 140, y: 80, z: -120, c: 0xff00aa, rotY: 2.3},
      {x: 0, y: 85, z: -180, c: 0x00f0ff, rotY: 3.14},
      {x: -140, y: 80, z: -120, c: 0xff00aa, rotY: -2.3},
      {x: -170, y: 70, z: 0, c: 0x00f0ff, rotY: -1.57},
      {x: -90, y: 60, z: 120, c: 0xff00aa, rotY: -0.6},
      {x: 0, y: 65, z: 0, c: 0x00f0ff, rotY: 0},
      {x: 60, y: 75, z: -60, c: 0xff00aa, rotY: 0.8},
      {x: -60, y: 75, z: -60, c: 0x00f0ff, rotY: -0.8},
      {x: 0, y: 72, z: 80, c: 0xff00aa, rotY: 0}
    ];
    let ringGeom = new ie(9.5, 0.65, 12, 32);
    for (let c of ringCoords) {
      let mat = new d({color: c.c, emissive: c.c, emissiveIntensity: 1.8, roughness: 0.2, metalness: 0.8});
      let mesh = new x(ringGeom, mat);
      mesh.position.set(c.x, c.y, c.z);
      mesh.rotation.y = c.rotY;
      let light = new te(c.c, 3, 26);
      light.position.set(c.x, c.y, c.z);
      scene.add(mesh);
      scene.add(light);
      this.rings.push({mesh, light, pos: c, cooldown: 0});
    }
    let padGeom = new b(16, 16, 1.2, 32);
    let padMat = new d({color: 0x1e293b, roughness: 0.7, metalness: 0.3});
    let padMesh = new x(padGeom, padMat);
    padMesh.position.set(0, 88, -180);
    let heliPadRingGeom = new ie(14, 0.45, 8, 32);
    let heliPadRingMat = new d({color: 0xffcc00, emissive: 0xff9900, emissiveIntensity: 1.5});
    let heliPadRing = new x(heliPadRingGeom, heliPadRingMat);
    heliPadRing.rotation.x = Math.PI / 2;
    heliPadRing.position.set(0, 88.65, -180);
    let heliPadLight = new te(0xffcc00, 4, 35);
    heliPadLight.position.set(0, 91, -180);
    scene.add(padMesh);
    scene.add(heliPadRing);
    scene.add(heliPadLight);
    this.helipad = {x: 0, y: 88.6, z: -180, lastLanded: 0};
  },
  update(dt, car, session, toast) {
    if (!car || !car.position) return;
    let cp = car.position;
    for (let r of this.rings) {
      if (r.cooldown > 0) r.cooldown -= dt;
      r.mesh.rotation.z += dt * 0.8;
      let dist = Math.hypot(cp.x - r.pos.x, cp.y - r.pos.y, cp.z - r.pos.z);
      if (dist < 9.5 && r.cooldown <= 0) {
        r.cooldown = 12.0;
        if (session && session.profile) {
          session.profile.money += 500000;
          if (session.profile.totals) session.profile.totals.income += 500000;
        }
        car.boost = 2.0;
        if (typeof toast === 'function') {
          toast('🚀 SKYWAY AERO-HALQA! +500 000 so‘m · Super Nitro!', 2600);
        }
      }
    }
    if (this.helipad) {
      let hp = this.helipad;
      let dPad = Math.hypot(cp.x - hp.x, cp.z - hp.z);
      let dy = Math.abs(cp.y - hp.y);
      let now = Date.now();
      if (dPad < 13 && dy < 2.5 && Math.abs(car.speed) < 3.0 && now - hp.lastLanded > 30000) {
        hp.lastLanded = now;
        if (session && session.profile) {
          session.profile.money += 1000000;
          if (session.profile.totals) session.profile.totals.income += 1000000;
        }
        if (typeof toast === 'function') {
          toast('🚁 VIP PARVOZ QO‘NDI! Nest One Helipad bonusi: +1 000 000 so‘m!', 3800);
        }
      }
    }
  }
};


var UZ_REGIONS=[
  {code:'01',name:'Toshkent shahri'},
  {code:'10',name:'Toshkent viloyati'},
  {code:'20',name:'Sirdaryo viloyati'},
  {code:'25',name:'Jizzax viloyati'},
  {code:'30',name:'Samarqand viloyati'},
  {code:'40',name:'Farg‘ona viloyati'},
  {code:'50',name:'Namangan viloyati'},
  {code:'60',name:'Andijon viloyati'},
  {code:'70',name:'Qashqadaryo viloyati'},
  {code:'75',name:'Surxondaryo viloyati'},
  {code:'80',name:'Buxoro viloyati'},
  {code:'85',name:'Navoiy viloyati'},
  {code:'90',name:'Xorazm viloyati'},
  {code:'95',name:'Qoraqalpog‘iston'}
];
var PLATE_PRESETS=[
  {reg:'01',num:'777 AAA',label:'Toshkent VIP'},
  {reg:'01',num:'001 VIP',label:'Toshkent 001'},
  {reg:'01',num:'110 O',label:'Afsonaviy'},
  {reg:'10',num:'777 V',label:'Toshkent vil.'},
  {reg:'01',num:'707 A',label:'Agent 707'},
  {reg:'30',num:'777 Z',label:'Samarqand'},
  {reg:'70',num:'001 B',label:'Qashqadaryo'},
  {reg:'80',num:'777 B',label:'Buxoro'},
  {reg:'40',num:'007 F',label:'Farg‘ona'},
  {reg:'01',num:'555 BBB',label:'Biznes'},
  {reg:'01',num:'BOSS',label:'Maxsus BOSS'}
];
function setCarPlate(e,t){let n=(e||'01').trim().toUpperCase().slice(0,3),r=(t||'777 AAA').trim().toUpperCase().slice(0,10);try{localStorage.setItem('taxi_car_plate_reg',n),localStorage.setItem('taxi_car_plate_num',r)}catch{}if(typeof f!=='undefined'&&f)f.plateRegion=n,f.plateNumber=r,Ca(f);if(typeof j!=='undefined'&&j?.profile)j.profile.plateRegion=n,j.profile.plateNumber=r,j.save();if(typeof h!=='undefined'&&h?.model)h.model.updatePlate(n,r);let i=document.getElementById('pc-badge-reg'),a=document.getElementById('pc-badge-num');return i&&(i.textContent=n),a&&(a.textContent=r),{reg:n,num:r}}
function openPlateCustomizer(e){let t=getCarPlate(),n=Q('div','plate-customizer-panel'),r=Q('p','set-note','O‘zingiz yoqtirgan davlat raqamini tanlang yoki kiriting. Yangi nomer darhol 3D mashinaning oldi va orqa qismiga o‘rnatiladi.');n.append(r);let i=Q('div','uz-plate-large'),a=Q('div','reg-box',t.reg),o=Q('div','num-box',t.num),s=Q('div','uz-box'),c=Q('div','flag-large'),l=Q('span','uz-txt-large','UZ');s.append(c,l),i.append(a,o,s),n.append(i);let u=(e,t)=>{a.textContent=(e||'01').toUpperCase(),o.textContent=(t||'777 AAA').toUpperCase()},d=Q('div','plate-form-grid'),p=Q('div','plate-input-group'),m=Q('label','','Hudud kodi:'),g=Q('select','plate-select');UZ_REGIONS.forEach(e=>{let n=document.createElement('option');n.value=e.code,n.textContent=`${e.code} — ${e.name}`,e.code===t.reg&&(n.selected=!0),g.append(n)}),p.append(m,g);let _=Q('div','plate-input-group'),v=Q('label','','Nomer va harflar:'),y=Q('input','plate-text-input');y.type='text',y.value=t.num,y.maxLength=10,y.placeholder='777 AAA',_.append(v,y),d.append(p,_),n.append(d),g.addEventListener('change',()=>{u(g.value,y.value)}),y.addEventListener('input',()=>{y.value=y.value.toUpperCase(),u(g.value,y.value)});let b=Q('div','plate-presets-wrap'),S=Q('h4','plate-presets-title','⭐ Mashhur va VIP nomerlar (Bitta bosishda):'),C=Q('div','plate-chips-row');PLATE_PRESETS.forEach(e=>{let t=Q('button','plate-chip-btn');t.type='button',t.innerHTML=`<span class="chip-reg">${e.reg}</span> <b class="chip-num">${e.num}</b> <small class="chip-lbl">${e.label}</small>`,t.addEventListener('click',()=>{g.value=e.reg,y.value=e.num,u(e.reg,e.num),C.querySelectorAll('.plate-chip-btn').forEach(e=>e.classList.remove('active')),t.classList.add('active')}),C.append(t)}),b.append(S,C),n.append(b);let w=Q('div','plate-actions'),te=Q('button','btn primary btn-plate-save');te.type='button',te.innerHTML='🚗 Saqlash va O‘rnatish',te.addEventListener('click',()=>{let t=g.value.trim().toUpperCase()||'01',n=y.value.trim().toUpperCase()||'777 AAA';setCarPlate(t,n);try{localStorage.setItem('taxi_plate_welcomed','1')}catch{}typeof Z==='function'&&Z(`🎉 Davlat raqami o‘rnatildi: ${t} ${n}`,3000),Ra(),e?.()});let T=Q('button','btn ghost-btn');T.type='button',T.textContent='Bekor qilish',T.addEventListener('click',()=>{Ra(),e?.()}),w.append(T,te),n.append(w),La('Davlat raqamini o‘zgartirish',n,e)}



var CarThiefSystem = {
  thief: null,
  spawnTimer: 5.0,
  wasOnFoot: false,
  init() {
    this.thief = null;
    this.spawnTimer = 5.0;
    this.wasOnFoot = false;
  },
  spawnThief(scene, carPos, onFootPos) {
    if (this.thief && this.thief.active) return;
    let angle = Math.atan2(carPos.x - onFootPos.x, carPos.z - onFootPos.z) + (Math.random() > 0.5 ? 1.1 : -1.1);
    let sx = carPos.x + Math.sin(angle) * 24;
    let sz = carPos.z + Math.cos(angle) * 24;
    let mesh = createDriverMesh();
    mesh.mJacket.color.set('#18181b');
    mesh.mPants.color.set('#09090b');
    // Red warning halo above thief's head
    let warnRing = new x(new ie(0.32, 0.05, 8, 20), new d({ color: 0xef4444, emissive: 0xef4444, emissiveIntensity: 2.0 }));
    warnRing.rotation.x = Math.PI / 2;
    warnRing.position.set(0, 2.05, 0);
    mesh.root.add(warnRing);
    mesh.root.position.set(sx, 0.02, sz);
    scene.add(mesh.root);
    this.thief = {
      active: true,
      state: 'approach',
      pos: new L(sx, 0.02, sz),
      yaw: 0,
      walkPhase: 0,
      timer: 0,
      mesh,
      warnRing,
      scene
    };
    Z('🚨 DIQQAT! O‘g‘ri mashinangizni o‘g‘irlamoqchi! Mashinaga qayting [F] yoki o‘g‘rini ushlang!', 4500);
  },
  dismiss(th) {
    if (!th) return;
    th.active = false;
    if (th.mesh && th.mesh.root && th.scene) {
      th.scene.remove(th.mesh.root);
    }
    this.thief = null;
    this.spawnTimer = 22.0;
  },
  update(dt, scene, onFootObj, carObj, careerObj, inputObj) {
    if (!onFootObj.active) {
      this.wasOnFoot = false;
      this.spawnTimer = 5.0;
      if (this.thief && this.thief.active) {
        if (this.thief.state === 'driving_away') {
          Z('💪 O‘g‘rini mashinadan haydab chiqardingiz!', 2500);
        } else {
          Z('🚓 Mashinaga o‘tirdingiz — o‘g‘ri qochib ketdi!', 2200);
        }
        this.dismiss(this.thief);
      }
      return { hijackInput: null };
    }

    if (!this.wasOnFoot) {
      this.wasOnFoot = true;
      this.spawnTimer = 4.5;
    }

    if (!this.thief || !this.thief.active) {
      let dFromCar = Math.hypot(onFootObj.pos.x - carObj.position.x, onFootObj.pos.z - carObj.position.z);
      if (dFromCar > 2.2) {
        this.spawnTimer -= dt;
        if (this.spawnTimer <= 0) {
          this.spawnThief(scene, carObj.position, onFootObj.pos);
        }
      }
      return { hijackInput: null };
    }

    let th = this.thief;
    if (th.warnRing) th.warnRing.rotation.z += dt * 4;

    // Check if player caught the thief on foot!
    if (th.state === 'approach' || th.state === 'breaking_in') {
      let dPlayerToThief = Math.hypot(onFootObj.pos.x - th.pos.x, onFootObj.pos.z - th.pos.z);
      if (dPlayerToThief < 2.2) {
        if (careerObj && careerObj.profile) {
          careerObj.profile.money += 150000;
          careerObj.save();
          let mEl = document.getElementById('money');
          if (mEl) mEl.textContent = Y(careerObj.profile.money);
        }
        Z('🦸 O‘G‘RINI USHLADINGIZ! +150 000 so‘m mukofot!', 3200);
        this.dismiss(th);
        return { hijackInput: null };
      }
    }

    if (th.state === 'approach') {
      let dx = carObj.position.x - th.pos.x;
      let dz = carObj.position.z - th.pos.z;
      let dist = Math.hypot(dx, dz);
      th.yaw = Math.atan2(dx, dz);
      if (dist > 2.2) {
        let spd = 5.4;
        th.pos.x += (dx / dist) * spd * dt;
        th.pos.z += (dz / dist) * spd * dt;
        th.walkPhase += dt * 11;
        let sw = Math.sin(th.walkPhase);
        th.mesh.legL.rotation.x = sw * 0.7;
        th.mesh.legR.rotation.x = -sw * 0.7;
        th.mesh.armL.rotation.x = -sw * 0.6;
        th.mesh.armR.rotation.x = sw * 0.6;
        th.mesh.root.position.set(th.pos.x, 0.02 + Math.abs(sw) * 0.04, th.pos.z);
        th.mesh.root.rotation.y = th.yaw;
      } else {
        th.state = 'breaking_in';
        th.timer = 2.6;
        th.mesh.legL.rotation.x = 0;
        th.mesh.legR.rotation.x = 0;
        Z('⚠️ O‘g‘ri mashina eshigini ochmoqda! Tez yuguring!', 2600);
      }
      return { hijackInput: null };
    }

    if (th.state === 'breaking_in') {
      th.timer -= dt;
      th.walkPhase += dt * 14;
      th.mesh.armR.rotation.x = -0.8 + Math.sin(th.walkPhase) * 0.35;
      if (th.timer <= 0) {
        th.state = 'driving_away';
        th.timer = 7.0;
        th.mesh.root.visible = false;
        carObj.model.driver.visible = true;
        carObj.handbrake = false;
        Z('🚨 MASHINANGIZ O‘G‘IRLANDI! Ortidan quving [F] yoki [Backspace] bosing!', 4500);
      }
      return { hijackInput: null };
    }

    if (th.state === 'driving_away') {
      th.timer -= dt;
      th.pos.copy(carObj.position);
      if (th.timer <= 0) {
        carObj.model.driver.visible = false;
        carObj.handbrake = true;
        carObj.throttle = 0;
        carObj.brake = 1;
        Z('🚗 O‘g‘ri mashinani tashlab qochib ketdi! [Backspace] yoki borib oling.', 3500);
        this.dismiss(th);
        return { hijackInput: null };
      }
      return { hijackInput: { throttle: 0.55, brake: 0, steer: 0.08, handbrake: false } };
    }

    return { hijackInput: null };
  }
};

var PlayerHome = {
  home: null,
  nearZone: null,
  cooldown: 0,
  promptEl: null,
  initialized: false,
  garDoorOpen: 0,
  houseDoorOpen: 0,
  sleeping: null,
  makeTex(wPx, hPx, drawFn, repX = 1, repY = 1) {
    let cv = document.createElement('canvas');
    cv.width = wPx; cv.height = hPx;
    drawFn(cv.getContext('2d'), wPx, hPx);
    let tx = new we(cv);
    tx.colorSpace = P;
    tx.wrapS = tx.wrapT = 1000;
    tx.repeat.set(repX, repY);
    tx.anisotropy = 4;
    tx.needsUpdate = true;
    return tx;
  },
  init(scene, net) {
    if (this.initialized) return;
    this.initialized = true;
    this.home = null;
    this.sleeping = null;
    let r = net.roads.find(e => e.name === 'Bunyodkor shoh ko‘chasi') || net.roads[0];
    if (!r) return;
    let placed = null;
    for (let o = 0; o < 50; o++) {
      let s = r.length * 0.16 + (o % 2 ? 1 : -1) * Math.ceil(o / 2) * 8;
      if (s < 35 || s > r.length - 35 || er(net.nodes, r, s, 16)) continue;
      let { p, normal } = K(r, s);
      let dist = r.spec.width / 2 + Wn + 10.0;
      let wx = p.x + normal.x * dist;
      let wz = p.y + normal.y * dist;
      let yaw = Math.atan2(-normal.x, -normal.y);
      let shopClash = typeof ShopsManager !== 'undefined' && ShopsManager.shops.some(sh => Math.hypot(sh.x - wx, sh.z - wz) < 38);
      if (net.edgeDistance(wx, wz) > 6.5 && !shopClash) {
        placed = { x: wx, z: wz, yaw };
        break;
      }
    }
    if (!placed) return;

    let grp = new m();
    grp.position.set(placed.x, 0, placed.z);
    grp.rotation.y = placed.yaw;

    // === PROCEDURAL REALISTIC PBR TEXTURES ===
    let tTravertine = this.makeTex(512, 512, (c, W, H) => {
      c.fillStyle = '#e7dfd3'; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 3200; i++) {
        c.fillStyle = Math.random() > 0.5 ? 'rgba(180,165,145,0.14)' : 'rgba(255,252,246,0.18)';
        c.fillRect(Math.random() * W, Math.random() * H, 4 + Math.random() * 14, 2 + Math.random() * 4);
      }
      c.strokeStyle = 'rgba(140,125,108,0.22)'; c.lineWidth = 2;
      for (let y = 0; y < H; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
    }, 3, 2);

    let tWoodSlat = this.makeTex(256, 256, (c, W, H) => {
      c.fillStyle = '#5c3a21'; c.fillRect(0, 0, W, H);
      for (let x = 0; x < W; x += 16) {
        c.fillStyle = (x / 16) % 2 ? '#6e472b' : '#56361e';
        c.fillRect(x, 0, 12, H);
        c.fillStyle = '#241409';
        c.fillRect(x + 12, 0, 4, H);
      }
    }, 4, 2);

    let tOak = this.makeTex(512, 512, (c, W, H) => {
      c.fillStyle = '#b98b5b'; c.fillRect(0, 0, W, H);
      for (let y = 0; y < H; y += 48) {
        c.fillStyle = (y / 48) % 2 ? '#b38352' : '#c29464';
        c.fillRect(0, y, W, 46);
        c.fillStyle = 'rgba(90,55,25,0.22)';
        c.fillRect(0, y + 46, W, 2);
        let seam = ((y / 48) * 173) % W;
        c.fillRect(seam, y, 2, 48);
      }
    }, 4, 4);

    let tGarFloor = this.makeTex(512, 512, (c, W, H) => {
      c.fillStyle = '#3b424d'; c.fillRect(0, 0, W, H);
      for (let i = 0; i < 2400; i++) {
        c.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.06)';
        c.fillRect(Math.random() * W, Math.random() * H, 3, 3);
      }
      c.strokeStyle = 'rgba(255,255,255,0.05)'; c.lineWidth = 2;
      for (let g = 0; g < W; g += 64) {
        c.beginPath(); c.moveTo(g, 0); c.lineTo(g, H); c.stroke();
        c.beginPath(); c.moveTo(0, g); c.lineTo(W, g); c.stroke();
      }
      c.strokeStyle = '#eab308'; c.lineWidth = 8;
      c.strokeRect(24, 24, W - 48, H - 48);
    }, 1, 1);

    let tGarDoor = this.makeTex(512, 256, (c, W, H) => {
      c.fillStyle = '#333a44'; c.fillRect(0, 0, W, H);
      c.strokeStyle = '#1e242b'; c.lineWidth = 4;
      for (let y = 0; y < H; y += 42) {
        c.fillStyle = '#3d4551'; c.fillRect(8, y + 6, W - 16, 30);
        c.strokeRect(8, y + 6, W - 16, 30);
      }
    }, 1, 1);

    let tRug = this.makeTex(512, 512, (c, W, H) => {
      c.fillStyle = '#2d3748'; c.fillRect(0, 0, W, H);
      c.strokeStyle = '#cbd5e1'; c.lineWidth = 14; c.strokeRect(24, 24, W - 48, H - 48);
      c.strokeStyle = '#d97706'; c.lineWidth = 4; c.strokeRect(48, 48, W - 96, H - 96);
      c.fillStyle = '#3b475c'; c.fillRect(72, 72, W - 144, H - 144);
    }, 1, 1);

    let tPlaque = this.makeTex(512, 160, (c, W, H) => {
      c.fillStyle = '#181c24'; c.fillRect(0, 0, W, H);
      c.strokeStyle = '#d4af37'; c.lineWidth = 6; c.strokeRect(8, 8, W - 16, H - 16);
      c.fillStyle = '#f8fafc'; c.font = 'bold 42px Inter, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillText('VILLA № 7 · UY & GARAJ', W / 2, H / 2 - 14);
      c.fillStyle = '#d4af37'; c.font = '600 22px Inter, sans-serif';
      c.fillText('TOSHKENT · SHAXSIY QARORGOH', W / 2, H / 2 + 34);
    });

    // === MATERIALS ===
    let mFacade = new d({ map: tTravertine, roughness: 0.78, metalness: 0.04 });
    let mWoodSlat = new d({ map: tWoodSlat, roughness: 0.62, metalness: 0.05 });
    let mDarkMetal = new d({ color: 0x1a1f27, roughness: 0.35, metalness: 0.75 });
    let mOak = new d({ map: tOak, roughness: 0.45, metalness: 0.05 });
    let mMarble = new d({ color: 0xf1f5f9, roughness: 0.18, metalness: 0.1 });
    let mStone = new d({ color: 0x94a3b8, roughness: 0.85, metalness: 0.02 });
    let mWalnut = new d({ color: 0x4a2c18, roughness: 0.42, metalness: 0.06 });
    let mBrass = new d({ color: 0xd4af37, roughness: 0.22, metalness: 0.88 });
    let mFabric = new d({ color: 0x334155, roughness: 0.9, metalness: 0.0 });
    let mCushion = new d({ color: 0x475569, roughness: 0.88 });
    let mPillow = new d({ color: 0xe2e8f0, roughness: 0.85 });
    let mGlass = new s({ color: 0x1e293b, roughness: 0.04, metalness: 0.15, clearcoat: 1, transparent: true, opacity: 0.32, side: 2 });
    let mGarFloorMat = new d({ map: tGarFloor, roughness: 0.38, metalness: 0.15 });
    let mGarDoorMat = new d({ map: tGarDoor, roughness: 0.38, metalness: 0.6 });
    let mWarmLed = new d({ color: 0xfff3d6, emissive: 0xffd28a, emissiveIntensity: 1.6, roughness: 0.3 });
    let mRingAmber = new d({ color: 0xf59e0b, emissive: 0xf59e0b, emissiveIntensity: 0.9, transparent: true, opacity: 0.7 });
    let mRingCyan = new d({ color: 0x38bdf8, emissive: 0x38bdf8, emissiveIntensity: 0.9, transparent: true, opacity: 0.7 });
    let mRingGreen = new d({ color: 0x10b981, emissive: 0x10b981, emissiveIntensity: 0.9, transparent: true, opacity: 0.7 });

    // === DRIVEWAY & LANDSCAPING APRON ===
    let driveway = new x(new ae(10.0, 0.08, 7.5), mStone);
    driveway.position.set(7.0, 0.04, 8.6);
    driveway.receiveShadow = true;
    let walkway = new x(new ae(3.4, 0.12, 6.2), mStone);
    walkway.position.set(-4.2, 0.06, 8.0);
    walkway.receiveShadow = true;
    grp.add(driveway, walkway);

    // Porch steps & planters with 3D shrubs
    let porch = new x(new ae(13.8, 0.22, 1.8), mStone);
    porch.position.set(-4.2, 0.11, 5.8);
    grp.add(porch);

    let mLeaf1 = new d({ color: 0x2d5a27, roughness: 0.85 });
    let mLeaf2 = new d({ color: 0x3a7033, roughness: 0.8 });
    for (let px of [-8.8, -6.5, -1.9, 0.5]) {
      let pot = new x(new ae(1.4, 0.48, 0.9), mDarkMetal);
      pot.position.set(px, 0.34, 5.7);
      grp.add(pot);
      for (let b = 0; b < 3; b++) {
        let bush = new x(new F(0.36 + (b % 2) * 0.08, 10, 8), b % 2 ? mLeaf1 : mLeaf2);
        bush.position.set(px + (b - 1) * 0.36, 0.76, 5.7);
        bush.castShadow = true;
        grp.add(bush);
      }
    }

    // === HOUSE VILLA (center x = -4.2, 13.4m x 10.4m) ===
    let hx = -4.2;
    let hFloor = new x(new ae(13.4, 0.22, 10.4), mOak);
    hFloor.position.set(hx, 0.11, 0);
    hFloor.receiveShadow = true;
    grp.add(hFloor);

    let rug = new x(new w(4.8, 3.4), new d({ map: tRug, roughness: 0.92 }));
    rug.rotation.x = -Math.PI / 2;
    rug.position.set(hx + 0.4, 0.23, -1.0);
    grp.add(rug);

    // Walls (Travertine + Wood Slats)
    let hBack = new x(new ae(13.2, 4.6, 0.36), mFacade);
    hBack.position.set(hx, 2.5, -5.0);
    hBack.castShadow = true; hBack.receiveShadow = true;
    let hLeft = new x(new ae(0.36, 4.6, 10.2), mFacade);
    hLeft.position.set(hx - 6.5, 2.5, 0);
    hLeft.castShadow = true;
    let hSlatOuter = new x(new ae(3.2, 4.6, 0.42), mWoodSlat);
    hSlatOuter.position.set(hx - 4.9, 2.5, 5.02);

    // Divider wall with interior doorway to Garage
    let hDivBack = new x(new ae(0.32, 4.6, 4.4), mFacade);
    hDivBack.position.set(hx + 6.5, 2.5, -2.9);
    let hDivFront = new x(new ae(0.32, 4.6, 3.3), mFacade);
    hDivFront.position.set(hx + 6.5, 2.5, 3.45);
    let hDivTop = new x(new ae(0.32, 1.4, 2.5), mFacade);
    hDivTop.position.set(hx + 6.5, 4.1, 0.55);

    // Modern cantilevered 2-tier roof with wood soffit
    let hRoofMain = new x(new ae(14.8, 0.38, 12.2), mDarkMetal);
    hRoofMain.position.set(hx, 4.95, 0.4);
    hRoofMain.castShadow = true;
    let hRoofTop = new x(new ae(12.2, 0.55, 9.4), mFacade);
    hRoofTop.position.set(hx, 5.4, -0.1);
    let hSoffit = new x(new ae(14.2, 0.06, 1.8), mWoodSlat);
    hSoffit.position.set(hx, 4.74, 5.55);
    grp.add(hBack, hLeft, hSlatOuter, hDivBack, hDivFront, hDivTop, hRoofMain, hRoofTop, hSoffit);

    // Architectural Fascia Plaque (subtle & clean)
    let plaque = new x(new w(2.8, 0.85), new C({ map: tPlaque, toneMapped: false }));
    plaque.position.set(hx - 4.9, 3.4, 5.26);
    grp.add(plaque);

    // Warm Porch Sconce Lights
    for (let sx of [hx - 2.2, hx + 2.2]) {
      let sconce = new x(new ae(0.16, 0.36, 0.14), mWarmLed);
      sconce.position.set(sx, 2.9, 5.12);
      grp.add(sconce);
    }

    // Panoramic Black-Framed Windows (Right & Left of Door)
    let buildWin = (wx, ww) => {
      let wg = new m();
      wg.position.set(wx, 2.35, 5.0);
      wg.add(new x(new ae(ww, 3.8, 0.06), mGlass));
      for (let mx of [-ww / 2, 0, ww / 2]) {
        let mul = new x(new ae(0.07, 3.86, 0.12), mDarkMetal);
        mul.position.x = mx; wg.add(mul);
      }
      for (let my of [-1.9, 1.9]) {
        let bar = new x(new ae(ww + 0.08, 0.08, 0.12), mDarkMetal);
        bar.position.y = my; wg.add(bar);
      }
      grp.add(wg);
    };
    buildWin(hx - 2.4, 1.9);
    buildWin(hx + 3.8, 4.8);
    let hWallRight = new x(new ae(1.0, 4.6, 0.36), mFacade);
    hWallRight.position.set(hx + 6.0, 2.5, 5.0);
    let hDoorHeader = new x(new ae(2.6, 1.1, 0.36), mFacade);
    hDoorHeader.position.set(hx, 4.25, 5.0);
    grp.add(hWallRight, hDoorHeader);

    // Hinged Walnut Entry Door
    let houseDoorPivot = new m();
    houseDoorPivot.position.set(hx - 1.1, 0.22, 5.0);
    let doorLeaf = new x(new ae(2.15, 3.45, 0.09), mWalnut);
    doorLeaf.position.set(1.07, 1.72, 0);
    let doorGlass = new x(new ae(0.35, 2.8, 0.11), mGlass);
    doorGlass.position.set(1.65, 1.75, 0);
    let doorHandle = new x(new ae(0.06, 0.45, 0.15), mBrass);
    doorHandle.position.set(1.92, 1.5, 0.05);
    houseDoorPivot.add(doorLeaf, doorGlass, doorHandle);
    grp.add(houseDoorPivot);

    // === LIVING ROOM SOFA (DIVAN) — WHERE CHARACTER LIES DOWN TO SLEEP! ===
    let sofaX = hx + 0.4, sofaZ = -1.6;
    let sofaGroup = new m();
    sofaGroup.position.set(sofaX, 0.22, sofaZ);
    let sofaBase = new x(xt(3.1, 0.28, 1.05, 0.06), mWalnut);
    sofaBase.position.set(0, 0.14, 0);
    let sofaSeat = new x(xt(2.75, 0.22, 0.96, 0.07), mFabric);
    sofaSeat.position.set(0, 0.36, 0.02);
    let sofaBack = new x(xt(2.95, 0.68, 0.24, 0.07), mFabric);
    sofaBack.position.set(0, 0.68, -0.38);
    let armL = new x(xt(0.24, 0.46, 1.0, 0.06), mCushion);
    armL.position.set(-1.42, 0.50, 0);
    let armR = new x(xt(0.24, 0.46, 1.0, 0.06), mCushion);
    armR.position.set(1.42, 0.50, 0);
    let sofaPillow = new x(xt(0.45, 0.18, 0.55, 0.05), mPillow);
    sofaPillow.position.set(1.05, 0.54, 0);
    sofaPillow.rotation.z = 0.22;
    sofaGroup.add(sofaBase, sofaSeat, sofaBack, armL, armR, sofaPillow);
    grp.add(sofaGroup);

    // Walnut Coffee Table & 65" OLED TV Console
    let cTable = new x(xt(1.45, 0.08, 0.85, 0.03), mWalnut);
    cTable.position.set(sofaX, 0.56, sofaZ - 1.5);
    let mug = new x(new ie(0.06, 0.06, 10, 16), mMarble);
    mug.position.set(sofaX - 0.3, 0.65, sofaZ - 1.5);
    let tvConsole = new x(new ae(3.2, 0.48, 0.55), mWalnut);
    tvConsole.position.set(sofaX, 0.46, -4.45);
    let tvFrame = new x(new ae(2.65, 1.48, 0.08), mDarkMetal);
    tvFrame.position.set(sofaX, 2.05, -4.75);
    let tvScreen = new x(new w(2.52, 1.38), new d({ color: 0x0f172a, emissive: 0x1e3a8a, emissiveIntensity: 0.45, roughness: 0.1 }));
    tvScreen.position.set(sofaX, 2.05, -4.70);
    grp.add(cTable, mug, tvConsole, tvFrame, tvScreen);

    // === BEDROOM CORNER ===
    let bedX = hx - 4.2, bedZ = -2.8;
    let bedFrame = new x(xt(2.35, 0.32, 2.55, 0.05), mWalnut);
    bedFrame.position.set(bedX, 0.38, bedZ);
    let mattress = new x(xt(2.15, 0.24, 2.35, 0.06), mPillow);
    mattress.position.set(bedX, 0.62, bedZ);
    let duvet = new x(xt(2.18, 0.26, 1.55, 0.06), mCushion);
    duvet.position.set(bedX, 0.64, bedZ + 0.38);
    let bHead = new x(xt(2.4, 1.15, 0.16, 0.04), mWalnut);
    bHead.position.set(bedX, 0.85, bedZ - 1.25);
    let bLamp = new x(new ae(0.24, 0.42, 0.24), mWarmLed);
    bLamp.position.set(bedX + 1.45, 0.78, bedZ - 1.05);
    grp.add(bedFrame, mattress, duvet, bHead, bLamp);

    // === MODERN KITCHENETTE ===
    let kitX = hx + 4.3, kitZ = -3.9;
    let kCounter = new x(new ae(3.1, 0.96, 0.88), mWalnut);
    kCounter.position.set(kitX - 0.5, 0.70, kitZ);
    let kTop = new x(new ae(3.16, 0.08, 0.94), mMarble);
    kTop.position.set(kitX - 0.5, 1.20, kitZ);
    let kFridge = new x(new ae(1.05, 2.32, 0.92), new d({ color: 0xcbd5e1, roughness: 0.22, metalness: 0.72 }));
    kFridge.position.set(kitX + 1.32, 1.38, kitZ);
    grp.add(kCounter, kTop, kFridge);

    // === WARDROBE (SHKAF) ===
    let wardX = hx - 5.2, wardZ = 2.0;
    let wardBody = new x(new ae(0.95, 2.45, 2.1), mWalnut);
    wardBody.position.set(wardX - 0.4, 1.44, wardZ);
    let wardMirror = new x(new w(1.6, 2.1), new d({ color: 0x94a3b8, roughness: 0.06, metalness: 0.95 }));
    wardMirror.rotation.y = Math.PI / 2;
    wardMirror.position.set(wardX + 0.09, 1.44, wardZ);
    grp.add(wardBody, wardMirror);

    // Subtle floor interaction rings
    let mkRing = (rx, rz, mat) => {
      let rg = new x(new ie(0.72, 0.035, 8, 28), mat);
      rg.rotation.x = Math.PI / 2;
      rg.position.set(rx, 0.24, rz);
      grp.add(rg);
      return rg;
    };
    let sofaPad = mkRing(sofaX, sofaZ + 0.95, mRingAmber);
    let bedPad = mkRing(bedX, bedZ + 1.75, mRingAmber);
    let kitPad = mkRing(kitX, kitZ + 1.25, mRingGreen);
    let wardPad = mkRing(wardX + 0.9, wardZ, mRingCyan);

    let homeLight = new te(0xffe6bd, 3.2, 20, 1.2);
    homeLight.position.set(hx, 4.3, -0.5);
    grp.add(homeLight);

    // === REALISTIC ATTACHED GARAGE (center x = +7.0, 9.2m x 10.4m) ===
    let gx = 7.0;
    let gFloor = new x(new ae(9.2, 0.20, 10.4), mGarFloorMat);
    gFloor.position.set(gx, 0.10, 0);
    gFloor.receiveShadow = true;
    let gBack = new x(new ae(9.0, 4.4, 0.36), mFacade);
    gBack.position.set(gx, 2.4, -5.0);
    let gRight = new x(new ae(0.36, 4.4, 10.2), mFacade);
    gRight.position.set(gx + 4.45, 2.4, 0);
    let gRoof = new x(new ae(9.8, 0.38, 11.4), mDarkMetal);
    gRoof.position.set(gx, 4.72, 0.2);
    let gPilL = new x(new ae(0.95, 4.4, 0.42), mDarkMetal);
    gPilL.position.set(gx - 4.0, 2.4, 5.0);
    let gPilR = new x(new ae(0.95, 4.4, 0.42), mDarkMetal);
    gPilR.position.set(gx + 4.0, 2.4, 5.0);
    let gHdr = new x(new ae(9.0, 0.95, 0.42), mDarkMetal);
    gHdr.position.set(gx, 4.15, 5.0);
    let gDownLight = new x(new ae(6.6, 0.06, 0.12), mWarmLed);
    gDownLight.position.set(gx, 3.65, 5.05);
    grp.add(gFloor, gBack, gRight, gRoof, gPilL, gPilR, gHdr, gDownLight);

    // Garage Workbench, Red Tool Chest & Stacked Rubber Tires
    let bench = new x(new ae(2.6, 0.92, 0.8), mWalnut);
    bench.position.set(gx - 2.2, 0.66, -4.3);
    let toolChest = new x(new ae(1.1, 1.15, 0.72), new d({ color: 0xb91c1c, roughness: 0.35, metalness: 0.5 }));
    toolChest.position.set(gx + 0.4, 0.77, -4.3);
    let mTire = new d({ color: 0x18191c, roughness: 0.88 });
    for (let t = 0; t < 4; t++) {
      let tire = new x(new ie(0.32, 0.12, 10, 20), mTire);
      tire.rotation.x = Math.PI / 2;
      tire.position.set(gx + 3.4, 0.32 + t * 0.24, -4.1);
      grp.add(tire);
    }
    grp.add(bench, toolChest);

    // Sectional Insulated Garage Door with Top Frosted Windows
    let garDoorGrp = new m();
    garDoorGrp.position.set(gx, 0.20, 5.0);
    let doorPanel = new x(new ae(7.05, 2.75, 0.12), mGarDoorMat);
    doorPanel.position.set(0, 1.38, 0);
    garDoorGrp.add(doorPanel);
    let topBar = new x(new ae(7.05, 0.68, 0.12), mDarkMetal);
    topBar.position.set(0, 3.08, 0);
    garDoorGrp.add(topBar);
    for (let wx of [-2.4, -0.8, 0.8, 2.4]) {
      let win = new x(new ae(1.15, 0.38, 0.14), mGlass);
      win.position.set(wx, 3.08, 0);
      garDoorGrp.add(win);
    }
    grp.add(garDoorGrp);

    let garPad = mkRing(gx, 0.4, mRingCyan);
    let garLight = new te(0xf1f5f9, 3.0, 18, 1.3);
    garLight.position.set(gx, 4.2, 0);
    grp.add(garLight);

    // Physics Colliders (outer walls & divider, keeping doorways open)
    let toW = (lx, lz) => {
      let c = Math.cos(placed.yaw), s = Math.sin(placed.yaw);
      return { x: placed.x + lx * c + lz * s, z: placed.z - lx * s + lz * c };
    };
    let bW = toW(0.4, -5.0);
    Be(bW.x, 2.4, bW.z, 11.4, 2.4, 0.25, placed.yaw);
    let lW = toW(hx - 6.5, 0);
    Be(lW.x, 2.4, lW.z, 0.25, 2.4, 5.1, placed.yaw);
    let rW = toW(gx + 4.45, 0);
    Be(rW.x, 2.4, rW.z, 0.25, 2.4, 5.1, placed.yaw);
    let d1 = toW(hx + 6.5, -2.9);
    Be(d1.x, 2.4, d1.z, 0.25, 2.4, 2.2, placed.yaw);
    let d2 = toW(hx + 6.5, 3.45);
    Be(d2.x, 2.4, d2.z, 0.25, 2.4, 1.65, placed.yaw);

    scene.add(grp);
    let hDoorW = toW(hx, 5.0);
    let sofaW = toW(sofaX, sofaZ);
    let sofaFrontW = toW(sofaX, sofaZ + 0.95);
    let bedW = toW(bedX, bedZ);
    let bedFrontW = toW(bedX, bedZ + 1.75);
    let kitW = toW(kitX, kitZ + 1.25);
    let wardW = toW(wardX + 0.9, wardZ);
    let gBayW = toW(gx, 0.4);
    let gDoorW = toW(gx, 5.0);

    this.home = {
      x: placed.x, z: placed.z, yaw: placed.yaw,
      hDoorX: hDoorW.x, hDoorZ: hDoorW.z,
      sofaX: sofaW.x, sofaZ: sofaW.z,
      sofaFrontX: sofaFrontW.x, sofaFrontZ: sofaFrontW.z,
      bedX: bedW.x, bedZ: bedW.z,
      bedFrontX: bedFrontW.x, bedFrontZ: bedFrontW.z,
      kitX: kitW.x, kitZ: kitW.z,
      wardX: wardW.x, wardZ: wardW.z,
      gx: gBayW.x, gz: gBayW.z,
      gDoorX: gDoorW.x, gDoorZ: gDoorW.z,
      hx, sofaLocalZ: sofaZ, bedLocalX: bedX, bedLocalZ: bedZ,
      houseDoorPivot, garDoorGrp,
      sofaPad, bedPad, kitPad, wardPad, garPad, grp,
      toW
    };
  },
  ensurePromptEl() {
    if (this.promptEl) return this.promptEl;
    let el = document.createElement('button');
    el.type = 'button';
    el.id = 'home-prompt-pill';
    el.className = 'shop-prompt-pill';
    el.style.borderColor = '#d4af37';
    el.hidden = true;
    el.onclick = () => this.tryInteract();
    document.getElementById('hud')?.appendChild(el);
    this.promptEl = el;
    return el;
  },
  startSleep(spot) {
    let ctx = ShopsManager.ctx;
    if (!ctx || !ctx.onFoot?.active || !this.home) return;
    let h = this.home;
    let isSofa = spot === 'sofa';
    let liePt = isSofa ? h.toW(h.hx + 0.4 - 0.85, h.sofaLocalZ) : h.toW(h.bedLocalX, h.bedLocalZ - 0.85);
    let standPt = isSofa ? { x: h.sofaFrontX, z: h.sofaFrontZ } : { x: h.bedFrontX, z: h.bedFrontZ };
    this.sleeping = {
      spot,
      timer: 4.5,
      hrsDone: 0,
      lieX: liePt.x, lieY: isSofa ? 0.62 : 0.78, lieZ: liePt.z,
      standX: standPt.x, standZ: standPt.z,
      isSofa
    };
    Z(isSofa ? '😴 Divanda yotib dam olinmoqda... (+8 soat)' : '😴 Yotoqda dam olinmoqda... (+8 soat)', 4200);
  },
  stopSleep() {
    let ctx = ShopsManager.ctx;
    if (!this.sleeping || !ctx?.onFoot?.char) { this.sleeping = null; return; }
    let s = this.sleeping;
    this.sleeping = null;
    ctx.onFoot.pos.set(s.standX, ctx.onFoot.groundY, s.standZ);
    let ch = ctx.onFoot.char;
    ch.root.rotation.set(0, ctx.onFoot.yaw, 0);
    ch.armL.rotation.set(0, 0, 0);
    ch.armR.rotation.set(0, 0, 0);
    ch.legL.rotation.set(0, 0, 0);
    ch.legR.rotation.set(0, 0, 0);
    ShopsManager.speedBoostTimer = Math.max(ShopsManager.speedBoostTimer, 180);
    Z('☀️ Uyg‘ondingiz! Energiya 100% tiklandi!', 2800);
  },
  tryInteract() {
    if (this.sleeping) { this.stopSleep(); return true; }
    if (!this.nearZone || !ShopsManager.ctx || ShopsManager.ctx.getState() !== 'drive') return false;
    let ctx = ShopsManager.ctx;
    if (this.nearZone === 'garage') {
      this.cooldown = 3.5;
      if (ctx.openGarage) ctx.openGarage();
    } else if (this.nearZone === 'sofa' || this.nearZone === 'bed') {
      this.cooldown = 1.5;
      this.startSleep(this.nearZone);
    } else if (this.nearZone === 'kitchen') {
      this.cooldown = 2.5;
      ShopsManager.speedBoostTimer = Math.max(ShopsManager.speedBoostTimer, 150);
      Oo(ctx.career.profile, 3);
      let rEl = document.getElementById('rating');
      if (rEl) rEl.textContent = '⭐ ' + Do(ctx.career.profile).toFixed(2);
      ctx.career.save();
      Z('🍳 Uyda mazali ovqatlandingiz! (Bepul · Energiya va kayfiyat oshdi)', 3400);
    } else if (this.nearZone === 'wardrobe') {
      this.cooldown = 2.0;
      let outfits = [
        { name: 'Qora Klassik Kostyum', jacket: '#111827', pants: '#0f172a' },
        { name: 'Oq VIP Pidjak', jacket: '#f8fafc', pants: '#1e293b' },
        { name: 'Taksi Sariq Kurtka', jacket: '#eab308', pants: '#1e293b' },
        { name: 'Sportivniy Qizil', jacket: '#dc2626', pants: '#18181b' },
        { name: 'Oddiy Ko‘k Kurtka', jacket: '#1c385c', pants: '#181b20' }
      ];
      let idx = ((this._outIdx || 0) + 1) % outfits.length;
      this._outIdx = idx;
      let o = outfits[idx];
      try { localStorage.setItem('taxi_outfit', JSON.stringify({ jacket: o.jacket, pants: o.pants })); } catch {}
      if (ctx.onFoot.char) {
        ctx.onFoot.char.mJacket.color.set(o.jacket);
        ctx.onFoot.char.mPants.color.set(o.pants);
      }
      Z('👔 Kiyim almashtirildi: ' + o.name, 2600);
    }
    return true;
  },
  update(dt, onFootObj, carObj) {
    if (this.cooldown > 0) this.cooldown -= dt;
    let prompt = this.ensurePromptEl();
    if (!this.home) { prompt.hidden = true; return; }
    let h = this.home;
    if (h.sofaPad) h.sofaPad.rotation.z += dt * 1.2;
    if (h.bedPad) h.bedPad.rotation.z += dt * 1.2;
    if (h.kitPad) h.kitPad.rotation.z += dt * 1.2;
    if (h.wardPad) h.wardPad.rotation.z += dt * 1.2;
    if (h.garPad) h.garPad.rotation.z += dt * 1.2;

    // Handle active lying-down sleep animation!
    if (this.sleeping && onFootObj.active && onFootObj.char) {
      let s = this.sleeping;
      let ch = onFootObj.char;
      onFootObj.pos.set(s.lieX, s.lieY, s.lieZ);
      ch.root.position.set(s.lieX, s.lieY, s.lieZ);
      ch.root.rotation.order = 'YXZ';
      if (s.isSofa) {
        ch.root.rotation.set(0, h.yaw, -Math.PI / 2);
      } else {
        ch.root.rotation.set(Math.PI / 2, h.yaw, 0);
      }
      ch.armL.rotation.set(0.15, 0, 0.12);
      ch.armR.rotation.set(0.15, 0, -0.12);
      ch.legL.rotation.set(0.08, 0, 0);
      ch.legR.rotation.set(-0.04, 0, 0);

      let stepHrs = (8 / 4.5) * dt;
      if (ShopsManager.ctx?.advanceTime) ShopsManager.ctx.advanceTime(stepHrs);
      s.timer -= dt;
      prompt.hidden = false;
      prompt.textContent = '😴 Uxlamoqda... Turish uchun [G] bosing';
      if (s.timer <= 0) this.stopSleep();
      return;
    }

    let pos = onFootObj.active ? onFootObj.pos : carObj.position;

    // Smoothly animate House front door
    let dHouseDoor = Math.hypot(onFootObj.pos.x - h.hDoorX, onFootObj.pos.z - h.hDoorZ);
    let targetHouseDoor = (onFootObj.active && dHouseDoor < 6.0) ? 1 : 0;
    this.houseDoorOpen += (targetHouseDoor - this.houseDoorOpen) * Math.min(1, dt * 6);
    if (h.houseDoorPivot) h.houseDoorPivot.rotation.y = -this.houseDoorOpen * (Math.PI * 0.52);

    // Smoothly animate Garage sectional door
    let dGarDoor = Math.hypot(pos.x - h.gDoorX, pos.z - h.gDoorZ);
    let dGarBay = Math.hypot(pos.x - h.gx, pos.z - h.gz);
    let targetGarDoor = (dGarDoor < 13.0 || dGarBay < 8.0) ? 1 : 0;
    this.garDoorOpen += (targetGarDoor - this.garDoorOpen) * Math.min(1, dt * 5);
    if (h.garDoorGrp) {
      h.garDoorGrp.position.y = 0.20 + this.garDoorOpen * 3.15;
      h.garDoorGrp.scale.y = Math.max(0.08, 1 - this.garDoorOpen * 0.88);
    }

    if (dGarBay < 4.8) {
      this.nearZone = 'garage';
      prompt.hidden = false;
      prompt.textContent = '🚗 Mening Garajim · Mashinalar / Tuning [G]';
      return;
    }

    if (onFootObj.active) {
      let dSofa = Math.hypot(onFootObj.pos.x - h.sofaFrontX, onFootObj.pos.z - h.sofaFrontZ);
      let dBed = Math.hypot(onFootObj.pos.x - h.bedFrontX, onFootObj.pos.z - h.bedFrontZ);
      let dKit = Math.hypot(onFootObj.pos.x - h.kitX, onFootObj.pos.z - h.kitZ);
      let dWard = Math.hypot(onFootObj.pos.x - h.wardX, onFootObj.pos.z - h.wardZ);
      if (dSofa < 2.6) {
        this.nearZone = 'sofa';
        prompt.hidden = false;
        prompt.textContent = '🛋️ Divan · Yotib uxlash (+8 soat) [G]';
        return;
      }
      if (dBed < 2.6) {
        this.nearZone = 'bed';
        prompt.hidden = false;
        prompt.textContent = '🛏️ Yotoq · Yotib uxlash (+8 soat) [G]';
        return;
      }
      if (dKit < 2.6) {
        this.nearZone = 'kitchen';
        prompt.hidden = false;
        prompt.textContent = '🍳 Oshxona · Ovqatlanish (Bepul) [G]';
        return;
      }
      if (dWard < 2.6) {
        this.nearZone = 'wardrobe';
        prompt.hidden = false;
        prompt.textContent = '👔 Shkaf · Kiyim almashtirish [G]';
        return;
      }
    }

    this.nearZone = null;
    prompt.hidden = true;
  }
};
var ShopsManager = {
  shops: [],
  nearShop: null,
  insideShop: null,
  cooldown: 0,
  speedBoostTimer: 0,
  promptEl: null,
  ctx: null,
  initialized: false,
  CATALOG: [
    {
      id: 'supermarket',
      title: '🛒 BARAKA SUPERMARKET',
      short: 'SUPERMARKET',
      road: 'Bunyodkor shoh ko‘chasi',
      at: 0.28,
      side: 1,
      accent: 0x10b981,
      accentHex: '#10b981',
      wallHex: '#f1f5f9',
      items: [
        { id: 'coffee', name: '☕ Issiq Qahva', desc: 'Tez yugurish va tetiklik (60 soniya)', price: 25000, type: 'energy', duration: 60 },
        { id: 'energy', name: '⚡ Flash Energetik', desc: 'Super-yugurish tezligi 1.6x (120 soniya)', price: 45000, type: 'energy', duration: 120 },
        { id: 'water', name: '💧 Chortoq Suv', desc: 'Yengil salqinlik va +0.02 reyting', price: 15000, type: 'rating', val: 0.02 },
        { id: 'snack', name: '🍫 Shokolad & Snack', desc: 'Yo‘l uchun mazali taom (+0.03 reyting)', price: 35000, type: 'rating', val: 0.03 }
      ]
    },
    {
      id: 'burger',
      title: '🍔 CHORSU BURGER & KAFE',
      short: 'BURGER KAFE',
      road: 'Bunyodkor shoh ko‘chasi',
      at: 0.44,
      side: -1,
      accent: 0xf59e0b,
      accentHex: '#f59e0b',
      wallHex: '#fef3c7',
      items: [
        { id: 'lavash', name: '🌯 Toshkent Lavash', desc: 'To‘yimli taom · +0.05 reyting & energiya', price: 45000, type: 'combo', val: 0.05, duration: 60 },
        { id: 'burger', name: '🍔 Double Cheeseburger', desc: 'Maxsus burger · +0.07 reyting & energiya', price: 65000, type: 'combo', val: 0.07, duration: 90 },
        { id: 'tea', name: '🍵 Ko‘k Choy', desc: 'Milliy choy · +0.02 reyting', price: 10000, type: 'rating', val: 0.02 }
      ]
    },
    {
      id: 'moda',
      title: '👔 TASHKENT MODA',
      short: 'KIYIM DO‘KONI',
      road: 'Amir Temur shoh ko‘chasi',
      at: 0.28,
      side: 1,
      accent: 0xec4899,
      accentHex: '#ec4899',
      wallHex: '#fdf2f8',
      items: [
        { id: 'suit_black', name: '🖤 Qora Klassik Kostyum', desc: 'Qora pidjak va shim (3D qahramon kiyimi)', price: 350000, type: 'outfit', jacket: '#111827', pants: '#0f172a' },
        { id: 'suit_white', name: '🤍 Oq VIP Pidjak', desc: 'Oq hashamatli kostyum', price: 550000, type: 'outfit', jacket: '#f8fafc', pants: '#1e293b' },
        { id: 'taxi_jacket', name: '🚕 Taksi Sariq Kurtka', desc: 'Rasmiy yorqin taksi kurtkasi', price: 180000, type: 'outfit', jacket: '#eab308', pants: '#1e293b' },
        { id: 'sport_red', name: '🔥 Sportivniy Qizil', desc: 'Qizil sport kostyumi', price: 250000, type: 'outfit', jacket: '#dc2626', pants: '#18181b' },
        { id: 'default_blue', name: '💙 Oddiy Ko‘k Kurtka', desc: 'Asl haydovchi kurtkasi', price: 0, type: 'outfit', jacket: '#1c385c', pants: '#181b20' }
      ]
    },
    {
      id: 'tuning',
      title: '🔧 AVTO-TUNING & EHTIYOT',
      short: 'AVTO DO‘KON',
      road: 'Mirzo Ulug‘bek shoh ko‘chasi',
      at: 0.30,
      side: 1,
      accent: 0x38bdf8,
      accentHex: '#38bdf8',
      wallHex: '#e2e8f0',
      items: [
        { id: 'repair', name: '🔧 Tez Ta’mirlash To‘plami', desc: 'Mashina kuzovini 100% tiklaydi', price: 200000, type: 'repair' },
        { id: 'fuel', name: '⛽ Portativ Metan Balloni', desc: 'Mashina bakini 100% to‘ldiradi', price: 150000, type: 'fuel' },
        { id: 'nitro', name: '🚀 Nitro Boost Zaryadi', desc: 'Dvigatelga kuchli nitro quvvati beradi', price: 300000, type: 'nitro' }
      ]
    },
    {
      id: 'texno',
      title: '📱 MALIKA TEXNO-DO‘KON',
      short: 'TEXNO DO‘KON',
      road: 'Navoiy shoh ko‘chasi',
      at: 0.30,
      side: -1,
      accent: 0x8b5cf6,
      accentHex: '#8b5cf6',
      wallHex: '#ede9fe',
      items: [
        { id: 'antiradar', name: '📡 Anti-Radar Detektor', desc: 'Shahar radar jarimalarini o‘chiradi', price: 900000, type: 'antiradar' },
        { id: 'vip_phone', name: '📱 VIP Oltin Smartfon', desc: 'Buyurtmalar reytingini +0.15 ⭐ oshiradi', price: 1200000, type: 'rating', val: 0.15 }
      ]
    }
  ],
  makeSignTexture(title, accentHex) {
    let cv = document.createElement('canvas');
    cv.width = 1024; cv.height = 256;
    let ctx = cv.getContext('2d');
    ctx.fillStyle = '#0b1120';
    ctx.fillRect(0, 0, 1024, 256);
    ctx.strokeStyle = accentHex;
    ctx.lineWidth = 14;
    ctx.strokeRect(10, 10, 1004, 236);
    ctx.fillStyle = accentHex;
    ctx.fillRect(28, 28, 968, 12);
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 64px "Inter", "Helvetica Neue", Arial, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(title, 512, 125);
    ctx.fillStyle = '#94a3b8';
    ctx.font = '700 30px "Inter", sans-serif';
    ctx.fillText('OCHIQ · ICHKARIGA KIRING [G]', 512, 200);
    let tx = new we(cv);
    tx.colorSpace = P;
    tx.anisotropy = 4;
    return tx;
  },
  init(scene, net, ctx) {
    this.ctx = ctx || this.ctx;
    if (this.initialized) return;
    this.initialized = true;
    this.shops = [];
    for (let cfg of this.CATALOG) {
      let r = net.roads.find(e => e.name === cfg.road);
      if (!r) continue;
      let placed = null;
      for (let o = 0; o < 40; o++) {
        let s = r.length * cfg.at + (o % 2 ? 1 : -1) * Math.ceil(o / 2) * 8;
        if (s < 35 || s > r.length - 35 || er(net.nodes, r, s, 14)) continue;
        let { p, normal } = K(r, s);
        let dist = r.spec.width / 2 + Wn + 6.5;
        let wx = p.x + normal.x * cfg.side * dist;
        let wz = p.y + normal.y * cfg.side * dist;
        let yaw = Math.atan2(-cfg.side * normal.x, -cfg.side * normal.y);
        if (net.edgeDistance(wx, wz) > 6.0 && !this.shops.some(sh => Math.hypot(sh.x - wx, sh.z - wz) < 30)) {
          placed = { x: wx, z: wz, yaw };
          break;
        }
      }
      if (!placed) continue;

      let grp = new m();
      grp.position.set(placed.x, 0, placed.z);
      grp.rotation.y = placed.yaw;

      let mWall = new d({ color: cfg.wallHex, roughness: 0.7 });
      let mTrim = new d({ color: 0x1e293b, roughness: 0.5, metalness: 0.2 });
      let mFloor = new d({ color: 0xcbd5e1, roughness: 0.4 });
      let mGlass = new s({ color: 0x38bdf8, roughness: 0.05, metalness: 0.1, transparent: true, opacity: 0.28, side: 2 });
      let mAccent = new d({ color: cfg.accent, emissive: cfg.accent, emissiveIntensity: 1.4, roughness: 0.2 });

      // Floor & Sidewalk pad (10m wide x 8m deep)
      let floor = new x(new ae(10.4, 0.16, 8.4), mFloor);
      floor.position.set(0, 0.08, 0);
      floor.receiveShadow = true;
      grp.add(floor);

      // Back wall
      let backW = new x(new ae(10, 4.4, 0.35), mWall);
      backW.position.set(0, 2.2, -3.8);
      grp.add(backW);

      // Left & Right walls
      let leftW = new x(new ae(0.35, 4.4, 8), mWall);
      leftW.position.set(-4.82, 2.2, 0);
      let rightW = new x(new ae(0.35, 4.4, 8), mWall);
      rightW.position.set(4.82, 2.2, 0);
      grp.add(leftW, rightW);

      // Roof + Fascia
      let roof = new x(new ae(10.6, 0.4, 8.8), mTrim);
      roof.position.set(0, 4.5, 0);
      grp.add(roof);

      // Front glass panels leaving a 3.8m wide OPEN doorway in the center!
      let glassL = new x(new ae(2.9, 3.6, 0.1), mGlass);
      glassL.position.set(-3.3, 1.9, 3.85);
      let glassR = new x(new ae(2.9, 3.6, 0.1), mGlass);
      glassR.position.set(3.3, 1.9, 3.85);
      // Door frame header
      let header = new x(new ae(4.0, 0.8, 0.25), mTrim);
      header.position.set(0, 3.9, 3.85);
      // Glowing neon door arch
      let neonTop = new x(new ae(3.8, 0.08, 0.12), mAccent);
      neonTop.position.set(0, 3.45, 3.92);
      grp.add(glassL, glassR, header, neonTop);

      // Roof Signboard facing the street (+Z)
      let signTex = this.makeSignTexture(cfg.title, cfg.accentHex);
      let signMat = new C({ map: signTex, toneMapped: false });
      let signMesh = new x(new w(7.8, 1.9), signMat);
      signMesh.position.set(0, 5.65, 3.9);
      let signBack = new x(new ae(8.0, 2.1, 0.3), mTrim);
      signBack.position.set(0, 5.65, 3.72);
      grp.add(signBack, signMesh);

      // Interior shelves & colorful boxes
      for (let sideX of [-4.2, 4.2]) {
        let rack = new x(new ae(0.7, 2.2, 4.8), mTrim);
        rack.position.set(sideX, 1.2, -0.6);
        grp.add(rack);
        for (let bz = -2.4; bz <= 1.2; bz += 0.9) {
          let prod = new x(new ae(0.45, 0.45, 0.5), new d({ color: ((bz * 10) | 0) % 2 ? cfg.accent : 0x38bdf8, roughness: 0.4 }));
          prod.position.set(sideX > 0 ? sideX - 0.15 : sideX + 0.15, 1.5, bz);
          grp.add(prod);
        }
      }

      // Checkout Counter (Kassa) & Shopkeeper NPC
      let counter = new x(new ae(4.2, 1.05, 0.9), mTrim);
      counter.position.set(0, 0.6, -2.0);
      let counterTop = new x(new ae(4.3, 0.08, 1.0), mAccent);
      counterTop.position.set(0, 1.14, -2.0);
      grp.add(counter, counterTop);

      let npc = createDriverMesh();
      npc.mJacket.color.set(cfg.accentHex);
      npc.root.position.set(0, 0.16, -2.9);
      grp.add(npc.root);

      // Glowing walk-in entrance pad on the floor
      let padGeom = new ie(1.1, 0.12, 8, 28);
      let padMesh = new x(padGeom, mAccent);
      padMesh.rotation.x = Math.PI / 2;
      padMesh.position.set(0, 0.2, 3.2);
      grp.add(padMesh);

      // Interior Ceiling Light
      let shopLight = new te(0xffffff, 2.5, 12, 1.5);
      shopLight.position.set(0, 4.0, 0);
      grp.add(shopLight);

      // Physics colliders ONLY for Back, Left, Right walls (front door stays open!)
      let toW = (lx, lz) => {
        let c = Math.cos(placed.yaw), s = Math.sin(placed.yaw);
        return { x: placed.x + lx * c + lz * s, z: placed.z - lx * s + lz * c };
      };
      let bkW = toW(0, -3.8);
      Be(bkW.x, 2.2, bkW.z, 5.0, 2.2, 0.25, placed.yaw);
      let lfW = toW(-4.82, 0);
      Be(lfW.x, 2.2, lfW.z, 0.25, 2.2, 4.0, placed.yaw);
      let rtW = toW(4.82, 0);
      Be(rtW.x, 2.2, rtW.z, 0.25, 2.2, 4.0, placed.yaw);

      scene.add(grp);
      this.shops.push({ ...cfg, x: placed.x, z: placed.z, yaw: placed.yaw, padMesh, grp });
    }
  },
  ensurePromptEl() {
    if (this.promptEl) return this.promptEl;
    let el = document.createElement('button');
    el.type = 'button';
    el.id = 'shop-prompt-pill';
    el.className = 'shop-prompt-pill';
    el.hidden = true;
    el.onclick = () => this.tryEnterNearby();
    document.getElementById('hud')?.appendChild(el);
    this.promptEl = el;
    return el;
  },
  tryEnterNearby() {
    if (this.nearShop && this.ctx && this.ctx.getState() === 'drive') {
      this.openShop(this.nearShop);
      return true;
    }
    return false;
  },
  openShop(shop) {
    let ctx = this.ctx;
    if (!ctx || ctx.getState() !== 'drive') return;
    ctx.setState('paused');
    MobileTouchControls.hide();
    ctx.audio.suspend();
    ctx.radio.pause();
    let wrap = Q('div', 'shop-modal');
    let head = Q('div', 'shop-modal-head');
    head.innerHTML = '<div class="shop-bal">Sizning balansingiz: <b id="shop-bal-val">' + Y(ctx.career.profile.money) + '</b></div>';
    wrap.append(head);

    let grid = Q('div', 'shop-items-grid');
    for (let item of shop.items) {
      let card = Q('div', 'shop-item-card');
      let info = Q('div', 'shop-item-info');
      info.append(Q('b', '', item.name), Q('small', '', item.desc));
      let btn = Q('button', 'btn primary shop-buy-btn');
      btn.type = 'button';
      btn.textContent = item.price === 0 ? 'Bepul kiyish' : Y(item.price);
      btn.onclick = () => {
        if (ctx.career.profile.money < item.price) {
          Z('❌ Mablag‘ yetarli emas! Narxi: ' + Y(item.price), 2600);
          return;
        }
        if (item.price > 0) {
          ctx.career.profile.money -= item.price;
          ctx.career.save();
          let bv = document.getElementById('shop-bal-val');
          if (bv) bv.textContent = Y(ctx.career.profile.money);
          let mEl = document.getElementById('money');
          if (mEl) mEl.textContent = Y(ctx.career.profile.money);
        }
        let origTxt = btn.textContent;
        btn.textContent = '✓ Olindi!';
        setTimeout(() => { if (btn) btn.textContent = origTxt; }, 1200);
        if (item.type === 'energy') {
          this.speedBoostTimer = Math.max(this.speedBoostTimer, item.duration);
          Z('⚡ ' + item.name + ' olindi! Tez yugurish yoqildi!', 3000);
        } else if (item.type === 'rating') {
          Oo(ctx.career.profile, 5); let rEl = document.getElementById("rating"); if (rEl) rEl.textContent = "⭐ " + Do(ctx.career.profile).toFixed(2);
          ctx.career.save();
          Z('⭐ ' + item.name + ' olindi! Reyting oshdi!', 3000);
        } else if (item.type === 'combo') {
          Oo(ctx.career.profile, 5); let rEl = document.getElementById("rating"); if (rEl) rEl.textContent = "⭐ " + Do(ctx.career.profile).toFixed(2);
          ctx.career.save();
          this.speedBoostTimer = Math.max(this.speedBoostTimer, item.duration);
          Z('🍔 ' + item.name + ' olindi! Energiya va reyting oshdi!', 3000);
        } else if (item.type === 'outfit') {
          try { localStorage.setItem('taxi_outfit', JSON.stringify({ jacket: item.jacket, pants: item.pants })); } catch {}
          if (ctx.onFoot.char) {
            ctx.onFoot.char.mJacket.color.set(item.jacket);
            ctx.onFoot.char.mPants.color.set(item.pants);
          }
          Z('👔 Yangi kiyim kiyildi: ' + item.name, 3000);
        } else if (item.type === 'repair') {
          ctx.career.fixBody();
          Z('🔧 Mashina 100% tuzatildi!', 3000);
        } else if (item.type === 'fuel') {
          ctx.career.fillTank();
          Z('⛽ Mashina baki to‘ldirildi!', 3000);
        } else if (item.type === 'nitro') {
          ctx.car.boost = 2.5;
          Z('🚀 Nitro Boost zaryadlandi!', 3000);
        } else if (item.type === 'antiradar') {
          ctx.settings.fines = false;
          ctx.saveSettings(ctx.settings);
          ctx.applySettings(ctx.settings);
          Z('📡 Anti-Radar o‘rnatildi! Jarimalar o‘chirildi!', 3200);
        }
      };
      card.append(info, btn);
      grid.append(card);
    }
    wrap.append(grid);

    let foot = Q('div', 'shop-modal-foot');
    let exitBtn = Q('button', 'btn ghost-btn');
    exitBtn.type = 'button';
    exitBtn.textContent = '🚪 Do‘kondan chiqish';
    exitBtn.onclick = () => {
      this.cooldown = 3.0;
      Ra();
    };
    foot.append(exitBtn);
    wrap.append(foot);

    La(shop.title, wrap, () => {
      this.cooldown = 3.0;
      if (ctx.getState() === 'paused') {
        ctx.setState('drive');
        ctx.audio.resume();
        ctx.radio.resume();
        ctx.resetFrame();
        MobileTouchControls.show();
      }
    });
  },
  update(dt, onFootObj, carObj, careerObj, toastFn) {
    if (this.cooldown > 0) this.cooldown -= dt;
    if (this.speedBoostTimer > 0) this.speedBoostTimer -= dt;

    let prompt = this.ensurePromptEl();
    if (!onFootObj.active) {
      this.nearShop = null;
      prompt.hidden = true;
      return;
    }

    let foundNear = null;
    let entered = null;
    for (let sh of this.shops) {
      if (sh.padMesh) sh.padMesh.rotation.z += dt * 1.4;
      let dx = onFootObj.pos.x - sh.x;
      let dz = onFootObj.pos.z - sh.z;
      let dist = Math.hypot(dx, dz);
      if (dist < 12) {
        foundNear = sh;
        // Transform into shop's local space to check if walked inside doorway!
        let c = Math.cos(-sh.yaw), s = Math.sin(-sh.yaw);
        let lx = dx * c + dz * s;
        let lz = -dx * s + dz * c;
        if (Math.abs(lx) < 4.2 && lz > -3.4 && lz < 3.4) {
          entered = sh;
        }
      }
    }

    this.nearShop = foundNear;
    if (entered && this.cooldown <= 0) {
      this.cooldown = 4.0;
      this.openShop(entered);
      return;
    }

    if (foundNear) {
      prompt.hidden = false;
      prompt.textContent = foundNear.title + ' · Ichkariga kiring yoki [G] bosing';
    } else {
      let npcNear = typeof findNearNpcCar === 'function' ? findNearNpcCar() : { idx: -1, dist: 99 };
      let dCar = Math.hypot(onFootObj.pos.x - carObj.position.x, onFootObj.pos.z - carObj.position.z);
      if (npcNear.idx !== -1 && (npcNear.dist < dCar || dCar > 4.2)) {
        prompt.hidden = false;
        prompt.textContent = '🥷 NPC mashinasini o‘g‘irlash [F]';
        prompt.onclick = () => toggleExitCar();
      } else if (dCar < 4.2) {
        prompt.hidden = false;
        prompt.textContent = '🚗 Mashinaga o‘tirish [F]';
        prompt.onclick = () => toggleExitCar();
      } else {
        prompt.hidden = true;
        prompt.onclick = () => this.tryEnterNearby();
      }
    }
  }
};


var TwoPlayerMode = {
  active: false,
  car2: null,
  cam2: null,
  camCtrl2: null,
  scene: null,
  cam1: null,
  overlayEl: null,
  init(scene, cam1) {
    this.scene = scene;
    this.cam1 = cam1;
  },
  ensureOverlay() {
    if (this.overlayEl) return this.overlayEl;
    let el = document.createElement('div');
    el.id = 'split-screen-overlay';
    el.className = 'split-screen-overlay';
    el.hidden = true;
    el.innerHTML = `
      <div class="split-divider"></div>
      <div class="split-badge split-p1">
        <b>1-O‘YINCHI (CHAP)</b>
        <small>W A S D · Space</small>
        <span id="p1-split-spd">0 km/s</span>
      </div>
      <div class="split-badge split-p2">
        <b>2-O‘YINCHI (O‘NG)</b>
        <small>↑ ↓ ← → · Shift</small>
        <span id="p2-split-spd">0 km/s</span>
      </div>
    `;
    document.getElementById('hud')?.appendChild(el);
    this.overlayEl = el;
    return el;
  },
  async enable(p1Car) {
    if (this.active) return;
    if (!this.scene || !this.cam1) return;
    let spec2 = rt.mercedes || rt.bmw || rt.cobalt;
    try { await ft(spec2); } catch (e) { console.warn(e); }
    let p1Pos = p1Car.position;
    let p1Yaw = Math.atan2(p1Car.forward.x, p1Car.forward.z);
    let right = new L(1, 0, 0).applyQuaternion(p1Car.curRot);
    let sx = p1Pos.x - right.x * 3.8;
    let sz = p1Pos.z - right.z * 3.8;

    this.car2 = new hn(sx, sz, p1Yaw, spec2);
    this.car2.automatic = true;
    this.car2.turbo = true;
    this.car2.model.setPaint('#f59e0b');
    this.scene.add(this.car2.model.root);

    this.cam2 = new ee(62, (innerWidth / 2) / innerHeight, 0.1, 6000);
    this.camCtrl2 = new Ze(this.cam2);
    this.camCtrl2.mode = 'chase';

    this.active = true;
    this.ensureOverlay().hidden = false; let hu = document.getElementById('headunit'); if (hu) hu.style.display = 'none';
    if (typeof Z === 'function') Z('👥 2-O‘YINCHI REJIMI YOQILDI! Chap: W A S D · O‘ng: ↑ ↓ ← →', 4200);
  },
  disable() {
    this.active = false;
    if (this.car2) {
      try {
        V.removeVehicleController(this.car2.ctrl);
        V.removeRigidBody(this.car2.body);
      } catch {}
      if (this.car2.model?.root && this.scene) {
        this.scene.remove(this.car2.model.root);
      }
      this.car2 = null;
    }
    this.cam2 = null;
    this.camCtrl2 = null;
    if (this.cam1) {
      this.cam1.aspect = innerWidth / innerHeight;
      this.cam1.updateProjectionMatrix();
    }
    if (this.overlayEl) this.overlayEl.hidden = true; let hu = document.getElementById('headunit'); if (hu) hu.style.display = '';
  },
  stepPhysics(dt, inputCtrl) {
    if (!this.active || !this.car2) return;
    let in2 = inputCtrl.driveP2();
    this.car2.step(dt, in2);
  },
  afterStep(dt) {
    if (!this.active || !this.car2) return;
    this.car2.afterStep(dt);
  },
  updateVisualAndCam(dt, p1Car, nightFactor, reTime) {
    if (!this.active || !this.car2) return;
    this.car2.updateVisual(1, dt, reTime);
    this.car2.model.setLights({
      head: nightFactor > 0.25,
      high: false,
      brake: this.car2.brake > 0.05,
      reverse: this.car2.gear === -1,
      indL: false,
      indR: false
    });
    this.camCtrl2.update(dt, this.car2, { x: 0, y: 0, active: false });
    this.cam2.updateMatrixWorld();
    let s1 = document.getElementById('p1-split-spd');
    let s2 = document.getElementById('p2-split-spd');
    if (s1 && p1Car) s1.textContent = Math.round(Math.abs(p1Car.kmh || 0)) + ' km/s';
    if (s2) s2.textContent = Math.round(Math.abs(this.car2.kmh || 0)) + ' km/s';
  }
};

async function ss(){let e=ft(rt[Sa().car]),t=Lr();ka(.05,`Fizika dvigateli ishga tushmoqda…`),await Le(),await es();let n=new re,r=new ee(62,innerWidth/innerHeight,.1,6e3),i;try{i=new We($o(`app`),n,r)}catch{$o(`loading`).hidden=!0,$o(`webgl-error`).hidden=!1;return}wn(i.renderer.capabilities.getMaxAnisotropy()),ka(.2,`Yo‘l tarmog‘i chizilmoqda…`),await es();let a=$n(),o=nr(a);n.add(o.group),ka(.45,`Shahar qurilmoqda…`),await es();let s=Xa(a);n.add(s.group);let l=or(a,s.footprints);n.add(l.group),ka(.75,`Cobalt garajdan chiqmoqda…`);let u;try{await e,u=await t}catch(e){throw ka(.75,`Mashina modellari yuklanmadi (models/*.glb)`),e}await es();let d=new gr(n,i,l.materials),f=Sa(),p=ga();Ta(p),f.graphicsAuto&&Object.assign(f,_a(p));let m={x:5.75,z:210,yaw:Math.PI},h=new hn(m.x,m.z,m.yaw,rt[f.car]);h.automatic=f.automatic,h.turbo=f.turbo,n.add(h.model.root);let g=new fi(n,h),_=new gi,v=new Ii(_),y=new ua(a,l.footprints),b=new Ke(i.renderer.domElement),x=new Ze(r),S=new yn(i.renderer,n);try{OnlineTaxiMP.init(n)}catch(e){console.warn("MP init error",e)};try{TwoPlayerMode.init(n,r)}catch(e){console.warn("2P init error",e)};try{Skyways.init(n)}catch(e){console.warn("Skyways init error",e)}try{ShopsManager.init(n,a)}catch(e){console.warn("ShopsManager init error",e)}try{PlayerHome.init(n,a)}catch(e){console.warn("PlayerHome init error",e)}x.mode=`cinematic`;let C=new B.EventQueue(!0),w=xr(a),te=new Tr(a,w,n),T=new oi(n,w,te,u),ne=new so(a,w,te,n);T.pedBlock=(e,t)=>ne.crossingBusy(e,t);let E=new _o(w),D=new bo(a,w,te,n),O=new mo(n,o.materials),k=()=>{let e=$o(`flash`);e.classList.remove(`on`),e.offsetWidth,e.classList.add(`on`)},ie=()=>{},j=new zo({net:a,router:E,peds:ne,car:h,stations:s,scene:n,toast:Z,sound:e=>e===`pump`?void 0:_.chime(e),place:(e,t,n)=>{h.reset(e,t,n),D.forget()},openGarage:()=>ie(),hour:()=>F,rain:()=>O.rain}),M=new Yo(j),N=()=>{j.reset(),me(f),Z(`Karyera qaytadan boshlandi`,2e3),R===`menu`&&ve()};M.onTow=()=>j.tow(),D.onViolation=e=>{j.onViolation(e),e.kind===`speed`&&j.finesOn&&k()},ne.onHit=(e,t)=>{_.impact(Math.min(1.6,t/9),`person`),j.onPedestrianHit(t)},ne.onZebra=()=>j.onZebra();let ae=[],oe=-1,P=0,se=new L;T.onHonk=(e,t,n,i)=>{let a=e-r.position.x,o=t-r.position.z,s=Math.hypot(a,o)||1;r.getWorldDirection(se);let c=(a*-se.z+o*se.x)/s/Math.hypot(se.x,se.z),l=Math.min(1,14/(s+6));f.aiVoice!==`off`&&(f.aiVoice===`horn`||!_.voice(l,c*.8))&&_.honk(l,c*.8,n,i)};let ce=new L,le=()=>{let e=h.body.translation(),t=h.body.linvel();return{x:e.x,z:e.z,vx:t.x,vz:t.z}},F=18.9;d.setHour(F);let ue=0,I=null,de=null,fe=0,pe=!1,me=e=>{fe=e.maxFps,pe=e.dayCycle,i.setQuality(e.quality,d.sun,e.resolution),l.trees.setQuality(e.quality),T.setQuality(e.quality),_.volumes={master:e.master,engine:e.engine,radio:e.radio,sfx:e.sfx},_.applyVolumes(),h.automatic=e.automatic,rt[e.car]!==h.spec&&he(),h.turbo=e.turbo&&j.profile.upgrades.turbo&&h.spec.turboKit,_.cylinders=h.spec.cylinders,ne.setDensity(e.pedestrians),O.setMode(e.weather),j.finesOn=e.fines,h.model.setTint(e.tint),h.model.setPaint(e.carColor),T.setDensity(e.traffic),y.showFps=e.showFps,$o(`fps`).hidden=!e.showFps},he=async()=>{let e=rt[f.car];await ft(e),rt[f.car]===e&&h.spec!==e&&(h.setSpec(e),h.updatePlate?.(getCarPlate().reg,getCarPlate().num),g.attach(),j.replayDents(),me(f),Z(`🚗 ${e.name}`,1800))};me(f);let ge={low:`past`,medium:`o‘rta`,high:`yuqori`},_e=new ya(_a(p),(e,t)=>{Object.assign(f,e),Ca(f),me(f);let n=e.quality?`sifat ${ge[e.quality]}`:e.resolution?`tiniqlik ${Math.round(e.resolution*100)}%`:`transport va piyodalar kamaytirildi`;Z(t===`down`?`⚙ FPS past — grafika moslandi: ${n}`:`⚙ Kompyuter bemalol tortyapti — ${n}`,2600)},()=>f);ka(.92,`Shaderlar tayyorlanmoqda…`),await es(),h.updateVisual(1,0,0),x.update(.016,h,b.look),i.renderer.compile(n,r),ka(1,`Tayyor`),await es(),$o(`loading`).hidden=!0;let R=`menu`,ve=()=>{R=`menu`,j.save();let e=j.profile,t=Math.round((1-h.damage)*100);let curPl=getCarPlate();$o(`menu-profile`).innerHTML=`
      <div class="pc-head"><span class="pc-label">Haydovchi hamyoni</span><span class="chip">⭐ ${j.rating.toFixed(2)}</span></div>
      <b class="pc-money${e.money<0?` neg`:``}">${Y(e.money)}</b>
      <div class="pc-stats">
        <div><small>Safarlar</small><b>${e.totals.trips}</b></div>
        <div><small>Masofa</small><b>${e.totals.km.toFixed(0)} km</b></div>
        <div><small>Jarimalar</small><b>${e.fines.length}</b></div>
      </div>
      <div class="pc-car"><small>Mashina</small><b>${h.spec.name}</b>
        <div class="bar${t<50?` bad`:t<80?` warn`:``}"><i style="width:${t}%"></i></div><small>Holati ${t}% · metan ${Math.round(h.fuel*100)}%</small></div>
      <div class="pc-plate-box">
        <div class="pc-plate-info">
          <small>Davlat raqami</small>
          <div class="uz-plate-badge" id="pc-plate-click" title="Nomer almashtirish">
            <span class="plate-reg" id="pc-badge-reg">${curPl.reg}</span>
            <span class="plate-num" id="pc-badge-num">${curPl.num}</span>
            <div class="plate-uz"><span class="plate-flag"></span><span class="plate-uz-text">UZ</span></div>
          </div>
        </div>
        <button type="button" class="btn-plate-edit" id="btn-edit-plate-pc" title="Davlat raqamini o‘zgartirish">
          ✏️ Almashtirish
        </button>
      </div>`,M.toggle(!1),x.mode=`cinematic`,$o(`hud`).hidden=!0,_.suspend(),v.pause();let n=()=>document.querySelector(`#menu-buttons button`)?.focus();Pa([{label:`Haydash (Solo)`,desc:j.profile.totals.trips?`Yakka o‘zi smenani davom ettirish`:`Yakka o‘zi birinchi smena`,hint:`Enter`,icon:`play`,primary:!0,onClick:()=>{TwoPlayerMode.active&&TwoPlayerMode.disable();OnlineTaxiMP.mode!==`solo`&&OnlineTaxiMP.setSolo();ye()}},{label:`Online O‘yin (Do‘stlar)`,desc:`Server ochish yoki do‘st serveriga kirish`,icon:`car`,onClick:()=>OnlineTaxiMP.openModal(n,ye)},{label:`2 O‘yinchi (1 Laptop)`,desc:`Chap: W A S D · O‘ng: ↑ ↓ ← →`,icon:`car`,onClick:async()=>{OnlineTaxiMP.mode!==`solo`&&OnlineTaxiMP.setSolo();await TwoPlayerMode.enable(h);ye()}},{label:`Davlat raqami`,desc:`Mashina nomerini tanlash`,icon:`car`,onClick:()=>openPlateCustomizer(n)},{label:`Sozlamalar`,desc:`O‘yin, mashina, grafika, ovoz`,icon:`sliders`,onClick:()=>La(`Sozlamalar`,Ua(f,me,N),n)},{label:`Boshqaruv`,desc:`Klaviatura va gamepad`,icon:`keyboard`,onClick:()=>La(`Boshqaruv`,Ga(),n)},{label:`Mualliflar`,desc:`3D modellar va litsenziyalar`,icon:`info`,onClick:()=>La(`Mualliflar`,qa(),n)}]);let _pcB=$o(`btn-edit-plate-pc`),_pcPl=$o(`pc-plate-click`);_pcB&&(_pcB.onclick=()=>openPlateCustomizer(n));_pcPl&&(_pcPl.onclick=()=>openPlateCustomizer(n));if(!localStorage.getItem(`taxi_plate_welcomed`)){localStorage.setItem(`taxi_plate_welcomed`,`1`);setTimeout(()=>openPlateCustomizer(n),400)}},ye=async()=>{Fa(),Ra(),await _.start(),_.loadVoices(os),_.resume(),v.resume(),$o(`hud`).hidden=!1,R===`menu`&&(x.mode=`chase`,Z(`Omad! Liniyaga chiqdingiz 🚕 — buyurtmalar telefonda (P)`),Pi.length||setTimeout(()=>Z("📻 Radio uchun `radio/` papkasiga mp3 tashlang",3500),2500)),R=`drive`,Fe=performance.now(),MobileTouchControls.show()},be=()=>{R===`drive`&&(R=`paused`,MobileTouchControls.hide(),j.save(),_.suspend(),v.pause(),La(`Pauza`,Ba([{label:`Davom etish`,hint:`Esc`,icon:`play`,primary:!0,onClick:()=>Ra()},{label:`Mashinalar`,desc:`Garaj · Model, rang va tonirovka`,icon:`car`,onClick:()=>{Ha=`car`,La(`Mashinalar`,Ua(f,me,N),xe)}},{label:`Online / Solo Rejim`,desc:`Server ochish yoki do‘st serveriga ulanish`,icon:`sliders`,onClick:()=>OnlineTaxiMP.openModal(xe)},{label:TwoPlayerMode.active?`1 O‘yinchiga qaytish`:`2 O‘yinchi (1 Laptop)`,desc:`Chap: W A S D · O‘ng: ↑ ↓ ← →`,icon:`car`,onClick:async()=>{if(TwoPlayerMode.active){TwoPlayerMode.disable();Ra()}else{await TwoPlayerMode.enable(h);Ra()}}},{label:`Davlat raqami`,desc:`Nomer almashtirish`,icon:`car`,onClick:()=>openPlateCustomizer(xe)},{label:`Sozlamalar`,desc:`O‘yin, mashina, grafika, ovoz`,icon:`sliders`,onClick:()=>La(`Sozlamalar`,Ua(f,me,N),xe)},{label:`Boshqaruv`,desc:`Klaviatura va gamepad`,icon:`keyboard`,onClick:()=>La(`Boshqaruv`,Ga(),xe)},{label:`Bosh menyu`,icon:`home`,onClick:()=>{Ce(),ve()}}]),Se))},xe=()=>{R=`drive`,be()},Se=()=>{R===`paused`&&(R=`drive`,_.resume(),v.resume(),Fe=performance.now())},Ce=()=>{$o(`panel`).hidden=!0},we=()=>{let e=h.position,t=a.nearest(e.x,e.z);if(!t){h.reset(m.x,m.z,m.yaw);return}let n=K(t.road,t.s),r=h.forward,i=n.tan.x*r.x+n.tan.y*r.z>=0?1:-1,o=Math.atan2(n.tan.x*i,n.tan.y*i),s={x:-n.tan.y*i,z:n.tan.x*i},c=t.road.spec.oneway?0:t.road.spec.median/2+t.road.spec.laneWidth*1.5;h.reset(n.p.x+s.x*c,n.p.y+s.z*c,o),D.forget(),Te=0,Z(`Mashina yo‘lga qaytarildi`)},Te=0,Ee=!1,De=e=>{let t=h.body.linvel();Te=h.uprightness<.5&&Math.hypot(t.x,t.y,t.z)<2?Te+e:0;let n=Te>=1;n!==Ee&&(Ee=n,$o(`flip-alert`).hidden=!n,$o(`hud`).classList.toggle(`flipped`,n))};for(let e of[`flip-btn`,`reset-btn`])$o(e).addEventListener(`click`,e=>{e.currentTarget.blur(),R===`drive`&&we()});document.getElementById(`btn-toggle-flight`)?.addEventListener(`click`,e=>{e.currentTarget.blur(),R===`drive`&&b.onAction(`flight`)});b.onAction=e=>{if(e===`map`){R===`drive`&&y.toggleMap();return}if(e===`pause`){y.mapOpen?y.toggleMap(!1):za()?Ra():R===`drive`&&be();return}if(e===`help`){za()?Ra():R===`drive`&&(R=`paused`,_.suspend(),La(`Boshqaruv`,Ga(),Se));return}if(R===`drive`)switch(e){case`exitCar`:toggleExitCar();break;case`shiftUp`:h.automatic||h.shiftUp();break;case`shiftDown`:h.automatic||h.shiftDown();break;case`toggleGearbox`:h.automatic=!h.automatic,f.automatic=h.automatic,Ca(f),h.automatic&&h.gear===0&&(h.gear=1),Z(h.automatic?`Uzatmalar: AVTOMAT`:`Uzatmalar: MEXANIKA (E / Q)`);break;case`turbo`:if(!h.spec.turboKit){Z(`${h.spec.name}: turbo kit o‘rnatib bo‘lmaydi`,2e3);break}if(!j.profile.upgrades.turbo){Z(`Turbo kit o‘rnatilmagan — avtoservisda sotib oling`,2200);break}h.turbo=!h.turbo,f.turbo=h.turbo,Ca(f),Z(h.turbo?`Turbo kit: YOQIQ`:`Turbo kit: O‘CHIQ — oddiy dvigatel`,1600);break;case`camera`:Z(`Kamera: ${Je[x.next()]}`,1200);break;case`lights`:de=!(de??h.lightsOn),Z(de?`Faralar yoqildi`:`Faralar o‘chirildi`,1200);break;case`indLeft`:h.indicator=h.indicator===1?0:1,h.hazard=!1;break;case`indRight`:h.indicator=h.indicator===-1?0:-1,h.hazard=!1;break;case`hazard`:h.hazard=!h.hazard;break;case`radioStation`:v.nextStation()||Z("📻 `radio/` papkasida qo‘shiq yo‘q");break;case`radioPrev`:v.prevStation()||Z("📻 `radio/` papkasida qo‘shiq yo‘q");break;case`radioTrack`:v.nextTrack()||Z("📻 `radio/` papkasida qo‘shiq yo‘q");break;case`radioOff`:v.off(),Z(`📻 Radio o‘chirildi`,1200);break;case`time`:{let e=I?I.target:F,t=rs.find(t=>t>e+.2)??rs[0],n=d.nightFactor>.95&&t<12&&(F>20||F<5)?5:F;I={from:n,delta:((t-n)%24+24)%24,t:0,target:t,easeIn:!I},de=null,Z(`Vaqt: ${[`Tong`,`Kun`,`Shom`,`Tun`][rs.indexOf(t)]}`,1200);break}case`flight`:h.toggleFlight();break;case`reset`:we();break;case`phone`:M.toggle();break;case`accept`:j.accept()&&M.toggle(M.open);break;case`decline`:!j.decline()&&M.open&&j.orderInfo&&j.cancel();break;case`interact`:if(typeof PlayerHome!==`undefined`&&PlayerHome.tryInteract())break;if(onFoot.active&&ShopsManager.tryEnterNearby())break;if(onFoot.active&&typeof findNearNpcCar===`function`&&findNearNpcCar().idx!==-1){toggleExitCar();break}j.interact();break;case`cruise`:z.on?(z.on=!1,Z(`Kruiz-kontrol o‘chirildi`,1200)):h.kmh<20||h.gear<1?Z(`Kruiz-kontrol 20 km/soatdan yoqiladi`,1600):(z.on=!0,z.target=Math.round(h.kmh)/3.6,z.i=0,Z(`Kruiz-kontrol: ${Math.round(h.kmh)} km/soat · + / − o‘zgartirish · tormoz o‘chiradi`,2200));break;case`cruiseUp`:case`cruiseDown`:if(z.on){let t=Math.max(20,Math.round(z.target*3.6/5)*5+(e===`cruiseUp`?5:-5));z.target=t/3.6,Z(`Kruiz-kontrol: ${t} km/soat`,1e3)}break;case`fix`:j.fixBody(),Z(`🔧 Kuzov tiklandi — ezilish va shikast yo‘q`,1600);break;case`fuel`:j.fillTank(),Z(`⛽ Ballon to‘ldirildi · ${h.tankM3} m³`,1600);break;case'money':if(isOwnerAdmin()){j.addMoney(1e7);Z('💰 +10 000 000 so‘m · Hamyon: '+Y(j.money),1800);}else{Z('⚠️ Pul qo‘shish faqat o‘yin administratori uchun!',2000);}}};
let onFoot={active:!1,pos:new L,quat:new A,yaw:0,speed:0,vy:0,groundY:0,walkPhase:0,char:null,promptTimer:0};
let findNearNpcCar=()=>{
  let bestIdx=-1,bestDist=8.0;
  if(typeof T!==`undefined`&&T.cars){
    for(let idx=0;idx<T.cars.length;idx++){
      let c=T.cars[idx],d=Math.hypot(onFoot.pos.x-c.x,onFoot.pos.z-c.z);
      if(d<bestDist){bestDist=d;bestIdx=idx;}
    }
  }
  return{idx:bestIdx,dist:bestDist};
};
let toggleExitCar=async()=>{
  if(onFoot.active){
    let dToCar=Math.hypot(onFoot.pos.x-h.position.x,onFoot.pos.z-h.position.z);
    let npcInfo=findNearNpcCar();
    if(npcInfo.idx!==-1&&(npcInfo.dist<dToCar||dToCar>4)){
      let npc=T.cars[npcInfo.idx];
      let nx=npc.x,nz=npc.z,nyaw=npc.yaw;
      let nCol=(npc.color&&npc.color.getHexString)?'#'+npc.color.getHexString():'#cfd2d2';
      let carId=npc.model===0?'cobalt':'nexia';
      T.remove(npcInfo.idx);
      onFoot.active=!1;onFoot.char&&(onFoot.char.root.visible=!1);
      f.car=carId;f.carColor=nCol;Ca(f);
      let sp=rt[carId]||rt.cobalt;
      try{await ft(sp)}catch{}
      if(h.spec!==sp){h.setSpec(sp);g.attach();}
      h.reset(nx,nz,nyaw);
      h.handbrake=!1;h.model.setPaint(nCol);h.model.driver.visible=!x.interior;x.mode=`chase`;
      me(f);
      Z(`🥷 NPC mashinasini o‘g‘irladingiz! (${sp.name})`,3200);
      return;
    }
    if(dToCar>4){Z(`⚠️ Mashina yoki NPC mashinasiga yaqinroq boring (${dToCar.toFixed(1)} m)`,1800);return}
    onFoot.active=!1;onFoot.char&&(onFoot.char.root.visible=!1);h.handbrake=!1;h.model.driver.visible=!x.interior;x.mode=`chase`;Z(`🚗 Mashinaga o‘tirdingiz`,1800);
  }else{
    if(Math.abs(h.speed)>4){Z(`⚠️ Tushish uchun avval mashinani to‘xtating!`,2e3);return}
    onFoot.char||(onFoot.char=createDriverMesh(),n.add(onFoot.char.root));
    let cp=h.position,right=new L(1,0,0).applyQuaternion(h.curRot);
    let exitPos=cp.clone().addScaledVector(right,-1.8);
    onFoot.pos.set(exitPos.x,0.02,exitPos.z);onFoot.groundY=0.02;onFoot.yaw=Math.atan2(h.forward.x,h.forward.z);onFoot.quat.setFromAxisAngle(new L(0,1,0),onFoot.yaw);onFoot.speed=0;onFoot.vy=0;onFoot.walkPhase=0;onFoot.active=!0;onFoot.char.root.position.copy(onFoot.pos);onFoot.char.root.rotation.y=onFoot.yaw;onFoot.char.root.visible=!0;
    h.throttle=0;h.brake=1;h.steer=0;h.handbrake=!0;h.body.setLinvel({x:0,y:0,z:0},!0);h.body.setAngvel({x:0,y:0,z:0},!0);h.model.driver.visible=!1;x.mode=`chase`;
    Z(`🚶 Mashinadan tushdingiz! [W/A/S/D] Yurish · [Shift] Yugurish · [Space] Sakrash · [F] Qaytish`,4500);
  }
};
try{MobileTouchControls.init(b,h,onFoot,j,x,toggleExitCar)}catch(e){console.warn("Mobile touch init error",e)};ShopsManager.ctx={getState:()=>R,setState:s=>{R=s},car:h,career:j,settings:f,saveSettings:Ca,applySettings:me,onFoot,audio:_,radio:v,resetFrame:()=>{Fe=performance.now()},advanceTime:hrs=>{F=(F+hrs)%24;d.setHour(F,!0);},openGarage:()=>{R=`paused`;_.suspend();v.pause();Ha=`car`;La(`Mashinalar`,Ua(f,me,N),xe);}};
let Oe=new Ki(v,_,e=>b.onAction(e));addEventListener(`keydown`,e=>{e.code===`Enter`&&R===`menu`&&!za()&&!(document.activeElement instanceof HTMLButtonElement)&&ye()}),addEventListener(`keydown`,e=>{R===`drive`&&e.code.startsWith(`Digit`)&&M.key(e.code)}),document.addEventListener(`visibilitychange`,()=>{document.hidden&&be()}),addEventListener(`beforeunload`,()=>j.save()),ie=()=>{R===`drive`&&(R=`paused`,_.suspend(),v.pause(),La(`Avtoservis`,Ka(j,()=>me(f)),Se))},h.onEvent=e=>{e.type===`pop`?(_.pop(e.strength),g.backfire(e.strength)):e.type===`bov`?_.bov(e.strength):e.type===`shift`&&!h.automatic&&_.shift()};let ke=new A,Ae=new L,je=e=>{let t=h.body.translation(),n=h.body.linvel(),r=h.body.rotation(),i=Ae.set(0,0,1).applyQuaternion(ke.set(r.x,r.y,r.z,r.w));ae.length=0,ae.push({x:t.x,z:t.z,vx:n.x,vz:n.z}),T.vehicles(ae),ne.step(ts,P,{x:t.x,z:t.z,vx:n.x,vz:n.z,yaw:Math.atan2(i.x,i.z)},ae),e&&(D.step(P,t.x,t.z,n.x,n.z),j.step(ts,P))},Me=(e,t,n)=>{let r=new L,i=new L,a=0;return V.contactPair(e,t,(e,t)=>{let n=e.normal(),o=t?1:-1;i.set(n.x*o,n.y*o,n.z*o);for(let t=0;t<e.numSolverContacts();t++){let n=e.solverContactPoint(t);n&&(r.add(new L(n.x,n.y,n.z)),a++)}}),a?h.dentAt(r.divideScalar(a),i,n):null},z={on:!1,target:0,i:0},Ne=(e,t)=>{if(!z.on)return e;if(e.brake>.05||e.handbrake||h.gear<1)return z.on=!1,Z(`Kruiz-kontrol o‘chdi`,1200),e;if(e.throttle>.05)return z.target=Math.max(z.target,h.speed),z.i=0,e;let n=z.target-h.speed;return z.i=Math.max(-.2,Math.min(.4,z.i+n*t*.06)),{...e,throttle:Math.max(0,Math.min(1,.1+n*.3+z.i))}},Pe=e=>{h.step(ts,e);try{TwoPlayerMode.stepPhysics(ts,b)}catch(err){}let t=h.body.linvel();ce.set(t.x,t.y,t.z),T.step(ts,P,le()),P+=ts,V.step(C),h.afterStep(ts);try{TwoPlayerMode.afterStep(ts)}catch(err){}C.drainContactForceEvents(e=>{let t=V.getCollider(e.collider1()),n=V.getCollider(e.collider2());if(!h.isChassisCollider(t)&&!h.isChassisCollider(n))return;let r=e.totalForceMagnitude()/9e4;if(r>.12&&_.impact(Math.min(2,r),He(h.isChassisCollider(t)?n:t)),r>.25&&P-oe>.5){oe=P;let e=h.isChassisCollider(t)?t:n;j.onImpact(Math.min(2,r),Me(e,e===t?n:t,Math.min(2,r)))}if(r>.12){let e=h.body.translation(),i=h.body.mass(),a=T.bumped(h.isChassisCollider(t)?n:t,r,{x:e.x,z:e.z,vx:ce.x,vz:ce.z,mass:i});if(a){let e=i/(i+a);h.body.setLinvel({x:ce.x*e,y:ce.y,z:ce.z*e},!0)}}}),je(!0)},Fe=performance.now(),Ie=0,Re=0,ze=0,Be=!1,Ve=0,Ue=new c,Ge=new A,qe=new L,Ye=new L(1,1,1),Xe=e=>{if(requestAnimationFrame(Xe),fe>0&&e-Fe<1e3/fe-1)return;let t=Math.min(.1,(e-Fe)/1e3);if(Fe=e,Re+=t,performance.now(),R===`drive`){_e.enabled=f.graphicsAuto,_e.frame(t),Ie+=t;try{OnlineTaxiMP.update(t,h,f)}catch(e){};try{MobileTouchControls.update()}catch(e){};try{Skyways.update(t,h,j,Z)}catch(e){}try{ShopsManager.update(t,onFoot,h,j,Z)}catch(e){}try{PlayerHome.update(t,onFoot,h)}catch(e){}
let thiefRes={hijackInput:null};try{thiefRes=CarThiefSystem.update(t,n,onFoot,h,j,b)}catch(e){console.warn(e)}let e=0,rawIn=b.drive(),ctrlInput=thiefRes.hijackInput?thiefRes.hijackInput:(onFoot.active?as:Ne(rawIn,t));
if(onFoot.active&&typeof T!==`undefined`&&T.cars){for(let nc of T.cars){if(Math.hypot(onFoot.pos.x-nc.x,onFoot.pos.z-nc.z)<12){nc.v=Math.max(0,nc.v-18*t);nc.acc=-6}}}if(onFoot.active&&onFoot.char&&!(typeof PlayerHome!==`undefined`&&PlayerHome.sleeping)){
  let joyFwd=(typeof MobileTouchControls!=='undefined'&&Math.abs(MobileTouchControls.joyY)>0.12)?-MobileTouchControls.joyY:0;
  let joyTurn=(typeof MobileTouchControls!=='undefined'&&Math.abs(MobileTouchControls.joyX)>0.12)?MobileTouchControls.joyX:0;
  let fwd=joyFwd||((rawIn.throttle||0)-(rawIn.brake||0));
  let turn=joyTurn||(rawIn.steer||0);
  onFoot.yaw-=turn*2.8*t;
  onFoot.quat.setFromAxisAngle(new L(0,1,0),onFoot.yaw);
  let isSprint=b.has('ShiftLeft','ShiftRight')||(typeof MobileTouchControls!=='undefined'&&MobileTouchControls.sprintToggle),boostMul=ShopsManager.speedBoostTimer>0?1.55:1;
  let maxSpd=(isSprint?8.2:4.6)*boostMul;
  let targetSpd=fwd>0.05?maxSpd*fwd:(fwd<-0.05?maxSpd*0.65*fwd:0);
  onFoot.speed+=(targetSpd-onFoot.speed)*Math.min(1,t*14);
  if(Math.abs(onFoot.speed)>0.05){
    let nx=onFoot.pos.x+Math.sin(onFoot.yaw)*onFoot.speed*t;
    let nz=onFoot.pos.z+Math.cos(onFoot.yaw)*onFoot.speed*t;
    let dCar=Math.hypot(nx-h.position.x,nz-h.position.z);
    if(dCar>1.35){onFoot.pos.x=nx;onFoot.pos.z=nz;}
    onFoot.walkPhase+=t*(isSprint?13:8.5)*boostMul;
    let sw=Math.sin(onFoot.walkPhase);
    onFoot.char.legL.rotation.x=sw*0.68;
    onFoot.char.legR.rotation.x=-sw*0.68;
    onFoot.char.armL.rotation.x=-sw*0.55;
    onFoot.char.armR.rotation.x=sw*0.55;
  }else{
    onFoot.char.legL.rotation.x*=0.8;
    onFoot.char.legR.rotation.x*=0.8;
    onFoot.char.armL.rotation.x*=0.8;
    onFoot.char.armR.rotation.x*=0.8;
  }
  if(rawIn.handbrake&&onFoot.pos.y<=onFoot.groundY+0.03){onFoot.vy=5.8;}
  onFoot.vy-=18*t;
  onFoot.pos.y+=onFoot.vy*t;
  if(onFoot.pos.y<=onFoot.groundY){onFoot.pos.y=onFoot.groundY;onFoot.vy=0;}
  onFoot.char.root.position.set(onFoot.pos.x,onFoot.pos.y+(Math.abs(onFoot.speed)>0.2?Math.abs(Math.sin(onFoot.walkPhase))*0.04:0),onFoot.pos.z);
  onFoot.char.root.rotation.y=onFoot.yaw;
}
for(;Ie>=ts&&e<5;)Pe(ctrlInput),Ie-=ts,ze+=ts,e++;if(e===5&&(Ie=0),De(t),ue-=t,I){I.t=Math.min(1,I.t+t/is);let e=I.t,n=I.easeIn?e*e*(3-2*e):1-(1-e)*(1-e);F=(I.from+I.delta*n)%24;let r=I.t>=1;d.setHour(F,r||ue<=0),ue<=0&&(ue=.25),r&&(I=null)}else pe&&(F=(F+t*ns)%24),ue<=0&&(d.setHour(F),ue=.5)}else R===`menu`&&(h.step(ts,as),T.step(ts,P,le()),P+=ts,V.step(C),h.afterStep(ts),je(!1));performance.now();for(let e of l.props){if(e.body.isSleeping())continue;let t=e.body.translation(),n=e.body.rotation();Ue.compose(qe.set(t.x,t.y,t.z),Ge.set(n.x,n.y,n.z,n.w),Ye),e.mesh.setMatrixAt(e.index,Ue),e.mesh.instanceMatrix.needsUpdate=!0}let{indL:n,indR:a}=h.updateVisual(R===`drive`?Ie/ts:1,t,Re);te.update(P),T.setNight(d.nightFactor),o.setNight(d.nightFactor),T.render(R===`drive`?Ie/ts:1,r.position),ne.render(R===`drive`?Ie/ts:1),j.frame(Re),O.update(t,Re,r.position,d.nightFactor),Math.abs(d.overcast-O.overcast)>.01&&(d.overcast=O.overcast,R!==`drive`&&d.setHour(F,!1)),h.surfaceGrip=O.grip,T.paceScale=1-.15*O.wet;let s=n||a;(h.indicator!==0||h.hazard)&&s!==Be&&R===`drive`&&_.tick(),Be=s,h.indicator===0?Ve=0:(Ve=Math.max(Ve,Math.abs(h.steer)),Ve>.45&&Math.abs(h.steer)<.05&&(h.indicator=0,Ve=0)),h.lightsOn=de??d.nightFactor>.45,h.model.setLights({head:h.lightsOn||b.flashHeld,high:b.flashHeld&&R===`drive`,brake:h.brake>.05,reverse:h.gear===-1,indL:n,indR:a,night:d.nightFactor}),h.model.driver.visible=!x.interior,h.model.setInterior(x.interior),performance.now();let c=g.update(t);if(g.setSmokeColor(d.nightFactor),R===`drive`){b.releaseLook(t),_.update({rpm:h.rpm,throttle:h.throttle,boost:Math.max(0,h.boost)/gn.MAX_BOOST,speed:Math.abs(h.speed),slip:Math.max(0,(c-2.4)/4),horn:b.hornHeld,interior:x.interior,rain:O.rain}),_.pump(j.refueling);let e=h.forward;Oe.update(t,F),y.update(t,onFoot.active?{position:onFoot.pos,forward:new L(Math.sin(onFoot.yaw),0,Math.cos(onFoot.yaw)),speed:onFoot.speed,kmh:Math.abs(onFoot.speed)*3.6,rpm:0,gearLabel:`P`,fuel:h.fuel,boost:0,spec:h.spec,boostGauge:0}:h,{hour:F,indL:n,indR:a,career:j,cruise:z.on?z.target*3.6:null,radar:D.cameraAhead(h.position.x,h.position.z,e.x,e.z),rain:O.rain}),M.update(t,F),Math.floor(Re*20)!==Math.floor((Re-t)*20)&&h.model.drawCluster(h.rpm,h.kmh,h.gearLabel,h.boostGauge,h.fuel)}performance.now(),x.update(t,onFoot.active?{position:onFoot.pos,quaternion:onFoot.quat,speed:onFoot.speed,gear:1,boost:0,throttle:0,curRot:onFoot.quat,uprightness:1}:h,b.look),d.follow(onFoot.active?onFoot.pos:h.position),r.updateMatrixWorld(),l.trees.update(r);if(TwoPlayerMode.active&&TwoPlayerMode.cam2){TwoPlayerMode.updateVisualAndCam(t,h,d.nightFactor,Re);i.renderSplit(r,TwoPlayerMode.cam2)}else{i.render()}let u=R===`drive`&&x.interior;S.render(h,u,u&&h.gear===-1)};requestAnimationFrame(Xe),ve()}ss();