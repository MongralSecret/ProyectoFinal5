console.log("TechWorld cargado ✅");

/*CATÁLOGO DE PRODUCTOS (datos centralizados) */

const CATALOGO = [
  { cod:"P001", nombre:"Audifonos gamer",     cat:"Accesorios",    beneficio:"Portabilidad y potencia",       precio:98.30 },  
  { cod:"T001", nombre:"Laptop Core i7",      cat:"Laptops",       beneficio:"Portabilidad y potencia",       precio:2700 },
  { cod:"T002", nombre:"Memoria RAM 16GB",    cat:"Memorias",      beneficio:"Multitarea fluida",             precio: 654 },
  { cod:"T003", nombre:"PC Gamer RTX 4060",   cat:"PCs Gamers",    beneficio:"Gráficos ultra rápidos",        precio:3490 },
  { cod:"T004", nombre:'Monitor 27" 4K',      cat:"Accesorios",    beneficio:"Alta resolución visual",        precio:1207 },
  { cod:"T005", nombre:"Teclado Mecánico",    cat:"Periféricos",   beneficio:"Durabilidad y precisión",       precio: 280 },
  { cod:"T006", nombre:"Disco SSD 1TB",       cat:"Almacenamiento",beneficio:"Carga de programas en segundos",precio: 600 },
  { cod:"T007", nombre:"Mouse Gamer RGB",     cat:"Periféricos",   beneficio:"Control exacto en juegos",      precio: 409 },
  { cod:"T008", nombre:"Laptop Ryzen 9",      cat:"Laptops",       beneficio:"Ideal para renderizado e IA",   precio:8500 },
  { cod:"T009", nombre:"Tarjeta Madre Z790",  cat:"Hardware",      beneficio:"Base sólida para tu PC",        precio:2491 },
  { cod:"T010", nombre:"Case con Ventilación",cat:"Gabinete",      beneficio:"Mantiene tu equipo frío",       precio: 324 },
];

/* MÓDULO: HELPERS DE ALMACENAMIENTO */

/** Guarda cualquier valor en localStorage como JSON */
function lsSet(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
}

/** Lee un valor de localStorage; devuelve fallback si no existe */
function lsGet(key, fallback = null) {
  try {
    const item = localStorage.getItem(key);
    return item !== null ? JSON.parse(item) : fallback;
  } catch (e) { return fallback; }
}

/* MÓDULO: HELPER DE SPINNER EN BOTONES
   Pone (o quita) un estado de "cargando" visual sobre cualquier botón:
   deshabilita el botón, le inserta un spinner giratorio y cambia su texto.
   Al terminar, restaura el contenido original del botón. */
function setBotonCargando(boton, cargando, textoCargando = "Procesando...") {
  if (!boton) return;

  if (cargando) {
    // Guarda el contenido original solo la primera vez
    if (boton.dataset.textoOriginal === undefined) {
      boton.dataset.textoOriginal = boton.innerHTML;
    }
    boton.classList.add("btn-cargando");
    boton.disabled = true;
    boton.innerHTML = `<span class="btn-spinner"></span>${textoCargando}`;
  } else {
    boton.classList.remove("btn-cargando");
    boton.disabled = false;
    if (boton.dataset.textoOriginal !== undefined) {
      boton.innerHTML = boton.dataset.textoOriginal;
      delete boton.dataset.textoOriginal;
    }
  }
}

/* MÓDULO: ALERTA PERSONALIZADA TechWorld
   Crea (una sola vez) un modal con el mismo estilo visual del sitio
   (fondo oscuro, acentos dorados) y lo reutiliza para mostrar mensajes,
   en vez de depender del alert() nativo del navegador o de un CDN externo. */
