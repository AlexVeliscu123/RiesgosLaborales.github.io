(function () {
  const $ = (id) => document.getElementById(id);
  const fab = $("ay-fab");
  const panel = $("ay-panel");
  const list = $("ay-list");
  const form = $("ay-form");
  const input = $("ay-input");
  if (!fab || !panel) return;

  const norm = (s) =>
    String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();

  const NO_AYUDO = "Con eso no te puedo ayudar 😅 Solo respondo sobre los tests de Riesgos Laborales: LPRL, accidente, incidente, riesgo, fatiga, burnout, mobbing…";

  const GLOSARIO = [
    { k: ["hola", "buenas", "hey", "buenos dias", "buenas tardes", "que tal"], r: "¡Hola! 👋 Pregúntame algo de los tests de PRL. Por ejemplo: ¿Qué es un incidente?" },
    { k: ["gracias", "vale gracias"], r: "¡De nada! Mucho ánimo con el estudio y el curro 💪" },
    { k: ["ley 31 1995", "lprl", "ley de prevencion", "norma marco"], r: "La Ley 31/1995, de 8 de noviembre, de Prevención de Riesgos Laborales es la norma marco básica en España." },
    { k: ["primer principio", "evitar los riesgos", "articulo 15"], r: "El primer principio de la acción preventiva (art. 15 LPRL) es evitar los riesgos." },
    { k: ["accidente de trabajo", "accidente"], r: "Lesión corporal sufrida con ocasión o como consecuencia del trabajo por cuenta ajena (requiere lesión, relación laboral y nexo causal)." },
    { k: ["incidente"], r: "Suceso anormal, brusco e imprevisto que no causa daños personales ni materiales, pero puede producirlos." },
    { k: ["riesgo laboral", "riesgo"], r: "Posibilidad de que una persona trabajadora sufra un determinado daño derivado del trabajo." },
    { k: ["enfermedad profesional"], r: "Enfermedad contraída a consecuencia del trabajo por cuenta ajena en actividades especificadas y por acción de elementos o sustancias." },
    { k: ["fatiga", "fatiga laboral"], r: "Disminución de la capacidad física o mental tras haber realizado un trabajo durante un tiempo determinado." },
    { k: ["burnout", "desgaste profesional", "agotamiento"], r: "Estado de desgaste profesional con agotamiento físico, mental y emocional por estrés laboral prolongado." },
    { k: ["mobbing", "hostigamiento", "acoso"], r: "Hostigamiento psicológico continuo y sistemático hacia una persona en el trabajo." },
    { k: ["epi", "proteccion individual", "proteccion colectiva"], r: "Siempre se antepone la protección colectiva a la protección individual (EPI)." },
    { k: ["riesgo grave e inminente", "paralizar", "abandonar"], r: "Ante riesgo grave e inminente, el trabajador tiene derecho a interrumpir su actividad y abandonar el puesto, avisando de inmediato." },
    { k: ["vigilancia de la salud", "reconocimiento medico"], r: "Por regla general es voluntaria para el trabajador, gratuita y debe respetar la intimidad y confidencialidad." },
    { k: ["formacion"], r: "La empresa debe dar formación teórica y práctica, suficiente y adecuada, sin coste para el trabajador." },
    { k: ["ambiente fisico", "ruido", "vibraciones", "radiaciones"], r: "El ambiente físico incluye ruido, vibraciones, radiaciones, temperatura e iluminación." },
    { k: ["ambiente quimico", "polvos", "gases", "vapores"], r: "El ambiente químico incluye contaminantes como polvos, gases o vapores." },
    { k: ["condiciones de seguridad", "caidas", "golpes", "cortes"], r: "Las condiciones de seguridad engloban riesgos como caídas, golpes, cortes o atrapamientos." }
  ];

  const STOP = new Set(["que", "como", "para", "cual", "cuales", "sobre", "esta", "este", "esto", "tipo", "datos", "riesgo", "riesgos", "laborales", "prevencion", "test", "pregunta", "explica", "explicame", "dime", "significa", "quiere", "decir", "hace", "sirve", "puede", "tiene", "entre", "cuando", "donde", "porque"]);

  function respuestaGlosario(q) {
    const n = " " + norm(q) + " ";
    let mejor = null, mejorScore = 0;
    GLOSARIO.forEach((e) => {
      let s = 0;
      e.k.forEach((k) => {
        const ok = k.length <= 4 ? n.includes(" " + k + " ") : n.includes(k);
        if (ok && k.length > s) s = k.length;
      });
      if (s > mejorScore) { mejorScore = s; mejor = e; }
    });
    return mejor ? mejor.r : null;
  }

  function respuestaPreguntas(q) {
    if (typeof QUESTIONS === "undefined") return null;
    const tokens = norm(q).split(" ").filter((w) => w.length >= 4 && !STOP.has(w));
    if (tokens.length < 2) return null;
    let mejor = null, mejorScore = 0;
    QUESTIONS.forEach((item) => {
      if (item.t && item.t !== "teoria") return;
      const texto = norm(item.q + " " + item.o[item.a]);
      const s = tokens.filter((w) => texto.includes(w)).length;
      if (s > mejorScore) { mejorScore = s; mejor = item; }
    });
    if (mejor && mejorScore >= 2 && mejorScore >= Math.ceil(tokens.length / 2)) return mejor.o[mejor.a];
    return null;
  }

  function responder(q) {
    return respuestaGlosario(q) || respuestaPreguntas(q) || NO_AYUDO;
  }

  function burbuja(texto, mio) {
    const div = document.createElement("div");
    div.className = "chat-msg" + (mio ? " mine" : "");
    const t = document.createElement("div");
    t.className = "chat-text";
    t.textContent = texto;
    div.appendChild(t);
    list.appendChild(div);
    list.scrollTop = list.scrollHeight;
  }

  function preguntar(texto) {
    const q = texto.trim().slice(0, 120);
    if (!q) return;
    burbuja(q, true);
    setTimeout(() => burbuja(responder(q), false), 250);
  }

  burbuja("¡Hola! Soy tu mini buscador de PRL 🔍 Pregúntame sobre conceptos y normativa de los tests.", false);
  const chips = document.createElement("div");
  chips.className = "ay-chips";
  ["¿Qué es un incidente?", "¿Qué es el mobbing?", "¿Qué es el burnout?", "¿Qué dice la LPRL?"].forEach((t) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "ay-chip";
    b.textContent = t;
    b.addEventListener("click", () => preguntar(t));
    chips.appendChild(b);
  });
  list.appendChild(chips);

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    preguntar(input.value);
    input.value = "";
  });

  function toggle(force) {
    const abrir = typeof force === "boolean" ? force : panel.classList.contains("hidden");
    panel.classList.toggle("hidden", !abrir);
    if (abrir) {
      const rk = $("rk-panel");
      if (rk && !rk.classList.contains("hidden") && $("rk-close")) $("rk-close").click();
      list.scrollTop = list.scrollHeight;
      input.focus();
    }
  }
  fab.addEventListener("click", () => toggle());
  $("ay-close").addEventListener("click", () => toggle(false));
  const rkFab = $("rk-fab");
  if (rkFab) rkFab.addEventListener("click", () => toggle(false));

  function ajustar(estado) {
    const fuera = estado !== "menu";
    fab.classList.toggle("away", fuera);
    panel.classList.toggle("away", fuera);
  }
  window.addEventListener("estado-test", (e) => ajustar(e.detail));
  ajustar(window.__estado || "menu");
})();