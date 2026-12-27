const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./scene-CRpmpRKj.js","./assembly-C4jb1wpC.js","./star-CXXyCezn.js","./model-DIm4vnd3.js","./lighting-fcMs7jOd.js","./drench-CPsDMDWV.js"])))=>i.map(i=>d[i]);
import{K as e,M as t,N as n,ct as r,k as i,vt as a}from"./star-CXXyCezn.js";import{a as o,i as s,n as c,r as l,t as u}from"./viewer-DVuht5qL.js";import{t as d}from"./preload-helper-DclECHGd.js";var f=e=>document.getElementById(e),p=new URLSearchParams(location.search),m=i(),{curtain:h}=m.d(`stove`).FIREBOX,g={air:`Room air rises through seven posts. Each feeds two ${h.notch.w} × ${h.notch.h} mm outlets. Slits widen from ${h.slot} mm centrally to ${h.endSlot} mm at the ends. Arrows show intended flow. Attachment down the glass remains unverified.`,fan:`Click the knob to change the roof fan setting.`},_=p.get(`view`)===`fan`?`fan`:`air`,v;document.title=`Draught · Engineering · The Sept`,document.body.className=`house`,document.body.innerHTML=`
  ${o(!0)}
  <main>
    <div class="workspace">
      <div class="viewport">
        <canvas id="building" aria-label="Interactive stove and ventilation study"></canvas>
        ${s}
        <div id="draught">
          <label for="occupancy">Fresh-air dial</label>
          ${l}
          <label for="case">Fire and weather</label>
          <select id="case" aria-label="Draught scenario">
            ${r.map(({name:e},t)=>`<option value="${t}">${e}</option>`).join(``)}
          </select>
          <div class="key" id="air-key"><span>Sauna air</span><span>Flue gases</span></div>
          <output id="balance" for="case occupancy"></output>
          <div class="air-links"><button id="air-swap"></button><a href="?house=workshop&focus=silencer">Silencer ↗</a><a href="?house=workshop&focus=supply">Roof duct ↗</a></div>
        </div>
        <div id="loading">Preparing the model…</div>
      </div>
      <div class="caption">
        <div aria-live="polite"><h1 id="name"></h1><p id="detail"></p></div>
        <div id="metric"></div>
      </div>
    </div>
  </main>`;function y(){let i=r[f(`case`).value],o=f(`occupancy`).value,{scenario:s}=i,c=e(m,s,o,i),l=e=>(e>0?`+`:``)+e.toFixed(2)+` Pa`,u=(e,t)=>`<span>${e}</span><b>${t}</b>`;f(`balance`).innerHTML=[u(`Fan target`,t.find(e=>e.id===o).target+` m³/h`),u(`Supply`,c.supply.toFixed(1)+` m³/h`),u(`Sauna`,l(c.pressure)),u(`Normal max`,n.normal+` guests`),u(`Silencer loss`,c.losses.silencer.toFixed(2)+` Pa`),u(`Flex loss`,c.losses.connectors.toFixed(2)+` Pa`),u(`Post target`,s.flow+` m³/h`),u(`Mean flue`,s.flue+` °C`),u(`Stack`,c.stack.toFixed(2)+` Pa`),u(`Required`,c.required.toFixed(2)+` Pa`),`<strong>${l(c.margin)} · ${c.margin<0?`shortfall`:`remaining`}</strong>`].join(``),f(`air-key`).hidden=_!==`air`,f(`air-swap`).textContent=_===`air`?`See dial`:`View stove`,f(`metric`).innerHTML=`<strong>`+Math.round(c.speed*100)+`% fan speed</strong>Model estimate · `+a;let d=s.flue===20;f(`detail`).textContent=g[_]+` `+(i.open?`An open sauna door is approximated by equal pressure inside and out. There is no fan pressure credit or cold thermal draw.`:d?`At equal temperatures the chimney has no thermal draw. The margin relies on room pressure with the door closed. Test for spillage.`:`The model replaces air drawn through the seven posts. Check actual pressures and airflow before firing.`),v?.setFan(o);let p=new URLSearchParams({engineering:`draught`,case:f(`case`).value,fan:o});_===`fan`&&p.set(`view`,`fan`),history.replaceState(null,``,`?`+p)}function b(){f(`name`).textContent=_===`air`?`Combustion air and draught`:`Maintenance room · fresh air`,v?.view(_),y()}var x=u(p,y);f(`case`).value=r[p.get(`case`)]?.scenario?p.get(`case`):`0`,f(`case`).onchange=y,f(`air-swap`).onclick=()=>{_=_===`air`?`fan`:`air`,b()},b(),d(async()=>{let{createHouse:e}=await import(`./scene-CRpmpRKj.js`);return{createHouse:e}},__vite__mapDeps([0,1,2,3,4,5]),import.meta.url).then(({createHouse:e})=>{v=e(f(`building`),m,{turnDial:x}),c(v),b(),f(`loading`).remove()}).catch(e=>{console.error(e),f(`loading`).textContent=`The 3D model could not start. The pressure estimates are still available.`});