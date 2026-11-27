# Lanzate Studio

Landing para promocionar tres servicios para agencias y equipos de marketing: email marketing, maquetado web y ads. Misma identidad visual que Lanzate y Lanzate Ads.

## Estructura

```
index.html            Landing
css/styles.css        Estilos compartidos con Lanzate Ads
css/studio.css        Estilos propios de Studio (emails, comparador, sobre mí)
js/config.js          Datos editables: WhatsApp, mail, LinkedIn, portfolio, demos y planes
js/main.js            Playables, banners, planes, menú (compartido con Lanzate Ads)
js/studio.js          Vista previa de emails, comparador diseño/código y landing en vivo
emails/               3 emails de demo en HTML real (tablas, versión mobile y botones para Outlook)
maquetado/zumbo/      Landing de demo + diseno.jpg (la vista "diseño" del comparador)
ads/demos/            Playables y banners de demo (los mismos de Lanzate Ads)
```

Todas las demos usan marcas ficticias.

## Antes de publicar

1. En `js/config.js` completá `whatsapp`, `email` y `linkedin` (la URL de tu perfil).
2. Si querés el botón "Ya tengo la clave", poné en `portfolioUrl` la dirección del portfolio privado de Lanzate Ads.
3. Reemplazá las iniciales "RG" de la sección "Sobre mí" por tu foto (`img/ro.jpg`); hay un comentario en `index.html` que indica dónde.
4. Revisá los textos que hablan de tu experiencia y de los tiempos de respuesta.

## Probar en local

```
python3 -m http.server 8080
```
y abrí http://localhost:8080 (la vista previa de emails y el comparador necesitan un servidor; con doble clic no funcionan).