function mostrarAlertaTechWorld({ icono = "✅", titulo = "Listo", mensaje = "" } = {}) {
  let modal = document.getElementById("twAlertaModal");

  if (!modal) {
    modal = document.createElement("div");
    modal.id = "twAlertaModal";
    modal.className = "modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.innerHTML = `
      <div class="contenido-modal tw-alerta-contenido">
        <div class="modal-header">
          <h3><span id="twAlertaIcono"></span><span id="twAlertaTitulo"></span></h3>
          <button class="btn-cerrar-modal" id="twAlertaCerrar" aria-label="Cerrar">✕</button>
        </div>
        <div class="tw-alerta-cuerpo">
          <p id="twAlertaMensaje"></p>
          <button class="btn" id="twAlertaAceptar">Aceptar</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    modal.addEventListener("click", e => { if (e.target === modal) cerrarAlertaTechWorld(); });
    document.getElementById("twAlertaCerrar").addEventListener("click", cerrarAlertaTechWorld);
    document.getElementById("twAlertaAceptar").addEventListener("click", cerrarAlertaTechWorld);
  }

  document.getElementById("twAlertaIcono").textContent = icono + " ";
  document.getElementById("twAlertaTitulo").textContent = titulo;
  document.getElementById("twAlertaMensaje").textContent = mensaje;

  modal.classList.add("abierto");
}

function cerrarAlertaTechWorld() {
  const modal = document.getElementById("twAlertaModal");
  if (modal) modal.classList.remove("abierto");
}

/* MÓDULO: NOTIFICACIÓN BANNER SUPERIOR */
function cerrarNotificacion() {
  const n = document.getElementById("notificacion");
  if (n) n.style.display = "none";
}

/* MÓDULO: VIDEO TOGGLE
   Al hacer clic en el logo de main.html aparece/desaparece el video.
   Al hacer clic en el ✕ interior también se cierra. */
function initVideoLogo() {
  const logoBtn  = document.getElementById("logoVideoBtn");
  const videoWrap = document.getElementById("videoWrap");
  const video    = document.getElementById("miVideo");
  const cerrarBtn = document.getElementById("videoCerrarBtn");

  if (!logoBtn || !videoWrap || !video) return;

  function abrirVideo() {
    videoWrap.classList.add("abierto");
    video.play().catch(() => {}); // .catch por políticas de autoplay en algunos navegadores
    console.log("Video: abierto y reproduciendo");
  }

  function cerrarVideo() {
    videoWrap.classList.remove("abierto");
    video.pause();
    video.currentTime = 0;
    console.log("Video: cerrado");
  }

  logoBtn.addEventListener("click", function (e) {
    e.preventDefault();
    if (videoWrap.classList.contains("abierto")) {
      cerrarVideo();
    } else {
      abrirVideo();
    }
  });

  if (cerrarBtn) {
    cerrarBtn.addEventListener("click", cerrarVideo);
  }

  console.log("Módulo: video logo inicializado");
}

/*MÓDULO: NAVBAR HAMBURGER (mobile) */
function initNavbar() {
  const hamburger = document.getElementById("hamburgerBtn");
  const navLinks  = document.getElementById("navLinks");

  if (!hamburger || !navLinks) return;

  hamburger.addEventListener("click", function () {
    const estaAbierto = navLinks.classList.toggle("abierto");
    hamburger.classList.toggle("activo", estaAbierto);
    hamburger.setAttribute("aria-expanded", estaAbierto);
  });

  // Cerrar menú al hacer clic en un enlace
  navLinks.querySelectorAll(".nav-link").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("abierto");
      hamburger.classList.remove("activo");
      hamburger.setAttribute("aria-expanded", "false");
    });
  });

  console.log("Módulo: navbar hamburger inicializado");
}

/* MÓDULO: AUTENTICACIÓN (Login / Registro)
   Guarda usuarios en localStorage["tw_usuarios"].
   Guarda sesión activa en localStorage["tw_sesion"].*/
