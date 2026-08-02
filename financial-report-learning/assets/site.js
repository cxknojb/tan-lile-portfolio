
(function(){
  var header=document.getElementById("site-header");
  var menuToggle=document.getElementById("menu-toggle");
  var primaryNav=document.getElementById("primary-nav");
  var tocToggle=document.getElementById("toc-toggle");
  var tocFab=document.getElementById("toc-fab");
  var sidenavClose=document.getElementById("sidenav-close");
  var sidenav=document.getElementById("sidenav");
  var scrim=document.getElementById("sidenav-scrim");
  var scrollFrame=null;
  function updateScroll(){ if(header) header.classList.toggle("is-scrolled", window.scrollY>24); scrollFrame=null; }
  function requestScroll(){ if(scrollFrame===null) scrollFrame=requestAnimationFrame(updateScroll); }

  function closeMenu(){ if(!menuToggle||!primaryNav) return; menuToggle.setAttribute("aria-expanded","false");
    var l=menuToggle.querySelector(".sr-only"); if(l) l.textContent="打开导航菜单";
    primaryNav.classList.remove("is-open"); document.body.classList.remove("nav-open"); }
  function toggleMenu(){ if(!menuToggle||!primaryNav) return;
    var open=menuToggle.getAttribute("aria-expanded")!=="true"; menuToggle.setAttribute("aria-expanded",String(open));
    var l=menuToggle.querySelector(".sr-only"); if(l) l.textContent=open?"关闭导航菜单":"打开导航菜单";
    primaryNav.classList.toggle("is-open",open); document.body.classList.toggle("nav-open",open); }

  function closeToc(){
    if(tocToggle){ tocToggle.setAttribute("aria-expanded","false"); tocToggle.classList.remove("is-active"); }
    if(tocFab) tocFab.setAttribute("aria-expanded","false");
    document.body.classList.remove("toc-open");
  }
  function openToc(){
    if(tocToggle){ tocToggle.setAttribute("aria-expanded","true"); tocToggle.classList.add("is-active"); }
    if(tocFab) tocFab.setAttribute("aria-expanded","true");
    document.body.classList.add("toc-open");
  }
  function toggleToc(){ if(document.body.classList.contains("toc-open")) closeToc(); else openToc(); }

  if(menuToggle) menuToggle.addEventListener("click",toggleMenu);
  if(primaryNav) primaryNav.querySelectorAll("a").forEach(function(a){ a.addEventListener("click",closeMenu); });
  if(tocToggle) tocToggle.addEventListener("click",toggleToc);
  if(tocFab) tocFab.addEventListener("click",toggleToc);
  if(sidenavClose) sidenavClose.addEventListener("click",closeToc);
  if(scrim) scrim.addEventListener("click",closeToc);
  if(sidenav) sidenav.querySelectorAll("a").forEach(function(a){ a.addEventListener("click",closeToc); });
  window.addEventListener("scroll",requestScroll,{passive:true});
  window.addEventListener("resize",function(){ requestScroll(); if(window.innerWidth>900){ closeMenu(); } });
  document.addEventListener("keydown",function(e){ if(e.key==="Escape"){ closeMenu(); closeToc(); } });
  updateScroll();

  if(!("IntersectionObserver" in window)){
    document.querySelectorAll("[data-reveal]").forEach(function(el){ el.classList.add("is-visible"); });
    return;
  }
  document.documentElement.classList.add("js");

  // 滚动揭示
  var revealObs=new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add("is-visible"); revealObs.unobserve(en.target); } });
  },{threshold:.12,rootMargin:"0px 0px -5% 0px"});
  document.querySelectorAll("[data-reveal]").forEach(function(el){ revealObs.observe(el); });

  // 左侧导航栏：滚动高亮当前章节
  var snSubs=document.querySelectorAll(".sn-sub[data-target]");
  if(snSubs.length){
    var spyObs=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(en.isIntersecting){
          var id=en.target.id;
          snSubs.forEach(function(l){ l.classList.toggle("is-current", l.getAttribute("data-target")===id); });
        }
      });
    },{rootMargin:"-18% 0px -72% 0px",threshold:0});
    snSubs.forEach(function(l){
      var t=document.getElementById(l.getAttribute("data-target"));
      if(t) spyObs.observe(t);
    });
  }
})();
