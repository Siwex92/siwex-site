// SIWEX — site: menu no celular, imagem ampliada, botões de contato e tipo de solicitação vindo do link.
(() => {
  const menu = document.querySelector(".menu"), nav = document.getElementById("menu");
  if (menu && nav) menu.addEventListener("click", () => {
    const aberto = nav.classList.toggle("aberto");
    menu.setAttribute("aria-expanded", String(aberto));
    menu.setAttribute("aria-label", aberto ? "Fechar navegação" : "Abrir navegação");
  });

  const dlg = document.getElementById("zoom");
  if (dlg) {
    const zi = dlg.querySelector("img"), zt = dlg.querySelector("p");
    document.addEventListener("click", (e) => {
      const b = e.target.closest("[data-z]"); if (!b) return;
      zi.src = b.dataset.z; zi.alt = b.dataset.t || ""; zt.textContent = b.dataset.t || "";
      if (dlg.showModal) dlg.showModal(); else dlg.setAttribute("open", "");
    });
    dlg.addEventListener("click", (e) => { if (e.target === dlg || e.target.classList.contains("x")) dlg.close(); });
  }

  // Contato: WhatsApp e e-mail definidos em gerar_site.py. Sem eles, fica só o botão da página.
  const C = window.SIWEX_CONTATO || {};
  const wa = String(C.whatsapp || "").replace(/\D/g, ""), em = String(C.email || "").trim();
  const ok = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(em);
  const ZAP = '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" focusable="false"><path fill="currentColor" d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
  const zap = (cls) => {
    const a = document.createElement("a");
    a.className = cls; a.rel = "noopener"; a.innerHTML = ZAP;   // ZAP é texto fixo deste arquivo
    a.setAttribute("aria-label", "Conversar no WhatsApp"); a.title = "Conversar no WhatsApp";
    a.href = "https://wa.me/" + wa + "?text=" + encodeURIComponent("Olá! Quero conhecer o SIWEX.");
    return a;
  };
  if (wa) document.body.append(zap("zap flutua"));
  document.querySelectorAll("[data-contato]").forEach((box) => {
    if (wa) box.append(zap("zap"));
    if (ok) {
      const a = document.createElement("a");
      a.className = "btn sec"; a.textContent = "Enviar e-mail"; a.href = "mailto:" + em;
      const s = document.createElement("span"); s.className = "linha"; s.textContent = em;
      box.append(a, s);
    }
  });

  // Formulário de contato: monta a mensagem e abre o WhatsApp (nada é guardado pelo site).
  const fc = document.getElementById("form-contato");
  if (fc && C.whatsapp) {
    fc.addEventListener("submit", (ev) => {
      ev.preventDefault();
      const v = (n) => ((fc.elements[n] || {}).value || "").trim();
      const linhas = [
        "Olá! Vim pelo site do SIWEX.",
        "Tipo: " + v("tipo"),
        "Nome: " + v("nome"),
        "Empresa ou instituição: " + v("empresa"),
        v("email") && "E-mail: " + v("email"),
        v("telefone") && "Telefone: " + v("telefone"),
        "Segmento: " + v("segmento"),
        v("solucao") && "Solução de interesse: " + v("solucao"),
        v("usuarios") && "Usuários ou alunos: " + v("usuarios"),
        v("mensagem") && "Mensagem: " + v("mensagem"),
      ].filter(Boolean);
      const url = "https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(linhas.join("\n"));
      const w = window.open(url, "_blank", "noopener");
      if (!w) location.href = url;
    });
  }

  // /contato?tipo=Demonstração já abre com o tipo escolhido.
  const tipo = document.getElementById("tipo");
  if (tipo) {
    const q = new URLSearchParams(location.search).get("tipo");
    if (q && [...tipo.options].some((o) => o.value === q || o.text === q)) tipo.value = q;
  }
})();
