---
chapter: "4"
section: "4.2"
questions: ["G9A04", "G9A07", "G9A09", "G9A10", "G9A02", "G9A11", "G9A08", "G7C03", "G8A13", "G8A14"]
status: publish1
---

### Sección 4.2: SWR y acople de antenas

Una SWR (en el examen: ROE) baja en el punto de alimentación de la antena significa que poca potencia se refleja de vuelta por la línea de alimentación. Cuánta de la potencia aceptada se radia realmente depende del diseño y la instalación de la antena. Hasta un buen acople puede estar alimentando un mal radiador.

#### El verdadero problema: el desacople de impedancias

Recuerda de la sección anterior que tu línea de alimentación tiene una impedancia característica, típicamente de 50 ohmios. Tu transmisor también espera ver 50 ohmios. Cuando tu antena presenta algo diferente en su punto de alimentación, has creado una discontinuidad de impedancia: un cambio repentino que causa reflexiones, igual que vimos con los desacoples en la línea de alimentación.

> **Información clave:** La potencia reflejada en el punto de alimentación de una antena la causa una diferencia entre la impedancia de la línea de alimentación y la impedancia del punto de alimentación de la antena. {{< link id="G9A04" >}}

Piensa en tu sistema de radio como agua que fluye por tuberías. El transmisor actúa como una bomba que empuja energía por la línea de alimentación hacia la antena. Una restricción en una tubería de agua crea contrapresión. En un sistema de RF, *un desacople de impedancias (“mismatch”)*, ya sea por encima o por debajo de la impedancia de la línea de alimentación, hace que parte de la energía se refleje de vuelta hacia el transmisor en lugar de seguir hacia la antena.

Esta es la idea clave: el desacople de impedancias es la enfermedad; la SWR alta es solo el síntoma que podemos medir con facilidad.

Al igual que los circuitos resonantes de la [Sección 1.3]({{% pageref "1.3" %}}), una antena presenta impedancias diferentes a frecuencias diferentes. En resonancia, sus reactancias inductiva y capacitiva se cancelan y queda una resistencia que puede ser distinta de 50 ohmios. Cerca de su primera resonancia, un dipolo es capacitivo si es demasiado corto e inductivo si es demasiado largo. Eso explica por qué un dipolo de 40 metros acoplado a 7.150 MHz puede tener una SWR más alta en otras partes de la banda.

#### Entra la SWR: nuestra herramienta de diagnóstico

La relación de ondas estacionarias (SWR) nos da una forma práctica de detectar y cuantificar los desacoples de impedancias. Cuando las ondas directa y reflejada viajan por la misma línea de alimentación, crean un patrón de ondas estacionarias. La SWR es la razón entre los voltajes máximo y mínimo de ese patrón.

¿Por qué usar la SWR en lugar de medir la impedancia directamente? Un medidor de SWR sencillo puede quedarse en la línea mientras transmites. Un analizador de antenas también mide la resistencia y la reactancia, pero normalmente lo usas con el transmisor desconectado.

> **Información clave:**
> - Para prevenir las ondas estacionarias en una línea de alimentación conectada a una antena, la impedancia del punto de alimentación de la antena debe ajustarse a la impedancia característica de la línea de alimentación. {{< link id="G9A07" >}}
> - Conectar una línea de alimentación de 50 ohmios a una carga resistiva de 200 ohmios resulta en una ROE de 4:1. Conectar una línea de alimentación de 50 ohmios a una carga resistiva de 10 ohmios resulta en una ROE de 5:1. {{< link id="G9A09" >}} {{< link id="G9A10" >}}

Con una carga puramente resistiva, divide la impedancia mayor entre la menor para hallar la SWR. Para la carga de 200 ohmios, eso da $\frac{200\Omega}{50\Omega} = 4:1$. Para la carga de 10 ohmios, la razón es $\frac{50\Omega}{10\Omega} = 5:1$.

Ese atajo supone una línea de alimentación sin pérdidas y una carga puramente resistiva. Si hay reactancia presente, dividir las magnitudes de dos impedancias no basta; un analizador de antenas te puede ayudar.

#### El costo oculto de una SWR alta

> **Información clave:**
> - Una ROE elevada aumenta las pérdidas de una línea de transmisión con pérdidas. {{< link id="G9A02" >}}
> - Una mayor pérdida reduce la lectura de la ROE a la entrada de la línea. {{< link id="G9A11" >}}

La reflexión por sí sola no convierte la potencia en calor. En una línea real, los picos más altos de corriente y voltaje asociados a una SWR alta aumentan las pérdidas propias de la línea. Toda línea de alimentación tiene alguna pérdida, y cuando la SWR es alta, la señal rebota de un lado a otro entre la antena y el transmisor, y sufre esa pérdida en cada viaje. Una línea con 1 dB de pérdida cuando está acoplada podría mostrar 3 dB o más con una SWR alta. Con 3 dB de pérdida total en la línea de alimentación, una señal de 100 vatios le entrega solo unos 50 vatios a la antena.

Una pérdida mayor crea una ilusión peligrosa. La línea con pérdidas atenúa tanto la señal directa como la reflejada, y hace que el desacople parezca mejor de lo que realmente es. ¿Esa lectura de SWR de casi 1:1 en tu antena de UHF con 200 pies de RG-58? La SWR baja podría significar que tu línea de alimentación tiene tantas pérdidas que está absorbiendo la potencia reflejada. El acople real de tu antena podría ser terrible, pero la pérdida enmascara el problema.

