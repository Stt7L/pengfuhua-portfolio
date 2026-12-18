const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduced = matchMedia("(prefers-reduced-motion:reduce)"),
  short = matchMedia("(max-width:760px)");
const projects = [
  [
    "fast",
    "飞线小队",
    "潮玩交互设计",
    "Character Lab",
    "#dcfb40",
    "#eff1eb",
    "#101214",
    "i37",
    "把角色选择做成一场街头竞速。",
    "从赛车主视觉到角色图鉴，我把人物、配色和字体放在同一套视觉规则里。选择一位队员，看看立绘和角色信息如何一起切换。",
    "角色先被颜色认出来",
    "我给六个角色分配了不同的主色，再用夸张的透视、轮胎和服装细节拉开差别。缩到手机上，也能一眼认出选中的角色。",
    ["i34", "i35"],
    "让选择留在同一屏",
    "桌面端把角色和选项并排放，手机端把选择区移到下方。切换时保留队伍顺序，方便来回比较。",
    "f5",
    "试选角色",
    "fast",
  ],
  [
    "cars",
    "星徽之旅",
    "汽车交互网站",
    "Digital Experience",
    "#f5b65b",
    "#101823",
    "#f4f4ed",
    "i41",
    "从看外形、选车型，到体验座舱氛围灯。",
    "我把选车过程拆成三个动作。先看车身轮廓，再比较车型，最后进入座舱切换灯光。预约仅供演示。",
    "同一款车，两种屏幕",
    "桌面端适合并排比较，手机端把主图和选择器放在同一屏。切换车型时，名称和图片同步更新。",
    ["f8"],
    "试一试座舱灯光",
    "选择颜色时，我让变化直接落在车内饰板上，保留座椅和方向盘的暗部细节。",
    "f9",
    "进入车型体验",
    "cars",
  ],
  [
    "book",
    "岸线跑者",
    "运动画册设计",
    "Editorial Design",
    "#a7c7fb",
    "#eeeae1",
    "#16171a",
    "f3",
    "一本沿海岸线展开的 12 页运动画册。",
    "从路线、人物到装备，我用海岸公路串起 10 公里的阅读顺序。给翻页留出停顿，近景看材质，远景看地形。",
    "翻阅《岸线跑者》",
    "点击图片查看大图。用左右方向键或滑动翻页。",
    [],
    "把装订线也算进画面",
    "跨页的鞋底横穿书脊，鞋面细节和标题分居两侧。大色块、页码和橙色索引，让不同章节有相同的阅读顺序。",
    "f3",
    "翻阅画册",
    "",
  ],
  [
    "bay",
    "落日上岸",
    "音乐节视觉与三维",
    "Festival Identity",
    "#e1f64d",
    "#101333",
    "#fff6e7",
    "a7",
    "把海湾的落日延展到海报、舞台和互动演出单。",
    "我用橙色太阳和深蓝海面作为主视觉，从横版海报延展到竖版夜场，再用 Blender 搭建三维舞台。",
    "从白天排到夜场",
    "在互动演出单里切换日期、收藏想看的演出，生成自己的双日观演卡。",
    ["i24", "i25"],
    "让主视觉走进舞台",
    "把屏幕、灯架和舞台分层，预演灯光与画面在不同角度下的关系。打开舞台预演，查看空间布局。",
    "a7",
    "打开演出单",
    "lineup",
  ],
  [
    "campaign",
    "上新计划",
    "电商活动设计",
    "E-commerce Campaign",
    "#bfb4ff",
    "#f6eee1",
    "#18191a",
    "a0",
    "为冰饮、游戏和耳机设计三组活动海报。",
    "我把标题、商品和活动入口固定在同样的位置。换了商品，就换一组主色和字形，让三张海报并排时既能区分品类，又能看出是同一系列。",
    "三张海报，三个对齐点",
    "把三张海报并排看，主标题、商品和活动入口各占一段。切换下方选项，可以单独看每一段的排版。",
    ["a1", "a2", "a3"],
    "从模型到主视觉",
    "在 Blender 里搭建活动标志，调整倒角和材质，再把它放回海报，检查缩小后的识别度。",
    "a5",
    "查看系列海报",
    "",
  ],
];
// Defer the other galleries even when browser lazy-loading would pull them in.
function revealArt(scope){
  for(const img of $$("img[data-art]",scope)){
    img.fetchPriority="low";
    img.src=img.dataset.art;
    img.removeAttribute("data-art");
  }
}
function observeArt(scope,margin){
  const io=new IntersectionObserver(entries=>{
    for(const entry of entries){
      if(!entry.isIntersecting)continue;
      revealArt(entry.target);
      io.unobserve(entry.target);
    }
  },{rootMargin:margin});
  scope.forEach(target=>io.observe(target));
}
const pic = (k, alt = "", lazy = false) =>
  "<img " +
  'decoding="async" draggable="false" ' + (lazy ? 'data-art' : 'src') + '="assets/' +
  (k.endsWith(".jpg") ? k : k + ".webp") +
  '" alt="' +
  alt +
  '">';
const zoom = (k, alt) =>
  '<button class="sample" data-zoom="' +
  k +
  '" aria-label="放大查看' +
  alt +
  '">' +
  pic(k, alt) +
  "</button>";

const roles = {
  fast: "角色视觉设定、图鉴编排、双端交互",
  cars: "页面设计、车型切换、座舱灯光交互",
  book: "内容编排、跨页设计、电子画册制作",
  bay: "活动主视觉、三维舞台、互动演出单",
  campaign: "活动标题设计、三维标志、横竖版延展",
};
const url = (k) => "#project/" + k;
// Four chapters track the native scroll position. No wheel/touch interception.
function setupPractice() {
  const host=$("#skills"), stage=$(".practice-pin",host), pages=$$(".scene",host);
  const tabs=$$(".story-index button",host), header=$("header");
  let frame=0, last=-1;
  const span=()=>Math.max(0,host.offsetHeight-stage.offsetHeight);
  function draw() {
    frame=0;
    const range=span();
    const y=header.offsetHeight-host.getBoundingClientRect().top;
    if(range && (y < -stage.offsetHeight-180 || y > range+stage.offsetHeight-55))return;
    const raw=range?Math.max(0,Math.min(1,y/range)):0;
    const cursor=raw*4-.5;
    const next=Math.min(3,Math.max(0,Math.round(cursor)));
    pages.forEach((page,i)=>{
      if(page.dataset.ready!=="1" && (!range || Math.abs(i-cursor)<1.2)){revealArt(page);page.dataset.ready="1"}
      const dist=range?Math.min(1,Math.max(-1,Math.min(3,Math.max(0,cursor))-i)):0;
      const amt=Math.min(1,Math.max(0,(Math.abs(dist)-.21)/.54));
      const k=amt*amt*(3-2*amt);
      page.style.setProperty("--cut",String(1-k));
      page.style.setProperty("--drift",String(dist));
      page.style.setProperty("--shift",String(-k*Math.sign(dist)));
      if(last!==next || page.inert!==Boolean(range && next!==i)){
        page.inert=Boolean(range && next!==i);
        tabs[i].setAttribute("aria-pressed",String(i===next));
      }
    });
    stage.style.setProperty("--progress",String(raw));
    last=next;
  }
  function schedule(){if(!frame)frame=requestAnimationFrame(draw)}
  tabs.forEach((btn,i)=>btn.onclick=()=>{
    const top=scrollY+host.getBoundingClientRect().top-header.offsetHeight;
    scrollTo({top:top+span()*((i+.5)/4),behavior:reduced.matches?"instant":"smooth"});
  });
  window.addEventListener("scroll",schedule,{passive:true});
  window.addEventListener("resize",()=>{last=-1;schedule()});
  reduced.addEventListener("change",()=>{last=-1;schedule()});
  new ResizeObserver(()=>{last=-1;schedule()}).observe(stage);
  draw();
}
setupPractice();

