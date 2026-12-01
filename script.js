/* ===== CONFIG ===== */
const PRICE = 500, PHONE = "+91 74797 02636", WA = "917479702636";
const OWNER_EMAIL = "rishu.edututor@gmail.com"; /* all enquiry + order emails arrive here */
const SITE = "EduTutor – Rishu Rishav";
const SUBJ = {
  physics:{n:"Physics",ic:"bi-lightning-charge-fill",c:"#2563eb",ch:["Light – Reflection","Light – Refraction","The Human Eye","Electricity","Magnetic Effects of Current","Sources of Energy","Work and Energy","Sound","Motion and Force","Numericals and PYQs"]},
  chemistry:{n:"Chemistry",ic:"bi-droplet-half",c:"#0d9488",ch:["Chemical Reactions","Acids, Bases and Salts","Metals and Non-metals","Carbon and its Compounds","Periodic Classification","Atoms and Molecules","Structure of Atom","Chemical Bonding","Everyday Chemistry","Numericals and PYQs"]},
  biology:{n:"Biology",ic:"bi-flower1",c:"#e11d48",ch:["Life Processes – Nutrition","Life Processes – Respiration","Transportation","Excretion","Control and Coordination","How Organisms Reproduce","Heredity","Evolution","Our Environment","Diagrams and PYQs"]}
};
const SD = {physics:"Light, sound, motion, forces and electricity with real-life examples and numericals.",chemistry:"Matter, atoms, reactions and carbon compounds with equations and exam practice.",biology:"Cells, tissues, life processes and reproduction with labelled diagrams."};
if (typeof CLS !== "undefined") Object.keys(SUBJ).forEach(k => SUBJ[k].ch = Object.entries(CLS).flatMap(([c,d]) => d.chs.filter(x => x.s === k).map(x => `Class ${c}: ${x.t}`)));
const SEED_REVIEWS = [
  {name:"Diya Patel",cls:"Class 10",r:5,t:"Biology diagrams are explained very clearly. Great value for ₹500."},
  {name:"Parent of Aarav",cls:"Class 10",r:5,t:"Physics is finally easy for my son. Chapter order is perfect for revision."},
  {name:"Mohit Sharma",cls:"Class 9",r:5,t:"Doubts get solved quickly on WhatsApp. Highly recommended."},
  {name:"Ananya Rao",cls:"Class 10",r:4,t:"Short and clear lectures. Chemistry equations finally make sense."},
  {name:"Parent of Kavya",cls:"Class 9",r:5,t:"Affordable and well organised. My daughter studies on her own now."},
  {name:"Rahul Nair",cls:"Class 10",r:5,t:"The numericals chapter helped me a lot before the pre-boards."}
];

/* ===== HELPERS (replace with PHP API calls later) ===== */
const $ = id => document.getElementById(id);
const g = (k,d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d } catch(e){ return d } };
const s = (k,v) => { try { localStorage.setItem(k, JSON.stringify(v)) } catch(e){} };
const inr = n => "₹" + n.toLocaleString("en-IN");
const esc = t => String(t).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const PAGE = document.body.dataset.page;
let user = g("et_user", null), owned = [], cart = g("et_cart", []);
const UK = k => k + "_" + (user ? user.email : "guest");
function loadOwned(){ owned = []; if (!user) return; const k = UK("et_own"); let o = g(k, null); if (o === null) { o = g("et_owned", []); s(k, o); try { localStorage.removeItem("et_owned") } catch(e){} } owned = o }
loadOwned();
function toast(m){ const t = document.createElement("div"); t.className = "toast2"; t.innerHTML = m; document.body.append(t); requestAnimationFrame(() => t.classList.add("show")); setTimeout(() => { t.classList.remove("show"); setTimeout(() => t.remove(), 400) }, 3400) }

/* ===== LAYOUT (navbar, footer, popups injected on every page) ===== */
const IC = {home:"bi-house-door", about:"bi-person-badge", courses:"bi-journal-bookmark", reviews:"bi-star", mycourses:"bi-collection-play"};
function drawNav(){
  const L = [["index.html","Home","home"],["about.html","About founder","about"],["courses.html","Courses","courses"],["reviews.html","Reviews","reviews"]];
  $("navLinks").innerHTML = L.map(n => `<li class="nav-item"><a class="nav-link ${PAGE===n[2]||(n[2]==="courses"&&PAGE==="class")?"active":""}" href="${n[0]}"><i class="bi ${IC[n[2]]} ni"></i>${n[1]}</a></li>`).join("") + (user ? `<li class="d-lg-none mynav"><a class="btn btn-outline-dark w-100" href="mycourses.html"><i class="bi bi-collection-play"></i> My dashboard</a></li>` : `<li class="guestbtns d-lg-none"><button class="btn btn-outline-dark" onclick="showAuth()">Login</button><button class="btn btn-navy" onclick="showAuth('reg')">Register</button></li>`);
}
$("nav").innerHTML = `<div id="loader"><div class="ld-box"><div class="ld-ring"></div><img src="images/logo.svg" alt=""></div><h3>EduTutor</h3><p>Rishu Rishav</p><div class="ld-bar"><span></span></div></div>
<header class="nvwrap"><nav class="navbar navbar-expand-lg nvx"><div class="container-fluid px-1">
<a class="brand" href="index.html"><img src="images/logo.svg" width="40" height="40" alt=""><span><b>EduTutor</b><small>Rishu Rishav</small></span></a>
<div id="authArea" class="d-flex gap-2 align-items-center ms-auto ms-lg-0 order-lg-3"></div>
<button class="navbar-toggler border-0 shadow-none ms-2 p-1" data-bs-toggle="collapse" data-bs-target="#nv" aria-label="Menu" aria-expanded="false"><i class="bi bi-list fs-1"></i></button>
<div class="collapse navbar-collapse" id="nv"><ul class="navbar-nav mx-auto nvlinks align-items-lg-center" id="navLinks"></ul></div></div></nav></header>`;

