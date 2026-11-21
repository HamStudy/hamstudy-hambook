---
chapter: "3"
section: "3.2"
questions: ["G8A01", "G8C11", "G8A09", "G8A12", "G8A06", "G8C04", "G8C12", "G8C08", "G8C02", "G8C07", "G8C15", "G8C10", "G8C05", "G8C06", "G8C03", "G8C09", "G8C16"]
status: publish1
---

### Sección 3.2: Modos y señales digitales

En una señal de voz analógica, los cambios en la onda de RF siguen el sonido que quieres enviar. Un modo digital, en cambio, representa la información con opciones discretas: una frecuencia u otra, por ejemplo, o una de varias posiciones de fase. El receptor tiene que reconocer esas opciones y convertirlas de nuevo en datos.

Eso abre la puerta a varios tipos de comunicación. El radioteletipo (RTTY) puede llevar una conversación escrita, FT8 intercambia mensajes cortos y estructurados con niveles de señal bajos, y los sistemas de radio por paquetes (“packet radio”) pueden pasar mensajes con dirección de destino a través de una red. No todos ofrecen la misma velocidad, flexibilidad o protección contra errores. Un contacto ruidoso en RTTY puede producir caracteres ilegibles; otros protocolos añaden verificaciones, corrección o retransmisión para mejorar la confiabilidad.

La base útil es entender cómo la información se convierte en una señal, cómo los bits representan caracteres y qué pasa cuando algunos de esos bits llegan incorrectos. La configuración de la estación y los procedimientos al aire se basan en estas ideas en las Secciones [7.5]({{% pageref "7.5" %}}) y [8.5]({{% pageref "8.5" %}}).

#### Técnicas básicas de modulación digital

Los modos digitales se basan en los mismos principios de modulación que aprendimos en la sección anterior, pero los aplican de formas precisas y controladas por computadora para representar datos digitales.

Un **bit** es un dígito binario, 0 o 1. Un **símbolo** es un estado de la señal enviado durante un intervalo de tiempo definido. Un símbolo puede representar un bit o varios bits. El **baudio** cuenta símbolos por segundo.

##### Manipulación por desplazamiento de frecuencia (FSK)

Uno de los métodos de modulación digital más sencillos alterna entre dos frecuencias para representar los dígitos binarios 0 y 1. Es como tener un sistema de FM muy preciso y controlado por computadora que salta al instante entre frecuencias exactas en lugar de variarlas gradualmente.

> **Información clave:**
> - La modulación FSK binaria directa se genera cambiando la frecuencia de un oscilador directamente con una señal de control digital. {{< link id="G8A01" >}}
> - Las dos frecuencias separadas de una señal FSK se identifican como marca y espacio. {{< link id="G8C11" >}}

Un receptor identifica cada bit detectando cuál de las dos frecuencias está presente. Los nombres “marca” (“mark”) y “espacio” (“space”) vienen de la telegrafía, donde “marca” significaba que había señal y “espacio” significaba que no había señal. En FSK, “marca” representa un “1” binario y “espacio” representa un “0” binario.

![FSK binaria usa dos frecuencias. Aquí, el tiempo avanza de izquierda a derecha a través de ocho intervalos de símbolo iguales. En este ejemplo, la frecuencia superior es la marca, que representa uno; la frecuencia inferior es el espacio, que representa cero. Los bits son uno, cero, uno, uno, cero, cero, uno, cero. La frecuencia se mantiene igual a lo largo de los dos unos seguidos y de los dos ceros seguidos. Solo cambia cuando cambia el valor del bit. La posición vertical representa la frecuencia, no la fuerza de la señal: el estado de espacio también transmite un tono.](../../../images/s3-2-fsk-modulation-es.svg)
{.img-centered .mw-70 .img-mobile-full caption="FSK binaria envía una de dos frecuencias durante cada intervalo de símbolo. La posición vertical indica frecuencia, no amplitud."}

##### FSK avanzada: múltiples tonos

¿Por qué quedarse en dos tonos? Los modos digitales modernos amplían la FSK básica usando más frecuencias.

> **Información clave:** El tipo de modulación que usa FT8 es la manipulación por desplazamiento de frecuencia de 8 tonos. {{< link id="G8A09" >}}

