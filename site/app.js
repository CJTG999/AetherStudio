(() => {
  const $ = (selector) => document.querySelector(selector);
  const defaultBlocks = [
    { id: 1, type: "heading", text: "Make something remarkable.", level: 1 },
    { id: 2, type: "text", text: "A clear idea deserves a beautiful place to live. Build your next website with a little more freedom and a lot less friction." },
    { id: 3, type: "button", text: "Explore our work", url: "#work" },
    { id: 4, type: "spacer" },
    { id: 5, type: "divider" },
    { id: 6, type: "heading", text: "Designed to move you forward.", level: 2 },
    { id: 7, type: "text", text: "This is your canvas. Add elements, select them, and edit their content in the inspector. Your work is saved in this browser automatically." }
  ];
  let blocks = load();
  let selectedId = blocks[0]?.id ?? null;
  let nextId = Math.max(0, ...blocks.map(b => b.id)) + 1;
  let saveTimer;
  const icons = {heading:"T",text:"¶",button:"↗",image:"▧",spacer:"↕",divider:"—"};
  const labels = {heading:"Heading",text:"Paragraph",button:"Button",image:"Image",spacer:"Spacer",divider:"Divider"};
  function load(){try{const saved=localStorage.getItem("aetherstudio-project");return saved?JSON.parse(saved):structuredClone(defaultBlocks)}catch{return structuredClone(defaultBlocks)}}
  function save(){localStorage.setItem("aetherstudio-project",JSON.stringify(blocks));$("#saveStatus").textContent="Saved";clearTimeout(saveTimer);saveTimer=setTimeout(()=>$("#saveStatus").textContent="All changes saved",1200)}
  function escapeHTML(value=""){return String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
  function selected(){return blocks.find(b=>b.id===selectedId)}
  function render(){
    $("#layerCount").textContent=blocks.length;
    $("#layers").innerHTML=blocks.map(b=>`<div class="layer ${b.id===selectedId?"selected":""}" data-select="${b.id}"><span class="layer-icon">${icons[b.type]}</span><span class="layer-name">${escapeHTML(b.text||labels[b.type])}</span></div>`).join("")||'<p class="muted">No elements yet. Add one above.</p>';
    $("#canvas").innerHTML=blocks.map(b=>{
      let content="";
      if(b.type==="heading")content=`<h${b.level||1}>${escapeHTML(b.text)}</h${b.level||1}>`;
      if(b.type==="text")content=`<p>${escapeHTML(b.text)}</p>`;
      if(b.type==="button")content=`<a class="preview-button" href="${escapeHTML(b.url||"#")}">${escapeHTML(b.text)}</a>`;
      if(b.type==="image")content=`<img src="${escapeHTML(b.url||"https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200")}" alt="${escapeHTML(b.alt||"")}" onerror="this.style.display='none'">`;
      if(b.type==="spacer")content="";
      if(b.type==="divider")content="<hr>";
      return `<div class="canvas-block ${b.type} ${b.id===selectedId?"selected":""}" data-select="${b.id}">${content}</div>`;
    }).join("");
    $("#inspector").innerHTML=selected()?inspectorHTML(selected()):'<div class="empty-inspector"><div class="empty-icon">⌁</div><h3>Nothing selected</h3><p>Select an element on your page or add a new one to start editing.</p></div>';
    $("#projectTitle").textContent="Untitled website";
  }
  function inspectorHTML(b){
    let fields="";
    if(["heading","text","button"].includes(b.type))fields+=`<div class="field"><label>CONTENT</label><textarea id="editText">${escapeHTML(b.text||"")}</textarea></div>`;
    if(b.type==="heading")fields+=`<div class="field"><label>HEADING LEVEL</label><select id="editLevel"><option value="1" ${b.level===1?"selected":""}>H1 · Large</option><option value="2" ${b.level===2?"selected":""}>H2 · Medium</option><option value="3" ${b.level===3?"selected":""}>H3 · Small</option></select></div>`;
    if(b.type==="button"||b.type==="image")fields+=`<div class="field"><label>${b.type==="button"?"LINK URL":"IMAGE URL"}</label><input id="editUrl" value="${escapeHTML(b.url||"")}" placeholder="https://..."></div>`;
    if(b.type==="image")fields+=`<div class="field"><label>ALT TEXT</label><input id="editAlt" value="${escapeHTML(b.alt||"")}" placeholder="Describe the image"></div>`;
    return `<h3 class="inspector-title">${labels[b.type]} settings</h3><div class="inspector-type">${b.type} element</div>${fields}<div class="inspector-actions"><button class="button subtle" id="moveUp">↑</button><button class="button subtle" id="moveDown">↓</button><button class="button subtle danger" id="deleteBlock">Delete</button></div>`;
  }
  function update(key,value){const b=selected();if(!b)return;b[key]=value;save();render();const field=document.getElementById(key==="text"?"editText":key==="url"?"editUrl":key==="alt"?"editAlt":"");if(field){field.focus();if(field.setSelectionRange)field.setSelectionRange(value.length,value.length)}}
  function add(type){
    const b={id:nextId++,type};
    if(type==="heading"){b.text="Your new heading";b.level=2}
    if(type==="text")b.text="Write something meaningful here.";
    if(type==="button"){b.text="Learn more";b.url="#"}
    if(type==="image"){b.url="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200";b.alt="Workspace"}
    blocks.push(b);selectedId=b.id;save();render();toast(labels[type]+" added");
  }
  function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");setTimeout(()=>el.classList.remove("show"),1800)}
  function exportDocument(){
    const body=blocks.map(b=>{
      if(b.type==="heading")return `<h${b.level||1}>${escapeHTML(b.text)}</h${b.level||1}>`;
      if(b.type==="text")return `<p>${escapeHTML(b.text)}</p>`;
      if(b.type==="button")return `<p><a class="button" href="${escapeHTML(b.url||"#")}">${escapeHTML(b.text)}</a></p>`;
      if(b.type==="image")return `<img src="${escapeHTML(b.url||"")}" alt="${escapeHTML(b.alt||"")}">`;
      if(b.type==="divider")return "<hr>";
      return '<div style="height:48px"></div>';
    }).join("\n");
    const html=`<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>My AetherStudio site</title><style>*{box-sizing:border-box}body{font:16px system-ui,sans-serif;color:#18202a;max-width:900px;margin:0 auto;padding:64px 28px;line-height:1.7}h1,h2,h3{line-height:1.15;letter-spacing:-1px}h1{font-size:clamp(2.5rem,7vw,4.5rem)}p{color:#5d6877}img{max-width:100%;border-radius:10px}.button{display:inline-block;background:#7765e8;color:#fff;text-decoration:none;padding:12px 18px;border-radius:6px}hr{border:0;border-top:1px solid #ddd}</style></head><body>\n${body}\n</body></html>`;
    const blob=new Blob([html],{type:"text/html"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="aetherstudio-site.html";a.click();URL.revokeObjectURL(url);toast("HTML exported");
  }
  document.addEventListener("click",e=>{
    const addButton=e.target.closest("[data-add]");if(addButton){add(addButton.dataset.add);return}
    const select=e.target.closest("[data-select]");if(select){selectedId=Number(select.dataset.select);render();return}
    if(e.target.id==="deleteBlock"){blocks=blocks.filter(b=>b.id!==selectedId);selectedId=blocks.at(-1)?.id??null;save();render();return}
    if(e.target.id==="moveUp"||e.target.id==="moveDown"){const i=blocks.findIndex(b=>b.id===selectedId),j=i+(e.target.id==="moveUp"?-1:1);if(j>=0&&j<blocks.length){[blocks[i],blocks[j]]=[blocks[j],blocks[i]];save();render()}return}
    if(e.target.matches("[data-width]")){$$(".device").forEach(x=>x.classList.toggle("active",x===e.target));$("#siteFrame").className="site-frame "+(e.target.dataset.width==="desktop"?"":e.target.dataset.width);return}
  });
  function $$(s){return [...document.querySelectorAll(s)]}
  $("#inspector").addEventListener("input",e=>{
    const map={editText:"text",editUrl:"url",editAlt:"alt"};if(map[e.target.id]){const b=selected();if(b){b[map[e.target.id]]=e.target.value;save();const active=e.target;const start=active.selectionStart;render();const replacement=$("#"+active.id);replacement.focus();replacement.setSelectionRange(start,start);}}
  });
  $("#inspector").addEventListener("change",e=>{if(e.target.id==="editLevel"){const b=selected();if(b){b.level=Number(e.target.value);save();render()}}});
  $("#exportButton").addEventListener("click",exportDocument);
  $("#previewButton").addEventListener("click",()=>{$("#previewFrame").srcdoc=exportPreview();$("#previewOverlay").hidden=false});
  $("#closePreview").addEventListener("click",()=>$("#previewOverlay").hidden=true);
  function exportPreview(){const old=blocks;return `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{font:16px system-ui;color:#18202a;max-width:900px;margin:0 auto;padding:55px 7%;line-height:1.7}h1,h2,h3{line-height:1.1;letter-spacing:-1px}h1{font-size:clamp(2.5rem,7vw,4rem)}p{color:#5d6877}img{max-width:100%;border-radius:10px}a{display:inline-block;background:#7765e8;color:white;text-decoration:none;padding:12px 18px;border-radius:6px}hr{border:0;border-top:1px solid #ddd}</style></head><body>${old.map(b=>b.type==="heading"?`<h${b.level||1}>${escapeHTML(b.text)}</h${b.level||1}>`:b.type==="text"?`<p>${escapeHTML(b.text)}</p>`:b.type==="button"?`<p><a href="${escapeHTML(b.url||"#")}">${escapeHTML(b.text)}</a></p>`:b.type==="image"?`<img src="${escapeHTML(b.url||"")}" alt="${escapeHTML(b.alt||"")}">`:b.type==="divider"?"<hr>":'<div style="height:48px"></div>').join("")}</body></html>`}
  $("#resetButton").addEventListener("click",()=>{if(confirm("Reset your page to the original demo content?")){blocks=structuredClone(defaultBlocks);nextId=8;selectedId=blocks[0].id;save();render();toast("Demo project restored")}});
  render();
})();