{
const $=id=>document.getElementById(id),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const won=n=>n.toLocaleString("ko-KR")+"원";
// 이 가격부터 시작한다는 표시
const from=n=>`₩ ${n.toLocaleString("ko-KR")} ~`;
// 받침에 맞는 조사 붙이기
const josa=(w,a,b)=>{const c=w.charCodeAt(w.length-1)-44032;return w+(c>=0&&c%28?a:b)};
const MALL="https://kabobed.com/product/detail.html?product_no=";
const SIZES={S:"싱글",SS:"슈퍼싱글",Q:"퀸",K:"킹",K3:"라지킹"};
const COLORS={딥블루:"#2b3b63",애쉬그레이:"#9a9a98",화이트크림:"#e6dfd3",올리브그린:"#3d5238",얼그레이오렌지:"#a8562f",엘리펀트차콜:"#5a6068",포레스트그린:"#1f5a50",스노우실버:"#dcd5c9",다크나잇블랙:"#1d1e22",크림화이트:"#e5ddd0",오트밀그레이:"#b9afa5",다크블랙:"#1f2024",카멜오렌지:"#b0672f",아이보리:"#e0d6c8",그레이:"#8e8d8c",그린:"#35563f"};
const paint=n=>{const c=n.split("+").map(x=>COLORS[x.trim()]||"#ccc");return c[1]?`linear-gradient(90deg,${c[0]} 50%,${c[1]} 50%)`:c[0]};
// 묶음 사진에서 한 칸을 보여 주는 배경 스타일
const cell=(file,i,cols=3,rows=2)=>`background:url(images/${file}.webp) ${cols>1?i%cols/(cols-1)*100:0}% ${rows>1?Math.floor(i/cols)/(rows-1)*100:0}%/${cols*100}% ${rows*100}% no-repeat`;
// 제품 소개 줄에는 공식몰에 있는 사이즈만 적음
const sizeText=x=>{const k=[...new Set(x.f.flatMap(f=>Object.keys(f.sku)))];return Object.keys(SIZES).filter(z=>k.includes(z)).map(z=>SIZES[z]).concat(k.filter(z=>!SIZES[z])).join(", ")};
const ALL=[...BEDS.map(x=>({...x,t:sizeText(x),type:"bed"})),...SOFAS.map(x=>({...x,t:sizeText(x),type:"sofa"}))];
const S={board:"sujeong",size:"Q",kind:"",feel:"",bfeel:"",max:1300,sort:"",text:"",sofa:"",region:"",strata:"Q"};
const row=id=>BOARDS.findIndex(b=>b.id===id),B=(id=S.board)=>BOARDS[row(id)];

// 가격 = (정가 + 판재 + 보료) × 할인율
const table=(f,size)=>f.opt||size;
const fits=(t,id)=>ADD[t][id]!=null;
const usable=(t,id)=>fits(t,id)?id:"mudair"; // 그 사이즈에 없는 판재면 황토아이르로 계산
const price=(f,size,id,bor)=>{const t=table(f,size),[,p,s]=f.sku[size],full=p+ADD[t][id]+BORYO[t][bor];return[Math.round(full*s/p),full]};
const baseBor=id=>B(id).feel==="쿠션"?"Soft":"GT";
// 목록의 "~원"은 시작 가격이라, 고를 수 있는 보료 가운데 가장 싼 것으로 계산 (단단한 판재는 SE, 없으면 GT)
const lowBor=(t,id)=>baseBor(id)==="GT"&&BORYO[t].SE<0?"SE":baseBor(id);
const quote=(f,size)=>{const t=table(f,size),id=usable(t,S.board);return price(f,size,id,lowBor(t,id))[0]};
const cheapest=(x,size,kind)=>x.f.filter(f=>f.sku[size]&&(!kind||f.k===kind)).sort((a,b)=>quote(a,size)-quote(b,size))[0];

const seg=(el,items,val,set)=>{el.innerHTML=items.map(([v,t,off])=>`<button type="button" data-v="${esc(v)}" aria-pressed="${v===val}"${off?" disabled":""}>${esc(t)}</button>`).join("");el.onclick=e=>{const b=e.target.closest("button");if(!b||b.disabled)return;set(b.dataset.v);$$("button",el).forEach(x=>x.setAttribute("aria-pressed",x===b))}};
// 고를 수 있는 판재 수를 세어 붙임. 사이즈마다 공식몰에 있는 판재 수가 달라서 숫자도 달라짐
const feels=list=>[["","전체"],["쿠션","폭신한 쿠션형"],["단단","단단한 판"]].map(([k,n])=>[k,k?`${n} ${list.filter(b=>b.feel===k).length}`:n]);
const FEELS=feels(BOARDS);

// 목록 카드의 대표 사진. 고화질이 없는 마감이면 같은 제품의 다른 마감 고화질, 그것도 없으면(또는 마감을 골라 보는 중이면) 그 마감의 방 사진
const cover=(x,f,exact)=>{const g=HD[hdKey(x,f)]?f:!exact&&x.f.find(v=>HD[hdKey(x,v)]);
 return g?hdPic(HD[hdKey(x,g)].lead).replace("images/hd/","images/hd/s/"):low(f.pic[0],f.pic[1]+(f.pic[2]>1?1:0))};
const card=(x,f,size,exact=!!(x.type==="bed"?S.kind:S.sofa))=>{const p=quote(f,size),alt=x.f.length>1?x.f.map(v=>v.n).join(", "):f.n;
 return`<a class="card" href="#${x.id}"><span class="tile ${x.type}"><i role="img" aria-label="${esc(x.c+" "+f.n)}" style="${cover(x,f,exact)}"></i></span><h3>${esc(x.c)}<small>${esc(alt)}</small></h3><p>${esc(x.t)}</p><p class="won"><small>${esc(SIZES[size]||size)}</small>${from(p)}</p><span class="dots">${(f.col||[]).map(c=>`<i style="--c:${paint(c[0])}" title="${esc(c[0])}"></i>`).join("")}</span></a>`};
// 첫 화면 베스트: 사진이 칸을 꽉 채우는 카드
const bigCard=c=>{const x=find("bed",c),z=x.f.some(f=>f.sku.Q)?"Q":"SS",f=cheapest(x,z);
 return`<a class="bed" href="#${x.id}"><span class="fill"><i role="img" aria-label="${esc(x.c)} 침대" style="${BEST.photos.includes(c)?`background-image:url(images/hd/best-${c}.webp)`:cover(x,f)}"></i></span><span class="cap2"><b>${esc(x.c)}<small>${esc(x.f.map(v=>v.n).join(", "))}</small></b><span class="won"><small>${SIZES[z]}</small>${from(quote(f,z))}</span></span></a>`};
const find=(list,c)=>ALL.find(x=>x.type===list&&x.c===c);
const firstSize=f=>Object.keys(f.sku)[0];

// ── 첫 화면과 공통 ──
const chips=()=>BOARDS.map((b,i)=>`<button type="button" data-b="${b.id}" aria-pressed="${b.id===S.board}" style="--r:${i}"><i></i>${esc(b.n)}</button>`).join("");
// ── 첫 화면: 보료 선반 ──
// 판재 열네 장이 두꺼운 판으로 선반에 꽂혀 있고, 고른 한 장이 가운데로 나와 앞면을 보여 줍니다.
// pos는 지금 가운데에 있는 판재의 번호(소수), goal은 가야 할 번호. 자리와 각도는 pose()가 정합니다.
const N=BOARDS.length,hero=$("shelf").closest(".hero"),shelf=$("shelf"),rig=$("rig");
const still=matchMedia("(prefers-reduced-motion:reduce)");
rig.innerHTML=`<i class="floor"></i><i class="lip"></i>`+BOARDS.map((b,i)=>`<button type="button" class="slab" data-b="${b.id}" style="--r:${i}" aria-pressed="false" aria-label="${esc(b.n)}"><span class="box"><i class="f" style="background-image:url(images/slab-${b.id}.webp)"><u aria-hidden="true">이 판재 보기</u></i><i class="l"><em aria-hidden="true">${esc(b.n)}</em></i><i class="r"><em aria-hidden="true">${esc(b.n)}</em></i></span><i class="sh"></i></button>`).join("");
const slabs=$$(".slab",rig);
let pos=row(S.board),goal=pos,raf=0,H=380,tight=false;
const wrapU=u=>((u+N/2)%N+N)%N-N/2,smooth=t=>t*t*(3-2*t),mix=(a,b,t)=>a+(b-a)*t;
// u = 가운데에서 몇 칸 떨어졌는지. 0이면 앞을 보고 서고, 1부터는 선반에 옆으로 꽂히고, 맨 끝(7)은 가운데 판 뒤로 돌아서 반대쪽으로 넘어감
function pose(u){
 const a=Math.abs(u),s=u<0?-1:1,X1=tight?.62:.71,P=tight?.15:.165,A=76,side=n=>({x:X1+(n-1)*P,z:-(n-1)*.05-(n-1)*(n-1)*.012});
 if(a<1){const t=smooth(a);return{x:s*X1*t,z:mix(.28,0,t),ry:-s*A*t,k:t}}
 if(a<=N/2-1){const q=side(a);return{x:s*q.x,z:q.z,ry:-s*A,k:1}}
 const q=side(N/2-1),t=smooth(a-(N/2-1));return{x:s*mix(q.x,0,t),z:mix(q.z,-1.5,t),ry:-s*A*(1-t),k:1}
}
function place(){
 slabs.forEach((el,j)=>{const u=wrapU(j-pos),q=pose(u),on=Math.abs(u)<.5;
  el.style.transform=`translate3d(${(q.x*H).toFixed(1)}px,0,${(q.z*H).toFixed(1)}px) rotateY(${q.ry.toFixed(2)}deg)`;
  el.style.setProperty("--k",q.k.toFixed(3));el.style.setProperty("--s",on?0:u<0?-1:1);el.classList.toggle("front",on)});
}
function run(){
 if(still.matches||document.hidden){pos=goal;place();return}
 if(raf)return;let last=performance.now();
 const step=t=>{const dt=Math.min(.05,(t-last)/1000),d=wrapU(goal-pos);last=t;
  if(Math.abs(d)<.003){pos=goal;raf=0;place();return}
  pos+=d*(1-Math.exp(-dt*7));place();raf=requestAnimationFrame(step)};
 raf=requestAnimationFrame(step);
}
const fit=()=>{const w=shelf.clientWidth;tight=w<700;H=Math.round(Math.max(170,Math.min(Math.max(w*.26,Math.min(w*.6,260)),innerHeight*.42,500)));shelf.style.setProperty("--H",H);place()};
addEventListener("resize",fit);
function show(id,quiet){
 const b=B(id),i=row(id);
 $("pickNo").textContent=`${String(i+1).padStart(2,"0")} / ${N}`;$("pickName").textContent=b.n;$("discNote").textContent=noteOf(b);
 goal=i;if(quiet){pos=goal;place()}else run();
}
const noteOf=b=>b.note||`${b.feel==="쿠션"?"폭신한 쿠션형":"단단한 판"}, ${b.from}`;
function setBoard(id,quiet){
 const r=document.documentElement.style;S.board=id;const b=B();
 r.setProperty("--tex",`url(images/board-${id}.webp)`);r.setProperty("--row",row(id));
 $("mineName").textContent=b.n;$$(".curBoard").forEach(e=>e.textContent=b.n);
 $$("[data-b]").forEach(e=>e.setAttribute("aria-pressed",e.dataset.b===id));
 show(id,quiet);
 drawPrices();drawStone();
}
const turn=d=>setBoard(BOARDS[(row(S.board)+d+N)%N].id);
$("prevB").onclick=()=>turn(-1);$("nextB").onclick=()=>turn(1);
shelf.addEventListener("keydown",e=>{if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault();turn(e.key==="ArrowLeft"?-1:1)}});
// 가운데에 나와 있는 판재를 한 번 더 누르면 그 판재의 자리(판재 14종)로 감
const toBoard=()=>{spots[here]=scrollY;link=true;location.hash="boards"};
// 옆으로 끌어서 넘기기. 끌고 난 뒤의 누름은 고르기로 치지 않음
let drag=null,dragged=false;
shelf.addEventListener("pointerdown",e=>{if(e.button)return;drag={x:e.clientX,p:pos,id:e.pointerId,on:false};dragged=false});
shelf.addEventListener("pointermove",e=>{
 if(matchMedia("(hover:hover)").matches&&!still.matches){const r=shelf.getBoundingClientRect();rig.style.setProperty("--mx",((e.clientX-r.left)/r.width-.5).toFixed(3))}
 if(!drag||e.pointerId!==drag.id)return;const dx=e.clientX-drag.x;
 if(!drag.on&&Math.abs(dx)>8){drag.on=true;dragged=true;shelf.setPointerCapture(e.pointerId);shelf.classList.add("pull");cancelAnimationFrame(raf);raf=0}
 if(drag.on){pos=drag.p-dx/(H*.36);place()}
});
const drop=e=>{if(!drag||e.pointerId!==drag.id)return;const on=drag.on;drag=null;shelf.classList.remove("pull");if(on)setBoard(BOARDS[((Math.round(pos)%N)+N)%N].id)};
shelf.addEventListener("pointerup",drop);shelf.addEventListener("pointercancel",drop);
shelf.addEventListener("pointerleave",()=>rig.style.setProperty("--mx",0));
shelf.addEventListener("click",e=>{
 if(dragged){dragged=false;e.stopPropagation();e.preventDefault();return}
 const b=e.target.closest(".slab");if(b&&b.dataset.b===S.board&&Math.abs(wrapU(goal-pos))<.3)toBoard();
},true);
const warm=id=>{new Image().src=`images/board-${id}.webp`;new Image().src=`images/hd/${B(id).pic}.webp`};
document.addEventListener("click",e=>{const b=e.target.closest("[data-b]");if(!b||b.disabled)return;setBoard(b.dataset.b);if(b.closest("dialog"))b.closest("dialog").close();if(b.closest("#slabs"))$("stone").scrollIntoView({behavior:"smooth"})});
document.addEventListener("pointerover",e=>{const b=e.target.closest("[data-b]");if(b)warm(b.dataset.b)});

