import{customerApi as b,MOCK as H,getCustSession as _,setCustSession as T,clearCustSession as S}from"../api.js";import{CONFIG as M}from"../config.js";import{esc as n,icon as d,money as g,badge as k,PAY as j,STATUS as D,SHIP as N,fmtDate as f,toast as $,withBusy as x,emptyHtml as A,loadingHtml as B,carrierName as L,trackingUrl as w,copyText as G,deadlineInfo as I,COLLECT_DEFAULT as K}from"../ui.js";import{isValidPhone as q,prettyPhone as C}from"../lib/phone.js";let y;function P(){return y??=new Promise((e,a)=>{window.__gmTsLoaded=e;const t=document.createElement("script");t.src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=__gmTsLoaded",t.async=!0,t.onerror=()=>{y=null,a(new Error("Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c captcha"))},document.head.appendChild(t)}),y}async function U(e){if(H){e.innerHTML='<label class="check card pad-sm" style="box-shadow:none"><input type="checkbox" id="mockcap"/> T\xF4i kh\xF4ng ph\u1EA3i robot \u{1F916} <span class="small" style="color:var(--muted)">(captcha demo)</span></label>';const c=e.querySelector("#mockcap");return{get:()=>c.checked?"mock-ok":null,reset:()=>{c.checked=!1}}}await P();let a=null;const t=window.turnstile.render(e,{sitekey:M.TURNSTILE_SITE_KEY,language:"vi",theme:"light",callback:c=>{a=c},"expired-callback":()=>{a=null},"error-callback":()=>{a=null}});return{get:()=>a,reset:()=>{a=null;try{window.turnstile.reset(t)}catch{}}}}function F(e,{title:a,sub:t,button:c="Xem \u0111\u01A1n c\u1EE7a t\xF4i",onDone:p}){e.innerHTML=`
    <form class="card gate-card" novalidate>
      <div class="gate-emoji"><img src="assets/img/logo-mark.svg" alt=""/></div>
      <h2>${a}</h2>
      <p class="muted">${t}</p>
      <label class="field"><span>S\u0110T Zalo \u0111\xE3 d\xF9ng khi \u0111\u1EB7t</span>
        <div class="input-icon">${d("phone")}<input class="input" name="phone" inputmode="tel" autocomplete="tel" placeholder="VD: 0912 345 678" maxlength="20" required /></div></label>
      <label class="field"><span>M\xE3 tra c\u1EE9u c\u1EE7a b\u1EA1n</span>
        <div class="input-icon">${d("lock")}<input class="input code-input" name="code" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="VD: AB12-CD34" maxlength="12" required /></div>
        <span class="small muted">M\xE3 hi\u1EC7n ngay khi b\u1EA1n g\u1EEDi form \u0111\u1EB7t h\xE0ng, ho\u1EB7c admin g\u1EEDi qua Zalo. Qu\xEAn m\xE3? Nh\u1EAFn admin nh\xE9.</span></label>
      <div class="captcha"><span class="muted small loading-cap">\u0110ang t\u1EA3i captcha\u2026</span></div>
      <button class="btn primary block" type="submit">${d("search")} ${n(c)}</button>
      <div class="gate-msg"></div>
      <p class="hint">${d("shield")}<span>C\u1EA7n \u0111\xFAng c\u1EA3 S\u0110T v\xE0 m\xE3 tra c\u1EE9u ri\xEAng \u2013 ng\u01B0\u1EDDi kh\xE1c bi\u1EBFt S\u0110T c\u1EE7a b\u1EA1n c\u0169ng kh\xF4ng xem \u0111\u01B0\u1EE3c. S\u0110T kh\xF4ng hi\u1EC3n th\u1ECB cho ng\u01B0\u1EDDi kh\xE1c.</span></p>
    </form>`;const o=e.querySelector("form");o.code.addEventListener("input",()=>{const r=o.code.value.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,8);o.code.value=r.length>4?`${r.slice(0,4)}-${r.slice(4)}`:r});const u=e.querySelector(".captcha");let i=null;U(u).then(r=>{i=r,u.querySelector(".loading-cap")?.remove()}).catch(r=>{u.innerHTML=`<span class="muted small">\u{1F972} ${n(r.message)}</span>`}),o.addEventListener("submit",r=>{r.preventDefault();const h=o.phone.value;if(!q(h))return $("S\u0110T ch\u01B0a \u0111\xFAng \u0111\u1ECBnh d\u1EA1ng (10\u201311 s\u1ED1).","err");const m=o.code.value.trim().toUpperCase();if(m.replace(/[^A-Z0-9]/g,"").length!==8)return $("M\xE3 tra c\u1EE9u g\u1ED3m 8 k\xFD t\u1EF1, d\u1EA1ng ABCD-EFGH.","err");const s=i?.get();if(!s)return $("B\u1EA1n x\xE1c nh\u1EADn captcha gi\xFAp m\xECnh nh\xE9 \u{1F33F}","warn");x(o.querySelector("button[type=submit]"),async()=>{try{const l=await b("session",{phone:h,code:m,captchaToken:s});p(T(l))}catch(l){e.querySelector(".gate-msg").innerHTML=`<div class="notice peach mt">\u{1F512} ${n(l.message)}</div>`}finally{i?.reset()}})})}function O(e,a){const t=document.createElement("div");return t.className="session-bar",t.innerHTML=`<span>${d("phone")} \u0110ang xem b\u1EB1ng S\u0110T <b>${n(C(e.phone||""))}</b></span>
    <button type="button" class="btn sm ghost">${d("logout")} \u0110\u1ED5i S\u0110T</button>`,t.querySelector("button").addEventListener("click",()=>{S(),a?.()}),t}async function V(e,a){const t=_(),c=a?t?.products?.find(p=>p.slug===a):null;E(e,{back:a?`#/product/${a}`:"#/",backLabel:c?c.name:a?"\u0110\u1EE3t merch":"Trang ch\u1EE7",title:`${d("package")} \u0110\u01A1n c\u1EE7a t\xF4i`,sub:`${c?`\u0110\u1EE3t <b>${n(c.name)}</b> \xB7 `:""}Th\xF4ng tin nh\u1EADn h\xE0ng (s\u1EEDa \u0111\u01B0\u1EE3c khi \u0111\u01A1n ch\u01B0a \u0111\xF3ng g\xF3i) v\xE0 m\xE3 v\u1EADn \u0111\u01A1n.`,mode:"auto",slug:a})}const J=e=>V(e,null);function E(e,{back:a,backLabel:t,title:c,sub:p,mode:o,slug:u}){e.innerHTML=`
    <a class="back" href="${a}">${d("back")} ${n(t)}</a>
    <div class="page-head"><h1>${c}</h1><p class="muted">${p}</p></div>
    <div id="sbar"></div>
    <div id="result"></div>`;const i=e.querySelector("#result"),r=()=>E(e,{back:a,backLabel:t,title:c,sub:p,mode:o,slug:u}),h=async s=>{e.querySelector("#sbar").replaceChildren(O(s,r)),i.innerHTML=B();try{const l=await b("lookup",{token:s.token,slug:u});T({token:l.token||s.token}),Z(i,{token:l.token||s.token,orders:l.orders||[],phone:s.phone},{slug:u,mode:o})}catch(l){if(/hết hạn/.test(l.message))return S(),r();i.innerHTML=`<div class="notice peach">\u{1F512} ${n(l.message)}</div>`}},m=_();if(m)return h(m);F(i,{title:"Xem \u0111\u01A1n c\u1EE7a b\u1EA1n",sub:"Nh\u1EADp S\u0110T Zalo b\u1EA1n d\xF9ng khi \u0111\u1EB7t + m\xE3 tra c\u1EE9u c\u1EE7a b\u1EA1n.",button:"Tra c\u1EE9u",onDone:h})}function Z(e,a,{slug:t,mode:c="address",heading:p=""}){o();function o(){if(!a.orders.length){e.innerHTML=`<div class="card">${A("\u{1F50D}","Kh\xF4ng t\xECm th\u1EA5y \u0111\u01A1n n\xE0o",`Ki\u1EC3m tra l\u1EA1i S\u0110T <b>${n(C(a.phone))}</b> \u2013 d\xF9ng \u0111\xFAng s\u1ED1 b\u1EA1n \u0111i\u1EC1n trong form \u0111\u1EB7t h\xE0ng nh\xE9.`)}</div>`;return}e.innerHTML=`${p}<div class="grid">${a.orders.map(i=>z(i,c)).join("")}</div>`,e.querySelectorAll("[data-edit]").forEach(i=>i.addEventListener("click",()=>u(i.dataset.edit))),e.querySelectorAll("[data-copy]").forEach(i=>i.addEventListener("click",()=>G(i.dataset.copy)))}function u(i){const r=a.orders.find(s=>s.id===i),h=e.querySelector(`[data-addr="${i}"]`);h.innerHTML=`
      <h4>${d("edit")} C\u1EADp nh\u1EADt th\xF4ng tin nh\u1EADn h\xE0ng</h4>
      <form data-form>
        <div class="form-grid">
          <label class="field"><span>T\xEAn ng\u01B0\u1EDDi nh\u1EADn</span><input class="input" name="receiver_name" maxlength="100" required value="${n(r.receiver_name)}"/></label>
          <label class="field"><span>S\u0110T ng\u01B0\u1EDDi nh\u1EADn</span><input class="input" name="receiver_phone" inputmode="tel" maxlength="20" required value="${n(r.receiver_phone)}"/></label>
        </div>
        <label class="field"><span>\u0110\u1ECBa ch\u1EC9 (ghi \u0111\u1EE7 s\u1ED1 nh\xE0, \u0111\u01B0\u1EDDng, ph\u01B0\u1EDDng/x\xE3, t\u1EC9nh/th\xE0nh theo \u0111\u1ECBa ch\u1EC9 m\u1EDBi)</span>
          <textarea class="input" name="address" maxlength="500" required>${n(r.address)}</textarea></label>
        <label class="field"><span>Ghi ch\xFA nh\u1EADn h\xE0ng (kh\xF4ng b\u1EAFt bu\u1ED9c)</span>
          <input class="input" name="customer_note" maxlength="500" value="${n(r.customer_note)}" placeholder="VD: g\u1ECDi tr\u01B0\u1EDBc khi giao"/></label>
        <div class="row"><button class="btn primary" type="submit">${d("check")} L\u01B0u</button><button class="btn ghost" type="button" data-cancel>Hu\u1EF7</button></div>
      </form>`,h.querySelector("[data-cancel]").addEventListener("click",o);const m=h.querySelector("[data-form]");m.addEventListener("submit",async s=>{s.preventDefault();const l=Object.fromEntries(new FormData(m));if(l.address.trim().length<10)return $("\u0110\u1ECBa ch\u1EC9 h\u01A1i ng\u1EAFn, ghi \u0111\u1EE7 ph\u01B0\u1EDDng & t\u1EC9nh/th\xE0nh gi\xFAp m\xECnh nh\xE9.","warn");if(!q(l.receiver_phone))return $("S\u0110T ng\u01B0\u1EDDi nh\u1EADn ch\u01B0a \u0111\xFAng.","warn");await x(m.querySelector("button[type=submit]"),async()=>{try{const v=await b("update",{token:a.token,orderId:i,fields:l,slug:t});a.orders=v.orders||a.orders,o(),$("\u0110\xE3 l\u01B0u \u0111\u1ECBa ch\u1EC9 m\u1EDBi \u{1F49A}")}catch(v){$(v.message,"err",5e3)}})})}}function z(e,a){const t=e.money_suffix,c=e.breakdown||null,p=I(e.payment_deadline),o=e.tracking_code?`<div class="row"><span class="tracking-code">${n(e.tracking_code)}</span>
        <button class="icon-btn" data-copy="${n(e.tracking_code)}" title="Sao ch\xE9p">${d("copy")}</button>
        ${w(e.carrier,e.tracking_code)?`<a class="btn sm" target="_blank" rel="noopener" href="${n(w(e.carrier,e.tracking_code))}">${d("external")} Theo d\xF5i ${n(L(e.carrier))}</a>`:e.carrier?`<span class="chip">${n(L(e.carrier))}</span>`:""}
      </div>`:'<p class="muted" style="margin:0">Ch\u01B0a c\xF3 m\xE3 v\u1EADn \u0111\u01A1n \u2013 admin s\u1EBD c\u1EADp nh\u1EADt khi g\u1EEDi h\xE0ng nha \u{1F331}</p>',u=e.shipment?`
    <div class="small mt">
      ${d("layers")} G\u1EEDi chung ki\u1EC7n <b>${n(e.shipment.code)}</b> ${k(N,e.shipment.status)}
      ${e.shipment.shipped_at?`<span class="muted">\xB7 g\u1EEDi ${f(e.shipment.shipped_at,!1)}</span>`:""}
      <div class="chips" style="margin-top:6px">
        ${(e.shipment.members||[]).map(s=>`<span class="chip">${s.is_mine?"\u2B50":"\u{1F4E6}"} ${n(s.product_name)} #${s.no}: ${(s.items||[]).map(l=>`${n(l.name)}\xD7${l.qty}`).join(", ")||"\u2014"}</span>`).join("")}
      </div>
    </div>`:"",i=e.shipment?.ship_fee,r=i!=null&&i!==""?`<div class="item-line mt"><span>\u{1F4B8} Ti\u1EC1n ship (c\u1EA3 ki\u1EC7n ${n(e.shipment.code||"")})</span><b>${g(i,t)}</b></div>`:e.ship_fee!=null&&e.ship_fee!==""?`<div class="item-line mt"><span>\u{1F4B8} Ti\u1EC1n ship</span><b>${g(e.ship_fee,t)}</b></div>`:"",h=`<div class="order-section"><h4>${d("truck")} V\u1EADn chuy\u1EC3n ${k(D,e.status)}</h4>${o}${r}${u}</div>`,m=`
    <div class="order-section" data-addr="${e.id}">
      <h4>${d("pin")} Th\xF4ng tin nh\u1EADn h\xE0ng
        ${e.address_updated_at?`<span class="badge sky">\u270F\uFE0F b\u1EA1n s\u1EEDa l\xFAc ${f(e.address_updated_at)}</span>`:""}</h4>
      <dl class="kv">
        <dt>Ng\u01B0\u1EDDi nh\u1EADn</dt><dd>${n(e.receiver_name)||"\u2014"}</dd>
        <dt>S\u0110T</dt><dd>${n(e.receiver_phone)||"\u2014"}</dd>
        <dt>\u0110\u1ECBa ch\u1EC9</dt><dd>${n(e.address)||"\u2014"}</dd>
        ${e.customer_note?`<dt>Ghi ch\xFA</dt><dd>${n(e.customer_note)}</dd>`:""}
      </dl>
      <div class="row mt">
        ${e.locked?`<span class="badge gray">${d("lock")} \u0110\xE3 kho\xE1 ch\u1EC9nh s\u1EEDa</span><span class="muted small">\u0110\u01A1n \u0111\xE3 \u0111\xF3ng g\xF3i/g\u1EEDi ho\u1EB7c \u0111\xE3 h\u1EBFt h\u1EA1n s\u1EEDa. C\u1EA7n \u0111\u1ED5i g\u1EA5p? Nh\u1EAFn admin nh\xE9.</span>`:`<button class="btn sm primary" data-edit="${e.id}">${d("edit")} S\u1EEDa \u0111\u1ECBa ch\u1EC9</button>`}
      </div>
    </div>`;return`
    <article class="card order-card">
      <div class="order-head">
        <div class="product-emoji">${n(e.cover_emoji||"\u{1F33F}")}</div>
        <div style="flex:1;min-width:0">
          <h3 style="margin:0">${n(e.product_name)} <span class="muted">#${e.no}</span></h3>
          <span class="muted small">${n(e.zalo_name||"")}</span>
        </div>
        ${k(j,e.payment_status)}
      </div>
      <div class="order-section">
        <h4>${d("gift")} S\u1EA3n ph\u1EA9m</h4>
        ${(e.items||[]).map(s=>`<div class="item-line"><span>${n(s.name)} \xD7 <b>${s.qty}</b> <span class="muted small">(${g(s.unit_price,t)})</span></span><span>${g(s.qty*s.unit_price,t)}</span></div>`).join("")||'<span class="muted">\u2014</span>'}
        ${c?`
          <div class="item-line sub"><span>Ti\u1EC1n h\xE0ng</span><span>${g(c.goods,t)}</span></div>
          ${(c.fees||[]).map(s=>`<div class="item-line sub"><span>\uFF0B ${n(s.name)}</span><span>${g(s.amount,t)}</span></div>`).join("")}
          ${Number(c.adjustment)?`<div class="item-line sub"><span>\u0110i\u1EC1u ch\u1EC9nh</span><span>${Number(c.adjustment)>0?"+":""}${g(c.adjustment,t)}</span></div>`:""}`:""}
        <div class="total-line"><span>T\u1ED5ng c\u1ED9ng</span><span>${g(e.total,t)}</span></div>
        ${e.payment_status==="partial"&&Number(e.missing_amount)?`
          <div class="missing-box">\u{1F317} B\u1EA1n c\xF2n thi\u1EBFu <b>${g(e.missing_amount,t)}</b>${e.missing_note?` \u2013 ${n(e.missing_note)}`:""}. Chuy\u1EC3n th\xEAm gi\xFAp m\xECnh nh\xE9!</div>`:""}
        ${e.collecting&&e.payment_status!=="paid"?`<div class="notice cream mt pre">\u23F3 ${n(e.collecting_note||K)}</div>`:""}
        ${e.payment_status!=="paid"&&p?`<div class="deadline ${p.tone}">${d("clock")} H\u1EA1n CK: <b>${n(f(e.payment_deadline))}</b> \xB7 ${n(p.text)}</div>`:""}
      </div>
      ${a==="tracking"||a==="auto"&&(e.tracking_code||["shipped","delivered"].includes(e.status))?h+m:m+h}
    </article>`}export{U as mountCaptcha,Z as mountOrders,z as orderCard,F as phoneGate,V as renderLookup,J as renderTracking,O as sessionBar};
