import{j as e,t}from"./star-DmFY3SVm.js";import{t as n}from"./icons-DVpantzu.js";var r=e=>document.getElementById(e),i=(e,t)=>`<button id="`+e+`" aria-label="`+t+`" title="`+t+`">`+n(e)+`</button>`;function a({engineering:e=!1,navigation:r=``,controls:a}){document.body.className=`house`,document.body.innerHTML=`
  <header>
    <a class="brand" href="./"><img src="${t}" alt="">The Sept</a>
    <span class="location">${e?`Engineering &nbsp; / &nbsp; Draught`:`Building tour &nbsp; / &nbsp; Two-storey sauna`}</span>
    <nav aria-label="Explore">
      <a href="?house=workshop">${n(`cube`)}Workshop</a>
      ${e?`<a href="?house=outside">${n(`section`)}Building tour</a>`:``}
      ${`<a href="./engineering/"${e?` aria-current="true"`:``}>${n(`measure`)}Engineering</a>`}
    </nav>
  </header>
  <main>
    ${r}
    <div class="workspace">
      <div class="viewport">
        <canvas id="building" aria-label="${e?`Interactive stove and ventilation study`:`Interactive two-storey sauna model`}"></canvas>
        ${e?``:`<div id="pins"></div>`}
        <div id="orbit-tools">
          ${i(`plus`,`Zoom in`)}${i(`minus`,`Zoom out`)}${i(`fit`,`Reset view`)}${i(`expand`,`Toggle full view`)}
        </div>
        ${a}
        <div id="loading">Preparing the model…</div>
      </div>
      <div class="caption">
        <div aria-live="polite"><h1 id="name"></h1><p id="detail"></p></div>
        <div id="metric"></div>
      </div>
    </div>
  </main>`}function o(e){r(`plus`).onclick=()=>e.zoom(.8),r(`minus`).onclick=()=>e.zoom(1.25),r(`fit`).onclick=()=>e.fit();function t(e){document.body.classList.toggle(`wide`,e),r(`expand`).setAttribute(`aria-pressed`,String(e))}r(`expand`).onclick=()=>t(!document.body.classList.contains(`wide`)),document.addEventListener(`keydown`,n=>{n.key===`Escape`&&t(!1),n.key===`f`&&!n.metaKey&&!n.ctrlKey&&e.fit()})}var s=`<select id="occupancy" aria-label="Fresh-air dial">${e.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``)}</select>`;function c(t,n){let i=r(`occupancy`);return i.value=e.some(e=>e.id===t.get(`fan`))?t.get(`fan`):`full`,i.onchange=n,()=>{i.selectedIndex=(i.selectedIndex+1)%e.length,n()}}export{a as i,o as n,s as r,c as t};