function drawPrices(){
 $("bestBeds").innerHTML=BEST.beds.map(bigCard).join("");
 $("bestSofas").innerHTML=BEST.sofas.map(c=>{const x=find("sofa",c),f=x.f[0];return card(x,f,firstSize(f))}).join("");
 drawStrata();drawBeds();drawSofas();if(now)drawDetail();
}
function drawStrata(){
 const f=BEDS.find(x=>x.c==="720").f.find(f=>f.n==="패브릭"),z=S.strata;
 feels(BOARDS.filter(b=>fits(z,b.id))).forEach(([,n],i)=>{const e=$("strataFeel").children[i];if(e)e.textContent=n});
 const list=BOARDS.map((b,i)=>({b,i})).filter(o=>(!S.feel||o.b.feel===S.feel)&&fits(z,o.b.id)).map(o=>({...o,p:price(f,z,o.b.id,lowBor(table(f,z),o.b.id))[0]})).sort((a,b)=>a.p-b.p);
 const top=Math.max(...BOARDS.filter(b=>fits(z,b.id)).map(b=>price(f,z,b.id,lowBor(table(f,z),b.id))[0]));
 const lo=list[0],hi=list.at(-1),rank=k=>list.findIndex(o=>o.p===list[k].p)+1;
 $("strataNote").textContent=`720 패브릭 ${SIZES[z]} 침대를 가장 저렴한 보료로 골랐을 때의 할인가를 낮은 순서로 세웠어요. 1위 ${josa(lo.b.n,"과","와")} ${rank(list.length-1)}위 ${hi.b.n}의 차이는 ${won(hi.p-lo.p)}입니다. 누르면 모든 가격이 그 판재 기준으로 바뀝니다.`;
 const item=({b,i,p},k)=>`<button type="button" class="${k<3?"pod":"row"}" data-b="${b.id}" aria-pressed="${b.id===S.board}" style="--r:${i};--p:${(p/top*100).toFixed(1)}%"><span class="no">${rank(k)}<em>위</em></span><i${k<3?` style="background-image:url(images/slab-${b.id}.webp)"`:""}></i><span class="n">${esc(b.n)}<small>${esc(b.from)}</small></span><b>${from(p)}<small>${p>lo.p?"+"+won(p-lo.p):"가장 낮은 가격"}</small></b></button>`;
 $("strata").innerHTML=`<div class="podium">${list.slice(0,3).map(item).join("")}</div><div class="rest" style="--n:${Math.ceil(Math.max(0,list.length-3)/2)}">${list.slice(3).map((o,k)=>item(o,k+3)).join("")}</div>`;
}

