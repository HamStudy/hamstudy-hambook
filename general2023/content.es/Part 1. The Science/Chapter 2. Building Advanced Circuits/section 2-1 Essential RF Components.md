---
chapter: "2"
section: "2.1"
questions: ["G6A03", "G6A05", "G6A04", "G6A08", "G6B01", "G6B05", "G6A11", "G6B10", "G6A06", "G6B08"]
status: publish1
---

### Sección 2.1: Componentes esenciales de RF

¿Recuerdas esos componentes electrónicos básicos de cuando estudiaste para Technician? A radiofrecuencias, sobre todo en las bandas de HF, ¡se comportan de maneras sorprendentes! Ese condensador (capacitor) que funciona perfectamente en un circuito de audio puede ser inútil en un filtro de RF. Un simple resistor podría, de pronto, actuar como un inductor indeseado.

Entender estos comportamientos en RF ayuda a explicar por qué las antenas funcionan mejor en unas bandas que en otras y cómo tu transceptor separa una señal entre miles.

#### Diodos: más que calles de una sola vía

Cuando estudiaste para Technician, aprendiste que los diodos actúan como calles de una sola vía para la corriente. A radiofrecuencias, ¡hacen trucos todavía más interesantes!

##### Voltaje de umbral directo

Un diodo es como un portón de una sola vía, y el voltaje es el empujón que lo abre. Un voltaje directo pequeño abre el portón apenas una rendija y deja pasar un hilito de corriente. Cerca del **voltaje de umbral directo** del diodo, el portón prácticamente se abre de par en par. A partir de ahí, es el resto del circuito el que limita cuánta corriente fluye.

Cada tipo de diodo tiene un umbral directo aproximado distinto:

> **Información clave:**
> - El voltaje de umbral directo aproximado de un diodo de germanio es 0.3 voltios. {{< link id="G6A03" >}}
> - El voltaje de umbral directo aproximado de un diodo de unión de silicio es 0.7 voltios. {{< link id="G6A05" >}}

Las señales que llegan de una antena pueden ser diminutas. Los diodos de germanio y algunos diodos Schottky adecuados conducen con voltajes directos bajos, lo que los hace útiles en **detectores** que recuperan la voz o la música de las señales de AM. La detección puede ocurrir incluso por debajo del umbral habitual, cuando el portón está abierto apenas una rendija.

Con una buena antena y un audífono sensible, un radio de galena (“crystal radio”) te puede permitir escuchar una emisora local de AM potente sin batería ni amplificador. La propia señal recibida suministra la energía.

#### Condensadores: cómo escoger el tipo correcto para RF

Quizás recuerdes de tus estudios para Technician que los condensadores almacenan energía en campos eléctricos y bloquean la CC (“DC”) mientras dejan pasar la CA (“AC”). A radiofrecuencias, el tipo de condensador que uses se vuelve crítico.

> **Información clave:**
> - Los condensadores electrolíticos se caracterizan por su alta capacidad para un volumen (tamaño) dado. {{< link id="G6A04" >}}
> - Los condensadores cerámicos de bajo voltaje se caracterizan por su costo comparativamente bajo. {{< link id="G6A08" >}}

Aunque los condensadores electrolíticos meten una capacitancia impresionante (en el examen: *capacidad*) en poco espacio, tienen limitaciones importantes a radiofrecuencias. La mayoría están polarizados, lo que significa que el voltaje entre sus terminales debe tener la polaridad marcada. ¡Eso no es lo mismo que exigir que la corriente fluya en una sola dirección! El condensador de una fuente de poder (“power supply”) se carga y se descarga, así que su corriente se invierte mientras su terminal positivo puede seguir estando al voltaje más alto.

Si lo que se invierte es el voltaje, queda aplicado en la dirección equivocada y puede dañar el condensador. No existe un margen general de 1–2 V de voltaje inverso que puedas dar por seguro. Sigue las especificaciones del fabricante de voltaje y de corriente de rizado (“ripple current”); la especificación de corriente de rizado te dice cuánta corriente de carga y descarga puede manejar el condensador.

