import{sb as T,must as S,selectAll as G}from"../../api.js";import{esc as i,icon as p,toast as y,loadingHtml as Y,emptyHtml as j,badge as D,options as J,SHIP as C,PAY as R,strip as E,debounce as F,confirmDialog as W,carrierOptions as X,fmtDate as Z,shipCopyBtn as ee,hand as g,parseAmount as te,amountInput as se}from"../../ui.js";import{requireAdmin as ae,adminBar as ne,bindAdminBar as ie,openShipmentModal as K}from"./common.js";async function he(k){const H=await ae(k);if(!H)return;k.innerHTML=`${ne(H,"shipments")}<div id="body">${Y()}</div>`,ie(k);const o=k.querySelector("#body");let L=[],b=[],v=[];const a={q:"",product:"",onlyFree:!0,sel:new Set,shipQ:"",shipTab:"open",shipPage:1},M=10,P=n=>["shipped","delivered","returned"].includes(n.status);async function N(){[L,b,v]=await Promise.all([S(T.from("products").select("id,name,slug,product_items(code,name,kind,sort)").order("sort")),G("orders","id,product_id,no,zalo_name,phone_raw,phone_norm,receiver_name,receiver_phone,receiver_phone_norm,address,quantities,status,payment_status,shipment_id,tracking_code",e=>e.neq("status","cancelled").order("product_id").order("no")),G("shipments","*",e=>e.order("created_at",{ascending:!1}))]);const n=new Map(L.map(e=>[e.id,e]));b.forEach(e=>{e.products=n.get(e.product_id)})}const x=n=>(n.products?.product_items||[]).filter(e=>e.kind==="qty"&&Number(n.quantities?.[e.code]||0)>0).sort((e,s)=>e.sort-s.sort).map(e=>`${e.name}\xD7${Number(n.quantities[e.code])}`).join(", "),B=n=>{const e=new Map;return n.forEach(s=>(s.products?.product_items||[]).filter(c=>c.kind==="qty").forEach(c=>{const r=Number(s.quantities?.[c.code]||0);r&&e.set(c.name,(e.get(c.name)||0)+r)})),[...e].map(([s,c])=>`${s} \xD7${c}`).join(" \xB7 ")||"\u2014"};function O(){o.innerHTML=`
      <div>
        <section class="card">
          <div class="card-title">${p("search")}<h2>T\xECm & g\u1ED9p \u0111\u01A1n</h2></div>
          <div class="toolbar">
            <div class="input-icon search">${g("search")}<input class="input" id="q" value="${i(a.q)}" placeholder="T\xEAn, S\u0110T, \u0111\u1ECBa ch\u1EC9, NO.\u2026"/></div>
            <select class="input" id="fp"><option value="">M\u1ECDi \u0111\u1EE3t</option>${L.map(e=>`<option value="${e.id}" ${e.id===a.product?"selected":""}>${i(e.name)}</option>`).join("")}</select>
          </div>
          <div class="toolbar">
            <label class="check small"><input type="checkbox" id="free" ${a.onlyFree?"checked":""}/> Ch\u1EC9 \u0111\u01A1n ch\u01B0a v\xE0o ki\u1EC7n</label>
            <span class="spacer"></span>
            <button class="btn sm" id="suggest">${p("sparkle")} G\u1EE3i \xFD g\u1ED9p theo S\u0110T</button>
            <button class="btn sm primary" id="merge" ${a.sel.size<1?"disabled":""}>${p("layers")} G\u1ED9p ${a.sel.size||""} \u0111\u01A1n</button>
          </div>
          <div class="table-wrap" style="max-height:520px">
            <table class="data pick-table"><colgroup><col style="width:36px"/><col style="width:30%"/><col/><col style="width:22%"/><col style="width:96px"/></colgroup>
              <thead><tr><th></th><th>\u0110\u01A1n</th><th>Kh\xE1ch / Ng\u01B0\u1EDDi nh\u1EADn</th><th>S\u1EA3n ph\u1EA9m</th><th>Thanh to\xE1n</th></tr></thead>
            <tbody id="otb"></tbody></table>
          </div>
          <div id="sug"></div>
        </section>

      </div>

      <section class="mt">
        <div class="row between mb">
          <h2 style="margin:0">${p("layers")} Ki\u1EC7n g\u1EEDi chung (${v.length})</h2>
          <div class="input-icon search-wide">${g("search")}<input class="input" id="sq" value="${i(a.shipQ)}" placeholder="T\xECm ki\u1EC7n, ng\u01B0\u1EDDi nh\u1EADn, m\xE3 v\u1EADn \u0111\u01A1n"/></div>
        </div>
        <div class="row ship-tabs" id="stabs"></div>
        <div class="grid cols-2" id="slist"></div>
        <div class="pager" id="spager"></div>
      </section>`;const n=e=>o.querySelector(e);w(),q(),n("#q").addEventListener("input",F(e=>{a.q=e.target.value,w()},150)),n("#fp").addEventListener("change",e=>{a.product=e.target.value,w()}),n("#free").addEventListener("change",e=>{a.onlyFree=e.target.checked,w()}),n("#sq").addEventListener("input",F(e=>{a.shipQ=e.target.value,a.shipPage=1,q()},150)),n("#otb").addEventListener("change",e=>{if(!e.target.matches("[data-sel]"))return;const s=e.target.closest("tr").dataset.id;e.target.checked?a.sel.add(s):a.sel.delete(s),e.target.closest("tr").classList.toggle("selected",e.target.checked),I()}),n("#merge").addEventListener("click",()=>{K({orders:b.filter(e=>a.sel.has(e.id)),onDone:async()=>{a.sel.clear(),await f()}})}),n("#suggest").addEventListener("click",V)}function I(){const n=o.querySelector("#merge");n.disabled=a.sel.size<1,n.innerHTML=`${p("layers")} G\u1ED9p ${a.sel.size||""} \u0111\u01A1n`}function Q(){const n=E(a.q),e=a.q.replace(/\D/g,"");return b.filter(s=>a.product&&s.product_id!==a.product||a.onlyFree&&s.shipment_id?!1:!n||e.length>=3&&((s.phone_norm||"").includes(e)||(s.receiver_phone_norm||"").includes(e))||e&&String(s.no)===e?!0:[s.zalo_name,s.receiver_name,s.address,s.products?.name,s.tracking_code].some(c=>E(c).includes(n)))}function w(){const n=Q().slice(0,500),e=s=>v.find(c=>c.id===s)?.code;o.querySelector("#otb").innerHTML=n.length?n.map(s=>`
      <tr data-id="${s.id}" class="${a.sel.has(s.id)?"selected":""}">
        <td><input type="checkbox" data-sel ${a.sel.has(s.id)?"checked":""}/></td>
        <td class="pk-order"><b>${i(s.products?.name||"")}</b> <span class="muted">#${s.no}</span>${s.shipment_id?`<div><span class="badge cream">${i(e(s.shipment_id)||"ki\u1EC7n")}</span></div>`:""}</td>
        <td class="pk-cust"><b>${i(s.zalo_name)}</b> \xB7 ${i(s.phone_raw)}<div class="small muted">${s.delivery==="pickup"?"GDTT \xB7 ":""}${i(s.receiver_name)} \u2013 ${i(s.address)}</div></td>
        <td class="small">${i(x(s))}</td>
        <td>${D(R,s.payment_status)}</td>
      </tr>`).join(""):`<tr><td colspan="5">${j("\u{1F50D}","Kh\xF4ng c\xF3 \u0111\u01A1n ph\xF9 h\u1EE3p")}</td></tr>`}function V(){const n=b.filter(r=>!r.shipment_id&&!["shipped","delivered"].includes(r.status)),e=new Map;n.forEach(r=>{const h=r.phone_norm||r.receiver_phone_norm;h&&(e.has(h)||e.set(h,[]),e.get(h).push(r))});const s=[...e.entries()].filter(([,r])=>r.length>1),c=o.querySelector("#sug");c.innerHTML=`<h3 class="mt">${p("sparkle")} G\u1EE3i \xFD (${s.length} nh\xF3m c\xF9ng S\u0110T c\xF3 \u2265 2 \u0111\u01A1n)</h3>`+(s.length?s.map(([r,h],_)=>`
      <div class="card pad-sm mt" style="box-shadow:none">
        <div class="row between"><b class="ship-title">${g("phone")} ${i(r)} \xB7 ${i(h[0].zalo_name||"")}</b><button class="btn sm primary" data-g="${_}">${p("layers")} G\u1ED9p ${h.length} \u0111\u01A1n</button></div>
        <div class="chips mt">${h.map(u=>`<span class="chip">${g("box")} ${i(u.products?.name)} #${u.no}: ${i(x(u))}</span>`).join("")}</div>
      </div>`).join(""):'<p class="muted">Kh\xF4ng c\xF3 nh\xF3m n\xE0o c\u1EA7n g\u1ED9p \u{1F33F}</p>'),c.querySelectorAll("[data-g]").forEach(r=>r.addEventListener("click",()=>{K({orders:s[+r.dataset.g][1],onDone:f})}))}function q(){const n=E(a.shipQ),e=v.filter(t=>!n||[t.code,t.receiver_name,t.receiver_phone,t.address,t.tracking_code,...b.filter(l=>l.shipment_id===t.id).map(l=>l.zalo_name)].some(l=>E(l).includes(n))),s=e.filter(t=>!P(t)).length,c=e.length-s,r=t=>t.ship_fee!=null&&t.ship_fee!=="",h=e.filter(r).length,_=e.filter(t=>a.shipTab==="all"||(a.shipTab==="fee"?r(t):a.shipTab==="open"?!P(t):P(t))),u=Math.max(1,Math.ceil(_.length/M));a.shipPage=Math.min(Math.max(1,a.shipPage),u);const A=_.slice((a.shipPage-1)*M,a.shipPage*M);o.querySelector("#stabs").innerHTML=[["open",`${g("box")} Ch\u01B0a g\u1EEDi (${s})`],["done",`${g("truck")} \u0110\xE3 g\u1EEDi (${c})`],["fee",`\u{1F4B8} C\xF2n ghi ti\u1EC1n ship (${h})`],["all",`T\u1EA5t c\u1EA3 (${e.length})`]].map(([t,l])=>`<button type="button" class="btn sm ${a.shipTab===t?"primary":""}" data-stab="${t}">${l}</button>`).join(""),o.querySelectorAll("[data-stab]").forEach(t=>t.addEventListener("click",()=>{a.shipTab=t.dataset.stab,a.shipPage=1,q()})),o.querySelector("#spager").innerHTML=u>1?`
      <button type="button" class="btn sm" data-sp="-1" ${a.shipPage<=1?"disabled":""}>${p("left")}</button>
      <span class="small">Trang <b>${a.shipPage}</b>/${u} \xB7 ${_.length} ki\u1EC7n</span>
      <button type="button" class="btn sm" data-sp="1" ${a.shipPage>=u?"disabled":""}>${p("right")}</button>`:"",o.querySelectorAll("[data-sp]").forEach(t=>t.addEventListener("click",()=>{a.shipPage+=Number(t.dataset.sp),q(),o.querySelector("#stabs").scrollIntoView({behavior:"smooth",block:"start"})}));const z=o.querySelector("#slist");z.innerHTML=A.length?A.map(t=>{const l=b.filter(d=>d.shipment_id===t.id);return`
      <article class="card ship-card" data-sid="${t.id}">
        <div class="row between">
          <h3 style="margin:0" class="ship-title">${g("box")} ${i(t.code)}</h3>
          ${D(C,t.status)}
        </div>
        <div class="small"><b>${i(t.receiver_name)}</b> \xB7 ${i(t.receiver_phone)}<br/><span class="muted">${i(t.address)}</span></div>
        ${ee(t.receiver_name,t.receiver_phone,t.address)}
        <div class="members">${l.map(d=>`<span class="member">${i(d.products?.name)} #${d.no} \xB7 ${i(d.zalo_name)}<button data-rm="${d.id}" title="G\u1EE1 kh\u1ECFi ki\u1EC7n">${p("x")}</button></span>`).join("")||'<span class="muted small">Ki\u1EC7n tr\u1ED1ng</span>'}</div>
        <div class="small mb ship-title">${g("box")} <b>${i(B(l))}</b></div>
        <div class="form-grid" style="gap:0 8px">
          <label class="field"><span>\u0110\u01A1n v\u1ECB v\u1EADn chuy\u1EC3n</span><select class="input sm" data-f="carrier">${X(t.carrier)}</select></label>
          <label class="field"><span>M\xE3 v\u1EADn \u0111\u01A1n</span><input class="input sm" data-f="tracking_code" value="${i(t.tracking_code)}"/></label>
          <label class="field"><span>Tr\u1EA1ng th\xE1i</span><select class="input sm" data-f="status">${J(C,t.status)}</select></label>
          <label class="field"><span>Ti\u1EC1n ship (c\u1EA3 ki\u1EC7n)</span><input class="input sm" data-f="ship_fee" type="text" inputmode="decimal" value="${se(t.ship_fee)}" placeholder="Tr\u1ED1ng = kh\xF4ng ghi"/></label>
        </div>
        <div class="row">
          ${t.shipped_at?`<span class="muted small">G\u1EEDi: ${Z(t.shipped_at)}</span>`:""}
          <span class="spacer"></span>
          <button class="btn sm danger" data-delship>${p("trash")} Hu\u1EF7 ki\u1EC7n</button>
        </div>
      </article>`}).join(""):`<div class="card">${j("\u{1F4E6}",v.length?"Kh\xF4ng c\xF3 ki\u1EC7n n\xE0o \u1EDF m\u1EE5c n\xE0y":"Ch\u01B0a c\xF3 ki\u1EC7n n\xE0o",v.length?"":"Ch\u1ECDn \u0111\u01A1n \u1EDF tr\xEAn r\u1ED3i b\u1EA5m \u201CG\u1ED9p\u201D.")}</div>`,z.querySelectorAll("[data-sid]").forEach(t=>{const l=t.dataset.sid;t.querySelectorAll("[data-f]").forEach(d=>d.addEventListener("change",async()=>{const $={[d.dataset.f]:d.value.trim()||null};if(d.dataset.f==="ship_fee"){const m=d.value.trim().replace(/\s/g,"");if(m&&!/^\d+([.,]\d+)?$/.test(m)){y("Ti\u1EC1n ship kh\xF4ng h\u1EE3p l\u1EC7 \u2013 VD: 30 ho\u1EB7c 22,5","warn");return}$.ship_fee=m===""?null:te(m)}if(d.dataset.f==="status"&&!$.status)return;const U=v.find(m=>m.id===l);d.dataset.f==="tracking_code"&&$.tracking_code&&["preparing","packed"].includes(U.status)&&($.status="shipped");try{await S(T.from("shipments").update($).eq("id",l)),y("\u0110\xE3 l\u01B0u ki\u1EC7n \u{1F49A}","ok",1500),await f()}catch(m){y(m.message,"err",5e3)}})),t.querySelectorAll("[data-rm]").forEach(d=>d.addEventListener("click",async()=>{try{await S(T.from("orders").update({shipment_id:null}).eq("id",d.dataset.rm)),await f()}catch($){y($.message,"err")}})),t.querySelector("[data-delship]").addEventListener("click",async()=>{if(await W("Hu\u1EF7 ki\u1EC7n n\xE0y? C\xE1c \u0111\u01A1n b\xEAn trong s\u1EBD quay l\u1EA1i tr\u1EA1ng th\xE1i ch\u01B0a g\u1ED9p (kh\xF4ng xo\xE1 \u0111\u01A1n).",{danger:!0,okText:"Hu\u1EF7 ki\u1EC7n"}))try{await S(T.from("shipments").delete().eq("id",l)),y("\u0110\xE3 hu\u1EF7 ki\u1EC7n"),await f()}catch(d){y(d.message,"err")}})})}async function f(){await N(),O()}await f()}export{he as renderAdminShipments};
