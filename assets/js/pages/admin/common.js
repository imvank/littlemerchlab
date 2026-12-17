import{sb as y,getAdminState as D,signInGoogle as G,signInPassword as z,sendPasswordReset as N,changePassword as A,signOut as L,rpc as C,must as k,MOCK as I,selectAll as O}from"../../api.js";import{esc as l,icon as u,googleLogo as F,loadingHtml as K,openModal as S,toast as h,withBusy as f,options as E,PAY as P,STATUS as B,carrierOptions as M,money as w,codeMessage as U,parseAmount as T,amountInput as j,breakdown as V}from"../../ui.js";async function X(n){n.innerHTML=K("\u0110ang ki\u1EC3m tra quy\u1EC1n\u2026");const a=await D();let t=!1;try{t=sessionStorage.getItem("gm_pw_reset")==="1",sessionStorage.removeItem("gm_pw_reset")}catch{}if(a.session&&t&&H(!0),a.session&&a.isAdmin)return a;n.innerHTML=`
    <div class="login-wrap"><div class="card login-card">
      <div class="em">\u{1F510}</div>
      <h2>Khu v\u1EF1c Admin</h2>
      ${a.session?`<p>T\xE0i kho\u1EA3n <b>${l(a.session.user.email)}</b> ch\u01B0a \u0111\u01B0\u1EE3c c\u1EA5p quy\u1EC1n admin.</p>
           <p class="muted small">Th\xEAm email v\xE0o b\u1EA3ng <code>admins</code> trong Supabase (email ph\u1EA3i \u0111\xE3 x\xE1c nh\u1EADn).</p>
           <button class="btn" id="out">${u("logout")} \u0110\u0103ng xu\u1EA5t</button>`:`<button class="btn ms block" id="gg">${F} \u0110\u0103ng nh\u1EADp b\u1EB1ng Google</button>
           <div class="or"><span>ho\u1EB7c</span></div>
           <form id="pwf" class="login-form" autocomplete="on">
             <label class="field"><span>Email</span>
               <input class="input" type="email" name="email" autocomplete="username" required placeholder="admin@gmail.com"/></label>
             <label class="field"><span>M\u1EADt kh\u1EA9u</span>
               <input class="input" type="password" name="password" autocomplete="current-password" required minlength="6"/></label>
             <button class="btn primary block" type="submit">${u("lock")} \u0110\u0103ng nh\u1EADp</button>
             <button class="link-btn small" type="button" id="forgot">Qu\xEAn m\u1EADt kh\u1EA9u?</button>
           </form>
           ${I?'<p class="small muted">Demo: <b>admin.demo@gmail.com</b> / <b>demo123456</b></p>':""}
           <p class="hint" style="justify-content:center">${u("shield")}<span>Ch\u1EC9 t\xE0i kho\u1EA3n \u0111\u01B0\u1EE3c c\u1EA5p quy\u1EC1n m\u1EDBi v\xE0o \u0111\u01B0\u1EE3c.</span></p>`}
    </div></div>`,n.querySelector("#out")?.addEventListener("click",L),n.querySelector("#gg")?.addEventListener("click",async r=>{await f(r.currentTarget,async()=>{try{await G(location.hash||"#/admin")}catch(e){h(e.message,"err")}})});const s=n.querySelector("#pwf");return s?.addEventListener("submit",r=>{r.preventDefault(),f(s.querySelector("[type=submit]"),async()=>{const e=new FormData(s);try{await z(e.get("email"),e.get("password")),window.dispatchEvent(new HashChangeEvent("hashchange"))}catch(i){h(i.message,"err",5e3)}})}),n.querySelector("#forgot")?.addEventListener("click",r=>f(r.currentTarget,async()=>{const e=s.querySelector("[name=email]").value.trim();if(!e){h("Nh\u1EADp email tr\u01B0\u1EDBc r\u1ED3i b\u1EA5m \u201CQu\xEAn m\u1EADt kh\u1EA9u?\u201D","warn"),s.querySelector("[name=email]").focus();return}try{await N(e),h("N\u1EBFu email c\xF3 t\xE0i kho\u1EA3n, link \u0111\u1EB7t l\u1EA1i m\u1EADt kh\u1EA9u \u0111\xE3 \u0111\u01B0\u1EE3c g\u1EEDi. M\u1EDF link b\u1EB1ng CH\xCDNH tr\xECnh duy\u1EC7t n\xE0y.","ok",7e3)}catch(i){h(i.message,"err",5e3)}})),null}function H(n=!1){const a=S({title:`${u("lock")} ${n?"\u0110\u1EB7t m\u1EADt kh\u1EA9u m\u1EDBi":"\u0110\u1ED5i m\u1EADt kh\u1EA9u"}`,body:`
      <form id="cpf" class="login-form">
        <label class="field"><span>M\u1EADt kh\u1EA9u m\u1EDBi</span>
          <input class="input" type="password" name="p1" autocomplete="new-password" minlength="10" required/></label>
        <label class="field"><span>Nh\u1EADp l\u1EA1i m\u1EADt kh\u1EA9u m\u1EDBi</span>
          <input class="input" type="password" name="p2" autocomplete="new-password" minlength="10" required/></label>
        <p class="hint">${u("shield")}<span>T\u1ED1i thi\u1EC3u 10 k\xFD t\u1EF1, n\xEAn c\xF3 ch\u1EEF hoa, ch\u1EEF th\u01B0\u1EDDng v\xE0 s\u1ED1.</span></p>
        <button class="btn primary block" type="submit">${u("check")} L\u01B0u m\u1EADt kh\u1EA9u</button>
      </form>`}),t=a.el.querySelector("#cpf");t.addEventListener("submit",s=>{s.preventDefault(),f(t.querySelector("[type=submit]"),async()=>{const r=new FormData(t);if(r.get("p1")!==r.get("p2"))return h("Hai m\u1EADt kh\u1EA9u kh\xF4ng gi\u1ED1ng nhau","warn");try{await A(r.get("p1")),h("\u0110\xE3 l\u01B0u m\u1EADt kh\u1EA9u m\u1EDBi \u{1F49A}"),a.close()}catch(e){h(e.message,"err",5e3)}})})}function Y(n,a,t=null){return`
    <div class="admin-sticky">
    <div class="admin-bar">
      <div class="tabs" style="margin:0">
        <button data-go="#/admin" class="${a==="products"?"active":""}">${u("gift")} <span>S\u1EA3n ph\u1EA9m</span></button>
        <button data-go="#/admin/shipments" class="${a==="shipments"?"active":""}">${u("layers")} <span>G\u1ED9p ki\u1EC7n<span class="lbl-long"> & v\u1EADn \u0111\u01A1n</span></span></button>
        <button data-go="#/admin/payment" class="${a==="payment"?"active":""}">${u("coins")} <span>Chuy\u1EC3n kho\u1EA3n</span></button>
      </div>
      <span class="spacer"></span>
      <span class="muted small">${u("user")} ${l(n.session.user.email)}</span>
      ${n.session.user.app_metadata?.provider==="email"?`<button class="btn sm ghost" data-chpw title="\u0110\u1ED5i m\u1EADt kh\u1EA9u">${u("lock")} <span class="lbl-long">\u0110\u1ED5i m\u1EADt kh\u1EA9u</span></button>`:""}
      <button class="btn sm ghost" data-logout title="\u0110\u0103ng xu\u1EA5t">${u("logout")} <span>Tho\xE1t</span></button>
    </div>
    ${t?`<a class="back" href="${t.href}">${u("back")} ${l(t.label)}</a>`:""}
    </div>`}function J(n){n.querySelectorAll("[data-go]").forEach(a=>a.addEventListener("click",()=>{location.hash=a.dataset.go})),n.querySelector("[data-logout]")?.addEventListener("click",L),n.querySelector("[data-chpw]")?.addEventListener("click",()=>H(!1))}function W({order:n,product:a,items:t,onSaved:s}){const r=!n,e=n||{quantities:{},extra:{},payment_status:"unpaid",status:"new",adjustment:0},i=t.filter(o=>o.kind==="qty"),c=Object.entries(e.extra||{}),p=S({title:`${u("edit")} ${r?"Th\xEAm \u0111\u01A1n th\u1EE7 c\xF4ng":`\u0110\u01A1n #${e.no} \u2013 ${l(e.zalo_name||"")}`}`,wide:!0,body:`
      <form id="of">
        <div class="form-grid">
          <label class="field"><span>T\xEAn Zalo</span><input class="input" name="zalo_name" value="${l(e.zalo_name)}"/></label>
          <label class="field"><span>S\u0110T Zalo (d\xF9ng tra c\u1EE9u)</span><input class="input" name="phone_raw" value="${l(e.phone_raw)}"/></label>
          <label class="field"><span>Link Threads/MXH</span><input class="input" name="threads_link" value="${l(e.threads_link)}"/></label>
          <label class="field"><span>Email</span><input class="input" name="email" value="${l(e.email)}"/></label>
          <label class="field"><span>T\xEAn ng\u01B0\u1EDDi nh\u1EADn</span><input class="input" name="receiver_name" value="${l(e.receiver_name)}"/></label>
          <label class="field"><span>S\u0110T ng\u01B0\u1EDDi nh\u1EADn</span><input class="input" name="receiver_phone" value="${l(e.receiver_phone)}"/></label>
        </div>
        <label class="field"><span>\u0110\u1ECBa ch\u1EC9</span><textarea class="input" name="address">${l(e.address)}</textarea></label>
        <label class="field"><span>Ghi ch\xFA c\u1EE7a kh\xE1ch</span><input class="input" name="customer_note" value="${l(e.customer_note)}"/></label>
        <div class="form-grid">
          ${i.map(o=>`<label class="field"><span>SL ${l(o.name)} (${w(o.unit_price,a.money_suffix)})</span><input class="input" type="number" min="0" step="1" name="q:${l(o.code)}" value="${Number(e.quantities?.[o.code]||0)}"/></label>`).join("")}
          <label class="field"><span>Ph\u1EE5 ph\xED/gi\u1EA3m gi\xE1 ri\xEAng (\xB1)</span><input class="input" type="text" inputmode="decimal" name="adjustment" value="${j(Number(e.adjustment||0))}" placeholder="VD: -2,5"/></label>
        </div>
        <div class="form-grid">
          <label class="field"><span>C\xE1ch nh\u1EADn h\xE0ng</span><select class="input" name="delivery">
            <option value="ship" ${e.delivery!=="pickup"?"selected":""}>Th\xF4ng tin ship</option>
            <option value="pickup" ${e.delivery==="pickup"?"selected":""}>GDTT (kh\xF4ng thu ph\u1EE5 ph\xED)</option></select></label>
          <label class="field"><span>Thanh to\xE1n</span><select class="input" name="payment_status">${E(P,e.payment_status)}</select></label>
          <label class="field"><span>Tr\u1EA1ng th\xE1i</span><select class="input" name="status">${E(B,e.status)}</select></label>
          <label class="field"><span>\u0110\u01A1n v\u1ECB v\u1EADn chuy\u1EC3n (\u0111\u01A1n l\u1EBB)</span><select class="input" name="carrier">${M(e.carrier)}</select></label>
          <label class="field"><span>M\xE3 v\u1EADn \u0111\u01A1n (\u0111\u01A1n l\u1EBB)</span><input class="input" name="tracking_code" value="${l(e.tracking_code)}"/></label>
        </div>
        <div class="form-grid missing-fields ${e.payment_status==="partial"?"":"hidden"}">
          <label class="field"><span>\u{1F317} Kh\xE1ch \u0111\xE3 CK (${l(a.money_suffix)})</span><input class="input" type="text" inputmode="decimal" name="paid_amount" value="${e.missing_amount!=null&&e.total!=null?j(Math.max(0,Number(e.total)-Number(e.missing_amount))):""}" placeholder="S\u1ED1 ti\u1EC1n kh\xE1ch \u0111\xE3 chuy\u1EC3n"/>
            <small class="muted" data-miss-hint></small></label>
          <label class="field"><span>Ghi ch\xFA cho kh\xE1ch</span><input class="input" name="missing_note" value="${l(e.missing_note)}" placeholder="VD: thi\u1EBFu ph\xED g\xF3i"/></label>
        </div>
        <label class="field"><span>Ghi ch\xFA admin (kh\xE1ch kh\xF4ng th\u1EA5y)</span><input class="input" name="admin_note" value="${l(e.admin_note)}"/></label>
        <label class="check"><input type="checkbox" name="address_locked" ${e.address_locked?"checked":""}/> Kho\xE1 kh\xF4ng cho kh\xE1ch s\u1EEDa \u0111\u1ECBa ch\u1EC9 \u0111\u01A1n n\xE0y</label>
        ${c.length?`<details class="mt"><summary class="muted">Th\xF4ng tin th\xEAm t\u1EEB form (${c.length})</summary>
          <dl class="kv mt">${c.map(([o,d])=>`<dt>${l(o)}</dt><dd>${l(d)}</dd>`).join("")}</dl></details>`:""}
      </form>`,footer:`<button class="btn" data-close>Hu\u1EF7</button><button class="btn primary" id="save">${u("check")} L\u01B0u</button>`});p.el.querySelector('[name="payment_status"]').addEventListener("change",o=>p.el.querySelector(".missing-fields").classList.toggle("hidden",o.target.value!=="partial"));const g=p.el.querySelector("#of"),_=()=>{const o=new FormData(g),d={};return i.forEach(v=>{d[v.code]=Number(o.get(`q:${v.code}`)||0)}),V(t,d,T(o.get("adjustment")),o.get("delivery")==="pickup").total},$=()=>{const o=String(g.elements.paid_amount.value||"").trim();return o===""?null:Math.max(0,Math.round((_()-T(o))*100)/100)},q=()=>{const o=$(),d=a.money_suffix;p.el.querySelector("[data-miss-hint]").innerHTML=o==null?`T\u1ED5ng \u0111\u01A1n ${w(_(),d)} \u2013 nh\u1EADp s\u1ED1 kh\xE1ch \u0111\xE3 chuy\u1EC3n`:`T\u1ED5ng ${w(_(),d)} \u2192 kh\xE1ch c\xF2n thi\u1EBFu <b>${w(o,d)}</b>${o===0?" (\u0111\u1EE7 r\u1ED3i \u2013 s\u1EBD l\u01B0u l\xE0 \u0110\xE3 CK)":""}`};g.addEventListener("input",q),g.addEventListener("change",q),q(),p.el.querySelector("#save").addEventListener("click",o=>f(o.currentTarget,async()=>{const d=new FormData(p.el.querySelector("#of")),v={...e.quantities||{}};i.forEach(b=>{v[b.code]=Number(d.get(`q:${b.code}`)||0)});const m=b=>String(d.get(b)??"").trim()||null,x={zalo_name:m("zalo_name"),phone_raw:m("phone_raw"),threads_link:m("threads_link"),email:m("email"),receiver_name:m("receiver_name"),receiver_phone:m("receiver_phone"),address:m("address"),customer_note:m("customer_note"),admin_note:m("admin_note"),quantities:v,adjustment:T(d.get("adjustment")),payment_status:d.get("payment_status")==="partial"&&$()===0?"paid":d.get("payment_status"),status:d.get("status"),delivery:d.get("delivery")==="pickup"?"pickup":"ship",carrier:m("carrier"),tracking_code:m("tracking_code"),address_locked:d.get("address_locked")==="on",missing_amount:d.get("payment_status")==="partial"&&$()?$():null,missing_note:d.get("payment_status")==="partial"?m("missing_note"):null};try{r?await k(y.from("orders").insert({...x,product_id:a.id,source_key:`manual-${crypto.randomUUID()}`})):await k(y.from("orders").update(x).eq("id",e.id)),h(r?"\u0110\xE3 th\xEAm \u0111\u01A1n \u{1F331}":"\u0110\xE3 l\u01B0u \u0111\u01A1n \u{1F49A}"),p.close(),s?.()}catch(b){h(b.message,"err",5e3)}}))}function Q({orders:n,onDone:a}){const t=n.find(c=>c.address)||n[0],s=[...new Map(n.filter(c=>c.address).map(c=>[c.address,c])).values()],r=n.filter(c=>c.shipment_id),e=S({title:`${u("layers")} G\u1ED9p ${n.length} \u0111\u01A1n th\xE0nh 1 ki\u1EC7n`,wide:!0,body:`
      <div class="chips mb">${n.map(c=>`<span class="chip">\u{1F4E6} ${l(c.products?.name||"")} #${c.no} \xB7 ${l(c.zalo_name||"")}</span>`).join("")}</div>
      ${r.length?`<p class="badge cream">\u26A0\uFE0F ${r.length} \u0111\u01A1n \u0111ang \u1EDF ki\u1EC7n kh\xE1c s\u1EBD \u0111\u01B0\u1EE3c chuy\u1EC3n sang ki\u1EC7n m\u1EDBi.</p>`:""}
      ${s.length>1?`<label class="field"><span>L\u1EA5y th\xF4ng tin nh\u1EADn t\u1EEB \u0111\u01A1n</span><select class="input" id="pick">
          ${s.map((c,p)=>`<option value="${p}">${l(c.receiver_name||c.zalo_name||"")} \u2013 ${l((c.address||"").slice(0,70))}</option>`).join("")}
        </select></label>`:""}
      <form id="sf">
        <div class="form-grid">
          <label class="field"><span>T\xEAn ng\u01B0\u1EDDi nh\u1EADn</span><input class="input" name="receiver_name" value="${l(t?.receiver_name)}"/></label>
          <label class="field"><span>S\u0110T ng\u01B0\u1EDDi nh\u1EADn</span><input class="input" name="receiver_phone" value="${l(t?.receiver_phone)}"/></label>
        </div>
        <label class="field"><span>\u0110\u1ECBa ch\u1EC9</span><textarea class="input" name="address">${l(t?.address)}</textarea></label>
        <div class="form-grid">
          <label class="field"><span>\u0110\u01A1n v\u1ECB v\u1EADn chuy\u1EC3n</span><select class="input" name="carrier">${M("")}</select></label>
          <label class="field"><span>M\xE3 v\u1EADn \u0111\u01A1n (c\xF3 th\u1EC3 nh\u1EADp sau)</span><input class="input" name="tracking"/></label>
        </div>
        <label class="field"><span>Ghi ch\xFA</span><input class="input" name="note"/></label>
      </form>`,footer:`<button class="btn" data-close>Hu\u1EF7</button><button class="btn primary" id="go">${u("layers")} T\u1EA1o ki\u1EC7n</button>`}),i=e.el.querySelector("#sf");e.el.querySelector("#pick")?.addEventListener("change",c=>{const p=s[+c.target.value];i.receiver_name.value=p.receiver_name||"",i.receiver_phone.value=p.receiver_phone||"",i.address.value=p.address||""}),e.el.querySelector("#go").addEventListener("click",c=>f(c.currentTarget,async()=>{const p=Object.fromEntries(new FormData(i));try{const g=await C("admin_create_shipment",{p_order_ids:n.map(_=>_.id),p_receiver_name:p.receiver_name,p_receiver_phone:p.receiver_phone,p_address:p.address,p_carrier:p.carrier||null,p_tracking:p.tracking||null,p_note:p.note||null});h(`\u0110\xE3 t\u1EA1o ki\u1EC7n ${g.code} \u{1F381}`),e.close(),a?.(g)}catch(g){h(g.message,"err",5e3)}}))}async function ee(n,a=new Map){const t=new Map;n.filter(e=>e.status!=="cancelled"&&e.phone_norm).sort((e,i)=>(e.no??0)-(i.no??0)).forEach(e=>{const i=t.get(e.phone_norm)||{phone:e.phone_norm,name:e.zalo_name,batches:new Set};e.zalo_name&&(i.name=i.name||e.zalo_name),a.has(e.product_id)&&i.batches.add(a.get(e.product_id)),t.set(e.phone_norm,i)});const s=[...t.keys()],r=new Map;for(let e=0;e<s.length;e+=200)(await k(y.from("customer_codes").select("phone_norm,code").in("phone_norm",s.slice(e,e+200)))).forEach(i=>r.set(i.phone_norm,i.code));return[...t.values()].map(e=>{const i=r.get(e.phone)||null;return{name:e.name||"",phone:e.phone,code:i,batches:[...e.batches].join(", "),message:i?U({name:e.name,phone:e.phone,code:i}):""}})}async function ne(){const n=await O("orders","id,product_id,no,zalo_name,phone_raw,phone_norm,receiver_name,receiver_phone,receiver_phone_norm,address,shipment_id,status,quantities,products(name)",t=>t.is("shipment_id",null).is("tracking_code",null).not("status","in","(shipped,delivered,cancelled)")),a=new Map;n.forEach(t=>{const s=t.phone_norm||t.receiver_phone_norm;s&&(a.has(s)||a.set(s,[]),a.get(s).push(t))});for(const[t,s]of a)s.length<2&&a.delete(t);return a}function ae(n,a){if(n.shipment_id||["shipped","cancelled"].includes(n.status))return"";const t=a?.get(n.phone_norm||n.receiver_phone_norm);if(!t||t.length<2)return"";const s=t.filter(e=>e.id!==n.id),r=[...new Set(s.map(e=>e.products?.name).filter(Boolean))].join(", ");return`<button type="button" class="merge-hint" data-merge="${l(n.phone_norm||n.receiver_phone_norm)}" title="G\u1ED9p chung ki\u1EC7n v\u1EDBi \u0111\u01A1n c\xF9ng S\u0110T: ${l(s.map(e=>`${e.products?.name||""} #${e.no}`).join(", "))}">${u("layers")} G\u1ED9p ki\u1EC7n (+${s.length} \u0111\u01A1n)</button>`}function te(n,a,t){n.addEventListener("click",s=>{const r=s.target.closest("[data-merge]");if(!r)return;const e=(typeof a=="function"?a():a).get(r.dataset.merge);e&&Q({orders:e,onDone:t})})}async function se(n,a){const t=String(a??"").trim().replace(/\s/g,"");if(t&&!/^\d+([.,]\d+)?$/.test(t))throw new Error("Ti\u1EC1n ship kh\xF4ng h\u1EE3p l\u1EC7 \u2013 VD: 30 ho\u1EB7c 22,5");const s=t===""?null:Number(t.replace(",","."));return n.shipment_id?await k(y.from("shipments").update({ship_fee:s}).eq("id",n.shipment_id).select("id")):await k(y.from("orders").update({ship_fee:s}).eq("id",n.id).select("id")),s}export{Y as adminBar,J as bindAdminBar,te as bindMergeHints,ee as customerCodeRows,ne as loadMergeGroups,ae as mergeHintHtml,W as openOrderModal,H as openPasswordModal,Q as openShipmentModal,X as requireAdmin,se as saveShipFee};
