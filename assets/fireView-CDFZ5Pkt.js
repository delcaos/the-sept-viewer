import{f as e,i as t,m as n,n as r,p as i,s as a,t as o}from"./assembly-ES8rKUdM.js";import{Ft as s,G as c,Jr as l,Si as u,Wn as d,Z as f,dn as p,l as m,ln as h,nt as g,qn as _,t as ee,x as v}from"./star-CPFZonkn.js";import{t as y}from"./icons-DVpantzu.js";import{n as b,r as x,t as S}from"./lighting-WhCxv51p.js";var C=`./engineering/camera-coverage.svg`,w=e=>document.getElementById(e);function T(e,t,n){let{eye:r,target:i,tilt:a,fov:o,aspect:s,setback:c,outlet:l,overview:d}=v(e,t);document.title=`Sauna camera · The Sept`,document.body.className=`wall-camera`,document.body.innerHTML=`
    <header>
      <a class="brand" href="./"><img src="${ee}" alt="">The Sept</a>
      <a class="assembly" href="?house=camera">${y(`cube`)} Camera mount</a>
    </header>
    <main>
      <section class="optical" aria-label="Simulated camera">
        <div class="monitor" id="monitor">
          <canvas id="sight" aria-label="Simulated view from the recessed camera"></canvas>
          <img id="floor-map" src="${C}" alt="Hidden floor samples behind the stove and under the near bench edge, seen from Bay ${m}" hidden>
          <div id="port-marker" hidden><span>Propane outlet</span></div>
        </div>
        <div class="scale">Bay ${m} &nbsp; · &nbsp; Fixed camera &nbsp; · &nbsp; Simulation</div>
      </section>
      <section class="instrument">
        <div class="kicker">Bay ${m} &nbsp; / &nbsp; ${c} mm recess</div>
        <h1>Sauna camera</h1>
        <div class="switch" role="group" aria-label="Camera view">
          <button id="room">Room</button>
          <button id="floor">Floor map</button>
          <button id="detail">Firebox</button>
          <button id="empty">Empty hearth</button>
        </div>
        <p class="intro" id="description" aria-live="polite"></p>
        <div class="heat" id="heat">${x}<button id="motion"></button></div>
        <details><summary>Position and limits</summary>
          <p>The lens sits ${((r[1]-f)/1e3).toFixed(2)} m above the tile on the terrace side of the sealed window. It points ${Math.round(a*180/Math.PI)}° down. The wide view spans ${d.fov}° vertically.</p>
          <p>The ${o.toFixed(1)}° firebox crop is rendered at full detail. A real crop may lose detail. Check glare, fogging and temperature at the mount.</p>
          <p>This model shows an unoccupied sauna. It captures no video or audio and cannot detect a fall or verify a gas flame.</p>
        </details>
      </section>
    </main>`;function p(e,t){let r=new u(...l).multiplyScalar(.001).project(e),a=w(`port-marker`);a.style.left=50*(1+r.x)+`%`,a.style.top=50*(1-r.y)+`%`;let c=n.get(`frame`),f=75;function p(n){let r=c===`floor`,l=c===`room`,p=!r&&!l&&!n;n&&(f=n);let m=l?d:{target:i,fov:o,aspect:s};e.aspect=m.aspect,e.fov=m.fov,e.lookAt(new u(...m.target).multiplyScalar(.001)),e.updateProjectionMatrix(),w(`monitor`).style.setProperty(`--aspect`,r?800/660:m.aspect),w(`floor-map`).hidden=!r,w(`heat`).hidden=r,w(`sight`).style.visibility=r?`hidden`:`visible`,a.hidden=!p,w(`room`).setAttribute(`aria-pressed`,String(l)),w(`floor`).setAttribute(`aria-pressed`,String(r)),w(`detail`).setAttribute(`aria-pressed`,String(!r&&!l&&!p)),w(`empty`).setAttribute(`aria-pressed`,String(p)),w(`description`).textContent=r?`Each mark tests one point 150 mm above the floor. Gold crosses show blind spots in the empty room. A person can block more of the view.`:l?`The stove hides parts of the far aisle. The bench below the camera blocks the floor nearby. Someone who falls could be out of view.`:p?`The ring marks the propane outlet under inspection lighting. The cage partly covers it. No gas flame is simulated.`:`The four layers of wood hide the propane outlet. Choose Empty hearth to see where it sits behind the logs.`,t()}function m(e){for(let t of[`room`,`floor`,`detail`,`empty`])w(t).onclick=()=>{c=t,e(t===`empty`?0:t===`detail`?f:w(`wood`).valueAsNumber)}}function h(e){c===`room`||c===`floor`?e.searchParams.set(`frame`,c):e.searchParams.delete(`frame`)}return{frame:p,controls:m,save:h,get map(){return c===`floor`}}}return{eye:new u(...r),target:new u(...i),fov:o,aspect:s,setup:p}}var E=g(),{ROOM:te}=c().d(`building/room`),D=new URLSearchParams(location.search),O=e=>document.getElementById(e),{eye:ne,target:re,aspect:ie,fov:ae,setup:oe}=T(E,te,D),k=O(`sight`),A=new n({canvas:k,antialias:!0});A.toneMapping=4,A.toneMappingExposure=.86;var j=new l,M=new h;M.scale.setScalar(.001),j.add(M),j.background=new s(1051657);var N=new e,P=new i(A);j.environment=P.fromScene(N,.04).texture,j.environmentIntensity=.36,N.dispose(),P.dispose();var F=new _(16743469,1.25,1.75);F.position.set(0,f/1e3+.32,0),j.add(F,new p(16769712,7357738,.32));var I=matchMedia(`(prefers-reduced-motion: reduce)`).matches,L=!1,R=a(Y),z=t(Y),B=o(M,E,R,z);B.view(`seat`,!0);var V=new _(16771022,0,1.6),H=r(M,z,E,R,Y);H.view(`seat`),H.lighting(.52,!0,.6),V.position.set(0,f/1e3+.29,0),j.add(V);var U=new d(ae,ie,.009,12);U.position.copy(ne).multiplyScalar(.001),U.lookAt(re.clone().multiplyScalar(.001)),U.updateMatrixWorld();var W,G,K=0,q,J=oe(U,Y);function Y(){L||(L=!0,requestAnimationFrame(e=>{L=!1,W&&!J.map&&(!I&&q!=null&&(K+=e-q),q=e,F.intensity=1.25*B.flame.tick(K),A.render(j,U),!I&&B.flame.mesh.visible&&Y())}))}function X(e){I=e,q=void 0,O(`motion`).innerHTML=y(e?`play`:`pause`),O(`motion`).setAttribute(`aria-label`,e?`Play fire`:`Pause fire`),Y()}O(`motion`).onclick=()=>X(!I);function Z(e){B.setFire(e/100),V.intensity=e?0:.85,J.frame(e),O(`motion`).disabled=!e,Y()}function Q(e){let t=new URL(location.href);t.searchParams.set(`wood`,e),J.save(t),history.replaceState(null,``,t)}var $=S(Z,Q);J.controls(e=>{$.show(e),Z(e),Q(e)}),$.show(D.has(`wood`)?b(D):75),Z($.read()),X(I),new ResizeObserver(()=>{let e=Math.min(2,devicePixelRatio);W=Math.min(1440,Math.max(2,Math.ceil(k.clientWidth*e))),G=Math.round(W/U.aspect),A.setSize(W,G,!1),Y()}).observe(k);