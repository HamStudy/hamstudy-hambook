---
chapter: "2"
section: "2.4"
questions: ["G6A07", "G7B03", "G6B02", "G6B03", "G6B06", "G7B06", "G7B05"]
status: publish1
---

### Sección 2.4: Fundamentos de los circuitos digitales

Las fuentes conmutadas de la sección anterior usan transistores para encender y apagar la corriente. Los circuitos digitales también usan la conmutación, pero su propósito es representar y procesar información. Dentro de tu radio, estos circuitos se encargan de tareas como controlar los ajustes y procesar las señales. Para entender cómo funcionan, empezaremos con dos estados: bajo y alto.

#### La diferencia digital: estados binarios

A diferencia de los circuitos analógicos, que trabajan con voltajes y corrientes que varían de forma continua, la lógica digital representa la información con dos estados: bajo o alto (normalmente representados como 0 o 1). Cada estado admite un rango de voltajes; los pequeños cambios por ruido dentro de ese rango no tienen por qué cambiar el valor. Este enfoque binario crea circuitos que son:
- Más resistentes al ruido y a la interferencia
- Capaces de realizar operaciones precisas y repetibles
- Capaces de realizar funciones lógicas complejas

Estos estados confiables permiten que los circuitos digitales hagan cálculos con muestras de una señal. Esa es la base del procesamiento digital de señales, que exploraremos en el próximo capítulo.

#### Transistores como interruptores

Anteriormente en este capítulo vimos cómo una corriente de base pequeña controla una corriente mayor en un transistor bipolar. La conmutación digital usa dos condiciones de operación:

> **Información clave:** Los puntos de operación de un transistor bipolar utilizado como interruptor son los de saturación y de corte. {{< link id="G6A07" >}}

En **corte**, fluye muy poca corriente de colector, como en un interruptor abierto (en posición de apagado). En **saturación**, el voltaje entre colector y emisor es pequeño, como en un interruptor cerrado (en posición de encendido). La carga sigue limitando la corriente. Por ejemplo, un transistor puede apagar un indicador en corte y encenderlo en saturación.

#### Compuertas lógicas: las que toman las decisiones digitales

Los bloques fundamentales de los circuitos digitales son las compuertas lógicas (en el examen: *puertas*), componentes que realizan funciones básicas de toma de decisiones a partir de sus entradas:

> **Información clave:** En una puerta AND de dos entradas, la salida está alta (1) solo cuando ambas entradas están altas. {{< link id="G7B03" >}}

![El símbolo de la compuerta AND tiene el borde izquierdo plano y el borde derecho curvo, como una D mayúscula. Dos líneas de entrada, A y B, entran por la izquierda; una línea de salida sale por la derecha. La salida está alta solo cuando ambas entradas están altas. Si una de las entradas, o ambas, están bajas, la salida está baja.](../../../images/s2-4-and-gate-es.svg)
{.img-centered .mw-60 .img-mobile-full}

 A | B | Salida
:-:|:-:|:------:
 0 | 0 | 0
 0 | 1 | 0
 1 | 0 | 0
 1 | 1 | 1
{.w-50 caption="Tabla de verdad de la compuerta AND"}

Una compuerta AND funciona como dos interruptores en serie. Ambos tienen que estar cerrados para que fluya la corriente.

Otras compuertas básicas son OR, NOT, NOR, NAND y XOR.

#### Circuitos integrados: tecnología en un encapsulado

Los equipos modernos usan circuitos integrados (IC) para la mayoría de las funciones digitales. Estos chips combinan muchos elementos de circuito en un solo encapsulado, desde pequeños bloques lógicos hasta procesadores con millones de transistores.

##### MMIC: procesamiento de RF en un encapsulado diminuto

> **Información clave:** MMIC (en español, CIMM) significa “Monolithic Microwave Integrated Circuit”: circuito integrado monolítico de microondas. {{< link id="G6B02" >}}

Un circuito integrado monolítico de microondas se fabrica sobre un solo chip semiconductor. Puede manejar señales de RF analógicas y funcionar como amplificador, mezclador, oscilador o filtro.

Los MMIC son una de las razones principales por las que los radios portátiles y los radios para el carro de hoy pueden ofrecer funciones sofisticadas en tamaños compactos.

##### CMOS vs. TTL: familias lógicas digitales

Los IC digitales vienen en distintas “familias” con características propias:

> **Información clave:** Una ventaja de los circuitos integrados CMOS en comparación con los circuitos integrados TTL es su bajo consumo de energía. {{< link id="G6B03" >}}

**CMOS (semiconductor complementario de metal-óxido, “complementary metal-oxide-semiconductor”)** puede usar muy poca energía, especialmente cuando no está conmutando. **TTL** significa **lógica transistor-transistor** (“transistor-transistor logic”).

Verifica las especificaciones reales de alimentación y de entrada de un dispositivo antes de conectar familias lógicas distintas. La conmutación CMOS sigue consumiendo energía, así que los chips más rápidos y complejos pueden usar bastante potencia. Los equipos modernos de radioaficionado usan ampliamente la tecnología CMOS por su eficiencia energética, algo particularmente importante en los dispositivos portátiles y de batería. Esta decisión tecnológica influye directamente en la duración de la batería de tu radio y en el calor que genera.

#### Amplificadores operacionales: el puente entre lo analógico y lo digital