$("foot").innerHTML = `<footer class="ft"><div class="container ft-main"><div class="row g-4 g-lg-5">
<div class="col-lg-5"><div class="d-flex align-items-center gap-2 mb-3"><img src="images/logo.svg" width="44" height="44" alt=""><div><b class="text-white fs-5 d-block lh-1">EduTutor</b><small style="color:#a9d4b8">Rishu Rishav</small></div></div><p class="small ft-p">Simple science video lessons, PDF notes and tests for Class 8, 9 and 10. Just ₹500 per subject.</p><div class="soc"><a href="https://wa.me/${WA}" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="bi bi-whatsapp"></i></a><a href="tel:+917479702636" aria-label="Call"><i class="bi bi-telephone-fill"></i></a><a href="mailto:${OWNER_EMAIL}" data-mail aria-label="Email us"><i class="bi bi-envelope-fill"></i></a></div></div>
<div class="col-6 col-lg-3"><h6 class="ft-h">Quick links</h6><ul class="ft-l"><li><a href="index.html">Home</a></li><li><a href="about.html">About founder</a></li><li><a href="courses.html">Courses</a></li><li><a href="mycourses.html">My dashboard</a></li><li><a href="reviews.html">Reviews</a></li><li><a href="contact.html">Contact</a></li></ul></div>
<div class="col-6 col-lg-4"><h6 class="ft-h">Contact us</h6><ul class="ft-l ft-c"><li><i class="bi bi-telephone-fill"></i><a href="tel:+917479702636">${PHONE}</a></li><li><i class="bi bi-envelope-fill"></i><a href="mailto:${OWNER_EMAIL}" data-mail style="word-break:break-all">${OWNER_EMAIL}</a></li><li><i class="bi bi-whatsapp"></i><a href="https://wa.me/${WA}" target="_blank" rel="noopener">Chat on WhatsApp</a></li><li><i class="bi bi-geo-alt-fill"></i><span>Bangalore, Karnataka</span></li></ul></div></div>
<div class="ft-bot"><span>© 2026 EduTutor – Rishu Rishav</span><span><i class="bi bi-shield-lock-fill"></i> Secure payments</span></div></div></footer>

<div class="cartbar" id="cartbar"><div class="container d-flex justify-content-between align-items-center"><div><b id="cc"></b><div class="small opacity-75" id="cs"></div></div>
<div class="d-flex align-items-center gap-3"><span class="fs-4 fw-bold" style="color:var(--yel)" id="ct"></span><button class="btn btn-sky px-4" onclick="checkout()">Checkout</button></div></div></div>

<div class="fab"><div class="callbox" id="callbox"><div class="cb-h"><button class="btn-close" onclick="toggleCall()" aria-label="Close"></button><div class="d-flex align-items-center gap-3"><span class="cb-ic"><i class="bi bi-headset"></i></span><div><b class="d-block">Have questions?</b><small style="opacity:.85">Our team will call you back</small></div></div></div>
<form class="cb-b" onsubmit="return callReq(event)"><div class="fld"><i class="bi bi-person"></i><input id="cn" placeholder=" " required><label for="cn">Your name</label></div><div class="fld"><i class="bi bi-phone"></i><input id="cp" placeholder=" " pattern="[0-9]{10}" required><label for="cp">Mobile number</label></div><button class="btn btn-sky w-100">Request a call back <i class="bi bi-telephone-outbound"></i></button><a class="cb-or" href="tel:+917479702636">or call us @ ${PHONE}</a></form></div>
<button class="fab-call" onclick="toggleCall()" aria-label="Request a call back"><i class="bi bi-headset"></i></button>
<a class="fab-wa" href="https://wa.me/${WA}?text=Hi%20Rishu%20Sir%2C%20I%20want%20to%20know%20about%20the%20science%20courses" target="_blank" rel="noopener" aria-label="WhatsApp"><i class="bi bi-whatsapp"></i></a></div>

<div class="modal fade" id="authModal" tabindex="-1"><div class="modal-dialog modal-fullscreen"><div class="modal-content auth2"><div class="row g-0 min-vh-100">
<div class="col-lg-6 d-none d-lg-flex authL"><span class="blob" style="width:300px;height:300px;background:#a8e6b8;left:-80px;top:-60px"></span><span class="blob" style="width:260px;height:260px;background:#e4f7a0;right:-60px;bottom:-60px;animation-delay:2s"></span>
<div class="d-flex align-items-center gap-2 position-relative"><img src="images/logo.svg" width="48" alt=""><div><b class="fs-4" style="color:var(--navy)">EduTutor</b><div class="small text-muted">Rishu Rishav</div></div></div>
<div class="achip align-self-start position-relative"><i class="bi bi-circle-fill text-success small"></i> Class 8, 9 and 10 Science</div>
<h2 class="position-relative">Learn science,<br><em>one chapter</em><br>at a time.</h2>
<p class="text-muted position-relative">Topic-wise video lectures, PDF notes and chapter tests with instant marks. All in one place.</p>
<div class="d-flex gap-3 flex-wrap position-relative"><div class="astat"><b>15</b><small>Chapters</small></div><div class="astat" style="animation-delay:1s"><b>3</b><small>Classes</small></div><div class="astat" style="animation-delay:2s"><b>₹500</b><small>Per subject</small></div></div>
<div class="d-flex gap-2 flex-wrap position-relative"><span class="achip"><i class="bi bi-play-circle text-primary"></i> Video lectures</span><span class="achip"><i class="bi bi-file-earmark-pdf text-primary"></i> PDF notes</span><span class="achip"><i class="bi bi-clipboard-check text-primary"></i> MCQ tests</span><span class="achip"><i class="bi bi-whatsapp text-success"></i> WhatsApp doubts</span></div>
<div class="achip align-self-start position-relative"><span class="text-warning">★★★★★</span> Rated 4.9/5 by students (sample)</div></div>
<div class="col-lg-6 authR"><button class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button><div class="authbox">
<h2 class="fw-bold text-center mb-1" style="color:var(--navy)">Welcome</h2><p class="text-center text-muted mb-3">Login or register to start learning</p>
<ul class="nav nav-pills nav-fill mb-3"><li class="nav-item"><button class="nav-link active" id="logTab" data-bs-toggle="pill" data-bs-target="#tLogin">Login</button></li><li class="nav-item"><button class="nav-link" id="regTab" data-bs-toggle="pill" data-bs-target="#tReg">Register</button></li></ul>
<div class="tab-content"><div class="tab-pane fade show active" id="tLogin"><form id="fEmail" onsubmit="return doLogin(event)"><div class="fld"><i class="bi bi-envelope"></i><input type="email" id="le" placeholder=" " required><label for="le">Email address</label></div><div class="fld"><i class="bi bi-lock"></i><input type="password" id="lp" placeholder=" " required><label for="lp">Password</label><button type="button" class="eyebtn" onclick="eye('lp',this)"><i class="bi bi-eye"></i></button></div><div class="d-flex justify-content-between small mb-3"><span><label class="m-0"><input type="checkbox" checked> Remember me</label></span><a href="#" onclick="alert('Forgot your password? Please WhatsApp Rishu Sir on '+PHONE+' to reset it.');return false">Forgot password?</a></div><button class="btn btn-sky w-100 py-2">Login</button></form>
</div>
<div class="tab-pane fade" id="tReg"><form onsubmit="return doReg(event)"><div class="fld"><i class="bi bi-person"></i><input id="rn" placeholder=" " required><label for="rn">Full name</label></div><div class="fld"><i class="bi bi-envelope"></i><input type="email" id="re" placeholder=" " required><label for="re">Email address</label></div><div class="fld"><i class="bi bi-phone"></i><input id="rm" placeholder=" " pattern="[0-9]{10}" required><label for="rm">Mobile (10 digits)</label></div><div class="fld"><i class="bi bi-lock"></i><input type="password" id="rp" placeholder=" " minlength="6" required><label for="rp">Password (min 6)</label><button type="button" class="eyebtn" onclick="eye('rp',this)"><i class="bi bi-eye"></i></button></div><button class="btn btn-sky w-100 py-2">Create account</button></form></div></div>
<p class="text-center small text-muted mt-3 mb-0">New here? Please register first, then login.</p></div></div></div></div></div></div>
<div class="modal fade" id="co" tabindex="-1" aria-hidden="true"><div class="modal-dialog modal-lg modal-dialog-centered modal-dialog-scrollable modal-fullscreen-sm-down"><div class="modal-content co-content">
<form id="f" class="co-form" onsubmit="return pay(event)">
<div class="modal-header"><h5 class="modal-title fw-bold">Student details</h5><button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button></div>
<div class="modal-body"><div class="row g-2">
${[["name","Student name","col-md-6",null,'autocomplete="name"'],["parent","Parent / guardian name","col-md-6",null,'autocomplete="off"'],["phone","Student mobile","col-md-6","[0-9]{10}",'inputmode="numeric" maxlength="10" autocomplete="tel-national"'],["pphone","Parent mobile (WhatsApp)","col-md-6","[0-9]{10}",'inputmode="numeric" maxlength="10" autocomplete="off"'],["email","Email","col-md-6",null,'inputmode="email" autocomplete="email"']].map(x => `<div class="${x[2]}"><div class="form-floating"><input name="${x[0]}" type="${x[0]==="email"?"email":"text"}" ${x[3]?`pattern="${x[3]}"`:""} ${x[4]||""} class="form-control" placeholder="${x[1]}" required><label>${x[1]}</label></div></div>`).join("")}
<div class="col-6 col-md-3"><div class="form-floating"><select name="cls" class="form-select" required><option>8</option><option>9</option><option selected>10</option><option>11</option><option>12</option></select><label>Class</label></div></div>
<div class="col-6 col-md-3"><div class="form-floating"><select name="board" class="form-select"><option>CBSE</option><option>ICSE</option><option>State board</option><option>Other</option></select><label>Board</label></div></div>
<div class="col-12"><div class="form-floating"><input name="school" class="form-control" placeholder="School" autocomplete="off" required><label>School name</label></div></div>
<div class="col-12"><div class="form-floating"><textarea name="addr" class="form-control" style="height:84px" placeholder="Address" autocomplete="street-address" required></textarea><label>Full address</label></div></div>
<div class="col-md-4"><div class="form-floating"><input name="city" class="form-control" placeholder="City" autocomplete="address-level2" required><label>City</label></div></div>
<div class="col-6 col-md-4"><div class="form-floating"><input name="state" class="form-control" placeholder="State" autocomplete="address-level1" required><label>State</label></div></div>
<div class="col-6 col-md-4"><div class="form-floating"><input name="pin" class="form-control" placeholder="Pincode" inputmode="numeric" maxlength="6" pattern="[0-9]{6}" autocomplete="postal-code" required><label>Pincode</label></div></div>
<div class="col-12 mt-2"><div class="sum" id="sum"></div></div></div></div>
<div class="modal-footer flex-column"><button class="btn btn-sky w-100 py-2" id="payBtn"></button><small class="text-muted text-center">Demo payment. Razorpay will be connected with PHP and settles directly to your bank account.</small></div></form></div></div></div>`;

