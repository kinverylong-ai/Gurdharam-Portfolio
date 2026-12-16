/* Gurdharam Studio Editorial Shell Runtime — Menu, Scroll Theme Switch, Filter Pills, TOC, Dual-Logo Modal */
(function(){
  "use strict";
  const body = document.body;

  // Scroll progress hairline
  const bar = document.querySelector(".k-progress-bar");
  function syncScroll(){
    if(!bar) return;
    const h = document.documentElement.scrollHeight - window.innerHeight;
    const p = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
    bar.style.setProperty("--k-scroll", p.toFixed(4));
  }
  window.addEventListener("scroll", syncScroll, { passive: true });
  window.addEventListener("resize", syncScroll, { passive: true });
  syncScroll();

  // Dark <-> Light header pill switching matching Framer Navbar variants
  const themedSections = Array.from(document.querySelectorAll("[data-nav-theme]"));
  function syncNavTheme(){
    if(!themedSections.length) return;
    const probeY = 48;
    let active = themedSections[0].getAttribute("data-nav-theme");
    for(const sec of themedSections){
      const r = sec.getBoundingClientRect();
      if(r.top <= probeY && r.bottom >= probeY){
        active = sec.getAttribute("data-nav-theme");
        break;
      }
    }
    body.classList.toggle("k-nav-light", active === "light");
  }
  window.addEventListener("scroll", syncNavTheme, { passive: true });
  window.addEventListener("resize", syncNavTheme, { passive: true });
  syncNavTheme();

  // Menu toggle
  const menuBtn = document.getElementById("k-menu-btn");
  const menuBackdrop = document.getElementById("k-menu-backdrop");
  function setMenu(open){
    body.classList.toggle("k-menu-open", open);
    if(menuBtn) menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  }
  if(menuBtn) menuBtn.addEventListener("click", () => setMenu(!body.classList.contains("k-menu-open")));
  if(menuBackdrop) menuBackdrop.addEventListener("click", () => setMenu(false));

  // Contact modal (dual Gmail + WhatsApp logos)
  const modalBackdrop = document.getElementById("k-modal-backdrop");
  const modalClose = document.getElementById("k-modal-close");
  const modalForm = document.getElementById("k-contact-form");
  const modalStatus = document.getElementById("k-modal-status");
  function setModal(open, preService){
    setMenu(false);
    body.classList.toggle("k-modal-open", open);
    if(open && preService){
      const sel = modalForm && modalForm.querySelector('select[name="Scope of Works"]');
      if(sel){
        for(const opt of sel.options){
          if(opt.value.toLowerCase() === preService.toLowerCase() || opt.textContent.toLowerCase() === preService.toLowerCase()){
            sel.value = opt.value;
            break;
          }
        }
      }
    }
    if(open && modalStatus) modalStatus.textContent = "";
  }
  document.querySelectorAll("[data-open-contact]").forEach((el) => {
    el.addEventListener("click", (ev) => {
      ev.preventDefault();
      setModal(true, el.getAttribute("data-service") || "");
    });
  });
  if(modalClose) modalClose.addEventListener("click", () => setModal(false));
  if(modalBackdrop){
    modalBackdrop.addEventListener("click", (ev) => {
      if(ev.target === modalBackdrop) setModal(false);
    });
  }
  window.addEventListener("keydown", (ev) => {
    if(ev.key === "Escape"){
      setMenu(false);
      setModal(false);
    }
  });

  function buildInquiry(form){
    const fd = new FormData(form);
    const g = (k) => String(fd.get(k) || "").trim();
    const lines = [
      "Hello Gurdharam Enterprise - New Project Inquiry:",
      g("Name") ? "- Name: " + g("Name") : "",
      g("Email") ? "- Email: " + g("Email") : "",
      g("Scope of Works") ? "- Service: " + g("Scope of Works") : "",
      g("Budget") ? "- Budget: " + g("Budget") : "",
      g("Additional notes") ? "- Details: " + g("Additional notes") : "",
    ].filter(Boolean).join("\n");
    const subj = "Project Inquiry" + (g("Name") ? " from " + g("Name") : "") + (g("Scope of Works") ? " - " + g("Scope of Works") : "");
    return {
      lead: Object.fromEntries(fd.entries()),
      waUrl: "https://api.whatsapp.com/send/?phone=918699691011&text=" + encodeURIComponent(lines),
      gmailUrl: "https://mail.google.com/mail/?view=cm&fs=1&to=gurination1@gmail.com&su=" + encodeURIComponent(subj) + "&body=" + encodeURIComponent(lines),
    };
  }
  document.querySelectorAll("[data-send-channel]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      if(!modalForm || !modalForm.reportValidity()) return;
      const ch = btn.getAttribute("data-send-channel");
      const info = buildInquiry(modalForm);
      info.lead.channel = ch;
      const targetUrl = ch === "gmail" ? info.gmailUrl : info.waUrl;
      if(modalStatus) modalStatus.textContent = ch === "gmail" ? "Opening Gmail with your brief..." : "Opening WhatsApp with your brief...";
      try{ window.open(targetUrl, "_blank", "noopener"); }catch{}
      try{
        await fetch("/api/contact", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(info.lead),
        });
      }catch{}
    });
  });

  // Blog index category filtering (keeps all cards in SSR DOM; hides pagination while filtered)
  const filterBtns = Array.from(document.querySelectorAll("[data-filter]"));
  const asymWrap = document.getElementById("k-asym-stream");
  const filtWrap = document.getElementById("k-filtered-stream");
  const pagerEl = document.getElementById("k-pagination");
  const countEl = document.getElementById("k-blog-count");
  if(filterBtns.length && asymWrap && filtWrap){
    const allCards = Array.from(filtWrap.querySelectorAll("[data-cat]"));
    function applyFilter(cat, pushUrl){
      filterBtns.forEach((b) => b.setAttribute("aria-pressed", b.getAttribute("data-filter") === cat ? "true" : "false"));
      filterBtns.forEach((b) => b.classList.toggle("k-glass--active", b.getAttribute("data-filter") === cat));
      if(cat === "all"){
        asymWrap.classList.remove("k-hidden");
        filtWrap.classList.add("k-hidden");
        if(pagerEl) pagerEl.classList.remove("k-hidden");
        if(countEl) countEl.textContent = allCards.length + " articles";
      } else {
        asymWrap.classList.add("k-hidden");
        filtWrap.classList.remove("k-hidden");
        if(pagerEl) pagerEl.classList.add("k-hidden");
        let shown = 0;
        allCards.forEach((c) => {
          const hit = c.getAttribute("data-cat") === cat;
          c.classList.toggle("k-hidden", !hit);
          if(hit) shown++;
        });
        if(countEl) countEl.textContent = shown + " articles";
      }
      if(pushUrl){
        const u = new URL(window.location.href);
        if(cat === "all") u.searchParams.delete("c"); else u.searchParams.set("c", cat);
        history.replaceState(null, "", u.pathname + u.search);
      }
    }
    filterBtns.forEach((b) => b.addEventListener("click", () => applyFilter(b.getAttribute("data-filter"), true)));
    const initCat = new URLSearchParams(window.location.search).get("c") || "all";
    applyFilter(["all","identity","case-study","engineering","guide","solution"].includes(initCat) ? initCat : "all", false);
  }

  // Sticky TOC active highlight
  const tocLinks = Array.from(document.querySelectorAll(".k-toc-rail a[href^='#']"));
  if(tocLinks.length && "IntersectionObserver" in window){
    const map = new Map();
    tocLinks.forEach((a) => {
      const id = a.getAttribute("href").slice(1);
      const target = document.getElementById(id);
      if(target) map.set(target, a);
    });
    const io = new IntersectionObserver((entries) => {
      for(const en of entries){
        if(en.isIntersecting){
          tocLinks.forEach((l) => l.classList.remove("is-active"));
          const hit = map.get(en.target);
          if(hit) hit.classList.add("is-active");
        }
      }
    }, { rootMargin: "-100px 0px -65% 0px", threshold: 0 });
    map.forEach((_v, el) => io.observe(el));
  }

  // One-shot opacity reveal for body sections
  const reveals = Array.from(document.querySelectorAll(".k-reveal"));
  if(reveals.length && "IntersectionObserver" in window){
    const rio = new IntersectionObserver((entries) => {
      for(const en of entries){
        if(en.isIntersecting){
          en.target.classList.add("is-in");
          rio.unobserve(en.target);
        }
      }
    }, { threshold: 0.05 });
    reveals.forEach((el) => rio.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-in"));
  }
})();
