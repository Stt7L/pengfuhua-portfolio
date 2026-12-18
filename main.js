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
    "从一张横幅到三张竖屏",
    "冰饮用高亮橙和冰块突出清凉感，游戏用像素字和摇杆，耳机用荧光绿衬托轮廓。",
    ["a1", "a2", "a3"],
    "从模型到主视觉",
    "在 Blender 里搭建活动标志，调整倒角和材质，再把它放回海报，检查缩小后的识别度。",
    "a5",
    "查看系列海报",
    "",
  ],
];
const ability = [
  [
    "CONTENT STRATEGY",
    "内容运营",
    "我在办公设备和传媒教育行业运营过抖音、小红书和视频号，也参与过直播间搭建和私域社群维护。做选题复盘时，我会先比较播放量接近的内容，再看哪些问题更值得继续讲。",
  ],
  [
    "MOTION & FILM",
    "视频与动效",
    "能独立完成选题、脚本、拍摄和剪辑。我参与过双人访谈的直播间搭建，也把长访谈剪成单独回答一个问题的短片。做考后访谈时，我把提问放到画面上，保留学生回答时的语气和停顿。",
  ],
  [
    "ART DIRECTION",
    "视觉与排版",
    "我做过公众号长图、小红书组图、线下活动物料和 26 页招生手册。手机端把开班时间放在封面，画册里则把不同专业的介绍排成相同的顺序，方便家长翻页比较。",
  ],
  [
    "3D & INTERACTION",
    "三维与交互",
    "我用 Blender 做建模、场景搭建和渲染，也制作可以切换内容和体验操作的网页原型。先定分镜和视觉方向，再逐个检查材质、光线与交互反馈。",
  ],
];
const pic = (k, alt = "", lazy = false) =>
  "<img " +
  (lazy ? 'loading="lazy" ' : "") +
  'decoding="async" draggable="false" src="assets/' +
  k +
  '.webp" alt="' +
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
$(".abilities").innerHTML = ability
  .map(
    ([en, cn, text], i) =>
      "<details><summary><small>0" +
      (i + 1) +
      " /</small><strong>" +
      en +
      "</strong><span>" +
      cn +
      "</span></summary><p>" +
      text +
      "</p></details>",
  )
  .join("");
$(".abilities details").insertAdjacentHTML(
  "beforeend",
  '<div class="insight"><div><span>租赁耗材怎么选</span><strong>3.60%</strong><small>1,196 次播放 · 43 次转发</small></div><div><span>办公行业的出路</span><strong>0.42%</strong><small>1,193 次播放 · 5 次转发</small></div></div><p>两条内容的播放量只差 3 次。基于这次对比，我会优先测试更具体的问题，比如“给客户配租赁机，哪种纸最容易卡？”再看同类选题的转发和评论。<br><br>视频号周报节选 · 2026 年 5 月 6 日。以上为两条视频各自的转发次数占播放量的比例。</p>',
);

const archive = [
 ["UI DESIGN","网页交互","车型切换 / 座舱灯光","f8","cars"],
 ["GRAPHIC DESIGN","平面设计","岸线跑者 / 运动画册","b3","book"],
 ["E-COMMERCE","电商设计","活动主视觉 / 系列海报","a0","campaign"],
 ["EVENT VISUAL","活动视觉","音乐节 / 舞台预演","i24","bay"]
];
$(".fan").innerHTML=archive.map(([en,title,sub,k,id],i)=>
 '<a href="'+url(id)+'" class="sheet" style="--i:'+i+'">'+
 '<small>0'+(i+1)+'<span>2026</span></small>'+pic(k,"")+'<div>'+en+'</div><strong>'+title+'</strong><p>'+sub+'</p><small>OPEN CASE<span>+</span></small></a>'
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
  fan.inert = !open;
  toggle.setAttribute("aria-expanded",String(open));
  toggle.textContent = open ? "收起目录  −" : "展开目录  +";
}
setFan(false);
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
  ["display","会议大屏为什么会卡？","真人口播","00:46","portrait"],
  ["interview-b","校考期间的难忘瞬间","考后访谈","02:06","wide"],
  ["print","企业打印机怎么选？","真人口播","00:48","portrait"],
  ["interview-a","考前一个月的集训","考后访谈","01:58","wide"],
  ["service","企业电脑怎么维护？","真人口播","00:44","portrait"],
  ["sound","大型活动背后的声音","行业对谈","00:56","wide"],
  ["ink","粤语讲打印机","粤语口播","00:24","portrait"],
  ["teachers","走近播音导师","人物短片","02:02","wide"]
];
$(".screenings").innerHTML = films.map(([key,title,type,duration,shape],i) =>
  '<button data-film="'+key+'" class="'+shape+'" aria-label="放大查看'+type+'《'+title+'》 '+duration+'">'+
  '<span class="slate">0'+(i+1)+' / '+type+'<time>'+duration+'</time></span>'+
  '<span class="frame"><video autoplay muted loop playsinline preload="none" data-src="'+key+'" poster="assets/'+key+'.webp" aria-hidden="true"></video></span><strong>'+title+'</strong></button>'
).join("");

