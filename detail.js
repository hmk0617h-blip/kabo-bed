// 제품 화면 아래에 이어지는 상세페이지. 글은 detail-data.js, 모양은 detail.css (헤리티지 상세페이지와 같은 양식)
// 본 사이트와 모양이 섞이지 않게 따로 떼어 그린다. app.js가 KaboDetail.draw(...)를 부른다
const KaboDetail=(()=>{
const TEL="1588-7998",host=document.createElement("div"),root=host.attachShadow({mode:"open"});host.className="kd";
const sheet=new CSSStyleSheet();root.adoptedStyleSheets=[sheet];host.style.visibility="hidden";
fetch("detail.css?v=1225c").then(r=>r.text()).then(t=>{sheet.replaceSync(t);host.style.visibility=""});
root.innerHTML=`<div class="page" id="pg"></div>`;
const pg=root.getElementById("pg");
const fit=()=>{const w=document.documentElement.clientWidth,n=w<860;pg.classList.toggle("nar",n);pg.style.zoom=n?String(w/620):""};
addEventListener("resize",fit);fit();
const esc=v=>String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const tail=w=>{const c=w.charCodeAt(w.length-1)-44032;return c>=0?c%28:0};
const ro=w=>w+(tail(w)&&tail(w)!==8?"으로":"로");
let C,last="",pick;
const wood=()=>C.f.k==="원목",bed=()=>C.x.type==="bed",noun=()=>C.x.c==="보료"?"보료":bed()?"침대":"쇼파";
const mat=()=>{const t=`${C.f.m||""} ${C.f.n}`;return/코지/.test(t)?"코지 패브릭":/K스웨이드/.test(t)?"K스웨이드":/비건/.test(t)?"비건가죽":/이태리/.test(t)?"이태리가죽":C.f.n};
const woodName=()=>(C.f.m||C.f.n).split(",").map(s=>s.replace(/\(.*?\)/g,"").trim()).filter(s=>!/패브릭|가죽/.test(s))[0];
// 사진: 고화질 이름(글자) 또는 저화질 칸 번호(숫자)
const src=(k,big)=>typeof k==="number"?`images/low/${C.f.pic[0]}-${C.f.pic[1]+k}.webp`:`images/hd/${big?"":"s/"}${k}.webp`;
const ratio=k=>typeof k==="number"?1:HDP[k][2];
const img=(k,alt,big)=>{const r=ratio(k);return`<img src="${src(k,big)}" alt="${esc(alt)}" width="1000" height="${Math.round(1000/r)}" loading="lazy"${typeof k==="string"?` style="object-position:${HDP[k][0]}% ${HDP[k][1]}%"`:""}>`};
const shot=c=>{const h=C.h,s=h?.col?.[c[0]]??c[1];return s==null||s<0?null:typeof s==="number"?h?.c?.[s]??s:s};
const lead=()=>{const c=C.col&&C.picked&&shot(C.col);if(c||c===0)return c;return C.h?C.h.lead:C.f.pic[2]>1?1:0};
const bar=(n,t,step)=>`<div class="bar${step?" step":""}"><span><span class="no">${n}</span>${t}</span><span class="m mute">${esc(C.x.c)}</span></div>`;
const card4=(a)=>`<div class="ins">${a.map(([b,s],i)=>`<div class="in"><i>0${i+1}</i><strong>${b}</strong><p>${s}</p></div>`).join("")}</div>`;
const order=f=>{const k=["S","SS","Q","K","K3"];return Object.keys(f.sku).sort((a,b)=>k.indexOf(a)-k.indexOf(b))};
const cm=n=>String(n/10);
const dims=z=>{const s=C.f.dims?.[z];return s?[...s.matchAll(/(\d+)\s*(?:~\s*\d+)?\(([WDH])\)/g)].map(m=>[m[2],+m[1]]):[]};

const head=()=>{const k=lead();return`<div class="ph tick">${img(k,`${C.x.c} ${C.f.n} ${noun()}`,1)}</div><div class="capt m mute"><span>사진 01</span><span>${esc(C.f.n)}${C.picked&&C.col?` · ${esc(C.col[0])}`:""}</span></div>`};
function board(){
 const b=C.board,list=BOARDS.filter(v=>C.fits(v.id));
 return`${bar(C.f.col?"고르기 2/2":"고르기","판재",1)}
 <h2><small>몸이 닿는 자리</small>${list.length}가지 판재 가운데<br>하나를 고릅니다</h2>
 <p class="lead">프레임은 같고 누울 자리만 바꿉니다. 딱딱함을 덜어낸 쿠션형과 단단한 판이 있습니다. 아래에서 누르면 위쪽 선택도 함께 바뀝니다.</p>
 <div class="bnow"><div class="im" style="background-image:url(images/board-${b.id}.webp)"></div><div><span class="m acc">지금 고른 판재</span><h3>${esc(b.n)}</h3><div class="bd-f"><span class="tag${b.feel==="쿠션"?" c":""}">${b.feel==="쿠션"?"폭신한 쿠션형":"단단한 판"}</span>${esc(b.from)}</div><p>${esc(b.t)}</p></div></div>
 <div class="bgrid">${list.map(v=>`<button type="button" data-b="${v.id}" aria-pressed="${v.id===b.id}"><i style="background-image:url(images/board-${v.id}.webp)"></i><b>${esc(v.n)}</b><span>${v.feel==="쿠션"?"폭신함":"단단함"} · ${esc(v.from)}</span></button>`).join("")}</div>
 <p class="note">천연석은 같은 원석이라도 색과 무늬가 제품마다 다릅니다. 직접 고를 수는 없지만, 요청하시면 최대한 비슷한 무늬로 출고합니다.</p>`}
function spec(){
 const d=dims(C.size),N={W:"가로",D:"세로",H:"높이"},names=order(C.f).filter(z=>C.f.dims?.[z]),kc=bed()&&C.f.sku.Q?["KABO-Q-0151 · HL07076-15003B","KBQ-AIR-58014 · HL07097-25008"]:["KABO-S-0173 · HL07097-17001A",(bed()||C.f.sku["평상형"]?"KBS-AIR-39010":"KBF-AIR-29070")+" · HL07097-25009"];
 const line=z=>dims(z).map(([k,v])=>`${N[k]} ${v.toLocaleString("ko-KR")}`).join(" × ");
 return`${bar("03","크기와 사양")}
 <h2><small>우리 집에 놓으면 · ${esc(C.sn(C.size))}</small>${d.length>2?`가로 ${cm(d[0][1])}, 세로 ${cm(d[1][1])},<br>높이 ${cm(d[2][1])}센티미터`:"놓을 자리를<br>먼저 재어 주세요"}</h2>
 <dl class="sps">
 ${names.map(z=>`<div class="sp${z===C.size?" on":""}"><dt>${esc(C.sn(z))}</dt><dd>${line(z)} mm</dd></div>`).join("")}
 <div class="sp"><dt>구성</dt><dd>${C.x.c==="보료"?"판재 + 보료":"프레임 + 판재 + 보료<small>서로 분리되는 구조라 나중에 구성품만 따로 바꿀 수 있습니다</small>"}${C.f.x?`<small>${esc(C.f.x)}</small>`:""}</dd></div>
 <div class="sp"><dt>소재</dt><dd>${esc(C.f.m||C.f.n)}</dd></div>
 <div class="sp"><dt>전기</dt><dd>220V 전용<small>110V나 해외용은 따로 주문 제작</small></dd></div>
 <div class="sp"><dt>전기용품<br>안전인증</dt><dd class="kc">황토 · 석재 ${kc[0]}<br>아이르 · 세라믹 ${kc[1]}<small>한국기계전기전자시험연구원</small></dd></div>
 <div class="sp"><dt>제조</dt><dd>㈜가보건강침대 · 한국</dd></div>
 </dl>
 <p class="note">설치 전에 놓을 자리와 출입문, 엘리베이터 크기를 재어 주세요.</p>`}

function page(){
 const{x,f,h}=C,d=DP[`${bed()?"":"쇼파 "}${x.c}/${x.f.indexOf(f)}`],n=noun(),cols=f.col||[],boards=BOARDS.filter(v=>C.fits(v.id)).length,sizes=order(f);
 const feats=d.f.map(v=>typeof v==="string"?DF[v]:v),withPic=feats.filter(v=>v[2]),plain=feats.filter(v=>!v[2]);
 const cs=cols.map(shot),used=new Set([h?.lead,...cs,...withPic.map(v=>v[2])]);
 const rest=(h?[...new Set([...(h.add||[]),...Object.values(h.c||{}),...(h.more||[])])]:Array.from({length:f.pic[2]},(_,i)=>i).filter(i=>i>0&&i!==1)).filter(k=>!used.has(k));
 const mats=DM.filter(([k])=>k==="목"?wood():`${f.m||""} ${f.n}`.includes(k));
 const first=cols.length?[cols.length,`${wood()?"패브릭":"겉감"} 색`,cols.map(c=>c[0].split("+")[0]).slice(0,5).join(", ")]:sizes.length>1?[sizes.length,"사이즈",sizes.map(C.sn).join(", ")]:["원목",woodName(),C.sn(sizes[0])];
 let p=1;const cap=t=>`<div class="capt m mute"><span>사진 ${String(++p).padStart(2,"0")}</span><span>${t}</span></div>`;
 const big=k=>`<div class="ph tick">${img(k,`${x.c} ${n} 사진`,1)}</div>${cap(`${esc(x.c)} ${esc(f.n)}`)}`;
 const second=rest.length?rest.shift():null;
 return`<div class="top"><span>가보건강침대</span><span class="m mute">${esc(x.c)} · ${esc(f.n)}</span></div>
 <header class="hero"><div class="k">${esc(f.n)} ${bed()?"건강침대":"건강쇼파"}</div><div class="word" aria-hidden="true">${esc(x.c)}</div><h2 class="h1">${d.h}</h2><div id="head">${head()}</div>
 <div class="hp nop"><div class="now"><span>상담·주문 접수</span><b><a href="tel:15887998">${TEL}</a></b></div><div class="was"><span>배송·설치</span><b>무료</b></div><p>가보가 직접 가서 설치합니다. 제주, 섬, 도서산간과 일부 외곽은 배송비가 따로 들고, 계단으로 옮겨야 하면 3층부터 비용이 듭니다.</p></div></header>

 <section>${bar("01",`이런 ${n}입니다`)}
 <h2><small>눕는 자리는 흙과 돌, 겉모습은 가구</small>따뜻한 판재를<br>${wood()?`${esc(woodName())}에 담았습니다`:`${ro(mat())} 감쌌습니다`}</h2>
 <p class="lead">${d.p}</p>
 <div class="gds"><div class="gd"><b${typeof first[0]==="string"?' class="tx"':""}>${first[0]}</b><strong>${esc(first[1])}</strong><span>${esc(first[2])}</span></div><div class="gd"><b>${boards}</b><strong>판재</strong><span>흙, 돌, 세라믹, 아이르</span></div><div class="gd"><b>10<i>년</i></b><strong>발열선 보증</strong><span>무상. KSB 사양 제외</span></div><div class="gd"><b class="tx">무료</b><strong>배송·설치</strong><span>가보가 직접 설치</span></div></div>
 ${second!=null?big(second):""}
 ${withPic.map((v,i)=>`<div class="det${i%2?" r":""}"><div class="tick">${img(v[2],v[0])}</div><div><span class="m acc">특징 0${i+1}</span><h3>${v[0]}</h3><p>${v[1]}</p></div></div>`).join("")}
 ${plain.length?`<div class="fts${plain.length===1?" one":""}">${plain.map((v,i)=>`<div class="ft"><span class="m acc">특징 0${withPic.length+i+1}</span><h3>${v[0]}</h3><p>${v[1]}</p></div>`).join("")}</div>`:""}
 ${rest.map(big).join("")}</section>

 ${cols.length?`<section>${bar("고르기 1/2","색상",1)}<h2><small>${wood()?"나무와 어울리는 패브릭":`${n}를 감싸는 ${esc(mat())}`}</small>색상 ${["","한","두","세","네","다섯"][cols.length]||cols.length} 가지</h2>
 <div class="cols">${cols.map((c,i)=>{const s=cs[i],parts=c[0].split("+"),t=DC[c[0]]||(parts[1]?`${parts[0]}와 ${parts[1]}를 함께 쓴 두 가지 색 디자인입니다.`:"");return`<div class="col"><div class="hd m"><span class="acc">C–0${i+1}</span><i class="chip" style="background:${C.paint(c[0])}"></i></div><div class="im">${s!=null?img(s,`${c[0]} ${x.c} ${n}`):`<div class="sw0" style="background:${C.paint(c[0])}"></div>`}</div><h3>${esc(c[0].replace("+"," + "))}</h3>${t?`<p>${t}</p>`:""}</div>`}).join("")}</div>
 <p class="note">모니터에 따라 실제 색과 조금 다르게 보일 수 있습니다. 이로 인한 교환·환불은 되지 않습니다.</p></section>`:""}
 ${mats.length?`<section>${mats.map((m,i)=>`<h2${i?' class="sub2"':""}><small>${m[0]==="목"?"오래 쓰는 방법":"이런 소재입니다"}</small>${m[1]}</h2><p class="lead">${m[2]}</p>${card4(m[3])}${m[4]?`<p class="note">${m[4]}</p>`:""}`).join("")}</section>`:""}

 <section id="brd">${board()}</section>

 <div class="dark">${bar("02","속 구조")}
 <h2><small>판재 아래, 보료</small>열을 내는 선부터<br>안전장치까지</h2><p class="lead">몸이 닿고 열이 나는 보료는 경북 경산 공장에서 직접 만듭니다.</p>
 <div class="ph tick"><img src="heritage/img/wire.jpg" alt="세 겹으로 감싼 발열선과 그 단면 그림" width="840" height="339" loading="lazy"></div>${cap("세 겹으로 감싼 발열선")}
 <h3 class="dh">발열선, 세 겹 보호</h3><div class="lys">${[["1중","테프론","내열성, 내약품성, 전기절연성이 뛰어난 소재입니다."],["2중","고내열 실리콘","200℃ 조건에서도 쓸 수 있고 바깥 충격에서 열선을 지킵니다."],["3중","알루미늄 보호막 · 7심 연동선","PT 사양에 더 들어갑니다. 전자파를 한 번 더 막습니다."]].map(v=>`<div class="ly"><i>${v[0]}</i><b>${v[1]}</b><span>${v[2]}</span></div>`).join("")}</div>
 <h3 class="dh">보료, 위에서부터</h3><div class="lys">${[["판재","몸이 닿고 따뜻해지는 곳"],["마감층 · 동판 · 실리콘","열을 고르게 전하는 층"],["실리콘 테프론 히터","열을 내는 선"],["알루미늄 · 단열재","열이 아래로 새는 것을 줄이는 층"],["방습지","습기를 막는 종이"],["온도센서 · 과열 방지 장치","너무 뜨거워지지 않게 살피는 장치"],["전기장 제거 장치(EMI)","전기에서 생기는 전기장을 줄이는 장치"],["쿠션 · 틀 · 마감천","모양을 잡고 겉을 감싸는 부분"]].map((v,i)=>`<div class="ly"><i>0${i+1}</i><b>${v[0]}</b><span>${v[1]}</span></div>`).join("")}</div>
 <p class="note">KSA 보료 기준 구조입니다. 고른 판재와 보료에 따라 다를 수 있습니다.</p>
 <div class="ctl"><img src="heritage/img/controller.jpg" alt="숫자 화면과 버튼이 있는 온도조절기" width="294" height="162" loading="lazy"><div><h3>온도조절기</h3><p>숫자 화면을 보면서 손끝으로 살짝 눌러 조절합니다.</p></div></div>
 <dl class="cts"><div><dt>온도</dt><dd>20℃부터 50℃까지 1℃씩</dd></div><div><dt>예약</dt><dd>켜짐 예약은 24시간까지, 꺼짐 예약은 15시간까지</dd></div><div><dt>안전모드</dt><dd>30℃로 고정. 외출하거나 미열로 둘 때 씁니다</dd></div>${bed()&&(f.sku.Q||f.sku.K)?"<div><dt>좌우 따로</dt><dd>킹과 퀸은 양쪽에 조절기가 하나씩 있어 온도를 따로 맞춥니다</dd></div>":""}<div><dt>데워지는 시간</dt><dd>환경에 따라 다르지만 보통 30~40분</dd></div></dl>
 <p class="note">조절기는 PT 사양 기준입니다. 선택 사양에 따라 다를 수 있습니다.</p></div>

 <section class="gap" id="spec">${spec()}</section>

 <section>${bar("04","만드는 곳")}
 <div class="say"><span class="m">ABOUT KABO</span><b>나를 위해<br>가보는 삶</b><p>가보는 사람에게 가장 소중한 가치가 건강이라고 믿습니다. 그 건강을 아름답게 디자인하려고 합니다.</p></div>
 <h2 class="sub2"><small>1991년부터</small>경북 경산에서 직접 만듭니다</h2>
 <div class="ph tick"><img src="heritage/img/factory-mix.jpg" alt="경산 공장에서 황토를 섞는 배합기를 위에서 본 흑백 사진" width="1426" height="816" loading="lazy"></div>${cap("경산 공장 · 황토 배합기")}
 <div class="dirs"><div class="dir"><i>01</i><b>생산</b><span>경산 본사 공장</span></div><div class="dir"><i>02</i><b>판매</b><span>직영</span></div><div class="dir"><i>03</i><b>배송·설치</b><span>본사 전문 직원</span></div><div class="dir"><i>04</i><b>A/S</b><span>본사 A/S팀</span></div></div>
 <h3 class="tb-t">인증 · 수상 마크</h3><ul class="marks"><li>KC 전기용품 안전인증</li><li>특허청 특허</li><li>ISO 9001 · 14001</li><li>기술혁신형 중소기업(INNOBIZ)</li><li>대한민국 대표브랜드대상</li><li>중소기업 경영대상</li><li>올해의 소비자 만족도 1위</li></ul><p class="note">가보건강침대 공식몰의 보료 정보에 실린 마크 기준입니다.</p></section>

 <section>${bar("05","보증과 반품")}
 <h2><small>오래 쓸 가구라서</small>약속부터 적어 둡니다</h2>
 <h3 class="tb-t">무상 보증 <span class="m mute">설치일부터</span></h3><dl class="tb"><div class="tr"><dt>발열선(히터)</dt><dd><b>10년</b>KSB 사양은 제외됩니다.</dd></div><div class="tr"><dt>기본</dt><dd><b>2년</b>판재는 따로 적용합니다.</dd></div><div class="tr"><dt>판재</dt><dd><b>흙판 2년 · 아이르 2년 · 돌판 1년</b></dd></div><div class="tr"><dt>프레임</dt><dd><b>6개월 교환 · 12개월 무상수리</b>갈라지거나 틀어졌을 때입니다.</dd></div></dl>
 <h3 class="tb-t">취소와 반품</h3><dl class="tb"><div class="tr"><dt>배송 전 24시간 안</dt><dd>취소하면 구매 금액의 10%를 빼고 환급합니다. 주문제작은 작업을 시작하면 취소하거나 바꿀 수 없습니다.</dd></div><div class="tr"><dt>설치 후 10일 안</dt><dd>변심 반품이 됩니다. 위약금 10%, 왕복 배송비, 사은품비를 먼저 내야 하고, 훼손된 제품과 주문제작 제품은 안 됩니다.</dd></div><div class="tr"><dt>사용한 뒤</dt><dd>반품할 수 없습니다.</dd></div><div class="tr"><dt>이사 · 이동</dt><dd>보증 기간과 상관없이 비용이 듭니다.</dd></div></dl></section>

 <section>${bar("06","주문 안내")}
 <h2><small>주문부터 설치까지</small>여섯 단계</h2>
 <div class="sts">${[["상담·주문 접수",`${cols.length?"색상과 ":""}판재, 보료를 고릅니다.`],["배송일 확정","결제 확인 뒤 날짜를 안내합니다."],["제작·준비","보통 주문 후 7~10일. 주문제작은 7일쯤 더 걸립니다."],["배송·설치","가보가 직접 가서 설치합니다."],["전자파 측정","설치한 뒤 재어 드립니다."],["사후 관리",`고객센터 ${TEL}`]].map((v,i)=>`<div class="st"><i>단계 0${i+1}</i><h3>${v[0]}</h3><p>${v[1]}</p></div>`).join("")}</div>
 <a class="call" href="tel:15887998"><span>상담·주문 접수</span><b>${TEL}</b><p>${cols.length?"색상, ":""}판재, 보료, 배송일을 전화로 함께 정합니다.</p></a></section>

 <section>${bar("07","자주 묻는 질문")}
 <h2><small>사기 전에 많이 묻는 것</small>질문과 답</h2><div class="qas">${[
 ["배송까지 얼마나 걸리나요?","보통 주문 후 7~10일쯤 걸립니다. 재고가 부족하면 10일, 주문제작은 7일쯤 더 걸릴 수 있습니다. 공휴일에는 배송하지 않습니다."],
 ["처음 쓰는데 딱딱하지 않을까요?","돌과 흙 판재는 쿠션감이 없어 처음에는 배길 수 있고, 적응 기간이 필요할 수 있습니다. 아이르와 세라믹은 딱딱함을 덜어낸 판재입니다."],
 ["나중에 판재만 바꿀 수 있나요?","네. 프레임, 보료, 판재가 분리되는 구조라 원하는 구성품만 따로 사서 바꿀 수 있습니다."],
 ["전자파가 걱정됩니다","보료 안에 전자파 차단 시스템이 들어 있습니다. 설치한 뒤 그 자리에서 전자파를 재어 드립니다."],
 ["10년 보증은 무엇을 보증하나요?","열을 내는 발열선을 10년 동안 무상으로 보증합니다. KSB 사양은 제외됩니다."],
 ["이사할 때는 어떻게 하나요?",`분해, 포장, 이동, 재설치를 해 드리고 전자파도 다시 재어 드립니다. 비용은 따로 듭니다. 고객센터 ${TEL}로 미리 예약해 주세요.`],
 ["A/S는 어떻게 받나요?",`본사 A/S팀이 맡습니다. 고객센터 ${TEL}로 전화해 주세요.`]].map((q,i)=>`<details class="qa"><summary><i>Q0${i+1}</i>${q[0]}</summary><p>${q[1]}</p></details>`).join("")}</div></section>

 <div class="end"><div class="k">${esc(f.n)} ${bed()?"건강침대":"건강쇼파"}</div><div class="big">${esc(x.c)}</div><a class="tel" href="tel:15887998"><span>상담·주문 접수</span><b>${TEL}</b></a><p>자연과 기술의 편안한 쉼, 가보건강침대</p></div>`}

root.addEventListener("click",e=>{const b=e.target.closest("[data-b]");if(b)pick(b.dataset.b)});
const $=id=>root.getElementById(id);
return{host,draw(c){
 C=c;pick=c.pick;const key=c.x.id+"/"+c.x.f.indexOf(c.f);
 if(key!==last){last=key;pg.innerHTML=page();return}
 const h=head(),b=board(),s=spec();if($("head").dataset.h!==h){$("head").innerHTML=h;$("head").dataset.h=h}
 if($("brd").dataset.h!==b){$("brd").innerHTML=b;$("brd").dataset.h=b}if($("spec").dataset.h!==s){$("spec").innerHTML=s;$("spec").dataset.h=s}
}}})();
