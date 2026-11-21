---
chapter: "7"
section: "7.6"
status: publish1
questions: ["G4B06", "G4B09", "G4B03", "G4B04", "G4B07", "G4B08", "G4B13", "G4B12"]
---

### Sección 7.6: Equipo de prueba y medición

Una lectura de potencia normal no te dice si una transmisión está distorsionada. Tampoco te puede decir por qué baja el voltaje de la fuente o por qué cambia el acoplamiento de la antena. Los principios de medición de la [Sección 2.5]({{% pageref "2.5" %}}) te ayudan a escoger una prueba que conteste la pregunta que tienes.

#### Cómo escoger un medidor para el trabajo

Verifica el voltaje de DC de una fuente de poder (en el examen: fuente de alimentación) mientras recibes, y luego mientras transmites. Comparar las dos lecturas puede revelar una caída que no aparece mientras el radio está en reposo. Un multímetro digital es útil cuando necesitas leer y comparar diferencias pequeñas:

> **Información clave:**
> - Una ventaja de un multímetro digital frente a un multímetro analógico es su mayor precisión. {{< link id="G4B06" >}}
> - Se prefiere un multímetro analógico cuando se están ajustando circuitos a valores máximos o mínimos. {{< link id="G4B09" >}}

La pantalla numérica de un medidor digital te evita tener que estimar la posición de una aguja entre las marcas de la escala. Aun así, las especificaciones de exactitud del medidor importan; que la pantalla muestre más dígitos no garantiza un resultado más exacto.

Cuando ajustas un circuito para un pico o una caída, la dirección del cambio importa más que el valor exacto. Una aguja en movimiento te deja seguir la lectura mientras sube, llega a un punto de giro y baja. Por eso también un medidor analógico de corriente de placa es útil para observar la caída de sintonía que describimos antes en este capítulo.

#### Cómo examinar una señal transmitida

El CW ilustra por qué importa la forma de la señal. Cada punto o raya prende y apaga la portadora de RF, pero su subida y su bajada deben ser controladas. Las transiciones bruscas reparten energía hacia frecuencias cercanas, donde otros operadores pueden escuchar chasquidos de manipulación (“key clicks”):

> **Información clave:**
> - Un osciloscopio es el mejor instrumento para comprobar la forma de onda de la manipulación de un transmisor de CW. {{< link id="G4B03" >}}
> - Para verificar la forma de la envolvente de RF de una señal transmitida, se conecta a la entrada vertical del osciloscopio la salida de RF del transmisor atenuada. {{< link id="G4B04" >}}

La entrada vertical controla el movimiento hacia arriba y hacia abajo del trazo. El osciloscopio muestra cómo sube y baja la envolvente de RF, lo que te permite examinar la forma de cada elemento y no solo su duración.

Tanto para CW como para una señal modulada, la muestra se toma de la salida de RF del transmisor. Redúcela a un nivel que el osciloscopio pueda aceptar sin peligro. Usa un arreglo de muestreo o de atenuación diseñado para la frecuencia y la potencia en cuestión. El transmisor todavía necesita una carga adecuada, como una carga ficticia (“dummy load”) de la capacidad correcta; la entrada del osciloscopio no la sustituye. Sigue las instrucciones de medición del equipo antes de hacer las conexiones. Asegúrate de que el osciloscopio y la sonda tengan suficiente ancho de banda para la frecuencia de RF que se está midiendo.

![El transmisor envía su salida principal de radiofrecuencia a través de un muestreador de la capacidad adecuada hacia una carga ficticia de la capacidad adecuada. Una derivación del muestreador envía una señal atenuada, de menor nivel, a la entrada vertical del osciloscopio. El osciloscopio mide solo esa muestra; no sustituye la carga ni recibe la salida completa del transmisor.](../../../images/s7-6-rf-sampling-path-es.svg)
{.img-centered .img-xlarge .img-mobile-full caption="El osciloscopio recibe una muestra atenuada, no la salida completa del transmisor."}

#### Cómo probar la linealidad del transmisor

En SSB, una pregunta importante es si el sistema de transmisión conserva la señal sin añadirle distorsión no deseada. El habla cambia constantemente, así que dos tonos de audio constantes ofrecen una prueba que se puede repetir:

> **Información clave:**
> - Una prueba de dos tonos utiliza dos señales de audio no relacionadas armónicamente. {{< link id="G4B07" >}}
> - Una prueba de dos tonos analiza la linealidad del transmisor. {{< link id="G4B08" >}}

Por ejemplo, 700 Hz y 1900 Hz no están relacionadas armónicamente porque ninguna de las dos frecuencias es un múltiplo entero de la otra. Aplicadas juntas a un transmisor de SSB, producen dos tonos de RF correspondientes. La operación no lineal crea productos de intermodulación adicionales que pueden extenderse más allá del ancho de banda previsto.

Un osciloscopio puede revelar una distorsión evidente en la envolvente de RF combinada, como picos aplanados. Un analizador de espectro separa la salida por frecuencia para que puedas comparar los tonos deseados con los productos no deseados. Usa la prueba para buscar distorsión a la potencia de salida que piensas usar.

#### Cómo verificar el sistema de antena

Antes en este capítulo presentamos el analizador de antenas para verificar la SWR (en el examen: ROE). También puede ayudarte a investigar la propia línea de alimentación:

> **Información clave:** Un analizador de antenas puede medir la impedancia de un cable coaxial. {{< link id="G4B13" >}}

La impedancia nominal de un cable, como 50 ohmios, es su impedancia característica. Esta no es necesariamente la impedancia que se mide en un extremo del cable. Esa impedancia de entrada también depende de la frecuencia, el largo del cable y la carga en el otro extremo. Sigue el procedimiento del analizador para probar cables y determinar la impedancia característica, en lugar de tomar una sola lectura de entrada como la especificación del cable.

Un analizador usa su propia señal de prueba pequeña. La RF que recibe la antena bajo prueba puede interferir con esa medición:

> **Información clave:** Las señales fuertes de transmisores cercanos pueden producir potencia recibida que interfiere con las lecturas de ROE (“SWR”) de un analizador de antenas. {{< link id="G4B12" >}}

Si las lecturas cambian cuando una estación cercana transmite, la RF entrante puede estar afectando la medición. La RF fuerte también puede dañar el analizador, así que sigue las precauciones del fabricante cerca de transmisores activos y desconéctalo cuando no lo estés usando.

#### Cómo escoger la prueba correcta

No necesitas todos los instrumentos para operar una estación de HF. Empieza por el síntoma, decide qué medición te ayudaría a identificar su causa y usa equipo adecuado para esa prueba. Un socio del club quizás pueda facilitarte tanto un instrumento como la orientación para usarlo con seguridad.

Con la estación funcionando como se espera, puedes concentrarte en hacer contactos claros y considerados. El próximo capítulo cubre esas destrezas de operación.