const archive=[
  ["UI DESIGN","网页交互","车型切换 / 座舱灯光","f8"],
  ["GRAPHIC DESIGN","平面设计","岸线跑者 / 运动画册","b3"],
  ["E-COMMERCE","电商设计","活动主视觉 / 系列海报","a0"],
  ["EVENT VISUAL","活动视觉","音乐节 / 舞台预演","i24"]
];
$(".fan").innerHTML=archive.map(([en,title,sub,k],i)=>
  '<button type="button" data-film="showreel" class="sheet" aria-label="'+title+'，播放完整作品集《映场 Ⅷ》" style="--i:'+i+'">'+
  '<small>0'+(i+1)+'<span>2026</span></small>'+pic(k,"",true)+'<span class="file-kind">'+en+'</span><strong>'+title+'</strong>'+
  '<span class="file-note">'+sub+'</span><small>PLAY SHOWREEL<span>02:01</span></small></button>'
).join("");
const folder=$(".folder");
folder.onpointerenter=folder.onpointermove = e=>{
 if(e.pointerType!=="mouse" || reduced.matches)return;
 const b=folder.getBoundingClientRect();
 folder.style.setProperty("--x", (e.clientX-b.left)+"px");
 folder.style.setProperty("--y", (e.clientY-b.top)+"px");
 folder.classList.add("tracking");
};
folder.onpointerleave=()=>folder.classList.remove("tracking");
const indexPanel = $("#index"), fan = $(".fan"), toggle = $("#fan-toggle");
let closeTimer;
function setFan(open) {
  clearTimeout(closeTimer);
  indexPanel.classList.toggle("unfold",open);
  if(open)revealArt(fan);
  fan.inert = !open;
  toggle.setAttribute("aria-expanded",String(open));
  toggle.textContent = open ? "收起目录  −" : "展开目录  +";
}
setFan(false);
observeArt([indexPanel],"-48px 0px 100px");
folder.addEventListener("pointerenter", e=>{
  if(e.pointerType==="mouse"||e.pointerType==="pen") setFan(true);
});
indexPanel.addEventListener("pointermove", e=>{
  if(e.pointerType!=="mouse" || !indexPanel.classList.contains("unfold"))return;
  const f=folder.getBoundingClientRect(), p=fan.getBoundingClientRect();
  const bridge=e.clientY>=p.top-32 && e.clientY<=f.bottom+12 &&
    e.clientX>=p.left-54 && e.clientX<=p.right+54;
  if(bridge || e.target.closest(".folder,.sheet,#fan-toggle")) clearTimeout(closeTimer);
  else {clearTimeout(closeTimer);closeTimer=setTimeout(()=>setFan(false),160)}
});
indexPanel.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse")setFan(false)});
toggle.onclick=()=>setFan(fan.inert);
indexPanel.addEventListener("focusin",e=>{
 if(e.target===folder && folder.matches(":focus-visible"))setFan(true);
});
indexPanel.addEventListener("focusout",e=>{
 if(!indexPanel.contains(e.relatedTarget))setFan(false);
});
indexPanel.addEventListener("keydown",e=>{
 if(e.key==="Escape"){folder.focus();setFan(false)}
});
new IntersectionObserver(([entry])=>{if(!entry.isIntersecting)setFan(false)}).observe(indexPanel);
function icon(key){
 const shapes={prev:"M14.5 5 7.5 12l7 7",next:"M9.5 5l7 7-7 7",down:"M5 9l7 7 7-7",pause:"M9 5v14m6-14v14",play:"M7 4.5 19 12 7 19.5Z",close:"M6 6l12 12M18 6 6 18"};
 return '<svg class="glyph" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+shapes[key]+'"/></svg>';
}
$(".scroll b").innerHTML=icon("down");
$("#close").innerHTML=icon("close");
$$("[data-dir]").forEach(b=>b.innerHTML=icon(b.dataset.dir==="1"?"next":"prev"));
const films = [
  ["display", "会议大屏为什么会卡？", "真人口播", "00:46", "portrait", "产品实测"],
  ["interview-b", "校考期间的难忘瞬间", "考后访谈", "02:06", "wide", "人物访谈"],
  ["broadcast", "学播音还有出路吗？", "专业答疑", "02:11", "portrait", "行业内容"],
  ["tea", "给朋友的茶", "茶礼短片", "00:33", "wide", "品牌宣传"],
  ["materials", "不干胶和厚纸能直接印吗？", "物料实测", "00:50", "portrait", "产品实测"],
  ["sunset", "落日上岸音乐节", "舞台动效", "00:17", "wide", "设计动效"],
  ["identity", "施乐与利盟的标志变化", "品牌观察", "00:34", "portrait", "行业内容"],
  ["camp", "国庆特训营的一天", "活动纪实", "01:20", "wide", "活动纪实"],
  ["print", "企业打印机怎么选？", "真人口播", "00:48", "portrait", "产品实测"],
  ["interview-a", "考前一个月的集训", "考后访谈", "01:58", "wide", "人物访谈"],
  ["university", "开学了，去大学看看", "校园探访", "00:57", "portrait", "活动纪实"],
  ["listening", "普通人怎么听出音质好坏？", "行业对谈", "00:53", "wide", "人物访谈"],
  ["kit", "会议室里的收音设备", "产品讲解", "00:45", "portrait", "产品实测"],
  ["north", "雪线以北", "网页动效", "00:17", "wide", "设计动效"],
  ["duplex", "双面打印和扫描", "产品短片", "00:36", "portrait", "品牌宣传"],
  ["admissions", "高考志愿填报大会", "活动快剪", "00:47", "wide", "活动纪实"],
  ["ink", "粤语讲打印机", "粤语口播", "00:24", "portrait", "产品实测"],
  ["teachers", "走近播音导师", "人物短片", "02:02", "wide", "人物访谈"],
  ["remote", "手机远程打印", "信息流广告", "00:15", "portrait", "品牌宣传"],
  ["may", "五一集训日记", "校园 Vlog", "01:02", "wide", "活动纪实"],
  ["winter", "寒假传媒特训营", "校园纪实", "01:34", "portrait", "活动纪实"],
  ["styling", "艺考生的形象定制", "造型纪实", "00:54", "wide", "活动纪实"],
  ["speed", "高速打印与手机直连", "功能演示", "00:40", "portrait", "产品实测"],
  ["colour", "从样张看办公彩印", "行业观察", "01:34", "wide", "行业内容"],
  ["service", "企业电脑怎么维护？", "真人口播", "00:44", "portrait", "行业内容"],
  ["sound", "大型活动背后的声音", "行业对谈", "00:56", "wide", "行业内容"],
  ["exam", "跟着老师去校考", "带考 Vlog", "00:35", "portrait", "活动纪实"],
  ["office-a3", "A3 打印机现场演示", "设备演示", "00:29", "wide", "产品实测"],
  ["paper", "两种纸，印出来差多少？", "纸张对比", "00:35", "portrait", "产品实测"],
  ["student-one", "从练习室到镜头前", "学员专访", "01:55", "wide", "人物访谈"],
  ["shure", "声音背后的品牌", "品牌介绍", "00:56", "portrait", "品牌宣传"],
  ["student-two", "集训后，我变了什么？", "学员专访", "01:39", "wide", "人物访谈"]
];
const num=n=>String(n).padStart(2,"0");
const libraryGrid=$(".film-grid");
const genres=$(".genres");
const categoryNames=["全部","产品实测","人物访谈","活动纪实","品牌宣传","行业内容","设计动效"];
const lineups=[[1,5,8,0,3],[7,10,9,2,4],[11,12,27,16,6],[21,15,20,26,14],[13,18,19,22],[29,24,25,30],[31,23,17,28]].map(row=>row.map(i=>films[i]));
const focusY={display:32,print:18,broadcast:32,materials:16,identity:35,ink:13,university:39,kit:22,duplex:18,remote:41,service:21,winter:41,shure:20,exam:27};
const playIcon='<svg viewBox="0 0 20 20" fill="currentColor"><path d="M5 3 17 10 5 17Z"/></svg>';
const pauseIcon='<svg viewBox="0 0 20 20" fill="currentColor"><path d="M4 3h4v14H4zm8 0h4v14h-4z"/></svg>';
const soundOff='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linejoin="round" stroke-linecap="round"><path d="M11 5 8 7.1M5 9H3v6h4l5 4V11M16 8q2.4 2.2 1.5 5M19 5q4.1 4.1 1.8 11M3 3l18 18"/></svg>';
let filmPage=0, sets=lineups, watching=true, inGallery=false, previews=[], engaged=null, dwell, preheat;
genres.innerHTML=categoryNames.map((s,i)=>'<button type="button" aria-pressed="'+(!i)+'">'+s+'</button>').join("");
const filters=$$("button",genres);
const pager=$(".film-pager");
function groupClips(selection){
  if(!selection)return lineups;
  const pool=films.filter(f=>f[5]===categoryNames[selection]);
  if(pool.length<=5)return [ordered(pool)];

  const wides=pool.filter(f=>f[4]==="wide");
  const other=pool.filter(f=>f[4]!=="wide");
  const a=[],b=[];
  [...wides,...other].forEach((f,i)=>(i%2?b:a).push(f));
  return [ordered(a),ordered(b)];
  function ordered(row){
    const sorted=[...row].sort((a,b)=>Number(b[4]==="wide")-Number(a[4]==="wide"));
    return sorted;
  }
}
function releaseClip(v){
  v.pause();
  if(v.hasAttribute("src")){v.removeAttribute("src");v.load()}
}
function playPreview(v){
  if(!v || !v.isConnected || !v.paused || v.busy)return;
  v.muted=v.defaultMuted=true;
  if(!v.hasAttribute("src"))v.src="assets/"+v.dataset.src+"-inline.mp4?v=29";
  v.busy=true;
  v.play().catch(err=>{
    if(err.name==="NotAllowedError" && v===previews[0] && v.isConnected){
      watching=false;reflectPreview();
    }
  }).finally(()=>{v.busy=false});
}
function reflectPreview(){
  const b=$("#autoplay");
  if(!b)return;
  const label=watching?"暂停静音预览":"继续静音预览";
  b.setAttribute("aria-label",label);b.title=label;
  b.innerHTML=watching?pauseIcon:playIcon;
}
function visibleGallery(){
  return inGallery && watching && !document.hidden && !$("#light").open && !$("main").hidden;
}
function updateClips(){
  clearTimeout(dwell);clearTimeout(preheat);
  if(inGallery) {
    for(const v of previews)if(!v.hasAttribute("poster"))v.poster="assets/"+v.dataset.src+".webp";
  }
  if(!visibleGallery()){
    for(const v of previews){
      v.pause();
      if(v.networkState===2 && (!inGallery || $("#light").open || $("main").hidden))releaseClip(v);
    }
    return;
  }
  const hero=previews[0];
  hero.onplaying=()=>{if(visibleGallery())queueThumbnails()};
  dwell=setTimeout(()=>{
    if(!visibleGallery())return;
    playPreview(hero);
    if(engaged)playPreview(engaged);
    if(hero.readyState>=3)queueThumbnails();
  },130);
}
function queueThumbnails(){
  clearTimeout(preheat);
  const conn=navigator.connection;
  if(conn?.saveData || /2g/.test(conn?.effectiveType||""))return;
  let i=1;
  const next=()=>{
    if(!visibleGallery()||i>=previews.length)return;
    const hero=previews[0];
    if(hero.readyState<3)return;
    if(hero.networkState!==2 || hero.buffered.length && hero.buffered.end(0)>4.5){
      playPreview(previews[i++]);
    }
    preheat=setTimeout(next,360);
  };
  preheat=setTimeout(next,360);
}
function paintFilms(){
  clearTimeout(preheat);clearTimeout(dwell);
  previews.forEach(releaseClip);engaged=null;
  const list=sets[filmPage];
  libraryGrid.dataset.size=list.length;
  libraryGrid.classList.toggle("trio-vertical",list.length===3 && list[1][4]==="portrait");
  libraryGrid.innerHTML=list.map(([key,title,type,duration,shape],i)=>{
    const lead=i===0, portrait=shape==="portrait", tall=list.length===4 && i===3;
    const field=lead && portrait?' style="--photo:url(assets/'+key+'.webp)"':"";
    const markup='<button type="button" class="film-tile" data-film="'+key+'" aria-label="有声播放《'+title+'》 '+type+' '+duration+'">'+
      '<span class="film-picture"'+field+'>'+
        '<video muted playsinline loop preload="none" data-src="'+key+'" aria-hidden="true" style="--focus:'+(focusY[key]||30)+'%"></video>'+
        (lead?'':'<time>'+duration+'</time>')+
        '<i class="tile-play" aria-hidden="true">'+playIcon+'</i>'+
      '</span>'+(lead?'<span class="feature-caption"><strong>'+title+'</strong><time>'+duration+'</time><i class="muted-mark" aria-hidden="true">'+soundOff+'</i></span>':'<strong>'+title+'</strong>')+'</button>';
    return '<article class="clip '+shape+(lead?' featured':'')+(tall?' tall':'')+'">'+markup+
      (lead?'<button type="button" id="autoplay"></button>':"")+'</article>';
  }).join("");
  previews=$$("video",libraryGrid);
  for(const v of previews){
    const tile=v.closest("button");
    const prioritize=()=>{engaged=v;if(visibleGallery())playPreview(v)};
    tile.onpointerenter=e=>{if(e.pointerType==="mouse")prioritize()};
    tile.onfocus=()=>{if(tile.matches(":focus-visible"))prioritize()};
    tile.onpointerleave=tile.onblur=()=>{if(engaged===v)engaged=null};
  }
  pager.hidden=sets.length<2;
  $("output",pager).innerHTML='<b>'+num(filmPage+1)+'</b> / '+num(sets.length);
  $("#autoplay").onclick=()=>{watching=!watching;reflectPreview();updateClips()};
  reflectPreview();updateClips();
}
function turnFilms(step){
  if(sets.length<2)return;
  filmPage=(filmPage+step+sets.length)%sets.length;
  paintFilms();
}
filters.forEach((button,i)=>button.onclick=()=>{
  filters.forEach(b=>b.setAttribute("aria-pressed",String(button===b)));
  sets=groupClips(i);filmPage=0;paintFilms();
  const r=button.getBoundingClientRect(),g=genres.getBoundingClientRect();
  if(r.right>g.right||r.left<g.left)genres.scrollBy({left:r.left-g.left-12,behavior:reduced.matches?"instant":"smooth"});
});
$$("button",pager).forEach(b=>b.onclick=()=>turnFilms(Number(b.dataset.turn)));
$("#films").addEventListener("keydown",e=>{
  if(e.altKey||e.metaKey||!["ArrowLeft","ArrowRight"].includes(e.key)||sets.length<2)return;
  const tile=e.target.closest(".film-tile");
  if(tile||pager.contains(e.target)){
    e.preventDefault();turnFilms(e.key==="ArrowLeft"?-1:1);
    if(tile)$(".featured button").focus({preventScroll:true});
  }
});
let startTouch=null,ignoreTap=0;
libraryGrid.addEventListener("touchstart",e=>{
  startTouch=e.touches.length===1?e.touches[0]:null;
},{passive:true});
libraryGrid.addEventListener("touchend",e=>{
  if(!startTouch || sets.length===1)return;
  const dx=e.changedTouches[0].clientX-startTouch.clientX,dy=e.changedTouches[0].clientY-startTouch.clientY;
  startTouch=null;
  if(Math.abs(dx)>46 && Math.abs(dx)>Math.abs(dy)*1.6){ignoreTap=performance.now()+300;turnFilms(dx>0?-1:1)}
},{passive:true});
libraryGrid.addEventListener("click",e=>{if(e.detail && performance.now()<ignoreTap){e.preventDefault();e.stopPropagation()}},true);
paintFilms();
const filmView=new IntersectionObserver(([entry])=>{
  inGallery=entry.isIntersecting;
  updateClips();
});
filmView.observe(libraryGrid);
document.addEventListener("visibilitychange",updateClips);
window.addEventListener("pageshow",updateClips);

