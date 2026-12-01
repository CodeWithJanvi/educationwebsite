/* YouTube-style like / dislike + comments under every lecture.
   Demo storage = this browser (localStorage). Replace g()/s() with PHP + MySQL calls later. */
(function(){
if(typeof PAGE==="undefined"||PAGE!=="learn")return;
const VK="et_votes",CK="et_cmts";
const votes=()=>g(VK,{}),cmts=()=>g(CK,{}),mine=()=>g(UK("et_myvote"),{});
let cur=null,sort="top",open={},rep=null;
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const need=()=>{if(!user){showAuth();return true}return false};
const fmt=t=>esc(t).replace(/\n/g,"<br>");
const ago=ts=>{const m=Math.floor((Date.now()-ts)/6e4);if(m<1)return "just now";if(m<60)return m+" minute"+(m>1?"s":"")+" ago";const h=Math.floor(m/60);if(h<24)return h+" hour"+(h>1?"s":"")+" ago";const d=Math.floor(h/24);if(d<30)return d+" day"+(d>1?"s":"")+" ago";const mo=Math.floor(d/30);return mo<12?mo+" month"+(mo>1?"s":"")+" ago":Math.floor(mo/12)+" year(s) ago"};
const ini=n=>esc((n||"?")[0].toUpperCase());
const tag=e=>e===OWNER_EMAIL?'<span class="tag">Teacher</span>':"";

function act(){
  const v=(votes()[cur.key])||{l:0,d:0},my=mine()[cur.key]||"";
  $("lnAct").innerHTML=`<div class="yt-row"><div class="yt-ch"><span class="av">R</span><div><b>Rishu Rishav <i class="bi bi-patch-check-fill"></i></b><small>Founder &amp; CEO, EduTutor</small></div></div>
  <div class="yt-acts"><div class="yt-pill"><button type="button" class="${my==="l"?"on":""}" onclick="socVote('l')" aria-label="Like"><i class="bi bi-hand-thumbs-up${my==="l"?"-fill":""}"></i><span>${v.l||"Like"}</span></button><span class="sep"></span><button type="button" class="${my==="d"?"on":""}" onclick="socVote('d')" aria-label="Dislike"><i class="bi bi-hand-thumbs-down${my==="d"?"-fill":""}"></i></button></div></div></div>`;
}
function item(c,rid){
  const my=user?user.email:"",L=c.l||[],D=c.d||[],own=my&&c.u===my,pid=rid?`'${rid}','${c.id}'`:`'${c.id}'`;
  return `<div class="cm"><span class="av ${rid?"sm":""}">${ini(c.n)}</span><div class="bd"><div class="hd"><b>@${esc((c.n||"").replace(/\s+/g,""))}</b>${tag(c.u)}<small>${ago(c.ts)}</small></div><div class="tx">${fmt(c.t)}</div>
  <div class="ac"><button type="button" class="${L.includes(my)?"on":""}" onclick="socCL(${pid},'l')"><i class="bi bi-hand-thumbs-up${L.includes(my)?"-fill":""}"></i>${L.length||""}</button><button type="button" class="${D.includes(my)?"on":""}" onclick="socCL(${pid},'d')" aria-label="Dislike"><i class="bi bi-hand-thumbs-down${D.includes(my)?"-fill":""}"></i></button>${rid?"":`<button type="button" onclick="socRep('${c.id}')">Reply</button>`}${own?`<button type="button" onclick="socDel(${pid})"><i class="bi bi-trash"></i> Delete</button>`:""}</div>
  ${rid?"":`<div id="rb-${c.id}">${rep===c.id?repBox(c.id):""}</div>${(c.r&&c.r.length)?`<button type="button" class="rtog" onclick="socTog('${c.id}')"><i class="bi bi-chevron-${open[c.id]?"up":"down"}"></i> ${c.r.length} ${c.r.length>1?"replies":"reply"}</button>${open[c.id]?c.r.map(r=>item(r,c.id)).join(""):""}`:""}`}</div></div>`;
}
function repBox(id){return `<div class="cm-box has rp"><span class="av sm">${ini(user&&user.name)}</span><div class="in"><textarea id="ri-${id}" rows="1" maxlength="600" placeholder="Add a reply…"></textarea><div class="cm-btns" style="display:flex"><button type="button" class="btn btn-sm btn-outline-dark" onclick="socRep(null)">Cancel</button><button type="button" class="btn btn-sm btn-sky" onclick="socRepPost('${id}')">Reply</button></div></div></div>`}
function list(){
  const a=(cmts()[cur.key]||[]).slice();
  a.sort((x,y)=>sort==="top"?((y.l||[]).length-(x.l||[]).length)||(y.ts-x.ts):y.ts-x.ts);
  const n=a.reduce((t,c)=>t+1+(c.r||[]).length,0);
  $("cmN").textContent=n+(n===1?" Comment":" Comments");
  $("cmList").innerHTML=a.map(c=>item(c)).join("")||'<p class="text-muted text-center py-3 mb-0">No comments yet. Be the first to ask or share something.</p>';
}
function draw(){
  $("lnCmt").dataset.key=cur.key;
  $("lnCmt").innerHTML=`<div class="cm-h"><h5 id="cmN">0 Comments</h5><select class="cm-sort" onchange="socSort(this.value)" aria-label="Sort comments"><option value="top"${sort==="top"?" selected":""}>Top comments</option><option value="new"${sort==="new"?" selected":""}>Newest first</option></select></div>
  ${user?`<div class="cm-box"><span class="av">${ini(user.name)}</span><div class="in"><textarea id="cmIn" rows="1" maxlength="1000" placeholder="Add a comment…" oninput="this.parentNode.parentNode.classList.toggle('has',!!this.value.trim())"></textarea><div class="cm-btns"><button type="button" class="btn btn-sm btn-outline-dark" onclick="socCancel()">Cancel</button><button type="button" class="btn btn-sm btn-sky" onclick="socPost()">Comment</button></div></div></div>`:`<div class="cm-box"><span class="av">?</span><div class="in"><button type="button" class="btn btn-outline-dark" onclick="showAuth()">Login to add a comment</button></div></div>`}
  <div id="cmList"></div>`;
  list();
}
function mut(fn){const a=cmts();a[cur.key]=a[cur.key]||[];fn(a[cur.key]);s(CK,a);list()}
window.socRender=(key,title,play)=>{
  if(!$("lnAct")||!$("lnCmt"))return;
  if(!play){$("lnAct").innerHTML="";$("lnCmt").innerHTML="";$("lnCmt").dataset.key="";cur=null;return}
  cur={key,title};act();
  if($("lnCmt").dataset.key!==key){rep=null;open={};draw()}
};
window.socClear=()=>{cur=null;$("lnAct")&&($("lnAct").innerHTML="");$("lnCmt")&&($("lnCmt").innerHTML="",$("lnCmt").dataset.key="")};
window.socVote=t=>{if(need())return;const V=votes(),M=mine(),v=V[cur.key]||(V[cur.key]={l:0,d:0}),p=M[cur.key]||"";
  if(p)v[p]=Math.max(0,(v[p]||0)-1);
  if(p===t)delete M[cur.key];else{M[cur.key]=t;v[t]=(v[t]||0)+1}
  s(VK,V);s(UK("et_myvote"),M);act()};
window.socSort=v=>{sort=v;list()};
window.socCancel=()=>{const t=$("cmIn");t.value="";t.blur();t.parentNode.parentNode.classList.remove("has")};
window.socPost=()=>{if(need())return;const t=$("cmIn").value.trim();if(!t)return;
  mut(a=>a.unshift({id:uid(),u:user.email,n:user.name,t,ts:Date.now(),l:[],d:[],r:[]}));
  $("cmIn").value="";$("cmIn").parentNode.parentNode.classList.remove("has");toast('<i class="bi bi-chat-dots-fill"></i> Comment added')};
window.socRep=id=>{if(id&&need())return;rep=id;list();if(id)setTimeout(()=>{const e=$("ri-"+id);e&&e.focus()},30)};
window.socRepPost=id=>{if(need())return;const t=$("ri-"+id).value.trim();if(!t)return;
  mut(a=>{const c=a.find(x=>x.id===id);if(c){(c.r=c.r||[]).push({id:uid(),u:user.email,n:user.name,t,ts:Date.now(),l:[],d:[]});open[id]=true}});rep=null;list()};
window.socTog=id=>{open[id]=!open[id];list()};
window.socCL=(a,b,c)=>{if(need())return;const rid=c?a:null,id=c?b:a,t=c||b,my=user.email;
  mut(arr=>{let o=arr.find(x=>x.id===(rid||id));if(!o)return;if(rid)o=(o.r||[]).find(x=>x.id===id);if(!o)return;
    o.l=o.l||[];o.d=o.d||[];const had=o[t].includes(my);o.l=o.l.filter(e=>e!==my);o.d=o.d.filter(e=>e!==my);if(!had)o[t].push(my)})};
window.socDel=(a,b)=>{if(!confirm("Delete this comment?"))return;const rid=b?a:null,id=b||a;
  mut(arr=>{if(rid){const c=arr.find(x=>x.id===rid);if(c)c.r=(c.r||[]).filter(x=>x.id!==id)}else{const i=arr.findIndex(x=>x.id===id);if(i>=0)arr.splice(i,1)}})};
})();