function initAuth() {
    
  /* ---- Refs DOM ---- */
  const tabLogin    = document.getElementById("tabLogin");
  const tabRegistro = document.getElementById("tabRegistro");
  const panelLogin  = document.getElementById("panelLogin");
  const panelReg    = document.getElementById("panelRegistro");
  const switchToReg = document.getElementById("switchToReg");
  const switchToLog = document.getElementById("switchToLogin");

  if (!tabLogin || !tabRegistro) return;

  function mostrarPanel(cual) {
    const esLogin = cual === "login";
    panelLogin.style.display  = esLogin ? "flex"  : "none";
    panelReg.style.display    = esLogin ? "none"  : "flex";
    tabLogin.classList.toggle("tab-activo",    esLogin);
    tabRegistro.classList.toggle("tab-activo", !esLogin);
  }

  tabLogin.addEventListener("click",    () => mostrarPanel("login"));
  tabRegistro.addEventListener("click", () => mostrarPanel("registro"));
  if (switchToReg) switchToReg.addEventListener("click", () => mostrarPanel("registro"));
  if (switchToLog) switchToLog.addEventListener("click", () => mostrarPanel("login"));

  document.querySelectorAll(".btn-toggle-pwd").forEach(btn => {
    btn.addEventListener("click", () => {
      const input = document.getElementById(btn.dataset.target);
      if (!input) return;
      input.type = input.type === "password" ? "text" : "password";
      btn.textContent = input.type === "password" ? "👁" : "🙈";
    });
  });

  const btnLogin = document.getElementById("btnConfirmarLogin");
  if (btnLogin) {
    btnLogin.addEventListener("click", () => {
      const usuario = document.getElementById("loginUsuario").value.trim();
      const clave   = document.getElementById("loginClave").value;

      if (!usuario || !clave) {
        Swal.fire({ icon:"warning", title:"Campos vacíos", text:"Completa usuario y contraseña.", confirmButtonColor:"royalblue" });
        return;
      }

      const usuarios = lsGet("tw_usuarios", []);
      const encontrado = usuarios.find(u => u.usuario === usuario && u.clave === clave);

      if (encontrado) {
        // Guardar sesión activa
        lsSet("tw_sesion", { usuario: encontrado.usuario, nombre: encontrado.nombre, correo: encontrado.correo });
        Swal.fire({
          icon:"success", title:"¡Bienvenido!",
          text:`Hola, ${encontrado.nombre}. Acceso concedido.`,
          confirmButtonColor:"royalblue",
          timer: 2000, showConfirmButton: false
        }).then(() => actualizarVistaPerfil());
        console.log(`Login exitoso: ${usuario}`);
      } else {
        Swal.fire({ icon:"error", title:"Credenciales incorrectas", text:"Usuario o contraseña incorrectos.", confirmButtonColor:"midnightblue" });
        console.log(`Login fallido: ${usuario}`);
      }
    });
  }

  /* REGISTRO*/
  const btnReg = document.getElementById("btnConfirmarRegistro");
  if (btnReg) {
    btnReg.addEventListener("click", () => {
      const nombre    = document.getElementById("regNombre").value.trim();
      const usuario   = document.getElementById("regUsuario").value.trim();
      const correo    = document.getElementById("regCorreo").value.trim();
      const clave     = document.getElementById("regClave").value;
      const claveConf = document.getElementById("regClaveConfirm").value;
      const telefono  = document.getElementById("regTelefono").value.trim();
      const direccion = document.getElementById("regDireccion").value.trim();

      // Validaciones en cadena
      if (!nombre || !usuario || !correo || !clave || !claveConf) {
        Swal.fire({ icon:"warning", title:"Campos obligatorios", text:"Completa todos los campos marcados con *.", confirmButtonColor:"royalblue" });
        return;
      }
      if (usuario.includes(" ")) {
        Swal.fire({ icon:"warning", title:"Usuario inválido", text:"El nombre de usuario no puede tener espacios.", confirmButtonColor:"royalblue" });
        return;
      }
      if (!/\S+@\S+\.\S+/.test(correo)) {
        Swal.fire({ icon:"warning", title:"Correo inválido", text:"Ingresa un correo electrónico válido.", confirmButtonColor:"royalblue" });
        return;
      }
      if (clave.length < 6) {
        Swal.fire({ icon:"warning", title:"Contraseña muy corta", text:"La contraseña debe tener mínimo 6 caracteres.", confirmButtonColor:"royalblue" });
        return;
      }
      if (clave !== claveConf) {
        Swal.fire({ icon:"warning", title:"Contraseñas no coinciden", text:"Verifica que ambas contraseñas sean iguales.", confirmButtonColor:"royalblue" });
        return;
      }

      const usuarios = lsGet("tw_usuarios", []);

      // Verificar que el usuario no exista ya
      if (usuarios.find(u => u.usuario === usuario)) {
        Swal.fire({ icon:"error", title:"Usuario ya existe", text:`El usuario "${usuario}" ya está registrado.`, confirmButtonColor:"midnightblue" });
        return;
      }

      // Guardar nuevo usuario
      const nuevoUsuario = { nombre, usuario, correo, clave, telefono, direccion, fechaRegistro: new Date().toLocaleDateString() };
      usuarios.push(nuevoUsuario);
      lsSet("tw_usuarios", usuarios);

      // Iniciar sesión automáticamente
      lsSet("tw_sesion", { usuario, nombre, correo });

      console.log(`Registro exitoso: ${usuario}`, nuevoUsuario);

      Swal.fire({
        icon:"success",
        title:"¡Cuenta creada!",
        html:`<b>${nombre}</b>, tu cuenta ha sido creada exitosamente.<br>¡Bienvenido a TechWorld! 🚀`,
        confirmButtonColor:"royalblue"
      }).then(() => actualizarVistaPerfil());
    });
  }

  /* CERRAR SESIÓN (botón en perfil) — con spinner de carga */
  const btnCerrarSesion = document.getElementById("btnCerrarSesionPerfil");
  if (btnCerrarSesion) {
    btnCerrarSesion.addEventListener("click", () => {
      if (btnCerrarSesion.classList.contains("btn-cargando")) return;
      setBotonCargando(btnCerrarSesion, true, "Cerrando sesión...");

      setTimeout(function() {
        try {
          localStorage.removeItem("tw_sesion");
          Swal.fire({ icon:"info", title:"Sesión cerrada", text:"Hasta pronto.", timer:1500, showConfirmButton:false })
            .then(() => actualizarVistaPerfil());
          console.log("Sesión cerrada");
        } catch (err) {
          console.error("Error al cerrar sesión:", err);
        } finally {
          setBotonCargando(btnCerrarSesion, false);
        }
      }, 600);
    });
  }

  console.log("Módulo: auth inicializado");
}

