---
chapter: "3"
section: "3.3"
questions: ["G8B03", "G8B11", "G8B01", "G8B04", "G8B02", "G8B12", "G8B05", "G8B13", "G8B06", "G8B07", "G8B08", "G7C08", "G8B10"]
status: publish1
---

### Sección 3.3: Mezcla de frecuencias y ancho de banda

¿Alguna vez te has preguntado por qué tu radio puede sintonizar al instante cualquier frecuencia de la banda y aun así ofrecer una selectividad fina y una amplificación potente? ¿Por qué una emisora de FM local potente a veces interfiere con tu repetidor de 2 metros? La mezcla de frecuencias ayuda a explicar ambas cosas.

#### Heterodinaje: desplazar la frecuencia

Este es un reto fundamental: ¿cómo construyes un radio que pueda sintonizar cualquier frecuencia de 1.8 a 30 MHz con una selectividad excelente? Construir filtros finos que funcionen en un rango de frecuencias tan amplio sería extremadamente difícil y costoso. La solución usual es desplazar la señal deseada a una frecuencia donde el filtrado fino sea más fácil. Un receptor superheterodino lo hace convirtiéndola a una frecuencia intermedia fija (FI, “IF”).

> **Información clave:**
> - Heterodinaje es otro término que describe la mezcla de dos señales de RF. {{< link id="G8B03" >}}
> - A la salida de un mezclador se encuentran la suma y la diferencia de las frecuencias de entrada del oscilador local (“LO”) y de RF. {{< link id="G8B11" >}}

El heterodinaje (o mezcla) resuelve este problema de forma elegante. En lugar de intentar filtrar directamente tu señal SSB de 14.230 MHz, tu radio la convierte a una frecuencia intermedia estándar (como 9 MHz), donde unos filtros de cristal sofisticados pueden dar una selectividad excelente. ¡El mismo gran rendimiento de filtrado en todo el espectro de HF!

El corazón de este proceso es el mezclador, que combina tu señal entrante con una frecuencia generada localmente. La salida de un mezclador real puede incluir estos componentes, junto con otros productos no deseados:

- La señal de RF original
- La señal original del oscilador local (OL, “LO”)
- La frecuencia suma (RF + OL)
- La frecuencia diferencia (la magnitud de RF - OL)

Por ejemplo, mezclar una señal de 14.230 MHz con un oscilador local de 5.230 MHz puede producir:

- 14.230 MHz (RF original)
- 5.230 MHz (OL original)
- 19.460 MHz (suma)
- 9.000 MHz (diferencia)

Al eliminar con filtros todo menos la frecuencia diferencia de 9 MHz, hemos convertido nuestra señal de 14.230 MHz a una frecuencia intermedia estándar de 9 MHz, donde un filtrado y una amplificación excelentes son prácticos.

#### Cómo sintonizas tu radio: el oscilador local en acción

En este diseño de receptor, girar la perilla de sintonía (o pulsar los botones de subir/bajar frecuencia) ajusta la frecuencia del oscilador local:

> **Información clave:** El oscilador local es la entrada del mezclador que es variada o sintonizada para convertir señales de diferentes frecuencias a una frecuencia intermedia (“IF”). {{< link id="G8B01" >}}

Piensa en sintonizar de 14.230 MHz a 14.280 MHz:

- Para recibir 14.230 MHz: OL = 5.230 MHz (14.230 - 5.230 = 9.000 MHz de FI)
- Para recibir 14.280 MHz: OL = 5.280 MHz (14.280 - 5.280 = 9.000 MHz de FI)

El oscilador local sigue tu sintonía y mantiene una frecuencia diferencia constante de 9 MHz. Por eso tu radio puede ofrecer la misma selectividad excelente en toda la banda: cada señal se convierte a la misma FI, donde ocurre el mejor filtrado.

Los radios definidos por software pueden hacer el mismo tipo de desplazamiento de frecuencia mediante cálculos digitales.