$(".directory").innerHTML = projects.map(([id,title,type],i) =>
  '<a href="'+url(id)+'"><small>0'+(i+1)+'</small><span>'+title+'</span><span>'+type+'</span></a>'
).join("");
const rows=[
 [["i37",0],["b3",2],["a3",4],["i24",3],["a8",3],["i41",1],["b0",2],["a2",4]],
 [["a7",3],["b8",2],["b6",2],["a0",4],["f9",1],["a1",4],["i34",0],["b2",2]]
];
const flow = $("#flow");
let rolling = !reduced.matches;
function flowLabel() {
  flow.textContent = rolling ? "暂停滚动" : "继续滚动";
  flow.classList.toggle("stopped", !rolling);
}
flowLabel();
flow.onclick = () => {rolling = !rolling; flowLabel()};
reduced.addEventListener("change", () => {rolling = !reduced.matches; flowLabel()});
function mountRow(items, row) {
  const track = document.createElement("div");
  track.className = "track";
  const html = items.map(([key,index]) => {
    const [id,title] = projects[index];
    return '<a href="'+url(id)+'" aria-label="打开项目 '+title+'" class="'+
      (/^(a[1238]|b\d+)$/.test(key) ? 'tall' : 'landscape')+'">'+pic(key,"",true)+
      '<span>0'+(index+1)+'　'+title+'</span></a>';
  }).join("");
  track.innerHTML = '<div>'+html+'</div><div aria-hidden="true">'+html.replaceAll('<a ','<a tabindex="-1" ')+'</div>';
  $("#wall").append(track);
  let seen = false, hover = false, hold = 0, prev = 0, offset = 0, frame = 0;
  function move(t) {
    frame = requestAnimationFrame(move);
    const dt = Math.min(45,t-prev);
    prev = t;
    if (!rolling || hover || t<hold || document.hidden || document.querySelector("dialog[open]")) return;
    const w = track.firstChild.offsetWidth;
    if (!w) return;
    offset = (offset + dt*(row ? -.029 : .034) + w)%w;
    track.scrollLeft = offset;
  }
  new IntersectionObserver(([entry]) => {
    if (seen === entry.isIntersecting) return;
    seen = entry.isIntersecting;
    if (seen) frame = requestAnimationFrame(move);
    else cancelAnimationFrame(frame);
  }).observe(track);
  track.onpointerenter = e => {hover = e.pointerType === "mouse"};
  track.onpointerleave = () => {hover = false};
  track.onscroll = () => {
    if (Math.abs(track.scrollLeft-offset)>1) {
      hold = performance.now()+1900; offset = track.scrollLeft;
    }
  };
  track.onpointerdown = () => {hold = performance.now()+2400};
  track.onfocusin = e => {
    if(e.target.matches(":focus-visible")) {
      rolling = false; flowLabel();
      e.target.scrollIntoView({block:"nearest",inline:"center"});
    }
  };
}
rows.forEach(mountRow);
observeArt($$(".track a"),"-50px 0px 5px");
$(".marquee").innerHTML = (
  "<span>" +
  "CONTENT DESIGN <b></b> MOTION GRAPHICS <b></b> BRAND VISION <b></b> DIGITAL EXPERIENCE <b></b> ".repeat(
    3,
  ) +
  "</span>"
).repeat(2);
const slides = [
  ["", "ALL<br>WORKS", ""],
  ["b3", "FORESHORE", "book"],
  ["a3", "SOUND<br>WAVE", "campaign"],
  ["i34", "FAST<br>LANE", "fast"],
  ["a8", "BAY<br>RADIO", "bay"],
  ["b4", "FIRST<br>LIGHT", "book"],
  ["i35", "PIT<br>CREW", "fast"],
  ["a2", "PIXEL<br>PLAY", "campaign"],
  ["i37", "METRO", "fast"],
  ["i41", "STAR<br>DRIVE", "cars"],
  ["a1", "CITRUS", "campaign"],
  ["b6", "SHELL", "book"],
];
const ring = $("#ring");
ring.innerHTML = slides
  .map(
    ([k, title, id], i) =>
      '<a class="tile ' +
      (k ? "" : "all") +
      '" draggable="false" href="' +
      (id ? url(id) : "#works") +
      '">' +
      (k ? pic(k, "", true) : "<strong>+</strong>") +
      "<span><small>" +
      (i ? String(i).padStart(2, "0") + " / " + projects.find((p) => p[0] === id)[1] : "INDEX　/　05") +
      "</small>" +
      title +
      "</span></a>",
  )
  .join("");
