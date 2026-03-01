(() => {
  // active nav highlight
  const path = (location.pathname || "/").replace(/\/$/, "");
  document.querySelectorAll("[data-nav]").forEach(a=>{
    const href = a.getAttribute("href");
    if(!href) return;
    const norm = href.replace(/\/$/, "");
    if(norm === path || (path === "" && norm === "/index.html")) a.classList.add("active");
  });

  // drawer
  const drawer = document.getElementById("drawer");
  const burger = document.getElementById("burger");
  const closeBtn = document.getElementById("drawerClose");

  const open = ()=> drawer?.classList.add("open");
  const close = ()=> drawer?.classList.remove("open");

  burger?.addEventListener("click", open);
  closeBtn?.addEventListener("click", close);
  drawer?.addEventListener("click", (e)=>{ if(e.target === drawer) close(); });
  document.addEventListener("keydown", (e)=>{ if(e.key === "Escape") close(); });
  drawer?.querySelectorAll("a").forEach(a=> a.addEventListener("click", close));

  // reveal stack cards
  const io = new IntersectionObserver((entries)=>{
    entries.forEach(en=>{
      if(en.isIntersecting) en.target.classList.add("show");
    });
  }, { threshold: 0.25 });

  document.querySelectorAll(".stackCard").forEach(card => io.observe(card));
})();


// =========================
// WORK: service process accordion (open under clicked card)
// =========================
(function(){
  const wrap = document.getElementById("procWrap");
  if(!wrap) return;

  const titleEl = document.getElementById("procTitle");
  const bodyEl  = document.getElementById("procBody");
  const closeBtn = document.getElementById("procClose");

  wrap.hidden = true;

  function getLang(){
    const langAttr = document.documentElement.getAttribute("lang");
    const stored = localStorage.getItem("tn_lang");
    const lang = (stored || langAttr || "en");
    return lang === "ru" ? "ru" : "en";
  }

  function clearOpenCards(){
    document.querySelectorAll(".svcCard.isOpen").forEach(c=>c.classList.remove("isOpen"));
  }

  function renderSteps(serviceKey){
    const lang = getLang();
    const jsonEl = document.querySelector(`[data-proc='${serviceKey}'][data-proc-lang='${lang}']`);
    if(!jsonEl){
      console.warn("Process JSON not found:", serviceKey, lang);
      return false;
    }

    let data;
    try{ data = JSON.parse(jsonEl.textContent); }
    catch(err){
      console.error("Invalid JSON for", serviceKey, lang, err);
      return false;
    }

    titleEl.textContent = data.title || "";

    const stepsHtml = (data.steps || []).map((s)=>`
      <div class="step">
        <div class="dot"></div>
        <h3>${s.h || ""}</h3>
        <p>${s.p || ""}</p>
      </div>
    `).join("");

    bodyEl.innerHTML = `<div class="timeline">${stepsHtml}</div>`;

    const steps = bodyEl.querySelectorAll(".step");
    steps.forEach((el, i)=>{
      el.classList.remove("show");
      setTimeout(()=> el.classList.add("show"), 80 + i*110);
    });

    return true;
  }

  function closeProcess(){
    wrap.hidden = true;
    clearOpenCards();
  }

  // ✅ NEW: вставляем procWrap после конца "ряда" (01+02), чтобы не было дырки справа
  function getInsertAfterCard(card){
    // все карточки в порядке как в DOM
    const cards = Array.from(document.querySelectorAll(".workGrid .svcCard[data-service]"));
    const i = cards.indexOf(card);
    if(i === -1) return card;

    // если сейчас 1 колонка (мобилка) — вставляем после самой карточки
    const isOneCol = window.matchMedia("(max-width: 900px)").matches;
    if(isOneCol) return card;

    // 2 карточки в ряд: если кликнули левую (чётный индекс) — вставляем после правой
    const isLeft = (i % 2 === 0);
    const pairRight = cards[i + 1];
    return (isLeft && pairRight) ? pairRight : card;
  }

  // ✅ UPDATED: теперь вставляем после anchor (конец ряда), а не сразу после левой карточки
  function openUnderCard(card, key){
    clearOpenCards();

    const anchor = getInsertAfterCard(card);

    // ✅ вставляем procWrap после конца ряда
    anchor.insertAdjacentElement("afterend", wrap);

    localStorage.setItem("tn_last_service", key);

    const ok = renderSteps(key);
    if(!ok) return;

    wrap.hidden = false;
    card.classList.add("isOpen");

    // ✅ скроллим к карточке — так визуально ровно
    setTimeout(()=>{
      const y = card.getBoundingClientRect().top + window.scrollY - 90;
      window.scrollTo({ top: y, behavior: "smooth" });
    }, 40);
  }

  // ✅ кликаем ТОЛЬКО по плюс-кнопке или Learn more
  document.addEventListener("click", (e)=>{
    const plusBtn  = e.target.closest(".svcChevron");
    const learnBtn = e.target.closest(".svcLink");
    if(!plusBtn && !learnBtn) return;

    const card = e.target.closest(".svcCard[data-service]");
    if(!card) return;

    e.preventDefault();
    e.stopPropagation();

    const key = card.getAttribute("data-service");
    if(!key) return;

    const isSame = !wrap.hidden && card.classList.contains("isOpen");
    if(isSame){ closeProcess(); return; }

    openUnderCard(card, key);
  });

  closeBtn?.addEventListener("click", (e)=>{
    e.preventDefault();
    e.stopPropagation();
    closeProcess();
  });

  document.addEventListener("keydown", (e)=>{
    if(e.key !== "Escape") return;
    if(!wrap.hidden) closeProcess();
  });

  // ✅ i18n rerender: НЕ двигаем DOM, просто перерисовываем текст
  window.TN_WORK = {
    rerenderOpen(){
      if(wrap.hidden) return;
      const lastKey = localStorage.getItem("tn_last_service");
      if(!lastKey) return;
      renderSteps(lastKey);
    }
  };
})();