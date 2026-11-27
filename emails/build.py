# Genera los 3 emails de demo (HTML de email real: tablas, estilos en línea, mobile y modo oscuro).
HEAD = """<!doctype html>
<html lang="es" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="X-UA-Compatible" content="IE=edge">
<meta name="x-apple-disable-message-reformatting" content="">
<meta name="color-scheme" content="light only">
<meta name="supported-color-schemes" content="light">
<title>{title}</title>
<!--[if mso]><xml><o:OfficeDocumentSettings><o:PixelsPerInch>96</o:PixelsPerInch></o:OfficeDocumentSettings></xml><![endif]-->
<style>
  body, table, td, a {{ -webkit-text-size-adjust: 100%; -ms-text-size-adjust: 100%; }}
  table, td {{ mso-table-lspace: 0pt; mso-table-rspace: 0pt; }}
  img {{ -ms-interpolation-mode: bicubic; border: 0; outline: none; text-decoration: none; display: block; }}
  body {{ margin: 0 !important; padding: 0 !important; width: 100% !important; }}
  a {{ color: inherit; }}
  .preheader {{ display: none !important; visibility: hidden; opacity: 0; color: transparent; height: 0; width: 0; overflow: hidden; mso-hide: all; }}
  @media screen and (max-width: 620px) {{
    .container {{ width: 100% !important; }}
    .px {{ padding-left: 22px !important; padding-right: 22px !important; }}
    .col {{ display: block !important; width: auto !important; max-width: 100% !important; }}
    .col-pad {{ padding: 0 0 18px 0 !important; }}
    .fluid {{ width: 100% !important; height: auto !important; }}
    .h1 {{ font-size: 30px !important; line-height: 34px !important; }}
    .hide-m {{ display: none !important; }}
    .center-m {{ text-align: center !important; }}
    .center-m table {{ margin: 0 auto !important; }}
  }}
</style>
</head>
"""

def dark_rules(rules, prefix):
    return " ".join(f"{prefix}{sel} {{ {decl} }}" for sel, decl in rules)

def build(name, title, preheader, rules, body):
    head = HEAD.format(title=title,
                       dark_media=dark_rules(rules, ""),
                       dark_class=dark_rules(rules, "html.dark "))
    html = head + body.replace("{preheader}", preheader) + "\n</html>\n"
    open(f"{name}.html", "w").write(html)

BTN = """<table role="presentation" cellpadding="0" cellspacing="0" border="0" {align}><tr><td class="{cls}" style="border-radius:999px;background:{bg};" bgcolor="{bg}">
<!--[if mso]><v:roundrect xmlns:v="urn:schemas-microsoft-com:vml" href="#" style="height:48px;v-text-anchor:middle;width:{w}px;" arcsize="50%" stroke="f" fillcolor="{bg}"><w:anchorlock/><center style="color:{fg};font-family:Arial,sans-serif;font-size:16px;font-weight:bold;">{label}</center></v:roundrect><![endif]-->
<!--[if !mso]><!--><a href="#" class="{cls}" style="display:inline-block;padding:14px 30px;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:bold;line-height:20px;color:{fg};text-decoration:none;border-radius:999px;background:{bg};">{label}</a><!--<![endif]-->
</td></tr></table>"""
def btn(label, bg, fg, w=220, cls="btn", align=""):
    return BTN.format(label=label, bg=bg, fg=fg, w=w, cls=cls, align=align)

FOOT = """<tr><td class="px foot" style="padding:28px 40px 36px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:18px;color:{c};text-align:center;">
{brand} · Marca ficticia creada como demo por Lanzate Studio<br>
Recibís este email porque te suscribiste en nuestro sitio. <a href="#" style="color:{c};text-decoration:underline;">Desuscribirte</a> · <a href="#" style="color:{c};text-decoration:underline;">Ver en el navegador</a>
</td></tr>"""

