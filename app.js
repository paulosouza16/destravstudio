(function () {
  "use strict";

  const cfg = window.DESTRAV_CONFIG || {
    brand: { name: "DestravStudio", email: "paulojas3223@gmail.com", year: 2026 },
    apps: { fazai: {}, troca: {} }
  };

  /* -------------------- HELPERS -------------------- */
  let toastTimer = null;
  const toastEl = document.getElementById("toast");

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  async function copyText(text, successMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(successMsg || "Copiado!");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast(successMsg || "Copiado!");
    }
  }

  /* -------------------- BRAND HYDRATION -------------------- */
  function hydrateBrandAndLinks() {
    const brand = cfg.brand || {};
    const fazai = (cfg.apps && cfg.apps.fazai) || {};
    const troca = (cfg.apps && cfg.apps.troca) || {};

    document.querySelectorAll('[data-version="fazai"]').forEach((el) => {
      if (fazai.version) el.textContent = `v${fazai.version}`;
    });
    document.querySelectorAll('[data-version="troca"]').forEach((el) => {
      if (troca.version) el.textContent = `v${troca.version}`;
    });

    if (fazai.webUrl) {
      document.querySelectorAll('[data-action="fazai-web"]').forEach((el) => {
        el.setAttribute("href", fazai.webUrl);
      });
    }

    const emailText = document.getElementById("contactEmailText");
    const mailtoBtn = document.getElementById("mailtoBtn");
    const copyEmailBtn = document.getElementById("copyEmailBtn");
    const extraBtns = document.getElementById("contactExtraBtns");
    const footerYear = document.getElementById("footerYear");

    if (brand.email) {
      if (emailText) emailText.textContent = brand.email;
      if (mailtoBtn) mailtoBtn.href = `mailto:${brand.email}`;
      if (copyEmailBtn) {
        copyEmailBtn.addEventListener("click", () =>
          copyText(brand.email, "E-mail copiado!")
        );
      }
    }

    if (extraBtns) {
      if (brand.whatsapp) {
        const wa = document.createElement("a");
        wa.href = `https://wa.me/${brand.whatsapp.replace(/\D/g, "")}`;
        wa.target = "_blank";
        wa.rel = "noopener";
        wa.className = "btn btn-glass btn-sm";
        wa.textContent = "WhatsApp ↗";
        extraBtns.appendChild(wa);
      }
      if (brand.github) {
        const gh = document.createElement("a");
        gh.href = brand.github;
        gh.target = "_blank";
        gh.rel = "noopener";
        gh.className = "btn btn-glass btn-sm";
        gh.textContent = "GitHub ↗";
        extraBtns.appendChild(gh);
      }
      if (brand.instagram) {
        const ig = document.createElement("a");
        ig.href = brand.instagram;
        ig.target = "_blank";
        ig.rel = "noopener";
        ig.className = "btn btn-glass btn-sm";
        ig.textContent = "Instagram ↗";
        extraBtns.appendChild(ig);
      }
    }

    if (footerYear && brand.year) {
      footerYear.textContent = String(brand.year);
    }
  }

  /* -------------------- THEME SWITCHER -------------------- */
  const themeToggle = document.getElementById("themeToggle");
  const themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme, persist) {
    const mode = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", mode);
    if (themeMeta) {
      themeMeta.setAttribute("content", mode === "light" ? "#F4F5FC" : "#12163A");
    }
    const logoSrc =
      mode === "light"
        ? "./assets/destrav-logo-light.svg"
        : "./assets/destrav-logo.svg";
    document.querySelectorAll("[data-brand-logo]").forEach((img) => {
      img.setAttribute("src", logoSrc);
    });
    if (themeToggle) {
      const isLight = mode === "light";
      themeToggle.setAttribute("aria-pressed", String(isLight));
      themeToggle.setAttribute(
        "aria-label",
        isLight ? "Ativar tema escuro" : "Ativar tema claro"
      );
      themeToggle.setAttribute(
        "title",
        isLight ? "Mudar para tema escuro" : "Mudar para tema claro"
      );
    }
    if (persist) {
      try {
        localStorage.setItem("destrav-theme", mode);
      } catch {
        // Ignora se o navegador bloquear localStorage
      }
    }
  }

  applyTheme(document.documentElement.getAttribute("data-theme") || "dark", false);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "light" ? "dark" : "light";
      applyTheme(next, true);
      showToast(next === "light" ? "Tema claro ativado" : "Tema escuro ativado");
    });
  }

  /* -------------------- MOBILE DRAWER & NAV -------------------- */
  const navToggle = document.getElementById("navToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const mobileBackdrop = document.getElementById("mobileBackdrop");
  const drawerClose = document.getElementById("drawerClose");

  function setDrawerOpen(open) {
    if (!mobileDrawer || !mobileBackdrop) return;
    mobileDrawer.hidden = !open;
    mobileBackdrop.hidden = !open;
    document.body.classList.toggle("drawer-open", open);
    if (navToggle) navToggle.setAttribute("aria-expanded", String(open));
  }

  if (navToggle) navToggle.addEventListener("click", () => setDrawerOpen(true));
  if (drawerClose) drawerClose.addEventListener("click", () => setDrawerOpen(false));
  if (mobileBackdrop) mobileBackdrop.addEventListener("click", () => setDrawerOpen(false));
  if (mobileDrawer) {
    mobileDrawer.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setDrawerOpen(false));
    });
  }

  /* -------------------- SCROLL REVEAL & ACTIVE NAV -------------------- */
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => revObserver.observe(el));

    const navLinks = document.querySelectorAll(".nav-links a[data-nav]");
    const sections = ["apps", "fazai", "troca", "downloads", "sobre", "contato"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinks.forEach((l) =>
              l.classList.toggle("active", l.getAttribute("data-nav") === id)
            );
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  /* -------------------- FAZAI INTERACTIVE DEMO -------------------- */
  const fzTabs = document.querySelectorAll(".fz-tab");
  const fzPanels = document.querySelectorAll(".fz-panel");
  fzTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const target = tab.dataset.fzTab;
      fzTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", String(active));
      });
      fzPanels.forEach((p) => {
        p.hidden = p.dataset.fzPanel !== target;
        p.classList.toggle("active", p.dataset.fzPanel === target);
      });
    });
  });

  const initialTasks = [
    { id: "t1", title: "Exportar cartão de visita em CMYK no Troca", meta: "🖨️ Gráfica · 10:30", xp: 25, done: false },
    { id: "t2", title: "Publicar atualização do FAZAI Web", meta: "🚀 DestravStudio · 14:00", xp: 25, done: false },
    { id: "t3", title: "Revisar metas da semana no Planejador", meta: "🧭 Rotina · Hoje", xp: 25, done: false }
  ];
  let demoTasks = initialTasks.map((t) => ({ ...t }));
  let demoXp = 310;
  let demoLevel = 5;

  const fzTaskList = document.getElementById("fzTaskList");
  const fzTodayCount = document.getElementById("fzTodayCount");
  const fzXpFill = document.getElementById("fzXpFill");
  const fzXpText = document.getElementById("fzXpText");
  const fzLevelLabel = document.getElementById("fzLevelLabel");
  const fzResetTasks = document.getElementById("fzResetTasks");

  function renderXp() {
    const pct = Math.min(100, Math.round((demoXp / 500) * 100));
    if (fzXpFill) fzXpFill.style.width = `${pct}%`;
    if (fzXpText) fzXpText.textContent = `${demoXp} / 500 XP`;
    if (fzLevelLabel) fzLevelLabel.textContent = `Nível ${demoLevel} · Campeão`;
  }

  function renderTasks() {
    if (!fzTaskList) return;
    fzTaskList.innerHTML = "";
    const pending = demoTasks.filter((t) => !t.done).length;
    if (fzTodayCount) fzTodayCount.textContent = String(pending);

    demoTasks.forEach((task) => {
      const row = document.createElement("div");
      row.className = `fz-task${task.done ? " done" : ""}`;
      row.setAttribute("role", "checkbox");
      row.setAttribute("aria-checked", String(task.done));
      row.tabIndex = 0;

      row.innerHTML = `
        <span class="fz-check">${task.done ? "✓" : ""}</span>
        <div class="fz-task-body">
          <div class="fz-task-title">${task.title}</div>
          <div class="fz-task-meta">${task.meta}</div>
        </div>
        <span class="fz-xp-pill">${task.done ? "Concluído" : `+${task.xp} XP`}</span>
      `;

      const toggle = () => {
        task.done = !task.done;
        if (task.done) {
          demoXp += task.xp;
          if (demoXp >= 500) {
            demoXp -= 500;
            demoLevel += 1;
            showToast(`🎉 Level Up! Você chegou ao Nível ${demoLevel}`);
          } else {
            showToast(`+${task.xp} XP ganhos no FAZAI!`);
          }
        } else {
          demoXp = Math.max(0, demoXp - task.xp);
          if (demoXp === 0 && demoLevel > 5) {
            demoLevel -= 1;
            demoXp = 475;
          }
        }
        renderXp();
        renderTasks();
      };

      row.addEventListener("click", toggle);
      row.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggle();
        }
      });

      fzTaskList.appendChild(row);
    });
  }

  if (fzResetTasks) {
    fzResetTasks.addEventListener("click", () => {
      demoTasks = initialTasks.map((t) => ({ ...t }));
      demoXp = 310;
      demoLevel = 5;
      renderXp();
      renderTasks();
      showToast("Demo do FAZAI resetada.");
    });
  }
  renderXp();
  renderTasks();

  // RPG Arena
  const classes = {
    guardian: { emoji: "⚔️", name: "Guardião do Foco", perk: "+20% dano em prioridade Alta", dmg: 38 },
    mage: { emoji: "🔮", name: "Mago da Clareza", perk: "+35% energia especial e Pomodoro", dmg: 32 },
    ranger: { emoji: "🏹", name: "Caçador de Metas", perk: "+15% chance de crítico (1.6×)", dmg: 35 }
  };
  const bosses = [
    { emoji: "🟢", name: "Slime da Preguiça", taunt: "“Só mais 5 minutinhos no celular...”", maxHp: 120 },
    { emoji: "👺", name: "Goblin da Distração", taunt: "“Que tal checar aquela notificação agora?”", maxHp: 180 }
  ];
  let currentClass = "guardian";
  let bossIdx = 0;
  let bossHp = bosses[0].maxHp;

  const fzHeroEmoji = document.getElementById("fzHeroEmoji");
  const fzHeroName = document.getElementById("fzHeroName");
  const fzHeroPerk = document.getElementById("fzHeroPerk");
  const fzBossEmoji = document.getElementById("fzBossEmoji");
  const fzBossName = document.getElementById("fzBossName");
  const fzBossTaunt = document.getElementById("fzBossTaunt");
  const fzBossHpFill = document.getElementById("fzBossHpFill");
  const fzBossHpText = document.getElementById("fzBossHpText");
  const fzBossBox = document.getElementById("fzBossBox");
  const fzAttackBtn = document.getElementById("fzAttackBtn");
  const fzRpgLog = document.getElementById("fzRpgLog");

  function renderBoss() {
    const b = bosses[bossIdx];
    const pct = Math.max(0, Math.round((bossHp / b.maxHp) * 100));
    if (fzBossEmoji) fzBossEmoji.textContent = b.emoji;
    if (fzBossName) fzBossName.textContent = b.name;
    if (fzBossTaunt) fzBossTaunt.textContent = b.taunt;
    if (fzBossHpFill) fzBossHpFill.style.width = `${pct}%`;
    if (fzBossHpText) fzBossHpText.textContent = `${bossHp} / ${b.maxHp} HP`;
    if (fzAttackBtn) {
      fzAttackBtn.textContent =
        bossHp <= 0
          ? bossIdx === 0
            ? "➡️ Próximo Chefe: Goblin da Distração"
            : "🔄 Reiniciar Batalha"
          : "⚡ Atacar (Concluir Tarefa)";
    }
  }

  document.querySelectorAll(".fz-class-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentClass = btn.dataset.class;
      const c = classes[currentClass];
      document.querySelectorAll(".fz-class-btn").forEach((b) =>
        b.classList.toggle("active", b === btn)
      );
      if (fzHeroEmoji) fzHeroEmoji.textContent = c.emoji;
      if (fzHeroName) fzHeroName.textContent = c.name;
      if (fzHeroPerk) fzHeroPerk.textContent = c.perk;
    });
  });

  if (fzAttackBtn) {
    fzAttackBtn.addEventListener("click", () => {
      if (bossHp <= 0) {
        bossIdx = (bossIdx + 1) % bosses.length;
        bossHp = bosses[bossIdx].maxHp;
        if (fzRpgLog) fzRpgLog.textContent = `Novo chefe: ${bosses[bossIdx].name}!`;
        renderBoss();
        return;
      }
      const c = classes[currentClass];
      const crit = currentClass === "ranger" && Math.random() < 0.35;
      const dmg = crit ? Math.round(c.dmg * 1.6) : c.dmg;
      bossHp = Math.max(0, bossHp - dmg);
      if (fzBossBox) {
        fzBossBox.classList.remove("hit-shake");
        void fzBossBox.offsetWidth;
        fzBossBox.classList.add("hit-shake");
      }
      if (bossHp === 0) {
        if (fzRpgLog) fzRpgLog.textContent = `🏆 Vitória! ${bosses[bossIdx].name} derrotado (+45 XP)!`;
        showToast("🏆 Chefe derrotado no FAZAI!");
      } else {
        if (fzRpgLog) fzRpgLog.textContent = crit ? `💥 CRÍTICO! -${dmg} HP!` : `⚡ Você causou -${dmg} HP!`;
      }
      renderBoss();
    });
  }
  renderBoss();

  // Copy Invite
  const fzCopyInvite = document.getElementById("fzCopyInvite");
  if (fzCopyInvite) {
    fzCopyInvite.addEventListener("click", () =>
      copyText(
        "https://fazai-app-2026.web.app/?convite=DESTRAV-2026",
        "Link de convite copiado!"
      )
    );
  }

  /* -------------------- TROCA INTERACTIVE DEMO -------------------- */
  const trocaModeBtns = document.querySelectorAll("[data-troca-mode]");
  const trocaDesktopPanel = document.getElementById("trocaDesktopPanel");
  const trocaMobilePanel = document.getElementById("trocaMobilePanel");

  trocaModeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.trocaMode;
      trocaModeBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      if (trocaDesktopPanel) trocaDesktopPanel.hidden = mode !== "desktop";
      if (trocaMobilePanel) trocaMobilePanel.hidden = mode !== "mobile";
    });
  });

  const radialData = {
    pdf: {
      badge: "PDF",
      accent: "#FF6B2C",
      glow: "radial-gradient(circle, #FF6B2C, transparent 70%)",
      kicker: "PRÉ-IMPRESSÃO GRÁFICA",
      items: [
        {
          icon: "🔍",
          label: "Raio-X Gráfica",
          desc: "Analisa em 1 segundo se há RGB, menor DPI das imagens, transparências, fontes ativas, tamanho em mm e sangria.",
          output: `<span class="ok">✓</span> Formato: 210 × 297 mm (A4)<br><span class="warn">!</span> Cor: 2 objetos em RGB detectados<br><span class="ok">✓</span> Menor DPI: 300 DPI<br><span class="cy">→</span> Corrigir p/ CMYK em 1 clique`
        },
        {
          icon: "🎨",
          label: "PDF CMYK",
          desc: "Converte para CMYK preservando TrimBox, BleedBox e CropBox com suporte a perfil .icc (FOGRA39).",
          output: `<span class="ok">✓</span> Perfil aplicado: ISO Coated v2<br><span class="ok">✓</span> Caixas preservadas: TrimBox / BleedBox<br><span class="cy">→</span> Arquivo: arte_CMYK.pdf`
        },
        {
          icon: "📏",
          label: "Sangria 3 mm",
          desc: "Adiciona sangria de 3 mm automática e marcas de corte prontas para envio à gráfica.",
          output: `<span class="ok">✓</span> Sangria: +3,0 mm em cada borda<br><span class="ok">✓</span> Marcas de corte: Ativadas<br><span class="cy">→</span> Pronto para impressão offset`
        },
        {
          icon: "📎",
          label: "Juntar PDFs",
          desc: "Selecione 2 ou mais PDFs no Explorer e una tudo em um único arquivo ordenado na hora.",
          output: `<span class="ok">✓</span> 4 documentos combinados<br><span class="ok">✓</span> Páginas totais: 18<br><span class="cy">→</span> Tempo: 0,4s local`
        },
        {
          icon: "🗜️",
          label: "Comprimir",
          desc: "Reduz o peso do PDF mantendo texto nítido para envio rápido por WhatsApp ou e-mail.",
          output: `<span class="ok">✓</span> Original: 24,8 MB → Final: 3,2 MB<br><span class="ok">✓</span> Economia: -87% de espaço<br><span class="cy">→</span> Histórico atualizado`
        },
        {
          icon: "🖨️",
          label: "Achatar 300dpi",
          desc: "Achata transparências e efeitos complexos em 300/600 DPI para evitar erros no RIP da gráfica.",
          output: `<span class="ok">✓</span> Transparências achatadas<br><span class="ok">✓</span> Resolução: 300 DPI CMYK<br><span class="cy">→</span> Compatível com qualquer gráfica`
        }
      ]
    },
    image: {
      badge: "IMAGEM",
      accent: "#FF9F43",
      glow: "radial-gradient(circle, #FF9F43, transparent 70%)",
      kicker: "IMAGENS & IA LOCAL (100% OFFLINE)",
      items: [
        {
          icon: "✨",
          label: "Sem Fundo HD",
          desc: "Recorte de precisão com IA local IS-Net 1024px direto na sua máquina, sem subir foto para a nuvem.",
          output: `<span class="ok">✓</span> Motor: IS-Net 1024px (Offline)<br><span class="ok">✓</span> Canal alfa: PNG transparente<br><span class="cy">→</span> Zero upload externo`
        },
        {
          icon: "🛍️",
          label: "Kit E-commerce",
          desc: "Remove fundo, recorta margem e centraliza em 1200×1200 branco puro (#FFFFFF) com sombra sutil.",
          output: `<span class="ok">✓</span> Canvas: 1200 × 1200 px (#FFFFFF)<br><span class="ok">✓</span> Sombra de contato aplicada<br><span class="cy">→</span> Pronto p/ Mercado Livre & Shopee`
        },
        {
          icon: "🚀",
          label: "Melhorar 2×",
          desc: "Upscale nítido em 2× para recuperar fotos pequenas de catálogo e produtos.",
          output: `<span class="ok">✓</span> Escala: 800×800 → 1600×1600<br><span class="ok">✓</span> Nitidez adaptativa aplicada<br><span class="cy">→</span> Exportado em PNG/JPG 95%`
        },
        {
          icon: "💧",
          label: "Marca d'Água",
          desc: "Aplique sua logo em lote em dezenas de fotos de uma só vez mantendo a transparência.",
          output: `<span class="ok">✓</span> Lote: 16 imagens processadas<br><span class="ok">✓</span> Posição: Canto inferior direito<br><span class="cy">→</span> Concluído em 1,2s`
        },
        {
          icon: "⬜",
          label: "Fundo Liso",
          desc: "Limpeza rápida de logos e artes em fundo sólido para gerar PNG transparente instantâneo.",
          output: `<span class="ok">✓</span> Fundo removido por tolerância<br><span class="ok">✓</span> Bordas suavizadas<br><span class="cy">→</span> Exportado: logo_limpa.png`
        },
        {
          icon: "📦",
          label: "WebP / ICO",
          desc: "Converta rápido entre JPG, PNG, WebP otimizado para sites e ícone ICO para apps Windows.",
          output: `<span class="ok">✓</span> Compressão WebP: -68% peso<br><span class="ok">✓</span> Qualidade visual preservada<br><span class="cy">→</span> Pronto para a web`
        }
      ]
    },
    video: {
      badge: "VÍDEO",
      accent: "#22D3EE",
      glow: "radial-gradient(circle, #22D3EE, transparent 70%)",
      kicker: "VÍDEO & ÁUDIO COM GPU",
      items: [
        {
          icon: "📱",
          label: "Reels 9:16",
          desc: "Transforma vídeo horizontal em vertical 9:16 com fundo desfocado automático pronto para postar.",
          output: `<span class="ok">✓</span> Encoder: GPU NVENC / AMF / QSV<br><span class="ok">✓</span> Proporção: 1080 × 1920 (9:16)<br><span class="cy">→</span> Fundo blur aplicado`
        },
        {
          icon: "💬",
          label: "WhatsApp",
          desc: "Comprime automaticamente para menos de 16 MB com áudio limpo para enviar sem travar no WhatsApp.",
          output: `<span class="ok">✓</span> Original: 94 MB → Final: 14,1 MB<br><span class="ok">✓</span> Codec: H.264 + AAC<br><span class="cy">→</span> Compatível com celular`
        },
        {
          icon: "🎮",
          label: "Discord",
          desc: "Ajusta bitrate automaticamente para caber no limite de 10 MB mantendo boa nitidez.",
          output: `<span class="ok">✓</span> Alvo: &lt; 10 MB atingido (9,2 MB)<br><span class="ok">✓</span> Taxa de quadros preservada<br><span class="cy">→</span> Pronto p/ upload`
        },
        {
          icon: "✂️",
          label: "Cortar Silêncio",
          desc: "Detecta e remove pausas longas de fala automaticamente para dinamizar tutoriais e reels.",
          output: `<span class="ok">✓</span> 14 pausas detectadas (&gt;0.6s)<br><span class="ok">✓</span> Duração: 4m12s → 2m58s<br><span class="cy">→</span> Edição economizada`
        },
        {
          icon: "🎵",
          label: "Extrair MP3",
          desc: "Extrai áudio em MP3, WAV, FLAC, OGG, M4A ou OPUS com alta taxa de bits.",
          output: `<span class="ok">✓</span> Formato: MP3 320 kbps<br><span class="ok">✓</span> Metadados preservados<br><span class="cy">→</span> Exportação instantânea`
        },
        {
          icon: "🎞️",
          label: "Gerar GIF",
          desc: "Cria GIFs leves com paleta otimizada para demonstrações rápidas e redes.",
          output: `<span class="ok">✓</span> Paleta otimizada (256 cores)<br><span class="ok">✓</span> Tamanho: 2,8 MB<br><span class="cy">→</span> Loop suave`
        }
      ]
    },
    social: {
      badge: "REDES",
      accent: "#38BDF8",
      glow: "radial-gradient(circle, #38BDF8 0%, #FF6B2C 65%, transparent 80%)",
      kicker: "DOWNLOAD DE REDES & PLAYLISTS",
      items: [
        {
          icon: "🎵",
          label: "TikTok Limpo",
          desc: "Exclui streams com marca d'água e baixa MP4 HD limpo, foto/capa ou MP3.",
          output: `<span class="ok">✓</span> Marca d'água: Removida<br><span class="ok">✓</span> Qualidade: 1080p MP4 HD<br><span class="cy">→</span> Pronto p/ editar ou repostar`
        },
        {
          icon: "▶️",
          label: "YouTube HD",
          desc: "Baixe vídeos em 1080p/720p, playlists inteiras, capas JPG ou capa sem fundo com IA.",
          output: `<span class="ok">✓</span> Formato: MP4 1080p / MP3 320k<br><span class="ok">✓</span> Suporte: Vídeos e Playlists<br><span class="cy">→</span> Motor yt-dlp atualizável`
        },
        {
          icon: "🎶",
          label: "YT Music",
          desc: "Baixe músicas e álbuns/playlists do YouTube Music direto em áudio de alta qualidade.",
          output: `<span class="ok">✓</span> Áudio: MP3 320 kbps + Capa<br><span class="ok">✓</span> Playlist detectada<br><span class="cy">→</span> Organizado em pasta`
        },
        {
          icon: "📸",
          label: "Instagram",
          desc: "Auto HD para Reels, vídeos ou fotos do post — com opção de PNG, Sem Fundo IA e MP3.",
          output: `<span class="ok">✓</span> Mídia: Auto HD (Reel/Foto)<br><span class="ok">✓</span> Extração de áudio opcional<br><span class="cy">→</span> 1 clique via link copiado`
        },
        {
          icon: "📘",
          label: "Facebook",
          desc: "Suporte a Reels, Watch, Share e links curtos fb.watch em MP4, foto HD ou MP3.",
          output: `<span class="ok">✓</span> Link curto resolvido<br><span class="ok">✓</span> Vídeo HD disponível<br><span class="cy">→</span> Download estável`
        },
        {
          icon: "📌",
          label: "Pinterest",
          desc: "Busca sempre a imagem original (/originals/), salva em PNG, remove fundo com IA ou baixa vídeo.",
          output: `<span class="ok">✓</span> Qualidade: /originals/ máxima<br><span class="ok">✓</span> Opção Sem Fundo IA<br><span class="cy">→</span> Ideal p/ referências`
        }
      ]
    }
  };

  let activeCat = "pdf";
  let activePetalIdx = 0;

  const radialRing = document.getElementById("radialRing");
  const radialGlow = document.getElementById("radialGlow");
  const radialCenterBadge = document.getElementById("radialCenterBadge");
  const inspKicker = document.getElementById("inspKicker");
  const inspTitle = document.getElementById("inspTitle");
  const inspDesc = document.getElementById("inspDesc");
  const inspOutput = document.getElementById("inspOutput");

  function updateInspector(catKey, idx) {
    const group = radialData[catKey];
    const item = group.items[idx] || group.items[0];
    if (inspKicker) {
      inspKicker.textContent = group.kicker;
      inspKicker.style.color = group.accent;
    }
    if (inspTitle) inspTitle.textContent = `${item.icon} ${item.label}`;
    if (inspDesc) inspDesc.textContent = item.desc;
    if (inspOutput) inspOutput.innerHTML = item.output;

    if (radialRing) {
      radialRing.querySelectorAll(".radial-petal").forEach((el, i) => {
        el.classList.toggle("active", i === idx);
      });
    }
  }

  function renderRadial(catKey) {
    if (!radialRing) return;
    const group = radialData[catKey];
    const vw = window.innerWidth;
    let radius = 134;
    let hoverRadius = 146;
    if (vw <= 480) {
      radius = 94;
      hoverRadius = 100;
    } else if (vw <= 760) {
      radius = 106;
      hoverRadius = 114;
    }

    if (radialCenterBadge) radialCenterBadge.textContent = group.badge;
    if (radialGlow) radialGlow.style.background = group.glow;

    radialRing.innerHTML = "";
    group.items.forEach((item, idx) => {
      const angleDeg = -90 + idx * 60;
      const rad = (angleDeg * Math.PI) / 180;
      const tx = Math.cos(rad) * radius;
      const ty = Math.sin(rad) * radius;
      const txh = Math.cos(rad) * hoverRadius;
      const tyh = Math.sin(rad) * hoverRadius;

      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `radial-petal${idx === activePetalIdx ? " active" : ""}`;
      btn.style.setProperty("--tx", `${tx.toFixed(1)}px`);
      btn.style.setProperty("--ty", `${ty.toFixed(1)}px`);
      btn.style.setProperty("--tx-hover", `${txh.toFixed(1)}px`);
      btn.style.setProperty("--ty-hover", `${tyh.toFixed(1)}px`);
      btn.style.setProperty("--petal-accent", group.accent);
      btn.innerHTML = `<span class="petal-ico">${item.icon}</span><span class="petal-lbl">${item.label}</span>`;

      const select = () => {
        activePetalIdx = idx;
        updateInspector(catKey, idx);
      };
      btn.addEventListener("mouseenter", select);
      btn.addEventListener("focus", select);
      btn.addEventListener("click", select);

      radialRing.appendChild(btn);
    });

    updateInspector(catKey, activePetalIdx);
  }

  document.querySelectorAll("[data-troca-cat]").forEach((chip) => {
    chip.addEventListener("click", () => {
      activeCat = chip.dataset.trocaCat;
      activePetalIdx = 0;
      document.querySelectorAll("[data-troca-cat]").forEach((c) =>
        c.classList.toggle("active", c === chip)
      );
      renderRadial(activeCat);
    });
  });

  let resizeRaf = null;
  window.addEventListener("resize", () => {
    if (window.innerWidth > 760 && mobileDrawer && !mobileDrawer.hidden) {
      setDrawerOpen(false);
    }
    if (resizeRaf) cancelAnimationFrame(resizeRaf);
    resizeRaf = requestAnimationFrame(() => renderRadial(activeCat));
  });
  renderRadial(activeCat);

  // Mobile Phone Mockup Interactive Chips
  const mobilePlatforms = {
    youtube: {
      url: "https://youtube.com/watch?v=destrav...",
      name: "▶️ YouTube",
      badge: "HD + MP3 320k",
      presets: ["🎬 MP4 1080p", "🎵 MP3 320k", "🖼️ Capa JPG", "✨ Capa Sem Fundo"]
    },
    tiktok: {
      url: "https://vm.tiktok.com/ZM8x...",
      name: "🎵 TikTok",
      badge: "Sem Marca d'Água",
      presets: ["✨ MP4 Limpo HD", "🎵 Extrair MP3", "🖼️ Foto / Capa", "📱 Reels 9:16"]
    },
    instagram: {
      url: "https://instagram.com/reel/Cx9...",
      name: "📸 Instagram",
      badge: "Auto HD",
      presets: ["⚡ Auto HD", "🎬 Vídeo MP4", "🖼️ Foto PNG", "✨ Sem Fundo IA"]
    },
    pinterest: {
      url: "https://br.pinterest.com/pin/492...",
      name: "📌 Pinterest",
      badge: "/originals/ HD",
      presets: ["🖼️ Original HD", "📦 Salvar PNG", "✨ Sem Fundo IA", "🎬 Vídeo MP4"]
    }
  };

  const phoneUrlSim = document.getElementById("phoneUrlSim");
  const phoneDetected = document.getElementById("phoneDetected");
  const phonePresets = document.getElementById("phonePresets");

  function renderPhonePlatform(key) {
    const p = mobilePlatforms[key];
    if (!p) return;
    if (phoneUrlSim) phoneUrlSim.textContent = p.url;
    if (phoneDetected) {
      phoneDetected.innerHTML = `<span>${p.name}</span><span class="phone-badge">${p.badge}</span>`;
    }
    if (phonePresets) {
      phonePresets.innerHTML = p.presets
        .map((label) => `<div class="phone-preset">${label}</div>`)
        .join("");
    }
  }

  document.querySelectorAll("#phonePlatChips .pchip").forEach((chip) => {
    chip.addEventListener("click", () => {
      document.querySelectorAll("#phonePlatChips .pchip").forEach((c) =>
        c.classList.toggle("active", c === chip)
      );
      renderPhonePlatform(chip.dataset.plat);
    });
  });
  renderPhonePlatform("youtube");

  /* -------------------- DOWNLOADS & MODAL -------------------- */
  const fazaiCfg = (cfg.apps && cfg.apps.fazai) || {};
  const trocaCfg = (cfg.apps && cfg.apps.troca) || {};

  const packages = [
    {
      id: "fazai-web",
      platform: "web",
      logo: "./assets/fazai-logo.png",
      title: "FAZAI Web / PWA",
      version: `v${fazaiCfg.version || "3.3.0"}`,
      meta: "Navegador · PC, Mac e Celular · Online agora",
      url: fazaiCfg.webUrl || "https://fazai-app-2026.web.app",
      btnLabel: "Abrir Web ↗",
      btnClass: "btn-fazai",
      external: true
    },
    {
      id: "fazai-windows",
      platform: "windows",
      logo: "./assets/fazai-logo.png",
      title: "FAZAI Windows",
      version: `v${fazaiCfg.version || "3.3.0"}`,
      meta: `${fazaiCfg.windowsFileName || "FAZAI-Instalador-3.3.0.exe"} · ${fazaiCfg.windowsFileSize || "~86 MB"}`,
      url: fazaiCfg.windowsDownloadUrl || "",
      btnLabel: fazaiCfg.windowsDownloadUrl ? "Baixar .exe" : "Obter .exe",
      btnClass: "btn-glass",
      fileName: fazaiCfg.windowsFileName || "FAZAI-Instalador-3.3.0.exe",
      requirements: fazaiCfg.windowsRequirements || "Windows 10 / 11 (64-bit)",
      configKey: "apps.fazai.windowsDownloadUrl"
    },
    {
      id: "troca-windows",
      platform: "windows",
      logo: "./assets/troca-logo.png",
      title: "Troca Windows 11",
      version: `v${trocaCfg.version || "2.0.0"}`,
      meta: `${trocaCfg.windowsFileName || "Setup_Troca_v2.0.0.exe"} · Roda Radial + IA Local`,
      url: trocaCfg.windowsDownloadUrl || "",
      btnLabel: trocaCfg.windowsDownloadUrl ? "Baixar .exe" : "Obter .exe",
      btnClass: "btn-troca",
      fileName: trocaCfg.windowsFileName || "Setup_Troca_v2.0.0.exe",
      requirements: trocaCfg.windowsRequirements || "Windows 11 / 10 (64-bit)",
      configKey: "apps.troca.windowsDownloadUrl"
    },
    {
      id: "troca-android",
      platform: "android",
      logo: "./assets/troca-logo.png",
      title: "Troca Android",
      version: `v${trocaCfg.version || "2.0.0"}`,
      meta: `${trocaCfg.androidFileName || "Troca.apk"} · ${trocaCfg.androidFileSize || "~125 MB"}`,
      url: trocaCfg.androidApkUrl || "",
      btnLabel: trocaCfg.androidApkUrl ? "Baixar APK" : "Obter APK",
      btnClass: "btn-glass",
      fileName: trocaCfg.androidFileName || "Troca.apk",
      requirements: trocaCfg.androidRequirements || "Android 8.0+",
      configKey: "apps.troca.androidApkUrl"
    },
    {
      id: "troca-pwa",
      platform: "pwa",
      logo: "./assets/troca-logo.png",
      title: "Troca Mobile PWA",
      version: `v${trocaCfg.version || "2.0.0"}`,
      meta: "Instala direto pelo navegador · Botão Compartilhar",
      url: trocaCfg.pwaUrl || "",
      btnLabel: trocaCfg.pwaUrl ? "Abrir PWA ↗" : "Instalar PWA",
      btnClass: "btn-glass",
      external: true,
      fileName: "Acesso HTTPS (Render / Cloudflare / VPS)",
      requirements: trocaCfg.pwaRequirements || "Chrome ou Edge no Android",
      configKey: "apps.troca.pwaUrl"
    }
  ];

  const downloadsGrid = document.getElementById("downloadsGrid");
  if (downloadsGrid) {
    downloadsGrid.innerHTML = "";
    packages.forEach((pkg) => {
      const card = document.createElement("div");
      card.className = "dl-card";
      card.innerHTML = `
        <div class="dl-left">
          <img src="${pkg.logo}" alt="${pkg.title}" class="dl-logo" />
          <div>
            <div class="dl-title">${pkg.title} <span class="pill-neutral">${pkg.version}</span></div>
            <div class="dl-meta">${pkg.meta}</div>
          </div>
        </div>
        ${
          pkg.url && pkg.external
            ? `<a href="${pkg.url}" target="_blank" rel="noopener" class="btn ${pkg.btnClass} btn-sm">${pkg.btnLabel}</a>`
            : `<button type="button" class="btn ${pkg.btnClass} btn-sm" data-download="${pkg.id}">${pkg.btnLabel}</button>`
        }
      `;
      downloadsGrid.appendChild(card);
    });
  }

  const downloadModal = document.getElementById("downloadModal");
  const dlModalKicker = document.getElementById("dlModalKicker");
  const dlModalTitle = document.getElementById("dlModalTitle");
  const dlModalBody = document.getElementById("dlModalBody");
  const dlModalFoot = document.getElementById("dlModalFoot");
  const dlModalClose = document.getElementById("dlModalClose");

  function closeModal() {
    if (downloadModal) downloadModal.hidden = true;
  }

  function triggerFileDownload(url, fileName) {
    const link = document.createElement("a");
    link.href = url;
    if (fileName) link.setAttribute("download", fileName);
    link.rel = "noopener";
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    link.remove();
  }

  function openDownloadModal(pkg) {
    if (!downloadModal) return;
    dlModalKicker.textContent = `Pacote ${pkg.version}`;
    dlModalTitle.textContent = pkg.title;
    dlModalBody.innerHTML = `
      <p>O link público de download direto deste pacote ainda não foi configurado.</p>
      <div class="modal-info-box">
        <strong>Arquivo de referência:</strong> <code>${pkg.fileName}</code><br>
        <strong>Requisitos:</strong> ${pkg.requirements}<br>
        <strong>Como ativar o download direto:</strong> adicione a URL pública (ex.: GitHub Releases ou Firebase Storage) em <code>config.js</code> → <code>${pkg.configKey}</code>.
      </div>
    `;
    const mail = (cfg.brand && cfg.brand.email) || "paulojas3223@gmail.com";
    const subject = encodeURIComponent(`Solicitar acesso — ${pkg.title} ${pkg.version}`);
    dlModalFoot.innerHTML = `
      <a href="mailto:${mail}?subject=${subject}" class="btn btn-primary btn-sm">Solicitar por e-mail ↗</a>
      <button type="button" class="btn btn-glass btn-sm" id="dlModalDone">Fechar</button>
    `;
    const doneBtn = document.getElementById("dlModalDone");
    if (doneBtn) doneBtn.addEventListener("click", closeModal);
    downloadModal.hidden = false;
  }

  function openInstallModal(pkg) {
    if (!downloadModal) return;
    dlModalKicker.textContent = `Download iniciado · ${pkg.version}`;
    dlModalTitle.textContent = pkg.title;

    const steps =
      pkg.platform === "android"
        ? [
            `Aguarde o download de <code>${pkg.fileName}</code> terminar na barra de notificações.`,
            `Toque no arquivo baixado (ou abra a pasta <strong>Downloads</strong> do celular).`,
            `Se o Android solicitar, ative <strong>Permitir desta fonte</strong> (<em>Instalar apps desconhecidos</em>) e toque em <strong>Instalar</strong>.`
          ]
        : [
            `Aguarde o download de <code>${pkg.fileName}</code> concluir no navegador.`,
            `Abra o arquivo baixado para iniciar o instalador.`,
            `Se o <strong>Windows SmartScreen</strong> aparecer, clique em <strong>Mais informações</strong> → <strong>Executar assim mesmo</strong>.`
          ];

    dlModalBody.innerHTML = `
      <p>Seu navegador começou a baixar <code>${pkg.fileName}</code>. Como instalar:</p>
      <ol class="install-steps">
        ${steps.map((s) => `<li>${s}</li>`).join("")}
      </ol>
      <div class="modal-info-box">
        <strong>Requisitos:</strong> ${pkg.requirements}
      </div>
    `;

    const primaryBtnClass = pkg.btnClass === "btn-glass" ? "btn-primary" : pkg.btnClass;
    dlModalFoot.innerHTML = `
      <a href="${pkg.url}" download="${pkg.fileName}" rel="noopener" class="btn ${primaryBtnClass} btn-sm">Baixar novamente ↓</a>
      <button type="button" class="btn btn-glass btn-sm" id="dlModalDone">Fechar</button>
    `;
    const doneBtn = document.getElementById("dlModalDone");
    if (doneBtn) doneBtn.addEventListener("click", closeModal);
    downloadModal.hidden = false;
  }

  document.addEventListener("click", (e) => {
    const trigger = e.target.closest("[data-download]");
    if (!trigger) return;
    const id = trigger.dataset.download;
    const pkg = packages.find((p) => p.id === id);
    if (!pkg) return;

    if (pkg.url) {
      if (pkg.external) {
        window.open(pkg.url, "_blank", "noopener");
        showToast(`Abrindo ${pkg.title}...`);
      } else {
        triggerFileDownload(pkg.url, pkg.fileName);
        openInstallModal(pkg);
        showToast(`Baixando ${pkg.fileName}...`);
      }
    } else {
      openDownloadModal(pkg);
    }
  });

  if (dlModalClose) dlModalClose.addEventListener("click", closeModal);
  if (downloadModal) {
    downloadModal.addEventListener("click", (e) => {
      if (e.target === downloadModal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeModal();
      setDrawerOpen(false);
    }
  });

  /* -------------------- INIT -------------------- */
  hydrateBrandAndLinks();
})();
