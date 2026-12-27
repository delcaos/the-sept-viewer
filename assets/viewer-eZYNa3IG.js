import{N as e,t}from"./star-QDHlHJKM.js";import{t as n}from"./icons-DVpantzu.js";var r=e=>document.getElementById(e);function i(e=!1){return`
  <header>
    <a class="brand" href="./"><img src="${t}" alt="">The Sept</a>
    <span class="location">${e?`Engineering &nbsp; / &nbsp; Draught`:`Building tour &nbsp; / &nbsp; Two-storey sauna`}</span>
    <nav aria-label="Explore">
      <a href="?house=workshop&focus=precast">${n(`layers`)}Precast</a>
      ${e?`<a href="?house=outside">${n(`section`)}Building tour</a>`:``}
      ${`<a href="./engineering/"${e?` aria-current="true"`:``}>${n(`measure`)}Engineering</a>`}
    </nav>
  </header>`}var a=(e,t)=>`<button id="`+e+`" aria-label="`+t+`" title="`+t+`">`+n(e)+`</button>`,o=`<div id="orbit-tools">
  ${a(`plus`,`Zoom in`)}${a(`minus`,`Zoom out`)}${a(`fit`,`Reset view`)}${a(`expand`,`Toggle full view`)}
</div>`;function s(e){r(`plus`).onclick=()=>e.zoom(.8),r(`minus`).onclick=()=>e.zoom(1.25),r(`fit`).onclick=()=>e.fit();function t(e){document.body.classList.toggle(`wide`,e),r(`expand`).setAttribute(`aria-pressed`,String(e))}r(`expand`).onclick=()=>t(!document.body.classList.contains(`wide`)),document.addEventListener(`keydown`,n=>{n.key===`Escape`&&t(!1),n.key===`f`&&!n.metaKey&&!n.ctrlKey&&e.fit()})}var c=`<select id="occupancy" aria-label="Fresh-air dial">${e.map(e=>`<option value="${e.id}">${e.label}</option>`).join(``)}</select>`;function l(t,n){let i=r(`occupancy`);return i.value=e.some(e=>e.id===t.get(`fan`))?t.get(`fan`):`full`,i.onchange=n,()=>{i.selectedIndex=(i.selectedIndex+1)%e.length,n()}}export{i as a,o as i,s as n,c as r,l as t};