# ---------------------------------------------------------------- 1. Zumbo: newsletter
zumbo_rules = [
  (".bg-body", "background:#0c1717 !important;"), (".card", "background:#132424 !important;"),
  (".tx", "color:#e9f3f1 !important;"), (".tx2", "color:#c8c2ff !important;"), (".foot", "color:#7f9c98 !important;"),
  (".hdr", "background:#0a2a2b !important;"), (".soft", "background:#0f2b2b !important;"), (".rule", "border-color:#244040 !important;"),
]
zumbo = """<body class="bg-body" style="margin:0;padding:0;background:#f4efe6;">
<div class="preheader">{preheader}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="bg-body" style="background:#f4efe6;" bgcolor="#f4efe6"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" class="container card" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;" bgcolor="#ffffff">
  <tr><td class="hdr px" style="padding:22px 40px;background:#fffdf8;border-bottom:2px solid #1a1a1a;" bgcolor="#fffdf8">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
      <td style="font-family:Arial,Helvetica,sans-serif;font-size:24px;font-weight:900;color:#1a1a1a;letter-spacing:-1px;"><span style="display:inline-block;width:28px;height:28px;line-height:28px;text-align:center;border-radius:8px;background:#1a1a1a;color:#f2b705;font-size:16px;border-radius:50%;">⚡</span>&nbsp;zumbo</td>
      <td align="right" class="hide-m" style="font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#1a1a1a;">Newsletter · Noviembre</td>
    </tr></table>
  </td></tr>
  <tr><td><img src="img/zumbo-hero.jpg" width="600" alt="Mapa con la ruta en bici de Caballito a Palermo en 18 minutos" class="fluid" style="width:100%;max-width:600px;height:auto;"></td></tr>
  <tr><td class="px" style="padding:36px 40px 8px;">
    <p class="tx2" style="margin:0 0 10px;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:bold;letter-spacing:2px;text-transform:uppercase;color:#2f4bff;">Novedades del mes</p>
    <h1 class="h1 tx" style="margin:0 0 14px;font-family:Arial,Helvetica,sans-serif;font-size:36px;line-height:40px;font-weight:900;color:#1a1a1a;letter-spacing:-1px;">Tu ciudad, sin tráfico.<br>Ahora con 60 km por carga.</h1>
    <p class="tx2" style="margin:0 0 24px;font-family:Arial,Helvetica,sans-serif;font-size:16px;line-height:25px;color:#55524c;">Llegó la nueva Zumbo Urbana: batería extraíble, cuadro más liviano y app para seguir tus recorridos. Probala gratis un fin de semana en cualquiera de nuestros locales.</p>
    {btn1}
  </td></tr>
  <tr><td class="px" style="padding:36px 40px 10px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr><td class="rule" style="border-top:1px solid #ddd5c6;font-size:0;line-height:0;">&nbsp;</td></tr></table></td></tr>
  <tr><td class="px" style="padding:14px 28px 8px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
      <td class="col col-pad" width="50%" valign="top" style="width:50%;padding:0 12px;">
        <img src="img/zumbo-bateria.jpg" width="256" alt="Ícono de batería" class="fluid" style="width:100%;max-width:256px;height:auto;border-radius:12px;">
        <h2 class="tx" style="margin:16px 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:19px;line-height:24px;color:#1a1a1a;">5 trucos para que la batería dure más</h2>
        <p class="tx2" style="margin:0 0 10px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:21px;color:#55524c;">Cargala antes de que baje del 20% y guardala a temperatura ambiente.</p>
        <a href="#" style="font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:bold;color:#2f4bff;text-decoration:none;">Leer nota →</a>
      </td>
      <td class="col col-pad" width="50%" valign="top" style="width:50%;padding:0 12px;">
        <img src="img/zumbo-ciudad.jpg" width="256" alt="Mapa de bicisendas del barrio" class="fluid" style="width:100%;max-width:256px;height:auto;border-radius:12px;">
        <h2 class="tx" style="margin:16px 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:19px;line-height:24px;color:#1a1a1a;">Nuevas bicisendas en tu barrio</h2>
        <p class="tx2" style="margin:0 0 10px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:21px;color:#55524c;">Armamos el mapa con los 12 tramos nuevos de este mes.</p>
        <a href="#" style="font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:bold;color:#2f4bff;text-decoration:none;">Ver mapa →</a>
      </td>
    </tr></table>
  </td></tr>
  <tr><td class="px" style="padding:22px 40px 10px;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="soft" style="background:#fdf0c4;border-radius:14px;" bgcolor="#fdf0c4"><tr>
      <td class="center-m" style="padding:22px 24px;font-family:Arial,Helvetica,sans-serif;">
        <p class="tx" style="margin:0 0 4px;font-size:18px;font-weight:900;color:#1a1a1a;">Service gratis el primer año</p>
        <p class="tx2" style="margin:0;font-size:14px;line-height:21px;color:#55524c;">Con tu código <b style="color:#2f4bff;">ZUMBO-NOV</b> hasta el 30/11.</p>
      </td>
    </tr></table>
  </td></tr>
  """ + FOOT.format(brand="Zumbo e-bikes", c="#6b675f") + """
</table>
</td></tr></table>
</body>"""
zumbo = zumbo.replace("{btn1}", btn("Probala gratis", "#d4321f", "#ffffff", 200))
build("zumbo-newsletter", "Zumbo · Newsletter de noviembre", "Llegó la nueva Zumbo Urbana: 60 km por carga y prueba gratis.", zumbo_rules, zumbo)

