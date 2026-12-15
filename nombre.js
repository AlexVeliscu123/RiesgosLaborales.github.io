(function () {
  const NAME_KEY = "test-prl-nombre";
  const UID_KEY = "test-prl-uid";
  const read = (k) => { try { return localStorage.getItem(k) || ""; } catch (e) { return ""; } };
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
  const clean = (s) => String(s).replace(/\s+/g, " ").trim().slice(0, 20);

  let uid = read(UID_KEY);
  if (!/^[a-z0-9]{8,40}$/.test(uid)) {
    uid = Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
    save(UID_KEY, uid);
  }
  window.__uid = uid;
  window.__nombre = clean(read(NAME_KEY));
  if (window.__nombre) return;

  const dialog = document.getElementById("nombre-dialog");
  const input = document.getElementById("nombre-input");
  const error = document.getElementById("nombre-error");
  input.value = clean(read("test-prl-chat-nombre"));

  document.getElementById("nombre-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const n = clean(input.value);
    if (n.length < 2) {
      error.textContent = "Escribe al menos 2 letras.";
      input.focus();
      return;
    }
    window.__nombre = n;
    save(NAME_KEY, n);
    dialog.close();
    window.dispatchEvent(new CustomEvent("nombre-usuario", { detail: n }));
  });

  dialog.addEventListener("cancel", (e) => e.preventDefault());
  dialog.addEventListener("close", () => { if (!window.__nombre) dialog.showModal(); });
  dialog.showModal();
})();