let moving = !reduced.matches;
const rot = $("#rot");
function rotLabel() {
  rot.innerHTML=icon(moving?"pause":"play");
  rot.title = moving ? "暂停轮播" : "继续轮播";
  rot.setAttribute("aria-label", rot.title);
}
rot.onclick = () => {
  moving = !moving;
  target = Math.round(target);
  pause = 0;
  rotLabel();
};
rotLabel();
reduced.addEventListener("change", () => {
  moving = !reduced.matches;
  rotLabel();
});
const tiles = $$(".tile");
observeArt([ring],"-50px 0px 200px");
let pos = 0,
  target = 0,
  last = 0,
  seen = false,
  raf,
  pause = 0,
  drag = null,
  stop = false;
let previous = -99,
  previousWidth = 0;
function orbit(t) {
  let dt = Math.min(40, t - last);
  last = t;
  if (!drag && t > pause && moving && !ring.matches(":hover,:focus-within")) target += dt * 0.00025;
  pos += (target - pos) * (1 - Math.exp(-dt / (drag ? 50 : 165)));
  if (Math.abs(pos - previous) < 0.00006 && previousWidth === innerWidth) {
    if (seen) raf = requestAnimationFrame(orbit);
    return;
  }
  previous = pos;
  previousWidth = innerWidth;
  const mob = short.matches;
  tiles.forEach((el, i) => {
    let a = ((i - pos) * Math.PI) / 6,
      c = Math.cos(a),
      x = Math.sin(a) * (mob ? 67 : 43),
      y = c * (mob ? 13 : 5.6),
      s = (mob ? 0.78 : 0.8) + 0.2 * c;
    el.style.transform =
      "translate(-50%,-50%) translate3d(" +
      x +
      "vw," +
      y +
      "vw,0) scale(" +
      s +
      ") rotateY(" +
      -Math.sin(a) * 25 +
      "deg)";
    el.style.zIndex = Math.round(100 + 90 * c);
    el.style.opacity = Math.min(1, 0.69 + c * 0.65).toFixed(3);
    el.style.pointerEvents = c < -0.15 ? "none" : "auto";
  });
  if (seen) raf = requestAnimationFrame(orbit);
}
new IntersectionObserver(([v]) => {
  seen = v.isIntersecting;
  cancelAnimationFrame(raf);
  if (seen) raf = requestAnimationFrame(orbit);
}).observe(ring);
function step(n) {
  target = Math.round(target) + n;
  pause = performance.now() + 4500;
}
$$("[data-dir]").forEach((b) => (b.onclick = () => step(+b.dataset.dir)));
ring.onpointerdown = (e) => {
  if (e.button) return;
  stop = false;
  drag = { x: e.clientX, t: target, el: e.target.closest("a") || ring };
  drag.el.setPointerCapture(e.pointerId);
};
ring.onpointermove = (e) => {
  if (!drag) return;
  let d = drag.x - e.clientX;
  if (Math.abs(d) > 6) stop = true;
  if (stop) target = drag.t + d / (innerWidth * (short.matches ? 0.34 : 0.21));
};
ring.onpointerup = ring.onpointercancel = () => {
  if (stop) step(0);
  drag = null;
};
ring.onclick = (e) => {
  if (stop) {
    e.preventDefault();
    stop = false;
  }
};
ring.onkeydown = (e) => {
  stop = false;
  if (e.key.startsWith("Arrow")) {
    e.preventDefault();
    step(e.key === "ArrowRight" ? 1 : -1);
  }
};
ring.onfocusin = (e) => {
  if (e.target.matches(":focus-visible"))
    target = tiles.indexOf(e.target) + 12 * Math.round((target - tiles.indexOf(e.target)) / 12);
};
let started = performance.now();
function count(t) {
  let f = Math.min(1, Math.max(0, (t - started) / 735));
  $("#opening span").textContent = Math.floor(100 * (1 - (1 - f) ** 2))
    .toString()
    .padStart(2, "0");
  if (f < 1) requestAnimationFrame(count);
}
requestAnimationFrame(count);
function clock() {
  $("time").textContent = new Date().toLocaleTimeString("zh-CN", {
    timeZone: "Asia/Shanghai",
    hour12: false,
    hour: "2-digit",
    minute: "2-digit",
  });
}
clock();
setInterval(clock, 15000);
$("#home").onpointermove = (e) => {
  if (!reduced.matches && e.pointerType === "mouse") {
    let s = $(".spot").style;
    s.setProperty("--mx", 30 * (e.clientX / innerWidth - 0.5) + "px");
    s.setProperty("--my", 24 * (e.clientY / innerHeight - 0.5) + "px");
  }
};
function menu(open) {
  $("#menu").hidden = !open;
  $("#mb").setAttribute("aria-expanded", open);
}
$("#mb").onclick = () => menu($("#menu").hidden);
$("#copy").onclick = async (e) => {
  const b = e.currentTarget,
    mail = "1368792662@qq.com";
  try {
    await navigator.clipboard.writeText(mail);
    b.textContent = "邮箱已复制 ✓";
  } catch {
    let a = document.createElement("textarea");
    a.value = mail;
    document.body.append(a);
    a.select();
    b.textContent = document.execCommand("copy") ? "邮箱已复制 ✓" : mail;
    a.remove();
  }
  setTimeout(() => (b.textContent = "复制邮箱 ＋"), 2400);
};
const light = $("#light"),
  media = $("#media");