#### Cómo se obtienen frecuencias más altas: multiplicación de frecuencia

A veces necesitamos frecuencias que son difíciles de generar directamente. Los transmisores de VHF y UHF a menudo empiezan con una frecuencia más baja y más estable y la multiplican:

> **Información clave:** El multiplicador es la etapa de un transmisor FM de VHF que genera un armónico de una señal de frecuencia inferior para conseguir la frecuencia de operación deseada. {{< link id="G8B04" >}}

Un **armónico** es un múltiplo entero de una frecuencia: el segundo armónico es el doble de la frecuencia, el tercero es el triple, y así sucesivamente.

Por ejemplo, generar una señal estable de 146.520 MHz para FM en 2 metros podría funcionar así:

1. Empieza con un oscilador de cristal preciso de 12.21 MHz
2. Multiplica por 3 para obtener 36.63 MHz
3. Multiplica por 4 para llegar a 146.52 MHz

Este método obtiene la frecuencia más alta a partir de una referencia estable. La multiplicación no mejora la estabilidad de esa referencia: su error absoluto de frecuencia y su desviación de FM se multiplican por el mismo factor. Su error relativo, por ejemplo en partes por millón, se mantiene igual.

#### El lado oscuro de la mezcla: la respuesta imagen

Aquí es donde el heterodinaje se complica. Las señales que están a la misma distancia por encima y por debajo del oscilador local pueden producir la misma frecuencia diferencia y, por lo tanto, la misma FI:

> **Información clave:** La respuesta imagen es la interferencia de una señal cuya frecuencia está separada de la señal deseada por el doble de la frecuencia intermedia (FI). {{< link id="G8B02" >}}

Veamos un ejemplo concreto. Digamos que quieres recibir 14.230 MHz usando una FI de 9 MHz. Tu oscilador local tiene que estar en una de estas frecuencias:

- 23.230 MHz (inyección por encima, “high-side injection”: 23.230 - 14.230 = 9 MHz)
- 5.230 MHz (inyección por debajo, “low-side injection”: 14.230 - 5.230 = 9 MHz)

Para este ejemplo, usemos la inyección por encima: OL = 23.230 MHz.

Este es el problema: aunque 14.230 MHz produce la FI deseada de 9 MHz (23.230 - 14.230 = 9), hay otra frecuencia que también produce 9 MHz:

- 32.230 MHz también nos da: 32.230 - 23.230 = 9 MHz

Esta frecuencia no deseada (32.230 MHz) se llama la “imagen” porque es el reflejo de la frecuencia deseada al otro lado del oscilador local. La frecuencia imagen está exactamente a dos veces la FI (18 MHz) de distancia de la señal deseada.

Una señal fuerte en 32.230 MHz interferiría con la recepción de tu señal de 14.230 MHz, porque ambas producen la misma FI de 9 MHz. ¡Después de la mezcla, tu receptor no las puede distinguir!

Por eso los receptores incluyen filtros preselectores antes del mezclador: para bloquear estas frecuencias imagen no deseadas, que de otro modo causarían interferencia.

![La frecuencia aumenta de izquierda a derecha. La señal deseada está en 14.230 megahercios, el oscilador local en 23.230 megahercios y la señal imagen no deseada en 32.230 megahercios. La señal deseada y la imagen están cada una a 9 megahercios del oscilador, en lados opuestos. Por eso, mezclar cualquiera de las dos con el oscilador puede producir la misma frecuencia intermedia de 9 megahercios. Un filtro en esa etapa no puede separar la señal deseada de la imagen. La señal deseada y la imagen están separadas por 18 megahercios, el doble de la frecuencia intermedia.](../../../images/s3-3-mixer-image-es.svg)
{.img-centered .mw-70 .img-mobile-full caption="Ambas entradas se convierten en la misma FI de 9 MHz. Están separadas por 18 MHz, o sea, el doble de la FI."}

