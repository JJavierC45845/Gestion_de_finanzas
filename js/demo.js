/* ============================================================
   Núcleo de la demo · Gestor de Finanzas
   Datos en memoria + localStorage, sin backend.
   ============================================================ */

window.Demo = (function () {
    "use strict";

    const CLAVE = "demo-finanzas-v1";
    const CLAVE_SESION = "demo-finanzas-sesion";
    const POR_PAGINA = 6;

    /* ---------------- estado ---------------- */

    function clonar(obj) {
        return JSON.parse(JSON.stringify(obj));
    }

    function cargar() {
        try {
            const guardado = localStorage.getItem(CLAVE);
            if (guardado) {
                return JSON.parse(guardado);
            }
        } catch (e) {
            console.warn("No se pudo leer el almacenamiento local", e);
        }
        return clonar(window.DATOS_DEMO);
    }

    const estado = cargar();

    function guardar() {
        try {
            localStorage.setItem(CLAVE, JSON.stringify(estado));
        } catch (e) {
            console.warn("No se pudo guardar el estado de la demo", e);
        }
    }

    function reiniciar() {
        localStorage.removeItem(CLAVE);
        location.href = "index.html";
    }

    function nuevoId(coleccion) {
        return estado[coleccion].reduce((max, item) => Math.max(max, item.id), 0) + 1;
    }

    /* ---------------- formato ---------------- */

    const formatoDinero = new Intl.NumberFormat("es-MX", {
        style: "currency",
        currency: "MXN",
        minimumFractionDigits: 2
    });

    const dinero = (valor) => formatoDinero.format(Number(valor) || 0);
    const numero = (valor) => (Number(valor) || 0).toFixed(2);

    function esc(texto) {
        return String(texto ?? "")
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");
    }

    function fecha(iso) {
        if (!iso) return "—";
        const [a, m, d] = iso.split("-");
        return `${d}/${m}/${a}`;
    }

    function fechaLarga(iso) {
        if (!iso) return "—";
        const d = new Date(iso + "T00:00:00");
        return d.toLocaleDateString("es-MX", { day: "2-digit", month: "long", year: "numeric" });
    }

    function hoyISO() {
        const d = new Date();
        const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
        return z.toISOString().slice(0, 10);
    }

    function limitesMes() {
        const ahora = new Date();
        const primero = new Date(ahora.getFullYear(), ahora.getMonth(), 1);
        const ultimo = new Date(ahora.getFullYear(), ahora.getMonth() + 1, 0);
        const aISO = (f) => {
            const z = new Date(f.getTime() - f.getTimezoneOffset() * 60000);
            return z.toISOString().slice(0, 10);
        };
        return { inicio: aISO(primero), fin: aISO(ultimo) };
    }

    /* ---------------- catálogos ---------------- */

    function categoria(id) {
        return estado.categorias.find((c) => c.id === Number(id)) || null;
    }

    function catNombre(id) {
        const c = categoria(id);
        return c ? c.nombre : "Sin categoría";
    }

    function categoriasDe(tipo) {
        return estado.categorias.filter((c) => c.tipo === tipo);
    }

    /* ---------------- avisos ---------------- */

    let temporizadorToast = null;

    function toast(mensaje, tipo = "exito") {
        let caja = document.getElementById("toast-demo");
        if (!caja) {
            caja = document.createElement("div");
            caja.id = "toast-demo";
            caja.className = "toast-demo";
            document.body.appendChild(caja);
        }
        const iconos = {
            exito: "bi-check-circle-fill",
            error: "bi-exclamation-triangle-fill",
            info: "bi-info-circle-fill"
        };
        caja.className = `toast-demo ${tipo}`;
        caja.innerHTML = `<i class="bi ${iconos[tipo] || iconos.info}"></i><div>${esc(mensaje)}</div>`;
        requestAnimationFrame(() => caja.classList.add("visible"));
        clearTimeout(temporizadorToast);
        temporizadorToast = setTimeout(() => caja.classList.remove("visible"), 3200);
    }

    /* ---------------- sesión ---------------- */

    function sesion() {
        try {
            const datos = JSON.parse(localStorage.getItem(CLAVE_SESION) || "null");
            return datos && datos.usuario ? datos : null;
        } catch (e) {
            return null;
        }
    }

    function entrar(usuario) {
        localStorage.setItem(CLAVE_SESION, JSON.stringify({ usuario: usuario, desde: Date.now() }));
    }

    function salir() {
        localStorage.removeItem(CLAVE_SESION);
        location.href = "index.html";
    }

    function proteger() {
        if (!sesion()) {
            location.replace("index.html");
            return false;
        }
        return true;
    }

    /* ---------------- barra lateral ---------------- */

    const enlaces = [
        { clave: "resumen", href: "resumen.html", icono: "bi-pie-chart-fill", texto: "Resumen" },
        { clave: "ingresos", href: "ingresos.html", icono: "bi-arrow-down-circle-fill", texto: "Ingresos" },
        { clave: "gastos", href: "gastos.html", icono: "bi-arrow-up-circle-fill", texto: "Gastos" },
        { clave: "categorias", href: "categorias.html", icono: "bi-tag-fill", texto: "Categorías" },
        { clave: "ahorros", href: "ahorros.html", icono: "bi-piggy-bank-fill", texto: "Ahorros" },
        { clave: "reportes", href: "reportes.html", icono: "bi-bar-chart-line-fill", texto: "Reportes" },
        { clave: "usuarios", href: "usuarios.html", icono: "bi-people-fill", texto: "Usuarios" }
    ];

    function montarSidebar(activo) {
        const contenedor = document.getElementById("sidebar");
        if (!contenedor) return;
        const usuario = sesion() ? sesion().usuario : "invitado";

        contenedor.innerHTML = `
            <div class="brand mb-4">
                <i class="bi bi-wallet2 fs-4"></i>
                <span>Mis Finanzas</span>
            </div>
            <ul class="nav nav-pills flex-column gap-2">
                ${enlaces
                    .map(
                        (e) => `
                    <li class="nav-item">
                        <a href="${e.href}" class="nav-link ${e.clave === activo ? "active" : ""}">
                            <i class="bi ${e.icono} me-2"></i>${e.texto}
                        </a>
                    </li>`
                    )
                    .join("")}
            </ul>
            <div class="sesion mt-4 pt-3 border-top">
                <div class="small text-muted mb-2">
                    <i class="bi bi-person-circle me-1"></i>${esc(usuario)}
                </div>
                <button class="btn btn-outline-secondary btn-sm w-100 mb-2" id="btn-reiniciar">
                    <i class="bi bi-arrow-counterclockwise me-1"></i>Reiniciar demo
                </button>
                <button class="btn btn-principal btn-sm w-100" id="btn-salir">
                    Cerrar sesión <i class="bi bi-box-arrow-right"></i>
                </button>
            </div>`;

        const reiniciarBtn = document.getElementById("btn-reiniciar");
        if (reiniciarBtn) {
            reiniciarBtn.addEventListener("click", () => {
                if (confirm("¿Restablecer los datos de ejemplo? Se perderán los cambios que hayas hecho en la demo.")) {
                    reiniciar();
                }
            });
        }
        const salirBtn = document.getElementById("btn-salir");
        if (salirBtn) salirBtn.addEventListener("click", salir);
    }

    /* ---------------- tablas con búsqueda y paginación ---------------- */

    function paginacionHTML(pagina, totalPaginas) {
        if (totalPaginas <= 1) return "";
        const botones = [];
        const desde = Math.max(1, Math.min(pagina - 2, totalPaginas - 4));
        const hasta = Math.min(totalPaginas, desde + 4);

        botones.push(`<li class="page-item ${pagina === 1 ? "disabled" : ""}">
            <a class="page-link" href="#" data-pagina="${pagina - 1}">Anterior</a></li>`);

        for (let i = desde; i <= hasta; i++) {
            botones.push(`<li class="page-item ${i === pagina ? "active" : ""}">
                <a class="page-link" href="#" data-pagina="${i}">${i}</a></li>`);
        }

        botones.push(`<li class="page-item ${pagina === totalPaginas ? "disabled" : ""}">
            <a class="page-link" href="#" data-pagina="${pagina + 1}">Siguiente</a></li>`);

        return `<ul class="pagination pagination-sm paginacion-demo justify-content-end mb-0">${botones.join("")}</ul>`;
    }

    function tabla(opciones) {
        const tbody = document.querySelector(opciones.tbody);
        const paginador = document.querySelector(opciones.paginador);
        const buscador = opciones.buscador ? document.querySelector(opciones.buscador) : null;
        const porPagina = opciones.porPagina || POR_PAGINA;
        let pagina = 1;

        function pintar() {
            const consulta = (buscador ? buscador.value : "").trim().toLowerCase();
            const todos = opciones.datos();
            const lista = consulta && opciones.busca
                ? todos.filter((item) => opciones.busca(item).toLowerCase().includes(consulta))
                : todos;

            const totalPaginas = Math.max(1, Math.ceil(lista.length / porPagina));
            if (pagina > totalPaginas) pagina = totalPaginas;

            const inicio = (pagina - 1) * porPagina;
            const trozo = lista.slice(inicio, inicio + porPagina);

            tbody.innerHTML = trozo.length
                ? trozo.map(opciones.fila).join("")
                : `<tr><td colspan="${opciones.columnas}" class="tabla-vacia">
                       <i class="bi bi-inbox fs-4 d-block mb-2"></i>${opciones.vacio || "Sin resultados"}
                   </td></tr>`;

            if (paginador) {
                paginador.innerHTML = paginacionHTML(pagina, totalPaginas);
                paginador.querySelectorAll("[data-pagina]").forEach((enlace) => {
                    enlace.addEventListener("click", (evento) => {
                        evento.preventDefault();
                        const destino = Number(enlace.dataset.pagina);
                        if (destino >= 1 && destino <= totalPaginas) {
                            pagina = destino;
                            pintar();
                        }
                    });
                });
            }

            if (opciones.alPintar) opciones.alPintar(lista);
        }

        if (buscador) {
            buscador.addEventListener("input", () => {
                pagina = 1;
                pintar();
            });
        }

        pintar();
        return { refrescar: pintar };
    }

    /* ---------------- utilidades de vista ---------------- */

    function sumar(lista) {
        return lista.reduce((total, item) => total + Number(item.monto || 0), 0);
    }

    function movimiento(html) {
        return html;
    }

    return {
        estado,
        guardar,
        reiniciar,
        nuevoId,
        dinero,
        numero,
        esc,
        fecha,
        fechaLarga,
        hoyISO,
        limitesMes,
        categoria,
        catNombre,
        categoriasDe,
        toast,
        sesion,
        entrar,
        salir,
        proteger,
        montarSidebar,
        tabla,
        sumar,
        movimiento
    };
})();
