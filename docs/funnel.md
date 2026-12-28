# Registro y demo en GA4

Los eventos llegan a `G-6WRH41HYEP` mediante la etiqueta de Google del sitio. No hace falta crear disparadores en GTM para estos eventos. Los pasos detallados se envían cuando la persona acepta las cookies publicitarias. Los conteos agregados de `/admin/metrics` conservan su alcance y sirven para comparar la tendencia general.

| Evento | Qué mide | Parámetros para desglosar |
| --- | --- | --- |
| `atende_cta_click` | Clic para ir a Demo, al formulario, a Precios, a la app, a planes, a WhatsApp o a email | `destination`, `placement` |
| `atende_funnel_view` | Visita visible a Demo o al menos el 20 % del elemento medido en pantalla | `funnel_step` con `signup_hero`, `demo_page`, `demo_form`, `pricing_plans` o `pricing_calculator`. En el formulario de demo incluye `task_prefilled` |
| `atende_signup_form_start` | Primera edición del campo del inicio | |
| `atende_signup_start` | Salida hacia `/empezar` desde el formulario o un enlace | `placement` y, para el formulario, `description` con `filled` o `empty` |
| `atende_signup_return` | WorkOS confirmó una cuenta nueva o el registro siguió con una cuenta que ya existía | `signup_outcome` con `created` o `returning`. La app informa el segundo caso desde `/empezar` |
| `sign_up` | WorkOS confirmó que la cuenta se creó durante ese registro | `method` con `workos` |
| `atende_demo_form_start` | Primera edición, intento de envío o apertura del contexto opcional | |
| `atende_demo_field` | Primera edición de cada campo | `field_name` |
| `atende_demo_context_open` | La persona abrió el contexto opcional | |
| `atende_demo_attempt` | Intento de preparar el borrador, incluso si falla la validación | `channel` |
| `atende_demo_validation` | El navegador marcó un campo al validar | `field_name`, `validation_reason` |
| `atende_demo_prepared` | Los campos requeridos pasaron la validación y el borrador quedó listo | `channel` |
| `atende_demo_channel` | La web intentó abrir un canal de contacto | `channel`, `contact_method` con `draft`, `reopen`, `direct` o `assistant`, y `placement` para enlaces |
| `atende_message_copy` | El navegador confirmó que copió un modelo de la guía al portapapeles | `template_number` según el orden de la guía, desde 1. No se envía el texto |
| `atende_pricing_estimate` | La calculadora produjo su primera estimación válida | |

Los eventos en Demo también tienen `demo_source` cuando llegaron con un rubro o procedencia reconocida por la web. Los eventos personalizados usan la ruta canónica y parámetros acotados. Los textos de los borradores y del registro quedan fuera de esos eventos.

## Exploraciones

- **Registro general.** `atende_signup_start` → `sign_up`. Agregá un segmento con `atende_signup_return` y `signup_outcome = returning` para identificar a quienes siguieron con una cuenta existente. Para analizar el formulario del inicio, mirá `atende_funnel_view` con `funnel_step = signup_hero` → `atende_signup_form_start` → `atende_signup_start` con `placement = home-hero` → `sign_up`. El formulario permite continuar vacío, por lo que el primer paso puede ir directo a `atende_signup_start`.
- **Demo a medida.** `atende_funnel_view` con `funnel_step = demo_page` → `atende_funnel_view` con `funnel_step = demo_form` → `atende_demo_form_start` → `atende_demo_attempt` → `atende_demo_prepared` → `atende_demo_channel` con `contact_method = draft`. Contá los accesos directos y las reaperturas por separado. Para encontrar campos problemáticos, cruzá `atende_demo_validation` por `field_name`, `validation_reason` y dispositivo.
- Usá pasos seguidos indirectamente y compará dispositivo, página de destino y campaña de la sesión. Una caída señala dónde se interrumpió el recorrido observado. Los pasos del formulario de WorkOS y el envío final desde WhatsApp o email quedan fuera del sitio.

En GA4, registrá las dimensiones personalizadas de alcance Evento que vayas a usar, por ejemplo `funnel_step`, `placement`, `destination`, `field_name`, `validation_reason`, `channel`, `contact_method` y `signup_outcome`. Marcá `sign_up` como evento clave para informar altas. La acción de conversión que ya usa Google Ads conserva su señal de intención. El evento anterior de GA4 `generate_lead` deja de emitirse desde estos recorridos.

[Exploración de embudos](https://support.google.com/analytics/answer/9327974) · [Dimensiones personalizadas](https://support.google.com/analytics/answer/14240153) · [Eventos recomendados](https://developers.google.com/analytics/devguides/collection/ga4/reference/events)

## Guías de turnos

El contenedor de Google solo carga en el origen público de la web. Los eventos de copia requieren consentimiento. Para distinguir los modelos, cruzá la página de la guía con `template_number`. Una copia no demuestra que se haya enviado un mensaje. El buscador filtra títulos, temas y etiquetas en el navegador y no registra el texto de búsqueda.

Las referencias `dar-turnos`, `mensajes-turnos`, `guia-recordatorios` y `recordatorios` identifican las páginas de origen de las demos. Compará los clics de esas páginas con los formularios iniciados y borradores preparados por `demo_source`. Si el visitante cambia de tarea, el borrador conserva la referencia y describe la nueva elección.

## Recorridos de venta

- En el inicio, solo una selección manual de Turnos, Pedidos o Reservas completa la tarea de «Pedí una demo». La rotación por sí sola no asigna una tarea. El campo de negocio es opcional y se envía al registro.
- En las páginas de rubro y solución, los enlaces del encabezado y del pie conservan el mismo contexto que el cuerpo. En Demo vuelven al formulario sin borrar lo escrito. Desde Precios el borrador pide también el presupuesto de la conexión.
- En Demo podés recorrer los ejemplos sin tocar el formulario. «Usar esta tarea» completa la selección, conserva los datos del negocio y descarta un borrador anterior si cambió la tarea. La referencia del mensaje sigue indicando la página de origen.
- Para seguir la prueba desde Precios, separá los inicios de registro con `placement` igual a `pricing-trial` o `pricing-estimate-trial`. Este último aparece cuando el volumen cabe en un plan con IA del catálogo. Desde Demo usá `demo-trial`. Los tres suman a `to_signup` en las métricas agregadas.
- Compará la proporción de visitas que llegan a `sign_up` y a `atende_demo_prepared` por separado, por dispositivo y por campaña. Para saber cuántas consultas llegaron de verdad, contrastá los borradores con los pedidos recibidos por el equipo.