/* Actualiza la vista según si hay sesión o no*/
function actualizarVistaPerfil() {
  const sesion = lsGet("tw_sesion");

  /* Navbar: mostrar nombre si hay sesión*/
  const navCuentaLink = document.getElementById("navCuentaLink");
  const nombreNavSpan = document.getElementById("nombreUsuarioNav");
  if (nombreNavSpan) {
    nombreNavSpan.textContent = sesion ? `👤 ${sesion.usuario}` : "Mi Cuenta";
  }
  if (navCuentaLink) {
    navCuentaLink.href = "login.html";
  }

  /*  Tarjeta Mi Cuenta en main.html  */
  const cardLabel = document.getElementById("cardCuentaLabel");
  if (cardLabel && sesion) cardLabel.textContent = `👤 ${sesion.usuario}`;

  /* En login.html: alternar entre formulario y perfil */
  const perfilDiv    = document.getElementById("perfilUsuario");
  const loginFormDiv = document.getElementById("loginFormContainer");

  if (!perfilDiv || !loginFormDiv) return;

  if (sesion) {
    perfilDiv.style.display    = "flex";
    loginFormDiv.style.display = "none";

    document.getElementById("perfilNombre").textContent = sesion.nombre || sesion.usuario;
    const emailEl = document.getElementById("perfilEmail");
    if (emailEl) emailEl.textContent = sesion.correo || "";

    const datosEl = document.getElementById("perfilDatosCompletos");
    if (datosEl) {
      const usuarios = lsGet("tw_usuarios", []);
      const u = usuarios.find(u => u.usuario === sesion.usuario);
      if (u) {
        datosEl.innerHTML = `
          <p>📧 ${u.correo}</p>
          ${u.telefono  ? `<p>📞 ${u.telefono}</p>` : ""}
          ${u.direccion ? `<p>📍 ${u.direccion}</p>` : ""}
          <p>📅 Desde: ${u.fechaRegistro}</p>
        `;
      }
    }
  } else {
    perfilDiv.style.display    = "none";
    loginFormDiv.style.display = "flex";
  }
}