const previews=$$(".frame video");
let watching=true;
const autoBtn=$("#autoplay");
function updateClips(){
 autoBtn.textContent=watching?"暂停播放":"继续播放";
 previews.forEach(v=>{
  if(watching && v.inView && !document.hidden && !$("#light").open && !$("main").hidden) {
    v.defaultMuted=v.muted=true;
    if(!v.getAttribute("src"))v.src="assets/"+v.dataset.src+"-inline.mp4";
    if(v.paused)v.play().catch(err=>{
      if(err.name==="NotAllowedError")autoBtn.textContent="继续播放";
    });
  } else v.pause();
 });
}
const filmView=new IntersectionObserver(entries=>{
 entries.forEach(e=>e.target.inView=e.isIntersecting);
 updateClips();
},{threshold:0});
previews.forEach(v=>filmView.observe(v));
autoBtn.onclick=()=>{watching=autoBtn.textContent==="继续播放";updateClips()};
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
  ["i25", "AFTER<br>DARK", "bay"],
  ["b2", "THE<br>COAST", "book"],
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

function playFilm(key) {
  const [_,title,,,shape] = films.find(([k])=>k===key) || ["","映场 Ⅷ · 作品集","","","wide"];
  openMedia('<video class="'+shape+'" controls playsinline aria-label="'+title+'" poster="assets/'+
    (key==="showreel"?"reel-cover":key)+'.webp" src="assets/'+key+'.mp4"></video>');
  const movie = $("video",media);
  movie.muted=key!=="showreel";
  const inline=previews.find(v=>v.dataset.src===key);
  if(inline && inline.currentTime>0)movie.currentTime=inline.currentTime;
  movie.onerror = () => {
    if (light.open && movie.isConnected) media.innerHTML = '<a href="assets/'+key+'.mp4">暂时无法播放，点此打开原片</a>';
  };
  movie.play().catch(() => { if (light.open) movie.focus() });
}

