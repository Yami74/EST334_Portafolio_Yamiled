/* ============================================================
   APP.JS — Motor del portafolio (no necesitas editar este archivo)
   Lee PERFIL y TAREAS de js/datos.js y construye toda la página:
   indicadores, ficha personal, grupos por unidad, buscador,
   filtros, modal de vista previa (PDF / video), tema y menú.
   ============================================================ */
(function () {
  "use strict";

  /* ---------- Utilidades ---------- */
  const $  = (sel, raiz = document) => raiz.querySelector(sel);
  const $$ = (sel, raiz = document) => [...raiz.querySelectorAll(sel)];

  // Escapa texto antes de insertarlo en HTML (previene inyecciones)
  const esc = (t) => String(t ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[c]));

  const ROMANOS = { 1: "I", 2: "II", 3: "III", 4: "IV", 5: "V", 6: "VI" };
  // Color del lomo de las tarjetas según la unidad
  const LOMOS = ["var(--sol)", "var(--lago)", "var(--ichu)", "var(--teja)"];

  /* Estado de los filtros */
  const filtro = { texto: "", unidad: "todas", estado: "todos", tipo: "todos" };

  /* ============================================================
     1. TEMA CLARO / OSCURO (persistente, sin parpadeo)
     ============================================================ */
  function iniciarTema() {
    const guardado = localStorage.getItem("yp-tema");
    if (guardado) document.documentElement.setAttribute("data-tema", guardado);
    actualizarIconoTema();
    $("#btn-tema").addEventListener("click", () => {
      const actual = document.documentElement.getAttribute("data-tema") === "claro" ? "oscuro" : "claro";
      document.documentElement.setAttribute("data-tema", actual === "claro" ? "claro" : "");
      if (actual === "oscuro") document.documentElement.removeAttribute("data-tema");
      localStorage.setItem("yp-tema", actual === "claro" ? "claro" : "oscuro");
      actualizarIconoTema();
    });
  }
  function actualizarIconoTema() {
    const claro = document.documentElement.getAttribute("data-tema") === "claro";
    $("#btn-tema").textContent = claro ? "☾" : "☀";
    $("#btn-tema").setAttribute("aria-label", claro ? "Cambiar a tema oscuro" : "Cambiar a tema claro");
  }

  /* ============================================================
     2. MENÚ MÓVIL
     ============================================================ */
  function iniciarMenu() {
    const boton = $("#btn-menu");
    const lista = $("#nav-enlaces");
    boton.addEventListener("click", () => {
      const abierto = lista.classList.toggle("abierto");
      boton.setAttribute("aria-expanded", abierto);
    });
    // Cierra el menú al elegir una sección
    $$("#nav-enlaces a").forEach((a) =>
      a.addEventListener("click", () => lista.classList.remove("abierto"))
    );
  }

  /* ============================================================
     3. PERFIL: hero, sobre mí, contacto y pie
     ============================================================ */
  function pintarPerfil() {
    // Textos que dependen del perfil (elementos con data-campo)
    $$("[data-campo]").forEach((el) => {
      const valor = PERFIL[el.dataset.campo];
      if (valor) el.textContent = valor;
    });
    // Enlaces
    $("#enlace-github").href = `https://github.com/${PERFIL.github}`;
    $("#contacto-github").href = `https://github.com/${PERFIL.github}`;
    $("#contacto-github-texto").textContent = `github.com/${PERFIL.github}`;
    $("#contacto-email").href = `mailto:${PERFIL.email}`;
    $("#contacto-email-texto").textContent = PERFIL.email;
    $("#anio").textContent = new Date().getFullYear();

    // Foto con respaldo: si img/foto.jpg no existe, muestra la inicial
    const img = $("#foto-perfil");
    img.src = PERFIL.foto;
    img.alt = `Foto de ${PERFIL.nombreCompleto}`;
    img.addEventListener("error", () => {
      const alt = document.createElement("div");
      alt.className = "foto-alt";
      alt.setAttribute("role", "img");
      alt.setAttribute("aria-label", `Inicial de ${PERFIL.nombreCompleto}`);
      alt.textContent = PERFIL.nombre.charAt(0).toUpperCase();
      img.replaceWith(alt);
    });
  }

  /* ============================================================
     4. INDICADORES (se calculan solos a partir de TAREAS)
     ============================================================ */
  function pintarIndicadores() {
    $("#dato-total").textContent = TAREAS.length;
    $("#dato-tareas").textContent = TAREAS.filter((t) => t.tipo === "Tarea").length;
    $("#dato-foros").textContent = TAREAS.filter((t) => t.tipo === "Foro").length;
    // Última fecha registrada (la de la última tarea de la lista)
    $("#dato-fecha").textContent = TAREAS.length ? TAREAS[TAREAS.length - 1].fecha : "—";
  }

  /* ============================================================
     5. FILTROS: chips de unidad y estado
     ============================================================ */
  function pintarChipsUnidad() {
    const cont = $("#chips-unidad");
    const unidades = [...new Set(TAREAS.map((t) => t.unidad))].sort((a, b) => a - b);
    cont.innerHTML =
      `<button class="chip" data-unidad="todas" aria-pressed="true">Todas</button>` +
      unidades.map((u) =>
        `<button class="chip" data-unidad="${u}" aria-pressed="false">Unidad ${ROMANOS[u] || u}</button>`
      ).join("");
  }

  function pintarChipsTipo() {
    const cont = $("#chips-tipo");
    const tipos = [...new Set(TAREAS.map((t) => t.tipo).filter(Boolean))];
    cont.innerHTML =
      `<button class="chip" data-tipo="todos" aria-pressed="true">Todos</button>` +
      tipos.map((tp) =>
        `<button class="chip" data-tipo="${esc(tp)}" aria-pressed="false">${esc(tp)}s</button>`
      ).join("");
  }

  function iniciarFiltros() {
    // Buscador con pequeña espera para no filtrar en cada tecla
    let temporizador;
    $("#buscador").addEventListener("input", (e) => {
      clearTimeout(temporizador);
      temporizador = setTimeout(() => {
        filtro.texto = e.target.value.trim().toLowerCase();
        pintarTareas();
      }, 160);
    });
    // Chips (delegación de eventos en los dos grupos)
    [["#chips-unidad", "unidad"], ["#chips-tipo", "tipo"], ["#chips-estado", "estado"]].forEach(([sel, clave]) => {
      $(sel).addEventListener("click", (e) => {
        const chip = e.target.closest(".chip");
        if (!chip) return;
        $$(".chip", $(sel)).forEach((c) => c.setAttribute("aria-pressed", "false"));
        chip.setAttribute("aria-pressed", "true");
        filtro[clave] = chip.dataset[clave];
        pintarTareas();
      });
    });
  }

  function tareasFiltradas() {
    return TAREAS.filter((t) => {
      if (filtro.unidad !== "todas" && String(t.unidad) !== filtro.unidad) return false;
      if (filtro.estado !== "todos" && t.estado !== filtro.estado) return false;
      if (filtro.tipo !== "todos" && t.tipo !== filtro.tipo) return false;
      if (filtro.texto) {
        const pajar = [t.id, t.titulo, t.descripcion, t.tipo, ...(t.etiquetas || [])]
          .join(" ").toLowerCase();
        if (!pajar.includes(filtro.texto)) return false;
      }
      return true;
    });
  }

  /* ============================================================
     6. TARJETAS DE TAREAS AGRUPADAS POR UNIDAD
     ============================================================ */
  function botonesTarea(t) {
    const b = [];
    if (t.pdf) {
      b.push(`<button class="mini" data-accion="pdf" data-src="${esc(t.pdf)}" data-titulo="${esc(t.titulo)}">👁 Vista previa</button>`);
      b.push(`<a class="mini principal" href="${esc(t.pdf)}" download>⬇ Descargar</a>`);
    }
    if (t.video) {
      b.push(`<button class="mini principal" data-accion="video" data-src="${esc(t.video)}" data-titulo="${esc(t.titulo)}">▶ Ver video</button>`);
      b.push(`<a class="mini" href="${esc(t.video)}" target="_blank" rel="noopener">↗ YouTube</a>`);
    }
    if (t.enlace) {
      b.push(`<a class="mini principal" href="${esc(t.enlace)}" target="_blank" rel="noopener">↗ ${esc(t.textoEnlace || "Abrir enlace")}</a>`);
    }
    return b.join("");
  }

  function tarjetaHTML(t) {
    const lomo = LOMOS[(t.unidad - 1) % LOMOS.length];
    const insignia = t.video
      ? `<span class="insignia video">▶ VIDEO</span>`
      : t.estado === "completada"
        ? `<span class="insignia ok">✓ COMPLETADA</span>`
        : `<span class="insignia prog">● EN PROGRESO</span>`;
    return `
    <article class="tarjeta aparece" style="--lomo:${lomo}">
      <div class="cab"><span class="id">${esc(t.id)}</span><span>${esc((t.tipo || "TAREA").toUpperCase())} · U-${ROMANOS[t.unidad] || t.unidad}</span>${insignia}</div>
      <h4>${esc(t.titulo)}</h4>
      <p class="desc">${esc(t.descripcion)}</p>
      <div class="etiquetas">${(t.etiquetas || []).map((e) => `<span class="etiqueta">#${esc(e)}</span>`).join("")}</div>
      <div class="pie">📅 ${esc(t.fecha)}<div class="acciones">${botonesTarea(t)}</div></div>
    </article>`;
  }

  // "5 tareas · 2 foros" según el contenido del grupo
  function resumenGrupo(items) {
    const c = {};
    items.forEach((t) => { const k = (t.tipo || "Trabajo").toLowerCase(); c[k] = (c[k] || 0) + 1; });
    return Object.entries(c).map(([k, n]) => `${n} ${k}${n > 1 ? "s" : ""}`).join(" · ");
  }

  function pintarTareas() {
    const cont = $("#lista-tareas");
    const lista = tareasFiltradas();
    $("#cuenta").textContent = `[ ${lista.length} DE ${TAREAS.length} TAREAS ]`;

    if (!lista.length) {
      cont.innerHTML = `
        <div class="vacio">
          <span class="grande">◌</span>
          Sin resultados para esta combinación de filtros.<br>
          Prueba con otra palabra o vuelve a <strong>Todas</strong>.
        </div>`;
      return;
    }
    // Agrupar por unidad respetando el orden numérico
    const unidades = [...new Set(lista.map((t) => t.unidad))].sort((a, b) => a - b);
    cont.innerHTML = unidades.map((u) => `
      <section class="grupo-unidad" aria-label="Unidad ${u}">
        <span class="romano" aria-hidden="true">${ROMANOS[u] || u}</span>
        <h3><span class="codigo">[ UNIDAD ${ROMANOS[u] || u} ]</span>
            ${resumenGrupo(lista.filter((t) => t.unidad === u))}</h3>
        <div class="rejilla">
          ${lista.filter((t) => t.unidad === u).map(tarjetaHTML).join("")}
        </div>
      </section>`).join("");
    animarAparicion();
  }

  /* ============================================================
     7. MODAL DE VISTA PREVIA (PDF y video de YouTube)
     ============================================================ */
  function iniciarModal() {
    const modal = $("#modal");
    const marco = $("#modal-marco");

    // Abre el modal desde cualquier botón con data-accion
    document.addEventListener("click", (e) => {
      const boton = e.target.closest("[data-accion]");
      if (!boton) return;
      const { accion, src, titulo } = boton.dataset;
      $("#modal-titulo").textContent = titulo;
      $("#modal-tipo").textContent = accion === "pdf" ? "[ DOCUMENTO PDF ]" : "[ VIDEO ]";
      // Para YouTube se convierte el enlace normal a formato embebido
      marco.src = accion === "video" ? aEmbed(src) : src;
      modal.classList.add("abierto");
      document.body.style.overflow = "hidden";
      $("#modal-cerrar").focus();
    });

    const cerrar = () => {
      modal.classList.remove("abierto");
      marco.src = "about:blank";           // detiene el video al cerrar
      document.body.style.overflow = "";
    };
    $("#modal-cerrar").addEventListener("click", cerrar);
    modal.addEventListener("click", (e) => { if (e.target === modal) cerrar(); });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modal.classList.contains("abierto")) cerrar();
    });
  }

  // Convierte https://www.youtube.com/watch?v=ID (o youtu.be/ID) a /embed/ID
  function aEmbed(url) {
    const id = (url.match(/(?:v=|youtu\.be\/|embed\/)([\w-]{6,})/) || [])[1];
    return id ? `https://www.youtube.com/embed/${id}` : url;
  }

  /* ============================================================
     8. ANIMACIÓN DE APARICIÓN AL HACER SCROLL
     ============================================================ */
  let observador;
  function animarAparicion() {
    if (!("IntersectionObserver" in window)) {
      $$(".aparece").forEach((el) => el.classList.add("visible"));
      return;
    }
    observador ??= new IntersectionObserver((entradas) => {
      entradas.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("visible");
          observador.unobserve(en.target);
        }
      });
    }, { threshold: 0.12 });
    $$(".aparece:not(.visible)").forEach((el) => observador.observe(el));
  }

  /* ============================================================
     ARRANQUE
     ============================================================ */
  document.addEventListener("DOMContentLoaded", () => {
    iniciarTema();
    iniciarMenu();
    pintarPerfil();
    pintarIndicadores();
    pintarChipsUnidad();
    pintarChipsTipo();
    iniciarFiltros();
    pintarTareas();
    iniciarModal();
    animarAparicion();
    // Título de la pestaña personalizado
    document.title = `Portafolio ${PERFIL.curso} — ${PERFIL.nombreCompleto}`;
  });
})();
