/* Datos editables de Lanzate Studio: contacto, demos y planes. */
window.SITE = {
  marca: "Lanzate Studio",
  email: "rosariogebala@gmail.com",
  whatsapp: "5491166035111",
  linkedin: "https://www.linkedin.com/in/rosariogebala/",
  portfolioUrl: "",        // dirección del portfolio privado (por ejemplo, el de Lanzate Ads). Vacío = se oculta el botón
  statsUrl: "https://lanzate-studio-panel.vercel.app/api/evento",

  /* Emails de demo (marcas ficticias) */
  emails: [
    { slug: "zumbo-newsletter", marca: "Zumbo e-bikes", tipo: "Newsletter", asunto: "Tu ciudad, sin tráfico ⚡ Llegó la nueva Zumbo Urbana", preheader: "60 km por carga y prueba gratis un fin de semana." },
    { slug: "volcan-promo", marca: "Volcán Snacks", tipo: "Promo", asunto: "🔥 Nuevo Extra Picante: el segundo al 50%", preheader: "Solo este finde, con envío gratis." },
    { slug: "cometa-bienvenida", marca: "Cometa Cookies", tipo: "Bienvenida", asunto: "¡Bienvenida al Club Cometa, Sofi! 🍪", preheader: "Tu 20% off para la primera caja." }
  ],

  /* Playables de demo */
  playables: [
    { slug: "volcan-plataformas", src: "ads/demos/volcan-plataformas/index.html", marca: "Volcán Snacks", titulo: "Subí la torre", mecanica: "Plataformas" },
    { slug: "rayo-penales", src: "ads/demos/rayo-penales/index.html", marca: "Rayo Sport", titulo: "Patea 3 penales", mecanica: "Penales" },
    { slug: "cometa-runner", src: "ads/demos/cometa-runner/index.html", marca: "Cometa Cookies", titulo: "Corré por la galaxia", mecanica: "Runner" },
    { slug: "pingui-ruleta", src: "ads/demos/pingui-ruleta/index.html", marca: "Pingüi Helados", titulo: "Girá y ganá", mecanica: "Ruleta de premios" },
    { slug: "tranvia-raspadita", src: "ads/demos/tranvia-raspadita/index.html", marca: "Café Tranvía", titulo: "Raspá y ganá", mecanica: "Raspadita" },
    { slug: "fruti-memory", src: "ads/demos/fruti-memory/index.html", marca: "Frutipópolis", titulo: "Armá tu jugo", mecanica: "Memory" }
  ],

  /* Banners de demo */
  display: [
    { marca: "Zumbo e-bikes", anio: "Movilidad · Demo", versiones: [
      { nombre: "Noche eléctrica", url: "ads/demos/zumbo-banners/index.html?v=1&s={s}", sizes: ["300x600", "300x250", "728x90", "970x250"] },
      { nombre: "Mapa", url: "ads/demos/zumbo-banners/index.html?v=2&s={s}", sizes: ["300x600", "300x250", "728x90", "970x250"] },
      { nombre: "Una carga", url: "ads/demos/zumbo-banners/index.html?v=3&s={s}", sizes: ["300x600", "300x250", "728x90", "970x250"] }
    ] },
    { marca: "Café Tranvía", anio: "Gastronomía · Demo", versiones: [
      { nombre: "Vainilla", url: "ads/demos/tranvia-banners/index.html?v=1&s={s}", sizes: ["300x600", "300x250", "728x90", "970x250"] },
      { nombre: "Lavanda", url: "ads/demos/tranvia-banners/index.html?v=2&s={s}", sizes: ["300x600", "300x250", "728x90", "970x250"] }
    ] },
    { marca: "Pingüi Helados", anio: "Consumo masivo · Demo", versiones: [
      { nombre: "Menta", url: "ads/demos/pingui-banners/index.html?v=1&s={s}", sizes: ["300x600", "300x250", "728x90", "970x250"] },
      { nombre: "Frutilla", url: "ads/demos/pingui-banners/index.html?v=2&s={s}", sizes: ["300x600", "300x250", "728x90", "970x250"] }
    ] }
  ],

  /* Planes: "desde" en USD (número) o null para mostrar "A cotizar". */
  planes: [
    {
      id: "pieza",
      nombre: "Por pieza",
      para: "Cuando necesitás resolver algo puntual, bien y rápido.",
      desde: null,
      unidad: "según la pieza",
      entrega: "Cotización en el día",
      incluye: [
        "Template de email responsive",
        "Landing o sitio maquetado desde Figma",
        "Playable, set de banners o rich media",
        "QA en los clientes de email y navegadores principales",
        "1 ronda de ajustes incluida"
      ]
    },
    {
      id: "campana",
      nombre: "Pack de campaña",
      para: "Todo un lanzamiento resuelto por el mismo equipo y con la misma calidad.",
      desde: null,
      unidad: "por campaña",
      entrega: "Un solo brief, todas las piezas",
      destacado: true,
      incluye: [
        "Email de lanzamiento y recordatorio",
        "Landing de campaña",
        "Set de banners en todos los tamaños",
        "Playable opcional",
        "Carga en Salesforce Marketing Cloud, HubSpot o Braze",
        "2 rondas de ajustes incluidas"
      ]
    },
    {
      id: "partner",
      nombre: "Partner",
      para: "Para agencias y equipos que necesitan producción todos los meses, en marca blanca.",
      desde: null,
      unidad: "abono mensual",
      entrega: "Prioridad en la cola",
      incluye: [
        "Cupo mensual de emails, landings y ads",
        "Trabajo en marca blanca para tus clientes",
        "Librería de módulos reutilizables por marca",
        "Canal directo con quien desarrolla",
        "QA y documentación en cada entrega"
      ]
    }
  ]
};