# ---------------------------------------------------------------- 2. Volcán: promo
volcan_rules = [
  (".bg-body", "background:#1a0a0d !important;"), (".card", "background:#241014 !important;"),
  (".tx", "color:#fff0e6 !important;"), (".tx2", "color:#e0b9a6 !important;"), (".foot", "color:#a07f73 !important;"),
  (".prod", "background:#2e1519 !important;"), (".tag", "background:#ffcf3a !important;color:#3b0d14 !important;"),
]
cards = ""
for slug, name, price in [("original", "Original", "$1.890"), ("lima", "Lima y ají", "$1.890"), ("queso", "Queso picante", "$1.990")]:
    cards += f"""<td class="col col-pad" width="33.33%" valign="top" style="width:33.33%;padding:0 8px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="prod" style="background:#fff3e6;border-radius:14px;" bgcolor="#fff3e6"><tr><td align="center" style="padding:14px 12px 18px;">
          <img src="img/volcan-{slug}.jpg" width="150" alt="Bolsa de Volcán sabor {name}" style="width:150px;max-width:100%;height:auto;">
          <p class="tx" style="margin:10px 0 2px;font-family:Arial,Helvetica,sans-serif;font-size:16px;font-weight:bold;color:#3b0d14;">{name}</p>
          <p class="tx2" style="margin:0 0 12px;font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#8a3a2a;">{price}</p>
          <a href="#" style="font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:bold;color:#b3261e;text-decoration:none;">Comprar →</a>
        </td></tr></table>
      </td>"""
volcan = """<body class="bg-body" style="margin:0;padding:0;background:#fbe9dd;">
<div class="preheader">{preheader}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="bg-body" style="background:#fbe9dd;" bgcolor="#fbe9dd"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" class="container card" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;" bgcolor="#ffffff">
  <tr><td align="center" style="padding:16px 20px;background:#3b0d14;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:bold;letter-spacing:1px;color:#ffcf3a;" bgcolor="#3b0d14">🔥 ENVÍO GRATIS EN COMPRAS DESDE $10.000 · SOLO ESTE FINDE</td></tr>
  <tr><td style="background:#b3261e;" bgcolor="#b3261e">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>
      <td class="col px center-m" width="55%" valign="middle" style="width:55%;padding:36px 10px 36px 40px;font-family:Arial,Helvetica,sans-serif;">
        <p style="margin:0 0 6px;font-size:16px;font-weight:900;letter-spacing:3px;color:#ffcf3a;">VOLCÁN SNACKS</p>
        <h1 class="h1" style="margin:0 0 12px;font-size:40px;line-height:42px;font-weight:900;color:#ffffff;letter-spacing:-1px;">Nuevo<br>Extra Picante</h1>
        <p style="margin:0 0 22px;font-size:16px;line-height:24px;color:#ffe3d6;">El más picante que hicimos. Llevá 2 y el segundo sale <b style="color:#ffcf3a;">al 50%</b>.</p>
        {btn1}
      </td>
      <td class="col" width="45%" valign="bottom" align="center" style="width:45%;padding:20px 20px 0;">
        <img src="img/volcan-hero.jpg" width="230" alt="Bolsa de Volcán Extra Picante" style="width:230px;max-width:100%;height:auto;margin:0 auto;">
      </td>
    </tr></table>
  </td></tr>
  <tr><td class="px" style="padding:34px 32px 6px;" align="center">
    <h2 class="tx" style="margin:0 0 6px;font-family:Arial,Helvetica,sans-serif;font-size:24px;line-height:30px;font-weight:900;color:#3b0d14;">Probá toda la familia</h2>
    <p class="tx2" style="margin:0 0 22px;font-family:Arial,Helvetica,sans-serif;font-size:15px;line-height:22px;color:#8a3a2a;">Tres sabores, tres niveles de picante.</p>
  </td></tr>
  <tr><td class="px" style="padding:0 24px 10px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"><tr>""" + cards + """</tr></table></td></tr>
  <tr><td class="px" align="center" style="padding:26px 40px 6px;">
    <table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr>
      <td class="tag" style="padding:10px 18px;border-radius:10px;background:#3b0d14;font-family:'Courier New',monospace;font-size:20px;font-weight:bold;letter-spacing:3px;color:#ffcf3a;" bgcolor="#3b0d14">PICANTE50</td>
    </tr></table>
    <p class="tx2" style="margin:10px 0 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#8a3a2a;">Usá este código en la tienda online. Válido hasta el domingo.</p>
  </td></tr>
  """ + FOOT.format(brand="Volcán Snacks", c="#a07f73") + """
</table>
</td></tr></table>
</body>"""
volcan = volcan.replace("{btn1}", btn("Comprar ahora", "#ffcf3a", "#3b0d14", 200))
build("volcan-promo", "Volcán Snacks · Nuevo Extra Picante", "El más picante que hicimos: 2x1.5 solo este finde.", volcan_rules, volcan)