Los condensadores electrolíticos también tienen resistencia e inductancia internas, lo que puede limitar su eficacia a radiofrecuencias. Piensa en ellos como tanques de agua elevados: excelentes para almacenar grandes cantidades, pero lentos para responder a cambios rápidos. Por eso tu transceptor usa condensadores electrolíticos principalmente para el filtrado de la fuente de poder, donde manejan cambios relativamente lentos en el voltaje de CC.

Para la mayoría de las aplicaciones de RF, los condensadores cerámicos son mejor opción. No están polarizados (se permite cualquier polaridad de voltaje) y son baratos. Los tipos adecuados responden bien a los cambios rápidos de las señales de RF. Por eso tu transceptor tiene tantos condensadores cerámicos en sus circuitos de RF para filtrar, sintonizar y acoplar señales entre etapas.

#### Inductores y ferritas: maestros del campo magnético

Los inductores (bobinas) son esenciales en los circuitos de RF: ayudan a filtrar señales, acoplar impedancias y formar circuitos resonantes junto con los condensadores. En RF, el material dentro de una bobina afecta muchísimo su rendimiento.

##### Núcleos de ferrita: materiales selectivos en frecuencia

> **Información clave:** El rendimiento de un núcleo de ferrita a diferentes frecuencias lo determina la composición o “mezcla” (“mix”) de los materiales utilizados. {{< link id="G6B01" >}}

Los núcleos de ferrita no son de “talla única”: los fabricantes los formulan específicamente para distintos rangos de frecuencia.

Un núcleo de ferrita que funciona de maravilla en 3.5 MHz podría ser malísimo en 28 MHz debido a su composición. Los fabricantes ofrecen varias “mezclas” (como el Tipo 43, el Tipo 61, etc.) optimizadas para bandas específicas. Cuando compres cuentas o núcleos de ferrita para resolver problemas de interferencia, escoger la mezcla correcta puede hacer una gran diferencia.

##### Inductores toroidales: maravillas en forma de dona

> **Información clave:** Entre las ventajas de utilizar un inductor toroidal con núcleo de ferrita están: se pueden obtener valores altos de inductancia, las propiedades magnéticas del núcleo pueden ser optimizadas para un rango específico de frecuencias y la mayor parte del campo magnético está contenido en el núcleo. {{< link id="G6B05" >}}

Esos núcleos de ferrita en forma de dona que ves en filtros y sintonizadores de antena (“tuners”) ofrecen ventajas importantes para aplicaciones de RF:

1. **Autoblindaje**: Mantener la mayor parte del campo magnético dentro del núcleo reduce el acoplamiento indeseado con componentes cercanos
2. **Tamaño compacto**: Valores de inductancia más altos en espacios más pequeños
3. **Personalización**: Distintas mezclas para distintos rangos de frecuencia

##### La frecuencia de autorresonancia de una bobina

Hay otro comportamiento de RF que debes vigilar: las vueltas adyacentes de una bobina tienen una pequeña capacitancia entre ellas. Aunque no hayas instalado un condensador aparte, esta capacitancia parásita y la inductancia de la bobina forman un circuito resonante.

> **Información clave:** Por encima de su frecuencia auto-resonante, un inductor se vuelve capacitivo. {{< link id="G6A11" >}}

![El diagrama de arriba muestra un inductor ideal como una bobina entre dos terminales. El diagrama de abajo modela una bobina real como el mismo inductor con un condensador conectado en paralelo. Este condensador representa la pequeña capacitancia indeseada entre las vueltas de la bobina, no una pieza aparte añadida al circuito. Por lo tanto, la bobina tiene tanto inductancia como capacitancia, que pueden entrar en resonancia juntas en lugar de comportarse como un inductor ideal a todas las frecuencias.](../../../images/s2-1-inductor-self-resonance-es.svg)
{.img-centered .mw-60 .img-mobile-full caption="Una bobina real tiene capacitancia entre sus vueltas. Cerca de la autorresonancia y por encima de ella, el modelo de inductor ideal ya no basta."}

