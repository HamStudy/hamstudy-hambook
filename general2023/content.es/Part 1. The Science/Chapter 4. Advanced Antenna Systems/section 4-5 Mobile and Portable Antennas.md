---
chapter: "4"
section: "4.5"
questions: ["G4E01", "G4E06", "G4E02", "G4E05", "G9D08", "G9D04", "G9D11", "G9D03"]
status: publish1
---

### Sección 4.5: Antenas móviles y portátiles

La libertad de andar de un lado a otro con el radio: esa es la promesa de la operación móvil y portátil. Los privilegios de General para los que estás estudiando pueden convertir un viaje por carretera en una oportunidad de hacer contactos con todo el mundo, cada visita a un parque en una activación de Parks On The Air (POTA) y cada emergencia en una oportunidad de proveer comunicaciones vitales. ¿El reto? Crear antenas eficaces que puedan viajar contigo y que aun así saquen tu señal al mundo.

#### Magia de ingeniería: cómo hacer pequeñas las antenas grandes

Digamos que te vas de viaje por carretera y quieres trabajar 40 metros por el camino. Una sencilla antena de látigo de cuarto de onda debería bastar, ¿verdad? Es poco probable que esa antena de 33 pies sobreviva el primer paso elevado, suponiendo que las líneas eléctricas aéreas no la hayan tumbado antes.

Aun así, los radioaficionados trabajan HF en la carretera todo el tiempo, y a veces alcanzan estaciones al otro lado del océano con un látigo de apenas unos pies de largo. El truco es hacer que ese látigo corto sea eléctricamente lo bastante largo para resonar en 40 metros.

¿Recuerdas los [circuitos resonantes]({{% pageref "1.3" %}}) que vimos antes? Aquí aplica el mismo principio. Por debajo de su primera resonancia, un látigo corto tiene reactancia capacitiva. Una bobina de carga puede aportar justo la reactancia inductiva necesaria para cancelarla a la frecuencia de operación, y deja solo resistencia en el punto de alimentación.

Un sombrero de capacidad (“capacitance hat”) es otra forma de añadir largo eléctrico sin hacer el látigo más alto. {{< link id="G4E01" >}}

> **Información clave:** El propósito de un sombrero de capacidad en una antena móvil es *alargar eléctricamente una antena físicamente corta*. 

Piensa en el sombrero de capacidad como algo que extiende el campo eléctrico de la antena en la parte de arriba, donde la corriente es más baja. El sombrero suele ser un conjunto de cuatro a ocho varillas horizontales en forma de rayos o un disco de metal sólido. Cualquiera de las dos formas añade capacitancia (en el examen: capacidad) a tierra, lo que *reduce la reactancia capacitiva de la antena corta*.

![Un látigo corto tiene una bobina de carga intercalada en su largo. El otro tiene tanto una bobina de carga como un sombrero de capacidad, con rayos que salen hacia los lados desde la punta. El sombrero añade capacitancia; la bobina añade inductancia para ayudar a llevar la antena corta a resonancia. Cada instalación necesita un camino de retorno de RF en la base. El dibujo no da dimensiones de construcción.](../../../images/s4-5-loaded-whips-es.svg)
{.img-centered .mw-70 .img-mobile-full caption="Se muestran las piezas; sus tamaños dependen del diseño."}

Toda solución de ingeniería tiene sus desventajas. {{< link id="G4E06" >}} Cuando acortas una antena y le añades componentes para hacerla resonar, estás creando un circuito de Q alto con *un ancho de banda estrecho*.

**Q** describe la energía almacenada en comparación con la energía que se radia o se pierde en cada ciclo. Un sistema resonante de Q alto tiende a cambiar su acople rápidamente cuando cambia la frecuencia.

> **Información clave:** Una desventaja de utilizar una antena móvil acortada en comparación con una antena de tamaño completo es que *el ancho de banda de operación puede ser muy limitado*. 

Este ancho de banda estrecho significa que podrías tener que volver a sintonizar al moverte apenas unos kilohercios hacia arriba o hacia abajo en la banda. Muchos operadores móviles resuelven esto con sintonizadores de antena (“tuners”) automáticos o con antenas motorizadas que se ajustan sobre la marcha.

Un sintonizador en el radio cambia la carga que ve el radio; no puede eliminar las pérdidas en la antena corta. Un ajuste motorizado de la carga cambia la antena misma.

#### Cómo domar la descarga en la punta: protección contra el efecto corona

Esa bola de apariencia inocente en la punta de las antenas móviles de HF cumple una función crítica. Cuando transmites con 100 vatios en una antena acortada, el Q alto del circuito resonante crea una multiplicación extrema del voltaje: ¡potencialmente miles de voltios en la punta de la antena! {{< link id="G4E02" >}}

> **Información clave:** El propósito de una bola de corona (“corona ball”) en una antena móvil de HF es *reducir la descarga de voltaje de RF por la punta de la antena durante la transmisión*. 

La descarga de corona ocurre cuando el alto voltaje ioniza el aire, lo que crea un resplandor azulado y un chisporroteo alrededor de la punta de tu antena. Además de desperdiciar potencia, esto crea ruido de banda ancha que interfiere con los equipos electrónicos cercanos. La bola de corona reparte el campo eléctrico, lo que reduce la concentración del campo y *la probabilidad de una descarga*. La punta redondeada ayuda; no garantiza que no haya chispas ni protege contra los rayos.

#### Un baño de realidad móvil: eficiencia y potencia

Esta es la verdad sobre el HF móvil: más potencia en el transmisor no arregla un sistema de antena ineficiente. {{< link id="G4E05" >}}

