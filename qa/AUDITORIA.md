# Auditoría técnica — Lanzate Studio

Fecha: 30 de noviembre de 2026. Alcance: la landing (`index.html`, `css/styles.css`, `css/studio.css`, `js/main.js`, `js/studio.js`). No se cambió la identidad visual, los colores de marca, las animaciones ni el copy comercial, salvo la frase rota «Que necesitas?» del bloque «Sobre mí».

- Repositorio: https://github.com/rosariogebala-cyber/lanzate-studio
- URL publicada: https://rosariogebala-cyber.github.io/lanzate-studio/
- Stack: HTML, CSS y JavaScript, sin framework
- Rama de trabajo: `qa/auditoria-optimizacion` (no se integró a `main`)

## Herramientas ejecutadas

| Herramienta | Resultado |
| --- | --- |
| W3C Nu Html Checker, 30 nov 2026, sobre `index.html` ya corregido | 0 mensajes |
| axe-core 4.10.3 en Chrome, `http://127.0.0.1:8793/`, después de las correcciones | 0 violaciones en el ancho de escritorio y en el de celular |
| `node --test qa/landing-checks.mjs` | 5 pruebas, 5 ok |
| Anchos 320, 375, 390, 768, 1024 y 1440 | Sin desborde horizontal de la página. En 320 y 375 el visor de la herramienta no bajó de 379 px; ahí `scrollWidth` coincidió con el ancho real de la ventana |
| Lighthouse Mobile y Desktop | No se ejecutó. Node del sistema es x86_64 (`v24.15.0`) en una Mac arm64 y Lighthouse 12 se niega a abrir Chrome porque lo mediría bajo Rosetta. No hay un Node arm64 instalado |
| PageSpeed Insights | No se ejecutó. La API respondió 429, cuota diaria agotada |
| INP de campo | No medible: no hay datos de CrUX en esta corrida |

No hay puntajes de Performance, Accessibility, Best Practices, SEO, LCP, CLS ni INP. No se inventan.

Contraste calculado (WCAG, texto normal, mínimo 4.5:1): `#5d627c` sobre `#f7f6f2` = 5.54; `#0e1130` sobre `#d5f660` = 15.05; `#ffffff` sobre `#5a3df2` = 6.20; `#b9bcd6` sobre `#0e1130` = 9.84. El subtítulo de la pestaña de email activa, antes `rgba(14, 17, 48, .6)` sobre `#d5f660`, daba 2.27. Con opacidad .88 da 5.60.

## Hallazgos, por prioridad

| Archivo y línea | Problema | Gravedad | Impacto | Solución |
| --- | --- | --- | --- | --- |
| `index.html` head | Sin canonical, `og:url`, imagen social ni datos estructurados, con la URL ya publicada | Alta | La página se indexa peor y el enlace compartido no tiene ficha | Canonical, Open Graph, Twitter y JSON-LD con la URL real |
| `robots.txt` | Sin línea `Sitemap` | Media | El mapa no se declara a los buscadores | `sitemap.xml` y la línea en `robots.txt` |
| `js/main.js`, menú | En menos de 900 px el menú cerrado seguía en el tabulador y, al abrirlo, el foco no entraba | Alta | En el celular no se puede recorrer el menú con teclado | `inert` cerrado y foco en el primer enlace al abrir |
| `css/studio.css`, pestaña activa | El subtítulo de la pestaña de email quedaba en 2.27:1 | Alta | No cumple WCAG 2.2 AA | Misma tinta, opacidad .88 (5.60:1) |
| `index.html`, pie | Los títulos del pie eran `h3` y quedaban bajo el último `h2` | Media | El índice de la página mezcla el pie con la última sección | Pasan a `h2` con la misma tipografía de 14 px |
| `js/main.js`, banners | El iframe usaba `scrolling`, atributo obsoleto | Baja | Aviso de validez HTML | Se saca el atributo; el recorte queda en CSS |
| `js/studio.js`, pestañas | El panel del email no apuntaba a la pestaña elegida | Media | El lector de pantalla no anuncia qué email está abierto | `aria-labelledby` al cambiar de pestaña |
| `index.html`, hero | Las dos fotos que no son LCP competían con la principal | Media | Puede retrasar el contenido más grande | `fetchpriority="low"` en esas dos |
| `index.html`, sobre mí | «Que necesitas?» sin signos de pregunta y en tuteo | Baja | Se lee como un error en una página en voseo | «¿Qué necesitás? Acá estoy.» |

## Pendiente

- Lighthouse y PageSpeed, cuando haya un Node arm64 o cuota de la API. Los objetivos de 90–100 no se pueden afirmar.
- La imagen social es `img/hero-email.webp` (540×960). No hay una pieza de 1200×630; las redes pueden recortarla.
- `portfolioUrl` en `js/config.js` sigue vacío a propósito: el botón «Ya tengo la clave» no apunta al portfolio de marcas.
- Los planes de `js/config.js` no tienen bloque en la página. No se agregó una sección de precios.
- La palabra decorativa «Studio» del hero se pasa unos píxeles del borde en 390 px y el escenario la recorta. No genera scroll.
