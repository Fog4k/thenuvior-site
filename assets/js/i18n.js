(() => {
  const dict = {
    en: {
      "nav.home": "Home", "nav.work": "Work", "nav.services": "Services", "nav.team": "Team", "nav.contact": "Contact",

      "hero.tag": "CGI / 3D • Video Post • SMM • Tech",
      "hero.title": "Minimal. Cinematic.\nGlobal-level output.",
      "hero.sub": "thenuvior — CGI-first creative studio with full-cycle delivery when needed.",
      "hero.ctaWork": "View Work",
      "hero.ctaStart": "Start a Project",

      "stack.h": "What we do",
      "stack.sub": "Cards appear and stack while you scroll — like the reference.",
      "c1.title": "We speak modern visual language",
      "c1.text": "CGI and editing that instantly upgrades perception — clean, editorial, and premium.",
      "c2.title": "360° creative powerhouse",
      "c2.text": "From CGI to SMM and tech — one coherent system when the project needs it.",
      "c3.title": "Workflow that feels effortless",
      "c3.text": "Brief → Moodboard → Test frame → Production → Polish → Delivery pack.",

      "cases.h": "Selected Work",
      "cases.sub": "4 cases. Same grid. Same sizing. No chaos.",

      /* Services */
      "srv.h": "Services",
      "srv.sub": "Minimal look. Full-cycle output.",
      "srv.s1.t": "CGI / 3D",
      "srv.s1.p": "Product CGI, lighting, materials, animation, compositing. Global feel, clean delivery.",
      "srv.s2.t": "Video post-production",
      "srv.s2.p": "Editing, color, sound, motion, exports for every platform. No mess, only polish.",
      "srv.s3.t": "SMM system",
      "srv.s3.p": "Strategy, rubrics, templates, production, posting. Content that looks premium consistently.",
      "srv.s4.t": "Tech & automation",
      "srv.s4.p": "Landing pages, forms, integrations, lead routing, mini-tools — no heavy backend when not needed.",
      "srv.cta": "Start a Project",

      /* Team */
      "team.h": "Team",
      "team.sub": "Editorial portraits. Clear roles. Minimal, but confident.",
      "team.note.t": "Collabs",
      "team.note.p": "We’re open to collaborations. If you bring strong visuals — let’s talk.",

      /* Contact */
      "ct.h": "Contact",
      "ct.sub": "Write a message — we'll get back to you soon.",
      "ct.to": "To",
      "ct.from": "From",
      "ct.subj": "Subject",
      "ct.msg": "Message",
      "ct.send": "Send",
      "ct.direct": "Email directly",
      "ct.small": "* First time: FormSubmit will ask you to confirm via email.",

      "footer.a": "thenuvior",
      "footer.b": "CGI • 3D • Video Post • SMM • Tech",
      "footer.c": "Email",

      "case1.t": "Case 01 — Product CGI",
      "case1.d": "Hero CGI, lighting, materials, animation + clean delivery pack.",
      "case2.t": "Case 02 — Cinematic Edit",
      "case2.d": "Editing, color, sound design, exports for every platform.",
      "case3.t": "Case 03 — Content System",
      "case3.d": "Strategy + rubrics + templates. Premium visual consistency.",
      "case4.t": "Case 04 — Automation",
      "case4.d": "Landing + lead routing + integrations.",
      "case5.t": "Case 05 — Branding",
      "case5.d": "Identity, editorial layouts, clean brand systems.",
      "case.more": "Learn more ↗",
    },

    ru: {
      "nav.home": "Главная", "nav.work": "Кейсы", "nav.services": "Услуги", "nav.team": "Команда", "nav.contact": "Контакты",

      "hero.tag": "CGI / 3D • Монтаж • SMM • Технологии",
      "hero.title": "Минимализм. Кино.\nКачество как global.",
      "hero.sub": "thenuvior — студия с фокусом на CGI и постпродакшн, плюс полный цикл при необходимости.",
      "hero.ctaWork": "Смотреть кейсы",
      "hero.ctaStart": "Начать проект",

      "stack.h": "Что мы делаем",
      "stack.sub": "Карточки появляются и наслаиваются при скролле — как в референсе.",
      "c1.title": "Говорим на языке современного визуала",
      "c1.text": "CGI и монтаж, которые сразу делают бренд дороже — чисто, editorial, premium.",
      "c2.title": "360° креативная система",
      "c2.text": "От CGI до SMM и tech — одна цельная система, когда проекту нужен полный цикл.",
      "c3.title": "Процесс без лишнего шума",
      "c3.text": "Бриф → мудборд → тест-кадр → продакшн → полировка → пакет выдачи.",

      "cases.h": "Избранные кейсы",
      "cases.sub": "4 кейса. Одна сетка. Одинаковые размеры. Никакого хаоса.",

      /* Services */
      "srv.h": "Услуги",
      "srv.sub": "Минимализм по виду. Полный цикл по делу.",
      "srv.s1.t": "CGI / 3D",
      "srv.s1.p": "Product CGI, свет, материалы, анимация, композит. Визуал уровня международной рекламы.",
      "srv.s2.t": "Постпродакшн видео",
      "srv.s2.p": "Монтаж, цвет, звук, моушн, адаптации под платформы. Только полировка и порядок.",
      "srv.s3.t": "SMM система",
      "srv.s3.p": "Стратегия, рубрики, шаблоны, продакшн, публикации. Контент выглядит премиально стабильно.",
      "srv.s4.t": "Tech & автоматизация",
      "srv.s4.p": "Лендинги, формы, интеграции, распределение лидов, мини-инструменты — без тяжёлого backend там, где не нужно.",
      "srv.cta": "Начать проект",

      /* Team */
      "team.h": "Команда",
      "team.sub": "Editorial-портреты. Чёткие роли. Минимализм, но уверенно.",
      "team.note.t": "Коллаборации",
      "team.note.p": "Мы открыты к коллабам. Если у тебя сильный визуал — давай сделаем круто.",

      "case1.t": "Кейс 01 — Product CGI",
      "case1.d": "Hero CGI, свет, материалы, анимация + пакет выдачи.",
      "case2.t": "Кейс 02 — Киношный монтаж",
      "case2.d": "Монтаж, цвет, саунд-дизайн, адаптации под платформы.",
      "case3.t": "Кейс 03 — Контент система",
      "case3.d": "Стратегия + рубрики + шаблоны. Визуальная консистентность.",
      "case4.t": "Кейс 04 — Автоматизация",
      "case4.d": "Лендинг + маршрутизация лидов + интеграции.",
      "case5.t": "Кейс 05 — Брендинг",
      "case5.d": "Айдентика, editorial-верстка, чистые бренд-системы.",
      "case.more": "Подробнее ↗",

      /* Contact */
      "ct.h": "Контакты",
      "ct.sub": "Напишите нам - мы ответим в ближайшее время.",
      "ct.to": "Кому",
      "ct.from": "От",
      "ct.subj": "Тема",
      "ct.msg": "Сообщение",
      "ct.send": "Отправить",
      "ct.direct": "Написать на почту",
      "ct.small": "* Первый раз FormSubmit попросит подтверждение письмом.",

      "footer.a": "thenuvior",
      "footer.b": "CGI • 3D • Монтаж • SMM • Tech",
      "footer.c": "Почта",
    }
  };

  function setLang(lang) {
    const pack = dict[lang] || dict.en;

    document.querySelectorAll("[data-i18n]").forEach(el => {
      const key = el.getAttribute("data-i18n");
      if (!key) return;
      const v = pack[key];
      if (v == null) return;

      if (typeof v === "string" && v.includes("\n")) {
        el.innerHTML = v.replace(/\n/g, "<br/>");
      } else {
        el.textContent = v;
      }
    });

    document.querySelectorAll("[data-lang]").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
    });

    localStorage.setItem("tn_lang", lang);
    document.documentElement.setAttribute("lang", lang === "ru" ? "ru" : "en");

    // ✅ если процесс открыт — перерисуем под новый язык
    window.TN_WORK?.rerenderOpen?.();
  }

  function initLang() {
    const saved = localStorage.getItem("tn_lang");
    const browser = (navigator.language || "en").toLowerCase().startsWith("ru") ? "ru" : "en";
    setLang(saved || browser);

    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-lang]");
      if (!b) return;
      const lang = b.getAttribute("data-lang");
      if (!lang) return;
      setLang(lang);
    });
  }

  window.TN_LANG = { initLang, setLang };
})();