> **Información clave:** *La eficiencia de la antena eléctricamente corta* es lo que más limita una instalación móvil de HF. 

Una vertical de cuarto de onda de tamaño completo podría radiar el 90% de tu potencia. Achícala para que quepa en un carro, y la eficiencia puede caer al 10% o menos, lo que significa que 90 vatios o más de una señal de 100 vatios se convierten en calor en la bobina, los conductores y el camino de retorno en lugar de radiarse. Una antena corta puede tener apenas unos pocos ohmios de resistencia de radiación. Si la bobina y el camino de retorno añaden más resistencia que eso, se convierte más potencia en calor que en ondas de radio.

Para lograr la mejor eficiencia, monta las antenas lo más alto posible en el vehículo, usa el conductor de mayor diámetro que sea práctico, asegúrate de tener excelentes conexiones a tierra con la carrocería del vehículo y mantén al mínimo las pérdidas en el sistema de carga.

#### La revolución de la “screwdriver”: sintonía sobre la marcha

Imagínate cambiar de banda mientras vas por el expreso, sin parar nunca a ajustar tu antena. Esa es la promesa de la antena “screwdriver” (de destornillador), una de las soluciones móviles más ingeniosas de la radioafición. Muchos modelos cubren una amplia gama de bandas de HF con solo oprimir un botón; verifica el rango de la antena y del látigo que tienes, y haz los ajustes sin distraer a quien maneja.

El nombre se refiere al ajuste motorizado de la carga. {{< link id="G9D08" >}}

> **Información clave:** Una antena móvil “screwdriver” ajusta la impedancia de su punto de alimentación *variando la inductancia de carga en su base*. 

Dentro de esa base cilíndrica hay un inductor variable movido por un motor. A medida que el motor gira, *cambia la inductancia* para cancelar la reactancia capacitiva de la antena a la frecuencia que deseas, igual que cuando ajustas un capacitor variable en un circuito sintonizado. Las versiones modernas incluyen controladores que recuerdan los ajustes de cada banda, lo que te permite cambiar de banda tan fácilmente como cambias de estación en el radio del carro.

#### Magia multibanda: las antenas con trampas

Ya sea en operación móvil o portátil, cargar antenas separadas para cada banda se vuelve poco práctico muy rápido. Aquí entra la antena con trampas: una solución ingeniosa que mete varias antenas resonantes en una sola estructura física. {{< link id="G9D04" >}}

> **Información clave:** La función principal de las trampas de antena es *facilitar la operación multibanda*. 

Las trampas son circuitos LC en paralelo que actúan como interruptores selectivos de frecuencia. En resonancia, un circuito LC en paralelo presenta una impedancia alta, como explica la [Sección 1.3]({{% pageref "1.3" %}}). Eso en efecto corta la antena en la trampa. Por debajo de esa frecuencia, la trampa actúa como un inductor. Una parte mayor de la antena participa, y la carga de la trampa ayuda a establecer una resonancia a una frecuencia más baja. Esto permite que *una sola antena funcione como varias antenas de distintos largos*: una vertical con trampas para 40/20/15 metros escoge automáticamente el largo eléctrico correcto para cada banda.

La comodidad multibanda tiene su inconveniente. {{< link id="G9D11" >}} Estas antenas pueden radiar en frecuencias que no pretendías.

> **Información clave:** Una desventaja de las antenas multibanda es que tienen *un pobre rechazo de los armónicos*. 

Cuando tu antena resuena en varias bandas de radioaficionado, también podría *resonar en los armónicos de tu frecuencia de operación*. Transmite en 7 MHz, y tu segundo armónico en 14 MHz también podría radiarse de forma eficiente, con el potencial de causar interferencia.

El transmisor es el que crea ese armónico no deseado; la antena puede radiarlo de forma eficiente en lugar de rechazarlo. Como la antena no puede distinguir entre tu señal deseada y sus armónicos, un buen filtrado en el transmisor se vuelve esencial con las antenas multibanda.

#### Una opción móvil para VHF

**La halo** resuelve el problema del SSB móvil en VHF: necesitas polarización horizontal, pero no puedes girar una antena mientras manejas. {{< link id="G9D03" >}}

> **Información clave:** La radiación máxima de una antena “halo” de VHF/UHF es omnidireccional en el plano del halo.

Es más o menos un elemento de media onda doblado en forma de lazo, con sus extremos cerca pero sin unirse; esa separación por lo general no es el punto de alimentación. Montada en posición horizontal, la halo te da polarización horizontal para trabajar SSB con *una cobertura de aproximadamente 360 grados*, perfecta para los operadores de concursos (“contests”) de VHF que viajan de un lugar a otro y necesitan trabajar estaciones en cualquier dirección sin detenerse.

#### De las antenas a la propagación

Con las antenas acortadas, la misma física aplica ya sea que uses una “screwdriver” en un vehículo o una vertical con carga en el campo: se añade reactancia para lograr la resonancia a pesar de las limitaciones de tamaño.

La operación portátil no tiene que significar una antena acortada. Si hay espacio para un dipolo de alambre de tamaño completo, puedes usar el mismo diseño que en tu casa y evitar las pérdidas que se añaden solo para hacer más pequeña una antena.

Tus antenas lanzan señales al espacio, pero eso es solo la mitad de la historia. En el próximo capítulo, descubriremos cómo la ionosfera dobla esas señales alrededor de la Tierra y por qué las bandas abren y cierran. Entender la propagación convierte el recorrido al azar por las bandas en una operación estratégica.
