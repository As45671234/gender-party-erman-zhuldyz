(function(){"use strict";
var grid=document.getElementById("grid"),tiles=[].slice.call(grid.querySelectorAll(".tile")),ROW=6;

/* masonry */
function layout(){var gap=parseFloat(getComputedStyle(grid).rowGap)||0;
  tiles.forEach(function(t){var w=t.getBoundingClientRect().width;if(!w)return;
    var h=w/(parseFloat(t.dataset.ar)||1);t.style.gridRowEnd="span "+Math.max(1,Math.round((h+gap)/(ROW+gap)))})}
var raf;function relayout(){cancelAnimationFrame(raf);raf=requestAnimationFrame(layout)}
window.addEventListener("resize",relayout);window.addEventListener("load",relayout);layout();

/* lazy */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var img=e.target;io.unobserve(img);
  img.src=img.dataset.src;img.complete?img.classList.add("ready"):img.addEventListener("load",function(){img.classList.add("ready")},{once:true})})},{rootMargin:"700px 0px"});
tiles.forEach(function(t){io.observe(t.querySelector("img"))});

/* hero slideshow */
(function(){var imgs=[].slice.call(document.querySelectorAll("#heroBg img")),n=0;if(!imgs.length)return;imgs[0].classList.add("on");
  if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  setInterval(function(){imgs[n].classList.remove("on");n=(n+1)%imgs.length;imgs[n].classList.add("on")},6000)})();

/* шарики */
(function(){var box=document.getElementById("balloons");if(!box)return;
  var cols=["#9ccdf3","#f6b3ca","#ffffff","#7fb8ea","#f08fb3","#e8d3a2"];
  for(var i=0;i<14;i++){var b=document.createElement("span");b.className="bl";
    b.style.cssText="left:"+(Math.random()*96)+"%;--s:"+(34+Math.random()*34)+"px;--c:"+cols[i%cols.length]+
      ";--t:"+(16+Math.random()*14)+"s;--d:-"+(Math.random()*26)+"s;--x:"+(Math.random()*60-30);box.appendChild(b)}})();

/* reveal */
var ro=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");ro.unobserve(e.target)}})},{rootMargin:"0px 0px -8% 0px"});
[].forEach.call(document.querySelectorAll(".reveal"),function(el){ro.observe(el)});

/* ч/б */
var tg=document.querySelector("[data-toggle-color]");
tg.addEventListener("click",function(){var m=document.body.classList.toggle("mono");tg.setAttribute("aria-pressed",m?"false":"true");tg.querySelector("span").textContent=m?"Ч/Б":"Цвет"});

/* лайтбокс */
var lb=document.getElementById("lb"),img=document.getElementById("lbImg"),cnt=document.getElementById("lbCount"),dl=document.getElementById("lbDl");
var items=tiles.map(function(t){return{id:t.dataset.id,full:t.dataset.full}});var cur=-1,last=null;
function pre(i){if(i<0||i>=items.length)return;(new Image).src=items[i].full}
function show(i){cur=(i+items.length)%items.length;var it=items[cur];img.classList.remove("ready");img.src=it.full;img.alt="Фото "+(cur+1)+" из "+items.length;
  if(img.complete)img.classList.add("ready");cnt.textContent=(cur+1)+" / "+items.length;dl.href="photos/dl/"+it.id+".jpg";dl.setAttribute("download","gender-party-"+it.id+".jpg");pre(cur+1);pre(cur-1)}
img.addEventListener("load",function(){img.classList.add("ready")});
function open(i){last=document.activeElement;lb.classList.add("on");lb.setAttribute("aria-hidden","false");document.body.classList.add("lb-open");show(i);lb.querySelector(".lb__x").focus()}
function close(){lb.classList.remove("on");lb.setAttribute("aria-hidden","true");document.body.classList.remove("lb-open");img.removeAttribute("src");last&&last.focus&&last.focus()}
tiles.forEach(function(t,i){t.tabIndex=0;t.setAttribute("role","button");t.addEventListener("click",function(){open(i)});
  t.addEventListener("keydown",function(e){if(e.key==="Enter"||e.key===" "){e.preventDefault();open(i)}})});
var po=document.getElementById("introOpen");if(po)po.addEventListener("click",function(){open(+po.dataset.i)});
lb.querySelector(".lb__x").addEventListener("click",close);
lb.querySelector(".lb__prev").addEventListener("click",function(){show(cur-1)});
lb.querySelector(".lb__next").addEventListener("click",function(){show(cur+1)});
lb.addEventListener("click",function(e){if(e.target.classList.contains("lb__stage"))close()});
document.addEventListener("keydown",function(e){if(!lb.classList.contains("on"))return;
  if(e.key==="Escape")close();else if(e.key==="ArrowLeft")show(cur-1);else if(e.key==="ArrowRight")show(cur+1)});
var sx=null;lb.addEventListener("touchstart",function(e){sx=e.touches[0].clientX},{passive:true});
lb.addEventListener("touchend",function(e){if(sx===null)return;var dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>50)show(cur+(dx<0?1:-1))});
})();
