import{sb as f,getAdminState as L,signInGoogle as E,signInPassword as M,sendPasswordReset as j,changePassword as H,signOut as k,rpc as D,must as _,MOCK as G,selectAll as z}from"../../api.js";import{esc as i,icon as p,googleLogo as A,loadingHtml as C,openModal as v,toast as h,withBusy as b,options as w,PAY as N,STATUS as I,carrierOptions as q,money as O,codeMessage as P,parseAmount as S,amountInput as T}from"../../ui.js";async function U(n){n.innerHTML=C("\u0110ang ki\u1EC3m tra quy\u1EC1n\u2026");const a=await L();let t=!1;try{t=sessionStorage.getItem("gm_pw_reset")==="1",sessionStorage.removeItem("gm_pw_reset")}catch{}if(a.session&&t&&x(!0),a.session&&a.isAdmin)return a;n.innerHTML=`
    <div class="login-wrap"><div class="card login-card">
      <div class="em">\u{1F510}</div>
      <h2>Khu v\u1EF1c Admin</h2>
      ${a.session?`<p>T\xE0i kho\u1EA3n <b>${i(a.session.user.email)}</b> ch\u01B0a \u0111\u01B0\u1EE3c c\u1EA5p quy\u1EC1n admin.</p>
           <p class="muted small">Th\xEAm email v\xE0o b\u1EA3ng <code>admins</code> trong Supabase (email ph\u1EA3i \u0111\xE3 x\xE1c nh\u1EADn).</p>
           <button class="btn" id="out">${p("logout")} \u0110\u0103ng xu\u1EA5t</button>`:`<button class="btn ms block" id="gg">${A} \u0110\u0103ng nh\u1EADp b\u1EB1ng Google</button>
           <div class="or"><span>ho\u1EB7c</span></div>
           <form id="pwf" class="login-form" autocomplete="on">
             <label class="field"><span>Email</span>
               <input class="input" type="email" name="email" autocomplete="username" required placeholder="admin@gmail.com"/></label>
             <label class="field"><span>M\u1EADt kh\u1EA9u</span>
               <input class="input" type="password" name="password" autocomplete="current-password" required minlength="6"/></label>
             <button class="btn primary block" type="submit">${p("lock")} \u0110\u0103ng nh\u1EADp</button>
             <button class="link-btn small" type="button" id="forgot">Qu\xEAn m\u1EADt kh\u1EA9u?</button>
           </form>
           ${G?'<p class="small muted">Demo: <b>admin.demo@gmail.com</b> / <b>demo123456</b></p>':""}
           <p class="hint" style="justify-content:center">${p("shield")}<span>Ch\u1EC9 t\xE0i kho\u1EA3n \u0111\u01B0\u1EE3c c\u1EA5p quy\u1EC1n m\u1EDBi v\xE0o \u0111\u01B0\u1EE3c.</span></p>`}
    </div></div>`,n.querySelector("#out")?.addEventListener("click",k),n.querySelector("#gg")?.addEventListener("click",async r=>{await b(r.currentTarget,async()=>{try{await E(location.hash||"#/admin")}catch(e){h(e.message,"err")}})});const s=n.querySelector("#pwf");return s?.addEventListener("submit",r=>{r.preventDefault(),b(s.querySelector("[type=submit]"),async()=>{const e=new FormData(s);try{await M(e.get("email"),e.get("password")),window.dispatchEvent(new HashChangeEvent("hashchange"))}catch(l){h(l.message,"err",5e3)}})}),n.querySelector("#forgot")?.addEventListener("click",r=>b(r.currentTarget,async()=>{const e=s.querySelector("[name=email]").value.trim();if(!e){h("Nh\u1EADp email tr\u01B0\u1EDBc r\u1ED3i b\u1EA5m \u201CQu\xEAn m\u1EADt kh\u1EA9u?\u201D","warn"),s.querySelector("[name=email]").focus();return}try{await j(e),h("N\u1EBFu email c\xF3 t\xE0i kho\u1EA3n, link \u0111\u1EB7t l\u1EA1i m\u1EADt kh\u1EA9u \u0111\xE3 \u0111\u01B0\u1EE3c g\u1EEDi. M\u1EDF link b\u1EB1ng CH\xCDNH tr\xECnh duy\u1EC7t n\xE0y.","ok",7e3)}catch(l){h(l.message,"err",5e3)}})),null}function x(n=!1){const a=v({title:`${p("lock")} ${n?"\u0110\u1EB7t m\u1EADt kh\u1EA9u m\u1EDBi":"\u0110\u1ED5i m\u1EADt kh\u1EA9u"}`,body:`
      <form id="cpf" class="login-form">
        <label class="field"><span>M\u1EADt kh\u1EA9u m\u1EDBi</span>
          <input class="input" type="password" name="p1" autocomplete="new-password" minlength="10" required/></label>
        <label class="field"><span>Nh\u1EADp l\u1EA1i m\u1EADt kh\u1EA9u m\u1EDBi</span>
          <input class="input" type="password" name="p2" autocomplete="new-password" minlength="10" required/></label>
        <p class="hint">${p("shield")}<span>T\u1ED1i thi\u1EC3u 10 k\xFD t\u1EF1, n\xEAn c\xF3 ch\u1EEF hoa, ch\u1EEF th\u01B0\u1EDDng v\xE0 s\u1ED1.</span></p>
        <button class="btn primary block" type="submit">${p("check")} L\u01B0u m\u1EADt kh\u1EA9u</button>
      </form>`}),t=a.el.querySelector("#cpf");t.addEventListener("submit",s=>{s.preventDefault(),b(t.querySelector("[type=submit]"),async()=>{const r=new FormData(t);if(r.get("p1")!==r.get("p2"))return h("Hai m\u1EADt kh\u1EA9u kh\xF4ng gi\u1ED1ng nhau","warn");try{await H(r.get("p1")),h("\u0110\xE3 l\u01B0u m\u1EADt kh\u1EA9u m\u1EDBi \u{1F49A}"),a.close()}catch(e){h(e.message,"err",5e3)}})})}function V(n,a,t=null){return`
    <div class="admin-sticky">
    <div class="admin-bar">
      <div class="tabs" style="margin:0">
        <button data-go="#/admin" class="${a==="products"?"active":""}">${p("gift")} S\u1EA3n ph\u1EA9m</button>
        <button data-go="#/admin/shipments" class="${a==="shipments"?"active":""}">${p("layers")} G\u1ED9p ki\u1EC7n & v\u1EADn \u0111\u01A1n</button>
        <button data-go="#/admin/payment" class="${a==="payment"?"active":""}">${p("coins")} Chuy\u1EC3n kho\u1EA3n</button>
      </div>
      <span class="spacer"></span>
      <span class="muted small">${p("user")} ${i(n.session.user.email)}</span>
      ${n.session.user.app_metadata?.provider==="email"?`<button class="btn sm ghost" data-chpw>${p("lock")} \u0110\u1ED5i m\u1EADt kh\u1EA9u</button>`:""}
      <button class="btn sm ghost" data-logout>${p("logout")} Tho\xE1t</button>
    </div>
    ${t?`<a class="back" href="${t.href}">${p("back")} ${i(t.label)}</a>`:""}
    </div>`}function Q(n){n.querySelectorAll("[data-go]").forEach(a=>a.addEventListener("click",()=>{location.hash=a.dataset.go})),n.querySelector("[data-logout]")?.addEventListener("click",k),n.querySelector("[data-chpw]")?.addEventListener("click",()=>x(!1))}function R({order:n,product:a,items:t,onSaved:s}){const r=!n,e=n||{quantities:{},extra:{},payment_status:"unpaid",status:"new",adjustment:0},l=t.filter(d=>d.kind==="qty"),c=Object.entries(e.extra||{}),o=v({title:`${p("edit")} ${r?"Th\xEAm \u0111\u01A1n th\u1EE7 c\xF4ng":`\u0110\u01A1n #${e.no} \u2013 ${i(e.zalo_name||"")}`}`,wide:!0,body:`
      <form id="of">
        <div class="form-grid">
          <label class="field"><span>T\xEAn Zalo</span><input class="input" name="zalo_name" value="${i(e.zalo_name)}"/></label>
          <label class="field"><span>S\u0110T Zalo (d\xF9ng tra c\u1EE9u)</span><input class="input" name="phone_raw" value="${i(e.phone_raw)}"/></label>
          <label class="field"><span>Link Threads/MXH</span><input class="input" name="threads_link" value="${i(e.threads_link)}"/></label>
          <label class="field"><span>Email</span><input class="input" name="email" value="${i(e.email)}"/></label>
          <label class="field"><span>T\xEAn ng\u01B0\u1EDDi nh\u1EADn</span><input class="input" name="receiver_name" value="${i(e.receiver_name)}"/></label>
          <label class="field"><span>S\u0110T ng\u01B0\u1EDDi nh\u1EADn</span><input class="input" name="receiver_phone" value="${i(e.receiver_phone)}"/></label>
        </div>
        <label class="field"><span>\u0110\u1ECBa ch\u1EC9</span><textarea class="input" name="address">${i(e.address)}</textarea></label>
        <label class="field"><span>Ghi ch\xFA c\u1EE7a kh\xE1ch</span><input class="input" name="customer_note" value="${i(e.customer_note)}"/></label>
        <div class="form-grid">
          ${l.map(d=>`<label class="field"><span>SL ${i(d.name)} (${O(d.unit_price,a.money_suffix)})</span><input class="input" type="number" min="0" step="1" name="q:${i(d.code)}" value="${Number(e.quantities?.[d.code]||0)}"/></label>`).join("")}
          <label class="field"><span>Ph\u1EE5 ph\xED/gi\u1EA3m gi\xE1 ri\xEAng (\xB1)</span><input class="input" type="text" inputmode="decimal" name="adjustment" value="${T(Number(e.adjustment||0))}" placeholder="VD: -2,5"/></label>
        </div>
        <div class="form-grid">
          <label class="field"><span>C\xE1ch nh\u1EADn h\xE0ng</span><select class="input" name="delivery">
            <option value="ship" ${e.delivery!=="pickup"?"selected":""}>Th\xF4ng tin ship</option>
            <option value="pickup" ${e.delivery==="pickup"?"selected":""}>GDTT (kh\xF4ng thu ph\u1EE5 ph\xED)</option></select></label>
          <label class="field"><span>Thanh to\xE1n</span><select class="input" name="payment_status">${w(N,e.payment_status)}</select></label>
          <label class="field"><span>Tr\u1EA1ng th\xE1i</span><select class="input" name="status">${w(I,e.status)}</select></label>
          <label class="field"><span>\u0110\u01A1n v\u1ECB v\u1EADn chuy\u1EC3n (\u0111\u01A1n l\u1EBB)</span><select class="input" name="carrier">${q(e.carrier)}</select></label>
          <label class="field"><span>M\xE3 v\u1EADn \u0111\u01A1n (\u0111\u01A1n l\u1EBB)</span><input class="input" name="tracking_code" value="${i(e.tracking_code)}"/></label>
        </div>
        <div class="form-grid missing-fields ${e.payment_status==="partial"?"":"hidden"}">
          <label class="field"><span>\u{1F317} S\u1ED1 ti\u1EC1n c\xF2n thi\u1EBFu (${i(a.money_suffix)})</span><input class="input" type="text" inputmode="decimal" name="missing_amount" value="${T(e.missing_amount)}"/></label>
          <label class="field"><span>Ghi ch\xFA cho kh\xE1ch</span><input class="input" name="missing_note" value="${i(e.missing_note)}" placeholder="VD: thi\u1EBFu ph\xED g\xF3i"/></label>
        </div>
        <label class="field"><span>Ghi ch\xFA admin (kh\xE1ch kh\xF4ng th\u1EA5y)</span><input class="input" name="admin_note" value="${i(e.admin_note)}"/></label>
        <label class="check"><input type="checkbox" name="address_locked" ${e.address_locked?"checked":""}/> Kho\xE1 kh\xF4ng cho kh\xE1ch s\u1EEDa \u0111\u1ECBa ch\u1EC9 \u0111\u01A1n n\xE0y</label>
        ${c.length?`<details class="mt"><summary class="muted">Th\xF4ng tin th\xEAm t\u1EEB form (${c.length})</summary>
          <dl class="kv mt">${c.map(([d,m])=>`<dt>${i(d)}</dt><dd>${i(m)}</dd>`).join("")}</dl></details>`:""}
      </form>`,footer:`<button class="btn" data-close>Hu\u1EF7</button><button class="btn primary" id="save">${p("check")} L\u01B0u</button>`});o.el.querySelector('[name="payment_status"]').addEventListener("change",d=>o.el.querySelector(".missing-fields").classList.toggle("hidden",d.target.value!=="partial")),o.el.querySelector("#save").addEventListener("click",d=>b(d.currentTarget,async()=>{const m=new FormData(o.el.querySelector("#of")),y={...e.quantities||{}};l.forEach(g=>{y[g.code]=Number(m.get(`q:${g.code}`)||0)});const u=g=>String(m.get(g)??"").trim()||null,$={zalo_name:u("zalo_name"),phone_raw:u("phone_raw"),threads_link:u("threads_link"),email:u("email"),receiver_name:u("receiver_name"),receiver_phone:u("receiver_phone"),address:u("address"),customer_note:u("customer_note"),admin_note:u("admin_note"),quantities:y,adjustment:S(m.get("adjustment")),payment_status:m.get("payment_status"),status:m.get("status"),delivery:m.get("delivery")==="pickup"?"pickup":"ship",carrier:u("carrier"),tracking_code:u("tracking_code"),address_locked:m.get("address_locked")==="on",missing_amount:m.get("payment_status")==="partial"&&m.get("missing_amount")!==""?Math.max(0,S(m.get("missing_amount"))):null,missing_note:m.get("payment_status")==="partial"?u("missing_note"):null};try{r?await _(f.from("orders").insert({...$,product_id:a.id,source_key:`manual-${crypto.randomUUID()}`})):await _(f.from("orders").update($).eq("id",e.id)),h(r?"\u0110\xE3 th\xEAm \u0111\u01A1n \u{1F331}":"\u0110\xE3 l\u01B0u \u0111\u01A1n \u{1F49A}"),o.close(),s?.()}catch(g){h(g.message,"err",5e3)}}))}function F({orders:n,onDone:a}){const t=n.find(c=>c.address)||n[0],s=[...new Map(n.filter(c=>c.address).map(c=>[c.address,c])).values()],r=n.filter(c=>c.shipment_id),e=v({title:`${p("layers")} G\u1ED9p ${n.length} \u0111\u01A1n th\xE0nh 1 ki\u1EC7n`,wide:!0,body:`
      <div class="chips mb">${n.map(c=>`<span class="chip">\u{1F4E6} ${i(c.products?.name||"")} #${c.no} \xB7 ${i(c.zalo_name||"")}</span>`).join("")}</div>
      ${r.length?`<p class="badge cream">\u26A0\uFE0F ${r.length} \u0111\u01A1n \u0111ang \u1EDF ki\u1EC7n kh\xE1c s\u1EBD \u0111\u01B0\u1EE3c chuy\u1EC3n sang ki\u1EC7n m\u1EDBi.</p>`:""}
      ${s.length>1?`<label class="field"><span>L\u1EA5y th\xF4ng tin nh\u1EADn t\u1EEB \u0111\u01A1n</span><select class="input" id="pick">
          ${s.map((c,o)=>`<option value="${o}">${i(c.receiver_name||c.zalo_name||"")} \u2013 ${i((c.address||"").slice(0,70))}</option>`).join("")}
        </select></label>`:""}
      <form id="sf">
        <div class="form-grid">
          <label class="field"><span>T\xEAn ng\u01B0\u1EDDi nh\u1EADn</span><input class="input" name="receiver_name" value="${i(t?.receiver_name)}"/></label>
          <label class="field"><span>S\u0110T ng\u01B0\u1EDDi nh\u1EADn</span><input class="input" name="receiver_phone" value="${i(t?.receiver_phone)}"/></label>
        </div>
        <label class="field"><span>\u0110\u1ECBa ch\u1EC9</span><textarea class="input" name="address">${i(t?.address)}</textarea></label>
        <div class="form-grid">
          <label class="field"><span>\u0110\u01A1n v\u1ECB v\u1EADn chuy\u1EC3n</span><select class="input" name="carrier">${q("")}</select></label>
          <label class="field"><span>M\xE3 v\u1EADn \u0111\u01A1n (c\xF3 th\u1EC3 nh\u1EADp sau)</span><input class="input" name="tracking"/></label>
        </div>
        <label class="field"><span>Ghi ch\xFA</span><input class="input" name="note"/></label>
      </form>`,footer:`<button class="btn" data-close>Hu\u1EF7</button><button class="btn primary" id="go">${p("layers")} T\u1EA1o ki\u1EC7n</button>`}),l=e.el.querySelector("#sf");e.el.querySelector("#pick")?.addEventListener("change",c=>{const o=s[+c.target.value];l.receiver_name.value=o.receiver_name||"",l.receiver_phone.value=o.receiver_phone||"",l.address.value=o.address||""}),e.el.querySelector("#go").addEventListener("click",c=>b(c.currentTarget,async()=>{const o=Object.fromEntries(new FormData(l));try{const d=await D("admin_create_shipment",{p_order_ids:n.map(m=>m.id),p_receiver_name:o.receiver_name,p_receiver_phone:o.receiver_phone,p_address:o.address,p_carrier:o.carrier||null,p_tracking:o.tracking||null,p_note:o.note||null});h(`\u0110\xE3 t\u1EA1o ki\u1EC7n ${d.code} \u{1F381}`),e.close(),a?.(d)}catch(d){h(d.message,"err",5e3)}}))}async function Z(n,a=new Map){const t=new Map;n.filter(e=>e.status!=="cancelled"&&e.phone_norm).sort((e,l)=>(e.no??0)-(l.no??0)).forEach(e=>{const l=t.get(e.phone_norm)||{phone:e.phone_norm,name:e.zalo_name,batches:new Set};e.zalo_name&&(l.name=l.name||e.zalo_name),a.has(e.product_id)&&l.batches.add(a.get(e.product_id)),t.set(e.phone_norm,l)});const s=[...t.keys()],r=new Map;for(let e=0;e<s.length;e+=200)(await _(f.from("customer_codes").select("phone_norm,code").in("phone_norm",s.slice(e,e+200)))).forEach(l=>r.set(l.phone_norm,l.code));return[...t.values()].map(e=>{const l=r.get(e.phone)||null;return{name:e.name||"",phone:e.phone,code:l,batches:[...e.batches].join(", "),message:l?P({name:e.name,phone:e.phone,code:l}):""}})}async function X(){const n=await z("orders","id,product_id,no,zalo_name,phone_raw,phone_norm,receiver_name,receiver_phone,receiver_phone_norm,address,shipment_id,status,quantities,products(name)",t=>t.is("shipment_id",null).not("status","in","(shipped,cancelled)")),a=new Map;n.forEach(t=>{const s=t.phone_norm||t.receiver_phone_norm;s&&(a.has(s)||a.set(s,[]),a.get(s).push(t))});for(const[t,s]of a)s.length<2&&a.delete(t);return a}function Y(n,a){if(n.shipment_id||["shipped","cancelled"].includes(n.status))return"";const t=a?.get(n.phone_norm||n.receiver_phone_norm);if(!t||t.length<2)return"";const s=t.filter(e=>e.id!==n.id),r=[...new Set(s.map(e=>e.products?.name).filter(Boolean))].join(", ");return`<button type="button" class="merge-hint" data-merge="${i(n.phone_norm||n.receiver_phone_norm)}" title="G\u1ED9p chung ki\u1EC7n v\u1EDBi \u0111\u01A1n c\xF9ng S\u0110T: ${i(s.map(e=>`${e.products?.name||""} #${e.no}`).join(", "))}">${p("layers")} G\u1ED9p ki\u1EC7n (+${s.length} \u0111\u01A1n)</button>`}function J(n,a,t){n.addEventListener("click",s=>{const r=s.target.closest("[data-merge]");if(!r)return;const e=(typeof a=="function"?a():a).get(r.dataset.merge);e&&F({orders:e,onDone:t})})}async function W(n,a){const t=String(a??"").trim().replace(/\s/g,"");if(t&&!/^\d+([.,]\d+)?$/.test(t))throw new Error("Ti\u1EC1n ship kh\xF4ng h\u1EE3p l\u1EC7 \u2013 VD: 30 ho\u1EB7c 22,5");const s=t===""?null:Number(t.replace(",","."));return n.shipment_id?await _(f.from("shipments").update({ship_fee:s}).eq("id",n.shipment_id).select("id")):await _(f.from("orders").update({ship_fee:s}).eq("id",n.id).select("id")),s}export{V as adminBar,Q as bindAdminBar,J as bindMergeHints,Z as customerCodeRows,X as loadMergeGroups,Y as mergeHintHtml,R as openOrderModal,x as openPasswordModal,F as openShipmentModal,U as requireAdmin,W as saveShipFee};
