---
chapter: "4"
section: "4.1"
questions: ["G9A01", "G9A03", "G9A05", "G9A06", "G6B04", "G6B07", "G6B11", "G6B12"]
status: publish1
---

### Sección 4.1: Líneas de alimentación y conectores

Acabas de hacer tu primer contacto transatlántico. La estación europea te da un reporte de “cinco por tres”: perfectamente legible, pero tu señal está débil. Estás usando 100 vatios en lo que debería ser una antena decente. ¿Adónde se fue tu potencia?

Como Technician, aprendiste que el acople de impedancias importa y que la SWR (en el examen: ROE) te dice algo sobre tu sistema de antena. Ahora que te preparas para usar más bandas de HF y quizás tramos más largos de línea de alimentación, necesitas entender que el “sistema de antena” no es solo la antena: es la cadena completa desde tu radio, pasando por los conectores y la línea de alimentación, hasta llegar finalmente a la antena misma.

#### Cómo entender la impedancia característica

Toda línea de alimentación tiene una impedancia característica determinada por su construcción física. En un cable de RF común de bajas pérdidas, su impedancia nominal es casi constante en todo el rango de frecuencias para el que fue diseñado:

> **Información clave:** La impedancia característica de una línea de alimentación de antena de conductor paralelo la determinan la distancia entre los centros de los conductores y el radio de los conductores. {{< link id="G9A01" >}}

La física es de una sencillez hermosa:
- ¿Separas más los conductores? La impedancia sube.
- ¿Usas alambres más gruesos? La impedancia baja.
- ¿Lo que conectes en cualquiera de los extremos? No cambia la impedancia característica del cable.
- ¿Haces la línea más larga o más corta? Su impedancia característica sigue igual.

Esas comparaciones suponen el mismo material aislante, o *dieléctrico*, entre los conductores. El dieléctrico también afecta la impedancia.

Impedancias comunes que vas a encontrar:
- **50 ohmios**: El estándar habitual en la radioafición; la mayoría de los transceptores lo esperan
- **75 ohmios**: Común en el cable de TV, pero también útil en algunas instalaciones de radioaficionado
- **450 ohmios**: *Línea de escalerilla (“window line”)*: conductores separados con espacios de aire para lograr bajas pérdidas

Esta impedancia característica es una propiedad fundamental de la línea de alimentación en sí. Cuando conectas tu radio (que espera 50 ohmios) a un cable coaxial (“coax”) de 50 ohmios y luego a una antena que también presenta 50 ohmios, la potencia fluye sin problemas por todo el sistema. Un cambio de impedancia a lo largo de la línea de alimentación —en un conector, en un empalme entre líneas distintas o en la antena— refleja parte de la potencia. En una línea de alimentación real, las ondas estacionarias resultantes pueden aumentar las pérdidas por calor. Exploraremos esos desacoples de la antena en la próxima sección. Primero, comparemos las ventajas y desventajas prácticas de los distintos tipos de línea de alimentación.

> **Información clave:** La impedancia característica típica de la línea de transmisión paralela de escalerilla (“window line”) es de 450 ohmios. {{< link id="G9A03" >}}

La línea de escalerilla (una línea paralela con ventanas rectangulares recortadas) mantiene las pérdidas bajas gracias a su alta impedancia y a que su dieléctrico es mayormente aire. Cuando está acoplada, su impedancia más alta significa menos corriente para la misma potencia, lo que reduce el calentamiento de los alambres. Esas ventanas no son decorativas: reducen las pérdidas en el dieléctrico y a la vez mantienen la separación entre los conductores.

![El cable coaxial tiene un conductor central rodeado de aislante, con una malla conductora envuelta alrededor de ese aislante. La línea de escalerilla, en cambio, tiene dos alambres paralelos que se mantienen separados mediante material aislante. Unas aberturas rectangulares eliminan gran parte del material entre los alambres, mientras mantienen fija su separación. La diferencia clave es que en el coaxial un conductor rodea al otro, mientras que en la línea de escalerilla los dos conductores van uno al lado del otro.](../../../images/s4-1-feed-lines-es.svg)
{.img-centered .mw-70 .img-mobile-full}

¿La desventaja? La línea de escalerilla exige respeto:
- Mantenla alejada de objetos metálicos
- Evita los dobleces bruscos
- Protégela de la acumulación de hielo
- Deja suficiente separación con respecto a otros cables