# ---------------------------------------------------------------- 3. Cometa: bienvenida
cometa_rules = [
  (".bg-body", "background:#0b0618 !important;"), (".card", "background:#160d2b !important;"),
  (".tx", "color:#f3eaff !important;"), (".tx2", "color:#c2b3df !important;"), (".foot", "color:#8a7fa6 !important;"),
  (".step", "background:#22163f !important;"), (".num", "background:#ffd166 !important;color:#10002b !important;"),
]
steps = ""
for i, (t, s) in enumerate([("Completá tu perfil", "Contanos tus sabores favoritos y te recomendamos combos."), ("Sumá estrellas", "Cada compra suma estrellas para canjear por galletitas."), ("Festejá tu cumple", "El día de tu cumple te regalamos una caja sorpresa.")], 1):
    steps += f"""<tr><td style="padding:0 0 12px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="step" style="background:#f6f0ff;border-radius:14px;" bgcolor="#f6f0ff"><tr>
      <td width="64" valign="top" style="width:64px;padding:18px 0 18px 18px;"><table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td class="num" align="center" style="width:38px;height:38px;border-radius:50%;background:#5a189a;font-family:Arial,Helvetica,sans-serif;font-size:17px;font-weight:900;color:#ffffff;" bgcolor="#5a189a">{i}</td></tr></table></td>
      <td valign="top" style="padding:18px 18px 18px 6px;font-family:Arial,Helvetica,sans-serif;"><p class="tx" style="margin:0 0 4px;font-size:17px;font-weight:bold;color:#2b1055;">{t}</p><p class="tx2" style="margin:0;font-size:14px;line-height:21px;color:#5f4b85;">{s}</p></td>
    </tr></table></td></tr>"""
cometa = """<body class="bg-body" style="margin:0;padding:0;background:#efe8fb;">
<div class="preheader">{preheader}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" class="bg-body" style="background:#efe8fb;" bgcolor="#efe8fb"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" class="container card" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;background:#ffffff;border-radius:16px;overflow:hidden;" bgcolor="#ffffff">
  <tr><td><img src="img/cometa-hero.jpg" width="600" alt="Galletita Cometa flotando en el espacio junto a un planeta" class="fluid" style="width:100%;max-width:600px;height:auto;"></td></tr>
  <tr><td class="px" align="center" style="padding:34px 44px 10px;font-family:Arial,Helvetica,sans-serif;">
    <p style="margin:0 0 8px;font-size:13px;font-weight:bold;letter-spacing:4px;color:#ff8fab;">COMETA COOKIES</p>
    <h1 class="h1 tx" style="margin:0 0 14px;font-size:34px;line-height:40px;font-weight:900;color:#2b1055;">¡Bienvenida a la galaxia, Sofi!</h1>
    <p class="tx2" style="margin:0 0 26px;font-size:16px;line-height:25px;color:#5f4b85;">Ya sos parte del Club Cometa. Para arrancar, te regalamos un <b>20% off</b> en tu primera caja.</p>
    {btn1}
  </td></tr>
  <tr><td class="px" style="padding:30px 44px 6px;"><h2 class="tx" style="margin:0 0 16px;font-family:Arial,Helvetica,sans-serif;font-size:20px;color:#2b1055;">Así funciona el club</h2>
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">""" + steps + """</table>
  </td></tr>
  """ + FOOT.format(brand="Cometa Cookies", c="#8a7fa6") + """
</table>
</td></tr></table>
</body>"""
cometa = cometa.replace("{btn1}", btn("Usar mi 20% off", "#5a189a", "#ffffff", 220, align='align="center"'))
build("cometa-bienvenida", "Cometa Cookies · Bienvenida al club", "Ya sos parte del Club Cometa: 20% off en tu primera caja.", cometa_rules, cometa)
print("ok")
