import{customerApi as z,getCustSession as E,setCustSession as j,clearCustSession as B}from"../api.js";import{esc as e,icon as c,money as h,badge as D,PAY as P,strip as x,debounce as A,emptyHtml as I,loadingHtml as N,openModal as O,sanitizeHtml as K,textToHtml as Q,deadlineInfo as R,fmtDate as X,formulaText as Z,galleryOf as F,hand as _,COLLECT_DEFAULT as G}from"../ui.js";import{phoneGate as U,sessionBar as L,mountOrders as V}from"./customer.js";async function Y(i,v){const y=()=>Y(i,v),r=E();if(!r){i.innerHTML=`<a class="back" href="#/">${c("back")} Trang ch\u1EE7</a><div id="box"></div>`,U(i.querySelector("#box"),{title:"Nh\u1EADp S\u0110T \u0111\u1EC3 xem \u0111\u1EE3t merch n\xE0y",sub:"Ch\u1EC9 kh\xE1ch \u0111\xE3 \u0111\u1EB7t trong \u0111\u1EE3t n\xE0y m\u1EDBi xem \u0111\u01B0\u1EE3c th\xF4ng tin & danh s\xE1ch thu ti\u1EC1n.",button:"Xem \u0111\u1EE3t",onDone:y});return}i.innerHTML=N();let o;try{o=await z("product",{slug:v,token:r.token}),j({token:o.token||r.token})}catch(t){if(/hết hạn/.test(t.message))return B(),y();i.innerHTML=`<a class="back" href="#/">${c("back")} Trang ch\u1EE7</a>
      <div class="card"><div class="notice peach">\u{1F512} ${e(t.message)}</div>
        <div class="row mt"><a class="btn primary" href="#/">${c("gift")} Xem \u0111\u1EE3t c\u1EE7a t\xF4i</a></div></div>`,i.querySelector(".card").prepend(L(r,y));return}const n=o.product,g=(n.items||[]).filter(t=>t.kind==="qty"),H=(n.items||[]).filter(t=>t.kind==="fee"),d=n.money_suffix,$=F(n),f=n.payment_instruction_html?K(n.payment_instruction_html):n.payment_note?Q(n.payment_note):"",M=o.rows||[];i.innerHTML=`
    <a class="back" href="#/">${c("back")} \u0110\u1EE3t merch c\u1EE7a b\u1EA1n</a>
    <div id="sbar"></div>
    <section class="hero" style="margin-bottom:16px">
      <h1>${e(n.name)}</h1>
      <div class="price-list">
        ${g.map(t=>`<div class="price-item"><div class="pi-name">${c("tag","tag-ic")} ${e(t.name)} <b>${h(t.unit_price,d)}</b>${Number(t.pack_fee)>0?` <span class="small muted">\xB7 g\xF3i ${h(t.pack_fee,d)}</span>`:""}</div>${t.description?`<div class="pi-desc">${e(t.description)}</div>`:""}</div>`).join("")}
        ${H.map(t=>`<div class="price-item fee"><div class="pi-name">\uFF0B ${e(t.name)} <b>${h(t.unit_price,d)}</b> / \u0111\u01A1n</div><div class="pi-desc">${e(t.description||"C\u1ED9ng 1 l\u1EA7n cho m\u1ED7i \u0111\u01A1n c\xF3 mua")}</div></div>`).join("")}
      </div>
      <div class="row mt">
        <button type="button" class="btn primary" id="goMine">${c("package")} \u0110\u01A1n c\u1EE7a t\xF4i trong \u0111\u1EE3t n\xE0y</button>
      </div>
    </section>

    ${$.length?`
    <section class="gallery mb">
      ${$.map((t,s)=>`
        <figure class="g-item"><button type="button" class="g-img" data-zoom="${s}" aria-label="Ph\xF3ng to \u1EA3nh">
          <img src="${e(t.url)}" alt="${e(t.caption||n.name)}" loading="lazy"/></button>
          ${t.caption?`<figcaption>${e(t.caption)}</figcaption>`:""}</figure>`).join("")}
    </section>`:""}

    ${n.collecting?`
    <div class="card mb collect-card">
      <div class="card-title">${_("hourglass")}<h3>\u0110ang gom \u0111\u01A1n \u2013 ch\u01B0a c\u1EA7n chuy\u1EC3n kho\u1EA3n</h3></div>
      <p class="pre" style="margin:0">${e(n.collecting_note||G)}</p>
    </div>`:""}
    ${!n.collecting&&(f||n.payment_qr_url||n.payment_deadline)?`
    <div class="card mb pay-card">
      <div class="card-title">${c("coins")}<h3>H\u01B0\u1EDBng d\u1EABn chuy\u1EC3n kho\u1EA3n</h3></div>
      <div id="dl"></div>
      <div class="pay-grid ${n.payment_qr_url?"":"no-qr"}">
        ${f?`<div class="rich">${f}</div>`:"<div></div>"}
        ${n.payment_qr_url?`<button type="button" class="qr qr-${e(n.payment_qr_size||"m")}" id="qr" aria-label="Ph\xF3ng to m\xE3 QR"><img src="${e(n.payment_qr_url)}" alt="M\xE3 QR / th\xF4ng tin chuy\u1EC3n kho\u1EA3n"/><span class="small muted">B\u1EA5m \u0111\u1EC3 ph\xF3ng to</span></button>`:""}
      </div>
    </div>`:""}

    <section class="card" id="listCard">
      <div class="card-title">${c("list")}<h3>Danh s\xE1ch (thu ti\u1EC1n)</h3></div>
      <div id="listBox"></div>
    </section>
    <div id="mine" class="mt"></div>`,i.querySelector("#goMine").addEventListener("click",()=>i.querySelector("#mine").scrollIntoView({behavior:"smooth",block:"start"})),i.querySelector("#sbar").replaceChildren(L(r,()=>{location.hash="#/"}));const k=(t,s)=>O({title:`${c("image")} ${e(s||n.name)}`,body:`<img class="zoom-img" src="${e(t)}" alt="${e(s||"")}"/>`,wide:!0});i.querySelectorAll("[data-zoom]").forEach(t=>t.addEventListener("click",()=>{const s=$[+t.dataset.zoom];k(s.url,s.caption)})),i.querySelector("#qr")?.addEventListener("click",()=>k(n.payment_qr_url,"Th\xF4ng tin chuy\u1EC3n kho\u1EA3n"));const p=i.querySelector("#dl"),q=(o.orders||[]).filter(t=>t.status!=="cancelled"),w=q.length>0&&q.every(t=>t.payment_status==="paid");if(p&&n.payment_deadline&&w)p.innerHTML=`<div class="deadline big mint">${c("check")}<span>B\u1EA1n \u0111\xE3 chuy\u1EC3n kho\u1EA3n \u0111\u1EE7 cho \u0111\u1EE3t n\xE0y \u2013 c\u1EA3m \u01A1n b\u1EA1n \u{1F49A}</span></div>`;else if(p&&n.payment_deadline){const t=()=>{if(!p.isConnected)return clearInterval(s);const m=R(n.payment_deadline);p.innerHTML=m?`<div class="deadline big ${m.tone}">${c("clock")}<span>H\u1EA1n ch\xF3t chuy\u1EC3n kho\u1EA3n: <b>${e(X(n.payment_deadline))}</b> \xB7 ${e(m.text)}</span></div>`:""},s=setInterval(t,6e4);t()}const u=i.querySelector("#listBox");if(!o.list_enabled||!o.rows)u.innerHTML='<div class="notice cream">\u{1F512} Admin \u0111ang \u1EA9n danh s\xE1ch c\u1EE7a \u0111\u1EE3t n\xE0y \u2013 b\xEAn d\u01B0\u1EDBi l\xE0 \u0111\u01A1n c\u1EE7a b\u1EA1n.</div>';else{u.innerHTML=`
      <div class="toolbar"><div class="input-icon search">${_("search")}<input class="input" id="q" placeholder="T\xECm t\xEAn Zalo"/></div>
        <label class="check small"><input type="checkbox" id="onlyMine"/> Ch\u1EC9 \u0111\u01A1n c\u1EE7a t\xF4i</label></div>
      <p class="swipe-hint">K\xE9o ngang b\u1EA3ng \u0111\u1EC3 xem th\xEAm \u2192</p>
      <div class="table-wrap fit">
        <table class="data list-table">
          <thead><tr>
            <th>NO.</th><th>T\xEAn Zalo</th>
            ${g.map(l=>`<th class="num">${e(l.name)}</th>`).join("")}
            <th class="num">Ti\u1EC1n h\xE0ng</th><th class="num">Ph\xED g\xF3i</th><th class="num">T\u1ED5ng</th><th>Tr\u1EA1ng th\xE1i</th>
          </tr></thead>
          <tbody id="tb"></tbody>
        </table>
      </div>
      <p class="hint">${c("shield")}<span>Danh s\xE1ch kh\xF4ng hi\u1EC7n S\u0110T c\u1EE7a ai. D\xF2ng \u2B50 l\xE0 \u0111\u01A1n c\u1EE7a b\u1EA1n.</span></p>`;const t=u.querySelector("#tb"),s={q:"",mine:!1},m=()=>{const l=x(s.q),S=M.filter(a=>(!s.mine||a.is_mine)&&(!l||x(a.name).includes(l)));t.innerHTML=S.length?S.map(a=>{const b=a.breakdown||{goods:a.total,fee_total:0,fees:[]};return`
        <tr class="${a.is_mine?"mine":""}">
          <td>${a.is_mine?"\u2B50 ":""}${a.no??""}</td>
          <td><b>${e(a.name)}</b></td>
          ${g.map(C=>`<td class="num">${Number(a.q?.[C.code]||0)||""}</td>`).join("")}
          <td class="num">${h(b.goods,d)}</td>
          <td class="num">${b.fee_total?"+"+h(b.fee_total,d):"\u2014"}</td>
          <td class="num" title="${e(Z(b,d,a.total))}"><b>${h(a.total,d)}</b></td>
          <td><div class="badges">${D(P,a.payment_status)}${a.shipped?`<span class="badge mint">${_("truck")} \u0110\xE3 g\u1EEDi</span>`:""}</div>
            ${a.is_mine&&a.payment_status==="partial"&&Number(a.missing_amount)?`<div class="small missing-inline">Thi\u1EBFu ${h(a.missing_amount,d)}</div>`:""}</td>
        </tr>`}).join(""):`<tr><td colspan="${6+g.length}">${I("\u{1F50D}","Kh\xF4ng c\xF3 k\u1EBFt qu\u1EA3")}</td></tr>`};m(),u.querySelector("#q").addEventListener("input",A(l=>{s.q=l.target.value,m()},150)),u.querySelector("#onlyMine").addEventListener("change",l=>{s.mine=l.target.checked,m()})}const T={orders:o.orders||[],token:o.token||r.token,phone:r.phone};T.orders.length&&V(i.querySelector("#mine"),T,{slug:v,mode:"auto",heading:`<h2 class="mb">${c("gift")} \u0110\u01A1n c\u1EE7a b\u1EA1n</h2>`})}export{Y as renderProduct};
