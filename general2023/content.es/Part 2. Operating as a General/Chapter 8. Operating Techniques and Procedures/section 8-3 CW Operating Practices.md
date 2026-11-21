---
chapter: "8"
section: "8.3"
questions: ["G2B04", "G2C04", "G2C06", "G2C05", "G2C02", "G2C03", "G2C07", "G2C10", "G2C09", "G2C01"]
status: publish1
---

### Sección 8.3: Prácticas de operación en CW

Un contacto en CW puede contener solo unas pocas líneas de información: indicativos, un reporte, nombres y ubicaciones. Unos códigos cortos indican cuándo responder, piden una velocidad más lenta o confirman lo que recibiste. Aprender esas señales junto con el código te ayuda a seguir el contacto como una conversación.

Como CW usa un ancho de banda estrecho, es útil cuando las señales son débiles o la banda está congestionada. Puedes transmitir a mano y copiar de oído a la velocidad que ambos operadores puedan seguir.

#### Cómo encontrar y sintonizar una señal

Los contactos de CW independientes necesitan mucha menos separación de frecuencia que las conversaciones en SSB:

> **Información clave:** Al seleccionar una frecuencia de transmisión en telegrafía (CW), debe utilizarse una separación mínima de 150 Hz a 500 Hz de otras estaciones para reducir al mínimo la interferencia a las estaciones en frecuencias cercanas. {{< link id="G2B04" >}}

La separación adecuada depende de la intensidad de la señal, la velocidad de transmisión y el filtrado del receptor. Escucha antes de escoger una frecuencia y deja más espacio cuando las señales cercanas todavía interfieren.

La verificación de uso de la frecuencia que se presentó en la sección anterior tiene una forma corta en CW:

> **Información clave:** El código Q “QRL?” significa “¿Estás ocupado?” o “¿Está en uso esta frecuencia?”. {{< link id="G2C04" >}}

Los códigos Q son grupos de tres letras que se usan para afirmaciones y preguntas comunes; ahorran tiempo sin que los operadores tengan que deletrear cada petición.

La separación mantiene aparte los contactos independientes. En cambio, cuando contestas a una estación que espera una respuesta en su propia frecuencia, quieres que tu transmisor coincida con ella:

> **Información clave:** En CW, “batido cero” (“zero beat”) significa ajustar la frecuencia de transmisión a la frecuencia de una señal recibida. {{< link id="G2C06" >}}

Dos señales en la misma frecuencia tienen una diferencia, o frecuencia de batido, de cero. Un transceptor moderno usa un desplazamiento de tono de CW (“CW pitch”) para que todavía puedas escuchar la señal igualada. Sigue su procedimiento para igualar el tono recibido con un tono de referencia (“spot”) o para usar un indicador de sintonía de CW. Por ejemplo, con un tono de referencia de 600 Hz, sintonizas la señal recibida hasta ese tono, no hasta el silencio. Verifica que el “split” u otros desplazamientos de frecuencia no estén separando sin querer la transmisión de la recepción.

#### Cómo escoger una velocidad que ambas estaciones puedan copiar

La velocidad de un CQ te ayuda a decidir cómo contestar:

> **Información clave:**
> - La mejor velocidad para responder a un CQ en código Morse es la velocidad más rápida a la que te sientas cómodo recibiendo, pero no más rápida que la del CQ. {{< link id="G2C05" >}}
> - El código Q “QRS” le pide a la otra estación que transmita más despacio. {{< link id="G2C02" >}}

Si la estación llama a 15 palabras por minuto y tú copias cómodamente a 12, contesta a 12. Si puedes copiar a 25, de todos modos contesta a no más de 15. Transmitir más rápido de lo que puedes recibir puede provocar una respuesta que no podrás seguir.

Puedes pedirle al otro operador que baje la velocidad durante el contacto. Para el examen, reconoce la petición de transmitir más despacio, aunque el banco de preguntas en inglés la escribe como “QRS?” (la versión en español la muestra como “QRS”). Formalmente, QRS significa “Transmita más despacio”, mientras que QRS? pregunta “¿Transmito más despacio?”. También importa un buen espaciado entre letras y palabras; hacer más lentos los elementos individuales pero juntar las palabras no hace que el intercambio sea fácil de copiar.

#### Turnarse y dar reportes

