---
chapter: "2"
section: "2.2"
questions: ["G6A09", "G6A10", "G6A12", "G7B08", "G7B10", "G7B04", "G7B02", "G7B11", "G7B07", "G7C05", "G7B01"]
status: publish1
---

### Sección 2.2: Transistores y amplificación

Un transmisor típico empieza con una señal de RF de baja potencia. Antes de que esa señal llegue a la antena, los amplificadores la elevan hasta la potencia de salida deseada. Esto ocurre dentro de un radio portátil (“handheld”) o de un radio de HF; añadir un amplificador de potencia aparte le da a la señal otro empujón. Los receptores también usan amplificadores para reforzar las señales débiles y producir sonido en una bocina.

Para lograrlo, un amplificador usa una señal de entrada pequeña para controlar una corriente mayor que viene de una batería o de una fuente de poder (“power supply”). Los transistores y los tubos de vacío proveen ese control.

#### Transistores: los bloques básicos de la amplificación

Los transistores son dispositivos semiconductores que pueden amplificar señales o encender y apagar la corriente. Los dos tipos principales son los transistores de unión bipolar y los transistores de efecto de campo. Se diferencian en la forma en que controlan la corriente.

##### Transistores de unión bipolar (BJT)

Los transistores bipolares constan de tres capas semiconductoras (colector, base y emisor). Una corriente pequeña por la base controla una corriente mucho mayor entre el colector y el emisor.

Más adelante en este capítulo usaremos ese mismo control para la conmutación digital, donde el transistor opera en corte y saturación.

##### Transistores de efecto de campo (FET)

Los FET usan un campo eléctrico procedente de un terminal de control llamado **puerta** (“gate”) para controlar la corriente a través de un canal semiconductor. Un tipo es el **MOSFET**, o *transistor de efecto de campo de metal-óxido-semiconductor*.

> **Información clave:** En la construcción de un MOSFET, la puerta está separada del canal por una fina capa aislante. {{< link id="G6A09" >}}

Esta capa aislante crea una impedancia de entrada extremadamente alta, ya que prácticamente no entra a la puerta ninguna corriente de DC (en el examen: CC) constante. Aun así, cargar y descargar la capacitancia (en el examen: *capacidad*) de la puerta requiere corriente cuando su voltaje cambia. El voltaje en la puerta crea un campo eléctrico que controla el flujo de corriente entre la fuente (“source”) y el drenaje (“drain”).

Ambos tipos de transistor tienen funciones importantes en tu radio. Los transistores bipolares se usan a menudo en etapas de audio y de RF de bajo nivel, mientras que los MOSFET son comunes en los amplificadores de potencia de RF y en algunas etapas de entrada (“front ends”) de receptores.

#### Tubos de vacío: cómo entender una tecnología clásica

La mayoría de los radios nuevos usan transistores, pero todavía encontrarás tubos de vacío en radios antiguos, en equipos de audio especializados y en amplificadores de RF de alta potencia. Los tubos diseñados para esos amplificadores pueden manejar voltajes y niveles de potencia altos.

Los tubos de vacío funcionan controlando un chorro de electrones que fluye a través del vacío desde un cátodo caliente hasta una placa (ánodo).

> **Información clave:**
> - La rejilla de control de un tubo de vacío regula el flujo de electrones entre el cátodo y la placa. {{< link id="G6A10" >}}
> - El propósito principal de una rejilla pantalla (“screen grid”) en un tubo de vacío es reducir la capacidad entre la rejilla y la placa. {{< link id="G6A12" >}}

La rejilla de control actúa como un portón: varía el flujo de electrones según su voltaje. Pequeños cambios de voltaje en la rejilla causan grandes cambios en la corriente de placa, y eso produce la amplificación.

La rejilla pantalla se encuentra entre la rejilla de control y la placa, y reduce la capacitancia entre ellas. Menos capacitancia significa menos retroalimentación de la salida hacia la entrada, lo que ayuda a evitar oscilaciones indeseadas en los amplificadores de RF.

Aunque la mayoría de los equipos nuevos de radioaficionado usan tecnología de estado sólido (transistores), los tubos todavía se encuentran en:
- Algunos amplificadores de alta potencia, tanto comerciales como de radioaficionado
- Equipos antiguos que muchos radioaficionados todavía disfrutan usar
- Equipos de audio especializados, donde algunos prefieren sus características

#### Clases de amplificadores: eficiencia contra fidelidad

Las “clases” de amplificador (`A`, `B`, `AB`, `C`) describen cuándo un transistor o un tubo conduce corriente durante el ciclo de la forma de onda de una señal. Estas clases reflejan un compromiso que enfrentan todos los amplificadores entre la eficiencia y la **fidelidad de la señal**: qué tan fielmente la salida reproduce la señal de entrada.

##### Eficiencia del amplificador

> **Información clave:** Para determinar la eficiencia de un amplificador de potencia de RF, se divide la potencia de salida de RF por la potencia de entrada de CC. {{< link id="G7B08" >}}
>
> $$\text{Eficiencia} = \frac{RF_{salida}}{CC_{entrada}} \cdot 100\%$$

Por ejemplo, si un amplificador toma 200 vatios de tu fuente de poder pero produce solo 100 vatios de salida de RF, su eficiencia es ($\frac{100}{200} = 50\%$). La potencia restante se convierte en calor, lo que explica por qué algunos amplificadores necesitan abanicos de enfriamiento.

La eficiencia varía según el circuito, la señal y el nivel de salida; el nombre de una clase no especifica un porcentaje fijo. Las clases que siguen describen durante qué parte de cada ciclo conduce el dispositivo.

