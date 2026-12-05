import{sb as w,selectAll as $,must as C}from"../../api.js";import{esc as n,icon as i,money as b,openModal as z,toast as h,withBusy as T,slugify as f,emptyHtml as x,emojiPicker as I,strip as H,debounce as K,galleryOf as j,descText as E,hand as o,coverImg as O}from"../../ui.js";import{requireAdmin as B,adminBar as P,bindAdminBar as R,customerCodeRows as J}from"./common.js";import{exportCustomerCodes as F}from"../../lib/excel.js";async function V(r){const k=await B(r);if(!k)return;const[m,_,L]=await Promise.all([C(w.from("products").select("*, product_items(*)").order("sort").order("created_at",{ascending:!1})),$("orders","id,no,product_id,zalo_name,receiver_name,total,payment_status,status,shipment_id,tracking_code,shipments(code,tracking_code)"),$("form_submissions","product_id",t=>t.eq("status","pending")).catch(()=>[])]),v=t=>L.filter(e=>!t||e.product_id===t).length;m.sort((t,e)=>+!!t.completed_at-+!!e.completed_at);const y=t=>{const e=_.filter(s=>(!t||s.product_id===t)&&s.status!=="cancelled");return{n:e.length,paid:e.filter(s=>s.payment_status==="paid").length,revenue:e.filter(s=>s.payment_status==="paid").reduce((s,a)=>s+Number(a.total),0),expected:e.reduce((s,a)=>s+Number(a.total),0),unshipped:e.filter(s=>!["shipped","delivered"].includes(s.status)).length}},g=y(null);r.innerHTML=`
    ${P(k,"products")}
    <div class="grid kpis mb">
      <div class="kpi"><div class="k-label" title="\u0110\u1EE3t merch">${i("gift")}<span>\u0110\u1EE3t merch</span></div><div class="k-val">${m.length}</div></div>
      <div class="kpi"><div class="k-label" title="T\u1ED5ng \u0111\u01A1n">${i("list")}<span>T\u1ED5ng \u0111\u01A1n</span></div><div class="k-val">${g.n}</div></div>
      <div class="kpi mint"><div class="k-label" title="\u0110\xE3 CK">${o("heart")}<span>\u0110\xE3 CK</span></div><div class="k-val">${g.paid}/${g.n}</div></div>
      <div class="kpi cream"><div class="k-label" title="Ch\u01B0a g\u1EEDi">${o("box")}<span>Ch\u01B0a g\u1EEDi</span></div><div class="k-val">${g.unshipped}</div></div>
      <div class="kpi ${v(null)?"peach":""}"><div class="k-label" title="\u0110\u01A1n form kh\xE1ch g\u1EEDi, ch\u01B0a duy\u1EC7t">${o("hourglass")}<span>Ch\u1EDD duy\u1EC7t</span></div><div class="k-val">${v(null)}</div></div>
    </div>
    <div class="row between mb">
      <h2 style="margin:0">${i("gift")} S\u1EA3n ph\u1EA9m / \u0110\u1EE3t merch</h2>
      <div class="row">
        <div class="input-icon search">${o("search")}<input class="input" id="pq" placeholder="T\xECm \u0111\u1EE3t merch / s\u1EA3n ph\u1EA9m / m\xE3 v\u1EADn \u0111\u01A1n"/></div>
        <button class="btn" id="allCodes" title="M\u1ED7i kh\xE1ch 1 d\xF2ng (g\u1ED9p m\u1ECDi \u0111\u1EE3t): t\xEAn, S\u0110T, m\xE3 tra c\u1EE9u, tin nh\u1EAFn so\u1EA1n s\u1EB5n">${i("lock")} Xu\u1EA5t m\xE3 tra c\u1EE9u (t\u1EA5t c\u1EA3 kh\xE1ch)</button>
        <button class="btn primary" id="new">${i("plus")} T\u1EA1o \u0111\u1EE3t m\u1EDBi</button>
      </div>
    </div>
    <div id="trkHits"></div>
    <div class="grid cols-3" id="list">
      ${m.length?m.map(t=>{const e=y(t.id);return`
        <article class="card product-card ${t.completed_at?"is-done":""}" data-search="${n(H([t.name,t.slug,E(t.description),...(t.product_items||[]).map(s=>s.name)].join(" ")))}">
          <div class="pc-head">
            <div class="product-emoji">${j(t)[0]?O(j(t)[0].url,t.cover_crop):n(t.cover_emoji)}</div>
            <div class="pc-title">
              <h3 class="pc-name" title="${n(t.name)}">${n(t.name)}</h3>
              <div class="pc-meta">
                ${t.is_published?`<span class="badge mint">${o("leaf")} C\xF4ng khai</span>`:`<span class="badge gray">${o("lock")} \u1EA8n</span>`}
                ${t.completed_at?`<span class="badge sky">${o("check")} Ho\xE0n th\xE0nh</span>`:""}
                ${t.collecting?`<span class="badge cream" title="Kh\xE1ch ch\u01B0a th\u1EA5y th\xF4ng tin chuy\u1EC3n kho\u1EA3n">${o("hourglass")} \u0110ang gom</span>`:""}
                ${v(t.id)?`<a class="badge peach" href="#/admin/product/${n(t.form_key||t.slug)}" data-pending="${n(t.form_key||t.slug)}" title="M\u1EDF tab Form \u0111\u1EB7t h\xE0ng \u0111\u1EC3 duy\u1EC7t">${o("hourglass")} ${v(t.id)} ch\u1EDD duy\u1EC7t</a>`:""}
              </div>
            </div>
          </div>
          ${t.description?`<p class="pc-desc">${n(E(t.description))}</p>`:""}
          <div class="chips">
            ${(t.product_items||[]).sort((s,a)=>s.sort-a.sort).map(s=>`<span class="chip price">${s.kind==="fee"?"\uFF0B":i("tag","tag-ic")} ${n(s.name)} <b>${b(s.unit_price,t.money_suffix)}</b></span>`).join("")||'<span class="muted small">Ch\u01B0a c\xF3 gi\xE1</span>'}
          </div>
          <div class="pc-stats">
            <div><span>\u0110\u01A1n</span><b>${e.n}</b></div>
            <div><span>${o("heart")} \u0110\xE3 CK</span><b>${e.paid}</b></div>
            <div><span>\u0110\xE3 thu / d\u1EF1 ki\u1EBFn</span><b>${b(e.revenue,t.money_suffix)}<small> / ${b(e.expected,t.money_suffix)}</small></b></div>
          </div>
          <div class="pc-actions">
            <a class="btn sm primary" href="#/admin/product/${n(t.form_key||t.slug)}">${i("settings")} Qu\u1EA3n l\xFD</a>
            <a class="btn sm" href="#/product/${n(t.form_key||t.slug)}" target="_blank" rel="noopener">${i("external")} Trang kh\xE1ch</a>
          </div>
        </article>`}).join(""):`<div class="card">${x("\u{1F331}","Ch\u01B0a c\xF3 \u0111\u1EE3t n\xE0o","B\u1EA5m \u201CT\u1EA1o \u0111\u1EE3t m\u1EDBi\u201D r\u1ED3i import file (C\xE2u tr\u1EA3 l\u1EDDi).")}</div>`}
    </div>`,R(r),r.querySelectorAll("[data-pending]").forEach(t=>t.addEventListener("click",()=>{try{sessionStorage.setItem("gm_admin_tab",JSON.stringify({slug:t.dataset.pending,tab:"form"}))}catch{}}));const S=t=>String(t||"").replace(/\s/g,"").toUpperCase(),q=new Map(m.map(t=>[t.id,t])),M=t=>{const e=S(t);return e.length<4?[]:_.filter(s=>[s.tracking_code,s.shipments?.tracking_code,s.shipments?.code].some(a=>S(a).includes(e))&&q.has(s.product_id))},N=(t,e)=>{const s=r.querySelector("#trkHits");if(!e.length){s.innerHTML="";return}s.innerHTML=`<div class="card mb"><div class="card-title">${i("truck")}<h3>\u0110\u01A1n kh\u1EDBp m\xE3 v\u1EADn \u0111\u01A1n \u201C${n(t.trim())}\u201D (${e.length})</h3></div>
      <div class="table-wrap fit"><table class="data"><thead><tr><th>\u0110\u1EE3t</th><th>NO.</th><th>Kh\xE1ch</th><th>M\xE3 v\u1EADn \u0111\u01A1n</th><th></th></tr></thead><tbody>
      ${e.slice(0,50).map(a=>{const c=q.get(a.product_id),d=a.shipments?.tracking_code||a.tracking_code;return`<tr>
        <td>${n(c.name)}</td><td>#${a.no}</td><td><b>${n(a.zalo_name)}</b>${a.receiver_name&&a.receiver_name!==a.zalo_name?`<div class="small muted">\u2192 ${n(a.receiver_name)}</div>`:""}</td>
        <td><span class="tracking-code">${n(d||"\u2014")}</span>${a.shipments?` <span class="badge cream">${i("layers")} ${n(a.shipments.code)}</span>`:""}</td>
        <td><a class="btn sm" href="#/admin/product/${n(c.form_key||c.slug)}" data-hit="${n(c.form_key||c.slug)}" data-q="${n(d||a.shipments?.code||"")}">${i("right")} M\u1EDF \u0111\u01A1n</a></td></tr>`}).join("")}
      </tbody></table></div>${e.length>50?`<p class="small muted">Hi\u1EC7n 50/${e.length} \u0111\u01A1n \u2013 g\xF5 th\xEAm k\xFD t\u1EF1 \u0111\u1EC3 l\u1ECDc.</p>`:""}</div>`,s.querySelectorAll("[data-hit]").forEach(a=>a.addEventListener("click",()=>{try{sessionStorage.setItem("gm_admin_tab",JSON.stringify({slug:a.dataset.hit,tab:"orders"})),sessionStorage.setItem("gm_admin_q",JSON.stringify({slug:a.dataset.hit,q:a.dataset.q}))}catch{}}))};r.querySelector("#pq").addEventListener("input",K(t=>{const e=H(t.target.value),s=M(t.target.value),a=new Set(s.map(d=>d.product_id));N(t.target.value,s);let c=0;r.querySelectorAll("#list .product-card").forEach((d,u)=>{const l=!e||d.dataset.search.includes(e)||a.has(m[u]?.id);d.hidden=!l,c+=l}),r.querySelector("#noRes")?.remove(),!c&&m.length&&r.querySelector("#list").insertAdjacentHTML("beforeend",`<div class="card" id="noRes">${x("\u{1F50D}","Kh\xF4ng t\xECm th\u1EA5y \u0111\u1EE3t n\xE0o")}</div>`)},120)),r.querySelector("#allCodes").addEventListener("click",t=>T(t.currentTarget,async()=>{try{const e=await $("orders","no,product_id,zalo_name,phone_norm,status"),s=await J(e,new Map(m.map(a=>[a.id,a.name])));if(!s.length)return h("Ch\u01B0a c\xF3 kh\xE1ch n\xE0o","warn");await F("T\u1EA5t c\u1EA3 kh\xE1ch",s),h(`\u0110\xE3 xu\u1EA5t ${s.length} kh\xE1ch \u2013 file c\xF3 S\u0110T + m\xE3, ch\u1EC9 g\u1EEDi ri\xEAng t\u1EEBng ng\u01B0\u1EDDi nh\xE9 \u{1F512}`,"ok",6e3)}catch(e){h(e.message,"err",5e3)}})),r.querySelector("#new").addEventListener("click",()=>{const t=z({title:`${i("plus")} T\u1EA1o \u0111\u1EE3t merch m\u1EDBi`,body:`
        <form id="pf">
          <label class="field"><span>T\xEAn \u0111\u1EE3t / s\u1EA3n ph\u1EA9m</span><input class="input" name="name" placeholder="VD: MERCH CH\xD4NG GAI" required/></label>
          <label class="field"><span>\u0110\u01B0\u1EDDng d\u1EABn (t\u1EF1 t\u1EA1o t\u1EEB t\xEAn \u2013 s\u1EEDa n\u1EBFu mu\u1ED1n)</span><input class="input" name="slug" placeholder="merch-chong-gai" pattern="[a-z0-9-]{2,60}"/>
            <span class="small muted" id="slugPrev"></span></label>
          <div class="field"><span>Emoji \u0111\u1EA1i di\u1EC7n <span class="muted small">(b\u1EA5m ch\u1ECDn ho\u1EB7c d\xE1n emoji b\u1EA5t k\u1EF3)</span></span><input class="input" name="cover_emoji" value="\u{1F33F}" maxlength="8"/></div>
        </form>`,footer:`<button class="btn" data-close>Hu\u1EF7</button><button class="btn primary" id="ok">${i("check")} T\u1EA1o</button>`}),e=t.el.querySelector("#pf");I(e.cover_emoji);let s=!1;const a=new Set(m.map(u=>u.slug)),c=u=>{let l=u,p=2;for(;a.has(l);)l=`${u}-${p++}`;return l},d=()=>{t.el.querySelector("#slugPrev").textContent=e.slug.value?"Link g\u1EEDi kh\xE1ch (form & trang \u0111\u1EE3t) d\xF9ng m\xE3 ng\u1EABu nhi\xEAn \u2013 t\u1EA1o xong xem \u1EDF tab Form \u0111\u1EB7t h\xE0ng.":""};e.slug.addEventListener("input",()=>{s=!!e.slug.value,d()}),e.name.addEventListener("input",()=>{s||(e.slug.value=c(f(e.name.value).slice(0,60))),d()}),t.el.querySelector("#ok").addEventListener("click",u=>T(u.currentTarget,async()=>{const l=e.name.value.trim(),p=s?f(e.slug.value):c(f(e.slug.value||l).slice(0,60));if(!l||!/^[a-z0-9-]{2,60}$/.test(p))return h("Nh\u1EADp t\xEAn v\xE0 slug h\u1EE3p l\u1EC7 nh\xE9","warn");try{await C(w.from("products").insert({name:l,slug:p,cover_emoji:e.cover_emoji.value||"\u{1F33F}"})),t.close(),location.hash=`#/admin/product/${p}`}catch(A){h(A.message,"err",5e3)}}))})}export{V as renderAdminHome};