/* MÓDULO: PÁGINA COMPRAS */
function initCompras() {
  const comprasNoAuth = document.getElementById("comprasNoAuth");
  const comprasAuth   = document.getElementById("comprasAuth");
  if (!comprasNoAuth || !comprasAuth) return; // No es la página de compras

  const sesion = lsGet("tw_sesion");

  if (sesion) {
    // Usuario autenticado: mostrar panel de compras
    comprasAuth.style.display = "block";

    // Mostrar nombre del usuario
    const nombreEl = document.getElementById("comprasNombreUsuario");
    if (nombreEl) nombreEl.textContent = sesion.nombre || sesion.usuario;

    // Renderizar carrito en la página de compras
    renderizarCarritoCompras();

    // Cargar historial de pedidos
    renderizarHistorial();

    // Manejar envío del formulario de checkout — con spinner en el botón de pago
    const formCheckout = document.getElementById("formCheckout");
    if (formCheckout) {
      formCheckout.addEventListener("submit", function(e) {
        e.preventDefault();

        const btnPagar = document.getElementById("btnConfirmarCompra");
        if (btnPagar && btnPagar.classList.contains("btn-cargando")) return;
        setBotonCargando(btnPagar, true, "Procesando pago...");

        setTimeout(function() {
          try {
            confirmarPedido(sesion);
          } catch (err) {
            console.error("Error al confirmar el pedido:", err);
          } finally {
            setBotonCargando(btnPagar, false);
          }
        }, 900);
      });
    }

    // Mostrar/ocultar panel de tarjeta según método de pago
    document.querySelectorAll("input[name='metodoPago']").forEach(radio => {
      radio.addEventListener("change", function() {
        const panel = document.getElementById("panelTarjeta");
        if (panel) panel.style.display = this.value === "Tarjeta" ? "block" : "none";
      });
    });

  } else {
    // No autenticado
    comprasNoAuth.style.display = "block";
  }

  console.log("Módulo: compras inicializado");
}

function renderizarCarritoCompras() {
  const lista   = document.getElementById("comprasListaCarrito");
  const totalEl = document.getElementById("comprasTotalCarrito");
  const chkSub  = document.getElementById("chkSubtotal");
  const chkTotal= document.getElementById("chkTotal");
  const ENVIO   = 15;

  const carrito = lsGet("tw_carrito", []);

  if (!lista) return;

  if (carrito.length === 0) {
    lista.innerHTML = '<p class="carrito-vacio-msg">Tu carrito está vacío.</p>';
  } else {
    lista.innerHTML = carrito.map((item, idx) => `
      <div class="carrito-item-row">
        <span class="carrito-item-nombre">${item.nombre}</span>
        <span class="carrito-item-precio">S/${item.precio.toFixed(2)}</span>
        <button class="btn-quitar-item" onclick="quitarItemCompras(${idx})" title="Quitar">✕</button>
      </div>
    `).join("");
  }

  const subtotal = carrito.reduce((s, i) => s + i.precio, 0);
  const total    = subtotal + (carrito.length > 0 ? ENVIO : 0);

  if (totalEl)  totalEl.textContent  = "S/ " + subtotal.toFixed(2);
  if (chkSub)   chkSub.textContent   = subtotal.toFixed(2);
  if (chkTotal) chkTotal.textContent = total.toFixed(2);
}

window.quitarItemCompras = function(idx) {
  const carrito = lsGet("tw_carrito", []);
  carrito.splice(idx, 1);
  lsSet("tw_carrito", carrito);
  renderizarCarritoCompras();
};

function renderizarHistorial() {
  const contenedor = document.getElementById("historialPedidos");
  if (!contenedor) return;

  const pedidos = lsGet("tw_pedidos", []);
  const sesion  = lsGet("tw_sesion");
  const misPedidos = pedidos.filter(p => p.usuario === sesion?.usuario);

  if (misPedidos.length === 0) {
    contenedor.innerHTML = '<p class="carrito-vacio-msg">Aún no tienes pedidos registrados.</p>';
  } else {
    contenedor.innerHTML = misPedidos.map((p, i) => `
      <div class="carrito-item-row" style="flex-direction:column;align-items:flex-start;gap:.3rem">
        <strong style="color:goldenrod">Pedido #${i + 1} — ${p.fecha}</strong>
        <span>Total: S/${parseFloat(p.total).toFixed(2)} | ${p.metodo}</span>
        <span style="color:#aaa;font-size:.82rem">📍 ${p.direccion}</span>
        <span class="badge-estado ${p.estado === 'Confirmado' ? 'badge-ok' : 'badge-pend'}">${p.estado}</span>
      </div>
    `).join("");
  }
}

