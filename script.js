"use strict";
const $=(s)=>document.querySelector(s), $$=(s)=>[...document.querySelectorAll(s)];
const headerNav=$("#nav"), toggle=$(".nav-toggle");
function closeNav(){headerNav.classList.remove("open");toggle.setAttribute("aria-expanded","false");toggle.setAttribute("aria-label","Открыть меню")}
toggle.addEventListener("click",()=>{const v=toggle.getAttribute("aria-expanded")==="true";if(v){closeNav();return}toggle.setAttribute("aria-expanded","true");toggle.setAttribute("aria-label","Закрыть меню");headerNav.classList.add("open")});
$$("#nav a").forEach(a=>a.addEventListener("click",closeNav));
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&headerNav.classList.contains("open")){closeNav();toggle.focus()}});
const dishes=[{image:"prawns.jpg",caption:"Морепродукты",alt:"Морепродукты на белой тарелке"},{image:"fish.jpg",caption:"Рыба и пряности",alt:"Рыба с пряностями"},{image:"salmon.jpg",caption:"Рыбные блюда",alt:"Рыба на белой тарелке"}];
let dishIndex=0,plateTransition=0;
const reducedMotion=matchMedia("(prefers-reduced-motion: reduce)").matches;
function selectPlate(i){
  const next=(i+dishes.length)%dishes.length,d=dishes[next],img=$("#plate-img"),overlay=$("#plate-overlay"),generation=++plateTransition;
  dishIndex=next;$("#plate-caption").textContent=d.caption;$("#plate-count").textContent=String(next+1).padStart(2,"0")+" / 03";
  const incoming=new Image();incoming.src="assets/"+d.image;
  const swap=()=>{
    if(generation!==plateTransition)return;
    overlay.style.opacity="0";overlay.src=incoming.src;
    const commit=()=>{if(generation!==plateTransition)return;img.src=incoming.src;img.alt=d.alt;overlay.style.transition="none";overlay.style.opacity="0";requestAnimationFrame(()=>{overlay.style.transition=""})};
    if(reducedMotion){commit();return}
    requestAnimationFrame(()=>requestAnimationFrame(()=>{if(generation!==plateTransition)return;overlay.style.opacity="1";setTimeout(commit,560)}));
  };
  if(incoming.complete&&incoming.naturalWidth)swap();else incoming.addEventListener("load",swap,{once:true});
}
$("#plate-prev").addEventListener("click",()=>selectPlate(dishIndex-1));$("#plate-next").addEventListener("click",()=>selectPlate(dishIndex+1));
$$(".menu-tabs button").forEach(b=>b.addEventListener("click",()=>{$$(".menu-tabs button").forEach(t=>{t.classList.toggle("active",t===b);t.setAttribute("aria-pressed",String(t===b))});$$(".dish").forEach(d=>d.hidden=b.dataset.filter!=="all"&&d.dataset.category!==b.dataset.filter);}));
const occasions={
 lunch:{index:"01",kicker:"A moment to yourself",title:"Время для себя.",description:"Неспешная встреча в центре города, разговоры за столом и вкусы Средиземноморья.",image:"day-detail.jpg",alt:"Светлый интерьер SALT",caption:"The everyday ritual",link:"#menu",cta:"Посмотреть меню"},
 dinner:{index:"02",kicker:"An evening together",title:"Вечер для двоих.",description:"Оставьте за дверью суету города. Разделите любимые блюда и время с теми, кто вам дорог.",image:"table.jpg",alt:"Стол в тёплом вечернем интерьере SALT",caption:"An evening in Salt",link:"#reserve",cta:"Забронировать стол"},
 special:{index:"03",kicker:"Something to celebrate",title:"Моменты, которые остаются.",description:"Соберите близких за одним столом. Для камерных встреч и особенных событий — пространство SALT.",image:"private.jpg",alt:"Приватный зал SALT",caption:"Private dining",link:"#events",cta:"О частных событиях"}
};
function selectOccasion(key){
 const o=occasions[key]; if(!o)return;
 $$(".occasion-option").forEach(b=>{const active=b.dataset.occasion===key;b.classList.toggle("active",active);b.setAttribute("aria-pressed",String(active))});
 $("#occasion-kicker").textContent=o.kicker;
 $("#occasion-title").textContent=o.title;
 $("#occasion-description").textContent=o.description;
 const cta=$("#occasion-cta");cta.href=o.link;cta.firstChild.nodeValue=o.cta+" ";
 const img=$("#occasion-img");img.src="assets/"+o.image;img.alt=o.alt;
 $("#occasion-caption").textContent=o.index+" / "+o.caption;
}
$$(".occasion-option").forEach(b=>b.addEventListener("click",()=>selectOccasion(b.dataset.occasion)));
const film=$("#film-dialog"), dish=$("#dish-dialog"), reserve=$("#reserve-dialog");
function show(d){if(!d.open)d.showModal()}
$$("[data-close]").forEach(b=>b.addEventListener("click",()=>b.closest("dialog").close()));
$$("dialog").forEach(d=>d.addEventListener("click",e=>{if(e.target===d)d.close()}));
const player=$("#bg-video");
$("#film-open").addEventListener("click",()=>{player.pause();$("#film-frame").replaceChildren();const iframe=document.createElement("iframe");iframe.src="https://www.youtube-nocookie.com/embed/nP_jJpeJ6DY?autoplay=1&rel=0";iframe.title="Оригинальный ролик SALT";iframe.allow="autoplay; encrypted-media; picture-in-picture";iframe.allowFullscreen=true;$("#film-frame").append(iframe);show(film)});
film.addEventListener("close",()=>{$("#film-frame").replaceChildren();syncHeroPlayback();});
$$(".dish-image").forEach(b=>b.addEventListener("click",()=>{$("#dish-photo").src="assets/"+b.dataset.image;$("#dish-photo").alt=b.dataset.dish;$("#dish-title").textContent=b.dataset.dish;show(dish)}));
$("#reserve-open").addEventListener("click",()=>show(reserve));
let heroVisible=true,userPaused=reducedMotion;
const heroToggle=$("#hero-toggle");
function syncHeroPlayback(){
  const play=heroVisible&&!document.hidden&&!film.open&&!userPaused;
  if(play)player.play().catch(()=>{});else player.pause();
  heroToggle.setAttribute("aria-pressed",String(userPaused));
  heroToggle.setAttribute("aria-label",userPaused?"Воспроизвести видео":"Пауза видео");
  $("#hero-toggle-text").textContent=userPaused?"Воспроизвести":"Пауза";
  heroToggle.classList.toggle("paused",userPaused);
}
player.addEventListener("playing",()=>$("#hero-video").classList.add("ready"));
player.addEventListener("error",()=>$("#hero-video").classList.remove("ready"));
heroToggle.addEventListener("click",()=>{userPaused=!userPaused;syncHeroPlayback()});
if("IntersectionObserver" in window){new IntersectionObserver(e=>{heroVisible=e[0].isIntersecting;syncHeroPlayback()},{threshold:.15}).observe($("#home"))}
document.addEventListener("visibilitychange",syncHeroPlayback);
syncHeroPlayback();