Por ejemplo, un choque de RF (“RF choke”) cuya autorresonancia esté por debajo de tu frecuencia de operación quizás no te dé la reactancia inductiva creciente que esperas. Verifica su comportamiento a la frecuencia que necesitas, no solo la inductancia marcada en la pieza.

##### Cuentas de ferrita: luchadoras contra la interferencia de RF

¿Alguna vez has notado que muchos cables de computadora tienen un bulto cilíndrico cerca de un extremo? ¡Esas son cuentas de ferrita (“ferrite beads”)!

> **Información clave:** Una cuenta o núcleo de ferrita reduce la corriente de RF en modo común en la malla (“shield”) de un cable coaxial creando una impedancia en el camino de la corriente. {{< link id="G6B10" >}}

En el cable coaxial (“coax”), la corriente de la señal deseada viaja por el conductor central y regresa por el lado interior de la malla. Esas corrientes iguales y opuestas cancelan en gran medida sus efectos magnéticos en una ferrita que rodee todo el cable. La corriente indeseada en modo común por el lado exterior de la malla no tiene esa cancelación. Se topa con la impedancia de la ferrita, que puede incluir tanto reactancia como pérdidas, mientras que la señal deseada se ve mucho menos afectada.

En la radioafición usamos ferritas para evitar la interferencia de RF en equipos de audio, conexiones de computadora y líneas de alimentación de antenas. Las distintas “mezclas” de ferrita se formulan para funcionar mejor en rangos de frecuencia específicos.

#### Resistores: no todos los tipos sirven en RF

Los resistores (en el examen: *resistencias*) parecen sencillos, pero a radiofrecuencias su construcción se vuelve crítica:

> **Información clave:** No deben usarse resistencias de alambre bobinado en circuitos de RF porque la inductancia de la resistencia puede hacer que el comportamiento del circuito sea impredecible. {{< link id="G6A06" >}}

Los resistores de alambre bobinado son exactamente lo que su nombre indica: alambre enrollado alrededor de un soporte para crear resistencia. Ese embobinado crea un inductor junto con el resistor, un componente oculto que puede causar estragos en los circuitos de RF.

Para trabajos de RF, los resistores adecuados de composición de carbón, los de película metálica o los resistores especiales para RF son mejores opciones porque minimizan la inductancia indeseada. Revisa las especificaciones de RF de la pieza.

#### LED: diodos emisores de luz

> **Información clave:** Un LED está polarizado directamente (“forward biased”) cuando emite luz. {{< link id="G6B08" >}}

“Polarizado directamente” significa que el voltaje se aplica en la dirección correcta: positivo al ánodo y negativo al cátodo. En muchos LED de montaje por orificio (“through-hole”), el ánodo tiene la pata más larga. Si recortaron las patas o el LED viene en otro encapsulado, revisa las marcas o las especificaciones. A diferencia de los bombillos incandescentes, los LED solo funcionan si se conectan con la polaridad correcta. También necesitan que se les limite la corriente, a menudo con un resistor en serie. Esto no es exclusivo de RF, pero sale en el examen y es importante cuando usas LED en accesorios o proyectos para tu estación.

#### Componentes de RF en acción

Las diferencias en cómo se comportan los componentes a radiofrecuencias explican muchas experiencias cotidianas en la radioafición. Cuando tu antena acopla bien en 40 metros pero no en 15 metros, estás viendo en acción la reactancia que depende de la frecuencia. Cuando unas ferritas en un cable eliminan el ruido de RF de tu bocina, estás presenciando el bloqueo selectivo de las corrientes en modo común.

Estos componentes pueden dirigir la corriente, filtrar señales y almacenar energía. Para hacer una señal más potente hace falta una fuente adicional de energía, como una batería o una fuente de poder. Un amplificador usa esa energía para reforzar la señal.