Con 8 tonos distintos, cada símbolo de datos puede representar 3 bits codificados (ya que 2³ = 8 combinaciones posibles). ¡Es como tener una escala musical de 8 notas en la que cada nota lleva información! FT8 envía un tono a la vez; su secuencia también incluye información de sincronización y de corrección de errores.



##### Manipulación por desplazamiento de fase (PSK)

En lugar de cambiar la frecuencia como FSK, PSK sigue otro enfoque: cambia la fase de la portadora para representar datos. ¿Recuerdas nuestra analogía de la rueda que gira de la [Sección 1.2]({{% pageref "1.2" %}})? PSK funciona controlando exactamente cuándo empieza cada “vuelta de la rueda”.

PSK binaria (BPSK) usa dos posiciones de fase: piensa en ello como empezar cada ciclo “a tiempo” o “medio ciclo tarde”. La “B” de BPSK viene de “Binary” (binaria), lo que significa que usa dos estados, igual que FSK binaria usa dos frecuencias.

Para lograr aún más eficiencia, podemos usar más posiciones de fase:

> **Información clave:** La modulación QPSK es una modulación en la cual los datos digitales se transmiten usando desplazamientos de fase de 0, 90, 180 y 270 grados para representar los pares de bits. {{< link id="G8A12" >}}

La “Q” viene de “Quadrature” (cuadratura), que se refiere a una relación de 90 grados; QPSK usa cuatro posiciones de fase. Cada posición de fase representa una combinación única de 2 bits: 00, 01, 10 o 11.

![Cuatro puntos alrededor de un círculo muestran las cuatro posiciones de fase posibles de QPSK, separadas por 90 grados. En este ejemplo, cero grados representa cero cero; 90 grados representa cero uno; 180 grados representa uno uno; y 270 grados representa uno cero. Todos los puntos están a la misma distancia del centro: lo que cambia son sus ángulos, no sus distancias. Cuatro estados de fase distintos permiten que cada símbolo identifique uno de cuatro pares de bits, lo que equivale a dos bits de información.](../../../images/s3-2-qpsk-constellation.svg)
{.img-centered .mw-60 .img-mobile-full caption="Cuatro estados de fase pueden representar dos bits por símbolo. Esta es solo una asignación ilustrativa."}

Los ingenieros llaman a esto un “diagrama de constelación”, porque las posiciones de fase parecen estrellas en lugares específicos alrededor de un círculo.

> **Información clave:** QPSK31 es sensible a la banda lateral, su codificación provee corrección de errores y su ancho de banda es aproximadamente el mismo que el de BPSK31. {{< link id="G8A06" >}}

A menudo el modo puede detectar y corregir automáticamente los errores de transmisión, aun dentro de su estrecho ancho de banda. “Sensible a la banda lateral” significa que ambas estaciones tienen que seleccionar la misma banda lateral. La velocidad de símbolos y la conformación de señal similares mantienen el ancho de banda de QPSK31 cerca del de BPSK31; su capacidad de codificación adicional ayuda a corregir errores en lugar de simplemente duplicar la velocidad de escritura. El BPSK31 común no tiene corrección de errores, así que el ruido puede dañar su texto.

#### Codificación de caracteres: de letras a bits

Los modos digitales necesitan una manera de convertir los caracteres de texto en datos binarios. Cada modo usa un sistema de codificación optimizado para sus requisitos específicos.

##### Código Baudot: el sistema clásico

> **Información clave:** El código Baudot es un código de 5 bits con bits de inicio y parada adicionales. {{< link id="G8C04" >}}

Baudot todavía se usa en RTTY, aunque es anterior a las computadoras modernas. Cada carácter tiene cinco bits de datos, más los bits de inicio y parada. Con solo 32 combinaciones posibles (2⁵), el código tiene espacio para las letras y las funciones de control, pero requiere caracteres especiales de “cambio” (“shift”) para acceder a los números y a los signos de puntuación.

##### Varicode: el sistema inteligente

Algunos modos usan codificación de longitud variable:

> **Información clave:**
> - PSK31 utiliza Varicode para transmitir caracteres. {{< link id="G8C12" >}}
> - En PSK31, las letras mayúsculas utilizan secuencias de bits Varicode más largas y, por lo tanto, ralentizan la transmisión. {{< link id="G8C08" >}}

