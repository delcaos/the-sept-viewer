const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./scene-Bi8jpyT7.js","./assembly-R_Ow0G6p.js","./star-B_u_D9U9.js","./_viewer-files-CwjFePDj.js","./model-B5Hxx5d4.js","./lighting-CFIT6he8.js","./house-8kxZT2j7.js","./drench-BkgHavgs.js"])))=>i.map(i=>d[i]);
import{A as e,F as t,L as n,Z as r,dt as i}from"./star-B_u_D9U9.js";import{a,i as o,n as s,r as c,t as l}from"./viewer-D6cATsPQ.js";import{t as u}from"./preload-helper-DclECHGd.js";var d=e=>document.getElementById(e),f=new URLSearchParams(location.search),p=e(),{curtain:m}=p.d(`stove`).FIREBOX,h={air:`Room air rises through seven posts. Each feeds two ${m.notch.w} × ${m.notch.h} mm outlets. Slits widen from ${m.slot} mm centrally to ${m.endSlot} mm at the ends. Arrows show intended flow. Attachment down the glass remains unverified.`,fan:`Click the knob to change the roof fan setting.`},g=f.get(`view`)===`fan`?`fan`:`air`,_;document.title=`Draught · Engineering · The Sept`,document.body.className=`house`,document.body.innerHTML=`
  ${a(!0)}
  <main>
    <div class="workspace">
      <div class="viewport">
        <canvas id="building" aria-label="Interactive stove and ventilation study"></canvas>
        ${o}
        <div id="draught">
          <label for="occupancy">Fresh-air dial</label>
          ${c}
          <label for="case">Fire and weather</label>
          <select id="case" aria-label="Draught scenario">
            ${i.map(({name:e},t)=>`<option value="${t}">${e}</option>`).join(``)}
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
  </main>`;function v(){let e=i[d(`case`).value],a=d(`occupancy`).value,{scenario:o}=e,s=r(p,o,a,e),c=e=>(e>0?`+`:``)+e.toFixed(2)+` Pa`,l=(e,t)=>`<span>${e}</span><b>${t}</b>`;d(`balance`).innerHTML=[l(`Fan target`,t.find(e=>e.id===a).target+` m³/h`),l(`Supply`,s.supply.toFixed(1)+` m³/h`),l(`Sauna`,c(s.pressure)),l(`Normal max`,n.normal+` guests`),l(`Silencer loss`,s.losses.silencer.toFixed(2)+` Pa`),l(`Flex loss`,s.losses.connectors.toFixed(2)+` Pa`),l(`Post target`,o.flow+` m³/h`),l(`Mean flue`,o.flue+` °C`),l(`Stack`,s.stack.toFixed(2)+` Pa`),l(`Required`,s.required.toFixed(2)+` Pa`),`<strong>${c(s.margin)} · ${s.margin<0?`shortfall`:`remaining`}</strong>`].join(``),d(`air-key`).hidden=g!==`air`,d(`air-swap`).textContent=g===`air`?`See dial`:`View stove`,d(`metric`).innerHTML=`<strong>`+Math.round(s.speed*100)+`% fan speed</strong>Model estimate`;let u=o.flue===20;d(`detail`).textContent=h[g]+` `+(e.open?`An open sauna door is approximated by equal pressure inside and out. There is no fan pressure credit or cold thermal draw.`:u?`At equal temperatures the chimney has no thermal draw. The margin relies on room pressure with the door closed. Test for spillage.`:`The model replaces air drawn through the seven posts. Check actual pressures and airflow before firing.`),_?.setFan(a);let f=new URLSearchParams({engineering:`draught`,case:d(`case`).value,fan:a});g===`fan`&&f.set(`view`,`fan`),history.replaceState(null,``,`?`+f)}function y(){d(`name`).textContent=g===`air`?`Combustion air and draught`:`Maintenance room · fresh air`,_?.view(g),v()}var b=l(f,v);d(`case`).value=i[f.get(`case`)]?.scenario?f.get(`case`):`0`,d(`case`).onchange=v,d(`air-swap`).onclick=()=>{g=g===`air`?`fan`:`air`,y()},y(),u(async()=>{let{createHouse:e}=await import(`./scene-Bi8jpyT7.js`);return{createHouse:e}},__vite__mapDeps([0,1,2,3,4,5,6,7]),import.meta.url).then(({createHouse:e})=>{_=e(d(`building`),p,{turnDial:b}),s(_),y(),d(`loading`).remove()}).catch(e=>{console.error(e),d(`loading`).textContent=`The 3D model could not start. The pressure estimates are still available.`});