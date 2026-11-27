# Auditoría técnica — Lanzate Studio

Fecha: 27 de noviembre de 2026. Alcance: `index.html` y los scripts de la landing (`js/main.js`, `js/studio.js`, `css/styles.css`). No se tocó la identidad visual, el copy comercial ni las demos.

No hay repositorio Git ni URL publicada en el proyecto. Los campos del pedido seguían como marcadores (`[URL DEL REPOSITORIO]`, `[URL DE LA LANDING]`). Por eso no existe rama `qa/auditoria-optimizacion` ni pull request, y no se inventó un canonical, un `og:url` ni un sitemap con dominio falso.

## Herramientas ejecutadas

| Herramienta | Resultado |
| --- | --- |
| W3C Nu Html Checker, 27 nov 2026, sobre `index.html` | 0 mensajes después de las correcciones. Antes: 1 error (`a` sin `href` en el diálogo del playable) y 1 aviso (`scrolling` obsoleto en el iframe del comparador). |
| axe-core 4.10.3, en Chrome, sobre `http://127.0.0.1:8766/` ya con las correcciones | 0 violaciones. No hay corrida previa: no se puede publicar un antes/después. |
| `node --test qa/landing-checks.mjs` | 4 pruebas, 4 ok. Incluye contraste calculado de cuatro pares de color de la hoja de estilos. |
| Lighthouse Mobile y Desktop | No se ejecutó. Node del sistema es x86_64 (`v24.15.0`) y Lighthouse se niega a abrir Chrome en una Mac arm64 porque mediría bajo Rosetta. No hay un Node arm64 instalado. No hay puntajes de Performance, Accessibility, Best Practices, SEO, LCP, CLS ni INP. |
| INP de campo | No medible: no hay URL pública ni datos de CrUX. |

Contraste calculado (WCAG, texto normal, mínimo 4.5:1): `#5d627c` sobre `#f7f6f2` = 5.54; `#0e1130` sobre `#d5f660` = 15.05; `#ffffff` sobre `#5a3df2` = 6.20; `#b9bcd6` sobre `#0e1130` = 9.84.

## Correcciones hechas

- Menú móvil: el botón pasa a «Cerrar menú» al abrirse, queda asociado con `aria-controls` y Escape lo cierra devolviendo el foco.
- Pestañas de emails y de banners: flechas, Inicio y Fin mueven la selección. Cada pestaña apunta a su panel.
- El diálogo del playable tiene título accesible y el iframe toma el nombre del juego. El enlace de pantalla completa tiene `href`.
- Enlaces que abren otra pestaña usan `rel="noopener noreferrer"`.
- LinkedIn, mientras `linkedin` en `js/config.js` esté vacío, sale del orden del tabulador y no navega a `#`.
- Los iframes de banners cargan con `loading="lazy"`. La foto frontal del hero tiene `fetchpriority="high"`.
- La animación automática del comparador no corre si el sistema pide menos movimiento. El CSS de `prefers-reduced-motion` ya estaba.
- Los nombres de marca que se escriben en las pestañas de email se escapan antes de entrar al HTML.

## Pendiente, sin cambiar el diseño

- Canonical, Open Graph `og:url` / `og:image`, sitemap y la línea Sitemap de `robots.txt`: hace falta la URL pública.
- LinkedIn y el WhatsApp/mail de ejemplo (`hola@example.com`, `5491123456789`) siguen siendo placeholders de `js/config.js`.
- Lighthouse, cuando haya un Node arm64 o la landing esté online.
- El bloque «¿Querés ver trabajos reales?» queda pegado al brief (los recuadros se tocan, no se superponen en el cálculo de cajas). Moverlo cambia el diseño: no se hizo en esta pasada.
