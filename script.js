(function () {
  const $$ = (sel, root) => [...(root || document).querySelectorAll(sel)];

  function buildProjectCard(p) {
    const li = document.createElement("li");
    li.className = "grid-card";
    li.tabIndex = 0;

    const imgWrap = document.createElement("div");
    imgWrap.className = "grid-img" + (p.img.contain ? " grid-img--contain" : "");
    const img = document.createElement("img");
    img.src = p.img.src;
    img.alt = "";
    if (p.img.style) img.setAttribute("style", p.img.style);
    imgWrap.appendChild(img);

    const badge = document.createElement("div");
    badge.className = "device-badge";
    badge.dataset.tooltipTemplate = p.tooltip;
    const chip = document.createElement("span");
    chip.className = "device-chip";
    chip.tabIndex = 0;
    chip.textContent = p.chip;

    const titleSpan = document.createElement("span");
    titleSpan.textContent = p.title;

    const front = document.createElement("div");
    front.className = "card-front";
    front.append(
      imgWrap,
      (() => {
        const gc = document.createElement("div");
        gc.className = "grid-contents";
        const row = document.createElement("div");
        row.className = "grid-title-row";
        const title = document.createElement("div");
        title.className = "title";
        title.appendChild(titleSpan);
        row.append(title, badge);
        badge.appendChild(chip);
        const period = document.createElement("p");
        period.className = "meta-period";
        period.textContent = p.period;
        const hint = document.createElement("span");
        hint.className = "flip-hint";
        hint.setAttribute("aria-hidden", "true");
        hint.textContent = "자세히 보기 →";
        gc.append(row, period, hint);
        return gc;
      })()
    );

    const backChip = document.createElement("span");
    backChip.className = "card-back__chip";
    backChip.textContent = p.chip;
    const backTitle = document.createElement("p");
    backTitle.className = "card-back__title";
    backTitle.textContent = p.title;
    const ul = document.createElement("ul");
    ul.className = "card-back__list";
    p.bullets.forEach((b) => {
      const item = document.createElement("li");
      item.textContent = b;
      ul.appendChild(item);
    });

    const back = document.createElement("div");
    back.className = "card-back";
    back.setAttribute("aria-hidden", "true");
    back.append(backChip, backTitle, ul);

    const inner = document.createElement("div");
    inner.className = "card-inner";
    inner.append(front, back);
    li.appendChild(inner);
    return li;
  }

  function buildLogo(logo) {
    const row = document.createElement("div");
    row.className = "logo-row";
    if (logo.kind === "text") {
      const d = document.createElement("div");
      d.className = "logo-text";
      d.textContent = logo.text;
      row.appendChild(d);
    } else {
      const img = document.createElement("img");
      img.className = "client-logo-img";
      img.src = logo.src;
      img.alt = logo.alt;
      img.width = logo.width;
      img.height = logo.height;
      row.appendChild(img);
    }
    return row;
  }

  function mountPortfolio() {
    const mount = document.getElementById("portfolioMount");
    const data = window.PORTFOLIO;
    if (!mount || !data?.clients) return;

    data.clients.forEach((client) => {
      const block = document.createElement("div");
      block.className = "client-block";
      block.id = client.id;
      block.appendChild(buildLogo(client.logo));

      if (client.subsections?.length) {
        client.subsections.forEach((sub) => {
          const sec = document.createElement("div");
          sec.className = "client-subsection";
          sec.id = sub.id;
          const h3 = document.createElement("h3");
          h3.className = "client-subsection__title";
          h3.textContent = sub.title;
          const grid = document.createElement("ul");
          grid.className = "project-grid";
          sub.projects.forEach((proj) => grid.appendChild(buildProjectCard(proj)));
          sec.append(h3, grid);
          block.appendChild(sec);
        });
      } else if (client.projects?.length) {
        const grid = document.createElement("ul");
        grid.className = "project-grid";
        client.projects.forEach((proj) => grid.appendChild(buildProjectCard(proj)));
        block.appendChild(grid);
      }

      mount.appendChild(block);
    });
  }

  function mountSkillMarquee() {
    const track = document.getElementById("skillMarqueeTrack");
    const urls = window.SKILL_UI?.marquee;
    if (!track || !urls?.length) return;
    track.replaceChildren();
    const appendIcons = () => {
      urls.forEach((src) => {
        const im = document.createElement("img");
        im.src = src;
        im.alt = "";
        track.appendChild(im);
      });
    };
    appendIcons();
    appendIcons();
  }

  function mountSkillLists() {
    const ui = window.SKILL_UI;
    if (!ui) return;

    const skillsUl = document.getElementById("skillListCore");
    if (skillsUl && ui.skills) {
      skillsUl.replaceChildren();
      ui.skills.forEach(({ src, label }) => {
        const li = document.createElement("li");
        const im = document.createElement("img");
        im.src = src;
        im.alt = "";
        const p = document.createElement("p");
        p.textContent = label;
        li.append(im, p);
        skillsUl.appendChild(li);
      });
    }

    const toolsUl = document.getElementById("skillListTools");
    if (toolsUl && ui.tools) {
      toolsUl.replaceChildren();
      ui.tools.forEach(({ src, label, imgClass }) => {
        const li = document.createElement("li");
        const im = document.createElement("img");
        im.src = src;
        im.alt = "";
        if (imgClass) im.className = imgClass;
        const p = document.createElement("p");
        p.textContent = label;
        li.append(im, p);
        toolsUl.appendChild(li);
      });
    }
  }

  function cloneTooltips() {
    $$(".device-badge[data-tooltip-template]").forEach((badge) => {
      const key = badge.dataset.tooltipTemplate;
      if (!key) return;
      const tpl = document.getElementById(`tooltip-tpl-${key}`);
      if (!tpl?.content) return;
      badge.appendChild(tpl.content.cloneNode(true));
    });
  }

  mountPortfolio();
  mountSkillMarquee();
  mountSkillLists();
  cloneTooltips();

  const wrapper = document.getElementById("wrapper");
  const themeBtn = document.getElementById("themeToggle");
  const navTabs = document.getElementById("navTabs");
  const sectionProjects = document.getElementById("section-projects");
  const sectionSkills = document.getElementById("section-skills");
  const tabProjects = document.getElementById("tab-projects");
  const tabSkills = document.getElementById("tab-skills");
  const wing = document.getElementById("clientWing");

  const stored = localStorage.getItem("portfolio-theme");
  if (stored === "dark") {
    wrapper.classList.remove("light-mod");
    wrapper.classList.add("dark-mod");
  }

  themeBtn?.addEventListener("click", () => {
    if (wrapper.classList.contains("dark-mod")) {
      wrapper.classList.remove("dark-mod");
      wrapper.classList.add("light-mod");
      localStorage.setItem("portfolio-theme", "light");
    } else {
      wrapper.classList.remove("light-mod");
      wrapper.classList.add("dark-mod");
      localStorage.setItem("portfolio-theme", "dark");
    }
  });

  function setNavActive(panel) {
    const isSkills = panel === "skills";
    navTabs.classList.toggle("is-skills", isSkills);
    navTabs.classList.toggle("is-projects", !isSkills);
    tabProjects.setAttribute("aria-selected", String(!isSkills));
    tabSkills.setAttribute("aria-selected", String(isSkills));
  }

  let navLocked = false;
  let navLockTimer = null;

  function scrollToSection(el, panel) {
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
    setNavActive(panel);
    navLocked = true;
    clearTimeout(navLockTimer);
    navLockTimer = setTimeout(() => {
      navLocked = false;
    }, 1000);
  }

  tabProjects?.addEventListener("click", () => scrollToSection(sectionProjects, "projects"));
  tabSkills?.addEventListener("click", () => scrollToSection(sectionSkills, "skills"));

  tabProjects?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      scrollToSection(sectionProjects, "projects");
    }
  });
  tabSkills?.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      scrollToSection(sectionSkills, "skills");
    }
  });

  if (sectionProjects && sectionSkills) {
    const subNav = document.querySelector(".sub-nav");
    const syncNavFromScroll = () => {
      if (navLocked) return;
      const navH = subNav ? subNav.offsetHeight : 72;
      const skillsTop = sectionSkills.getBoundingClientRect().top;
      const skillsInView = skillsTop < window.innerHeight;
      const nearBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 50;

      if (skillsTop <= navH + 20 || (skillsInView && nearBottom)) {
        setNavActive("skills");
      } else {
        setNavActive("projects");
      }
    };
    window.addEventListener("scroll", syncNavFromScroll, { passive: true });
    syncNavFromScroll();
  }

  function setWingCurrent(topLi) {
    wing?.querySelectorAll(":scope > li").forEach((item) => item.classList.remove("current"));
    topLi?.classList.add("current");
  }

  function setWingAnchorActive(anchorId) {
    wing?.querySelectorAll(".wing-anchor-btn").forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.anchor === anchorId);
    });
  }

  const clientBlocks = document.querySelectorAll(".client-block");
  const clientSubSections = document.querySelectorAll(".client-subsection");

  const syncWingFromScroll = () => {
    if (!wing) return;
    const subNav = document.querySelector(".sub-nav");
    const threshold = (subNav ? subNav.offsetHeight : 72) + 24;

    let activeBlock = null;
    clientBlocks.forEach((block) => {
      if (block.getBoundingClientRect().top <= threshold) activeBlock = block;
    });

    let activeSub = null;
    clientSubSections.forEach((sub) => {
      if (sub.getBoundingClientRect().top <= threshold) activeSub = sub;
    });

    if (activeBlock) {
      const wingLi = wing.querySelector(`li[data-target="${activeBlock.id}"]`);
      if (wingLi) setWingCurrent(wingLi);
    }

    /* 서브 앵커(쿠폰 등)는 우아한형제들 블록이 활성일 때만 표시. 하단 IGS·국비로 내려와도
       이전 서브섹션이 스크롤 위로 지나가며 조건을 만족해 동시 하이라이트되는 버그 방지 */
    if (activeBlock?.id === "client-woowabros") {
      setWingAnchorActive(activeSub ? activeSub.id : null);
    } else {
      setWingAnchorActive(null);
    }
  };

  window.addEventListener("scroll", syncWingFromScroll, { passive: true });
  syncWingFromScroll();

  wing?.addEventListener("click", (e) => {
    const anchorBtn = e.target.closest(".wing-anchor-btn");
    if (anchorBtn && wing.contains(anchorBtn)) {
      e.preventDefault();
      const subId = anchorBtn.dataset.anchor;
      const el = subId ? document.getElementById(subId) : null;
      if (el) {
        setNavActive("projects");
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      const branch = anchorBtn.closest(".wing-branch");
      setWingCurrent(branch);
      return;
    }

    const label = e.target.closest(".wing-branch__label");
    if (label && wing.contains(label)) {
      const branch = label.closest(".wing-branch");
      if (!branch) return;
      const targetId = branch.dataset.target;
      const block = targetId ? document.getElementById(targetId) : null;
      if (block) {
        setNavActive("projects");
        block.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      setWingCurrent(branch);
      return;
    }

    const topLi = e.target.closest(".wing > li");
    if (!topLi || !wing.contains(topLi)) return;
    if (topLi.classList.contains("wing-branch")) return;

    setWingCurrent(topLi);
    const targetId = topLi.dataset.target;
    if (!targetId) return;
    const block = document.getElementById(targetId);
    if (!block) return;

    setNavActive("projects");
    block.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  wing?.addEventListener("keydown", (e) => {
    const label = e.target.closest(".wing-branch__label");
    if (!label || !wing.contains(label)) return;
    if (e.key !== "Enter" && e.key !== " ") return;
    e.preventDefault();
    label.click();
  });

  const shadowEl = document.querySelector(".me .shadow");
  if (shadowEl) {
    const randomGlowColor = () => {
      const n = Math.floor(Math.random() * 0x1000000);
      shadowEl.style.backgroundColor = `#${n.toString(16).padStart(6, "0")}`;
    };
    randomGlowColor();
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInterval(randomGlowColor, 2000);
    }
  }

  document.getElementById("year").textContent = String(new Date().getFullYear());

  const contactShutter = document.getElementById("contactShutter");
  contactShutter?.addEventListener("click", (e) => {
    if (e.target.closest("a.contact-sns__link")) return;
    contactShutter.classList.toggle("is-open");
  });
  document.addEventListener("click", (e) => {
    if (contactShutter && !contactShutter.contains(e.target)) {
      contactShutter.classList.remove("is-open");
    }
  });
  contactShutter?.addEventListener("keydown", (e) => {
    if (e.key === "Escape") contactShutter.classList.remove("is-open");
  });

  const closingWidget = document.getElementById("closingWidget");
  const closingClose = document.getElementById("closingClose");
  const closingFab = document.getElementById("closingFab");

  function setClosingExpanded(expanded) {
    if (!closingWidget) return;
    closingWidget.classList.toggle("is-minimized", !expanded);
    closingWidget.setAttribute("aria-expanded", expanded ? "true" : "false");
    closingFab?.toggleAttribute("hidden", expanded);
  }

  closingClose?.addEventListener("click", () => {
    setClosingExpanded(false);
  });

  closingFab?.addEventListener("click", () => {
    setClosingExpanded(true);
  });

  const woowaBros = document.getElementById("client-woowabros");
  if (closingWidget && woowaBros) {
    const widgetObserver = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          closingWidget.classList.remove("is-hidden");
          setClosingExpanded(true);
          widgetObserver.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    widgetObserver.observe(woowaBros);
  }

  const cards = document.querySelectorAll(".grid-card");

  function flipCard(card) {
    const willFlip = !card.classList.contains("is-flipped");

    cards.forEach((c) => {
      if (c !== card && c.classList.contains("is-flipped")) {
        c.classList.remove("is-flipped");
        c.querySelector(".card-front")?.removeAttribute("aria-hidden");
        c.querySelector(".card-back")?.setAttribute("aria-hidden", "true");
      }
    });

    card.classList.toggle("is-flipped");
    const front = card.querySelector(".card-front");
    const back = card.querySelector(".card-back");
    if (willFlip) {
      front?.setAttribute("aria-hidden", "true");
      back?.removeAttribute("aria-hidden");
    } else {
      front?.removeAttribute("aria-hidden");
      back?.setAttribute("aria-hidden", "true");
    }
  }

  cards.forEach((card) => {
    card.addEventListener("click", (e) => {
      if (e.target.closest(".device-badge")) return;
      flipCard(card);
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        flipCard(card);
      }
      if (e.key === "Escape" && card.classList.contains("is-flipped")) {
        flipCard(card);
        card.focus();
      }
    });
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".grid-card")) {
      cards.forEach((card) => {
        if (card.classList.contains("is-flipped")) {
          card.classList.remove("is-flipped");
          card.querySelector(".card-front")?.removeAttribute("aria-hidden");
          card.querySelector(".card-back")?.setAttribute("aria-hidden", "true");
        }
      });
    }
  });
})();