Los operadores de CW usan *prosignos*, o señales de procedimiento, para manejar un intercambio. Un prosigno combina sus letras escritas en un solo patrón Morse continuo, sin la pausa normal entre letras. Los códigos Q como QRS, en cambio, se envían como letras separadas.

Al final de una llamada general, K invita a responder. Cuando le hablas a una estación en particular, KN deja más claro a quién le cedes el turno:

> **Información clave:** Cuando un operador de CW envía “KN” al final de una transmisión, significa que escucha solo a una o varias estaciones específicas. {{< link id="G2C03" >}}

SK marca el final de un contacto. Estas señales organizan el intercambio; no reemplazan tu indicativo.

El reporte de señal añade un elemento al reporte de voz de la sección anterior. RST informa la legibilidad (“readability”), la intensidad (“strength”) y el tono (“tone”). El tono va del 1 al 9, y el 9 describe un tono puro. Por lo tanto, un reporte de 579 significa perfectamente legible, intensidad 7 y tono puro.

> **Información clave:** Una “C” añadida a un reporte RST de CW indica una señal gorjeante (“chirpy”) o inestable. {{< link id="G2C07" >}}

Un gorjeo (“chirp”) es un cambio en la frecuencia de la señal durante un elemento Morse; escuchas cómo cambia el tono. Reportarlo le da a la estación que transmite una razón para revisar su equipo.

También puedes describir un problema de tu lado:

> **Información clave:** El código Q “QRN” significa “La estática me da problemas”. {{< link id="G2C10" >}}

Eso le dice a quien transmite por qué puedes necesitar una repetición aunque su señal esté bien en lo demás. Después de recibir y entender la información, acusa recibo:

> **Información clave:** El código Q “QSL” significa “He recibido y entendido”. {{< link id="G2C09" >}}

Si se te escapó parte de la transmisión, pídela de nuevo antes de acusar recibo.

#### Un intercambio corto en CW

Esta es una posible apertura. DE significa “de” (“from”), NAME presenta el nombre del operador y QTH presenta la ubicación. Las letras que se muestran para KN se envían juntas como prosigno.

> **W1ABC llama:** CQ CQ DE W1ABC W1ABC K
>
> **W2XYZ contesta:** W1ABC DE W2XYZ W2XYZ K
>
> **W1ABC responde:** W2XYZ DE W1ABC RST 579 NAME ALEX QTH DENVER KN

La última línea se dirige a W2XYZ, identifica a W1ABC y da el reporte, el nombre y la ubicación antes de invitar a W2XYZ a responder. W2XYZ puede acusar recibo con QSL y devolver el mismo tipo de información.

Al cierre, identifica tu estación y usa SK para marcar el final del contacto. También puede que escuches 73, que significa “saludos cordiales”. Un contacto corto a una velocidad manejable basta para practicar la secuencia completa.

#### Escuchar entre elementos

Normalmente, un operador espera a que la otra estación termine antes de responder. El “break-in” completo añade una forma de que la estación receptora capte antes la atención de quien transmite:

> **Información clave:** En la telegrafía con “break-in” completo (QSK), las estaciones transmisoras pueden recibir entre elementos y caracteres de código. {{< link id="G2C01" >}}

El radio vuelve a recepción durante las breves pausas entre los elementos transmitidos. Durante esas pausas, quien transmite puede escuchar una respuesta de la otra estación, lo que le indica que debe parar y escuchar. Esto es una conmutación rápida entre transmisión y recepción, no una operación dúplex completa simultánea.

![Una línea de tiempo va de izquierda a derecha. La fila de transmisión muestra un punto, una raya más larga y otro punto. En la fila de recepción, unos bloques llenan las pausas entre esos elementos y siguen al punto final. El “break-in” completo permite que el operador escuche una respuesta durante esas pausas. La transmisión y la recepción se alternan; no ocurren al mismo tiempo. Los intervalos de conmutación están simplificados.](../../../images/s8-3-cw-break-in-timing-es.svg)
{.img-centered .img-xlarge .img-mobile-full caption="El “break-in” completo te permite escuchar entre los elementos Morse. Los intervalos de conmutación están simplificados."}

Antes de activar QSK con un amplificador, confirma que todo el sistema de transmisión puede manejar la conmutación necesaria, usando las precauciones de la [Sección 7.4]({{% pageref "7.4" %}}).
