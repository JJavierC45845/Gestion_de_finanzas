# Gestor de Finanzas Personales · Demo

Demo navegable de una aplicación web para controlar finanzas personales: **ingresos**, **gastos**, **ahorros**, **categorías**, **reportes** y **usuarios**.

> **Este repositorio contiene solo la demo estática.** Los datos son ficticios y se guardan en el navegador (`localStorage`); no hay backend ni base de datos. El código fuente completo (PHP + MySQL) vive en un repositorio privado y está disponible bajo petición.

## Demo en línea

👉 **[Abrir la demo](https://jjavierc45845.github.io/Gestion_de_finanzas/)**

No requiere instalación ni registro: al entrar se crea una sesión de demostración.

## Qué puedes probar

- **Resumen** con saldo, ingresos y gastos del mes.
- **Ingresos** y **gastos**: alta, edición, eliminación, búsqueda y paginación.
- **Categorías** separadas para ingresos y gastos.
- **Ahorros** con depósitos y retiros, y saldo acumulado.
- **Reportes** por rango de fechas con balance y gráfica de gastos por categoría (Chart.js).
- **Usuarios**: alta y edición de cuentas de demostración.
- Los cambios persisten en `localStorage`; desde el menú puedes **restablecer la demo** a sus datos originales.

## Tecnologías

| Capa | Herramientas |
| --- | --- |
| Frontend | HTML5, CSS3, JavaScript vanilla |
| UI | Bootstrap 5.3 + Bootstrap Icons (CDN) |
| Gráficas | Chart.js |
| Persistencia | `localStorage` (sin servidor) |

## Estructura

```
├── index.html          # Entrada / inicio de sesión simulado
├── resumen.html        # Panel de resumen
├── ingresos.html       # CRUD de ingresos
├── gastos.html         # CRUD de gastos
├── ahorros.html        # Depósitos y retiros
├── categorias.html     # Categorías de ingresos y gastos
├── reportes.html       # Reportes y gráfica por categoría
├── usuarios.html       # Administración de cuentas
├── js/datos.js         # Datos ficticios iniciales
├── js/demo.js          # Sesión, almacenamiento y utilidades
├── style/demo.css      # Estilos de la demo
└── img/logo.jpg
```

## Código fuente completo

La versión original funciona con **PHP 8 + MySQL** e incluye autenticación con bcrypt, sesiones, PDO y endpoints para cada módulo. Por seguridad, ese código y el dump de la base de datos se mantienen en un repositorio privado. Si necesitas revisarlo, escríbeme.

## Autor

**José Javier Cano García**
