function certRec(id){return g(UK("et_certs"),[]).find(c=>c.id===id)}
function drawCert(r){
const W=1754,H=1240,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
const NAVY="#0b3d2a",BLUE="#1a8a50",GOLD="#d99a00",GOLD2="#ffc933",MUT="#5b6f63",SERIF='Georgia,"Times New Roman",serif',SANS="Arial,Helvetica,sans-serif";
const T=(t,y,f,col,ls,px)=>{x.font=f;x.fillStyle=col;x.textAlign="center";x.textBaseline="middle";try{x.letterSpacing=ls||"0px"}catch(e){}x.fillText(t,px||W/2,y);try{x.letterSpacing="0px"}catch(e){}};
const fit=(t,y,sz,wt,fam,col,mw)=>{let s=sz;x.font=`${wt} ${s}px ${fam}`;while(x.measureText(t).width>mw&&s>24){s-=2;x.font=`${wt} ${s}px ${fam}`}T(t,y,`${wt} ${s}px ${fam}`,col)};
const line=(x1,y1,x2,y2,col,w)=>{x.strokeStyle=col;x.lineWidth=w;x.beginPath();x.moveTo(x1,y1);x.lineTo(x2,y2);x.stroke()};
const diamond=(cx,cy,s,col)=>{x.fillStyle=col;x.beginPath();x.moveTo(cx,cy-s);x.lineTo(cx+s,cy);x.lineTo(cx,cy+s);x.lineTo(cx-s,cy);x.fill()};
/* frame + background */
const g1=x.createLinearGradient(0,0,W,H);g1.addColorStop(0,NAVY);g1.addColorStop(1,BLUE);x.fillStyle=g1;x.fillRect(0,0,W,H);
const bg=x.createLinearGradient(0,0,0,H);bg.addColorStop(0,"#ffffff");bg.addColorStop(1,"#f4faf1");x.fillStyle=bg;x.fillRect(30,30,W-60,H-60);
x.globalAlpha=.045;x.strokeStyle=BLUE;x.lineWidth=3;for(let i=1;i<=9;i++){x.beginPath();x.arc(W/2,H/2+30,i*60,0,7);x.stroke()}x.globalAlpha=1;
x.strokeStyle=GOLD2;x.lineWidth=7;x.strokeRect(62,62,W-124,H-124);x.strokeStyle=BLUE;x.lineWidth=2;x.strokeRect(82,82,W-164,H-164);
[[30,30,1,1],[W-30,30,-1,1],[30,H-30,1,-1],[W-30,H-30,-1,-1]].forEach(([a,b,dx,dy])=>{x.fillStyle=NAVY;x.beginPath();x.moveTo(a,b);x.lineTo(a+dx*190,b);x.lineTo(a,b+dy*190);x.fill();x.fillStyle=GOLD2;x.beginPath();x.moveTo(a,b);x.lineTo(a+dx*105,b);x.lineTo(a,b+dy*105);x.fill();diamond(a+dx*128,b+dy*128,11,GOLD)});
/* header */
x.fillStyle=NAVY;x.beginPath();x.arc(W/2,150,46,0,7);x.fill();x.strokeStyle=GOLD2;x.lineWidth=4;x.beginPath();x.arc(W/2,150,54,0,7);x.stroke();
T("ET",152,"bold 38px "+SANS,"#fff","2px");
T("EDUTUTOR  ·  RISHU RISHAV",236,"bold 26px "+SANS,BLUE,"8px");
T("CERTIFICATE",335,"bold 124px "+SERIF,NAVY,"12px");
line(W/2-470,418,W/2-270,418,GOLD2,4);line(W/2+270,418,W/2+470,418,GOLD2,4);diamond(W/2-490,418,8,GOLD);diamond(W/2+490,418,8,GOLD);
T("OF ACHIEVEMENT",418,"bold 36px "+SANS,GOLD,"14px");
T("This certificate is proudly presented to",505,"italic 30px "+SERIF,MUT);
fit(r.name,607,100,"italic bold",SERIF,BLUE,1200);
line(W/2-450,664,W/2+450,664,GOLD2,4);diamond(W/2,664,10,GOLD);
T("for successfully completing the chapter",725,"30px "+SANS,MUT);
fit(r.t,803,62,"bold",SANS,NAVY,1300);
const pt=`Class ${r.c}  ·  ${r.sj}`;x.font="bold 32px "+SANS;const pw=x.measureText(pt).width+90;
x.fillStyle="#eef8ea";x.strokeStyle=BLUE;x.lineWidth=2;x.beginPath();x.roundRect?x.roundRect(W/2-pw/2,845,pw,60,30):x.rect(W/2-pw/2,845,pw,60);x.fill();x.stroke();
T(pt,876,"bold 32px "+SANS,BLUE);
T(`Chapter test score: ${r.sc} / ${r.n}   (${r.pc}%)`,945,"bold 30px "+SANS,"#10261a");
/* footer: signature, seal, id */
T("Rishu Rishav",1015,"italic bold 54px "+SERIF,NAVY,"0px",400);line(220,1050,580,1050,NAVY,2);
T("Founder & CEO, EduTutor",1085,"26px "+SANS,MUT,"0px",400);
T("Certificate ID",1000,"22px "+SANS,MUT,"2px",W-400);T(r.id,1040,"bold 36px "+SANS,NAVY,"0px",W-400);line(W-580,1068,W-220,1068,NAVY,2);T("Issued on "+r.date,1096,"24px "+SANS,MUT,"0px",W-400);
x.fillStyle="#e23b5b";x.beginPath();x.moveTo(W/2-48,1050);x.lineTo(W/2-10,1050);x.lineTo(W/2-30,1138);x.lineTo(W/2-52,1112);x.lineTo(W/2-84,1126);x.closePath();x.fill();
x.fillStyle=BLUE;x.beginPath();x.moveTo(W/2+48,1050);x.lineTo(W/2+10,1050);x.lineTo(W/2+30,1138);x.lineTo(W/2+52,1112);x.lineTo(W/2+84,1126);x.closePath();x.fill();
x.fillStyle=GOLD2;x.beginPath();for(let i=0;i<56;i++){const a=i*Math.PI/28,rr=i%2?80:90;x.lineTo(W/2+Math.cos(a)*rr,1010+Math.sin(a)*rr)}x.closePath();x.fill();
x.fillStyle=GOLD;x.beginPath();x.arc(W/2,1010,70,0,7);x.fill();x.strokeStyle="#fff";x.lineWidth=4;x.beginPath();x.arc(W/2,1010,60,0,7);x.stroke();
x.fillStyle=NAVY;x.beginPath();for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,rr=i%2?13:30;x.lineTo(W/2+Math.cos(a)*rr,996+Math.sin(a)*rr)}x.closePath();x.fill();
T("VERIFIED",1048,"bold 14px "+SANS,NAVY,"3px");
return c}
function certDl(id){const r=certRec(id);if(!r)return;drawCert(r).toBlob(b=>{const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="EduTutor-Certificate-"+r.id+".png";document.body.append(a);a.click();a.remove()},"image/png")}
function certPrint(id){const r=certRec(id);if(!r)return;const w=open("","_blank");if(!w)return;w.document.write(`<html><head><title>${r.id}</title><style>@page{size:A4 landscape;margin:0}body{margin:0}img{width:100%;display:block}</style></head><body><img src="${drawCert(r).toDataURL("image/png")}"></body></html>`);w.document.close();setTimeout(()=>w.print(),500)}
function certView(id){const r=certRec(id);if(!r)return;let m=$("certModal");
if(!m){document.body.insertAdjacentHTML("beforeend",`<div class="modal fade" id="certModal" tabindex="-1"><div class="modal-dialog modal-xl modal-dialog-centered"><div class="modal-content" style="border-radius:20px"><div class="modal-header"><h5 class="modal-title fw-bold"><i class="bi bi-award-fill text-warning"></i> Your certificate</h5><button class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button></div><div class="modal-body text-center"><img id="certImg" class="img-fluid rounded-3 shadow" alt="Certificate"></div><div class="modal-footer"><button class="btn btn-sky" id="certDlBtn"><i class="bi bi-download"></i> Download PNG</button><button class="btn btn-outline-dark" id="certPrBtn"><i class="bi bi-printer"></i> Print / Save as PDF</button></div></div></div></div>`);m=$("certModal")}
$("certImg").src=drawCert(r).toDataURL("image/png");$("certDlBtn").onclick=()=>certDl(id);$("certPrBtn").onclick=()=>certPrint(id);bootstrap.Modal.getOrCreateInstance(m).show()}
