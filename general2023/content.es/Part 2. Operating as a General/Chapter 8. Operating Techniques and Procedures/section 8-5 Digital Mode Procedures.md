---
chapter: "8"
section: "8.5"
questions: ["G2E01", "G2E05", "G2E15", "G2E04", "G2E12", "G2E13", "G2E02", "G2E09", "G2E10", "G2E03"]
status: publish1
---

### Sección 8.5: Procedimientos en modos digitales

No todos los contactos digitales siguen el mismo patrón. RTTY permite que dos operadores se escriban uno al otro, FT8 usa intercambios cortos y estructurados, y un portal (“gateway”) de mensajería puede entregar correo electrónico.

#### Una conversación por teclado con RTTY

Cuando sintonizas una estación de RTTY, lee suficiente texto entrante para saber si el operador está llamando CQ o si ya está hablando con alguien. Si la señal llega fuerte pero el texto sale ilegible, lo primero que debes verificar es qué banda lateral estás usando.

> **Información clave:** Al transmitir señales RTTY a través de AFSK con un transmisor SSB, normalmente se utiliza LSB. {{< link id="G2E01" >}}

Con AFSK, el transmisor coloca los tonos de audio por encima de su frecuencia de dial en USB o por debajo de ella en LSB. Cambiar de banda lateral invierte el orden de las frecuencias de marca y espacio en el aire. Si el texto sigue saliendo ilegible en la banda lateral esperada, la [Sección 7.5]({{% pageref "7.5" %}}) te guía por el ajuste Reverse del software, el desplazamiento de tono (“shift”) y la velocidad en baudios.

Una vez puedas copiar un CQ, envía el indicativo de quien llama y el tuyo, y luego haz una pausa para esperar respuesta. Pueden intercambiar reportes de señal, nombres y ubicaciones y ver hacia dónde va la conversación.

#### Un contacto estructurado con FT8

FT8 está diseñado en torno a intercambios breves y estructurados, en lugar de conversaciones libres. El software maneja gran parte de la secuencia, pero tú sigues escogiendo a quién llamar y verificando que cada respuesta esté dirigida a ti.

FT8 y varios modos relacionados comparten una convención de banda lateral. Dentro de la zona digital de 20 metros que se presentó antes en este capítulo, FT8 tiene un punto de encuentro común:

> **Información clave:**
> - USB es la banda lateral estándar para las señales JT65, JT9, FT4 y FT8 cuando se utiliza AFSK. {{< link id="G2E05" >}}
> - Una ubicación común para FT8 es aproximadamente entre 14.074 MHz y 14.077 MHz. {{< link id="G2E15" >}}

La convención de USB se mantiene aun en las bandas donde la voz en SSB normalmente usa LSB. La etiqueta del modo de datos de un radio puede variar, así que sigue las instrucciones del software y del radio para la configuración adecuada basada en USB.

Para FT8 en 20 metros, el ajuste de dial usual en USB es 14.074 MHz. Las señales individuales ocupan distintas posiciones por encima de esa frecuencia dentro de la banda de paso de audio que muestra la cascada (“waterfall”). Por ejemplo, un desplazamiento de audio de 1,500 Hz coloca una señal transmitida cerca de 14.0755 MHz. Escoger otra posición dentro de esa banda de paso no es lo mismo que cambiar la frecuencia del dial del radio.

La sincronización determina cuándo usar esa posición:

> **Información clave:** Al responder a una estación llamando CQ usando FT8, busca una frecuencia libre durante la franja de tiempo alterna de la estación que llama. {{< link id="G2E04" >}}

Si la estación llama en un período de 15 segundos, tu respuesta va en el período siguiente, cuando ella está recibiendo. Observa la actividad en ambos períodos antes de escoger tu posición de transmisión. Una frecuencia que se ve libre durante el CQ puede estar ya ocupada por alguien que transmite en el período opuesto.

![Dos filas de estaciones comparten una línea de tiempo marcada en cero, quince y treinta segundos. Durante el primer período de quince segundos, la estación A llama CQ mientras la estación B recibe. Durante el período siguiente, la estación B responde mientras la estación A recibe. Cada barra de transmisión termina antes de que termine su período de quince segundos. Las estaciones usan períodos opuestos y cada una tiene que escoger una frecuencia de transmisión que esté libre durante su propio período.](../../../images/s8-5-ft8-turn-taking-es.svg)
{.img-centered .img-xlarge .img-mobile-full caption="Las estaciones de FT8 se turnan en períodos opuestos de 15 segundos. Cada transmisión termina antes de que termine su período. Escoge una frecuencia de transmisión que esté libre durante el período que vas a usar."}

Tu respuesta puede usar una frecuencia de audio distinta de la de quien llama, siempre que se mantenga dentro de la banda de paso que la otra estación está recibiendo. Verifica tanto el período de transmisión seleccionado como el marcador que muestra tu frecuencia de transmisión en la cascada.

