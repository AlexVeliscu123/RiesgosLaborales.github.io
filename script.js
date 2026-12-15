(function () {
  const $ = (id) => document.getElementById(id);
  const LETTERS = ["A", "B", "C", "D", "E", "F"];
  const MODES = {
    teoria: { name: "Preguntas tipo test", badge: "📝 Tipo test", unit: "preguntas", hint: "Atajos: A–D o 1–4 para responder · Enter para continuar" },
    vf: { name: "Verdadero o Falso", badge: "✅ Verdadero o Falso", unit: "afirmaciones", hint: "Atajos: A–B o 1–2 para responder · Enter para continuar" },
    conceptos: { name: "Ejercicio 1: Conceptos", badge: "📋 Conceptos PRL", unit: "casos", hint: "Atajos: A–F o 1–6 para responder · Enter para continuar" },
    casos: { name: "Ejercicio 2: Situaciones", badge: "⚠️ Situaciones PRL", unit: "casos", hint: "Atajos: A–D o 1–4 para responder · Enter para continuar" },
    examen: { name: "Simulación de examen", badge: "🎓 Examen", unit: "preguntas", hint: "Examen PRL: preguntas variadas de teoría, V/F y práctica · Atajos: A–F o 1–6 · Enter para continuar" }
  };
  const TESTS = Object.keys(MODES).filter((k) => k !== "examen");
  const EXAMEN = { teoria: 12, vf: 4, conceptos: 4, casos: 4 };
  const PROB_EXAMEN = 80;

  let numTeoria = 0;
  let numVf = 0;
  QUESTIONS.forEach((item) => {
    item.t = item.t || "teoria";
    if (item.t === "teoria") item.n = ++numTeoria;
    if (item.t === "vf") item.n = ++numVf;
    item.partes = item.partes || [{ o: item.o, a: item.a }];
  });

  const screens = { start: $("start"), teoriaMenu: $("teoria-menu"), practica: $("practica"), quiz: $("quiz"), result: $("result") };
  let mode = "teoria";
  let retrying = false;
  let order = [];
  let current = 0;
  let answered = false;
  let picks = [];
  let givenAnswers = {};

  function show(name) {
    Object.entries(screens).forEach(([k, el]) => el.classList.toggle("hidden", k !== name));
    window.scrollTo({ top: 0 });
    const estado = name === "quiz" ? (mode === "examen" ? "teoria" : mode) : "menu";
    $("prob").classList.toggle("away", estado !== "menu");
    window.__estado = estado;
    window.dispatchEvent(new CustomEvent("estado-test", { detail: estado }));
  }

  function shuffleArray(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  const letterOf = (i) => LETTERS[i];
  const isOk = (qi) => !!givenAnswers[qi] && QUESTIONS[qi].partes.every((p, n) => givenAnswers[qi][n] === p.a);
  const totalOk = () => order.filter(isOk).length;
  const indicesOf = (t) => QUESTIONS.map((_, i) => i).filter((i) => QUESTIONS[i].t === t);

  const KEY = "test-prl-mejor-";
  function getBest(t) {
    try { return JSON.parse(localStorage.getItem(KEY + t)); } catch (e) { return null; }
  }
  function saveBest(t, ok, total) {
    try {
      const prev = getBest(t);
      const pct = ok / total;
      if (!prev || pct > prev.ok / prev.total) {
        localStorage.setItem(KEY + t, JSON.stringify({ ok, total }));
        return true;
      }
    } catch (e) {}
    return false;
  }

  const HIST_KEY = "test-prl-hist-";
  const HIST_MAX = 5;
  const NOTA_APROBADO = 0.5;
  function getHist(t) {
    try {
      const h = JSON.parse(localStorage.getItem(HIST_KEY + t));
      return Array.isArray(h) ? h.filter((x) => typeof x === "number") : [];
    } catch (e) { return []; }
  }
  function saveHist(t, frac) {
    try {
      const h = getHist(t);
      h.push(frac);
      localStorage.setItem(HIST_KEY + t, JSON.stringify(h.slice(-HIST_MAX)));
    } catch (e) {}
  }
  function scoreOf(t) {
    const h = getHist(t);
    if (!h.length) return null;
    let sum = 0, w = 0;
    h.forEach((v, i) => { const p = i + 1; sum += v * p; w += p; });
    return sum / w;
  }
  function probabilidad() {
    const scores = TESTS.map(scoreOf).filter((s) => s !== null);
    if (!scores.length) return null;
    const media = scores.reduce((a, b) => a + b, 0) / scores.length;
    const p = 1 / (1 + Math.exp(-10 * (media - NOTA_APROBADO)));
    return Math.round(p * 100);
  }
  function paintProb() {
    const p = probabilidad();
    const box = $("prob");
    const ready = p !== null && p >= PROB_EXAMEN;
    box.classList.toggle("ready", ready);
    box.setAttribute("role", ready ? "button" : "status");
    if (ready) box.setAttribute("tabindex", "0"); else box.removeAttribute("tabindex");
    box.querySelector(".prob-label").textContent = ready ? "🎓 ¿Te crees preparado para el examen?" : "🎯 Aprobar";
    $("prob-val").textContent = p === null ? "Haz un test" : ready ? `${p}% · Hacer examen →` : `${p}%`;
    window.__prob = p;
    window.dispatchEvent(new CustomEvent("probabilidad", { detail: p }));
    box.style.setProperty("--prob-color", p === null ? "var(--muted)" : p >= 70 ? "var(--ok)" : p >= 40 ? "var(--primary)" : "var(--bad)");
    box.title = p === null
      ? "Haz algún test para calcular tu probabilidad de aprobar"
      : ready
        ? "Pulsa para hacer la simulación de examen"
        : "Probabilidad estimada de aprobar, según tus últimos intentos en los tests";
  }

  const esTeoriaMenu = (t) => t === "teoria" || t === "vf";
  const esPractica = (t) => t === "conceptos" || t === "casos";
  function backToMenu() {
    refreshMenu();
    if (esTeoriaMenu(mode)) show("teoriaMenu");
    else if (esPractica(mode)) show("practica");
    else show("start");
  }

  function refreshMenu() {
    paintProb();
    $("count-teoria-total").textContent = "2 bloques · " + (indicesOf("teoria").length + indicesOf("vf").length) + " preguntas";
    $("count-practica").textContent = "2 ejercicios · " + (indicesOf("conceptos").length + indicesOf("casos").length) + " preguntas";
    TESTS.forEach((t) => {
      const n = indicesOf(t).length;
      $("count-" + t).textContent = `${n} ${MODES[t].unit}`;
      const best = getBest(t);
      $("best-" + t).textContent = best ? `🏅 Mejor: ${best.ok}/${best.total}` : "";
    });
  }

  function startQuiz(t, indices, isRetry, keepOrder) {
    mode = t;
    retrying = !!isRetry;
    order = indices.slice();
    if ($("shuffle").checked && !keepOrder) shuffleArray(order);
    current = 0;
    givenAnswers = {};
    $("mode-name").textContent = retrying ? `${MODES[t].name} · Repaso de fallos` : MODES[t].name;
    $("hint").textContent = MODES[t].hint;
    show("quiz");
    renderQuestion();
  }

  function startExam() {
    const pick = (t, n) => shuffleArray(indicesOf(t)).slice(0, n);
    const indices = [...pick("teoria", EXAMEN.teoria), ...pick("vf", EXAMEN.vf), ...pick("conceptos", EXAMEN.conceptos), ...pick("casos", EXAMEN.casos)];
    startQuiz("examen", indices, false, true);
  }

  function renderQuestion() {
    answered = false;
    const item = QUESTIONS[order[current]];
    $("counter").textContent = `Pregunta ${current + 1} de ${order.length}`;
    $("score-live").textContent = `Aciertos: ${totalOk()}`;
    $("bar-fill").style.width = `${(current / order.length) * 100}%`;
    $("badge").textContent = MODES[item.t].badge;
    $("question").textContent = (item.t === "teoria" || item.t === "vf") ? item.q : `${item.n}) ${item.q}`;
    $("question").classList.toggle("sticky-q", item.partes.length > 1);
    $("feedback").textContent = "";
    $("feedback").className = "feedback";
    $("just").classList.add("hidden");
    $("just").textContent = "";
    $("btn-next").classList.add("hidden");
    $("btn-next").textContent = current === order.length - 1 ? "Ver resultado" : "Siguiente →";

    picks = item.partes.map(() => null);
    const box = $("options");
    box.innerHTML = "";
    item.partes.forEach((parte, n) => {
      const group = document.createElement("div");
      group.className = "options group";
      parte.o.forEach((text, i) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "option";
        btn.innerHTML = '<span class="letter"></span><span class="txt"></span>';
        btn.querySelector(".letter").textContent = letterOf(i);
        btn.querySelector(".txt").textContent = text;
        btn.addEventListener("click", () => choose(n, i));
        group.appendChild(btn);
      });
      box.appendChild(group);
    });
  }

  function choose(n, i) {
    if (answered) return;
    picks[n] = i;
    if (picks.every((p) => p !== null)) correct();
  }

  function correct() {
    answered = true;
    const qIndex = order[current];
    const item = QUESTIONS[qIndex];
    givenAnswers[qIndex] = picks.slice();

    $("options").querySelectorAll(".group").forEach((group, n) => {
      const a = item.partes[n].a;
      group.querySelectorAll(".option").forEach((b, idx) => {
        b.disabled = true;
        b.classList.remove("selected");
        if (idx === a) b.classList.add("correct");
        else if (idx === picks[n]) b.classList.add("wrong");
        else b.classList.add("dim");
      });
    });

    const ok = isOk(qIndex);
    const fb = $("feedback");
    if (ok) {
      fb.textContent = "✅ ¡Correcto!";
      fb.classList.add("ok");
    } else {
      const buena = item.partes.map((p) => `${letterOf(p.a)}) ${p.o[p.a]}`).join(" + ");
      fb.textContent = `❌ Incorrecto. La respuesta correcta es ${buena}.`;
      fb.classList.add("bad");
    }

    if (item.j && (!esTeoriaMenu(item.t) || !ok)) {
      $("just").textContent = "💡 " + item.j;
      $("just").classList.remove("hidden");
    }

    $("score-live").textContent = `Aciertos: ${totalOk()}`;
    $("btn-next").classList.remove("hidden");
    $("btn-next").focus();
  }

  function next() {
    if (!answered) return;
    if (current < order.length - 1) {
      current++;
      renderQuestion();
    } else {
      showResult();
    }
  }

  function showResult() {
    $("bar-fill").style.width = "100%";
    const total = order.length;
    const ok = totalOk();
    const pct = Math.round((ok / total) * 100);

    $("result-mode").textContent = retrying ? `${MODES[mode].name} · Repaso de fallos` : MODES[mode].name;
    $("ring").style.setProperty("--pct", pct);
    $("ring").style.setProperty("--ring-color", pct >= 80 ? "var(--ok)" : pct >= 50 ? "var(--primary)" : "var(--bad)");
    $("ring-pct").textContent = `${pct}%`;
    $("ring-num").textContent = `${ok} / ${total}`;

    let msg;
    if (pct === 100) msg = "🏆 ¡Perfecto! Has acertado todas.";
    else if (pct >= 80) msg = "🎉 ¡Muy bien! Dominas el tema.";
    else if (pct >= 50) msg = "👍 Aprobado. Repasa los fallos para mejorar.";
    else msg = "📚 Toca repasar un poco. ¡Tú puedes!";
    $("final-msg").textContent = msg;

    const bestMsg = $("best-msg");
    bestMsg.textContent = "";
    $("btn-restart").textContent = mode === "examen" ? "Nuevo examen" : "Repetir este test";
    if (mode === "examen" && !retrying) {
      bestMsg.textContent = `Nota: ${((ok / total) * 10).toFixed(1)} / 10 · ${pct >= 50 ? "Aprobado ✅" : "Suspenso ❌"}`;
    } else if (!retrying) {
      saveHist(mode, ok / total);
      const isNew = saveBest(mode, ok, total);
      if (isNew && pct > 0) bestMsg.textContent = "⭐ ¡Nuevo récord personal!";
      refreshMenu();
    }

    const review = $("review");
    review.innerHTML = "";
    const wrongList = order.filter((qi) => !isOk(qi));
    $("btn-retry-wrong").classList.toggle("hidden", wrongList.length === 0);

    if (wrongList.length) {
      const h = document.createElement("h3");
      h.textContent = `Revisión de fallos (${wrongList.length})`;
      review.appendChild(h);

      wrongList.forEach((qi) => {
        const item = QUESTIONS[qi];
        const chosen = givenAnswers[qi];
        const div = document.createElement("div");
        div.className = "review-item";

        const q = document.createElement("p");
        const strong = document.createElement("strong");
        strong.textContent = item.q;
        q.appendChild(strong);
        div.appendChild(q);

        item.partes.forEach((p, n) => {
          const fine = chosen[n] === p.a;
          if (!fine) {
            const mine = document.createElement("p");
            mine.className = "your";
            mine.textContent = `Tu respuesta: ${letterOf(chosen[n])}) ${p.o[chosen[n]]}`;
            div.appendChild(mine);
          }
          const right = document.createElement("p");
          right.className = "right";
          right.textContent = `Correcta: ${letterOf(p.a)}) ${p.o[p.a]}`;
          div.appendChild(right);
        });
        if (item.j) {
          const j = document.createElement("p");
          j.className = "muted";
          j.textContent = "💡 " + item.j;
          div.appendChild(j);
        }
        review.appendChild(div);
      });
    } else {
      const p = document.createElement("div");
      p.className = "perfect";
      p.textContent = "✨ Sin fallos. ¡Nada que repasar!";
      review.appendChild(p);
    }

    show("result");
  }

  document.querySelectorAll(".mode-card[data-mode]").forEach((card) => {
    card.addEventListener("click", () => {
      const t = card.dataset.mode;
      startQuiz(t, indicesOf(t), false);
    });
  });
  $("btn-next").addEventListener("click", next);
  const probBox = $("prob");
  const lanzaExamen = () => { if (probabilidad() >= PROB_EXAMEN) startExam(); };
  probBox.addEventListener("click", lanzaExamen);
  probBox.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); lanzaExamen(); }
  });
  $("btn-exit").addEventListener("click", backToMenu);
  $("btn-menu").addEventListener("click", backToMenu);
  document.querySelectorAll("[data-open]").forEach((card) => {
    card.addEventListener("click", () => {
      const target = card.dataset.open === "teoria-menu" ? "teoriaMenu" : card.dataset.open;
      show(target);
    });
  });
  $("btn-back-teoria").addEventListener("click", () => show("start"));
  $("btn-back-practica").addEventListener("click", () => show("start"));

  const syncShuffle = (val) => {
    $("shuffle").checked = val;
    $("shuffle2").checked = val;
    $("shuffle3").checked = val;
  };
  $("shuffle").addEventListener("change", () => syncShuffle($("shuffle").checked));
  $("shuffle2").addEventListener("change", () => syncShuffle($("shuffle2").checked));
  $("shuffle3").addEventListener("change", () => syncShuffle($("shuffle3").checked));

  $("btn-restart").addEventListener("click", () => {
    if (mode === "examen") startExam();
    else startQuiz(mode, indicesOf(mode), false);
  });
  $("btn-retry-wrong").addEventListener("click", () => {
    startQuiz(mode, order.filter((qi) => !isOk(qi)), true);
  });

  document.addEventListener("keydown", (e) => {
    if (screens.quiz.classList.contains("hidden")) return;
    const k = e.key.toLowerCase();
    if (k === "enter") {
      if (answered) { e.preventDefault(); next(); }
      return;
    }
    if (answered) return;
    const item = QUESTIONS[order[current]];
    const keys = ["a", "b", "c", "d", "e", "f"];
    let idx = keys.indexOf(k);
    if (idx === -1 && /^[1-6]$/.test(k)) idx = Number(k) - 1;
    const n = picks.indexOf(null);
    if (n !== -1 && idx >= 0 && idx < item.partes[n].o.length) choose(n, idx);
  });

  const THEME_KEY = "test-prl-tema";
  const root = document.documentElement;
  const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
  const currentTheme = () => root.getAttribute("data-theme") || (darkQuery.matches ? "dark" : "light");

  function paintThemeButton() {
    $("theme-toggle").textContent = currentTheme() === "dark" ? "☀️" : "🌙";
  }

  $("theme-toggle").addEventListener("click", () => {
    const next = currentTheme() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
    paintThemeButton();
  });
  paintThemeButton();

  refreshMenu();
})();