function confirmarPedido(sesion) {
  const carrito = lsGet("tw_carrito", []);
  if (carrito.length === 0) {
    mostrarAlertaTechWorld({
      icono: "⚠️",
      titulo: "Carrito vacío",
      mensaje: "Agrega productos antes de confirmar."
    });
    return;
  }

  const nombre    = document.getElementById("chkNombre")?.value.trim();
  const telefono  = document.getElementById("chkTelefono")?.value.trim();
  const direccion = document.getElementById("chkDireccion")?.value.trim();
  const distrito  = document.getElementById("chkDistrito")?.value.trim();

  if (!nombre || !telefono || !direccion || !distrito) {
    mostrarAlertaTechWorld({
      icono: "⚠️",
      titulo: "Datos incompletos",
      mensaje: "Completa los campos obligatorios."
    });
    return;
  }

  const metodo   = document.querySelector("input[name='metodoPago']:checked")?.value || "Tarjeta";
  const subtotal = carrito.reduce((s, i) => s + i.precio, 0);
  const total    = subtotal + 15;

  const pedido = {
    usuario:   sesion.usuario,
    nombre,
    telefono,
    direccion: `${direccion}, ${distrito}`,
    metodo,
    total,
    fecha:     new Date().toLocaleDateString("es-PE"),
    estado:    "Confirmado"
  };

  const pedidos = lsGet("tw_pedidos", []);
  pedidos.push(pedido);
  lsSet("tw_pedidos", pedidos);
  lsSet("tw_carrito", []);

  mostrarAlertaTechWorld({
    icono: "🚀",
    titulo: "¡Pedido confirmado!",
    mensaje: `Total: S/${total.toFixed(2)}. Te contactaremos pronto.`
  });

  renderizarCarritoCompras();
  renderizarHistorial();
}

/* =============================================================================
   MÓDULO 5 · ACORDEÓN
   ============================================================================= */

function initAcordeon() {
  var headers = document.querySelectorAll(".acordeon-header");
  if (!headers.length) return;

  headers.forEach(function(header) {
    header.addEventListener("click", function() {
      var item   = header.parentElement;
      var estaba = item.classList.contains("abierto");

      document.querySelectorAll(".acordeon-item").forEach(function(i) {
        i.classList.remove("abierto");
      });

      if (!estaba) {
        item.classList.add("abierto");
        setTimeout(function() {
          item.scrollIntoView({ behavior: "smooth", block: "nearest" });
        }, 80);
      }
    });
  });

  // Abrir por hash URL
  var hash = window.location.hash;
  if (hash) {
    var target = document.querySelector(hash);
    if (target && target.classList.contains("acordeon-item")) {
      setTimeout(function() { target.classList.add("abierto"); }, 300);
    }
  }
}

function guardarMensaje(event) {

    if (event) event.preventDefault();

    const formulario = document.getElementById("formContacto");
    if (!formulario) return;

    // Si falta un campo obligatorio (Nombre o Correo), el navegador muestra
    // su propio aviso nativo y no continúa con el envío.
    if (!formulario.checkValidity()) {
        formulario.reportValidity();
        return;
    }

    const spinner = document.getElementById("cargandoSpinner");
    if (spinner) spinner.style.display = "block";

    console.log("LOG [Proceso]: Iniciando carga de datos");

    setTimeout(function() {
        try {
            console.log("LOG [Proceso]: Datos guardados con éxito");

            formulario.reset();

            mostrarAlertaTechWorld({
                icono: "📨",
                titulo: "¡Listo!",
                mensaje: "Solicitud enviada correctamente"
            });
        } catch (err) {
            console.error("Error al enviar el mensaje:", err);
        } finally {
            if (spinner) spinner.style.display = "none";
        }
    }, 2000);
}


