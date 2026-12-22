const $=id=>document.getElementById(id);
const CAT={
male:[
[1,"0–5%","Extreme Shred",4,3,5,"Competition Only","danger",0,1,"Striated muscles, paper-thin skin, extreme vascularity."],
[2,"6–10%","Shredded",8,6,10,"Elite Athletic","",0,0,"Razor-sharp 6-pack, visible serratus and obliques."],
[3,"11–15%","Lean (Target)",13,11,15,"Men's Abs Zone","gold",1,0,"Clearly visible 6-pack abs, natural sustainable lean build."],
[4,"16–20%","Toned / Fit",18,16,20,"Fit & Healthy","",0,0,"Flat stomach with faint upper-ab outline."],
[5,"21–25%","Healthy Average",23,21,25,"Average Build","",0,0,"Smooth soft midsection with no visible abs."],
[6,"26–30%","Soft / Higher Fat",28,26,30,"Higher Fat","",0,0,"Fuller midsection, slight love handles, no definition."],
[7,"30–35%","Heavy / Fuller",32.5,30,35,"Full Build","",0,0,"Noticeably fuller waist and stomach, softer build."],
[8,">35%","Significant Excess",38,36,50,"High Fat Store","",0,0,"Substantial fullness around waist and stomach."]
],
female:[
[1,"0–5%","Critical / Unsafe",4,3,5,"Unsafe (<10–13%)","danger",0,1,"Below essential biological fat for women; unsafe."],
[2,"6–10%","Extreme Athletic",8,6,10,"Risky (<12% Peak)","danger",0,1,"Extreme competition peak near essential fat limits."],
[3,"11–15%","Elite Athletic",13,11,15,"Elite Lean","",0,0,"Very lean, sharply defined core and athletic lines."],
[4,"16–20%","Toned / Target",18,16,20,"Women's Abs Zone","gold",1,0,"Clearly visible abs, flat toned stomach, athletic build."],
[5,"21–25%","Fit / Average",23,21,25,"Healthy Average","",0,0,"Smooth flat-to-soft midsection, natural curves."],
[6,"26–30%","Soft / Curves",28,26,30,"Soft / Curves","",0,0,"Softer midsection, fuller curves, no ab lines."],
[7,"30–35%","Higher Fat / Fuller",32.5,30,35,"Higher Fat","",0,0,"Noticeably fuller midsection, hips, and waist."],
[8,">35%","Significant Excess",38,36,50,"Significant Fat","",0,0,"Substantial fullness across midsection and hips."]
]};
function svgFig(g,i){
const m=g==="male",u=g+i,cx=60,sy=44,wy=76,hy=95,ty=128;
const w=(m?[17,18.5,20,22,24.5,28,31.5,35.5]:[13,14,15,16.5,18.5,21.5,25,29.5])[i];
const c=(m?[29,28.5,28,28,28.5,30,32,34.5]:[20,20.5,21,21.5,22.5,24,26,28.5])[i];
const h=(m?[20,20.5,21.5,23,25,28,31,34]:[20,21.5,23,25,27.5,30.5,34,38])[i];
const a=(m?[7.5,7.5,7.2,7.2,7.6,8.2,9,10]:[5,5.2,5.4,5.6,6,6.8,7.6,8.6])[i];
const bc=[0,0,0,1,3,6.5,10,14][i],ao=(m?[.95,.85,.65,.25,.05,0,0,0]:[.85,.78,.65,.45,.08,0,0,0])[i];
const pg=(m&&i===2)||(!m&&i===3)?"#f59e0b":"#38bdf8";
const tp=`M${cx-c} ${sy}Q${cx-c*.92} 60,${cx-w} ${wy}Q${cx-h-bc*.25} 85,${cx-h} ${hy}H${cx+h}Q${cx+h+bc*.25} 85,${cx+w} ${wy}Q${cx+c*.92} 60,${cx+c} ${sy}Z`;
const sp=`M${cx-h} ${hy-3}H${cx+h}L${cx+h*.92} ${ty}H${cx+3}L${cx} ${hy+14}L${cx-3} ${ty}H${cx-h*.92}Z`;
const top=m?`<path d="M${cx-c+5} 57Q${cx-c*.45} 64,${cx-2} 59M${cx+c-5} 57Q${cx+c*.45} 64,${cx+2} 59" stroke="rgba(120,62,36,.45)" stroke-width="1.6" fill="none"/>`:`<path d="M${cx-c+2} 47L${cx-c+7} 40H${cx-8}Q${cx} 49,${cx+8} 40H${cx+c-7}L${cx+c-2} 47L${cx+w+2} 64H${cx-w-2}Z" fill="url(#cl${u})"/>`;
const abs=ao?`<g opacity="${ao}" fill="rgba(128,66,36,.35)"><rect x="51" y="67" width="7.5" height="6.5" rx="2.5"/><rect x="61.5" y="67" width="7.5" height="6.5" rx="2.5"/><rect x="51.5" y="75.5" width="7" height="6.5" rx="2.5"/><rect x="61.5" y="75.5" width="7" height="6.5" rx="2.5"/><rect x="52.5" y="84" width="6.2" height="7" rx="2.5"/><rect x="61.3" y="84" width="6.2" height="7" rx="2.5"/></g>`:"";
const hair=m?`<path d="M50 21Q60 11,70 21Q68 16,60 16Q52 16,50 21Z" fill="#2c1d15"/>`:`<circle cx="60" cy="13" r="6" fill="#2c1d15"/><path d="M49 23Q60 10,71 23Q69 16,60 16Q51 16,49 23Z" fill="#2c1d15"/>`;
return `<svg viewBox="0 0 120 156"><defs><linearGradient id="sk${u}" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f7c8a5"/><stop offset="55%" stop-color="#e3a67c"/><stop offset="100%" stop-color="#bc7d54"/></linearGradient><linearGradient id="cl${u}" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#334155"/><stop offset="100%" stop-color="#0f172a"/></linearGradient></defs><ellipse cx="60" cy="141" rx="42" ry="9" fill="#0b1220" stroke="${pg}" stroke-opacity=".7" stroke-width="1.5"/><path d="M${cx-c+2} 46Q${cx-c-a} 69,${cx-c-a*.4} 91M${cx+c-2} 46Q${cx+c+a} 69,${cx+c+a*.4} 91" stroke="url(#sk${u})" stroke-width="${a}" stroke-linecap="round" fill="none"/><rect x="55.5" y="33" width="9" height="11" rx="3" fill="#d89b72"/><ellipse cx="60" cy="24" rx="9.5" ry="11" fill="url(#sk${u})"/>${hair}<line x1="${cx-h*.45}" y1="126" x2="${cx-h*.42}" y2="138" stroke="url(#sk${u})" stroke-width="${a*1.15}" stroke-linecap="round"/><line x1="${cx+h*.45}" y1="126" x2="${cx+h*.42}" y2="138" stroke="url(#sk${u})" stroke-width="${a*1.15}" stroke-linecap="round"/><path d="${tp}" fill="url(#sk${u})"/>${abs}${top}<path d="${sp}" fill="url(#cl${u})"/></svg>`;
}
const S={n:"",g:"male",a:22,w:72,h:172,ac:1.55,cid:null,bf:23,r:1};
function go(k){[1,2,3].forEach(n=>{$("p"+n).classList.toggle("act",n===k);const e=$("si"+n);e.classList.toggle("act",n===k);e.classList.toggle("done",n<k);e.classList.toggle("clk",n<=k)});window.scrollTo({top:0,behavior:"smooth"})}
[1,2,3].forEach(n=>$("si"+n).onclick=()=>{if($("si"+n).classList.contains("clk"))go(n)});
document.querySelectorAll(".gc").forEach(el=>el.onclick=()=>{document.querySelectorAll(".gc").forEach(x=>x.classList.remove("sel"));el.classList.add("sel");if(S.g!==el.dataset.g){S.g=el.dataset.g;S.cid=null}});
$("pf").onsubmit=e=>{e.preventDefault();const n=$("un").value.trim(),a=+$("ua").value,w=+$("uw").value,h=+$("uh").value,ac=+$("uac").value;if(!n)return $("e1").textContent="Enter your name.";if(!(a>=15&&a<=85))return $("e1").textContent="Enter age 15–85.";if(!(w>=35&&w<=220))return $("e1").textContent="Enter weight 35–220 kg.";if(!(h>=120&&h<=230))return $("e1").textContent="Enter height 120–230 cm.";$("e1").textContent="";Object.assign(S,{n,a,w,h,ac});renderS2();go(2)};
function renderS2(){const m=S.g==="male";$("s2t").textContent=`Step 2: ${m?"Men's":"Women's"} 8-Category Estimator`;$("s2d").textContent=`Hi ${S.n}, tap your closest match. Target abs zone: ${m?"12–15%":"16–20%"}.`;const g=$("cg");g.innerHTML="";CAT[S.g].forEach((c,i)=>{const d=document.createElement("div");d.className=`bc${c[8]?" tz":""}${c[9]?" uz":""}${S.cid===c[0]?" sel":""}`;d.innerHTML=`<span class="tag ${c[7]}">${c[6]}</span><div class="br">${c[1]}</div><div class="bt">${c[2]}</div><div class="av">${svgFig(S.g,i)}</div><p class="bd">${c[10]}</p>`;d.onclick=()=>{S.cid=c[0];S.bf=c[3];document.querySelectorAll(".bc").forEach((x,j)=>x.classList.toggle("sel",j===i));$("bfs").min=c[4];$("bfs").max=c[5];$("bfs").value=c[3];$("bfv").textContent=c[3]+"%";$("ftc").textContent=`Selected ${c[1]} (midpoint ${c[3]}%). Slide to fine-tune.`;$("ft").classList.add("vis");$("calc").disabled=false};g.appendChild(d)});$("ft").classList.toggle("vis",S.cid!==null);$("calc").disabled=S.cid===null}
$("bfs").oninput=e=>{S.bf=+e.target.value;$("bfv").textContent=S.bf+"%"};
$("b1a").onclick=$("b1b").onclick=$("b1c").onclick=()=>go(1);$("b2").onclick=()=>go(2);$("calc").onclick=()=>{renderRes();go(3)};$("ps").oninput=e=>{S.r=+e.target.value;renderRes()};
function addW(w){const d=new Date();d.setDate(d.getDate()+Math.round(w*7));return d.toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}
function renderRes(){
const m=S.g==="male",t1=m?15:20,t2=m?12:16,fm=S.w*(S.bf/100),lbm=S.w-fm,bmi=S.w/((S.h/100)**2);
const bmr=(10*S.w)+(6.25*S.h)-(5*S.a)+(m?5:-161),tdee=bmr*S.ac;
const ms=(tb,rp)=>S.bf<=tb?{ok:1,tw:S.w,fl:0,wk:0}:{ok:0,tw:lbm/(1-tb/100),fl:S.w-lbm/(1-tb/100),wk:Math.log((lbm/(1-tb/100))/S.w)/Math.log(1-rp/100)};
const m1=ms(t1,S.r),m2=ms(t2,S.r),wkKg=S.w*(S.r/100),def=(wkKg*7700)/7,cal=Math.max(m?1400:1200,Math.round(tdee-def));
$("rh").textContent=`${S.n}'s 6-Pack Blueprint`;$("rs").textContent=`${m?"Male":"Female"} · ${S.a} yrs · ${S.h} cm · ${S.w} kg · Starting BF: ${S.bf}%`;
const al=$("al");al.className="al";
if((!m&&S.bf<12)||(m&&S.bf<=5)){al.classList.add("vis","w");al.innerHTML=`<strong>Health Notice:</strong> ${S.bf}% is at or below essential fat limits. Further fat loss is not recommended.`}
else if(m2.ok){al.classList.add("vis","s");al.innerHTML=`<strong>Already in Sharp Abs Zone:</strong> At ${S.bf}%, you are at or below ${t2}%. Focus on core hypertrophy and maintenance.`}
else if(m1.ok){al.classList.add("vis","s");al.innerHTML=`<strong>Already in Visible Abs Zone:</strong> At ${S.bf}%, you have crossed ${t1}%. Below is the cut to reach sharp ${t2}% definition.`}
$("lbm").textContent=lbm.toFixed(1)+" kg";$("fm").textContent=fm.toFixed(1)+" kg";$("fms").textContent=`${S.bf}% of ${S.w} kg`;
$("bmi").textContent=bmi.toFixed(1);$("bmic").textContent=bmi<18.5?"Underweight":bmi<25?"Normal":bmi<30?"Overweight":"Obese";
$("tdee").textContent=Math.round(tdee).toLocaleString("en-IN")+" kcal";$("bmr").textContent=`BMR: ${Math.round(bmr).toLocaleString("en-IN")} kcal`;
$("pvt").textContent=S.r.toFixed(1)+"%";$("pkh").textContent=`≈ ${wkKg.toFixed(2)} kg/wk initially (~${Math.round(def)} kcal/day deficit)`;
const pb=$("pbdg");pb.className="pbdg"+(S.r>1.6?" agg":S.r>1.2?" mod":"");pb.textContent=S.r<=1.2?"Sustainable · Best Muscle Retention":S.r<=1.6?"Balanced Cut":"Aggressive · Higher Muscle Loss Risk";
const fill=(p,o,tb)=>{$(p+"p").textContent=tb+"% BF";$(p+"w").textContent=o.ok?"0 weeks":o.wk.toFixed(1)+" weeks";$(p+"d").textContent=o.ok?"Already achieved":"Target: "+addW(o.wk);$(p+"f").textContent=o.fl.toFixed(1)+" kg";$(p+"t").textContent=o.tw.toFixed(1)+" kg"};
fill("m1",m1,t1);fill("m2",m2,t2);
$("ti").textContent=`To ${t1}%`;$("ts2").textContent=`To ${t2}%`;
$("ptb").innerHTML=[1,1.5,2].map(r=>{const a=ms(t1,r),b=ms(t2,r),df=Math.round((S.w*(r/100)*7700)/7);return `<tr class="${Math.abs(S.r-r)<.06?"hl":""}"><td><strong>${r.toFixed(1)}%/wk</strong></td><td>${a.ok?"Done":a.wk.toFixed(1)+" wks"}</td><td>${b.ok?"Done":b.wk.toFixed(1)+" wks"}</td><td>~${df.toLocaleString("en-IN")} kcal</td></tr>`}).join("");
$("nl").innerHTML=`<div class="ni"><span>Target Daily Calories</span><strong>${(m2.ok?Math.round(tdee):cal).toLocaleString("en-IN")} kcal</strong></div><div class="ni"><span>Daily Protein (2.0–2.2 g/kg LBM)</span><strong>${Math.round(lbm*2)}–${Math.round(lbm*2.2)} g</strong></div><div class="ni"><span>Starting Weekly Loss</span><strong>${m2.ok?"0.00":wkKg.toFixed(2)} kg/wk</strong></div>`;
const b=$("bars");b.innerHTML="";if(m2.ok){b.innerHTML=`<div style="color:var(--m);font-size:.86rem;margin:auto">Already at or below ${t2}% body fat.</div>`;return}
const tw=Math.ceil(m2.wk),st=Math.max(1,Math.ceil(tw/9)),wks=[];for(let w=0;w<tw;w+=st)wks.push(w);wks.push(tw);
const mx=Math.max(S.bf,25);
wks.forEach(wk=>{const pw=Math.max(m2.tw,S.w*Math.pow(1-S.r/100,wk)),pb2=Math.max(t2,((pw-lbm)/pw)*100),ht=Math.max(18,Math.round((pb2/mx)*100));b.innerHTML+=`<div class="bc2" title="Week ${wk}: ${pw.toFixed(1)} kg"><span class="bv">${pb2.toFixed(1)}%</span><div class="bf${pb2<=t1+.15?" gl":""}" style="height:${ht}%"></div><span class="bw">${wk?"Wk "+wk:"Now"}</span></div>`});
}