function openMedia(html) {
  media.innerHTML = html;
  light.showModal();updateClips();
}

// Use native HLS on Safari. Other browsers get the locally bundled player on demand.
const hlsNativeAvailable=!!document.createElement("video").canPlayType("application/vnd.apple.mpegurl");
// Safari keeps native controls and AirPlay. With MediaSource, start after the first segment.
const canAppend=!!window.MediaSource?.isTypeSupported?.('video/mp4; codecs="avc1.42E01E, mp4a.40.2"');
const nativeStream=hlsNativeAvailable && (!canAppend || /Apple/.test(navigator.vendor));
const streamOK=/^https?:$/.test(location.protocol);
let hlsLoader;
function loadEngine(){
  if(!streamOK||nativeStream)return Promise.resolve(null);
  if(!hlsLoader)hlsLoader=new Promise(resolve=>{
    const s=document.createElement("script");
    s.src="assets/vendor/hls-1.7.5/hls.light.min.js";
    s.async=true;
    s.fetchPriority="high";
    s.onload=()=>resolve(window.Hls?.isSupported()?window.Hls:null);
    s.onerror=()=>resolve(null);
    document.head.append(s);
  });
  return hlsLoader;
}
if(streamOK && !nativeStream && !navigator.connection?.saveData){
  if(window.requestIdleCallback)requestIdleCallback(loadEngine,{timeout:1700});
  else setTimeout(loadEngine,750);
}
const streamURL=key=>"assets/stream/"+key+"/";
const warmSet=new Set();
let warmTimer;
function cue(key,fromClick=false){
  if(!streamOK || navigator.connection?.saveData || warmSet.has(key) || (!fromClick && light.open))return;
  warmSet.add(key);
  loadEngine();
  const parts=["index.m3u8","init.mp4"];
  if(key==="showreel" && !fromClick)parts.push("000.m4s");
  for(const p of parts)fetch(streamURL(key)+p,{priority:"low",cache:"force-cache"}).then(r=>r.arrayBuffer()).catch(()=>{});
}
document.addEventListener("pointerover",e=>{
  const target=e.target.closest("[data-film]");
  if(!target||target.contains(e.relatedTarget)||e.pointerType!=="mouse")return;
  clearTimeout(warmTimer);
  warmTimer=setTimeout(()=>cue(target.dataset.film),220);
});
document.addEventListener("pointerout",e=>{
  const target=e.target.closest("[data-film]");
  if(target && !target.contains(e.relatedTarget))clearTimeout(warmTimer);
});
let destroyPlayer=()=>{};
function playFilm(key){
  clearTimeout(warmTimer);
  destroyPlayer();
  const reel=key==="showreel";
  const [_,title,,,shape]=films.find(([k])=>k===key) || ["","映场 Ⅷ · 完整版","","","wide"];
  const path="assets/"+key+".mp4?v=27", stream=streamURL(key)+"index.m3u8";
  const poster="assets/"+(reel?"reel-cover":key)+".webp";
  openMedia('<video class="'+shape+'" controls playsinline aria-label="'+title+'" poster="'+poster+'"></video>'+
    '<span class="film-wait" role="status" hidden></span>'+
    '<button type="button" class="quality" hidden></button>');
  const v=$("video",media),status=$(".film-wait",media),toggle=$(".quality",media);
  let engine=null,gen=0,finished=false,original=false,watchdog;
  const valid=()=>!finished&&v.isConnected&&light.open;
  const waiting=()=>{if(valid()){status.textContent="正在缓冲";status.hidden=false}};
  const clear=()=>{status.hidden=true;status.textContent=""};
  function teardown(){
    gen++;clearTimeout(watchdog);
    v.onerror=v.onwaiting=v.onplaying=v.onpause=v.onloadedmetadata=null;
    if(engine){engine.destroy();engine=null}
    releaseClip(v);
  }
  destroyPlayer=()=>{
    if(finished)return;
    finished=true;teardown();
  };
  function select(hd,position=0,resume=true){
    if(!valid())return;
    const appliedVolume=v.volume;
    const mute=v.muted;
    teardown();
    const stamp=gen;
    const current=()=>stamp===gen && valid();
    v.volume=appliedVolume;v.muted=mute;
    original=hd;
    toggle.hidden=!streamOK;
    toggle.textContent=hd?"切换流畅":(reel?"高清原片 · 1080P":"高清原片");
    toggle.title=hd?"使用分段播放":"播放高清 MP4";
    function fallback(){
      if(!current())return;
      if(!hd){
        toggle.hidden=true;
        select(true,v.currentTime||position,resume);
        toggle.hidden=true;
      }else{
        destroyPlayer();
        media.innerHTML='<a href="'+path+'">暂时无法播放，点此打开原片</a>';
      }
    }
    function attempt(){
      if(!current()||!resume)return;
      v.play().catch(e=>{
        if(!current()||e.name==="AbortError")return;
        if(e.name==="NotAllowedError"){clear();v.focus();return}
        fallback();
      });
    }
    v.onplaying=()=>{clearTimeout(watchdog);clear()};
    v.onpause=()=>{if(v.readyState>0)clear()};
    v.onwaiting=waiting;
    v.onerror=fallback;
    v.onloadedmetadata=()=>{
      if(!current())return;
      if(position>0 && Math.abs(v.currentTime-position)>.35)v.currentTime=Math.min(position,v.duration-.08);
      if(!resume)clear();
    };
    waiting();
    // A slow start alone does not justify discarding the stream for a much larger MP4.
    if(!hd)watchdog=setTimeout(()=>{
      if(current()&&v.readyState<2)status.textContent="网络较慢，正在加载";
    },8000);
    if(hd || nativeStream){
      v.src=hd?path:stream;
      attempt();
      return;
    }
    // Start the small manifest requests alongside player setup.
    cue(key,true);
    const launch=async()=>{
      if(!window.Hls && hlsNativeAvailable){
        let timeout;
        const deadline=new Promise(resolve=>{timeout=setTimeout(()=>resolve(null),1800)});
        try{return await Promise.race([loadEngine(),deadline])}
        finally{clearTimeout(timeout)}
      }
      return loadEngine();
    };
    launch().then(Hls=>{
      if(!current())return;
      if(!Hls){
        if(hlsNativeAvailable){v.src=stream;attempt()}
        else fallback();
        return;
      }
      const player=engine=new Hls({
        // Keep the same request on slow first bytes, including cache misses.
        fragLoadPolicy:{default:{
          ...Hls.DefaultConfig.fragLoadPolicy.default,
          maxTimeToFirstByteMs:30000,
          timeoutRetry:{maxNumRetry:1,retryDelayMs:500,maxRetryDelayMs:1000}
        }},
        maxBufferLength:10,maxMaxBufferLength:16,backBufferLength:12,
        startPosition:position,enableWorker:true,lowLatencyMode:false,
        capLevelToPlayerSize:true
      });
      player.on(Hls.Events.ERROR,(_,data)=>{if(data.fatal)fallback()});
      player.on(Hls.Events.MEDIA_ATTACHED,()=>{if(current())player.loadSource(stream)});
      player.on(Hls.Events.MANIFEST_PARSED,attempt);
      player.attachMedia(v);
    }).catch(fallback);
  }
  v.defaultMuted=v.muted=false;
  toggle.onclick=()=>select(!original,v.currentTime,!v.paused||v.readyState<2);
  select(!streamOK);
}
light.onclose=()=>{
  if(light.open)return;
  destroyPlayer();
  media.innerHTML="";
  updateClips();
};

