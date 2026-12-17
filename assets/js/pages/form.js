import{customerApi as V}from"../api.js";import{esc as a,icon as m,money as T,toast as A,withBusy as W,loadingHtml as ee,emptyHtml as te,openModal as G,sanitizeHtml as ae,confirmDialog as ne,copyText as F,downloadCodeCard as I,hand as X}from"../ui.js";import{isValidPhone as O,normPhone as P}from"../lib/phone.js";import{mountCaptcha as ce}from"./customer.js";async function K(s,y){s.innerHTML=ee();let C;try{({form:C}=await V("form",{slug:y}))}catch(e){s.innerHTML=`<div class="card form-card">${te("\u{1F343}","Kh\xF4ng m\u1EDF \u0111\u01B0\u1EE3c form",a(e.message))}</div>`;return}const i=C,b=i.money_suffix||"",u=(i.items||[]).filter(e=>e.kind==="qty"),x=(i.items||[]).filter(e=>e.kind==="fee"),v=i.max_per_order||20,N=u.some(e=>e.image_url)?[]:(i.product_images||[]).filter(e=>e?.url),w=i.questions||[],f=u.filter(e=>e.combo_role==="addon"),_=u.filter(e=>e.combo_role!=="addon"),M=f.length>0&&_.length>0,g=e=>e.map(t=>t.name).join(" / "),R=M?i.combo_rule==="min1"?`\u0110\u01A1n c\xF3 <b>${a(g(_))}</b> th\xEC c\u1EA7n ch\u1ECDn th\xEAm \xEDt nh\u1EA5t 1 <b>${a(g(f))}</b>. S\u1EA3n ph\u1EA9m k\xE8m theo kh\xF4ng b\xE1n ri\xEAng.`:`M\u1ED7i <b>${a(g(_))}</b> c\u1EA7n ch\u1ECDn k\xE8m <b>1 ${a(g(f))}</b> \u2013 m\u1EABu n\xE0o c\u0169ng \u0111\u01B0\u1EE3c. S\u1EA3n ph\u1EA9m k\xE8m theo kh\xF4ng b\xE1n ri\xEAng.`:"",H=e=>{if(!M)return"";const t=_.reduce((r,c)=>r+(e[c.code]||0),0),n=f.reduce((r,c)=>r+(e[c.code]||0),0);return!t&&!n?"":t?i.combo_rule==="min1"?n?"":`B\u1EA1n c\u1EA7n ch\u1ECDn th\xEAm \xEDt nh\u1EA5t 1 ${g(f)} (s\u1EA3n ph\u1EA9m k\xE8m theo b\u1EAFt bu\u1ED9c).`:n===t?"":`M\u1ED7i s\u1EA3n ph\u1EA9m ch\xEDnh c\u1EA7n ch\u1ECDn k\xE8m 1 s\u1EA3n ph\u1EA9m k\xE8m theo: b\u1EA1n \u0111ang ch\u1ECDn ${t} ch\xEDnh v\xE0 ${n} k\xE8m theo${n<t?` \u2013 th\xEAm ${t-n} n\u1EEFa`:` \u2013 b\u1EDBt ${n-t}`}.`:`${g(f)} l\xE0 s\u1EA3n ph\u1EA9m k\xE8m theo, kh\xF4ng b\xE1n ri\xEAng \u2013 b\u1EA1n ch\u1ECDn th\xEAm ${g(_)} nh\xE9.`},B=2+(w.length?1:0),Z=`
    <section class="card form-card form-head">
      <div class="form-bar"></div>
      <h1>${a(i.cover_emoji||"\u{1F33F}")} ${a(i.name)}</h1>
      ${i.intro_html?`<div class="rich form-intro">${ae(i.intro_html)}</div>`:""}
      ${u.length||x.length?`<div class="chips mt">${u.map(e=>`<span class="chip price">${m("tag","tag-ic")} ${a(e.name)} <b>${T(e.unit_price,b)}</b></span>`).join("")}
        ${x.map(e=>`<span class="chip price">\uFF0B ${a(e.name)} <b>${T(e.unit_price,b)}</b>/\u0111\u01A1n</span>`).join("")}</div>`:""}
      <p class="small muted mt"><span class="req">*</span> B\u1EAFt bu\u1ED9c</p>
    </section>
    ${N.length?`<section class="gallery form-gallery">${N.map((e,t)=>`
      <figure class="g-item"><button type="button" class="g-img" data-zoom="${t}" aria-label="Ph\xF3ng to \u1EA3nh"><img src="${a(e.url)}" alt="${a(e.caption||i.name)}" loading="lazy"/></button>
      ${e.caption?`<figcaption>${a(e.caption)}</figcaption>`:""}</figure>`).join("")}</section>`:""}`;if(!i.is_open){s.innerHTML=`<div class="form-wrap">${Z}
      <section class="card form-card form-closed">
        <div class="em">\u{1F512}</div>
        <h2>Form \u0111\xE3 \u0111\xF3ng</h2>
        <p>${i.close_reason==="full"?"\u0110\u1EE3t n\xE0y \u0111\xE3 nh\u1EADn \u0111\u1EE7 s\u1ED1 l\u01B0\u1EE3ng r\u1ED3i. C\u1EA3m \u01A1n b\u1EA1n \u0111\xE3 quan t\xE2m, h\u1EB9n b\u1EA1n \u0111\u1EE3t sau nh\xE9 \u{1F33F}":"Admin \u0111\xE3 t\u1EA1m \u0111\xF3ng form n\xE0y. Theo d\xF5i group \u0111\u1EC3 bi\u1EBFt khi n\xE0o m\u1EDF l\u1EA1i nh\xE9 \u{1F33F}"}</p>
        <a class="btn" href="#/">${m("package")} Xem \u0111\u01A1n \u0111\xE3 \u0111\u1EB7t (nh\u1EADp S\u0110T)</a>
      </section></div>`,Q(s,N,i.name);return}const k=(e,t,{type:n="text",required:r=!0,ph:c="",long:o=!1,hint:l="",mode:d=""}={})=>`
    <div class="card form-card fq" data-f="${e}">
      <label class="fq-label" for="f_${e}">${t}${r?' <span class="req">*</span>':""}</label>
      ${l?`<div class="small muted">${l}</div>`:""}
      ${o?`<textarea class="input" id="f_${e}" name="${e}" rows="3" maxlength="500" placeholder="${a(c)}" ${r?"required":""}></textarea>`:`<input class="input" id="f_${e}" name="${e}" type="${n}" ${d?`inputmode="${d}"`:""} maxlength="${n==="url"?300:100}" placeholder="${a(c)}" ${r?"required":""} autocomplete="off"/>`}
      <div class="fq-err"></div>
    </div>`;s.innerHTML=`
    <div class="form-wrap">
      ${Z}
      <form id="of" novalidate>
        <div class="sec-tag">Ph\u1EA7n 1/${B} \xB7 Th\xF4ng tin \u0111\u1EB7t h\xE0ng</div>
        ${k("zalo_name","T\xEAn Zalo",{ph:"T\xEAn hi\u1EC3n th\u1ECB Zalo c\u1EE7a b\u1EA1n"})}
        ${k("phone","S\u1ED1 \u0111i\u1EC7n tho\u1EA1i (c\xF3 Zalo)",{type:"tel",mode:"tel",ph:"VD: 0912 345 678",hint:"M\u1EDF tin nh\u1EAFn Zalo \u0111\u1EC3 \u0111\u01B0\u1EE3c th\xEAm v\xE0o group nh\xE9."})}
        ${k("email","Email (kh\xF4ng b\u1EAFt bu\u1ED9c)",{type:"email",mode:"email",required:!1,ph:"Nh\u1EADp email c\u1EE7a b\u1EA1n",hint:"\u0110\u1EC3 t\u1EF1 l\u1EA5y l\u1EA1i m\xE3 tra c\u1EE9u khi qu\xEAn. Ch\u1EC9 admin th\u1EA5y."})}
        ${i.ask_threads?k("threads_link","Link Threads",{type:"url",ph:"https://www.threads.net/@..."}):""}
        ${(M?[..._,null,...f]:u).map(e=>e?`
          <div class="card form-card fq ${e.sold_out?"sold":""}" data-f="q_${a(e.code)}">
            <div class="fq-label">S\u1ED1 l\u01B0\u1EE3ng ${a(e.name)}${M&&e.combo_role==="addon"?' <span class="badge cream">K\xE8m theo b\u1EAFt bu\u1ED9c</span>':""}${e.sold_out?' <span class="badge peach">H\u1EBFt</span>':""}</div>
            <div class="small muted">${T(e.unit_price,b)} / c\xE1i${e.description?` \xB7 ${a(e.description)}`:""} \xB7 t\u1ED1i \u0111a <b>${v}</b>/\u0111\u01A1n</div>
            ${e.image_url?`<button type="button" class="fq-img" data-img="${a(e.image_url)}" data-cap="${a(e.name)}" aria-label="Ph\xF3ng to \u1EA3nh ${a(e.name)}"><img src="${a(e.image_url)}" alt="${a(e.name)}" loading="lazy"/></button>`:""}
            ${e.sold_out?'<div class="small muted">M\xF3n n\xE0y \u0111\xE3 \u0111\u1EE7 s\u1ED1 l\u01B0\u1EE3ng \u2013 b\u1EA1n ch\u1ECDn m\u1EABu kh\xE1c nh\xE9.</div>':`<div class="stepper" data-code="${a(e.code)}" data-name="${a(e.name)}">
              <button type="button" class="icon-btn" data-d="-1" aria-label="B\u1EDBt">\u2212</button>
              <input class="input" type="number" inputmode="numeric" min="0" max="${v}" value="0" aria-label="S\u1ED1 l\u01B0\u1EE3ng ${a(e.name)}"/>
              <button type="button" class="icon-btn" data-d="1" aria-label="Th\xEAm">+</button>
            </div>`}
            <div class="fq-err"></div>
          </div>`:`<div class="card form-card combo-hint">\u{1F9E9} <div><b>Ch\u1ECDn s\u1EA3n ph\u1EA9m k\xE8m theo (b\u1EAFt bu\u1ED9c)</b><br/><span>${R}</span></div></div>`).join("")}
        <div class="card form-card sum-card" id="sum"></div>

        <div class="sec-tag">Ph\u1EA7n 2/${B} \xB7 Th\xF4ng tin nh\u1EADn h\xE0ng</div>
        ${k("receiver_name","T\xEAn ng\u01B0\u1EDDi nh\u1EADn")}
        <div class="card form-card fq" data-f="receiver_phone">
          <label class="fq-label" for="f_receiver_phone">S\u1ED1 \u0111i\u1EC7n tho\u1EA1i ng\u01B0\u1EDDi nh\u1EADn <span class="req">*</span></label>
          <input class="input" id="f_receiver_phone" name="receiver_phone" type="tel" inputmode="tel" maxlength="20" placeholder="VD: 0912 345 678" required autocomplete="off"/>
          <label class="check small mt"><input type="checkbox" id="samePhone"/> Gi\u1ED1ng S\u0110T Zalo</label>
          <div class="fq-err"></div>
        </div>
        ${i.pickup_enabled?`
        <div class="card form-card fq" data-f="delivery">
          <div class="fq-label">C\xE1ch nh\u1EADn h\xE0ng <span class="req">*</span></div>
          <label class="deliv-opt"><input type="radio" name="delivery" value="ship" checked/> <span>${X("truck")} Th\xF4ng tin ship</span></label>
          <label class="deliv-opt"><input type="radio" name="delivery" value="pickup"/> <span>${X("home")} ${a(i.pickup_label||"GDTT")}${x.length||u.some(e=>Number(e.pack_fee)>0)?' <small class="muted">(kh\xF4ng thu ph\xED g\xF3i)</small>':""}</span></label>
          <div class="fq-err"></div>
        </div>`:""}
        ${k("address","\u0110\u1ECBa ch\u1EC9 nh\u1EADn h\xE0ng",{long:!0,ph:"S\u1ED1 nh\xE0, \u0111\u01B0\u1EDDng, ph\u01B0\u1EDDng/x\xE3, t\u1EC9nh/th\xE0nh",hint:"GHI \u0110\u1EA6Y \u0110\u1EE6 PH\u01AF\u1EDCNG, T\u1EC8NH/TH\xC0NH theo \u0111\u1ECBa ch\u1EC9 m\u1EDBi."})}

        ${w.length?`<div class="sec-tag">Ph\u1EA7n 3/${B} \xB7 C\xE2u h\u1ECFi th\xEAm</div>
          ${w.map(e=>`
            <div class="card form-card fq" data-q="${a(e.id)}">
              <label class="fq-label" for="q_${a(e.id)}">${a(e.label)}${e.required?' <span class="req">*</span>':""}</label>
              ${e.type==="long"?`<textarea class="input" id="q_${a(e.id)}" rows="3" maxlength="1000"></textarea>`:`<input class="input" id="q_${a(e.id)}" maxlength="300" autocomplete="off"/>`}
              <div class="fq-err"></div>
            </div>`).join("")}`:""}

        <div class="card form-card">
          <div id="cap"></div>
          <button class="btn primary block mt" type="submit">${m("check")} G\u1EEDi \u0111\u01A1n</button>
          <button class="link-btn small" type="button" id="clearForm">Xo\xE1 h\u1EBFt c\xE2u tr\u1EA3 l\u1EDDi</button>
          <p class="hint">${m("shield")}<span>Th\xF4ng tin ch\u1EC9 admin xem \u0111\u1EC3 so\u1EA1n \u0111\u01A1n. \u0110\u01A1n \u0111\u01B0\u1EE3c <b>admin duy\u1EC7t</b> xong b\u1EA1n m\u1EDBi tra c\u1EE9u \u0111\u01B0\u1EE3c b\u1EB1ng S\u0110T.</span></p>
        </div>
      </form>
    </div>`,Q(s,N,i.name);const h=e=>s.querySelector(e),p=h("#of"),$=()=>p?.querySelector('input[name="delivery"]:checked')?.value==="pickup",U=()=>{const e=s.querySelector('[data-f="address"]');e&&(e.hidden=$(),$()&&E(e,""))};p?.addEventListener("change",e=>{e.target.name==="delivery"&&(U(),q())});function E(e,t){const n=e.querySelector(".fq-err");return n&&(n.textContent=t||"",n.classList.toggle("show",!!t)),e.classList.toggle("bad",!!t),!t}s.querySelectorAll("[data-img]").forEach(e=>e.addEventListener("click",()=>G({title:`${m("image")} ${a(e.dataset.cap)}`,body:`<img class="zoom-img" src="${a(e.dataset.img)}" alt=""/>`,wide:!0}))),h("#clearForm").addEventListener("click",async()=>{[...p.querySelectorAll("input:not([type=checkbox]), textarea")].some(t=>t.closest(".stepper")?Number(t.value)>0:t.value.trim())&&!await ne("Xo\xE1 to\xE0n b\u1ED9 th\xF4ng tin b\u1EA1n \u0111\xE3 nh\u1EADp trong form?",{danger:!0,okText:"Xo\xE1 h\u1EBFt",title:"Xo\xE1 c\xE2u tr\u1EA3 l\u1EDDi"})||(p.reset(),p.querySelectorAll(".stepper input").forEach(t=>{t.value=0}),p.querySelectorAll(".fq").forEach(t=>E(t,"")),j?.reset(),q(),window.scrollTo({top:0,behavior:"smooth"}))});let j=null;ce(h("#cap")).then(e=>{j=e}).catch(()=>{h("#cap").innerHTML='<div class="notice peach">Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c captcha, t\u1EA3i l\u1EA1i trang gi\xFAp m\xECnh nh\xE9.</div>'});const L=()=>Object.fromEntries([...s.querySelectorAll(".stepper")].map(e=>[e.dataset.code,Math.max(0,Math.floor(Number(e.querySelector("input").value)||0))])),D=()=>[...s.querySelectorAll(".stepper")].filter(e=>(Number(e.querySelector("input").value)||0)>v).map(e=>({code:e.dataset.code,name:e.dataset.name})),z=e=>{const t=Number(e.querySelector("input").value),n=e.closest(".fq"),r=!Number.isFinite(t)||t<0||!Number.isInteger(t)?"Nh\u1EADp s\u1ED1 nguy\xEAn t\u1EEB 0.":t>v?`${e.dataset.name}: t\u1ED1i \u0111a ${v} / \u0111\u01A1n (b\u1EA1n \u0111ang nh\u1EADp ${t}).`:"";return E(n,r),!r},q=()=>{const e=L(),t=Object.values(e).reduce((d,S)=>d+S,0),n=u.reduce((d,S)=>d+Number(S.unit_price)*(e[S.code]||0),0),r=t>0&&!$()?Math.max(0,...u.filter(d=>(e[d.code]||0)>0).map(d=>Number(d.pack_fee||0))):0,c=t>0&&!$()?x.reduce((d,S)=>d+Number(S.unit_price),0):0,o=r+c,l=[r?"ph\xED g\xF3i":"",...c?x.map(d=>d.name):[]].filter(Boolean);h("#sum").innerHTML=t?`<div class="row between"><span>T\u1EA1m t\xEDnh <b>${t}</b> s\u1EA3n ph\u1EA9m</span><b class="big">${T(n+o,b)}</b></div>
         ${o?`<div class="small muted">Ti\u1EC1n h\xE0ng ${T(n,b)} + ${a(l.join(", "))} ${T(o,b)}</div>`:""}
         ${D().length?`<div class="fq-err show">V\u01B0\u1EE3t gi\u1EDBi h\u1EA1n: ${D().map(d=>`${a(d.name)} (t\u1ED1i \u0111a ${v})`).join(", ")}</div>`:""}
         ${H(e)?`<div class="fq-err show">\u{1F9E9} ${a(H(e))}</div>`:""}`:'<span class="muted">Ch\u1ECDn s\u1ED1 l\u01B0\u1EE3ng \u1EDF tr\xEAn \u0111\u1EC3 xem t\u1EA1m t\xEDnh.</span>'};s.querySelectorAll(".stepper").forEach(e=>{const t=e.querySelector("input");e.addEventListener("click",n=>{const r=n.target.closest("[data-d]");if(!r)return;const c=Math.max(0,(Number(t.value)||0)+Number(r.dataset.d));if(c>v){t.value=v,z(e),E(e.closest(".fq"),`${e.dataset.name}: t\u1ED1i \u0111a ${v} / \u0111\u01A1n.`),q();return}t.value=c,z(e),q()}),t.addEventListener("input",()=>{z(e),q()})}),q(),h("#samePhone").addEventListener("change",e=>{e.target.checked&&(h("#f_receiver_phone").value=h("#f_phone").value)}),h("#f_phone").addEventListener("input",()=>{h("#samePhone").checked&&(h("#f_receiver_phone").value=h("#f_phone").value)});const Y=()=>{let e=null;const t=(o,l)=>{!E(o,l)&&!e&&(e=o)},n=o=>(p.elements[o]?.value||"").trim();t(s.querySelector('[data-f="zalo_name"]'),n("zalo_name")?"":"B\u1EA1n ch\u01B0a nh\u1EADp T\xEAn Zalo."),t(s.querySelector('[data-f="phone"]'),O(n("phone"))?"":"S\u0110T ch\u01B0a \u0111\xFAng (10 s\u1ED1, b\u1EAFt \u0111\u1EA7u b\u1EB1ng 0)."),t(s.querySelector('[data-f="email"]'),!n("email")||/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(n("email"))?"":"Email ch\u01B0a \u0111\xFAng \u0111\u1ECBnh d\u1EA1ng (VD: ban@gmail.com) \u2013 ho\u1EB7c \u0111\u1EC3 tr\u1ED1ng."),i.ask_threads&&t(s.querySelector('[data-f="threads_link"]'),n("threads_link")?"":"B\u1EA1n ch\u01B0a nh\u1EADp link Threads.");const r=Object.values(L()).reduce((o,l)=>o+l,0);s.querySelectorAll(".stepper").forEach(o=>{!z(o)&&!e&&(e=o.closest(".fq"))});const c=s.querySelector('[data-f^="q_"]');if(c&&r===0)t(c,"Ch\u1ECDn \xEDt nh\u1EA5t 1 s\u1EA3n ph\u1EA9m.");else if(H(L())){const o=h("#sum");e||(e=o),A(H(L()),"warn",6e3)}return t(s.querySelector('[data-f="receiver_name"]'),n("receiver_name")?"":"B\u1EA1n ch\u01B0a nh\u1EADp t\xEAn ng\u01B0\u1EDDi nh\u1EADn."),t(s.querySelector('[data-f="receiver_phone"]'),O(n("receiver_phone"))?"":"S\u0110T ng\u01B0\u1EDDi nh\u1EADn ch\u01B0a \u0111\xFAng."),t(s.querySelector('[data-f="address"]'),$()||n("address").length>=10?"":"Ghi \u0111\u1EA7y \u0111\u1EE7 s\u1ED1 nh\xE0, ph\u01B0\u1EDDng, t\u1EC9nh/th\xE0nh nh\xE9."),w.forEach(o=>{const l=s.querySelector(`[data-q="${CSS.escape(o.id)}"]`);t(l,o.required&&!l.querySelector("input,textarea").value.trim()?"C\xE2u n\xE0y b\u1EAFt bu\u1ED9c.":"")}),e&&e.scrollIntoView({behavior:"smooth",block:"center"}),!e};p.addEventListener("submit",e=>{if(e.preventDefault(),!Y())return;const t=j?.get();if(!t)return A("B\u1EA1n tick captcha gi\xFAp m\xECnh nh\xE9 \u{1F916}","warn");const n=c=>(p.elements[c]?.value||"").trim(),r={zalo_name:n("zalo_name"),phone:n("phone"),email:n("email").toLowerCase(),threads_link:n("threads_link"),receiver_name:n("receiver_name"),receiver_phone:n("receiver_phone"),address:$()?"":n("address"),delivery:$()?"pickup":"ship",quantities:L(),answers:Object.fromEntries(w.map(c=>[c.id,s.querySelector(`[data-q="${CSS.escape(c.id)}"] input, [data-q="${CSS.escape(c.id)}"] textarea`).value.trim()]))};W(p.querySelector("[type=submit]"),async()=>{try{const c=await V("submit",{slug:y,captchaToken:t,fields:r});J(r,c)}catch(c){if(j?.reset(),c.closed||/đã đóng/.test(c.message))return A(c.message,"warn",7e3),K(s,y);A(c.message,"err",6e3)}})});const J=(e,t={})=>{const n=e.quantities,r=t.access_code?`<div class="code-card mt">
          <div class="small"><b>\u{1F511} M\xC3 TRA C\u1EE8U C\u1EE6A B\u1EA0N</b> \u2013 ch\u1EC9 hi\u1EC7n <b>1 l\u1EA7n</b>, ch\u1EE5p m\xE0n h\xECnh ho\u1EB7c l\u01B0u l\u1EA1i ngay nh\xE9!</div>
          <div class="code-big">${a(t.access_code)}</div>
          <div class="row" style="justify-content:center">
            <button type="button" class="btn sm" data-copy-code="${a(t.access_code)}">${m("copy")} Sao ch\xE9p m\xE3</button>
            <button type="button" class="btn sm primary" data-dl-code>${m("download")} T\u1EA3i \u1EA3nh m\xE3 v\u1EC1 m\xE1y</button>
          </div>
          <div class="small muted mt-xs">Tra c\u1EE9u \u0111\u01A1n c\u1EA7n nh\u1EADp S\u0110T <b>${a(P(e.phone))}</b> + m\xE3 n\xE0y. Ng\u01B0\u1EDDi kh\xE1c bi\u1EBFt S\u0110T c\u1EE7a b\u1EA1n c\u0169ng kh\xF4ng xem \u0111\u01B0\u1EE3c.</div>
        </div>`:'<div class="notice cream mt">\u{1F511} S\u0110T n\xE0y \u0111\xE3 c\xF3 <b>m\xE3 tra c\u1EE9u</b> t\u1EEB \u0111\u01A1n tr\u01B0\u1EDBc \u2013 d\xF9ng l\u1EA1i m\xE3 c\u0169 \u0111\u1EC3 tra c\u1EE9u nh\xE9. Qu\xEAn m\xE3 th\xEC nh\u1EAFn admin qua Zalo.</div>';if(s.innerHTML=`<div class="form-wrap">
      <section class="card form-card form-head"><div class="form-bar"></div>
        <h1>\u{1F389} \u0110\xE3 g\u1EEDi \u0111\u01A1n!</h1>
        <p class="thanks">C\u1EA3m \u01A1n <b>${a(e.zalo_name)}</b> \u{1F49A}</p>
        <p>Admin s\u1EBD ki\u1EC3m tra v\xE0 duy\u1EC7t \u0111\u01A1n.</p>
        ${i.group_url?`<div class="notice mint zalo-box">\u{1F4AC} <div>\u0110\xE2y l\xE0 <b>group gom chung c\u1EE7a Little Merch Lab</b> \u2013 tham gia ngay \u0111\u1EC3 \u0111\u01B0\u1EE3c th\xF4ng b\xE1o khi Admin \u0111\xE3 duy\u1EC7t xong.
          <div class="mt-xs"><a class="btn sm primary" href="${a(i.group_url)}" target="_blank" rel="noopener">${m("external")} Tham gia group Zalo</a></div></div></div>`:""}
        <p>Sau khi \u0111\u01B0\u1EE3c duy\u1EC7t, b\u1EA1n v\xE0o <a href="#/">trang ch\u1EE7</a> nh\u1EADp S\u0110T <b>${a(P(e.phone))}</b> + m\xE3 tra c\u1EE9u \u0111\u1EC3 xem danh s\xE1ch thu ti\u1EC1n &amp; \u0111\u01A1n c\u1EE7a m\xECnh.</p>
        ${r}
        <div class="card pad-sm mt">
          ${u.filter(c=>n[c.code]).map(c=>`<div>${m("tag","tag-ic")} ${a(c.name)} \xD7 <b>${n[c.code]}</b></div>`).join("")}
          <div class="small muted mt">${e.delivery==="pickup"?`Nh\u1EADn h\xE0ng: <b>${a(i.pickup_label||"GDTT")}</b> \xB7 ${a(e.receiver_name)} \xB7 ${a(e.receiver_phone)}`:`Giao t\u1EDBi: ${a(e.receiver_name)} \xB7 ${a(e.receiver_phone)}<br/>${a(e.address)}`}</div>
        </div>
        <div class="row mt"><button class="btn" id="again">${m("plus")} G\u1EEDi th\xEAm 1 \u0111\u01A1n kh\xE1c</button>
          <a class="btn primary" href="#/">${m("home")} Trang ch\u1EE7</a></div>
      </section></div>`,s.querySelector("#again").addEventListener("click",()=>K(s,y)),s.querySelector("[data-copy-code]")?.addEventListener("click",c=>F(c.currentTarget.dataset.copyCode)),s.querySelector("[data-dl-code]")?.addEventListener("click",()=>I({code:t.access_code,phone:P(e.phone)})),window.scrollTo({top:0,behavior:"smooth"}),t.access_code){const c=G({title:"\u{1F511} L\u01B0u m\xE3 tra c\u1EE9u c\u1EE7a b\u1EA1n",body:`<div class="code-card">
            <div class="small">M\xE3 n\xE0y <b>ch\u1EC9 hi\u1EC7n 1 l\u1EA7n</b> \u2013 c\u1EA7n \u0111\u1EC3 xem \u0111\u01A1n, danh s\xE1ch thu ti\u1EC1n & m\xE3 v\u1EADn \u0111\u01A1n.</div>
            <div class="code-big">${a(t.access_code)}</div>
            <div class="row" style="justify-content:center">
              <button type="button" class="btn sm" data-m-copy>${m("copy")} Sao ch\xE9p</button>
              <button type="button" class="btn sm primary" data-m-dl>${m("download")} T\u1EA3i \u1EA3nh m\xE3</button>
            </div>
            <label class="check small mt"><input type="checkbox" data-m-ok/> M\xECnh \u0111\xE3 l\u01B0u m\xE3 (ch\u1EE5p m\xE0n h\xECnh / t\u1EA3i \u1EA3nh / sao ch\xE9p)</label>
          </div>`,footer:`<button class="btn primary" data-m-close disabled>${m("check")} \u0110\xE3 l\u01B0u, \u0111\xF3ng</button>`}),o=c.el.querySelector("[data-m-ok]"),l=c.el.querySelector("[data-m-close]");c.el.querySelector("[data-m-copy]").addEventListener("click",()=>{F(t.access_code),o.checked=!0,l.disabled=!1}),c.el.querySelector("[data-m-dl]").addEventListener("click",()=>{I({code:t.access_code,phone:P(e.phone)}),o.checked=!0,l.disabled=!1}),o.addEventListener("change",()=>{l.disabled=!o.checked}),l.addEventListener("click",()=>c.close())}}}function Q(s,y,C){s.querySelectorAll("[data-zoom]").forEach(i=>i.addEventListener("click",()=>{const b=y[+i.dataset.zoom];G({title:`${m("image")} ${a(b.caption||C)}`,body:`<img class="zoom-img" src="${a(b.url)}" alt=""/>`,wide:!0})}))}export{K as renderForm};