Un intercambio normal establece los indicativos, pasa los reportes de señal y acusa recibo. Deja que la secuencia termine y verifica el resultado antes de anotar el contacto en el registro. Si las respuestas faltan constantemente, repasa las verificaciones de sincronización y de nivel de señal de la [Sección 7.5]({{% pageref "7.5" %}}) en lugar de subir la potencia de inmediato.

#### Cómo enviar mensajes por Winlink

Winlink ofrece otra opción: enviar un mensaje escrito a través de una red para que el destinatario lo recoja más tarde, de forma muy parecida al correo electrónico común. Le puede servir a un operador que tiene conexión por radio pero no tiene acceso local a internet:

> **Información clave:**
> - Winlink es una red inalámbrica de radioaficionado para enviar y recibir correo electrónico en Internet, una forma de radio-paquete (“packet radio”) y una red inalámbrica capaz de operar tanto en las bandas de VHF como en HF. {{< link id="G2E12" >}}
> - Un Servidor de Mensajes Remotos de Winlink también se conoce como portal (“gateway”). {{< link id="G2E13" >}}
> - VARA es un protocolo digital usado en Winlink. {{< link id="G2E02" >}}

Cuando envías un mensaje por Winlink, tu estación usa un protocolo como VARA para llevarlo por radio hasta un portal. En el ejemplo de abajo, el portal reenvía el mensaje por internet al destinatario. Winlink también puede entregar mensajes solo por radio si hay una ruta disponible. Las reglas sobre estaciones automáticas y mensajes que se cubren en el próximo capítulo siguen aplicando.

![De izquierda a derecha, una computadora y un radio representan tu estación; un radio conectado a equipo de red representa el portal (“gateway”), también llamado RMS; y un sobre en la pantalla de una computadora representa al destinatario del correo electrónico. Un símbolo de ondas de radio identifica el enlace de radio bidireccional, que usa un protocolo compatible como VARA. Un globo terráqueo identifica el enlace bidireccional por internet desde el portal hasta el destinatario. Winlink es el sistema de mensajería, no un dispositivo aparte ni otro nombre para VARA. Esto muestra una ruta de Winlink; también son posibles rutas solo por radio cuando estén disponibles.](../../../images/s8-5-winlink-message-path.svg)
{.img-centered .mw-70 .img-mobile-full caption="Una ruta de Winlink conectada a internet: tu estación (izquierda) intercambia mensajes por radio con un portal (centro), que se conecta por internet con el destinatario del correo electrónico (derecha). Las flechas muestran mensajes que viajan en ambas direcciones."}

Al escoger un portal, busca uno que admita tanto tu banda como un protocolo que tu estación pueda usar. Si escoges uno que usa PACTOR, escucha por si ya hay una transferencia en curso.

> **Información clave:** No es posible unirse a un contacto PACTOR existente; las conexiones PACTOR se limitan a dos estaciones. {{< link id="G2E09" >}}

Si escuchas un intercambio, espera a que termine o escoge otro portal. Enviar tu indicativo por encima de una conexión activa puede interrumpir la transferencia.

#### Cómo establecer y verificar la conexión

El listado del portal da su indicativo, su frecuencia y sus instrucciones de operación. Una vez tus ajustes coincidan y escuches el canal libre, estás listo para conectarte.

> **Información clave:** Una forma de establecer contacto con una estación portal (“gateway”) de un sistema de mensajería digital es transmitir un mensaje de conexión en la frecuencia publicada de la estación. {{< link id="G2E10" >}}

El software de mensajería envía esa solicitud usando el protocolo seleccionado, y el portal responde automáticamente. Espera a que el software muestre si la conexión por radio tuvo éxito antes de esperar una transferencia de mensajes.

Los protocolos con conexión pueden pedir que se vuelvan a enviar los datos dañados o perdidos. Eso ayuda a completar una transferencia, pero la interferencia puede impedir que avance:

> **Información clave:** La interferencia en una transmisión de PACTOR o VARA puede causar reintentos o desenganches (“timeouts”) frecuentes, pausas largas en la transmisión del mensaje o fallo en el establecimiento de una conexión entre estaciones. {{< link id="G2E03" >}}

Escucha si hay otra actividad, verifica la configuración y, cuando haga falta, prueba otro portal o frecuencia alterna adecuada. Los intentos repetidos de conexión en un canal ocupado pueden empeorar el problema.

Espera el resultado de la transferencia antes de desconectarte. Que el mensaje se suba con éxito significa que el portal lo aceptó; no significa necesariamente que la persona a quien va dirigido lo haya leído. Cuando importa que se reciba, coordina un acuse de recibo por parte del destinatario.

En una emergencia, el mejor método es el que puede llevar la información necesaria a las personas que pueden usarla, con una forma de confirmar que llegó.