El coaxial es la alternativa sin complicaciones: su malla (“shield”) confina la señal deseada y ayuda a bloquear la interferencia externa. Aun así, puede fluir corriente no deseada por el exterior de esa malla; la [Sección 2.1]({{% pageref "2.1" %}}) explica cómo un inductor de ferrita (“choke”) ayuda a controlarla. La línea de escalerilla sacrifica comodidad a cambio de eficiencia, algo que vale la pena cuando cada vatio cuenta, como en la operación QRP (de baja potencia).

#### Pérdidas en la línea de alimentación: adónde se va tu potencia

He aquí algo que da qué pensar: podrías estar perdiendo más potencia en tu línea de alimentación que la que le estás entregando a tu antena. Cada pie de cable entre tu radio y tu antena actúa como un resistor y convierte la RF que generaste con tanto cuidado en calor inútil.

> **Información clave:**
> - La atenuación del cable coaxial aumenta a medida que aumenta la frecuencia. {{< link id="G9A05" >}}
> - La pérdida de una línea de alimentación de RF se expresa normalmente en decibelios por 100 pies. {{< link id="G9A06" >}}

Tres culpables te roban la señal:
1. **Efecto pelicular (“skin effect”)**: En RF, la corriente se aglomera en la superficie del conductor. A medida que sube la frecuencia, esa capa superficial se vuelve más delgada y la resistencia aumenta.
2. **Calentamiento del dieléctrico**: El aislante absorbe energía, sobre todo a medida que sube la frecuencia.
3. **Radiación no deseada**: Un daño o un blindaje deficiente pueden hacer que el coaxial deje escapar RF. La línea abierta o de escalerilla también puede radiar si sus corrientes se desbalancean, por ejemplo, cuando pasa demasiado cerca de metal.