Aunque nos estamos enfocando en los circuitos digitales, es importante entender cómo los circuitos analógicos y digitales trabajan juntos:

> **Información clave:** Un circuito integrado amplificador operacional es un dispositivo analógico. {{< link id="G6B06" >}}

![Un amplificador operacional se dibuja como un triángulo que apunta hacia la derecha. Dos entradas llegan por su lado izquierdo plano: la entrada superior está marcada con un signo menos y la inferior con un signo más. La salida sale por la punta derecha del triángulo. El signo menos identifica la entrada inversora y el signo más, la entrada no inversora; son entradas de señal, no las conexiones de alimentación del amplificador.](../../../images/s2-4-op-amp.svg)
{.float-right .img-small caption="Símbolo del amplificador operacional"}

Los amplificadores operacionales (op-amps) son IC analógicos versátiles que:
- Amplifican y acondicionan señales
- Crean filtros activos
- Sirven de separador (“buffer”) entre etapas del circuito

Los op-amps suelen formar la interfaz crítica entre las señales analógicas (de antenas o micrófonos) y los sistemas de procesamiento digital dentro de los transceptores modernos. Pueden preparar señales para un convertidor analógico-digital y filtrar o aislar la salida de un convertidor digital-analógico. Los convertidores hacen la conversión; el op-amp sigue siendo un dispositivo analógico.

#### Elementos digitales de almacenamiento y procesamiento

Los circuitos digitales incluyen componentes especializados para manejar la información digital:

##### Registros de desplazamiento: cómo se mueven los datos digitales

> **Información clave:** Un registro de desplazamiento (“shift register”) es un conjunto de circuitos con reloj que pasa los datos en pasos a lo largo del conjunto. {{< link id="G7B06" >}}

Un **bit** es un dígito binario, 0 o 1. Un **reloj** (“clock”) marca los pasos de tiempo.

![Cinco filas muestran cuatro etapas de un registro conectadas en cadena, con los datos moviéndose de izquierda a derecha. Las cuatro etapas empiezan en cero. Un uno entra en el primer paso del reloj, seguido de ceros en los pasos siguientes. En los tres pasos de reloj siguientes, el uno se mueve a la segunda, la tercera y la cuarta etapa. Todas las demás etapas mantienen un cero. Cada paso del reloj mueve el bit almacenado una etapa hacia la salida, a la derecha.](../../../images/s2-4-shift-register-static-es.svg)
{.img-centered .mw-60 .img-mobile-full caption="Un 1 seguido de ceros avanza una etapa hacia la derecha en cada paso del reloj."}

Un registro de desplazamiento funciona como una fila de personas pasándose baldes de agua, pero con datos digitales: cada pulso de una señal de reloj mueve los datos una posición más adelante en la fila. Este movimiento secuencial es importante para:
- Convertir entre formas de datos en serie y en paralelo
- Crear retardos de tiempo precisos
- Generar patrones de bits específicos

Los registros de desplazamiento se usan mucho para el procesamiento digital de señales en los transceptores modernos y en los circuitos de codificación/decodificación de los modos de comunicación digitales.

##### Contadores binarios: cómo seguir los estados digitales

> **Información clave:** Un contador binario de 3 bits tiene 8 estados. {{< link id="G7B05" >}}

Un contador binario es un circuito digital que avanza por una secuencia de estados binarios con cada pulso de reloj. Para un contador de 3 bits:

| Decimal | Binario |
|:-------:|:------:|
| 0       | 000    |
| 1       | 001    |
| 2       | 010    |
| 3       | 011    |
| 4       | 100    |
| 5       | 101    |
| 6       | 110    |
| 7       | 111    |
{.w-50}

Eso da $2^3 = 8$ estados diferentes: dos posibilidades por cada uno de los tres bits. El valor más grande es siete porque se empieza a contar desde cero.

Los contadores binarios son fundamentales para:
- La síntesis de frecuencia en los transceptores modernos
- Las pantallas digitales de frecuencia
- Las funciones de temporización y control

La cantidad de bits de un contador determina cuántos estados puede representar: $2^n$ estados diferentes para un contador de n bits. Esta relación exponencial explica por qué añadir solo unos pocos bits aumenta muchísimo las capacidades de un sistema digital.

#### La base digital de las funciones avanzadas del radio

Aunque nos hemos enfocado en los componentes fundamentales, estos bloques digitales se combinan para crear las capacidades sofisticadas de los equipos modernos:

- El **procesamiento digital de señales (DSP)** usa estos elementos a altas velocidades para filtrar señales y reducir el ruido
- El **radio definido por software (SDR)** usa procesamiento digital para realizar las funciones del radio en software que corre sobre hardware de procesamiento, en lugar de en circuitos analógicos fijos
- La **operación en modos digitales** depende de estos componentes para codificar y decodificar señales

Cuando usas funciones como la reducción de ruido, los filtros de rechazo (“notch”) o las interfaces para modos digitales, te estás beneficiando de estos fundamentos digitales trabajando juntos.

#### Lo que viene

Tanto los circuitos analógicos como los digitales necesitan una forma de describir sus conexiones y verificar su comportamiento. Un diagrama esquemático muestra cómo encajan los componentes; un medidor o una pantalla de formas de onda te permite comparar el circuito funcionando con esa descripción. Esas son las dos vistas que conectaremos en la próxima sección.
