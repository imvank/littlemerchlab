import{customerApi as G}from"../api.js";import{esc as t,icon as h,money as T,toast as P,withBusy as Y,loadingHtml as J,emptyHtml as U,openModal as D,sanitizeHtml as W,confirmDialog as ee,copyText as ae,downloadCodeCard as te,hand as V}from"../ui.js";import{isValidPhone as Q,normPhone as ne}from"../lib/phone.js";import{mountCaptcha as ce}from"./customer.js";async function F(c,y){c.innerHTML=J();let C;try{({form:C}=await G("form",{slug:y}))}catch(e){c.innerHTML=`<div class="card form-card">${U("\u{1F343}","Kh\xF4ng m\u1EDF \u0111\u01B0\u1EE3c form",t(e.message))}</div>`;return}const r=C,b=r.money_suffix||"",p=(r.items||[]).filter(e=>e.kind==="qty"),w=(r.items||[]).filter(e=>e.kind==="fee"),v=r.max_per_order||20,N=p.some(e=>e.image_url)?[]:(r.product_images||[]).filter(e=>e?.url),x=r.questions||[],f=p.filter(e=>e.combo_role==="addon"),_=p.filter(e=>e.combo_role!=="addon"),M=f.length>0&&_.length>0,g=e=>e.map(a=>a.name).join(" / "),X=M?r.combo_rule==="min1"?`\u0110\u01A1n c\xF3 <b>${t(g(_))}</b> th\xEC c\u1EA7n ch\u1ECDn th\xEAm \xEDt nh\u1EA5t 1 <b>${t(g(f))}</b>. S\u1EA3n ph\u1EA9m k\xE8m theo kh\xF4ng b\xE1n ri\xEAng.`:`M\u1ED7i <b>${t(g(_))}</b> c\u1EA7n ch\u1ECDn k\xE8m <b>1 ${t(g(f))}</b> \u2013 m\u1EABu n\xE0o c\u0169ng \u0111\u01B0\u1EE3c. S\u1EA3n ph\u1EA9m k\xE8m theo kh\xF4ng b\xE1n ri\xEAng.`:"",z=e=>{if(!M)return"";const a=_.reduce((i,s)=>i+(e[s.code]||0),0),n=f.reduce((i,s)=>i+(e[s.code]||0),0);return!a&&!n?"":a?r.combo_rule==="min1"?n?"":`B\u1EA1n c\u1EA7n ch\u1ECDn th\xEAm \xEDt nh\u1EA5t 1 ${g(f)} (s\u1EA3n ph\u1EA9m k\xE8m theo b\u1EAFt bu\u1ED9c).`:n===a?"":`M\u1ED7i s\u1EA3n ph\u1EA9m ch\xEDnh c\u1EA7n ch\u1ECDn k\xE8m 1 s\u1EA3n ph\u1EA9m k\xE8m theo: b\u1EA1n \u0111ang ch\u1ECDn ${a} ch\xEDnh v\xE0 ${n} k\xE8m theo${n<a?` \u2013 th\xEAm ${a-n} n\u1EEFa`:` \u2013 b\u1EDBt ${n-a}`}.`:`${g(f)} l\xE0 s\u1EA3n ph\u1EA9m k\xE8m theo, kh\xF4ng b\xE1n ri\xEAng \u2013 b\u1EA1n ch\u1ECDn th\xEAm ${g(_)} nh\xE9.`},A=2+(x.length?1:0),B=`
    <section class="card form-card form-head">
      <div class="form-bar"></div>
      <h1>${t(r.cover_emoji||"\u{1F33F}")} ${t(r.name)}</h1>
      ${r.intro_html?`<div class="rich form-intro">${W(r.intro_html)}</div>`:""}
      ${p.length||w.length?`<div class="chips mt">${p.map(e=>`<span class="chip price">${h("tag","tag-ic")} ${t(e.name)} <b>${T(e.unit_price,b)}</b></span>`).join("")}
        ${w.map(e=>`<span class="chip price">\uFF0B ${t(e.name)} <b>${T(e.unit_price,b)}</b>/\u0111\u01A1n</span>`).join("")}</div>`:""}
      <p class="small muted mt"><span class="req">*</span> B\u1EAFt bu\u1ED9c</p>
    </section>
    ${N.length?`<section class="gallery form-gallery">${N.map((e,a)=>`
      <figure class="g-item"><button type="button" class="g-img" data-zoom="${a}" aria-label="Ph\xF3ng to \u1EA3nh"><img src="${t(e.url)}" alt="${t(e.caption||r.name)}" loading="lazy"/></button>
      ${e.caption?`<figcaption>${t(e.caption)}</figcaption>`:""}</figure>`).join("")}</section>`:""}`;if(!r.is_open){c.innerHTML=`<div class="form-wrap">${B}
      <section class="card form-card form-closed">
        <div class="em">\u{1F512}</div>
        <h2>Form \u0111\xE3 \u0111\xF3ng</h2>
        <p>${r.close_reason==="full"?"\u0110\u1EE3t n\xE0y \u0111\xE3 nh\u1EADn \u0111\u1EE7 s\u1ED1 l\u01B0\u1EE3ng r\u1ED3i. C\u1EA3m \u01A1n b\u1EA1n \u0111\xE3 quan t\xE2m, h\u1EB9n b\u1EA1n \u0111\u1EE3t sau nh\xE9 \u{1F33F}":"Admin \u0111\xE3 t\u1EA1m \u0111\xF3ng form n\xE0y. Theo d\xF5i group \u0111\u1EC3 bi\u1EBFt khi n\xE0o m\u1EDF l\u1EA1i nh\xE9 \u{1F33F}"}</p>
        <a class="btn" href="#/">${h("package")} Xem \u0111\u01A1n \u0111\xE3 \u0111\u1EB7t (nh\u1EADp S\u0110T)</a>
      </section></div>`,I(c,N,r.name);return}const q=(e,a,{type:n="text",required:i=!0,ph:s="",long:o=!1,hint:l="",mode:d=""}={})=>`
    <div class="card form-card fq" data-f="${e}">
      <label class="fq-label" for="f_${e}">${a}${i?' <span class="req">*</span>':""}</label>
      ${l?`<div class="small muted">${l}</div>`:""}
      ${o?`<textarea class="input" id="f_${e}" name="${e}" rows="3" maxlength="500" placeholder="${t(s)}" ${i?"required":""}></textarea>`:`<input class="input" id="f_${e}" name="${e}" type="${n}" ${d?`inputmode="${d}"`:""} maxlength="${n==="url"?300:100}" placeholder="${t(s)}" ${i?"required":""} autocomplete="off"/>`}
      <div class="fq-err"></div>
    </div>`;c.innerHTML=`
    <div class="form-wrap">
      ${B}
      <form id="of" novalidate>
        <div class="sec-tag">Ph\u1EA7n 1/${A} \xB7 Th\xF4ng tin \u0111\u1EB7t h\xE0ng</div>
        ${q("zalo_name","T\xEAn Zalo",{ph:"T\xEAn hi\u1EC3n th\u1ECB Zalo c\u1EE7a b\u1EA1n"})}
        ${q("phone","S\u1ED1 \u0111i\u1EC7n tho\u1EA1i (c\xF3 Zalo)",{type:"tel",mode:"tel",ph:"VD: 0912 345 678",hint:"M\u1EDF tin nh\u1EAFn Zalo \u0111\u1EC3 \u0111\u01B0\u1EE3c th\xEAm v\xE0o group nh\xE9."})}
        ${q("email","Email",{type:"email",mode:"email",ph:"Nh\u1EADp email c\u1EE7a b\u1EA1n",hint:"\u0110\u1EC3 t\u1EF1 l\u1EA5y l\u1EA1i m\xE3 tra c\u1EE9u khi qu\xEAn. Ch\u1EC9 admin th\u1EA5y."})}
        ${r.ask_threads?q("threads_link","Link Threads",{type:"url",ph:"https://www.threads.net/@..."}):""}
        ${(M?[..._,null,...f]:p).map(e=>e?`
          <div class="card form-card fq ${e.sold_out?"sold":""}" data-f="q_${t(e.code)}">
            <div class="fq-label">S\u1ED1 l\u01B0\u1EE3ng ${t(e.name)}${M&&e.combo_role==="addon"?' <span class="badge cream">K\xE8m theo b\u1EAFt bu\u1ED9c</span>':""}${e.sold_out?' <span class="badge peach">H\u1EBFt</span>':""}</div>
            <div class="small muted">${T(e.unit_price,b)} / c\xE1i${e.description?` \xB7 ${t(e.description)}`:""} \xB7 t\u1ED1i \u0111a <b>${v}</b>/\u0111\u01A1n</div>
            ${e.image_url?`<button type="button" class="fq-img" data-img="${t(e.image_url)}" data-cap="${t(e.name)}" aria-label="Ph\xF3ng to \u1EA3nh ${t(e.name)}"><img src="${t(e.image_url)}" alt="${t(e.name)}" loading="lazy"/></button>`:""}
            ${e.sold_out?'<div class="small muted">M\xF3n n\xE0y \u0111\xE3 \u0111\u1EE7 s\u1ED1 l\u01B0\u1EE3ng \u2013 b\u1EA1n ch\u1ECDn m\u1EABu kh\xE1c nh\xE9.</div>':`<div class="stepper" data-code="${t(e.code)}" data-name="${t(e.name)}">
              <button type="button" class="icon-btn" data-d="-1" aria-label="B\u1EDBt">\u2212</button>
              <input class="input" type="number" inputmode="numeric" min="0" max="${v}" value="0" aria-label="S\u1ED1 l\u01B0\u1EE3ng ${t(e.name)}"/>
              <button type="button" class="icon-btn" data-d="1" aria-label="Th\xEAm">+</button>
            </div>`}
            <div class="fq-err"></div>
          </div>`:`<div class="card form-card combo-hint">\u{1F9E9} <div><b>Ch\u1ECDn s\u1EA3n ph\u1EA9m k\xE8m theo (b\u1EAFt bu\u1ED9c)</b><br/><span>${X}</span></div></div>`).join("")}
        <div class="card form-card sum-card" id="sum"></div>

        <div class="sec-tag">Ph\u1EA7n 2/${A} \xB7 Th\xF4ng tin nh\u1EADn h\xE0ng</div>
        ${q("receiver_name","T\xEAn ng\u01B0\u1EDDi nh\u1EADn")}
        <div class="card form-card fq" data-f="receiver_phone">
          <label class="fq-label" for="f_receiver_phone">S\u1ED1 \u0111i\u1EC7n tho\u1EA1i ng\u01B0\u1EDDi nh\u1EADn <span class="req">*</span></label>
          <input class="input" id="f_receiver_phone" name="receiver_phone" type="tel" inputmode="tel" maxlength="20" placeholder="VD: 0912 345 678" required autocomplete="off"/>
          <label class="check small mt"><input type="checkbox" id="samePhone"/> Gi\u1ED1ng S\u0110T Zalo</label>
          <div class="fq-err"></div>
        </div>
        ${r.pickup_enabled?`
        <div class="card form-card fq" data-f="delivery">
          <div class="fq-label">C\xE1ch nh\u1EADn h\xE0ng <span class="req">*</span></div>
          <label class="deliv-opt"><input type="radio" name="delivery" value="ship" checked/> <span>${V("truck")} Th\xF4ng tin ship</span></label>
          <label class="deliv-opt"><input type="radio" name="delivery" value="pickup"/> <span>${V("home")} ${t(r.pickup_label||"GDTT")}${w.length||p.some(e=>Number(e.pack_fee)>0)?' <small class="muted">(kh\xF4ng thu ph\xED g\xF3i)</small>':""}</span></label>
          <div class="fq-err"></div>
        </div>`:""}
        ${q("address","\u0110\u1ECBa ch\u1EC9 nh\u1EADn h\xE0ng",{long:!0,ph:"S\u1ED1 nh\xE0, \u0111\u01B0\u1EDDng, ph\u01B0\u1EDDng/x\xE3, t\u1EC9nh/th\xE0nh",hint:"GHI \u0110\u1EA6Y \u0110\u1EE6 PH\u01AF\u1EDCNG, T\u1EC8NH/TH\xC0NH theo \u0111\u1ECBa ch\u1EC9 m\u1EDBi."})}

        ${x.length?`<div class="sec-tag">Ph\u1EA7n 3/${A} \xB7 C\xE2u h\u1ECFi th\xEAm</div>
          ${x.map(e=>`
            <div class="card form-card fq" data-q="${t(e.id)}">
              <label class="fq-label" for="q_${t(e.id)}">${t(e.label)}${e.required?' <span class="req">*</span>':""}</label>
              ${e.type==="long"?`<textarea class="input" id="q_${t(e.id)}" rows="3" maxlength="1000"></textarea>`:`<input class="input" id="q_${t(e.id)}" maxlength="300" autocomplete="off"/>`}
              <div class="fq-err"></div>
            </div>`).join("")}`:""}

        <div class="card form-card">
          <div id="cap"></div>
          <button class="btn primary block mt" type="submit">${h("check")} G\u1EEDi \u0111\u01A1n</button>
          <button class="link-btn small" type="button" id="clearForm">Xo\xE1 h\u1EBFt c\xE2u tr\u1EA3 l\u1EDDi</button>
          <p class="hint">${h("shield")}<span>Th\xF4ng tin ch\u1EC9 admin xem \u0111\u1EC3 so\u1EA1n \u0111\u01A1n. \u0110\u01A1n \u0111\u01B0\u1EE3c <b>admin duy\u1EC7t</b> xong b\u1EA1n m\u1EDBi tra c\u1EE9u \u0111\u01B0\u1EE3c b\u1EB1ng S\u0110T.</span></p>
        </div>
      </form>
    </div>`,I(c,N,r.name);const m=e=>c.querySelector(e),u=m("#of"),$=()=>u?.querySelector('input[name="delivery"]:checked')?.value==="pickup",O=()=>{const e=c.querySelector('[data-f="address"]');e&&(e.hidden=$(),$()&&E(e,""))};u?.addEventListener("change",e=>{e.target.name==="delivery"&&(O(),k())});function E(e,a){const n=e.querySelector(".fq-err");return n&&(n.textContent=a||"",n.classList.toggle("show",!!a)),e.classList.toggle("bad",!!a),!a}c.querySelectorAll("[data-img]").forEach(e=>e.addEventListener("click",()=>D({title:`${h("image")} ${t(e.dataset.cap)}`,body:`<img class="zoom-img" src="${t(e.dataset.img)}" alt=""/>`,wide:!0}))),m("#clearForm").addEventListener("click",async()=>{[...u.querySelectorAll("input:not([type=checkbox]), textarea")].some(a=>a.closest(".stepper")?Number(a.value)>0:a.value.trim())&&!await ee("Xo\xE1 to\xE0n b\u1ED9 th\xF4ng tin b\u1EA1n \u0111\xE3 nh\u1EADp trong form?",{danger:!0,okText:"Xo\xE1 h\u1EBFt",title:"Xo\xE1 c\xE2u tr\u1EA3 l\u1EDDi"})||(u.reset(),u.querySelectorAll(".stepper input").forEach(a=>{a.value=0}),u.querySelectorAll(".fq").forEach(a=>E(a,"")),H?.reset(),k(),window.scrollTo({top:0,behavior:"smooth"}))});let H=null;ce(m("#cap")).then(e=>{H=e}).catch(()=>{m("#cap").innerHTML='<div class="notice peach">Kh\xF4ng t\u1EA3i \u0111\u01B0\u1EE3c captcha, t\u1EA3i l\u1EA1i trang gi\xFAp m\xECnh nh\xE9.</div>'});const L=()=>Object.fromEntries([...c.querySelectorAll(".stepper")].map(e=>[e.dataset.code,Math.max(0,Math.floor(Number(e.querySelector("input").value)||0))])),Z=()=>[...c.querySelectorAll(".stepper")].filter(e=>(Number(e.querySelector("input").value)||0)>v).map(e=>({code:e.dataset.code,name:e.dataset.name})),j=e=>{const a=Number(e.querySelector("input").value),n=e.closest(".fq"),i=!Number.isFinite(a)||a<0||!Number.isInteger(a)?"Nh\u1EADp s\u1ED1 nguy\xEAn t\u1EEB 0.":a>v?`${e.dataset.name}: t\u1ED1i \u0111a ${v} / \u0111\u01A1n (b\u1EA1n \u0111ang nh\u1EADp ${a}).`:"";return E(n,i),!i},k=()=>{const e=L(),a=Object.values(e).reduce((d,S)=>d+S,0),n=p.reduce((d,S)=>d+Number(S.unit_price)*(e[S.code]||0),0),i=a>0&&!$()?Math.max(0,...p.filter(d=>(e[d.code]||0)>0).map(d=>Number(d.pack_fee||0))):0,s=a>0&&!$()?w.reduce((d,S)=>d+Number(S.unit_price),0):0,o=i+s,l=[i?"ph\xED g\xF3i":"",...s?w.map(d=>d.name):[]].filter(Boolean);m("#sum").innerHTML=a?`<div class="row between"><span>T\u1EA1m t\xEDnh <b>${a}</b> s\u1EA3n ph\u1EA9m</span><b class="big">${T(n+o,b)}</b></div>
         ${o?`<div class="small muted">Ti\u1EC1n h\xE0ng ${T(n,b)} + ${t(l.join(", "))} ${T(o,b)}</div>`:""}
         ${Z().length?`<div class="fq-err show">V\u01B0\u1EE3t gi\u1EDBi h\u1EA1n: ${Z().map(d=>`${t(d.name)} (t\u1ED1i \u0111a ${v})`).join(", ")}</div>`:""}
         ${z(e)?`<div class="fq-err show">\u{1F9E9} ${t(z(e))}</div>`:""}`:'<span class="muted">Ch\u1ECDn s\u1ED1 l\u01B0\u1EE3ng \u1EDF tr\xEAn \u0111\u1EC3 xem t\u1EA1m t\xEDnh.</span>'};c.querySelectorAll(".stepper").forEach(e=>{const a=e.querySelector("input");e.addEventListener("click",n=>{const i=n.target.closest("[data-d]");if(!i)return;const s=Math.max(0,(Number(a.value)||0)+Number(i.dataset.d));if(s>v){a.value=v,j(e),E(e.closest(".fq"),`${e.dataset.name}: t\u1ED1i \u0111a ${v} / \u0111\u01A1n.`),k();return}a.value=s,j(e),k()}),a.addEventListener("input",()=>{j(e),k()})}),k(),m("#samePhone").addEventListener("change",e=>{e.target.checked&&(m("#f_receiver_phone").value=m("#f_phone").value)}),m("#f_phone").addEventListener("input",()=>{m("#samePhone").checked&&(m("#f_receiver_phone").value=m("#f_phone").value)});const K=()=>{let e=null;const a=(o,l)=>{!E(o,l)&&!e&&(e=o)},n=o=>(u.elements[o]?.value||"").trim();a(c.querySelector('[data-f="zalo_name"]'),n("zalo_name")?"":"B\u1EA1n ch\u01B0a nh\u1EADp T\xEAn Zalo."),a(c.querySelector('[data-f="phone"]'),Q(n("phone"))?"":"S\u0110T ch\u01B0a \u0111\xFAng (10 s\u1ED1, b\u1EAFt \u0111\u1EA7u b\u1EB1ng 0)."),a(c.querySelector('[data-f="email"]'),n("email")?/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(n("email"))?"":"Email ch\u01B0a \u0111\xFAng \u0111\u1ECBnh d\u1EA1ng (VD: ban@gmail.com).":"B\u1EA1n ch\u01B0a nh\u1EADp Email."),r.ask_threads&&a(c.querySelector('[data-f="threads_link"]'),n("threads_link")?"":"B\u1EA1n ch\u01B0a nh\u1EADp link Threads.");const i=Object.values(L()).reduce((o,l)=>o+l,0);c.querySelectorAll(".stepper").forEach(o=>{!j(o)&&!e&&(e=o.closest(".fq"))});const s=c.querySelector('[data-f^="q_"]');if(s&&i===0)a(s,"Ch\u1ECDn \xEDt nh\u1EA5t 1 s\u1EA3n ph\u1EA9m.");else if(z(L())){const o=m("#sum");e||(e=o),P(z(L()),"warn",6e3)}return a(c.querySelector('[data-f="receiver_name"]'),n("receiver_name")?"":"B\u1EA1n ch\u01B0a nh\u1EADp t\xEAn ng\u01B0\u1EDDi nh\u1EADn."),a(c.querySelector('[data-f="receiver_phone"]'),Q(n("receiver_phone"))?"":"S\u0110T ng\u01B0\u1EDDi nh\u1EADn ch\u01B0a \u0111\xFAng."),a(c.querySelector('[data-f="address"]'),$()||n("address").length>=10?"":"Ghi \u0111\u1EA7y \u0111\u1EE7 s\u1ED1 nh\xE0, ph\u01B0\u1EDDng, t\u1EC9nh/th\xE0nh nh\xE9."),x.forEach(o=>{const l=c.querySelector(`[data-q="${CSS.escape(o.id)}"]`);a(l,o.required&&!l.querySelector("input,textarea").value.trim()?"C\xE2u n\xE0y b\u1EAFt bu\u1ED9c.":"")}),e&&e.scrollIntoView({behavior:"smooth",block:"center"}),!e};u.addEventListener("submit",e=>{if(e.preventDefault(),!K())return;const a=H?.get();if(!a)return P("B\u1EA1n tick captcha gi\xFAp m\xECnh nh\xE9 \u{1F916}","warn");const n=s=>(u.elements[s]?.value||"").trim(),i={zalo_name:n("zalo_name"),phone:n("phone"),email:n("email").toLowerCase(),threads_link:n("threads_link"),receiver_name:n("receiver_name"),receiver_phone:n("receiver_phone"),address:$()?"":n("address"),delivery:$()?"pickup":"ship",quantities:L(),answers:Object.fromEntries(x.map(s=>[s.id,c.querySelector(`[data-q="${CSS.escape(s.id)}"] input, [data-q="${CSS.escape(s.id)}"] textarea`).value.trim()]))};Y(u.querySelector("[type=submit]"),async()=>{try{const s=await G("submit",{slug:y,captchaToken:a,fields:i});R(i,s)}catch(s){if(H?.reset(),s.closed||/đã đóng/.test(s.message))return P(s.message,"warn",7e3),F(c,y);P(s.message,"err",6e3)}})});const R=(e,a={})=>{const n=e.quantities,i=ne(e.phone),s=a.access_code?`<div class="done-step">\u2460 L\u01B0u <b>m\xE3 tra c\u1EE9u</b> \u2013 ch\u1EC9 hi\u1EC7n <b>1 l\u1EA7n</b></div>
          <div class="code-big">${t(a.access_code)}</div>
          <div class="row" style="justify-content:center">
            <button type="button" class="btn sm" data-copy-code="${t(a.access_code)}">${h("copy")} Sao ch\xE9p m\xE3</button>
            <button type="button" class="btn sm primary" data-dl-code>${h("download")} T\u1EA3i \u1EA3nh m\xE3</button>
          </div>
          <div class="small muted">Tra c\u1EE9u \u0111\u01A1n c\u1EA7n S\u0110T <b>${t(i)}</b> + m\xE3 n\xE0y. Ng\u01B0\u1EDDi kh\xE1c bi\u1EBFt S\u0110T c\u1EE7a b\u1EA1n c\u0169ng kh\xF4ng xem \u0111\u01B0\u1EE3c.</div>`:`<div class="done-step">\u2460 M\xE3 tra c\u1EE9u</div>
          <div class="small">S\u0110T n\xE0y \u0111\xE3 c\xF3 m\xE3 t\u1EEB \u0111\u01A1n tr\u01B0\u1EDBc \u2013 <b>d\xF9ng l\u1EA1i m\xE3 c\u0169</b> nh\xE9.<br/>Qu\xEAn m\xE3? V\xE0o <a href="#/">trang ch\u1EE7</a>, b\u1EA5m <b>\u201CQu\xEAn m\xE3? G\u1EEDi m\xE3 v\u1EC1 email\u201D</b> \u2192 m\xE3 s\u1EBD \u0111\u01B0\u1EE3c g\u1EEDi t\u1EDBi email b\u1EA1n \u0111\xE3 l\u01B0u.</div>`,o=r.group_url?`<hr class="done-sep"/>
          <div class="done-step">\u2461 V\xE0o <b>group Zalo</b> \u0111\u1EC3 \u0111\u01B0\u1EE3c b\xE1o khi Admin duy\u1EC7t \u0111\u01A1n, ch\u1ED1t thu ti\u1EC1n &amp; g\u1EEDi h\xE0ng</div>
          <div class="zalo-row">
            <img class="zalo-qr" src="assets/img/zalo-group-qr.png" alt="M\xE3 QR group Zalo Little Merch Lab" width="112" height="112"/>
            <div class="small">B\u1EA5m n\xFAt, ho\u1EB7c m\u1EDF Zalo qu\xE9t QR (qu\xE9t \u0111\u01B0\u1EE3c t\u1EEB \u1EA3nh ch\u1EE5p m\xE0n h\xECnh).
              <div class="mt-xs"><a class="btn sm primary" href="${t(r.group_url)}" target="_blank" rel="noopener">${h("external")} Tham gia group Zalo</a></div></div>
          </div>`:"";c.innerHTML=`<div class="form-wrap">
      <section class="card form-card form-head"><div class="form-bar"></div>
        <h1>\u{1F389} \u0110\xE3 g\u1EEDi \u0111\u01A1n!</h1>
        <p class="thanks">C\u1EA3m \u01A1n <b>${t(e.zalo_name)}</b> \u{1F49A} Admin s\u1EBD ki\u1EC3m tra v\xE0 duy\u1EC7t \u0111\u01A1n.</p>
        <div class="code-card done-box mt">
          <div class="done-shot">\u{1F4F8} Ch\u1EE5p m\xE0n h\xECnh khung n\xE0y</div>
          ${s}
          ${o}
        </div>
        <p class="small mt">Sau khi \u0111\u01B0\u1EE3c duy\u1EC7t, b\u1EA1n v\xE0o <a href="#/">trang ch\u1EE7</a> nh\u1EADp S\u0110T <b>${t(i)}</b> + m\xE3 tra c\u1EE9u \u0111\u1EC3 xem danh s\xE1ch thu ti\u1EC1n &amp; \u0111\u01A1n c\u1EE7a m\xECnh.</p>
        <div class="card pad-sm mt">
          ${p.filter(l=>n[l.code]).map(l=>`<div>${h("tag","tag-ic")} ${t(l.name)} \xD7 <b>${n[l.code]}</b></div>`).join("")}
          <div class="small muted mt">${e.delivery==="pickup"?`Nh\u1EADn h\xE0ng: <b>${t(r.pickup_label||"GDTT")}</b> \xB7 ${t(e.receiver_name)} \xB7 ${t(e.receiver_phone)}`:`Giao t\u1EDBi: ${t(e.receiver_name)} \xB7 ${t(e.receiver_phone)}<br/>${t(e.address)}`}</div>
        </div>
        <div class="row mt"><button class="btn" id="again">${h("plus")} G\u1EEDi th\xEAm 1 \u0111\u01A1n kh\xE1c</button>
          <a class="btn primary" href="#/">${h("home")} Trang ch\u1EE7</a></div>
      </section></div>`,c.querySelector("#again").addEventListener("click",()=>F(c,y)),c.querySelector("[data-copy-code]")?.addEventListener("click",l=>ae(l.currentTarget.dataset.copyCode)),c.querySelector("[data-dl-code]")?.addEventListener("click",()=>te({code:a.access_code,phone:i})),window.scrollTo({top:0,behavior:"smooth"})}}function I(c,y,C){c.querySelectorAll("[data-zoom]").forEach(r=>r.addEventListener("click",()=>{const b=y[+r.dataset.zoom];D({title:`${h("image")} ${t(b.caption||C)}`,body:`<img class="zoom-img" src="${t(b.url)}" alt=""/>`,wide:!0})}))}export{F as renderForm};
