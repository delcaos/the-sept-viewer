import{f as e,i as t,m as n,n as r,p as i,s as a,t as o}from"./assembly-Cqg5zpiK.js";import{B as s,En as c,Li as l,O as u,Xt as d,ar as f,bt as p,cr as m,ht as h,l as g,li as _,lt as v,n as ee,r as te,t as y,wn as b}from"./lighting-Cj41R2W1.js";import{t as x}from"./icons-CSPQG0lj.js";var S=`./engineering/camera-coverage.svg`,C=e=>document.getElementById(e);function w(e,t,n){let{eye:r,target:i,tilt:a,fov:o,aspect:c,setback:d,outlet:f,overview:p}=s(e,t);document.title=`Sauna camera · The Sept`,document.body.className=`wall-camera`,document.body.innerHTML=`
    <header>
      <a class="brand" href="./"><img src="${g}" alt="">The Sept</a>
      <a class="assembly" href="?house=camera">${x(`cube`)} Camera mount</a>
    </header>
    <main>
      <section class="optical" aria-label="Simulated camera">
        <div class="monitor" id="monitor">
          <canvas id="sight" aria-label="Simulated view from the recessed camera"></canvas>
          <img id="floor-map" src="${S}" alt="Hidden floor samples behind the stove and under the near bench edge, seen from Bay ${u}" hidden>
          <div id="port-marker" hidden><span>Propane outlet</span></div>
        </div>
        <div class="scale">Bay ${u} &nbsp; · &nbsp; Fixed camera &nbsp; · &nbsp; Simulation</div>
      </section>
      <section class="instrument">
        <div class="kicker">Bay ${u} &nbsp; / &nbsp; ${d} mm recess</div>
        <h1>Sauna camera</h1>
        <div class="switch" role="group" aria-label="Camera view">
          <button id="room">Room</button>
          <button id="floor">Floor map</button>
          <button id="detail">Firebox</button>
          <button id="empty">Empty hearth</button>
        </div>
        <p class="intro" id="description" aria-live="polite"></p>
        <div class="heat" id="heat">${te}<button id="motion"></button></div>
        <details><summary>Position and limits</summary>
          <p>The lens sits ${((r[1]-h)/1e3).toFixed(2)} m above the tile on the terrace side of the sealed window. It points ${Math.round(a*180/Math.PI)}° down. The wide view spans ${p.fov}° vertically.</p>
          <p>The ${o.toFixed(1)}° firebox crop is rendered at full detail. A real crop may lose detail. Check glare, fogging and temperature at the mount.</p>
          <p>This model shows an unoccupied sauna. It captures no video or audio and cannot detect a fall or verify a gas flame.</p>
        </details>
      </section>
    </main>`;function m(e,t){let r=new l(...f).multiplyScalar(.001).project(e),a=C(`port-marker`);a.style.left=50*(1+r.x)+`%`,a.style.top=50*(1-r.y)+`%`;let s=n.get(`frame`),u=75;function d(n){let r=s===`floor`,d=s===`room`,f=!r&&!d&&!n;n&&(u=n);let m=d?p:{target:i,fov:o,aspect:c};e.aspect=m.aspect,e.fov=m.fov,e.lookAt(new l(...m.target).multiplyScalar(.001)),e.updateProjectionMatrix(),C(`monitor`).style.setProperty(`--aspect`,r?800/660:m.aspect),C(`floor-map`).hidden=!r,C(`heat`).hidden=r,C(`sight`).style.visibility=r?`hidden`:`visible`,a.hidden=!f,C(`room`).setAttribute(`aria-pressed`,String(d)),C(`floor`).setAttribute(`aria-pressed`,String(r)),C(`detail`).setAttribute(`aria-pressed`,String(!r&&!d&&!f)),C(`empty`).setAttribute(`aria-pressed`,String(f)),C(`description`).textContent=r?`Each mark tests one point 150 mm above the floor. Gold crosses show blind spots in the empty room. A person can block more of the view.`:d?`The stove hides parts of the far aisle. The bench below the camera blocks the floor nearby. Someone who falls could be out of view.`:f?`The ring marks the propane outlet under inspection lighting. The cage partly covers it. No gas flame is simulated.`:`The four layers of wood hide the propane outlet. Choose Empty hearth to see where it sits behind the logs.`,t()}function m(e){for(let t of[`room`,`floor`,`detail`,`empty`])C(t).onclick=()=>{s=t,e(t===`empty`?0:t===`detail`?u:C(`wood`).valueAsNumber)}}function h(e){s===`room`||s===`floor`?e.searchParams.set(`frame`,s):e.searchParams.delete(`frame`)}return{frame:d,controls:m,save:h,get map(){return s===`floor`}}}return{eye:new l(...r),target:new l(...i),fov:o,aspect:c,setup:m}}var T=p(),{ROOM:E}=v().d(`building/room`),D=new URLSearchParams(location.search),O=e=>document.getElementById(e),{eye:ne,target:re,aspect:ie,fov:ae,setup:oe}=w(T,E,D),k=O(`sight`),A=new n({canvas:k,antialias:!0});A.toneMapping=4,A.toneMappingExposure=.86;var j=new _,M=new b;M.scale.setScalar(.001),j.add(M),j.background=new d(1051657);var N=new e,P=new i(A);j.environment=P.fromScene(N,.04).texture,j.environmentIntensity=.36,N.dispose(),P.dispose();var F=new m(16743469,1.25,1.75);F.position.set(0,h/1e3+.32,0),j.add(F,new c(16769712,7357738,.32));var I=matchMedia(`(prefers-reduced-motion: reduce)`).matches,L=!1,R=a(Y),z=t(Y),B=o(M,T,R,z);B.view(`seat`,!0);var V=new m(16771022,0,1.6),H=r(M,z,T,R,Y);H.view(`seat`),H.lighting(.52,!0,.6),V.position.set(0,h/1e3+.29,0),j.add(V);var U=new f(ae,ie,.009,12);U.position.copy(ne).multiplyScalar(.001),U.lookAt(re.clone().multiplyScalar(.001)),U.updateMatrixWorld();var W,G,K=0,q,J=oe(U,Y);function Y(){L||(L=!0,requestAnimationFrame(e=>{L=!1,W&&!J.map&&(!I&&q!=null&&(K+=e-q),q=e,F.intensity=1.25*B.flame.tick(K),A.render(j,U),!I&&B.flame.mesh.visible&&Y())}))}function X(e){I=e,q=void 0,O(`motion`).innerHTML=x(e?`play`:`pause`),O(`motion`).setAttribute(`aria-label`,e?`Play fire`:`Pause fire`),Y()}O(`motion`).onclick=()=>X(!I);function Z(e){B.setFire(e/100),V.intensity=e?0:.85,J.frame(e),O(`motion`).disabled=!e,Y()}function Q(e){let t=new URL(location.href);t.searchParams.set(`wood`,e),J.save(t),history.replaceState(null,``,t)}var $=y(Z,Q);J.controls(e=>{$.show(e),Z(e),Q(e)}),$.show(D.has(`wood`)?ee(D):75),Z($.read()),X(I),new ResizeObserver(()=>{let e=Math.min(2,devicePixelRatio);W=Math.min(1440,Math.max(2,Math.ceil(k.clientWidth*e))),G=Math.round(W/U.aspect),A.setSize(W,G,!1),Y()}).observe(k);