light.onclose = () => {
  media.innerHTML = "";updateClips();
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
 plates:["f4","f6"],caption:"同一组角色在首页和图鉴里的两种构图",test:"选中「小焦」，再切到「薄荷」，看看两个人的道具如何替代一段自我介绍。"
},
cars:{
 q:"能否一眼看出三款车的差别？",idea:"轿车看车身比例，越野车看棱角，跑车看前舱。第一屏用环境建立氛围，选车时抽掉风景，只留下同一角度的侧影，方便比较。",
 palette:[["0D1421","夜景深蓝"],["060609","座舱暗部"],["F6F7F8","选车背景"],["6ECCFF","灯光高光"]],
 word:"THE DRIVE",rule:"车型名和规格分两级，名称用大字号，车色和车身特征靠近对应图片。暗色留给环境，浅底留给轮廓，座舱的彩色光带单独控制。",
 steps:[["先排驾驶前的顺序","从整车外观到车型差异，再进入驾驶位。每一屏只做一次选择，让访客随时知道正在看哪款车。"],["让三处信息同步","用同一个车型索引关联侧视图、车名和造型说明。选中越野车后，圆形大灯与方正车身的文字跟着出现。"],["把灯光从底图分离","保留座舱本身的明暗，只对饰板上的光带做颜色反馈。小屏上把选色控件靠近画面，手指操作时仍能看到变化。"]],
 plates:["f7","i43"],caption:"从整车环境到不同车型的场景选择",test:"进入车型页比较三款车，再到座舱切换氛围灯，留意光线落在饰板上的位置。"
},
book:{
 q:"怎样把十公里，装进十二页？",idea:"我把翻页当成一次沿海跑步。先看到公路，再靠近跑者，接着看到外套和鞋底的细节。读到最后，镜头重新拉远，回到海岸。",
 palette:[["F4F1E9","纸张底色"],["1C1F20","正文墨色"],["F4511B","章节橙"],["9C9693","辅助信息"]],
 word:"FORESHORE",rule:"沿用竖版纸张比例。页码固定在外侧，章节编号靠近标题。大图可以跨页，人物五官、产品名称和正文都避开中缝。",
 steps:[["把内容排成十二个位置","先安排封面、路线、人物、装备和封底。相邻的两页一起看，决定哪一页讲信息，哪一页留给照片。"],["用橙色提示转场","从跑者镜片里的暖色过渡到防风外套，再落到鞋底。翻过几页后，颜色依然把三种尺度的照片连在一起。"],["从纸张到浏览器","封面和封底单独展示，内页保留五组跨页。屏幕小时可以点开单页看细节，左右滑动保留整本画册的阅读顺序。"]],
 plates:["b2","b3","b6","b8"],caption:"路线、人物、面料、鞋底，四种观看距离",test:"翻到第 8、9 页看鞋底跨过书脊的处理。点击任一页，可以单独查看细节。"
},
bay:{
 q:"日场和夜场，怎么一眼看出是同一场演出？",idea:"我把戴耳机的太阳、海浪和磁带留作共同的识别点。白天用海岸和天空交代地点，入夜把亮度集中到舞台，观众依然能认出那颗太阳。",
 palette:[["062777","海湾蓝"],["FF5423","落日橙"],["FFDB36","选中高亮"],["FFF9E9","票面纸白"]],
 word:"SUNSET LIVE",rule:"主题用粗体压住画面，日期和场地放在稳定的位置。演出单里，时间与艺人名分列对齐，黄色提示当前选项。",
 steps:[["从一张海报延伸到两种比例","横版让海浪向左右铺开，竖版把太阳和舞台沿中轴排列，给顶部标题和底部日期留出空间。"],["把画面搬上舞台","用主屏承接标志，把灯架和侧屏排在两边。预演中改变观看角度，检查侧面的结构有没有挡住主体。"],["从看阵容到排日程","演出按两天分开，切换日期时保留已选场次。生成观演卡时再把两天的收藏合在一起，方便一次查看。"]],
 plates:["i24","a8"],caption:"日景插画与夜场版式的重心变化",test:"在周六和周日各选一场，生成双日观演卡。前面的舞台预演可以切换视角，查看灯架和主屏的位置。"
},
campaign:{
 q:"换了三种商品，怎样保留同一套节奏？",idea:"我把促销海报拆成标题、商品和行动入口。先确定这三块从上到下的阅读顺序，再分别给冰饮、游戏和耳机找一个能被记住的形状。",
 palette:[["FC3302","冰饮橙"],["22046A","像素紫"],["BCF60F","耳机绿"],["151715","深色文字"]],
 word:"NEW DROP",rule:"一张海报只让一种主色占大面积。短标题分行放大，商品边缘可以穿过标题的留白，底部入口保持独立。",
 steps:[["把卖点换成形状","冰块和果肉强调清凉，摇杆和方块字指向游戏，金属耳罩配高对比曲线表现声音。"],["先检查轮廓再加材质","制作立体标志时，先看灰模的厚度和转角，再调整高光，避免缩小后几层轮廓黏在一起。"],["按投放位置重新构图","横幅让商品和标题左右并置。竖屏把主体移到中段，标题上移，三张并排时仍能看到一致的阅读顺序。"]],
 plates:["a4"],caption:"同一组活动的横幅与竖屏海报",test:"将三张竖版放在一起看，比较标题的位置、商品的占比和底部入口。"
}};
function chapters(id,name,demo,action){
 const d=studies[id];
 return '<section id="intent" class="intent journal"><small>03　/　设计出发点</small><h3>'+d.q+'</h3><p>'+d.idea+'</p></section>'+
 '<section id="rules" class="journal rules"><small>04　/　视觉规范　·　COLOR &amp; TYPE</small><div class="specimen">'+d.word+'</div><p>'+d.rule+'</p><div class="palette">'+d.palette.map(([code,use])=>'<div><i style="background:#'+code+'"></i>'+use+'<small>#'+code+'</small></div>').join("")+'</div></section>'+
 '<section id="making" class="journal making"><small>05　/　'+(["book","campaign"].includes(id)?"制作过程":"设计与开发")+'</small><h3>'+name+' <em>Process</em></h3>'+
 d.steps.map(([title,copy],i)=>'<div class="step"><small>0'+(i+1)+'</small><h4>'+title+'</h4><p>'+copy+'</p></div>').join("")+'</section>'+
 '<section id="edition" class="journal edition"><small>06　/　细节对照</small><div class="plates '+id+'">'+d.plates.map(k=>zoom(k,name)).join("")+'</div><h3>'+d.caption+'</h3><p>'+d.test+'</p><button class="cta" '+(demo?'data-demo="'+demo+'"':'data-jump="sample"')+'>'+action+'</button></section>';
}
function render(p) {
  bookToken++;bookStop=false;pending=0;
  const [
    id,
    name,
    title,
    type,
    color,
    bg,
    fg,
    key,
    desc,
    body,
    sect,
    sub,
    photos,
    more,
    notes,
    last,
    action,
    demo,
  ] = p;
  const n = projects.indexOf(p),
    next = projects[(n + 1) % projects.length];
  detail.style = "--bg:" + bg + ";--fg:" + fg + ";--accent:" + color;
  detail.innerHTML =
    '<div class="case" id="overview"><div class="eyebrow"><a href="#works">ALL PROJECTS　/　全部作品</a><span>0' +
    (n + 1) +
    '　/　05</span></div><div class="caseTop"><div><small>项目档案　/　PROJECT NOTES</small><h2>' +
    name +
    '</h2><div class="big"><span>' +
    type +
    "</span></div><p>" +
    body +
    '</p><div class="role">我的工作　' +
    roles[id] +
    '</div><button class="cta" ' +
    (demo ? 'data-demo="' + demo + '"' : 'data-jump="sample"') +
    ">" +
    action +
    "</button></div>" +
    zoom(id === "book" ? "f2" : key, name) +
    "</div></div>" +
    '<section id="sample" class="caseMid"><small>01　/　' +
    title +
    "</small><h3>" +
    sect +
    "</h3><p>" +
    sub +
    "</p>" +
    (id === "book"
      ? '<div class="viewer" id="reader"><div class="spread"></div><div class="controls"><button data-page="-1">上一页</button><span aria-live="polite"></span><button data-page="1">下一页</button></div></div>'
      : '<div class="' +
        (photos.length > 2 ? "phones" : photos.length === 2 ? "split" : "wide") +
        '">' +
        photos.map((k) => zoom(k, name)).join("") +
        "</div>") +
    "</section>" +
    '<section id="process" class="pair"><div><small>02　/　DESIGN NOTES</small><h3>' +
    more +
    "</h3><p>" +
    notes +
    "</p>" +
    (id === "bay"
      ? '<button class="cta" data-demo="stage">打开舞台预演</button>'
        : "") +
    "</div>" +
    zoom(last, name) +
    "</section>" +
    chapters(id,name,demo,action)+
    '<div class="caseEnd"><a href="#works">项目目录</a><a href="' +
    url(next[0]) +
    '">下一个 / ' +
    next[1] +
    "</a></div>" +
    '<div class="chapterNav">' +
    ["项目介绍","作品展示","设计细节","出发点","视觉规范","制作过程","细节对照"]
      .map(
        (s, i) =>
          '<button data-jump="' +
          ["overview","sample","process","intent","rules","making","edition"][i] +
          '" aria-label="' +
          s +
          '"><span>' +
          s +
          "</span></button>",
      )
      .join("") +
    "</div>";
  tocObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((x) => {
        if (x.isIntersecting)
          $$(".chapterNav button").forEach((b) =>
            b.classList.toggle("active", b.dataset.jump === x.target.id),
          );
      });
    },
    { rootMargin: "-35% 0px -35% 0px" },
  );
  ["overview","sample","process","intent","rules","making","edition"].forEach((s) => tocObserver.observe($("#" + s)));
  if (id === "book") {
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
$$(".statement,.manifest>div,.film-head,.screenings,#works h2,footer h2").forEach((el) => reveal.observe(el));