![Cuatro barras de igual longitud representan cada una un ciclo completo de la señal. La parte sombreada muestra cuándo conduce corriente un dispositivo amplificador. La clase A conduce durante todo el ciclo, o 360 grados. La clase B conduce durante la mitad del ciclo, o 180 grados. La clase AB conduce durante más de la mitad pero menos del ciclo completo. La clase C conduce durante menos de la mitad. Las partes sin sombrear muestran cuándo el dispositivo no conduce; las barras comparan el tiempo de conducción, no la potencia de salida.](../../../images/s2-2-amplifier-conduction-es.svg)
{.img-centered .mw-70 .img-mobile-full caption="La parte sombreada es el intervalo de conducción. AB está entre la mitad y un ciclo completo; C es menos de la mitad."}

##### Linealidad del amplificador

> **Información clave:** Un amplificador lineal es un amplificador en el que la salida conserva la forma de onda de entrada. {{< link id="G7B10" >}}

La linealidad se refiere a qué tan fielmente un amplificador reproduce su señal de entrada. En un amplificador perfectamente lineal, la salida es una copia exacta (pero más grande) de la entrada. Esto es crucial en los modos donde la forma de la señal contiene información, como la operación de voz en banda lateral única (SSB), las señales de AM y modos digitales como PSK31.

Ahora veamos las principales clases de amplificadores:

##### Amplificadores clase `A`: máxima fidelidad

> **Información clave:** En un amplificador de clase `A`, el dispositivo amplificador conduce corriente el 100% del tiempo. {{< link id="G7B04" >}}

Los amplificadores clase `A` pueden ofrecer una linealidad excelente, pero su eficiencia es relativamente baja. El dispositivo conduce durante todo el ciclo de la forma de onda y, dentro de sus límites de operación, puede reproducir fielmente la entrada. Encontrarás amplificación clase A en las etapas de entrada de los receptores y en etapas de bajo nivel donde la exactitud de la señal es crucial.

##### Amplificadores clase `C`: máxima eficiencia

> **Información clave:**
> - Los amplificadores de clase C tienen la mayor eficiencia de estas clases. {{< link id="G7B02" >}}
> - Una etapa de potencia de clase C es apropiada para amplificar señales de FM. {{< link id="G7B11" >}}

Los amplificadores clase C conducen durante menos del 50% del ciclo de la forma de onda: logran una eficiencia alta, pero no conservan una envolvente de amplitud que varía. Un circuito de salida sintonizado convierte los pulsos de corriente del dispositivo en una salida de RF sinusoidal.

Como la FM codifica la información en la frecuencia y no en la amplitud, la distorsión que introduce la clase C no afecta el contenido de información, lo que la hace ideal para transmisores de FM.

##### Clase `B` y `AB`: el punto medio

La clase B (50% de conducción) y la clase AB (más del 50% pero menos del 100% de conducción) ofrecen un término medio entre eficiencia y linealidad. La mayoría de los transmisores de SSB usan clase AB en sus etapas finales para equilibrar una eficiencia razonable con una linealidad aceptable.

#### Osciladores: generadores de señales

Un amplificador también puede ayudar a generar una señal. Con la retroalimentación y la selección de frecuencia adecuadas, se convierte en parte de un oscilador. Los osciladores proveen las señales de RF que se usan en los transmisores y para la conversión de frecuencia en los receptores:

> **Información clave:** Los componentes básicos de un oscilador de onda sinusoidal son un filtro y un amplificador que funcionan en un lazo de retroalimentación. {{< link id="G7B07" >}}

Un oscilador necesita tres elementos:
1. Amplificación para superar las pérdidas
2. Selección de frecuencia (filtrado)
3. Retroalimentación positiva que refuerce la oscilación

![Un amplificador envía una señal hacia la salida. Antes de la salida, una derivación toma parte de esa señal, la pasa por una red selectiva de frecuencia y la devuelve a la entrada del amplificador, formando un lazo. La señal que regresa refuerza la oscilación a la frecuencia seleccionada, mientras el amplificador repone la energía que se pierde en el circuito.](../../../images/s2-2-oscillator-feedback-es.svg)
{.img-centered .mw-70 .img-mobile-full caption="El amplificador repone la energía perdida; la retroalimentación refuerza la frecuencia seleccionada."}

Muchos osciladores usan un circuito tanque LC (inductor-capacitor) para seleccionar la frecuencia. Como vimos en el capítulo anterior, su inductancia y su capacitancia determinan esa frecuencia.

Los transceptores modernos suelen usar síntesis digital directa (DDS) para generar frecuencias. Los sistemas DDS usan técnicas digitales para generar formas de onda analógicas, lo que permite cambios de frecuencia rápidos con una estabilidad excelente.

> **Información clave:** Un sintetizador digital directo (DDS) se caracteriza por una frecuencia de salida variable con la estabilidad de un oscilador a cristal. {{< link id="G7C05" >}}

Un reloj de referencia controlado por cristal marca el ritmo de la secuencia digital. Al cambiar esa secuencia se selecciona otra frecuencia de salida, sin perder la referencia de tiempo estable del reloj.

#### Estabilidad del amplificador

La retroalimentación que hace funcionar un oscilador puede causar problemas en un amplificador común y corriente:

> **Información clave:** El propósito de neutralizar un amplificador es eliminar las autooscilaciones. {{< link id="G7B01" >}}

La autooscilación ocurre cuando parte de la salida de un amplificador regresa a su entrada con la fase precisa para crear un lazo de retroalimentación. Las técnicas de neutralización cancelan esta retroalimentación indeseada, normalmente devolviendo una señal igual pero opuesta.


---

A continuación veremos cómo las fuentes de poder convierten la electricidad de tu casa en los voltajes de DC estables que necesita tu equipo de radio.