/* ===== LOADER + AUTO LOGIN POPUP ===== */
window.addEventListener("load", () => setTimeout(() => {
  $("loader").classList.add("hide");
  if (!user && !sessionStorage.getItem("authShown")) { sessionStorage.setItem("authShown","1"); setTimeout(() => showAuth(), 400) }
}, 1500));
function showAuth(tab){ bootstrap.Modal.getOrCreateInstance($("authModal")).show(); if (tab === "reg") bootstrap.Tab.getOrCreateInstance($("regTab")).show() }

/* ===== AUTH (dummy; replace with PHP login/register API) ===== */
function drawAuth(){
  const A = $("authArea");
  if (!user) { A.innerHTML = `<button class="btn btn-outline-dark btn-sm" onclick="showAuth()">Login</button><button class="btn btn-navy btn-sm d-none d-sm-inline-block" onclick="showAuth('reg')">Register</button>`; return }
  const fn = esc(user.name.split(" ")[0]);
  A.innerHTML = `<a class="btn btn-outline-dark btn-sm d-none d-lg-inline-flex align-items-center gap-1" href="mycourses.html"><i class="bi bi-collection-play"></i> My dashboard</a><button class="btn btn-navy btn-sm lgo" onclick="logout()" aria-label="Logout"><span class="d-none d-sm-inline">${fn} · </span>Logout</button>`;
}
const hp = p => { let h = 5381; for (const c of String(p)) h = ((h << 5) + h + c.charCodeAt(0)) | 0; return "h" + (h >>> 0).toString(36) }; /* demo hash; real site: PHP password_hash() */
const getRec = em => g("et_u_" + em, null) || g("et_u_" + em.toLowerCase(), null);
function doLogin(e){ e.preventDefault(); const em = $("le").value.trim().toLowerCase(), pw = $("lp").value, rec = getRec(em);
  if (!rec) { alert("This email is not registered. Registration is necessary first. Please create your account, then login."); $("re").value = em; bootstrap.Tab.getOrCreateInstance($("regTab")).show(); return false }
  if (rec.pw && rec.pw !== hp(pw)) { alert("Wrong password. Please try again."); return false }
  if (!rec.pw) { rec.pw = hp(pw); s("et_u_" + em, rec) }
  user = {name:rec.name, email:rec.email, mobile:rec.mobile}; finishAuth(); return false }