/*MÓDULO: CARRITO (compartido entre páginas via localStorage) */
function initCarrito() {
  /* Carga el carrito guardado */
  let carrito = lsGet("tw_carrito", []);

  /* Renderizado del carrito flotante (modal)  */
  function renderModalCarrito() {
    const lista    = document.getElementById("listaCarrito");
    const totalEl  = document.getElementById("totalCarrito");
    const badgeEl  = document.getElementById("carritoBadge");

    if (!lista) return;

    lista.innerHTML = "";

    if (carrito.length === 0) {
      lista.innerHTML = '<p class="carrito-vacio-msg">Tu carrito está vacío 🛒</p>';
    } else {
      carrito.forEach((item, idx) => {
        const row = document.createElement("div");
        row.className = "carrito-item-row";
        row.innerHTML = `
          <span class="carrito-item-nombre">${item.nombre}</span>
          <span class="carrito-item-precio">S/${item.precio.toFixed(2)}</span>
          <button class="btn-quitar-item" data-idx="${idx}" title="Quitar">✕</button>
        `;
        lista.appendChild(row);
      });

      // Delegación de eventos para los botones "quitar"
      lista.addEventListener("click", function(e) {
        const btn = e.target.closest(".btn-quitar-item");
        if (btn) {
          const idx = Number(btn.dataset.idx);
          carrito.splice(idx, 1);
          lsSet("tw_carrito", carrito);
          renderModalCarrito();
          renderCarritoLateral();
          console.log("Carrito: item eliminado");
        }
      }, { once: true }); // once:true porque se re-renderea completo cada vez
    }

    const total = carrito.reduce((s, i) => s + i.precio, 0);
    if (totalEl) totalEl.textContent = total.toFixed(2);
    if (badgeEl) badgeEl.textContent = carrito.length;
  }

  /* ---- Renderizado del carrito lateral (productos.html) ---- */
  function renderCarritoLateral() {
    const lista   = document.getElementById("listaCarritoLateral");
    const totalEl = document.getElementById("totalLateral");
    const badgeEl = document.getElementById("carritoBadge");

    if (!lista) return;

    lista.innerHTML = "";

    if (carrito.length === 0) {
      const li = document.createElement("li");
      li.className = "carrito-vacio";
      li.textContent = "Aún no agregaste productos.";
      lista.appendChild(li);
    } else {
      carrito.forEach((item, idx) => {
        const li = document.createElement("li");
        li.className = "carrito-item-lateral";
        li.innerHTML = `
          <span style="flex:1;font-size:.82rem">${item.nombre}</span>
          <span style="color:goldenrod;font-weight:600;white-space:nowrap">S/${item.precio.toFixed(2)}</span>
          <button class="btn-quitar-item" data-idx="${idx}" title="Quitar" style="background:none;border:none;color:slategray;cursor:pointer;font-size:.9rem">✕</button>
        `;
        lista.appendChild(li);
      });

      lista.querySelectorAll(".btn-quitar-item").forEach(btn => {
        btn.addEventListener("click", () => {
          carrito.splice(Number(btn.dataset.idx), 1);
          lsSet("tw_carrito", carrito);
          renderCarritoLateral();
          renderModalCarrito();
          console.log("Carrito lateral: item eliminado");
        });
      });
    }

    const total = carrito.reduce((s, i) => s + i.precio, 0);
    if (totalEl) totalEl.textContent = total.toFixed(2);
    if (badgeEl) badgeEl.textContent = carrito.length;
  }

  /* ---- Función global: agregar producto al carrito — con spinner en el botón ---- */
  window.agregarAlCarrito = function(nombre, precio, boton) {
    // Evita doble clic mientras ya está cargando
    if (boton && boton.classList.contains("btn-cargando")) return;

    setBotonCargando(boton, true, "Agregando...");

    setTimeout(function() {
      try {
        carrito = lsGet("tw_carrito", []);
        carrito.push({ nombre, precio });
        lsSet("tw_carrito", carrito);
        renderModalCarrito();
        renderCarritoLateral();

        Swal.fire({
          icon:"success",
          title:"Agregado 🛒",
          text:`${nombre} fue agregado al carrito.`,
          timer:1300,
          showConfirmButton:false,
          position:"top-end",
          toast:true
        });
        console.log(`Carrito: agregado "${nombre}" S/${precio}`);
      } catch (err) {
        console.error("Error al agregar al carrito:", err);
      } finally {
        // Pase lo que pase (incluso un error), el botón se restaura.
        setBotonCargando(boton, false);
      }
    }, 600);
  };

  /* ---- Botón abrir carrito (navbar) ---- */
  const btnCarrito = document.getElementById("btnCarrito");
  const modal      = document.getElementById("modalCarrito");
  const btnCerrar  = document.getElementById("btnCerrarCarrito");

  if (btnCarrito && modal) {
    btnCarrito.addEventListener("click", () => {
      carrito = lsGet("tw_carrito", []);
      renderModalCarrito();
      modal.classList.add("abierto");
    });
  }
  if (btnCerrar && modal) {
    btnCerrar.addEventListener("click", () => modal.classList.remove("abierto"));
  }
  if (modal) {
    modal.addEventListener("click", e => { if (e.target === modal) modal.classList.remove("abierto"); });
  }

  /* ---- Botón vaciar carrito lateral ---- */
  const btnVaciar = document.getElementById("btnVaciarCarrito");
  if (btnVaciar) {
    btnVaciar.addEventListener("click", () => {
      carrito = [];
      lsSet("tw_carrito", carrito);
      renderCarritoLateral();
      renderModalCarrito();
      console.log("Carrito: vaciado");
    });
  }

  /* ---- Render inicial ---- */
  renderModalCarrito();
  renderCarritoLateral();

  console.log("Módulo: carrito inicializado");
}