#### Cuando la mezcla ocurre sin querer: la intermodulación

Los mezcladores no son solo circuitos intencionales dentro de tu radio: pueden formarse por accidente cada vez que señales fuertes se encuentran con uniones no lineales:

> **Información clave:** La intermodulación es el proceso que combina dos señales en un circuito no lineal produciendo salidas espurias no deseadas. {{< link id="G8B12" >}}

Esta mezcla no deseada puede ocurrir en:

- Etapas amplificadoras sobreexcitadas
- Conexiones de antena corroídas
- Uniones flojas o corroídas en estructuras metálicas cercanas
- Uniones de semiconductores en equipos electrónicos cercanos
- ¡Hasta en las conexiones oxidadas de una verja!

##### Cuando la naturaleza crea mezcladores accidentales

![Un niño de caricatura lleva audífonos y sostiene con la mano una de las copas de los audífonos, escuchando con una expresión curiosa y desconcertada.](../../../images/illus/s3-3-puzzled-listener.svg)
{.img-xsmall .float-right .mb-1}

A veces la intermodulación ocurre en los lugares más inesperados: ¡en el propio entorno! Una unión metálica floja o corroída puede comportarse de forma no lineal, como un diodo primitivo. Si esa unión se encuentra con señales de RF fuertes, puede crear productos de intermodulación igual que una etapa amplificadora sobreexcitada.

Esto se vuelve particularmente problemático en los sitios de repetidores en la cima de las montañas, donde varios transmisores de alta potencia operan muy cerca unos de otros. Las señales fuertes de varios repetidores pueden mezclarse en lugares inesperados —quizás en la conexión floja de un cable tensor (“guy wire”) o en una unión corroída de la torre— y crear productos de intermodulación que caen justo en la frecuencia de entrada de otro repetidor. ¿El resultado? Señales fantasma que activan repetidores o patrones de interferencia extraños que parecen salir de la nada.

La solución puede ser tan sencilla como limpiar y conectar bien un tensor, o puede requerir un mejor aislamiento entre antenas y otras medidas para reducir la RF en la unión defectuosa. Los filtros pueden ayudar cuando son frecuencias no deseadas las que llegan a la unión, pero no pueden eliminar la señal deseada de un transmisor dentro de su banda y, a la vez, dejar pasar esa misma señal hacia la antena.

Cuando dos señales fuertes (F1 y F2) interactúan en un dispositivo no lineal, crean toda una familia de frecuencias nuevas:

- F1 + F2, F1 - F2 (productos de segundo orden)
- 2F1 + F2, 2F1 - F2, F1 + 2F2, 2F2 - F1 (productos de tercer orden)
- Combinaciones de orden superior

Si una diferencia da negativa, usa su magnitud. Para encontrar el **orden** de un producto, suma sus multiplicadores sin tomar en cuenta los signos de resta: 2F1 - F2 es de tercer orden porque 2 + 1 = 3. Con la misma regla, 5F1 - 3F2 es de octavo orden, no de orden impar.

Los más problemáticos son los productos de orden impar:

> **Información clave:**
> - Los productos de intermodulación de orden impar son los más cercanos a las frecuencias originales de la señal. {{< link id="G8B05" >}}
> - Un ejemplo de producto de intermodulación de orden impar de las frecuencias F1 y F2 es 2F1 - F2. {{< link id="G8B13" >}}

Veamos por qué los productos de orden impar causan más problemas. Considera dos señales fuertes en 14.200 MHz y 14.250 MHz:

- Producto de tercer orden: 2(14.200) - 14.250 = 14.150 MHz
- Otro producto de tercer orden: 2(14.250) - 14.200 = 14.300 MHz