function doReg(e){ e.preventDefault(); const em = $("re").value.trim().toLowerCase();
  if (getRec(em)) { alert("This email is already registered. Please login."); $("le").value = em; bootstrap.Tab.getOrCreateInstance($("logTab")).show(); return false }
  const rec = {name:$("rn").value.trim(), email:em, mobile:$("rm").value.trim(), pw:hp($("rp").value), joined:new Date().toLocaleString("en-IN")};
  s("et_u_" + em, rec); user = {name:rec.name, email:rec.email, mobile:rec.mobile}; finishAuth(); return false }
function finishAuth(){ s("et_user", user); loadOwned(); bootstrap.Modal.getInstance($("authModal")).hide(); drawNav(); drawNav(); drawAuth(); drawSubj(PAGE === "courses"); cartUI(); if (cart.length) setTimeout(checkout, 400); else if (PAGE === "mycourses" || PAGE === "learn") setTimeout(() => location.reload(), 350) }
function logout(){ user = null; s("et_user", null); location.href = "index.html" }

/* ===== SUBJECT CARDS + CART ===== */
function drawSubj(full){
  const t = $("subjCards"); if (!t) return;
  t.innerHTML = Object.entries(SUBJ).map(([k,x]) => { const o = owned.includes(k), sel = cart.includes(k);
    return `<div class="col-md-4 rv"><div class="subj ${sel?"sel":""}">${o?'<span class="own">Purchased</span>':""}
    <div class="ico" style="background:${x.c}"><i class="bi ${x.ic}"></i></div><h4 class="fw-bold">${x.n}</h4>
    <p class="text-muted small">${SD[k]}<br><b>${x.ch.length} chapters</b> · video lecture, PDF notes and test in every chapter.</p>
    <div class="price">${inr(PRICE)} <small>/ subject</small></div>
    <div class="d-grid gap-2 mt-3">${o ? `<a class="btn btn-sky" href="learn.html?s=${k}">Start learning</a>` : `<button class="btn ${sel?"btn-success":"btn-sky"}" onclick="toggle('${k}')">${sel?'<i class="bi bi-check2"></i> Added to cart':"Add to cart"}</button>`}
    ${full ? `<button class="btn btn-outline-dark btn-sm" data-bs-toggle="collapse" data-bs-target="#c-${k}">View ${x.ch.length} chapters</button>` : `<a class="btn btn-outline-dark btn-sm" href="courses.html">View course details</a>`}</div>
    ${full ? `<div class="collapse mt-3" id="c-${k}">${x.ch.map((c,i) => `<div class="cl"><i class="bi bi-play-circle"></i>${i+1}. ${c}</div>`).join("")}</div>` : ""}</div></div>`; }).join("");
  observe();
}
function toggle(k){ cart = cart.includes(k) ? cart.filter(x => x !== k) : [...cart, k]; s("et_cart", cart); drawSubj(PAGE === "courses"); cartUI() }
function cartUI(){
  const show = cart.length && PAGE !== "learn";
  $("cartbar").classList.toggle("show", !!show); document.body.classList.toggle("has-cart", !!show);
  $("cc").textContent = cart.length + (cart.length === 1 ? " subject" : " subjects") + " selected";
  $("cs").textContent = cart.map(k => SUBJ[k].n).join(" + "); $("ct").textContent = inr(cart.length * PRICE);
}