$("#close").onclick = () => light.close();
light.onclick = (e) => {
  if (e.target === light) light.close();
};
document.addEventListener("click", (e) => {
  let x = e.target.closest("button,a");
  if (!e.target.closest("#mb")) menu(false);
  if (!x) return;
  if (x.dataset.film) playFilm(x.dataset.film);
  if (x.hasAttribute("data-contact"))openMedia('<div class="contact-code"><img src="'+x.querySelector("img").src+'" alt="微信二维码">微信扫码添加彭富华</div>');
  if (x.dataset.zoom) openMedia(pic(x.dataset.zoom, x.getAttribute("aria-label")));
  if (x.dataset.demo)
    openMedia(
      '<iframe title="交互作品体验" src="assets/' +
        x.dataset.demo +
        '.html" sandbox="allow-scripts allow-downloads"></iframe>',
    );
  if (x.dataset.jump)
    $(x.dataset.jump === "sample" && $("#reader") ? "#reader" : "#" + x.dataset.jump).scrollIntoView({
      behavior: reduced.matches ? "instant" : "smooth",
    });
});
let tocObserver,
  page = 0,
  bookStop = false;
const detail = $("#detail"),
  home = $("main");
const studies={
fast:{
 q:"六个角色，第一眼怎么分清？",idea:"我先把名字遮住，只看轮廓。赤轮的风镜、小焦的双镜头相机、薄荷的喷罐，各自对应一种街头身份。等道具能讲清角色，再把名字和职业放回来。",
 palette:[["101113","赛道底色"],["D7FF19","选择状态"],["FF543C","速度标记"],["DBDBD7","图鉴底纸"]],
 word:"FAST LANE",rule:"大写标题向前倾，和赛车的方向一致。人物可以越过背景，名字和序号始终沿同一条基线排。荧光色只给当前角色和主要操作。",
 steps:[["从海报拆出角色","开场用赛车和全员合影交代世界观。进入图鉴后，一次只讲一个人，拉开人物和介绍文字的距离。"],["让选择有连续性","六名队员共用一套资料结构。切换角色时，同步更新立绘、名字和随身道具，保留当前选中的位置。"],["给拇指留位置","小屏上把选项移到立绘下方。可以直接点头像，也可以按顺序切换，收藏入口跟着当前角色走。"]],
 plates:["f4","f6"],caption:"同一组角色在首页和图鉴里的两种构图",test:"选中赤轮时，风镜上的红色和赛车呼应。切到薄荷，配色跟着喷罐换成青绿。两张人物卡保留了相同的编号和姓名位置。"
},
cars:{
 q:"能否一眼看出三款车的差别？",idea:"轿车看车身比例，越野车看棱角，跑车看前舱。第一屏用环境建立氛围，选车时抽掉风景，只留下同一角度的侧影，方便比较。",
 palette:[["0D1421","夜景深蓝"],["060609","座舱暗部"],["F6F7F8","选车背景"],["6ECCFF","灯光高光"]],
 word:"THE DRIVE",rule:"车型名和规格分两级，名称用大字号，车色和车身特征靠近对应图片。暗色留给环境，浅底留给轮廓，座舱的彩色光带单独控制。",
 steps:[["先排驾驶前的顺序","从整车外观到车型差异，再进入驾驶位。每一屏只做一次选择，让访客随时知道正在看哪款车。"],["让三处信息同步","用同一个车型索引关联侧视图、车名和造型说明。选中越野车后，圆形大灯与方正车身的文字跟着出现。"],["把灯光从底图分离","保留座舱本身的明暗，只对饰板上的光带做颜色反馈。小屏上把选色控件靠近画面，手指操作时仍能看到变化。"]],
 plates:["f7","i43"],caption:"从整车环境到不同车型的场景选择",test:"车型页用水平侧影比较车长和车高。到了经典车的展示画面，我把车身转向镜头，留出上方空间，让两扇车门展开。"
},
book:{
 q:"怎样把十公里，装进十二页？",idea:"我把翻页当成一次沿海跑步。先看到公路，再靠近跑者，接着看到外套和鞋底的细节。读到最后，镜头重新拉远，回到海岸。",
 palette:[["F4F1E9","纸张底色"],["1C1F20","正文墨色"],["F4511B","章节橙"],["9C9693","辅助信息"]],
 word:"FORESHORE",rule:"沿用竖版纸张比例。页码固定在外侧，章节编号靠近标题。大图可以跨页，人物五官、产品名称和正文都避开中缝。",
 steps:[["把内容排成十二个位置","先安排封面、路线、人物、装备和封底。相邻的两页一起看，决定哪一页讲信息，哪一页留给照片。"],["用橙色提示转场","从跑者镜片里的暖色过渡到防风外套，再落到鞋底。翻过几页后，颜色依然把三种尺度的照片连在一起。"],["从纸张到浏览器","封面和封底单独展示，内页保留五组跨页。屏幕小时可以点开单页看细节，左右滑动保留整本画册的阅读顺序。"]],
 plates:["b2","b3","b6","b8"],caption:"路线、人物、面料、鞋底，四种观看距离",test:"最后两段路线各用一页。雾里的山路留给远景，海边的跑者回到近景。封底收起照片，用一组逐渐收短的黑线呼应路线。"
},
bay:{
 q:"日场和夜场，怎么一眼看出是同一场演出？",idea:"我把戴耳机的太阳、海浪和磁带留作共同的识别点。白天用海岸和天空交代地点，入夜把亮度集中到舞台，观众依然能认出那颗太阳。",
 palette:[["062777","海湾蓝"],["FF5423","落日橙"],["FFDB36","选中高亮"],["FFF9E9","票面纸白"]],
 word:"SUNSET LIVE",rule:"主题用粗体压住画面，日期和场地放在稳定的位置。演出单里，时间与艺人名分列对齐，黄色提示当前选项。",
 steps:[["从一张海报延伸到两种比例","横版让海浪向左右铺开，竖版把太阳和舞台沿中轴排列，给顶部标题和底部日期留出空间。"],["把画面搬上舞台","用主屏承接标志，把灯架和侧屏排在两边。预演中改变观看角度，检查侧面的结构有没有挡住主体。"],["从看阵容到排日程","演出按两天分开，切换日期时保留已选场次。生成观演卡时再把两天的收藏合在一起，方便一次查看。"]],
 plates:["i24","a8"],caption:"日景插画与夜场版式的重心变化",test:"横版用海浪把视线引向右侧的太阳。改成手机竖版后，舞台和人群排在太阳下方，日期仍沿着底边，方便快速找到开场时间。"
},
campaign:{
 q:"换了三种商品，怎样保留同一套节奏？",idea:"我把促销海报拆成标题、商品和行动入口。先确定这三块从上到下的阅读顺序，再分别给冰饮、游戏和耳机找一个能被记住的形状。",
 palette:[["FC3302","冰饮橙"],["22046A","像素紫"],["BCF60F","耳机绿"],["151715","深色文字"]],
 word:"NEW DROP",rule:"一张海报只让一种主色占大面积。短标题分行放大，商品边缘可以穿过标题的留白，底部入口保持独立。",
 steps:[["让杯子占满画面","我把杯口朝向镜头，放大冰块和果肉。吸管顺着标题向上延伸，留出下方的日期。"],["用摇杆带出纵深","近处的红色摇杆压住远处的街机灯牌。高光集中在球面，背景只留下霓虹的轮廓。"],["把耳机放在斜线上","耳机从左下向右上倾斜，金属边缘接住亮光。黑白方格从两边穿过，和标题的斜度呼应。"]],
 plates:["a4"],caption:"同一组活动的横幅与竖屏海报",test:"上方横幅放主活动，下方按日期排开三期分会场。单张发布时，每张都保留搜索词和活动时间，离开总图也能看懂。"
}};
// Shared reading width, different photo sequences for each case.
const visuals={
  fast:{
    opening:["fast2.jpg","fast3.jpg","fast4.jpg","fast5.jpg","fast6.jpg","fast7.jpg"],
    showcase:["i34","i35"], feature:["f6"], process:["f4","f5","f6"],
    final:["fast2.jpg","fast6.jpg"], caption:"赤轮的风镜，薄荷的喷罐",
    lead:"六种颜色，六个街头角色"
  },
  cars:{
    opening:["cars5.jpg","cars6.jpg","cars7.jpg"],
    showcase:["f8"], feature:["f9"], process:["cars1.jpg","cars2.jpg","cars3.jpg"],
    final:["cars4.jpg"], caption:"从侧影到鸥翼车门",lead:"同一视角，比较车身比例"
  },
  book:{
    opening:["b2","b3","b6","b8"],feature:["f3"],process:["b1","b4","b7"],
    final:["b9","b10","b11"],caption:"从山地路段回到滨海公路",lead:"镜头从海岸推近到鞋底"
  },
  bay:{
    opening:["i24","i25"],showcase:["lineDay.jpg","lineNight.jpg"],
    feature:["scene-stage"],process:["i24","scene-stage","lineNight.jpg"],
    final:["a8","a7"],caption:"从主海报到夜场竖版",lead:"同一颗太阳，日夜两种光线"
  },
  campaign:{
    opening:["a1","a2","a3"],showcase:["a1","a2","a3"],feature:["a6","a5"],
    process:["a1","a2","a3"],final:["a4"],caption:"一张总图，三期上新",
    lead:"手写字、像素字、斜体字"
  }
};
function render(p) {
  bookToken++;bookStop=false;pending=0;
  const [id,name,title,type,color,bg,fg,key,desc,body,sect,sub,photos,more,notes,last,action,demo]=p;
  const n=projects.indexOf(p), next=projects[(n+1)%projects.length];
  const d=studies[id],v=visuals[id];
  const sections=[
    ["overview","项目介绍"],["intent","创作思路"],["rules","视觉规范"],["sample","作品展示"],
    ["process","设计细节"],["making","制作过程"],["edition","应用延展"]
  ];
  const jump=()=>'<button class="cta" '+(demo?'data-demo="'+demo+'"':'data-jump="sample"')+'>'+action+'</button>';
  const mediaRow=(keys,kind)=>'<div class="case-images '+kind+'">'+keys.map(k=>zoom(k,name)).join("")+'</div>';
  const note=(num,label,heading,text)=>'<div class="case-note"><div><small>'+num+'　/　'+label+'</small><h3>'+heading+'</h3></div><p>'+text+'</p></div>';
  const paper=id==="book",festival=id==="bay",commerce=id==="campaign";
  const inspect=commerce ?
    '<div class="compare-posters" role="group" aria-label="对照三张海报的版式">'+
    ["整张海报","主标题","商品","活动入口"].map((text,i)=>'<button type="button" aria-pressed="'+(i===0)+'" data-part="'+i+'">'+text+'</button>').join("")+"</div>" : "";
  const schedule=commerce ?
    '<div class="campaign-layout"><ol class="promotion-dates">'+
    [["07.15 — 07.19","夏日冰饮券"],["07.20 — 07.26","像素闯关赛"],["07.27 — 07.31","耳机上新周"]].map(([date,subject],i)=>'<li><span>'+date+'</span><b>'+subject+'</b></li>').join("")+
    "</ol>"+mediaRow(v.final,"closing-grid")+"</div>" : mediaRow(v.final,"closing-grid");
  const hero=paper?mediaRow(["b0","b6","b3"],"book-front"):zoom(key,name);
  const sample=paper?'<div class="viewer" id="reader"><div class="spread"></div><div class="controls"><button data-page="-1">上一页</button><span aria-live="polite"></span><button data-page="1">下一页</button></div></div>':mediaRow(v.showcase,"showcase");
  detail.style="--bg:"+bg+";--fg:"+fg+";--accent:"+color;
  detail.dataset.case=id;
  detail.innerHTML=
    '<section class="projectHero" id="overview"><div class="rail">'+
      '<div class="pathline"><a href="#works">全部项目</a><span>'+num(n+1)+' / 05　 ·　'+type.toUpperCase()+'</span></div>'+
      '<div class="case-intro"><div><small>'+title+'</small><h2>'+name+'</h2></div><div><p>'+body+'</p><div class="case-actions">'+jump()+'<span>'+roles[id]+'</span></div></div></div>'+
      '<div class="key-visual">'+hero+'</div></div></section>'+
    '<section id="intent"><div class="rail">'+note("01","创作思路",d.q,d.idea)+
      mediaRow(v.opening,"opening-grid")+'<div class="image-note"><span>'+v.lead+'</span><span>'+d.word+'　/　01</span></div></div></section>'+
    '<section id="rules"><div class="rail"><div class="rule-copy"><div><small>02　/　色彩与排版</small><div class="wordmark">'+d.word+'</div></div><p>'+d.rule+'</p></div>'+
      '<div class="swatches">'+d.palette.map(([code,use])=>'<div><i style="background:#'+code+'"></i><span>'+use+'</span><small>#'+code+'</small></div>').join("")+'</div></div></section>'+
    '<section id="sample"><div class="rail">'+note("03",title,sect,sub)+inspect+sample+'</div></section>'+
    '<section id="process"><div class="rail feature"><div><small>04　/　设计细节</small><h3>'+more+'</h3><p>'+notes+'</p>'+
      (festival?'<button class="cta" data-demo="stage">打开舞台预演</button>':"")+'</div>'+mediaRow(v.feature,"feature-shot")+'</div></section>'+
    '<section id="making"><div class="rail"><div class="part-name"><small>05　/　'+(paper||id==="campaign"?"制作过程":"设计与开发")+'</small><span>'+name+'</span></div>'+
      '<div class="steps">'+d.steps.map(([headline,text],i)=>'<article>'+zoom(v.process[i],headline)+'<h4><small>'+num(i+1)+'</small>'+headline+'</h4><p>'+text+'</p></article>').join("")+'</div></div></section>'+
    '<section id="edition"><div class="rail">'+note("06","应用延展",v.caption,d.test)+schedule+
      '<div class="case-links">'+jump()+'<a href="#works">全部项目</a><a href="'+url(next[0])+'">下一个　/　'+next[1]+'</a></div></div></section>'+
    '<div class="chapterNav">'+sections.map(([anchor,label])=>'<button data-jump="'+anchor+'" aria-label="'+label+'"><span>'+label+'</span></button>').join("")+'</div>';
  if(commerce){
    const parts=$$(".compare-posters button",detail);
    parts.forEach(b=>b.onclick=()=>{
      parts.forEach(item=>item.setAttribute("aria-pressed",String(item===b)));
      $(".showcase",detail).dataset.part=b.dataset.part;
    });
  }
  tocObserver=new IntersectionObserver(items=>{
    items.forEach(item=>{
      if(item.isIntersecting)$$(".chapterNav button").forEach(b=>b.classList.toggle("active",b.dataset.jump===item.target.id));
    });
  },{rootMargin:"-40% 0px -45% 0px"});
  sections.forEach(([anchor])=>tocObserver.observe($("#"+anchor)));
  if(id==="book"){
    page = 0;
    paintBook();
    for(let i=0;i<12;i++){let img=new Image();img.src="assets/b"+i+".webp"}
    let startY=0,start = null,
      moved = false;
    const pages = $(".spread");
    pages.onpointerdown = (e) => {
      startY=e.clientY;start = e.clientX;
      moved = false;
      (e.target.closest("button") || pages).setPointerCapture(e.pointerId);
    };
    pages.onpointercancel = () => {
      start = null;
      moved = true;
    };
    pages.onpointerup = (e) => {
      if (start == null) return;
      let dx = e.clientX - start;
      start = null;
      if (Math.abs(dx) > 35 && Math.abs(dx)>Math.abs(e.clientY-startY)) {
        moved = true;
        flip(dx > 0 ? -1 : 1);
      }
    };
    pages.onclick = (e) => {
      if (moved && e.detail) {
        e.stopPropagation();
        moved = false;
      }
    };
    $$("[data-page]").forEach((b) => (b.onclick = () => flip(+b.dataset.page)));
  }
}
function paintBook(){
 const spread=$(".spread");
 if(!spread)return;
 const ids=page===0?[0]:page===6?[11]:[page*2-1,page*2];
 spread.classList.toggle("double",ids.length===2);
 spread.innerHTML=ids.map(i=>zoom("b"+i,"画册第"+(i+1)+"页")).join("");
 $(".controls span").textContent=ids.map(i=>String(i+1).padStart(2,"0")).join(" – ")+" / 12";
 $('[data-page="-1"]').disabled=page===0;
 $('[data-page="1"]').disabled=page===6;
}
let pending=0,bookToken=0;
async function flip(dir){
 const spread=$(".spread");
 if(!spread)return;
 if(bookStop){pending=Math.max(-6,Math.min(6,pending+dir));return}
 const dest=page+dir;
 if(dest<0||dest>6){pending=0;return}
 const token=bookToken;
 bookStop=true;
 const load=[dest===0?0:dest*2-1,dest===6?11:dest*2].map(i=>{
   const im=new Image();im.src="assets/b"+i+".webp";return im.decode().catch(()=>{});
 });
 await Promise.all(load);
 if(token!==bookToken||!spread.isConnected)return;
 if(!reduced.matches){
   const going=dir>0;
   const front=going?page*2:page*2-1;
   const back=going?dest*2-1:dest*2;
   const left=going?(page===0?null:page*2-1):(dest===0?null:dest*2-1);
   const right=going?(dest===6?null:dest*2):(page===6?null:page*2);
   const half=i=>'<div class="fixedHalf">'+(i===null?"":pic("b"+i))+'</div>';
   const offset=n=>n===0?-25:n===6?25:0;
   spread.classList.remove("double");
   spread.innerHTML=half(left)+half(right)+'<div class="turn'+(going?'':' prev')+'">'+pic("b"+front)+pic("b"+back)+'</div>';
   const timing={duration:470,easing:"cubic-bezier(.45,.05,.24,1)",fill:"forwards"};
   const leaf=$(".turn",spread).animate([{transform:"rotateY(0deg)"},{transform:"rotateY("+(going?-180:180)+"deg)"}],timing);
   const slide=spread.animate([page,dest].map(n=>({transform:"translateX("+offset(n)+"%)"})),timing);
   await leaf.finished.catch(()=>{});
   slide.cancel();
   if(token!==bookToken||!spread.isConnected)return;
 }
 page=dest;paintBook();bookStop=false;
 if(pending){const d=Math.sign(pending);pending-=d;flip(d)}
}
document.addEventListener("keydown", (e) => {
  if (light.open) return;
  if (e.key === "Escape") {
    if (!$("#menu").hidden) {
      menu(false);
      $("#mb").focus();
    } else if (!detail.hidden) location.hash = "works";
  }
  if ($(".spread") && ["ArrowLeft", "ArrowRight"].includes(e.key)) {
    e.preventDefault();
    flip(e.key === "ArrowLeft" ? -1 : 1);
  }
});
history.scrollRestoration = "manual";
let lastPos = 0;
function route(initial = false) {
  if (light.open) light.close();

  menu(false);
  tocObserver?.disconnect();
  let hash = location.hash.slice(1),
    p = projects.find((x) => hash === "project/" + x[0]);
  const deep = !detail.hidden;
  if (p) {
    if (!deep) {
      lastPos = scrollY;
    }
    home.hidden = true;
    detail.hidden = false;
    render(p);
    scrollTo(0, 0);
    document.title = p[1] + " / 彭富华作品集";
  } else {
    home.hidden = false;
    detail.hidden = true;
    detail.innerHTML = "";
    document.title = "彭富华 · 个人作品集 / PENG FUHUA";
    let to = document.getElementById(hash);
    if ((!to || history.state?.restore) && deep && lastPos)
      scrollTo(0, history.state?.restore || lastPos);
    else if (hash === "world" && !short.matches) {
      const rect = ring.getBoundingClientRect();
      scrollTo({
        top: scrollY + rect.top - Math.max(0, (innerHeight - rect.height) * 0.44),
        behavior: initial || deep || reduced.matches ? "instant" : "smooth",
      });
    } else
      (to || $("#home")).scrollIntoView({
        behavior: initial || deep || reduced.matches ? "instant" : "smooth",
      });
  }
}
window.onhashchange = () => route();
route(true);
document.addEventListener("click", (e) => {
  let a = e.target.closest('a[href^="#"]');
  if (!a || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  if (location.hash === a.hash) route();
  else {
    if (a.hash.startsWith("#project/") && !home.hidden)
      history.replaceState({ restore: scrollY }, "", location.href);
    history.pushState(null, "", a.hash);
    route();
  }
});
if (location.hash && location.hash !== "#home") $("#opening").hidden = true;
const reveal = new IntersectionObserver(
  (xs) =>
    xs.forEach((x) => {
      if (x.isIntersecting && !reduced.matches) {
        x.target.animate(
          [
            { opacity: 0, transform: "translateY(33px)" },
            { opacity: 1, transform: "translateY(0)" },
          ],
          { duration: 640, easing: "cubic-bezier(.2,.76,.21,1)", fill: "backwards" },
        );
        reveal.unobserve(x.target);
      }
    }),
  { threshold: 0.08 },
);
$$(".cinema-bar,#works h2,footer h2").forEach((el) => reveal.observe(el));