![La frecuencia aumenta de izquierda a derecha. Dos señales originales están en 14.200 y 14.250 megahercios, separadas por 50 kilohercios. Los productos de tercer orden no deseados aparecen en 14.150 megahercios, por debajo de ellas, y en 14.300 megahercios, por encima. El producto inferior es igual al doble de la primera frecuencia menos la segunda. El producto superior es igual al doble de la segunda frecuencia menos la primera. Cada producto no deseado está a solo 50 kilohercios de la señal original más cercana, así que estos productos de mezcla pueden interferir con estaciones cercanas.](../../../images/s3-3-intermodulation-products-es.svg)
{.img-centered .mw-70 .img-mobile-full caption="Los productos de tercer orden pueden caer cerca de las señales originales."}

¡Estos productos (14.150 y 14.300 MHz) caen justo dentro de la banda de 20 metros, donde pueden interferir con otras estaciones! Los productos de segundo orden quedarían mucho más lejos y serían más fáciles de eliminar con filtros. Por eso las estaciones de concurso se esfuerzan tanto por mantener sus señales limpias: cuando operas con alta potencia y varios transmisores, los productos de intermodulación pueden crear interferencia en toda la banda.

#### Ancho de banda de la señal: ¿cuánto espacio del espectro necesitas?

Toda señal ocupa cierta cantidad de espectro, y entender el ancho de banda te ayuda a operar con consideración y eficacia.

##### Cálculos de ancho de banda en FM

Las señales de FM requieren más ancho de banda de lo que podrías esperar:

> **Información clave:** El ancho de banda total de una transmisión de fonía en FM que tiene una desviación de 5 kHz y una frecuencia de modulación de 3 kHz es de 16 kHz. {{< link id="G8B06" >}}

Esto usa la regla de Carson, una aproximación práctica del ancho de banda de FM:
$BW \approx 2(\Delta f + f_m)$

Donde:

- $\Delta f$ = desviación (5 kHz)
- $f_m$ = frecuencia de modulación más alta (3 kHz)

$$BW = 2(5 + 3) = 16 \text{ kHz}$$

Este ancho de banda tan amplio es la razón por la que FM se usa típicamente en VHF/UHF, donde hay más espacio en el espectro, mientras que en HF se prefiere el ancho de banda más estrecho de SSB.

##### Multiplicación de frecuencia y desviación

Cuando se construyen transmisores de FM usando multiplicación de frecuencia, la desviación se multiplica junto con la frecuencia:

> **Información clave:** La desviación de frecuencia de un oscilador modulado por reactancia de 12.21 MHz en un transmisor de fonía FM de 146.52 MHz con una desviación de 5 kHz es de 416.7 Hz. {{< link id="G8B07" >}}

La desviación cambia en proporción a la frecuencia:

$$\text{Desviación del oscilador} = \text{Desviación final} \times \frac{\text{Frecuencia del oscilador}}{\text{Frecuencia final}}$$

$$\text{Desviación} = 5000 \text{ Hz} \times \frac{12.21 \text{ MHz}}{146.52 \text{ MHz}} = 416.7 \text{ Hz}$$

Esta relación proporcional significa que la modulación de frecuencia inicial puede hacerse a un nivel manejable y luego multiplicarse junto con la frecuencia portadora.

#### Consideraciones de operación para la clase General

##### Manejo de la potencia y del ciclo de trabajo

Cada modo le exige cosas distintas a tu transmisor:

> **Información clave:** Es importante conocer el ciclo de trabajo (“duty cycle”) del modo que utilizas al transmitir porque algunos modos tienen ciclos de trabajo altos que podrían exceder la potencia nominal promedio del transmisor. {{< link id="G8B08" >}}

Dos factores influyen en el calentamiento: la potencia de RF promedio mientras transmites, comparada con la PEP, y cuánto tiempo pasas transmitiendo en lugar de recibiendo. Son partes distintas de lo que los operadores suelen llamar ciclo de trabajo.

**Potencia mientras transmites:**