Al igual que el código Morse, Varicode asigna patrones de bits más cortos a las letras comunes (como la “e” y la “t”) y patrones más largos a los caracteres poco comunes (como la “q” y la “z”). Esta optimización hace una diferencia real en la velocidad de transmisión. La mayoría de los operadores con experiencia en PSK31 escriben en minúsculas para que todo fluya rápido, y reservan las mayúsculas para cuando de verdad quieren enfatizar algo.

#### Modos para señales débiles: sacar señales del ruido

Algunos de los modos digitales más impresionantes se especializan en la comunicación con señales extremadamente débiles.

##### WSPR: el explorador definitivo de señales débiles

> **Información clave:** WSPR es un modo digital que se utiliza como radiofaro (“beacon”) de baja potencia para evaluar la propagación en HF. {{< link id="G8C02" >}}

WSPR (se pronuncia “whisper”) envía un indicativo, un cuadrante de localización (“grid square”) y un nivel de potencia en una transmisión larga y de banda estrecha. Las estaciones receptoras pueden compartir sus reportes automáticamente en internet.

Cuando las condiciones cooperan, es fascinante transmitir WSPR con 200 milivatios y ver reportes de estaciones a miles de millas que escucharon tu diminuta señal. Los reportes automáticos crean un mapa mundial, en tiempo real, de las condiciones de propagación.

##### FT8: contactos con señales débiles

> **Información clave:**
> - FT8 puede recibir señales con relaciones señal/ruido muy bajas. {{< link id="G8C07" >}}
> - Un reporte de señal en FT8 de +3 significa que la relación señal/ruido es equivalente a +3 dB en un ancho de banda de 2.5 kHz. {{< link id="G8C15" >}}

Muchos operadores se asombran la primera vez que completan con éxito un contacto en FT8 con una señal que ni siquiera pueden oír. La computadora busca patrones de señal conocidos, usa codificación de corrección de errores y combina la evidencia a lo largo del tiempo para recuperar un mensaje corto y estructurado.

Los reportes de señal de FT8 usan un sistema de medición estandarizado. Según la [Sección 1.5]({{% pageref "1.5" %}}), +3 dB significa aproximadamente el doble de potencia. Aquí, la potencia de la señal es aproximadamente el doble de la potencia de ruido de referencia en 2500 Hz (2.5 kHz); no significa S3 ni tres vatios. La referencia de 2500 Hz no es el ancho de una sola señal de FT8. Estos reportes estiman las condiciones en la estación receptora usando una referencia común, para que los números se puedan comparar.

#### Detección y corrección de errores

Una computadora puede detectar una señal débil, pero eso no garantiza que recupere cada bit correctamente. El ruido o la interferencia pueden cambiar un símbolo recibido. Los protocolos digitales atacan ese problema añadiendo información que ayuda a detectar o corregir errores, o haciendo que se vuelva a enviar la información dañada.

##### Corrección de errores hacia adelante (FEC)

> **Información clave:** La corrección de errores hacia adelante (“FEC”) permite que el receptor corrija los errores en los datos transmitiendo información redundante con los datos. {{< link id="G8C10" >}}

Es como enviar el mismo mensaje de varias maneras ligeramente distintas: si el ruido o el desvanecimiento dañan una versión, las otras aportan suficiente información para reconstruir lo que se quiso decir. ¡No hace falta retransmitir para los errores que el código puede corregir! Como ejemplo pequeño, envía 111 para representar 1. Si el ruido lo cambia a 101, un voto por mayoría todavía apunta a 1. Los códigos reales usan patrones más eficientes, y demasiados errores pueden vencerlos.

##### ARQ: cuando la exactitud importa

Cuando una estación receptora puede pedir otra transmisión, la solicitud automática de repetición (ARQ) ofrece un enfoque distinto:

> **Información clave:**
> - En un modo ARQ, una respuesta NAK (acuse de recibo negativo) a un paquete transmitido significa que se solicita la retransmisión del paquete. {{< link id="G8C05" >}}
> - En un modo ARQ, si el intercambio de información falla debido a un número excesivo de intentos de transmisión, la conexión se corta. {{< link id="G8C06" >}}