// ── 목록 ──
function drawBeds(){
 const z=S.size,q=S.text.trim().toLowerCase();
 let L=ALL.filter(x=>x.type==="bed").map(x=>({x,f:cheapest(x,z,S.kind)})).filter(o=>o.f).map(o=>({...o,p:quote(o.f,z)}));
 L=L.filter(o=>(S.max>=1300||o.p<=S.max*1e4)&&(!q||(o.x.c+o.x.t+o.x.f.map(f=>f.n+f.m+(f.col||[]).map(c=>c[0]).join()).join()).toLowerCase().includes(q)));
 if(S.sort)L.sort((a,b)=>S.sort==="low"?a.p-b.p:b.p-a.p);
 const miss=fits(z,S.board)?"":`. ${josa(B().n,"은","는")} ${SIZES[z]} 사이즈에 없어 황토아이르 가격으로 보여 드려요.`;
 $("fCount").textContent=(L.length?`${SIZES[z]} 침대 ${L.length}종`:"조건에 맞는 침대가 없어요. 예산이나 마감을 넓혀 보세요.")+(L.length?miss:"");
 $("fMaxOut").textContent=S.max>=1300?"제한 없음":`${S.max.toLocaleString()}만 원까지`;
 pick("bedChips","bedPick",id=>fits(z,id));
 $("bedGrid").innerHTML=L.map(o=>card(o.x,o.f,z)).join("");
}
function drawSofas(){
 const L=ALL.filter(x=>x.type==="sofa").map(x=>({x,f:x.f.find(f=>!S.sofa||(S.sofa==="평상형"?f.sku["평상형"]:f.k===S.sofa&&!f.sku["평상형"]))})).filter(o=>o.f);
 const has=id=>L.filter(o=>fits(table(o.f,firstSize(o.f)),id)).length;pick("sofaChips","sofaPick",has);
 const miss=L.length-has(S.board);$("sNote").textContent=`쇼파 ${L.length}종`+(miss?`. ${josa(B().n,"은","는")} 평상형 ${miss}종에 없어 황토아이르 가격으로 보여 드려요.`:"");
 $("sofaGrid").innerHTML=L.map(o=>card(o.x,o.f,firstSize(o.f))).join("");
}
// 목록 위의 판재 고르기. 지금 사이즈에 없는 판재는 누를 수 없음
function pick(chipsId,textId,ok){
 $$("[data-b]",$(chipsId)).forEach(e=>{e.disabled=!ok(e.dataset.b);e.title=e.disabled?"이 사이즈에는 없는 판재예요":""});
 $(textId).textContent=`${B().n}, ${B().note||(B().feel==="쿠션"?"폭신한 쿠션형":"단단한 판")}`;
}
function drawStone(){
 const b=B(),d=ADD.Q[b.id]*.8;
 $("sName").innerHTML=esc(b.n)+(b.sub?` <small>${esc(b.sub)}</small>`:"");$("sText").textContent=b.t;
 $("sFacts").innerHTML=[["촉감",b.feel==="쿠션"?"폭신한 쿠션형":"단단한 판"],["산지·소재",b.from],["퀸 추가금",d?"+"+won(d):"기본 포함"]].map(([k,v])=>`<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
}
let seen;
function drawSlabs(){
 $("slabs").innerHTML=BOARDS.filter(b=>!S.bfeel||b.feel===S.bfeel).map(b=>{const d=ADD.Q[b.id]*.8;return`<button type="button" data-b="${b.id}" aria-pressed="${b.id===S.board}"><i data-src="images/board-${b.id}.webp"></i><b>${esc(b.n)}</b><span>${b.feel==="쿠션"?"폭신함":"단단함"} · ${esc(b.from)}</span><span>${d?"+"+won(d):"기본 판재"}</span></button>`}).join("");
 seen?.disconnect();seen=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.style.backgroundImage=`url(${e.target.dataset.src})`;seen.unobserve(e.target)}}),{rootMargin:"500px"});
 $$("#slabs i").forEach(i=>seen.observe(i));
}

// ── 상세 ──
let now=null; // {x, f, size, col, bor, pics}
const photos=(pic,first)=>{if(pic[0]==="mplus")return pic.map(f=>`background:url(images/${f}.webp) center/cover`);const a=Array.from({length:pic[2]},(_,i)=>i);if(first>0)a.unshift(...a.splice(first,1));return a.map(i=>low(pic[0],pic[1]+i))};
// 고화질이 없는 사진은 한 장씩 images/low에 있음
const low=(file,i)=>`background:url(images/low/${file}-${i}.webp) center/cover no-repeat`;
// 고화질 사진이 있는 침대와 쇼파: 고화질을 앞에, 고화질이 없는 칸(다른 색 등)은 뒤에. 흰 바탕 사진(0번 칸)은 색 고르기에 쓰일 때만 남김
const hdKey=(x,f)=>`${x.type==="bed"?"":"쇼파 "}${x.c}/${x.f.indexOf(f)}`,hdOf=(x,f)=>HD[hdKey(x,f)];
const hdPic=k=>`background:url(images/hd/${k}.webp) ${HDP[k][0]}% ${HDP[k][1]}%/cover no-repeat;--r:${HDP[k][2]}`;
const bedPhotos=(x,f,shot)=>{const h=hdOf(x,f);if(!h)return photos(f.pic,typeof shot==="number"?shot:0);
 const c=h.c||{},all=[...(h.add||[]),...Object.values(c)],rest=lowCells(f,h);
 const first=shot==null?h.lead:c[shot]||shot;return[...new Set([first,...all,...(h.more||[]),...rest])].map(k=>typeof k==="number"?low(f.pic[0],f.pic[1]+k):hdPic(k))};
const lowCells=(f,h)=>Array.from({length:f.pic[2]},(_,i)=>i).filter(i=>!h.c?.[i]&&(i||(f.col||[]).some(v=>v[1]===0&&!h.col?.[v[0]])));
const shotOf=(x,f,col)=>col&&(hdOf(x,f)?.col?.[col[0]]??col[1]);
const mosaic=(pics,name,board)=>{const wide=pics[0].includes("images/hd/"),fill=board&&pics.length>1&&(pics.length-(wide?1:0))%3?`<button type="button" class="mat" data-board aria-label="판재 바꾸기"><span>선택한 판재<br>${esc(B().n)}</span></button>`:"";
 return`<div class="mosaic${wide?" wide":pics.length<2?" one":""}">${pics.map((p,i)=>`<button type="button" data-pic="${i}" aria-label="${esc(name)} 사진 ${i+1} 크게 보기"><span class="s" style="${i?p.replace("images/hd/","images/hd/s/"):p}"></span></button>`).join("")}${fill}</div>`};
const parse=d=>{const m=d&&d.match(/^(\d+)\(W\) × (\d+)\(D\)/);return m&&[+m[1]/10,+m[2]/10]};
// 고른 사이즈의 규격. 공식몰 상품 페이지에 적힌 값만 쓰고, 없으면 규격 칸을 그리지 않음
const sizeDim=(f,z)=>f.dims?.[z];
const room={w:320,d:360};
const firstCol=(x,f)=>hdOf(x,f)?.mc??f.mc??-1;
function open(x){
 const f=x.type==="bed"?(x.f.find(f=>f.sku[S.size]&&(!S.kind||f.k===S.kind))||x.f[0]):x.f[0];
 now={x,f,size:f.sku[S.size]?S.size:f.sku.Q?"Q":firstSize(f),bor:"",col:0,shape:0,picked:false};
 now.col=firstCol(x,f);drawDetail(true);
}
function drawDetail(fresh){
 const{x,f}=now,bed=x.type==="bed",t=table(f,now.size),id=usable(t,S.board),b=B(id),cushion=b.feel==="쿠션";
 const bors=Object.keys(BORYO[t]).filter(k=>cushion?k==="Soft":k!=="Soft");if(!bors.includes(now.bor))now.bor=bors[0];
 const[p,full]=price(f,now.size,id,now.bor),col=f.col&&f.col[now.col],shot=shotOf(x,f,col);
 now.pics=bedPhotos(x,f,now.picked?shot:null);now.name=`${x.c} ${bed?"침대":"쇼파"}`;
 const sizes=Object.keys(SIZES).filter(k=>f.sku[k]).concat(Object.keys(f.sku).filter(k=>!SIZES[k])),sn=k=>SIZES[k]||k;
 const off=sizes.filter(k=>k!==now.size&&!fits(table(f,k),S.board));
 const sp=sizes.filter(k=>!off.includes(k)).map(k=>{const u=usable(table(f,k),S.board);return[k,price(f,k,u,now.bor in BORYO[table(f,k)]&&(B(u).feel==="쿠션")===(now.bor==="Soft")?now.bor:baseBor(u))[0],u]}),mx=Math.max(...sp.map(v=>v[1]));
 const same=ALL.filter(y=>y.type===x.type&&y.id!==x.id&&y.f.some(v=>v.k===f.k&&(!bed||v.sku[now.size]))).map(y=>({y,v:bed?cheapest(y,now.size,f.k):y.f.find(v=>v.k===f.k)})).map(o=>({...o,g:Math.abs(quote(o.v,bed?now.size:firstSize(o.v))-quote(f,now.size))})).sort((a,c)=>a.g-c.g).slice(0,4);
 const size=sizeDim(f,now.size),dim=parse(size),focus=document.activeElement?.id;
 const shape=f.shape?.z.includes(now.size)?f.shape:null,form=shape&&shape.v[now.shape].split("(");
 const text=`가보 ${now.name} / ${f.n} / ${sn(now.size)}${col?` / ${col[0]}`:""}${form?` / ${form[0]}`:""} / 판재 ${b.n} / 보료 ${BORYO_INFO[now.bor][0]} / ${won(p)}`;
 $("p-detail").innerHTML=`<section class="detail">
 <p class="crumb"><a href="#${bed?"beds":"sofas"}">${bed?"침대":"쇼파"}</a> / ${esc(x.c)}</p>
 ${mosaic(now.pics,now.name,true)}
 <div class="conf"><h1>${esc(x.c)}</h1><p>${esc(x.t)}</p>
 ${x.f.length>1?`<div class="opt"><h3>마감</h3><div class="seg" id="oFin"></div></div>`:""}
 ${f.col?`<div class="opt"><h3>색상<span>${col?esc(col[0])+(shot==null&&now.picked?" (이 색 사진은 없어요)":""):"골라 주세요"}</span></h3><div class="col" id="oCol">${f.col.map((c,i)=>`<button type="button" id="col${i}" data-i="${i}" aria-pressed="${i===now.col}" aria-label="${esc(c[0])}" title="${esc(c[0])}"><i style="--c:${paint(c[0])}"></i></button>`).join("")}</div></div>`:""}
 <div class="opt"><h3>사이즈<span>${dim?`폭 ${dim[0]} × 길이 ${dim[1]}cm`:""}</span></h3><div class="seg" id="oSize"></div>${off.length?`<p class="note">${esc(josa(B().n,"은","는"))} ${esc(off.map(sn).join(", "))} 사이즈로 나오지 않아요. 다른 판재를 고르면 선택할 수 있어요.</p>`:""}</div>
 ${shape?`<div class="opt"><h3>형태<span>${esc(form[1].replace(")",""))}</span></h3><div class="seg" id="oShape"></div></div>`:""}
 <div class="opt"><h3>판재<span>${esc(b.n)}, ${cushion?"폭신함":"단단함"}</span></h3><div class="mini">${BOARDS.map((v,i)=>`<button type="button" id="b-${v.id}" data-b="${v.id}" style="--r:${i}" aria-pressed="${v.id===id}" aria-label="${esc(v.n)}" title="${esc(v.n)}"${fits(t,v.id)?"":" disabled"}></button>`).join("")}</div>${id!==S.board?`<p class="note">${esc(josa(B().n,"은","는"))} ${esc(sn(now.size))}에 없어 황토아이르로 계산했어요.</p>`:""}</div>
 <div class="opt"><h3>보료<span>${esc(BORYO_INFO[now.bor][1])}</span></h3><div class="seg" id="oBor"></div></div>
 <div class="sum" aria-live="polite"><s>${won(full)}</s>20% 할인<b>${won(p)}</b>
 <a class="btn" href="${MALL+f.sku[now.size][0]}" target="_blank" rel="noopener">공식몰에서 구매하기</a>
 <div class="two"><button type="button" id="copy">선택 내용 복사</button><a href="#stores">매장에서 보기</a></div>
 <p class="note">공식몰에서도 ${[f.col&&"색상",shape&&"형태","판재","보료"].filter(Boolean).join(", ")}를 똑같이 골라 주세요.</p></div></div></section>
 <div id="kd"></div>
 ${sp.length>1?`<section class="band"><h2 class="szh">사이즈별 가격</h2><div class="sizes" id="sizeBars">${sp.map(([k,v,u])=>`<button type="button" data-v="${k}" aria-pressed="${k===now.size}" style="--p:${(v/mx*100).toFixed(1)}%">${esc(sn(k))}<span>${won(v)}</span></button>`).join("")}</div></section>`:""}
 ${bed&&dim?`<section class="band tint"><div class="head"><h2>방에 놓아보기</h2><p>${esc(sn(now.size))} 규격 ${dim[0]}×${dim[1]}cm를 실제 비율로 그렸습니다.</p></div><div class="room"><div><label for="rw">방 폭 <output id="rwO"></output><input id="rw" type="range" min="200" max="600" step="10" value="${room.w}"></label><label for="rd">방 깊이 <output id="rdO"></output><input id="rd" type="range" min="240" max="600" step="10" value="${room.d}"></label><p id="rText" role="status"></p></div><div class="floor" id="floor"><div>${esc(x.c)} ${esc(sn(now.size))}</div></div></div></section>`:""}
 <section class="band"><div class="head"><h2>비슷한 가격의 ${esc(f.k)} ${bed?"침대":"쇼파"}</h2></div><div class="grid">${same.map(o=>card(o.y,o.v,bed?now.size:firstSize(o.v),true)).join("")}</div></section>`;
 $("kd").replaceWith(KaboDetail.host);
 KaboDetail.draw({x,f,h:hdOf(x,f),col,picked:now.picked,size:now.size,board:b,sn,paint,fits:k=>Object.keys(f.sku).some(z=>fits(table(f,z),k)),pick:setBoard});
 drawBuy(sn);
 const again=()=>drawDetail();
 if(x.f.length>1)seg($("oFin"),x.f.map((v,i)=>[String(i),v.n]),String(x.f.indexOf(f)),v=>{now.f=x.f[+v];now.size=now.f.sku[now.size]?now.size:now.f.sku.Q?"Q":firstSize(now.f);now.col=firstCol(x,now.f);now.picked=false;again()});
 const pick=v=>{now.size=v;if(SIZES[v])syncSize(v);else again()};
 seg($("oSize"),sizes.map(k=>[k,sn(k),off.includes(k)]),now.size,pick);if($("sizeBars"))$("sizeBars").onclick=e=>{const k=e.target.closest("button");if(k)pick(k.dataset.v)};
 seg($("oBor"),bors.map(k=>[k,BORYO_INFO[k][0]+(BORYO[t][k]?` ${BORYO[t][k]>0?"+":"−"}${Math.abs(BORYO[t][k]*.8)/1e4}만`:"")]),now.bor,v=>{now.bor=v;again()});
 if(shape)seg($("oShape"),shape.v.map((v,i)=>[String(i),v.split("(")[0]]),String(now.shape),v=>{now.shape=+v;again()});
 if(f.col)$("oCol").onclick=e=>{const k=e.target.closest("button");if(k){now.col=+k.dataset.i;now.picked=true;again()}};
 $("copy").onclick=async e=>{const k=e.currentTarget;try{await navigator.clipboard.writeText(text);k.textContent="복사했어요"}catch{if(!$("copyText")){k.parentElement.insertAdjacentHTML("afterend",`<textarea id="copyText" readonly aria-label="선택 내용"></textarea>`);$("copyText").value=text}$("copyText").select()}};
 if(bed&&dim){const d=()=>{const w=+$("rw").value,h=+$("rd").value;room.w=w;room.d=h;$("rwO").textContent=w+"cm";$("rdO").textContent=h+"cm";const fl=$("floor"),side=Math.round((w-dim[0])/2),foot=Math.round(h-dim[1]);fl.style.aspectRatio=w+"/"+h;fl.style.maxWidth=Math.round(440*Math.min(1,w/h))+"px";fl.firstElementChild.style.cssText=`width:${dim[0]/w*100}%;height:${dim[1]/h*100}%`;
  $("rText").innerHTML=side<0||foot<0?"이 방에는 들어가지 않아요.":`양옆으로 <b>${side}cm</b>씩, 발치에 <b>${foot}cm</b>가 남아요.${side<50?" 한쪽 벽에 붙이면 반대쪽이 "+side*2+"cm로 넓어져요.":""}`};$("rw").oninput=$("rd").oninput=d;d()}
 if(!fresh&&focus&&$(focus))$(focus).focus({preventScroll:true});
}
// 아래에 작게 붙는 구매 띠. 위쪽 구매 단추가 화면에서 사라지면 나타남
let buySeen;
function drawBuy(sn){
 $("buy").innerHTML=`<b>${esc(now.x.c)}<small>${esc(now.f.n)} · ${esc(sn(now.size))}</small></b><a href="tel:15887998">1588-7998</a><a class="go" href="${MALL+now.f.sku[now.size][0]}" target="_blank" rel="noopener">구매하기</a>`;
 buySeen?.disconnect();buySeen=new IntersectionObserver(v=>{const e=v.at(-1);$("buy").hidden=!now||e.isIntersecting||e.boundingClientRect.top>0});buySeen.observe($("p-detail").querySelector(".sum .btn"));
}
function syncSize(v){S.size=v;drawFilter();drawBeds();if(now)drawDetail()}

// ── 온열매트리스 ──
let m={s:1,o:0};
function drawMattress(){
 const z=MPLUS.sizes[m.s],o=z.o[m.o]||z.o[m.o=0],full=z.p+o[1];
 $("mDetail").innerHTML=`<p class="crumb">온열매트리스</p>${mosaic(photos(MPLUS.pic,0),"엠플러스 매트리스")}
 <div class="conf"><h1>엠플러스</h1><p>온수가 도는 세 겹 폼 매트리스. 프레임은 포함되지 않습니다.</p>
 <div class="opt"><h3>사이즈<span>${z.d} mm</span></h3><div class="seg" id="mSize"></div></div>
 <div class="opt"><h3>속 구성</h3><div class="seg" id="mOpt"></div></div>
 <div class="sum" aria-live="polite"><s>${won(full)}</s>20% 할인<b>${won(Math.round(full*.8))}</b><a class="btn" href="${MALL+z.id}" target="_blank" rel="noopener">공식몰에서 구매하기</a><div class="two"><a href="tel:15887998">전화 상담</a><a href="#stores">매장에서 보기</a></div></div></div>`;
 seg($("mSize"),MPLUS.sizes.map((v,i)=>[String(i),v.n]),String(m.s),v=>{m={s:+v,o:0};drawMattress()});
 seg($("mOpt"),z.o.map((v,i)=>[String(i),v[0]+(v[1]?` +${v[1]*.8/1e4}만`:"")]),String(m.o),v=>{m.o=+v;drawMattress()});
}

// ── 사진 크게 보기 ──
let shown=[],at=0,label="";
const view=i=>{at=(i+shown.length)%shown.length;$("vPic").style.cssText=shown[at];$("viewer").style.setProperty("--r",(shown[at].match(/--r:([\d.]+)/)||[0,1])[1]);$("vPic").setAttribute("aria-label",`${label} 사진 ${at+1}`);$("vNo").textContent=`${at+1} / ${shown.length}`};
document.addEventListener("click",e=>{
 const b=e.target.closest("[data-pic]");if(b){const mat=b.closest("#mDetail");shown=mat?photos(MPLUS.pic,0):now.pics;label=mat?"엠플러스 매트리스":now.name;view(+b.dataset.pic);$("viewer").showModal()}
 if(e.target.closest("[data-board]"))$("boardBox").showModal();
 if(e.target.closest("[data-close]")||e.target.matches("dialog"))e.target.closest("dialog").close();
});
$("vPrev").onclick=()=>view(at-1);$("vNext").onclick=()=>view(at+1);
$("viewer").onkeydown=e=>{if(e.key==="ArrowLeft")view(at-1);if(e.key==="ArrowRight")view(at+1)};
let touch=0;$("vPic").ontouchstart=e=>touch=e.touches[0].clientX;$("vPic").ontouchend=e=>{const d=e.changedTouches[0].clientX-touch;if(Math.abs(d)>40)view(at+(d<0?1:-1))};
$("mine").onclick=()=>$("boardBox").showModal();

// ── 매장·지원·과정 ──
const REG=[...new Set(STORES.map(s=>s[0]))];
function drawStores(){$("storeList").innerHTML=STORES.filter(s=>!S.region||s[0]===S.region).map(([,n,a,t,h])=>`<li><h3>${esc(n)}</h3><p>${esc(a)}<br>${esc(h)}</p><a href="tel:${t.replace(/-/g,"")}">${t}</a><a href="https://map.naver.com/p/search/${encodeURIComponent(a)}" target="_blank" rel="noopener">지도</a></li>`).join("")}
function drawRegion(){seg($("region"),[["","전체"],...REG.map(r=>[r,`${r} ${STORES.filter(s=>s[0]===r).length}`])],S.region,v=>{S.region=v;drawStores()});drawStores()}
$("regions").innerHTML=REG.map(r=>`<a href="#stores" data-r="${r}"><b>${STORES.filter(s=>s[0]===r).length}</b>${r}</a>`).join("");
$("regions").onclick=e=>{const a=e.target.closest("a");if(a){S.region=a.dataset.r;drawRegion()}};
const day=new Date(),today=[day.getFullYear(),String(day.getMonth()+1).padStart(2,"0"),String(day.getDate()).padStart(2,"0")].join("-");
$("events").innerHTML=EVENTS.filter(e=>!e[3]||e[3]>=today).map(([n,t,,z])=>`<li><b>${esc(n)}</b><span>${esc(t)}</span><span>${z?z.replace(/-/g,".")+"까지":"상시"}</span></li>`).join("");
$("faq").innerHTML=FAQ.map(([q,a])=>`<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join("");
$("decoList").innerHTML=DECO.map(([n,id,p,s])=>`<li><a href="${MALL+id}" target="_blank" rel="noopener">${esc(n)}<span><s>${won(p)}</s>${won(s)}</span></a></li>`).join("");
$("steps").innerHTML=STEPS.map(s=>`<li><div class="ph${s.p===null?" dry":""}" ${s.p===null?"":`role="img" aria-label="${esc(s.h)} 공정 사진" style="${typeof s.p==="string"?`background:url(images/${s.p}.webp) center/cover`:cell("process",s.p)}"`}></div><strong>${esc(s.b)}</strong><h3>${esc(s.h)}</h3><p>${esc(s.t)}</p></li>`).join("");
$("boryo").innerHTML=["SE","Soft","GT","PT"].map((k,i)=>{const d=BORYO.Q[k];return`<div style="--h:${[150,200,200,260][i]}px"><span><b>${k}</b><br>${esc(BORYO_INFO[k][1])}</span><em>${d?(d>0?"+":"−")+won(Math.abs(d)):"기본"}</em></div>`}).join("");

// ── 조건 ──
function drawFilter(){
 seg($("fSize"),Object.entries(SIZES),S.size,v=>{S.size=v;drawBeds()});
 seg($("fKind"),[["","전체"],["패브릭","패브릭"],["가죽","가죽"],["원목","원목"]],S.kind,v=>{S.kind=v;drawBeds()});
}
$("filter").onsubmit=e=>e.preventDefault();
$("fMax").oninput=e=>{S.max=+e.target.value;drawBeds()};$("fSort").onchange=e=>{S.sort=e.target.value;drawBeds()};$("fText").oninput=e=>{S.text=e.target.value;drawBeds()};
seg($("strataSize"),Object.entries(SIZES),S.strata,v=>{S.strata=v;drawStrata()});seg($("strataFeel"),FEELS,"",v=>{S.feel=v;drawStrata()});
seg($("bFeel"),FEELS,"",v=>{S.bfeel=v;drawSlabs()});
seg($("sKind"),[["","전체"],["패브릭","패브릭"],["가죽","가죽"],["원목","원목"],["평상형","평상형"]],"",v=>{S.sofa=v;drawSofas()});

// ── 이동 ── (뒤로 가면 보던 자리로 돌아갑니다)
const spots={};let here="",hop=false,link=false;
const menu=o=>{$("nav").classList.toggle("open",o);$("burger").setAttribute("aria-expanded",o);$("burger").textContent=o?"닫기":"메뉴"};
$("burger").onclick=()=>menu(!$("nav").classList.contains("open"));
$("skip").onclick=e=>{e.preventDefault();$("main-content").focus()};
document.addEventListener("click",e=>{if(e.target.closest('a[href^="#"]')){spots[here]=scrollY;link=true}},true);
$("nav").onclick=e=>{if(e.target.closest("a"))menu(false)};
addEventListener("scroll",()=>{if(!hop)spots[here]=scrollY},{passive:true});
function route(){
 hop=true;let h=location.hash.slice(1)||"home";const x=ALL.find(x=>x.id===h);let page=x?"detail":h;if(!$("p-"+page))page=h="home";
 $$(".page").forEach(p=>p.hidden=p.id!=="p-"+page);
 if(x)open(x);else{now=null;buySeen?.disconnect();$("buy").hidden=true}
 if(page==="boards"&&!$("slabs").innerHTML)drawSlabs();
 const tab=x?(x.type==="bed"?"beds":"sofas"):page;$$("#nav a").forEach(a=>a.getAttribute("href")==="#"+tab?a.setAttribute("aria-current","page"):a.removeAttribute("aria-current"));
 $$("dialog[open]").forEach(d=>d.close());menu(false);
 const y=link?0:spots[h]||0;link=false;here=h;scrollTo(0,y);setTimeout(()=>hop=false,60);
}
addEventListener("hashchange",route);
const films=()=>{$$("iframe.shot,video.shot").forEach(f=>f.remove());$$("button.shot[hidden]").forEach(b=>b.hidden=false)};
addEventListener("hashchange",films);
addEventListener("click",e=>{const b=e.target.closest("button[data-mp4]");if(!b)return;films();const v=document.createElement("video");v.className="shot";v.controls=v.playsInline=v.muted=true;v.poster=b.firstElementChild.src;v.src=b.dataset.mp4;v.setAttribute("aria-label",b.getAttribute("aria-label").replace(/ 재생$/,""));b.hidden=true;b.after(v);v.focus();v.play().catch(()=>{})});
addEventListener("click",e=>{const b=e.target.closest("button[data-yt]");if(!b)return;films();const f=document.createElement("iframe");f.className="shot";f.title=b.getAttribute("aria-label").replace(/ 재생$/,"");f.allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; web-share";f.allowFullscreen=true;f.referrerPolicy="strict-origin-when-cross-origin";f.src=`https://www.youtube-nocookie.com/embed/${b.dataset.yt}?autoplay=1&rel=0&playsinline=1`;b.hidden=true;b.after(f)});
addEventListener("hashchange",films);
const pop=$("pop"),popKey="kabo-pop-day",popEv=EVENTS.filter(e=>e[4]&&e[3]&&e[3]>=today&&(!e[2]||e[2]<=today)).sort((a,b)=>a[3]<b[3]?-1:1)[0];
let popSeen=false;
const popHide=()=>{pop.classList.remove("on");setTimeout(()=>pop.hidden=true,450)};
function popShow(){
 if(popSeen||!popEv||here!=="home")return;let hid;try{hid=localStorage.getItem(popKey)}catch(e){}
 if(hid===today)return;popSeen=true;
 const [n,t,,z,u]=popEv,left=Math.round((new Date(z+"T00:00")-new Date(today+"T00:00"))/864e5);
 $("popName").textContent=n;$("popText").textContent=`${t} · ${z.replace(/-/g,".")}까지`;$("popDay").textContent=left?`D-${left}`:"오늘 마감";$("popGo").href=u;
 pop.hidden=false;requestAnimationFrame(()=>requestAnimationFrame(()=>pop.classList.add("on")));
}
$("popClose").onclick=popHide;$("popToday").onclick=()=>{try{localStorage.setItem(popKey,today)}catch(e){}popHide()};
addEventListener("keydown",e=>{if(e.key==="Escape"&&!pop.hidden&&!document.querySelector("dialog[open]"))popHide()});
addEventListener("hashchange",()=>{if(here!=="home"&&!pop.hidden)popHide()});
setTimeout(popShow,900);
history.scrollRestoration="manual";
$("boxChips").innerHTML=$("bedChips").innerHTML=$("sofaChips").innerHTML=chips();
drawFilter();drawMattress();drawRegion();fit();setBoard(S.board,true);route();
}