- RTTY y FM pueden mantener una salida casi constante durante toda una transmisión.
- FT8 también tiene una envolvente casi constante durante su ráfaga de RF. PSK31 y otras transmisiones largas también pueden causar un calentamiento considerable.
- La voz en SSB a menudo tiene una potencia promedio muy por debajo de sus picos; el procesamiento de audio y la manera de hablar afectan esa proporción.

**Tiempo que pasas transmitiendo:**

- Una transmisión normal de FT8 dura unos 12.6 segundos. Una transmisión en un ciclo de transmisión/recepción de 30 segundos da aproximadamente un 42% de tiempo de transmisión, no un 100%.
- La manipulación en CW, las pausas al hablar y el tiempo que pasas escuchando le dan al equipo distintas oportunidades de enfriarse.

Sigue las especificaciones del radio, del amplificador y de la fuente de poder (“power supply”); no des por sentado que el transceptor reduce automáticamente la salida lo suficiente para proteger cada equipo. La [Sección 7.4]({{% pageref "7.4" %}}) aplica estos límites a la configuración de amplificadores. La [Sección 6.5]({{% pageref "6.5" %}}) cubre los intervalos de promediado, distintos de estos, que se usan para evaluar la exposición a RF.

##### Sensibilidad del receptor

El ancho de banda también ayuda a determinar qué tan débil puede ser una señal que tu receptor logre detectar de forma útil: su *sensibilidad*. El ruido llega junto con la señal, pero los propios circuitos del receptor también añaden ruido. Una señal débil tiene que seguir distinguiéndose de ese ruido combinado para ser útil.

> **Información clave:** La ganancia del amplificador de entrada, la anchura de banda de la etapa demoduladora y la cifra de ruido del amplificador de entrada afectan la sensibilidad del receptor. {{< link id="G7C08" >}}

El amplificador de entrada refuerza la señal antes de que las etapas posteriores la procesen. Suficiente ganancia puede evitar que el ruido que añaden esas etapas posteriores domine, pero la amplificación no separa una señal del ruido que ya viene mezclado con ella. La *cifra de ruido* (“noise figure”) del amplificador mide cuánto empeora la relación señal/ruido; una cifra de ruido más baja significa menos deterioro. Por último, el ancho de banda que se usa al recuperar la información determina cuánto ruido la acompaña.

La sensibilidad depende de toda la cadena de recepción, no solo de cuánto subas la ganancia. La [Sección 7.2]({{% pageref "7.2" %}}) cubre los controles que ayudan cuando las señales fuertes sobrecargan el receptor.

##### Consideraciones sobre los modos digitales

En las comunicaciones digitales hay una relación fundamental:

> **Información clave:** Las velocidades de símbolos más altas requieren un ancho de banda más amplio. {{< link id="G8B10" >}}

Con la misma modulación y la misma forma de pulso, aumentar la velocidad de símbolos requiere más ancho de banda. Los modos comunes ilustran la tendencia general, aunque sus desplazamientos de frecuencia y la conformación de sus señales también son distintos:

- Los modos lentos como PSK31 (31.25 baudios) usan un ancho de banda estrecho
- Los modos de velocidad media como RTTY (~45 baudios) necesitan más ancho de banda
- Los modos de alta velocidad como packet (radio por paquetes, 1200+ baudios) requieren un ancho de banda amplio

Puedes meter más bits en cada símbolo sin aumentar la velocidad de símbolos, pero entonces el receptor tiene que distinguir más estados. Con un esquema de señalización fijo, enviar los símbolos demasiado rápido para el ancho de banda disponible hace que se traslapen y causa errores.

La mezcla puede mover una señal deseada a una frecuencia útil, pero el receptor todavía tiene que separarla del ruido y de la interferencia. Ya vimos cómo el ancho de banda afecta esa tarea. Ahora veremos cómo el procesamiento digital de señales le da a un radio maneras flexibles de filtrar y recuperar la señal.