La estación receptora envía este acuse de recibo negativo (NAK) cuando detecta datos dañados. Es como tener una respuesta automática de “¿me lo repites?”. Cortar la conexión evita que los sistemas se queden atascados intentándolo para siempre cuando la propagación simplemente no coopera.

#### Radio por paquetes y protocolos de red

Los modos digitales hacen posibles capacidades de red sofisticadas que serían imposibles con voz analógica.

##### Estructura de un paquete

La comunicación digital organiza la información en paquetes ordenados y con dirección:

> **Información clave:** La cabecera (“header”) de un mensaje de radio por paquetes contiene la información de enrutamiento y manejo. {{< link id="G8C03" >}}

Al igual que la dirección escrita en un sobre, la cabecera le dice a la red hacia dónde debe ir el paquete y cómo manejarlo en el camino. Esta estructura permite que el software encamine y maneje los datos sin interpretar el mensaje en sí.

![Un paquete simplificado se divide en tres campos. Primero viene la cabecera, con la información de enrutamiento y manejo. Luego viene el campo de datos, que contiene el mensaje. El último campo es una verificación de errores que ayuda al sistema receptor a detectar datos dañados. Por lo tanto, el mensaje es solo una parte de lo que lleva el paquete.](../../../images/s3-2-packet-fields-es.svg)
{.img-centered .mw-70 .img-mobile-full caption="La cabecera le dice al sistema cómo manejar los datos; una verificación de errores ayuda a detectar si se dañaron."}

##### Redes en malla: la red que se repara sola

Una de las capacidades más impresionantes de las redes digitales es su resiliencia:

> **Información clave:** En las redes en malla (“mesh network”), si un nodo falla, un paquete puede todavía alcanzar su estación de destino vía un nodo alternativo. {{< link id="G8C09" >}}

Una red en malla de microondas es como una ciudad con muchas carreteras: si una ruta se bloquea, el tráfico encuentra automáticamente otro camino. Esa ruta alterna tiene que existir de verdad y estar disponible. Cuando es así, el enrutamiento automático puede mantener los mensajes en movimiento a pesar de que falle un nodo.

#### Voz digital: lo mejor de ambos mundos

Las técnicas digitales pueden codificar tanto voz como datos, y combinan la naturalidad de la comunicación por voz con las ventajas de lo digital.

> **Información clave:** DMR, D-STAR y System Fusion proveen modos de voz digitales. {{< link id="G8C16" >}}

Estos sistemas convierten tu voz en datos digitales mediante códecs especializados (codificadores-decodificadores), la transmiten usando técnicas digitales y reconstruyen una voz de sonido natural en el extremo receptor. Obtienes los beneficios de corrección de errores y eficiencia de los modos digitales y, a la vez, disfrutas de la inmediatez y la personalidad de la comunicación por voz.

Los sistemas tienen requisitos de compatibilidad distintos; un radio que usa uno no decodifica automáticamente los otros.

Los modos digitales pueden extender el alcance y la confiabilidad para ciertos tipos de mensajes y condiciones de operación. Esas mejoras a menudo implican concesiones en la longitud de los mensajes, la velocidad o la flexibilidad.

#### Ventajas prácticas para los operadores de clase General

Al empezar a operar como General, los modos digitales te pueden ofrecer varias ventajas prácticas:

- **Mayor alcance**: los modos digitales a menudo funcionan con señales demasiado débiles para la voz analógica
- **Intercambios automatizados**: el software puede encargarse de partes de un intercambio, aunque las responsabilidades de control de la estación siguen aplicando; consulta la [Sección 9.4]({{% pageref "9.4" %}})
- **Control de errores**: según el protocolo, la detección, la corrección o la retransmisión de errores pueden mejorar la confiabilidad de los mensajes
- **Reportes de señal**: los reportes digitales ofrecen estimados numéricos con una referencia definida
- **Capacidades de red**: los modos digitales pueden conectarse a través de redes y portales (“gateways”)
- **Comunicación de emergencia**: los modos digitales funcionan bien en condiciones difíciles

Ya sea que una señal lleve voz o datos digitales, el receptor todavía tiene que seleccionarla entre todo lo que llega a la antena. En la próxima sección veremos cómo los receptores pueden usar la mezcla de frecuencias para mover la señal deseada a una frecuencia donde el filtrado sea práctico, y por qué ese mismo proceso a veces puede crear interferencias.
