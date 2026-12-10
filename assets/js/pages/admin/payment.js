import{sb as y,must as b,uploadImage as z}from"../../api.js";import{esc as r,icon as i,toast as p,withBusy as q,loadingHtml as k,sanitizeHtml as $,compressImage as L}from"../../ui.js";import{requireAdmin as T,adminBar as w,bindAdminBar as H}from"./common.js";import{richHtml as S,bindRich as M}from"../../lib/rich.js";async function C(c){const g=await T(c);if(!g)return;c.innerHTML=`${w(g,"payment")}<div id="body">${k()}</div>`,H(c);const l=c.querySelector("#body");let s;try{s=await b(y.from("app_settings").select("*").eq("id",1).maybeSingle())||{id:1}}catch(t){l.innerHTML=`<div class="notice peach">${r(t.message)}<br/>\u0110\xE3 ch\u1EA1y migration <code>0005_payment_settings.sql</code> ch\u01B0a?</div>`;return}const a={qr:s.payment_qr_url||null};l.innerHTML=`
    <div class="grid cols-2">
      <section class="card">
        <div class="card-title">${i("coins")}<h2>H\u01B0\u1EDBng d\u1EABn chuy\u1EC3n kho\u1EA3n</h2></div>
        <p class="hint">${i("sparkle")}<span>Nh\u1EADp <b>1 l\u1EA7n</b>, hi\u1EC7n cho <b>t\u1EA5t c\u1EA3</b> c\xE1c \u0111\u1EE3t merch. H\u1EA1n ch\xF3t CK v\u1EABn \u0111\u1EB7t ri\xEAng \u1EDF t\u1EEBng \u0111\u1EE3t (Gi\xE1 & c\u1EA5u h\xECnh).</span></p>
        <div class="field mt">
          ${S("rt",s.payment_instruction_html||s.payment_note||"","Nh\u1EADp h\u01B0\u1EDBng d\u1EABn chuy\u1EC3n kho\u1EA3n\u2026")}
          <span class="small muted">M\u1EB9o: b\xF4i \u0111en \u201Cnh\u1EADp \u0111\xFAng c\xFA ph\xE1p\u201D \u2192 b\u1EA5m <b>B</b> + m\xE0u \u0111\u1ECF + t\xF4 v\xE0ng cho th\u1EADt n\u1ED5i b\u1EADt.</span>
        </div>
        <div class="field mt"><span>\u1EA2nh STK / m\xE3 QR chuy\u1EC3n kho\u1EA3n</span><div class="img-slot" id="qrSlot"></div></div>
        <label class="field mt"><span>C\u1EE1 \u1EA3nh QR ph\xEDa kh\xE1ch</span>
          <select class="input" id="qrSize">
            ${[["s","Nh\u1ECF"],["m","V\u1EEBa"],["l","L\u1EDBn"]].map(([t,n])=>`<option value="${t}" ${(s.payment_qr_size||"m")===t?"selected":""}>${n}</option>`).join("")}
          </select></label>
        <label class="field mt"><span>Link group Zalo chung <span class="muted small">(hi\u1EC7n \u1EDF m\xE0n h\xECnh \u201C\u0110\xE3 g\u1EEDi \u0111\u01A1n\u201D c\u1EE7a form)</span></span>
          <input class="input" id="zalo" type="url" value="${r(s.zalo_group_url||"")}" placeholder="https://zalo.me/g/..."/></label>
        <button class="btn primary mt" id="save">${i("check")} L\u01B0u h\u01B0\u1EDBng d\u1EABn chuy\u1EC3n kho\u1EA3n</button>
      </section>

      <section>
        <h3 class="mb">${i("smile")} Kh\xE1ch s\u1EBD th\u1EA5y</h3>
        <div class="card pay-card">
          <div class="card-title">${i("coins")}<h3>H\u01B0\u1EDBng d\u1EABn chuy\u1EC3n kho\u1EA3n</h3></div>
          <div class="pay-grid stack" id="pv"></div>
        </div>
      </section>
    </div>`;const e=t=>l.querySelector(t),o=e("#rt"),u=()=>{const t=$(o.innerHTML).trim();e("#pv").innerHTML=`${o.innerText.trim()?`<div class="rich">${t}</div>`:'<div class="muted small">Ch\u01B0a c\xF3 n\u1ED9i dung.</div>'}
      ${a.qr?`<div class="qr qr-${r(e("#qrSize").value)}"><img src="${r(a.qr)}" alt="QR"/></div>`:""}`};M(l,"rt",u),e("#qrSize").addEventListener("change",u);const _=()=>new Promise(t=>{const n=document.createElement("input");n.type="file",n.accept="image/png,image/jpeg,image/webp",n.onchange=()=>t(n.files[0]||null),n.click()}),h=()=>{const t=e("#qrSlot");t.innerHTML=a.qr?`<img src="${r(a.qr)}" alt="QR"/><div class="row"><button type="button" class="btn sm" id="qrUp">${i("upload")} \u0110\u1ED5i \u1EA3nh</button><button type="button" class="btn sm danger" id="qrDel">${i("trash")} B\u1ECF</button></div>`:`<button type="button" class="img-add" id="qrUp">${i("upload")}<span>T\u1EA3i \u1EA3nh QR / STK</span></button>`,t.querySelector("#qrUp").addEventListener("click",async n=>{const d=n.currentTarget,m=await _();if(!m)return;const v=await q(d,async()=>{try{return await z(await L(m,{max:1800,quality:.92}),"settings/qr")}catch(f){return p(f.message,"err",5e3),null}});v&&(a.qr=v,h())}),t.querySelector("#qrDel")?.addEventListener("click",()=>{a.qr=null,h()}),u()};h(),e("#save").addEventListener("click",t=>q(t.currentTarget,async()=>{const n=e("#zalo").value.trim();if(n&&!/^https:\/\/(zalo\.me|chat\.zalo\.me)\//.test(n))return p("Link group Zalo ph\u1EA3i b\u1EAFt \u0111\u1EA7u b\u1EB1ng https://zalo.me/","warn",5e3);const d=o.innerText.trim();try{await b(y.from("app_settings").upsert({id:1,payment_instruction_html:d?$(o.innerHTML).trim():null,payment_note:d||null,payment_qr_url:a.qr,payment_qr_size:e("#qrSize").value,zalo_group_url:e("#zalo").value.trim()||null},{onConflict:"id"})),p("\u0110\xE3 l\u01B0u \u2013 \xE1p d\u1EE5ng cho m\u1ECDi \u0111\u1EE3t \u{1F49A}")}catch(m){p(m.message,"err",5e3)}}))}export{C as renderAdminPayment};
