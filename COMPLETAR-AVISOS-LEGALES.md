# Completar los datos del responsable y del alojamiento

Completa los avisos con datos confirmados por quien publica. **No actives GA4 ni publiques si falta información esencial.** Esta guía se centra en el caso de España y no sustituye la revisión legal de la actividad concreta. No subas notas con datos privados, contratos o facturas al alojamiento público.

## 1. Abre los archivos que debes editar

En VS Code, pulsa **Archivo → Abrir carpeta** y elige esta web. Abre los archivos indicados y localiza las secciones con **Ctrl+F**. Busca también "pendiente", "borrador" y "antes de publicar".

- [aviso-legal.html](aviso-legal.html), en «Contacto y finalidad del sitio» e «Identificación del titular pendiente de confirmar».
- [politica-de-privacidad.html](politica-de-privacidad.html), en los apartados de contacto, finalidades y conservación.
- [politica-de-cookies.html](politica-de-cookies.html), en «Medición de visitas con Google Analytics 4» y los apartados sobre el alojamiento.

## 2. Identifica al titular y al responsable

1. Confirma con la persona o entidad que va a publicar quién es el **titular del sitio** y quién es el **responsable del tratamiento**, es decir, quién decide para qué y cómo se usan los datos. No des por hecho que son el alumno, el docente o el proveedor de alojamiento. Si no coinciden, distingue sus funciones.
2. Confirma el nombre legal o razón social y un medio de contacto operativo para ejercer derechos. Si hay delegado de protección de datos, confirma su canal. Lleva la identificación al **aviso legal** y la del responsable y el contacto a **privacidad**.
3. Si resulta aplicable el artículo 10 de la LSSI, comprueba los datos adicionales que procedan para esa actividad (por ejemplo, domicilio, NIF y datos registrales o profesionales, en su caso). No publiques un DNI escaneado, domicilio particular ni datos adicionales de alumnos por rutina. Si no sabes qué procede mostrar, deja el aviso pendiente.

## 3. Averigua qué hace el alojamiento y quién gestiona el correo

1. En el panel del alojamiento busca **Cuenta**, **Servicios**, **Facturación** o la ficha de tu plan. Anota en privado el dominio, el plan y la entidad jurídica que figura en el contrato o factura, no solo su marca comercial. Los nombres de los menús varían por proveedor.
2. Busca en la documentación del plan **Protección de datos**, **Acuerdo de tratamiento o DPA**, **Subencargados**, **Ubicación de datos** y **Registros / Logs**. Contrasta qué está realmente activado en el panel. Comprueba si hay CDN, protección antispam, correo u otro proveedor separado.
3. Comprueba qué registros de acceso y seguridad existen, para qué se usan, quién puede verlos y cuándo se eliminan. No des por hecho que no hay registros porque no haya formulario; anota la IP, la fecha o la ruta como datos recogidos **solo si se confirma**.
4. Comprueba dónde se tratan los datos, incluido el correo y GA4 si se activa. Si hay transferencias fuera del EEE, confirma su destino, garantías y cómo consultarlas. La ubicación física del servidor no basta para saber dónde tratan los datos otros proveedores. Si falta información, márcala como pendiente; no inventes plazos ni ubicaciones.
5. Si hay enlace de correo, confirma quién gestiona el buzón y qué ocurre con los mensajes. Un enlace `mailto:` abre la aplicación de correo; no equivale a un formulario que guarde datos en la web. No envíes mensajes reales como prueba.

Puedes anotar por separado **alojamiento**, **correo** y **analítica** en una ficha privada con estas columnas: servicio, proveedor, datos, finalidad, destinatarios, conservación, ubicación o transferencias y fuente de verificación.

## 4. Escribe el tratamiento real en el HTML

1. En **Responsable y contacto** o el apartado equivalente, sustituye los datos provisionales por los confirmados. En **Datos y finalidad**, describe por separado las consultas de correo, los registros del alojamiento que existan y GA4 si se activa. Para cada uso confirma base jurídica, conservación y destinatarios.
2. Para la **analítica opcional**, explica la finalidad, la participación de Google conforme a las condiciones aplicables, el consentimiento y cómo retirarlo. Comprueba el plazo seleccionado en la **propiedad GA4**: no lo confundas con los 180 días de duración configurados para las preferencias y las cookies en esta integración.
3. No uses el consentimiento de cookies para justificar automáticamente el tratamiento del correo o los registros del servidor. Revisa **Derechos**: cómo ejercer los que procedan, retirar el consentimiento cuando corresponda y reclamar ante la autoridad de control. Si se añade un formulario, pon información básica junto al botón de envío y un enlace directo a la información ampliada.
4. En **Política de cookies**, comprueba lo que instala el código y lo que pueda añadir el proveedor. Si activas GA4, comprueba en el navegador nombre, finalidad, proveedor y duración de cada tecnología relevante y ajusta el texto al resultado real.

## 5. Revisión antes de publicar

- Guarda los HTML con **Ctrl+S**. Abre la portada y otra página en el navegador y revisa el pie en móvil y escritorio. Los enlaces deben llevar al aviso, la privacidad y las cookies, aunque en esta web los tres apartados compartan archivo.
- Comprueba que no quedan datos provisionales ni contradicciones. Si faltan datos necesarios, mantén el aviso en revisión y la web sin publicar.
- Si vas a activar GA4, sigue [ACTIVAR-GA4.md](ACTIVAR-GA4.md) y comprueba en el dominio previsto que aceptar y rechazar tienen la misma visibilidad y que **Configurar cookies** permite retirar el permiso.

Fuentes: [AEPD, derecho de información](https://www.aepd.es/derechos-y-deberes/conoce-tus-derechos/derecho-de-informacion), [RGPD, artículo 13](https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX%3A32016R0679), [LSSI, artículos 10 y 22](https://www.boe.es/buscar/act.php?id=BOE-A-2002-13758) y [AEPD, guía de cookies](https://www.aepd.es/guias/guia-cookies.pdf).
