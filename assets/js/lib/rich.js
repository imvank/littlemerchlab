import{esc as m,sanitizeHtml as u,textToHtml as b,ICONS_TEXT as p}from"../ui.js";const h=["#1E3528","#C0392B","#D35400","#2E7D32","#1565C0","#8E24AA","#D81B60"],f=["#FFF176","#FFD6E0","#D8F3B5","#CDE7FF"],v=[["2","Nh\u1ECF"],["3","Th\u01B0\u1EDDng"],["4","L\u1EDBn"],["5","R\u1EA5t l\u1EDBn"],["6","Ti\xEAu \u0111\u1EC1"]],C=a=>/<[a-z][\s\S]*>/i.test(a||"")?u(a):b(a||"");function g(a,d,o=""){return`
    <div class="rt-toolbar" data-rt-bar="${a}">
      <button type="button" data-cmd="bold" title="In \u0111\u1EADm"><b>B</b></button>
      <button type="button" data-cmd="italic" title="In nghi\xEAng"><i>I</i></button>
      <button type="button" data-cmd="underline" title="G\u1EA1ch ch\xE2n"><u>U</u></button>
      <select class="rt-size" data-size title="C\u1EE1 ch\u1EEF" aria-label="C\u1EE1 ch\u1EEF">
        <option value="">C\u1EE1 ch\u1EEF</option>${v.map(([t,s])=>`<option value="${t}">${s}</option>`).join("")}
      </select>
      <span class="rt-sep"></span>
      ${h.map(t=>`<button type="button" class="swatch" data-color="${t}" title="M\xE0u ch\u1EEF" style="--c:${t}"></button>`).join("")}
      <span class="rt-sep"></span>
      ${f.map(t=>`<button type="button" class="swatch hl" data-hl="${t}" title="T\xF4 n\u1EC1n" style="--c:${t}">A</button>`).join("")}
      <span class="rt-sep"></span>
      <button type="button" data-cmd="insertUnorderedList" title="Danh s\xE1ch">\u2022 \u2014</button>
      <button type="button" data-emo title="Ch\xE8n icon">\u{1F60A} Icon</button>
      <button type="button" data-cmd="removeFormat" title="Xo\xE1 \u0111\u1ECBnh d\u1EA1ng">\u2715 \u0111\u1ECBnh d\u1EA1ng</button>
      <div class="rt-emoji" hidden>${p.map(t=>`<button type="button" data-ins="${t}" aria-label="Ch\xE8n ${t}">${t}</button>`).join("")}</div>
    </div>
    <div class="input rt-editor rich" id="${a}" ${o?`data-ph="${m(o)}"`:""} contenteditable="true" role="textbox" aria-multiline="true">${C(d)}</div>`}function x(a,d,o=()=>{}){const t=a.querySelector(`#${d}`),s=a.querySelector(`[data-rt-bar="${d}"]`),r=s.querySelector(".rt-emoji");let c=null;const i=()=>{const e=getSelection();e.rangeCount&&t.contains(e.anchorNode)&&(c=e.getRangeAt(0).cloneRange())},l=()=>{if(t.focus(),c){const e=getSelection();e.removeAllRanges(),e.addRange(c)}};t.addEventListener("keyup",i),t.addEventListener("mouseup",i),t.addEventListener("blur",i);try{document.execCommand("styleWithCSS",!1,!0)}catch{}return s.addEventListener("mousedown",e=>{e.target.closest("button")&&e.preventDefault()}),s.addEventListener("click",e=>{const n=e.target.closest("button");if(n){if(n.hasAttribute("data-emo")){r.hidden=!r.hidden;return}l(),n.dataset.ins&&(document.execCommand("insertText",!1,n.dataset.ins),r.hidden=!0),n.dataset.cmd&&document.execCommand(n.dataset.cmd,!1,null),n.dataset.color&&document.execCommand("foreColor",!1,n.dataset.color),n.dataset.hl&&!document.execCommand("hiliteColor",!1,n.dataset.hl)&&document.execCommand("backColor",!1,n.dataset.hl),i(),o()}}),s.querySelector("[data-size]").addEventListener("change",e=>{const n=e.target.value;e.target.value="",n&&(l(),document.execCommand("fontSize",!1,n),i(),o())}),t.addEventListener("paste",e=>{e.preventDefault(),document.execCommand("insertText",!1,e.clipboardData.getData("text/plain"))}),t.addEventListener("input",o),()=>t.innerText.trim()?u(t.innerHTML).trim():null}export{x as bindRich,g as richHtml,C as toEditorHtml};