#### La ilusión de la red de acoplamiento

> **Información clave:** Si la ROE de una línea de alimentación de antena es de 5:1, y una red de ajuste (“matching network”) en el extremo del transmisor se ajusta para presentarle una ROE de 1:1 al transmisor, la ROE resultante en la línea de alimentación sigue siendo de 5:1. {{< link id="G9A08" >}}

**Nota sobre G9A08:** En la versión española del banco incluida en esta edición, la opción B aparece como “301” por un error de transcripción. El valor correcto es **5:1**: el sintonizador junto al transmisor no cambia la ROE en la línea que va hacia la antena.

La red de acoplamiento (el sintonizador de antena o “tuner”) transforma la impedancia que ve el transmisor para que este trabaje con la carga para la que fue diseñado. Sin embargo, entre el sintonizador y la antena, *esa SWR de 5:1 sigue existiendo*, con todas sus pérdidas. El sintonizador no cambia la frecuencia de resonancia de tu antena: un dipolo de 40 metros sigue siendo resonante en 7.150 MHz, uses o no un sintonizador.

En cambio, un sintonizador adecuado en el punto de alimentación de la antena sí puede acoplar la antena a la línea de alimentación, lo que reduce la SWR y las pérdidas a lo largo de la línea. ¡La ubicación importa!

![Con un sintonizador junto al radio, el radio ve una relación de ondas estacionarias de uno a uno, pero la línea de alimentación más allá del sintonizador sigue teniendo una relación de cinco a uno. Si en cambio hay un sintonizador adecuado en la antena, la línea de alimentación tiene una relación de uno a uno. Mover el punto de acople cambia cuál parte del sistema queda acoplada. Estos ejemplos ideales omiten las pérdidas del sintonizador y de la línea de alimentación.](../../../images/s4-2-tuner-location-es.svg)
{.img-centered .mw-70 .img-mobile-full caption="Estos ejemplos ideales omiten las pérdidas del sintonizador y de la línea de alimentación."}

> **Información clave:** Un transformador de adaptación de impedancias a la salida de un transmisor se usa para presentar la impedancia deseada al transmisor y a la línea de alimentación. {{< link id="G7C03" >}}

Dentro de un transmisor, un transformador de salida puede acoplar el amplificador a la línea de alimentación. Piensa en él como un regulador de presión entre tuberías que no corresponden: protege la bomba, pero no arregla el problema de plomería. El transformador presenta la impedancia deseada en su conexión; no borra las pérdidas en otras partes del sistema.

Anota la frecuencia y la posición del medidor cuando compares lecturas de SWR. Las secciones [7.1]({{% pageref "7.1" %}}) y [7.6]({{% pageref "7.6" %}}) explican cómo hacer y verificar esas mediciones.

#### Rendimiento del sistema: el panorama completo

Para pasar del acople en una conexión al rendimiento de un radioenlace completo, tomamos en cuenta las ganancias y pérdidas de potencia a lo largo de todo el trayecto:

> **Información clave:** El análisis de un enlace (“link budget”) es la suma de la potencia del transmisor y la ganancia de las antenas menos las pérdidas del sistema tal como se observan desde el receptor. {{< link id="G8A13" >}}

Piensa en el balance de enlace (el “análisis de un enlace” del examen) como una contabilidad de la comunicación para determinar si un enlace va a funcionar:

**dBm** significa potencia relativa a 1 milivatio: 0 dBm es 1 mW, +30 dBm es 1 vatio y +50 dBm son 100 vatios. Esto le da a la contabilidad un nivel de potencia de partida:
- Comienza con la potencia del transmisor (+50 dBm para 100 W)
- Suma las ganancias de las antenas
- Resta todas las pérdidas (incluida la pérdida adicional en la línea de alimentación por una SWR alta)
- El resultado tiene que superar la sensibilidad del receptor

En un ejemplo inventado, comienza con 50 dBm, resta 2 dB de pérdida en la línea de alimentación de transmisión, suma 3 dBi de ganancia de la antena transmisora, resta 124 dB de pérdida en el trayecto, suma 3 dBi de ganancia de la antena receptora y resta 1 dB de pérdida en la línea de alimentación de recepción:

$$50-2+3-124+3-1=-71\text{ dBm}$$

Ambas ganancias de antena usan la referencia isotrópica de la [Sección 1.5]({{% pageref "1.5" %}}), y la pérdida en el trayecto usa esa misma referencia. Esto ilustra la contabilidad, no un pronóstico para un trayecto de HF en particular.

> **Información clave:** El margen de un enlace (“link margin”) es la diferencia entre el nivel de potencia recibido y el nivel de señal mínimo requerido en la entrada del receptor. {{< link id="G8A14" >}}

**Nota sobre G8A14:** El banco español dice “nivel de señal mínimo recibido”. Se refiere al nivel mínimo **requerido** para recibir la señal, no a una segunda medición de la señal que llega.

Este es tu colchón de seguridad contra el desvanecimiento (“fading”) y la interferencia. Si tu receptor necesita un mínimo de -100 dBm y recibe -71 dBm, tienes 29 dB de margen de enlace.

Recuerda: una SWR perfecta no garantiza un buen rendimiento. Una carga ficticia (“dummy load”) te da una SWR de 1:1 mientras convierte tu señal en calor. Un dipolo exterior bien ubicado con 2:1 podría hacer más contactos que una antena en el ático perfectamente acoplada. ¡No te enfoques tanto en revisar y ajustar tu SWR que pierdas de vista otros factores!