/* ===== CHECKOUT (dummy; replace with Razorpay + PHP verify) ===== */
function checkout(){
  if (!user) { showAuth(); return }
  $("sum").innerHTML = cart.map(k => `<div class="d-flex justify-content-between"><span>${SUBJ[k].n}</span><b>${inr(PRICE)}</b></div>`).join("") + `<hr class="my-2"><div class="d-flex justify-content-between fs-5"><b>Total</b><b>${inr(cart.length*PRICE)}</b></div>`;
  $("payBtn").textContent = "Pay " + inr(cart.length * PRICE);
  const f = $("f"); if (!f.name.value) f.name.value = user.name || ""; if (!f.email.value) f.email.value = user.email || "";
  bootstrap.Modal.getOrCreateInstance($("co")).show();
}
async function pay(e){
  e.preventDefault(); const f = $("f"), d = Object.fromEntries(new FormData(f)), btn = $("payBtn"), old = btn.textContent;
  btn.disabled = true; btn.textContent = "Processing payment…";
  /* TODO: PHP creates Razorpay order -> checkout popup -> server verifies signature -> save to MySQL */
  const subs = cart.map(k => SUBJ[k].n).join(", "), amt = cart.length * PRICE, when = new Date().toLocaleString("en-IN"), oid = "ET-" + Date.now().toString(36).toUpperCase();
  const o = g("et_orders", []); o.push({...d, id:oid, subjects:subs, paid:amt, date:when}); s("et_orders", o);
  owned = [...new Set([...owned, ...cart])]; s(UK("et_own"), owned); cart = []; s("et_cart", cart);
  const reply = `Dear ${d.name},\n\nYour payment of ${inr(amt)} has been received successfully. Welcome to ${SITE}!\n\nOrder ID: ${oid}\nCourse(s): ${subs}\nDate: ${when}\n\nYour course is now unlocked. Log in with this email address and open "My Courses" to start learning: ${siteUrl()}mycourses.html\n\nYou will get topic-wise video lectures, PDF notes, chapter tests and certificates with lifetime access. For any doubt, message us on WhatsApp: ${PHONE}.\n\nWarm regards,\nRishu Rishav\nFounder & CEO, EduTutor\n${PHONE} | ${OWNER_EMAIL}`;
  const ok = await sendMail(`New enrolment ${oid}: ${d.name} – ${subs} (${inr(amt)})`, {"Order ID":oid, "Student Name":d.name, "Parent / Guardian":d.parent, "Student Mobile":d.phone, "Parent Mobile (WhatsApp)":d.pphone, "Reply on WhatsApp":"https://wa.me/91" + d.pphone, email:d.email, "Class":d.cls + " (" + d.board + ")", "School":d.school, "Address":`${d.addr}, ${d.city}, ${d.state} - ${d.pin}`, "Course(s) purchased":subs, "Amount paid":inr(amt), "Paid on":when}, reply);
  btn.disabled = false; btn.textContent = old; bootstrap.Modal.getOrCreateInstance($("co")).hide();
  const wa = waLink(`Hello Rishu Sir, I have successfully enrolled on ${SITE}.\n\nOrder ID: ${oid}\nStudent: ${d.name} (Class ${d.cls})\nCourse(s): ${subs}\nAmount paid: ${inr(amt)}\n\nPlease confirm my enrolment. Thank you!`);
  successPop("Payment successful", `${inr(amt)} paid for ${subs}. Order ID ${oid}. Your course is unlocked.` + (ok ? ` A confirmation email has been sent to ${d.email}.` : " Your enrolment is saved."), () => location.href = "mycourses.html", {wa, waLabel:"Send confirmation on WhatsApp"}); return false;
}