/*MÓDULO: TABLA DE PRODUCTOS (solo en productos.html) */
function initTablaProductos() {
  const cuerpo = document.getElementById("cuerpoTabla");
  if (!cuerpo) return;

  // Generar filas desde el catálogo
  CATALOGO.forEach(p => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.cod}</td>
      <td>${p.nombre}</td>
      <td>${p.cat}</td>
      <td>${p.beneficio}</td>
      <td>S/${p.precio.toFixed(2)}</td>
      <td>
        <button class="button-card"
                onclick="agregarAlCarrito('${p.nombre.replace(/'/g,"\\'")}', ${p.precio}, this)"
                style="padding:.4rem 1rem;font-size:.8rem">
          + Agregar
        </button>
      </td>
    `;
    cuerpo.appendChild(tr);
  });

  console.log("Módulo: tabla de productos generada");
}

/* MÓDULO: BÚSQUEDA EN TIEMPO REAL (filtra .card mientras se escribe) */
function initBusqueda() {
  const input  = document.getElementById("inputBusqueda");
  const btnBus = document.getElementById("btnBuscar");
  const msgSin = document.getElementById("msgSinResultados");

  if (!input) return;

  function filtrar() {
    const texto = input.value.toLowerCase().trim();
    const cards = document.querySelectorAll(".card");
    let visibles = 0;

    cards.forEach(card => {
      const datos = (card.dataset.nombre || "").toLowerCase();
      const texto_boton = (card.querySelector(".button-card")?.textContent || "").toLowerCase();
      const coincide = datos.includes(texto) || texto_boton.includes(texto);
      card.style.display = coincide ? "" : "none";
      if (coincide) visibles++;
    });

    if (msgSin) msgSin.style.display = (cards.length > 0 && visibles === 0) ? "block" : "none";
    console.log(`Búsqueda: "${texto}" → ${visibles} resultado(s)`);
  }

  input.addEventListener("input", filtrar);
  if (btnBus) btnBus.addEventListener("click", e => { e.preventDefault(); filtrar(); });

  console.log("Módulo: búsqueda inicializada");
}

/* INICIALIZACIÓN GENERAL
   Se ejecuta cuando el DOM está completamente cargado. */

document.addEventListener("DOMContentLoaded", function () {
  initNavbar();
  initVideoLogo();
  initAuth();
  actualizarVistaPerfil();
  initCarrito();
  initTablaProductos();
  initBusqueda();
  initCompras(); 
  initAcordeon();
  console.log("TechWorld: todos los módulos activos ✅");
});