Pongamos esto en perspectiva con el RG-8X (un cable de “término medio” muy popular). La [tabla de atenuación de RF de Davis](https://www.davisrf.com/attenuation.php) da estas cifras:
- **10 MHz (30 metros)**: 0.78 dB/100 pies; apenas se nota
- **50 MHz (6 metros)**: 2.0 dB/100 pies; ya empieza a doler
- **200 MHz (VHF)**: 4.5 dB/100 pies; ¡ay!
- **400 MHz (UHF)**: 6.0 dB/100 pies; ¡uf!

Estas son las especificaciones de un cable en particular, no de todos los productos que se venden como RG-8X. Verifica los datos del cable que vas a usar a tu frecuencia de operación.

¿Qué significa una pérdida de 4.5 dB para tu señal? A 200 MHz, si mandas 100 vatios por 100 pies de este cable, solo unos 35 vatios llegan a tu antena. ¿Y los otros 65 vatios? Calentando tu coaxial. Eso podría ser parte de la razón por la que aquella estación lejana no te escucha. El mismo cable también debilita las señales que recibes. Cuánto perjudica esa pérdida en recepción a la relación señal/ruido depende del receptor y del ruido externo que llega junto con la señal.

#### Cómo escoger la línea de alimentación para tu estación

Tu elección depende de la frecuencia, la distancia, el nivel de potencia y las limitaciones de la instalación.

**El factor distancia:**
¿Vas a correr 10 pies hasta una antena en el ático? Para un tramo corto en HF, casi cualquier coaxial de 50 ohmios en buen estado tendrá pocas pérdidas. ¿Vas a correr 200 pies hasta esa torre, el tramo que muchos radioaficionados en Puerto Rico llaman el *bajante*? Ahora la elección de la línea de alimentación se vuelve crítica. En HF, hasta un coaxial mediocre podría funcionar en tramos cortos, pero esas mismas pérdidas se multiplican con la distancia hasta dominar tu presupuesto de señal.

**Operación en HF y en 160 metros:**
160 metros es una banda de MF, aunque a menudo se agrupa con HF cuando se habla de estaciones.
Tanto la línea de escalerilla como el coaxial tienen su lugar. Las bajas pérdidas de la línea de escalerilla la hacen una buena opción para tramos largos, siempre que puedas pasarla lejos del metal, incluidos otros cables, las patas de la torre y las canaletas de desagüe. A menudo usarás un sintonizador de antena (“tuner”) adecuado, y el hielo o el agua pueden afectar la línea.

Un coaxial de calidad sacrifica algo de eficiencia a cambio de comodidad: resiste la intemperie si las conexiones exteriores están bien selladas, le afecta menos el metal cercano y se conecta directamente a tu radio. Para la mayoría de las estaciones de HF, un buen coaxial es la opción práctica.

**Operación en VHF/UHF:**
Frecuencias más altas significan pérdidas más altas. Un coaxial que funciona adecuadamente en HF podría perder la mitad de tu potencia en 2 metros en un tramo largo. En UHF podrías ver pérdidas significativas incluso con un buen coaxial. ¿Tramos cortos? Tu cable actual podría servir si sus especificaciones se ajustan al trabajo. ¿Tramos más largos? Invierte en un cable de mejor calidad.

**Consideraciones de potencia:**
Los operadores QRP pueden usar un coaxial más liviano si la pérdida es aceptable para el tramo; cuando trabajas con 5 vatios, el manejo de potencia por lo general no es la preocupación principal. Súbelo a 1,500 vatios y un coaxial demasiado pequeño puede calentarse lo suficiente como para derretir su aislante, sobre todo con una SWR alta.

#### Conectores de RF: más allá de los adaptadores del portátil

Una vez escojas el cable, necesitas conectores adecuados en cada extremo. Un conector corroído o mal instalado puede desperdiciar potencia.

##### Repaso rápido: los conectores más comunes

Puede que reconozcas los conectores SMA de los radios portátiles, los conectores UHF (PL-259/SO-239) de los equipos móviles y de base, y los conectores BNC por su rápido acople de giro y traba.

##### BNC en frecuencias de HF
> **Información clave:** El límite de frecuencia superior típico para una operación con baja ROE de los conectores BNC de 50 ohmios es de *4 GHz*. {{< link id="G6B04" >}}

Un conector BNC adecuado puede manejar una estación de HF de 100 vatios; verifica las especificaciones del conector y del cable que vas a usar. Lo vas a ver en equipos de prueba como analizadores de antenas y osciloscopios, donde su rápida conexión de giro y traba resulta práctica. Muchos transceptores y antenas de HF vienen con conectores UHF, y las opciones de BNC para coaxial grueso son más limitadas. Aun así, el BNC es una opción útil en equipos portátiles y de prueba.

##### Tipo N: una opción poco apreciada
> **Información clave:** Un conector tipo N es un *conector para RF resistente a la humedad y útil hasta 10 GHz*. {{< link id="G6B07" >}}

El tipo N tiene mucho a su favor. Es muy resistente a la intemperie, mantiene una impedancia controlada y funciona hasta frecuencias de microondas. Muchas versiones manejan bastante potencia en HF, pero verifica la especificación del conector que vas a usar a tu frecuencia antes de conectar un amplificador.

¿Por qué no todos usamos el tipo N? La mayoría de los transceptores de radioaficionado vienen con conectores UHF, así que eso es lo que usamos. Cambiar al tipo N implica usar adaptadores o reemplazar conectores, lo que añade complicaciones y puede anular algunas de sus ventajas. Aun así, para instalaciones exteriores permanentes o para trabajar señales débiles en VHF/UHF, vale la pena considerar el tipo N.

##### SMA: pequeño pero capaz
> **Información clave:** Un conector SMA es un *pequeño conector roscado adecuado para señales de hasta varios GHz*. {{< link id="G6B11" >}}

Además de en los portátiles, vas a encontrar estos diminutos conectores roscados en equipos SDR y en equipos de prueba compactos. Su ventaja principal es el tamaño: logran manejar frecuencias impresionantes en un conector apenas más grande que la goma de borrar de un lápiz.

##### Conexiones de audio y control
> **Información clave:** Los conectores *RCA Phono* se utilizan habitualmente para las *señales de baja frecuencia o de corriente continua (CC)* en un transceptor. {{< link id="G6B12" >}}

Esos conectores RCA en la parte de atrás de tu transceptor manejan las señales de audio y control para modos digitales, la activación del PTT y bocinas externas. En algunos equipos, los conectores RCA también pueden llevar RF, así que fíjate en las etiquetas.

#### Cómo armar tu sistema de antena completo

Llevar la potencia a tu antena de forma eficiente es solo parte de la historia. ¿Qué pasa cuando esa potencia llega a la antena? ¿La acepta tu antena, o refleja potencia de vuelta por la línea de alimentación y crea las ondas estacionarias que estudiaste como Technician? Ahí es donde entran en juego el acople de impedancias y la SWR: el eslabón final crítico de tu sistema de antena, que exploraremos en la próxima sección.