/* ===== EMAIL + WHATSAPP HELPERS ===== */
const waLink = (txt, num) => `https://wa.me/${num || WA}?text=${encodeURIComponent(txt)}`;
const siteUrl = () => location.href.replace(/[#?].*$/, "").replace(/[^/]*$/, "");
/* Sends a professional email to the owner (and an auto-reply to the student when an email is given) through FormSubmit.
   First time only: FormSubmit sends one activation mail to OWNER_EMAIL. Click "Activate" in it. */
async function sendMail(subject, fields, autoreply){
  const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 12000);
  try {
    const body = {_subject: subject, _template: "table", _captcha: "false", ...fields};
    if (autoreply && fields.email) body._autoresponse = autoreply;
    const r = await fetch("https://formsubmit.co/ajax/" + OWNER_EMAIL, {method:"POST", headers:{"Content-Type":"application/json", "Accept":"application/json"}, body:JSON.stringify(body), signal:ctl.signal});
    const j = await r.json().catch(() => ({})); return r.ok && j.success !== "false" && j.success !== false;
  } catch(e){ return false } finally { clearTimeout(tm) }
}
const waCtx = () => { const c = new URLSearchParams(location.search).get("c"); return ({home:"your science courses for Class 8, 9 and 10", courses:"your Class 8, 9 and 10 science courses and fees", class:c ? `the Class ${c} Science course` : "the class-wise science course", about:"EduTutor and your teaching method", reviews:"your science courses", contact:"your science courses and admission", learn:"my course. I have a doubt", mycourses:"my enrolled course"})[PAGE] || "your science courses" };
const waDefault = () => `Hello Rishu Sir, ${user ? "I am " + user.name + ". " : ""}I want to know more about ${waCtx()}. Please share the details.`;

/* ===== SUCCESS POPUP (Google Pay style) ===== */
function successPop(title, msg, cb, o = {}){
  const old = $("gpay"); if (old) old.remove();
  const d = document.createElement("div"); d.id = "gpay"; d.className = "gpay";
  const dots = Array.from({length:16}, (_, i) => `<i style="--a:${i*22.5}deg;--d:${.55+Math.random()*.5}s;background:${["#1a8a50","#c7f03f","#f0567a","#0aa5a5","#34a853"][i%5]}"></i>`).join("");
  d.innerHTML = `<div class="gp-box"><div class="gp-top"><div class="gp-ring"><span class="r1"></span><span class="r2"></span>${dots}<svg viewBox="0 0 52 52" class="gp-tick"><circle class="gp-c" cx="26" cy="26" r="24"/><path class="gp-p" d="M14 27l8 8 16-17"/></svg></div></div><div class="gp-body"><h2>${esc(title)}</h2><p>${esc(msg)}</p><div class="gp-time"><i class="bi bi-clock"></i> ${new Date().toLocaleString("en-IN")}</div>${o.wa ? `<a class="gp-wa" href="${o.wa}" target="_blank" rel="noopener"><i class="bi bi-whatsapp"></i> ${o.waLabel || "Continue on WhatsApp"}</a>` : ""}<button type="button" class="gp-done" id="gpDone">Done</button></div></div>`;
  document.body.append(d); requestAnimationFrame(() => d.classList.add("show"));
  try { const A = new (window.AudioContext || window.webkitAudioContext)(), t = A.currentTime; [[784,0],[1175,.12]].forEach(([f,o]) => { const os = A.createOscillator(), gn = A.createGain(); os.frequency.value = f; os.connect(gn); gn.connect(A.destination); gn.gain.setValueAtTime(.0001, t+o); gn.gain.exponentialRampToValueAtTime(.18, t+o+.02); gn.gain.exponentialRampToValueAtTime(.0001, t+o+.35); os.start(t+o); os.stop(t+o+.4) }) } catch(e){}
  const close = () => { if (!$("gpay")) return; d.classList.remove("show"); setTimeout(() => { d.remove(); if (cb) cb() }, 300) };
  $("gpDone").onclick = close; if (!o.wa) setTimeout(close, 6000);
}

/* ===== CALL BACK ===== */
function toggleCall(){ $("callbox").classList.toggle("open") }
async function callReq(e){ e.preventDefault(); const f = e.target, n = $("cn").value.trim(), p = $("cp").value.trim(), btn = f.querySelector("button.btn-sky"), old = btn.innerHTML, when = new Date().toLocaleString("en-IN");
  btn.disabled = true; btn.innerHTML = "Sending…";
  const c = g("et_calls", []); c.push({name:n, phone:p, date:when}); s("et_calls", c);
  const ok = await sendMail(`Call back request from ${n} – ${SITE}`, {"Student Name":n, "Mobile":p, "Reply on WhatsApp":"https://wa.me/91" + p, "Request type":"Call back request", "Source page":PAGE, "Received on":when});
  f.reset(); btn.disabled = false; btn.innerHTML = old; toggleCall();
  successPop("Thank you, " + n.split(" ")[0] + "!", "Your call back request is received. Our team will call you on " + p + " soon." + (ok ? "" : " (We have saved your request.)"), null, {wa:waLink(`Hello Rishu Sir, I am ${n}. I requested a call back on ${p}. I want to know more about ${waCtx()}.`), waLabel:"Message us on WhatsApp"}); return false }

/* ===== LEARN PAGE (chapter playlist) ===== */
let cs = "physics", cch = 0;
function initLearn(){
  if (!$("chs")) return; const q = new URLSearchParams(location.search).get("s"); cs = SUBJ[q] ? q : (owned[0] || "physics"); drawLearn();
}
function drawLearn(){
  const x = SUBJ[cs];
  $("tabs").innerHTML = Object.entries(SUBJ).map(([k,v]) => `<button class="btn ${k===cs?"btn-navy":"btn-outline-dark"} btn-sm" onclick="cs='${k}';cch=0;drawLearn()">${v.n}${owned.includes(k)?"":' <i class="bi bi-lock-fill"></i>'}</button>`).join("");
  $("pl").textContent = x.n + " playlist – 10 chapters";
  $("chs").innerHTML = x.ch.map((t,i) => { const open = owned.includes(cs) || i === 0;
    return `<div class="ch ${i===cch?"on":""} ${open?"":"lock"}" onclick="cch=${i};drawLearn()"><span class="n">${open?i+1:'<i class="bi bi-lock-fill"></i>'}</span><span>${t}</span><small>${25+i*3} min</small></div>` }).join("");
  const open = owned.includes(cs) || cch === 0;
  $("lt").textContent = `Chapter ${cch+1}: ${x.ch[cch]}`;
  $("ls").textContent = open ? (owned.includes(cs) ? "Lecture ready to play" : "Free demo lecture") : "Buy this subject for ₹500 to unlock all 10 chapters.";
  $("player").innerHTML = open ? '<i class="bi bi-play-circle-fill"></i><small>Video embeds here (Vimeo / Bunny / YouTube unlisted)</small>'
    : `<i class="bi bi-lock-fill"></i><div class="mb-2">This chapter is locked</div><button class="btn btn-sky btn-sm" onclick="if(!cart.includes('${cs}')){cart.push('${cs}');s('et_cart',cart)}location.href='courses.html'">Unlock ${x.n} – ₹500</button>`;
}

/* ===== REVIEWS ===== */
const allReviews = () => [...g("et_reviews", []), ...SEED_REVIEWS];
function revCard(r){ return `<div class="col-md-6 col-lg-4 rv"><div class="review"><div class="text-warning mb-2">${"★".repeat(r.r)}${"☆".repeat(5-r.r)}</div><p>${esc(r.t)}</p><div class="d-flex align-items-center"><span class="av">${esc(r.name[0].toUpperCase())}</span><div><b>${esc(r.name)}</b><div class="small text-muted">${esc(r.cls)}</div></div></div></div></div>` }
function drawReviews(){
  if ($("revList")) $("revList").innerHTML = allReviews().map(revCard).join("");
  if ($("revHome")) $("revHome").innerHTML = SEED_REVIEWS.slice(0,3).map(revCard).join("");
  observe();
}
function addReview(e){ e.preventDefault(); const f = e.target, a = g("et_reviews", []); a.unshift({name:f.name.value, cls:f.cls.value, r:+f.r.value, t:f.t.value}); s("et_reviews", a); f.reset(); drawReviews(); successPop("Thank you!", "Your review has been submitted."); return false }

/* ===== CONTACT + ADMIN ===== */
async function sendMsg(e){ e.preventDefault(); const f = e.target, btn = f.querySelector(".sendbtn"), old = btn.innerHTML, when = new Date().toLocaleString("en-IN");
  const n = f.name.value.trim(), ph = f.phone.value.trim(), em = (f.email ? f.email.value.trim() : ""), cl = f.cls ? f.cls.value : "", ms = f.msg.value.trim(), first = n.split(" ")[0];
  btn.disabled = true; btn.innerHTML = "Sending…";
  const m = g("et_msgs", []); m.push({name:n, phone:ph, msg:(cl ? "[Class " + cl + "] " : "") + ms, date:when}); s("et_msgs", m);
  const reply = `Dear ${n},\n\nThank you for contacting ${SITE}. We have received your enquiry${cl ? " for Class " + cl + " Science" : ""} and our team will call you on ${ph} within 24 hours.\n\nYour message:\n"${ms}"\n\nFor a faster reply, you can also message us on WhatsApp: ${PHONE}.\n\nWarm regards,\nRishu Rishav\nFounder & CEO, EduTutor\n${PHONE} | ${OWNER_EMAIL}`;
  const ok = await sendMail(`New enquiry from ${n}${cl ? " (Class " + cl + ")" : ""} – ${SITE}`, {"Student Name":n, "Mobile":ph, "Reply on WhatsApp":"https://wa.me/91" + ph, "Class":cl ? "Class " + cl : "Not selected", "Message":ms, "Source page":"Contact form", "Received on":when, ...(em ? {email:em} : {})}, reply);
  f.reset(); btn.disabled = false; btn.innerHTML = old;
  successPop("Thank you, " + first + "!", "Your message is sent successfully. We will contact you soon on " + ph + "." + (ok && em ? " A confirmation email has been sent to " + em + "." : ""), null, {wa:waLink(`Hello Rishu Sir, I am ${n}${cl ? " (Class " + cl + ")" : ""}. I want to know more about ${waCtx()}.\n\nMy message: ${ms}\n\nMy mobile: ${ph}`), waLabel:"Also message us on WhatsApp"}); return false }

/* ===== ANIMATIONS: scroll reveal, counters, banner slider ===== */
const io = new IntersectionObserver(es => es.forEach(en => en.target.classList.toggle("in", en.isIntersecting)), {threshold:.12, rootMargin:"0px 0px -5% 0px"});
function observe(){ document.querySelectorAll(".rv,.rl,.rr,.rz").forEach(el => io.observe(el)) }
const co = new IntersectionObserver(es => es.forEach(en => { if (!en.isIntersecting) return; co.unobserve(en.target);
  const el = en.target, end = +el.dataset.count, suf = el.dataset.suf || "", t0 = performance.now();
  (function tick(t){ const p = Math.min((t - t0) / 1400, 1); el.textContent = Math.round(end * p) + suf; if (p < 1) requestAnimationFrame(tick) })(t0) }), {threshold:.5});
document.querySelectorAll("[data-count]").forEach(el => co.observe(el));
(function slider(){
  const sl = document.querySelectorAll(".slide"); if (!sl.length) return; let i = 0;
  const d = $("dots"); d.innerHTML = [...sl].map((_, n) => `<i onclick="show(${n})"></i>`).join("");
  window.show = n => { i = n; sl.forEach((x, k) => x.classList.toggle("on", k === n)); [...d.children].forEach((x, k) => x.classList.toggle("on", k === n)) };
  show(0); setInterval(() => show((i + 1) % sl.length), 4500);
})();

drawNav(); drawAuth(); drawSubj(PAGE === "courses"); cartUI(); drawReviews(); initLearn(); observe();

function eye(id,b){ const i=$(id); i.type=i.type==="password"?"text":"password"; b.innerHTML=i.type==="password"?'<i class="bi bi-eye"></i>':'<i class="bi bi-eye-slash"></i>' }

{ const f = g("et_flash", null); if (f) { try { localStorage.removeItem("et_flash") } catch(e){} setTimeout(() => toast('<i class="bi bi-check-circle-fill"></i> ' + f), 1700) } }

/* ===== WHATSAPP: every WhatsApp button opens with a ready message ===== */
document.querySelectorAll('a[href^="https://wa.me/"]').forEach(a => { if (!a.dataset.keep) a.href = waLink(waDefault()) });

/* ===== EMAIL LINKS: opens Gmail on desktop, the mail app on phones, with a ready subject and message ===== */
(function(){
  const sub = "Enquiry about EduTutor science courses";
  const body = () => `Dear Rishu Sir,\n\nI want to know more about ${waCtx()}.\n\nName: ${user ? user.name : ""}\nClass: \nMobile: \n\nThank you.`;
  const mt = () => `mailto:${OWNER_EMAIL}?subject=${encodeURIComponent(sub)}&body=${encodeURIComponent(body())}`;
  document.querySelectorAll("a[data-mail]").forEach(a => a.href = mt());
  document.addEventListener("click", e => {
    const a = e.target.closest("a[data-mail]"); if (!a) return;
    if (matchMedia("(hover:hover) and (pointer:fine)").matches) { e.preventDefault(); open(`https://mail.google.com/mail/?view=cm&fs=1&to=${OWNER_EMAIL}&su=${encodeURIComponent(sub)}&body=${encodeURIComponent(body())}`, "_blank", "noopener") }
  });
})();


/* ===== IMAGE FALLBACKS: if a photo/logo file is missing the page still looks proper ===== */
(function(){
  const LOGO = "data:image/svg+xml;utf8," + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#0b3d2a"/><text x="32" y="43" font-family="Arial" font-weight="700" font-size="28" fill="#c7f03f" text-anchor="middle">ET</text></svg>');
  const fix = im => { const src = im.getAttribute("src") || "", n = +(im.dataset.fb || 0);
    if (/ceo/i.test(src)) { if (n === 0 && !/ceo-full/.test(src)) { im.dataset.fb = 1; im.src = "images/ceo-full.jpg"; return } if (n < 2) { im.dataset.fb = 2; im.src = "images/ceo-placeholder.svg" } }
    else if (/logo/i.test(src) && n < 1) { im.dataset.fb = 1; im.src = LOGO } };
  document.addEventListener("error", e => { if (e.target && e.target.tagName === "IMG") fix(e.target) }, true);
  document.querySelectorAll("img").forEach(im => { if (im.complete && im.naturalWidth === 0 && im.getAttribute("src")) fix(im) });
})();
