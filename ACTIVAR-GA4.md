# Activar Google Analytics 4 (GA4)

La web ya está preparada. **No se carga Google Analytics hasta que introduces el ID de medición y el visitante acepta.** Antes de activarlo para público real, completa [los avisos legales y los datos del alojamiento](COMPLETAR-AVISOS-LEGALES.md).

## 1. Crear la propiedad de pruebas

1. Abre [Google Analytics](https://analytics.google.com/) e inicia sesión con la cuenta de clase. Pulsa **Administrar**, en el engranaje de la parte inferior izquierda.
2. Si no tienes cuenta de Analytics, pulsa **Crear → Cuenta**, pon un nombre, revisa qué datos compartes y pulsa **Siguiente**. Si ya hay cuenta de clase, selecciónala; no crees otra.
3. En **Administrar → Crear → Propiedad**, da un nombre reconocible a la propiedad (por ejemplo, "Web de práctica GA4"). Elige la zona horaria y moneda de los informes y pulsa **Siguiente**. Completa las preguntas sobre el proyecto y sus objetivos y pulsa **Crear**. Si aparecen términos o una adenda de tratamiento, debe revisarlos y aceptarlos quien esté autorizado.
4. Si ya existe la propiedad de pruebas, selecciónala arriba. Si no puedes crear o cambiar los ajustes, pide acceso al administrador. Para editar la configuración de una etiqueta, necesitas permiso de **Editor** o superior en la propiedad.

La cuenta agrupa propiedades; la propiedad contiene los informes; un flujo web es la entrada de datos de una web concreta. Usa la propiedad de prácticas que se te indique, no la de un negocio.

## 2. Crear el flujo web y obtener el ID de la etiqueta

1. En **Administrar**, dentro de los ajustes de la propiedad, abre **Recogida y modificación de datos → Flujos de datos → Añadir flujo → Web**. Si el asistente de alta ya muestra las plataformas, selecciona **Web**. Si el flujo ya existe, ábrelo sin duplicarlo.
2. Escribe la URL de la web. Elige el protocolo correcto y no repitas `https://` si ya se eligió en el desplegable. En **Nombre del flujo**, escribe un nombre que te permita reconocer el proyecto.
3. Abre el engranaje de **Medición mejorada**. Para empezar basta con medir visitas a páginas; desactiva los eventos adicionales que no necesites. No envíes nombres, correos, teléfonos ni otros datos identificativos en URLs, parámetros o eventos.
4. Pulsa **Crear flujo** (en algunos asistentes, **Crear y continuar**). En **Detalles del flujo web**, copia el **ID de medición que empieza por `G-`**. No copies el ID numérico del flujo ni los identificadores `GT-`, `GTM-` o `AW-`.
5. Si quieres ver el fragmento que propone Google, entra en **Etiqueta de Google → Ver instrucciones de etiquetas → Instalar manualmente**. **No pegues ese fragmento.** En esta web solo hace falta el ID `G-`; el código existente controla cuándo se carga la etiqueta.

## 3. Poner el ID una sola vez en el proyecto

1. En VS Code pulsa **Archivo → Abrir carpeta** y selecciona la carpeta de esta web.
2. Abre [analytics-config.js](analytics-config.js), junto a `index.html`. Busca `window.MF0952_GA4_ID = "";`.
3. Pega tu ID entre las comillas y guarda con **Ctrl+S**. Este es un ejemplo de formato, no un ID utilizable:

   ```js
   window.MF0952_GA4_ID = "G-XXXXXXXXXX";
   ```

4. No pegues la etiqueta ni en el HTML ni en Google Tag Manager. Todas las páginas ya leen el mismo archivo. Si estás usando una copia que alguien modificó, busca `googletagmanager.com/gtag/js` y tu ID con **Ctrl+Mayús+F**. El cargador previsto está en `analytics-consent.js`, no repetido en cada HTML.

## 4. Probar sin saltarte el consentimiento

1. Abre la web servida por **HTTP o HTTPS** en una sesión privada nueva. Para visualizarla en local puedes usar WampServer; **no abras el HTML con doble clic** (`file://` no activa la integración). Para una prueba final usa la URL HTTPS prevista.
2. Pulsa **F12 → Red**. Recarga sin tocar el aviso y busca `gtag/js` y `collect`: **no deben aparecer solicitudes de medición**. Elige **Rechazar analítica**, cambia de página y repite la comprobación.
3. En el pie, entra en **Configurar cookies → Aceptar analítica**. Ahora debe verse una sola carga de la etiqueta por página; más de una petición de eventos no significa por sí sola que la etiqueta esté duplicada.
4. En Analytics abre la propiedad correcta y ve a **Informes → En tiempo real**. Haz una visita de prueba y busca actividad o el evento `page_view`. Aquí sí necesitas un ID real de prácticas. Los informes normales pueden tardar más que En tiempo real.
5. Pulsa **Configurar cookies → Rechazar analítica** y deja que la web se recargue. Borra la lista de **Red** y visita otra página: no deben salir nuevas peticiones de medición. La retirada no borra los datos enviados antes de retirar.

| Si ves esto | Comprueba esto |
| --- | --- |
| No aparece el panel al llegar | Revisa que la dirección sea HTTP/HTTPS, que guardaste el ID y que no existe una decisión anterior. Si ya elegiste, usa **Configurar cookies** en el pie. |
| No aparecen datos al aceptar | Comprueba el ID, la propiedad, el flujo y la pestaña **Red**. Prueba en un perfil de clase sin extensiones de bloqueo. |
| Se carga la etiqueta antes de aceptar o tras rechazar | No publiques esa integración. Revisa etiquetas duplicadas, gestores de etiquetas y servicios añadidos por el alojamiento. Deja el ID vacío hasta resolverlo. |
| Quieres desactivar la integración | Deja el ID vacío en `analytics-config.js`. Si ya hay una copia desplegada, actualízala solo cuando proceda y verifica desde una sesión nueva. Esto no elimina etiquetas ajenas al proyecto. |

Fuentes: [Crear la propiedad y el flujo web](https://support.google.com/analytics/answer/14183469?hl=es), [localizar el ID de medición](https://support.google.com/analytics/answer/9539598?hl=es) y [modo de consentimiento básico](https://developers.google.com/tag-platform/security/concepts/consent-mode).
