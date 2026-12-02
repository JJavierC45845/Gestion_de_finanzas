/* ============================================================
   Datos ficticios de la demo.
   No contienen información real: todo se genera alrededor de
   la fecha actual para que el panel siempre tenga movimientos.
   ============================================================ */

(function () {
    "use strict";

    const iso = (d) => {
        const z = new Date(d.getTime() - d.getTimezoneOffset() * 60000);
        return z.toISOString().slice(0, 10);
    };

    const hoy = new Date();

    // Fecha restando días a hoy
    const hace = (dias) => {
        const d = new Date(hoy);
        d.setDate(d.getDate() - dias);
        return iso(d);
    };

    // Día concreto de un mes (0 = actual, -1 = anterior...)
    const mes = (dia, desplazamiento) => {
        const d = new Date(hoy.getFullYear(), hoy.getMonth() + (desplazamiento || 0), dia);
        return iso(d);
    };

    window.DATOS_DEMO = {
        usuarios: [
            { id: 1, nombre_usuario: "javier.demo", fecha_creacion: hace(64) },
            { id: 2, nombre_usuario: "ana.demo", fecha_creacion: hace(28) }
        ],

        categorias: [
            { id: 1, nombre: "Salario", tipo: "ingreso" },
            { id: 2, nombre: "Freelance", tipo: "ingreso" },
            { id: 3, nombre: "Inversiones", tipo: "ingreso" },
            { id: 4, nombre: "Ventas", tipo: "ingreso" },
            { id: 5, nombre: "Alimentación", tipo: "gasto" },
            { id: 6, nombre: "Transporte", tipo: "gasto" },
            { id: 7, nombre: "Renta", tipo: "gasto" },
            { id: 8, nombre: "Servicios", tipo: "gasto" },
            { id: 9, nombre: "Entretenimiento", tipo: "gasto" },
            { id: 10, nombre: "Salud", tipo: "gasto" },
            { id: 11, nombre: "Educación", tipo: "gasto" },
            { id: 12, nombre: "Mascotas", tipo: "gasto" }
        ],

        ingresos: [
            { id: 1, categoria_id: 1, monto: 18500.00, descripcion: "Salario mensual", fecha: mes(1) },
            { id: 2, categoria_id: 2, monto: 4800.00, descripcion: "Rediseño de sitio web", fecha: hace(5) },
            { id: 3, categoria_id: 3, monto: 1250.50, descripcion: "Rendimiento de inversión", fecha: hace(12) },
            { id: 4, categoria_id: 4, monto: 2100.00, descripcion: "Venta de equipo usado", fecha: hace(20) },
            { id: 5, categoria_id: 1, monto: 18500.00, descripcion: "Salario mensual", fecha: mes(1, -1) },
            { id: 6, categoria_id: 2, monto: 3200.00, descripcion: "Mantenimiento de sistema", fecha: mes(14, -1) },
            { id: 7, categoria_id: 3, monto: 890.00, descripcion: "Dividendos", fecha: mes(18, -1) },
            { id: 8, categoria_id: 1, monto: 18500.00, descripcion: "Salario mensual", fecha: mes(1, -2) },
            { id: 9, categoria_id: 2, monto: 5600.00, descripcion: "Consultoría de base de datos", fecha: mes(9, -2) },
            { id: 10, categoria_id: 4, monto: 1450.00, descripcion: "Venta de monitor", fecha: mes(21, -2) },
            { id: 11, categoria_id: 2, monto: 2400.00, descripcion: "Ajustes en tienda en línea", fecha: hace(44) }
        ],

        gastos: [
            { id: 1, categoria_id: 5, monto: 1850.40, descripcion: "Supermercado de la semana", fecha: hace(1) },
            { id: 2, categoria_id: 6, monto: 620.00, descripcion: "Gasolina", fecha: hace(2) },
            { id: 3, categoria_id: 5, monto: 95.00, descripcion: "Café con el equipo", fecha: hace(3) },
            { id: 4, categoria_id: 10, monto: 320.00, descripcion: "Farmacia", fecha: hace(4) },
            { id: 5, categoria_id: 8, monto: 980.00, descripcion: "Luz y agua", fecha: hace(6) },
            { id: 6, categoria_id: 5, monto: 430.00, descripcion: "Comida a domicilio", fecha: hace(7) },
            { id: 7, categoria_id: 12, monto: 640.00, descripcion: "Alimento para mascotas", fecha: hace(8) },
            { id: 8, categoria_id: 9, monto: 750.00, descripcion: "Cine y cena", fecha: hace(9) },
            { id: 9, categoria_id: 8, monto: 260.00, descripcion: "Agua potable", fecha: hace(10) },
            { id: 10, categoria_id: 10, monto: 1150.00, descripcion: "Consulta médica", fecha: hace(11) },
            { id: 11, categoria_id: 6, monto: 380.00, descripcion: "Servicio de taxi", fecha: hace(13) },
            { id: 12, categoria_id: 8, monto: 599.00, descripcion: "Internet de casa", fecha: hace(15) },
            { id: 13, categoria_id: 5, monto: 2120.75, descripcion: "Despensa del mes", fecha: hace(18) },
            { id: 14, categoria_id: 11, monto: 1800.00, descripcion: "Curso en línea", fecha: hace(22) },
            { id: 15, categoria_id: 9, monto: 420.00, descripcion: "Suscripción de streaming", fecha: hace(25) },
            { id: 16, categoria_id: 7, monto: 6500.00, descripcion: "Renta del departamento", fecha: mes(3) },
            { id: 17, categoria_id: 7, monto: 6500.00, descripcion: "Renta del departamento", fecha: mes(3, -1) },
            { id: 18, categoria_id: 6, monto: 1450.00, descripcion: "Mantenimiento del auto", fecha: hace(33) },
            { id: 19, categoria_id: 5, monto: 1980.00, descripcion: "Supermercado", fecha: hace(36) },
            { id: 20, categoria_id: 8, monto: 870.00, descripcion: "Luz y agua", fecha: mes(6, -1) },
            { id: 21, categoria_id: 9, monto: 390.00, descripcion: "Suscripción de streaming", fecha: mes(25, -1) },
            { id: 22, categoria_id: 5, monto: 2210.00, descripcion: "Despensa del mes", fecha: mes(17, -1) }
        ],

        ahorros: [
            { id: 1, tipo: "deposito", monto: 2000.00, descripcion: "Ahorro quincenal", fecha: hace(3) },
            { id: 2, tipo: "deposito", monto: 1500.00, descripcion: "Ahorro quincenal", fecha: hace(17) },
            { id: 3, tipo: "retiro", monto: 800.00, descripcion: "Reparación del auto", fecha: hace(24) },
            { id: 4, tipo: "deposito", monto: 2500.00, descripcion: "Ahorro de aguinaldo", fecha: hace(40) },
            { id: 5, tipo: "deposito", monto: 1200.00, descripcion: "Ahorro mensual", fecha: hace(55) },
            { id: 6, tipo: "retiro", monto: 500.00, descripcion: "Regalo de cumpleaños", fecha: hace(60) }
        ]
    };
})();
