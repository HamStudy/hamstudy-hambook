---
chapter: "7"
section: "7.5"
status: publish1
questions: ["G2E06", "G4A11", "G8C14", "G8C13", "G2E07", "G2E14"]
---

### Sección 7.5: Cómo preparar la estación para modos digitales

Una computadora puede generar y decodificar señales digitales, controlar el radio, o hacer ambas cosas. El programa se encarga de gran parte del intercambio, pero aun así necesita el modo, la frecuencia y los niveles de audio correctos en el radio. Algunos modos también necesitan una hora exacta.

#### Cómo ajustar bien el audio

En las configuraciones basadas en audio, la computadora le envía tonos al transmisor en lugar del audio del micrófono. En recepción, el programa decodifica el audio que sale del radio. Algunos radios transportan este audio a través de una interfaz de sonido USB integrada; otros necesitan una interfaz de sonido externa y cables de audio. Aquí, USB se refiere a la conexión con la computadora, no a la banda lateral superior.

El RTTY puede usar **manipulación por desplazamiento de frecuencia de audio (AFSK)**: la computadora alterna entre dos tonos de audio, *marca* y *espacio*, y un transmisor de SSB los convierte en dos frecuencias de RF. La separación entre ellas, llamada el *desplazamiento* (“shift”), se mantiene igual:

> **Información clave:** El desplazamiento (“shift”) de frecuencia más común para las emisiones RTTY en las bandas de HF de radioaficionado es de 170 Hz. {{< link id="G2E06" >}}

El programa receptor sigue los cambios entre marca y espacio y los convierte en texto.

La lección sobre el nivel de excitación de la sección anterior también aplica aquí: ajusta bien el audio en lugar de depender del ALC para reducir una entrada excesiva. El transceptor tiene su propio sistema de ALC, que puede actuar aun sin un amplificador externo:

> **Información clave:** El sistema de ALC debe estar inactivo cuando se transmiten señales de datos AFSK porque la acción del ALC distorsiona la señal. {{< link id="G4A11" >}}

Empieza con un nivel bajo de excitación de audio y sigue el procedimiento del fabricante del radio para configurar los modos digitales. Inactivo significa que el ALC no se está activando; no significa apagar esa protección. Las indicaciones recomendadas del medidor de ALC varían de un radio a otro.

Apaga también el procesamiento de voz y otros efectos de voz. El procesamiento que sube la potencia media del habla, que vimos antes en este capítulo, puede distorsionar los tonos de datos.

#### Cómo leer la cascada

En muchos modos digitales, un visualizador en cascada (“waterfall”) te ayuda a encontrar y sintonizar señales dentro de la banda de paso de audio del receptor:

> **Información clave:**
> - Un visualizador en cascada (“waterfall display”) muestra la frecuencia en horizontal, la fuerza de la señal en intensidad y el tiempo en vertical. {{< link id="G8C14" >}}
> - Una o más líneas verticales a ambos lados de una señal de RTTY o de modo digital en el visualizador en cascada indican sobremodulación. {{< link id="G8C13" >}}

Cada fila nueva muestra la actividad recibida mientras las filas más viejas se van desplazando. Una señal en una frecuencia fija deja un trazo vertical, y los colores más brillantes por lo general indican mayor intensidad. El RTTY normalmente muestra actividad en sus dos frecuencias de marca y espacio.

Si otro operador te reporta líneas adicionales alrededor de tu señal, o si las ves con un receptor aparte, baja la excitación de audio y verifica que el procesamiento de voz esté apagado. Una visualización del audio que sale de la computadora no puede mostrar la distorsión que el transmisor añade después.

![Dos visualizadores en cascada de radioteletipo comparan una señal limpia con una distorsionada. La frecuencia de audio aumenta de izquierda a derecha. La actividad nueva aparece arriba, y la actividad más vieja se mueve hacia abajo. Ambos ejemplos tienen dos trazos principales de tono, separados por 170 hercios. El ejemplo distorsionado también tiene trazos más débiles fuera de ese par, lo que indica sobremodulación. Las marcas más brillantes representan señales más fuertes.](../../../images/s7-5-digital-waterfall-es.svg)
{.img-centered .img-xlarge .img-mobile-full caption="Ambos ejemplos tienen dos tonos principales separados por 170 Hz. Las marcas más brillantes indican señales más fuertes; los trazos adicionales en el ejemplo distorsionado indican sobremodulación."}

#### Cómo mantener la hora exacta

Las estaciones de FT8 se turnan para transmitir y recibir en períodos de 15 segundos sincronizados con el Tiempo Universal Coordinado (UTC); cada transmisión de RF real es más corta que su período. Sus relojes tienen que coincidir lo suficiente para que la transmisión de una estación llegue durante el período de recepción de la otra:

> **Información clave:** FT8 requiere el reloj de la computadora ajustado con una precisión de aproximadamente 1 segundo. {{< link id="G2E07" >}}

Un reloj que esté demasiado desfasado puede hacer que las señales sean difíciles o imposibles de decodificar, aun cuando sean fuertes. Usa un servicio confiable de sincronización de la hora y verifica que el reloj de la computadora se mantenga exacto.

#### Cuando no funciona

Una señal de RTTY puede ser fuerte y parecer bien sintonizada y aun así producir texto ilegible. El programa tiene que coincidir con la estación que transmite en cuál tono representa la marca, cuál representa el espacio y a qué velocidad se envían los símbolos:

> **Información clave:** Si no puedes decodificar una señal RTTY u otra señal FSK aunque aparentemente esté sintonizada correctamente, las frecuencias de marca y espacio pueden estar invertidas, es posible que hayas seleccionado una velocidad de transmisión (“baud rate”) incorrecta o puede que estés escuchando en la banda lateral equivocada. {{< link id="G2E14" >}}

Seleccionar la banda lateral de recepción equivocada invierte la relación entre marca y espacio. La mayoría de los programas de RTTY también tienen un control **Reverse** que intercambia su interpretación de esos tonos. La velocidad en baudios tiene que coincidir con la velocidad de la estación que transmite; unos 45 baudios es lo común para el RTTY de radioaficionados en HF.

Verifica el ajuste de banda lateral o de **Reverse**, y luego confirma la velocidad en baudios y el desplazamiento. Cambia un ajuste a la vez para que puedas identificar qué fue lo que corrigió el problema.

Los medidores del radio y la cascada son verificaciones útiles. El equipo de prueba puede mostrar más sobre la forma de onda transmitida y el sistema de antena.
