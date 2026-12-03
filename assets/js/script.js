/* Portafolio: idioma (inglés / español), tema claro u oscuro, menú, galería de capturas y entrada suave. */
(function () {
  "use strict";
  var raiz = document.documentElement;
  raiz.classList.add("js");

  // ---------------------------------------------------------------- idioma
  // El inglés es el texto que ya trae la página; aquí solo vive la traducción al español.
  var ES = {
    "skip": "Ir a mi trabajo",
    "nav.work": "Trabajo", "nav.more": "Más proyectos", "nav.skills": "Habilidades", "nav.about": "Sobre mí", "nav.contact": "Contacto",
    "hero.eyebrow": "Desarrollador backend y full-stack · Remoto",
    "hero.title": "Construyo sistemas de negocio completos.",
    "hero.lead": "Soy Esteban, desarrollador venezolano y trabajo en remoto. Diseño y entrego el sistema entero: modelo de datos, API, panel de administración, pagos, tiempo real y las pruebas que lo mantienen en pie.",
    "hero.cta": "Ver mi trabajo", "hero.contact": "Contactar", "hero.open": "Disponible para trabajo remoto",
    "facts.years.k": "Experiencia", "facts.years.v": "Más de 3 años construyendo sistemas web",
    "facts.remote.k": "Actualmente", "facts.remote.v": "En remoto para un cliente en Virginia, EE. UU.",
    "facts.stack.k": "Tecnologías base",
    "work.kicker": "Trabajo destacado", "work.title": "Dos sistemas que construí de punta a punta",
    "role": "Mi rol",
    "c1.tag": "Proyecto para cliente", "c1.where": "Virginia, EE. UU. · Remoto",
    "c1.title": "Plataforma de pedidos y despacho de concreto premezclado",
    "c1.intro": "Un mercado que conecta a quien necesita concreto con las plantas más cercanas, cobra el pedido, programa el despacho, sigue cada camión hasta la obra y calcula la ganancia de la plataforma en cada pedido.",
    "c1.role": "Backend, API y panel de administración.",
    "c1.p1": "API REST con JWT que atiende dos apps móviles: la de clientes y la de conductores.",
    "c1.p2": "Motor de precios: reglas de ganancia, cargos por planta, flete, impuestos y tarifa por tiempo de descarga.",
    "c1.p3": "Pagos con Stripe, cancelaciones y reembolsos, con facturas y notas de crédito en PDF validadas por QR.",
    "c1.p4": "Cola de despacho, programación de entregas y seguimiento del pedido en vivo por WebSockets.",
    "c1.p5": "Notificaciones push, por correo y en el panel, con tareas en segundo plano.",
    "c1.p6": "Panel de administración en inglés y español, con zonas de servicio dibujadas sobre Google Maps.",
    "c1.n1": "pruebas automáticas", "c1.n2": "apps móviles sobre una API", "c1.n3": "módulos",
    "c1.note": "Nombre del cliente reservado. Las capturas muestran datos de prueba.",
    "c1.s1": "Pedidos", "c1.s2": "Tablero", "c1.s3": "Plantas", "c1.s4": "Modo oscuro",
    "c2.tag": "Producto propio", "c2.where": "SaaS · Venezuela · Pre-lanzamiento",
    "c2.title": "NegoActivo: punto de venta en la nube para bodegas",
    "c2.intro": "Un punto de venta que se alquila por mes a bodegas de Venezuela, donde los precios están en dólares, el cliente paga en bolívares a la tasa del día y el internet se cae en plena venta.",
    "c2.role": "Producto, lógica de negocio, código y pruebas.",
    "c2.p1": "Varios negocios en una sola plataforma: cada bodega ve solo lo suyo, con roles de dueño, encargado y cajero.",
    "c2.p2": "La caja sigue vendiendo sin internet y sube las ventas cuando vuelve la conexión.",
    "c2.p3": "Dos monedas con la tasa oficial del día, IVA e IGTF.",
    "c2.p4": "Venta por peso o por monto, y combos que descuentan el inventario de lo que llevan dentro.",
    "c2.p5": "Turnos de caja con cierre y diferencias, devoluciones, anulaciones y fiado por cliente.",
    "c2.p6": "Planes de suscripción, respaldos automáticos e importación y exportación en Excel.",
    "c2.n1": "pruebas automáticas", "c2.n2": "ventas en un mes simulado, sin descuadres", "c2.n3": "unidades de medida",
    "c2.s1": "Caja", "c2.s2": "Tablero del dueño",
    "more.kicker": "Más proyectos", "more.title": "Trabajo anterior",
    "visit": "Ver sitio",
    "m1.kind": "Trabajo · Universidad Nacional Experimental del Magisterio (UNEM)",
    "m1.title": "Preinscripción nacional de docentes",
    "m1.text": "Sitio público con el que docentes de toda Venezuela se preinscriben en un programa nacional de formación, con registros masivos.",
    "m2.kind": "Trabajo · UNEM", "m2.title": "Intranet universitaria",
    "m2.text": "Plataforma interna que centraliza procesos administrativos y de recursos humanos. Es un sistema interno, por eso no tiene demo pública.",
    "m3.kind": "Proyecto personal", "m3.title": "Gestión de taller de reparaciones",
    "m3.text": "Lleva el control de los clientes y de los equipos que dejan en reparación, desde que entran hasta que se entregan.",
    "m4.kind": "Proyecto personal", "m4.title": "Página de una hamburguesería",
    "m4.text": "Página de presentación adaptable para un negocio de comida rápida, hecha sin frameworks.",
    "skills.kicker": "Habilidades", "skills.title": "Con qué trabajo",
    "skills.backend": "Backend", "skills.data": "Datos", "skills.modeling": "Modelado de datos",
    "skills.async": "Segundo plano y tiempo real", "skills.integrations": "Integraciones", "skills.quality": "Calidad y entrega",
    "about.kicker": "Sobre mí", "about.title": "Cómo trabajo",
    "about.p1": "Soy licenciado en Informática y llevo más de tres años construyendo sistemas para educación, logística y comercio.",
    "about.p2": "Me gusta hacerme cargo del problema completo: entender cómo opera de verdad el negocio, modelar los datos con cuidado y escribir pruebas para las reglas que cuestan dinero cuando fallan: precios, pagos, inventario y caja.",
    "about.ai": "No soy diseñador: para la interfaz adapto plantillas y me apoyo en la IA para afinar los estilos y programar más rápido. Las reglas del negocio son lo mío: las defino, reviso cada cambio y lo respaldo con pruebas automáticas.",
    "skills.ai": "Desarrollo asistido por IA",
    "about.p3": "Trabajo en hora de Venezuela (UTC−4), que coincide con la jornada de la costa este de Estados Unidos.",
    "contact.kicker": "Contacto", "contact.title": "¿Tienes un sistema por construir o un equipo al que sumarme?",
    "contact.lead": "El correo es la forma más rápida de contactarme.",
    "foot.top": "Volver arriba"
  };
  var TITULOS = {
    en: "Esteban Alayón · Backend & Full-stack Developer",
    es: "Esteban Alayón · Desarrollador backend y full-stack"
  };
  var conTexto = [].slice.call(document.querySelectorAll("[data-i18n]"));
  conTexto.forEach(function (el) { el.dataset.en = el.textContent; });
  var botonIdioma = document.getElementById("lang");

  function ponerIdioma(idioma) {
    conTexto.forEach(function (el) {
      var texto = idioma === "es" ? ES[el.dataset.i18n] : el.dataset.en;
      if (texto) el.textContent = texto;
    });
    raiz.lang = idioma;
    document.title = TITULOS[idioma];
    // El botón ofrece el OTRO idioma.
    botonIdioma.textContent = idioma === "es" ? "EN" : "ES";
    botonIdioma.setAttribute("aria-label", idioma === "es" ? "Switch to English" : "Cambiar a español");
    try { localStorage.setItem("lang", idioma); } catch (e) { /* sin almacenamiento: se queda para esta visita */ }
  }
  var guardado = null;
  try { guardado = localStorage.getItem("lang"); } catch (e) { /* igual */ }
  ponerIdioma(guardado || ((navigator.language || "en").toLowerCase().indexOf("es") === 0 ? "es" : "en"));
  botonIdioma.addEventListener("click", function () { ponerIdioma(raiz.lang === "es" ? "en" : "es"); });

  // ---------------------------------------------------------------- tema
  document.getElementById("theme").addEventListener("click", function () {
    var oscuro = raiz.classList.toggle("dark");
    try { localStorage.setItem("theme", oscuro ? "dark" : "light"); } catch (e) { /* igual */ }
  });

  // ---------------------------------------------------------------- menú del teléfono
  var menu = document.getElementById("menu"), nav = document.getElementById("nav");
  function cerrarMenu() { nav.classList.remove("open"); menu.setAttribute("aria-expanded", "false"); }
  menu.addEventListener("click", function () {
    var abierto = nav.classList.toggle("open");
    menu.setAttribute("aria-expanded", String(abierto));
  });
  nav.addEventListener("click", function (e) { if (e.target.tagName === "A") cerrarMenu(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") cerrarMenu(); });

  // ---------------------------------------------------------------- galería de capturas de cada caso
  [].forEach.call(document.querySelectorAll("[data-shots]"), function (galeria) {
    var principal = galeria.querySelector("[data-main]");
    galeria.addEventListener("click", function (e) {
      var boton = e.target.closest("button[data-src]");
      if (!boton || boton.classList.contains("on")) return;
      [].forEach.call(galeria.querySelectorAll("button"), function (b) { b.classList.toggle("on", b === boton); });
      principal.classList.add("swap");
      var nueva = new Image();
      nueva.onload = function () {
        principal.src = boton.dataset.src;
        principal.alt = boton.dataset.alt || "";
        principal.classList.remove("swap");
      };
      nueva.src = boton.dataset.src;
    });
  });

  // ---------------------------------------------------------------- sección activa en el menú y entrada suave
  var enlaces = [].slice.call(nav.querySelectorAll("a"));
  if ("IntersectionObserver" in window) {
    var secciones = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (!entrada.isIntersecting) return;
        enlaces.forEach(function (a) { a.classList.toggle("on", a.getAttribute("href") === "#" + entrada.target.id); });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    [].forEach.call(document.querySelectorAll("main section[id]"), function (s) { secciones.observe(s); });

    var aparecer = new IntersectionObserver(function (entradas) {
      entradas.forEach(function (entrada) {
        if (entrada.isIntersecting) { entrada.target.classList.add("in"); aparecer.unobserve(entrada.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px" });
    [].forEach.call(document.querySelectorAll(".case, .card, .skills > div, .about-text, .contact .wrap"), function (el) {
      el.classList.add("reveal");
      aparecer.observe(el);
    });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
