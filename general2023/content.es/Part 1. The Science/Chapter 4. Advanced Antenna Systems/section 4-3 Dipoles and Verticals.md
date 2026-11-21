---
chapter: "4"
section: "4.3"
questions: ["G9B04", "G9B05", "G9B07", "G9B08", "G9B10", "G9B11", "G9D12", "G9D02", "G9B09", "G9B03", "G9B06", "G9B02", "G9B12", "G9B01", "G9D01"]
status: publish1
---

### Sección 4.3: Dipolos y antenas verticales

Un buen acople hace que la potencia llegue a la antena, pero todavía necesitas un diseño que se ajuste a tu estación. La buena noticia: los dipolos sencillos de alambre y las antenas verticales logran contactos exitosos en HF todos los días. Su altura, su forma y la posición de su punto de alimentación te pueden ayudar a sacarle el máximo provecho al espacio que tienes.

#### Antenas dipolo: tu puerta de entrada al éxito en HF

Imagínate esto: con solo dos pedazos de alambre y algo de cable coaxial, puedes trabajar estaciones al otro lado del mundo. Un dipolo básico de media onda tiene dos brazos de alambre, cada uno de aproximadamente un cuarto de longitud de onda, con la línea de alimentación conectada en el centro. Su diagrama de radiación te ayuda a decidir cómo colocar esos alambres.

![Un dipolo ideal de media onda en el espacio libre produce un diagrama en forma de 8 en un corte que contiene su alambre. Los dos lóbulos se extienden en ángulo recto con respecto al alambre y marcan la radiación más fuerte. En la dirección de cada extremo del alambre hay un nulo, una dirección de radiación mínima. Este es un corte de un diagrama tridimensional; el suelo puede cambiar el diagrama de una antena ya instalada.](../../../images/s4-3-dipole-pattern-es.svg)
{.img-centered .mw-70 .img-mobile-full caption="Un corte del diagrama tridimensional de un dipolo ideal de media onda en el espacio libre. El suelo cambia el diagrama."}

El dibujo muestra el dipolo en el *espacio libre*: un entorno ideal en el que ni el suelo ni los objetos cercanos lo afectan. Los dos lóbulos muestran dónde su señal es más fuerte.

> **Información clave:** El diagrama de radiación de una antena dipolo en el espacio libre, en el plano que contiene al conductor, tiene forma de 8 en ángulo recto con respecto a la antena. {{< link id="G9B04" >}}

Este diagrama en forma de 8 significa que tu señal radia *con más fuerza de costado al alambre*, es decir, perpendicular a su largo, con nulos hacia los extremos. El dibujo muestra un corte del diagrama de radiación en un plano que contiene el alambre. Orienta tu dipolo de modo que su costado mire hacia las áreas que quieres alcanzar, ya sea Europa, Japón o tu estación de control de red favorita.

#### La altura transforma el rendimiento de tu dipolo

La altura de un dipolo afecta tanto su diagrama de radiación como la impedancia de su punto de alimentación. Mover el mismo alambre puede cambiar las estaciones que alcanzas y la ROE (“SWR”) que ve tu radio.

Cuando montas un dipolo bajo (a menos de media longitud de onda de altura), las reflexiones del suelo le dan otra forma a su diagrama de radiación. A ángulos de elevación altos —ángulos por encima del horizonte—, la señal se reparte *casi por igual en todas las direcciones de la brújula*, o azimut. {{< link id="G9B05" >}}

> **Información clave:** 
> - Si una antena dipolo horizontal de HF está a menos de 1/2 longitud de onda de altura, su diagrama de radiación azimutal es casi omnidireccional a ángulos de elevación mayores de unos 45 grados 
> - La impedancia del punto de alimentación de una antena dipolo de 1/2 onda horizontal disminuye continuamente a medida que su altura se baja hasta 1/10 de la longitud de onda sobre el suelo {{< link id="G9B07" >}}

Cerca del suelo, bajar el alambre tiende a *reducir la impedancia de su punto de alimentación*. A mayores alturas, las reflexiones del suelo pueden hacer que la impedancia suba o baje. Verifica la ROE después de que la antena esté a su altura de trabajo.

Un dipolo bajo envía gran parte de su señal hacia arriba. Esto le conviene al NVIS (onda ionosférica de incidencia casi vertical), que usa señales de ángulo alto para contactos regionales. Un dipolo más alto puede dar más radiación útil de ángulo bajo para DX. Volveremos al NVIS más adelante en esta sección.

#### La magia del punto de alimentación: cómo controlar la impedancia

La altura no es lo único que afecta el acople. También importa dónde conectas la línea de alimentación. Un dipolo presenta impedancias diferentes en distintos puntos a lo largo de su largo.

> **Información clave:** La impedancia del punto de alimentación de un dipolo de 1/2 onda aumenta continuamente cuando dicho punto se mueve desde el centro hacia los extremos. {{< link id="G9B08" >}}

En el centro, la corriente es alta y el voltaje es más bajo, lo que da una impedancia del punto de alimentación relativamente baja. Hacia los extremos, la corriente baja y el voltaje sube, así que la *impedancia aumenta* hasta llegar a miles de ohmios. Por eso un dipolo alimentado en el centro puede funcionar bien con coaxial de 50 ohmios, mientras que alimentar esa misma antena por un extremo requiere un transformador de acople.

Un dipolo de media onda alimentado en el centro, en el espacio libre, tiene una resistencia en el punto de alimentación de aproximadamente 73 ohmios. La altura y el entorno afectan el valor que mides en una antena ya instalada.

#### Cómo construir tu dipolo: de la fórmula a la realidad

Una vez escojas la ubicación, necesitas cortar el alambre al largo correcto. Un dipolo de media onda práctico es un poco más corto que media longitud de onda en el espacio libre. El conocido factor de 468 toma en cuenta ese acortamiento y da un largo inicial útil, con la frecuencia en MHz:

$$\text{Largo (pies)} = \frac{468}{f_{\text{MHz}}}$$

Veamos esta fórmula en acción para dos bandas de HF populares.

> **Información clave:** 
> - La longitud aproximada de una antena dipolo de 1/2 onda cortada para 14.250 MHz es de 33 pies {{< link id="G9B10" >}}
> - La longitud aproximada de una antena dipolo de 1/2 onda cortada para 3.550 MHz es de 132 pies {{< link id="G9B11" >}}

Para 14.250 MHz, $468/14.250=32.84$ pies; para 3.550 MHz, $468/3.550=131.83$ pies. Estos son **largos totales de punta a punta**. Cada brazo mide la mitad: unos 16.4 pies o 66 pies.

Córtalo un poco largo y luego mide y ajusta con la antena en la posición donde va a quedar. Ese dipolo de 33 pies para 20 metros cabe en muchos patios de urbanización, ¡mientras que el dipolo de 132 pies para 80 metros podría requerir técnicas de instalación algo creativas!

#### La V invertida: un solo soporte alto

No todo el mundo tiene dos soportes altos con la separación perfecta para un dipolo horizontal. Una V invertida eleva el centro en *un solo soporte alto* y deja que las dos patas de alambre bajen inclinadas hasta soportes más bajos en los extremos. {{< link id="G9D12" >}}

> **Información clave:** El nombre común de un dipolo con un único soporte central es V invertida.

![Vista lateral de un dipolo en V invertida. Un mástil central alto sostiene el punto de alimentación en la parte más alta de la antena. Dos patas de alambre iguales bajan inclinadas hacia afuera, con una leve curvatura, y forman una V al revés. Cada alambre termina en un aislador, seguido de una soga de soporte hasta un anclaje bajo; las puntas del alambre quedan por encima del suelo. El coaxial sube desde el radio hasta el punto de alimentación central, donde alimenta ambas patas del dipolo. El mástil y las sogas de soporte mantienen la antena en su lugar.](../../../images/s4-3-inverted-v-es.svg)
{.img-centered .mw-70 .img-mobile-full}

Además de ahorrarte un soporte alto, las patas inclinadas cambian el diagrama de radiación y la impedancia del punto de alimentación. Pueden dar una cobertura útil en más direcciones que un dipolo horizontal. La impedancia también puede quedar cerca de 50 ohmios, aunque el ángulo, la altura y el entorno afectan el acople. Mide la ROE una vez esté montada. En muchos patios, una V invertida es una buena forma de acomodar un dipolo útil en el espacio disponible.

#### Antenas alimentadas por un extremo: libertad para la línea de alimentación

A veces la ubicación que prefieres para la antena deja el centro justo donde no puedes llegar: sobre una charca o en lo alto de un árbol. Una antena de media onda alimentada por un extremo (EFHW, “end-fed half-wave”) mueve el punto de alimentación a una punta, lo que te da más libertad para poner la conexión en un lugar accesible.

Esa comodidad trae consigo un reto de acople. ¿Recuerdas cómo mover el punto de alimentación hacia los extremos aumenta la impedancia? En el extremo de una antena de media onda, esta llega a *varios miles de ohmios*. {{< link id="G9D02" >}}

> **Información clave:** La impedancia en el punto de alimentación de una antena de media onda alimentada por un extremo es muy alta.

Tu radio espera una carga cercana a 50 ohmios, así que una EFHW usa un transformador de acople, a menudo llamado **unun** (de desbalanceado a desbalanceado, “unbalanced-to-unbalanced”), para bajar esa impedancia alta a un valor que el radio pueda usar.

La corriente de RF también necesita un camino de retorno en el punto de alimentación. Algunos diseños usan para esto un alambre aparte llamado **contrapeso (“counterpoise”)**. Otros usan parte de la malla del coaxial u otros conductores, así que no siempre hace falta un alambre de contrapeso aparte.

Un **choque de modo común (“common-mode choke”)** hace un trabajo diferente: limita la corriente de RF no deseada por el exterior del coaxial y ayuda a mantener la RF fuera del cuarto de radio (“shack”). El transformador de acople no hace ese trabajo automáticamente. Sigue las instrucciones del diseño de la antena en cuanto al camino de retorno y la ubicación del choque.

Con el punto de alimentación en un extremo accesible, puedes llevar el alambre de la antena hacia un soporte lejano. Mantén los puntos de alimentación expuestos y las puntas del alambre fuera del alcance mientras transmites, porque pueden tener voltajes de RF altos.

#### Horizontal o vertical: cómo escoger tu polarización

Hasta ahora, mayormente nos hemos imaginado antenas de alambre tendidas entre soportes. Si ponemos de pie el alambre o la varilla que radia, obtenemos una antena vertical. Este cambio de orientación también cambia cómo la antena interactúa con el suelo. {{< link id="G9B09" >}}

> **Información clave:** Una ventaja de usar una antena de HF con polarización horizontal en comparación con una de polarización vertical es que tiene menores pérdidas por el terreno.

La corriente que fluye por el terreno puede desperdiciar parte de la potencia de una antena vertical en forma de calor. Los radiales —alambres que se extienden hacia afuera desde su base— proporcionan un camino de menos pérdidas para esa corriente. Las antenas horizontales suelen tener *menores pérdidas por el terreno*, pero una vertical bien instalada aun así puede ser una antena de DX eficaz. También puede acomodarse en un lugar donde un alambre horizontal largo sería incómodo.

#### Antenas verticales: tu ventana al mundo

El alambre o la varilla vertical de una antena vertical ocupa poco espacio horizontal, aunque sus alambres radiales pueden necesitar un área mucho mayor. También ofrece *cobertura en todas las direcciones de la brújula* sin necesidad de un rotor. {{< link id="G9B03" >}}

> **Información clave:** El diagrama de radiación de una antena vertical de cuarto de onda de plano de tierra (“ground-plane”) es omnidireccional en azimut.

Aquí, omnidireccional significa cobertura alrededor de todo el horizonte; la intensidad de la señal todavía varía con la elevación. Los objetos cercanos pueden cambiar el diagrama, pero no necesitas girar la antena hacia cada estación nueva. Eso es útil para las redes, las comunicaciones de emergencia o para escuchar una estación de DX que llega desde una dirección inesperada.

#### El secreto del éxito de una vertical: los radiales

La parte vertical de una antena vertical de cuarto de onda necesita un sistema de retorno conductor en su base. Este es su **plano de tierra (“ground plane”)**. Un conjunto de alambres radiales puede cumplir esa función y proporcionar la otra parte del sistema de antena.

> **Información clave:** Los alambres radiales de un sistema de antena vertical montada en tierra deben colocarse sobre la superficie o enterrados unas pocas pulgadas bajo tierra. {{< link id="G9B06" >}}

![Una vertical montada en tierra tiene alambres radiales que se extienden hacia afuera a lo largo de la superficie del terreno, en la base de su elemento vertical. Una vertical elevada tiene su punto de alimentación por encima del terreno, con alambres radiales que bajan inclinados pero se mantienen sobre el suelo. Estas son vistas laterales: puede haber más radiales que se extienden en otras direcciones alrededor de la antena. El dibujo no quiere decir que cada antena use solo dos radiales.](../../../images/s4-3-radials-es.svg)
{.img-centered .mw-70 .img-mobile-full caption="Estas son vistas laterales; hay más radiales que se extienden en otras direcciones."}

Los radiales le dan a la corriente de RF un camino con menos pérdidas que el terreno por sí solo. Por lo general, más radiales ayudan, pero su largo, el terreno y la instalación afectan el beneficio. Comienza con un diseño práctico y añade alambres según te lo permita el espacio. Las verticales elevadas pueden usar menos radiales, colocados con cuidado, a menudo de dos a cuatro, porque los alambres proporcionan el sistema de retorno por encima del terreno.

#### Cómo afinar el acople de tu vertical

Una vertical de cuarto de onda sobre un plano de tierra ideal tiene unos 36 ohmios de **resistencia de radiación**. Esta resistencia representa la potencia que sale en forma de ondas de radio. En resonancia, una vertical de bajas pérdidas tiene una resistencia en el punto de alimentación cercana a ese valor, un poco por debajo de los 50 ohmios que espera la mayoría de los radios.

> **Información clave:** Para ajustar la impedancia del punto de alimentación de una antena vertical de cuarto de onda de plano de tierra elevada para que sea de aproximadamente 50 ohmios, se inclinan los radiales hacia abajo. {{< link id="G9B02" >}}

Unos 45 grados hacia abajo es un ángulo inicial común. Mide el acople con la antena en la posición donde va a quedar y luego ajusta según haga falta.

#### Cómo dimensionar tu vertical para el éxito

Una vertical de cuarto de onda (un **monopolo**) mide la mitad de un dipolo de media onda, así que su fórmula de largo inicial usa la mitad del factor: 234 en lugar de 468. El plano de tierra proporciona la otra parte del sistema de antena.

$$\text{Largo (pies)} = \frac{234}{f_{\text{MHz}}}$$

> **Información clave:** La longitud aproximada de una antena monopolo de 1/4 de onda cortada para 28.5 MHz es de 8 pies. {{< link id="G9B12" >}}

Aquí el cálculo es $234/28.5=8.21$ pies, un largo inicial que luego ajustas con la antena instalada. Una vertical de 8 pies para 10 metros es mucho más fácil de acomodar en un espacio pequeño que una antena de tamaño completo para 80 metros. Las bandas más altas pueden ser un buen lugar para comenzar cuando el espacio es limitado.

#### Antenas de alambre aleatorio: el término medio que funciona

La vida no siempre te da ubicaciones perfectas para las antenas. Quizás vives en una urbanización con restricciones de antenas, estás alquilado o necesitas algo temporero. Una antena de alambre de longitud aleatoria (“random wire”) usa un largo de alambre escogido para que quepa en el espacio disponible, en lugar de cortado a un largo resonante específico. Un sintonizador (“tuner”) ayuda a acoplarla al radio.

Ese alambre todavía necesita un camino de retorno para la corriente de RF. Sin un contrapeso o un sistema de tierra adecuado, *los equipos de la estación y los cables que los conectan pueden convertirse en parte de ese camino*. {{< link id="G9B01" >}}

> **Información clave:** Una característica de una antena de HF de alambre de longitud aleatoria conectada directamente al transmisor es que el equipo de la estación puede conducir corrientes de RF significativas.

Esta RF no deseada puede hacer que un micrófono te dé una quemadura de RF o interferir con los equipos electrónicos cercanos. Un contrapeso proporciona un camino de retorno planificado. Un choque adecuado puede ayudar a mantener la corriente no deseada fuera de los cables de conexión, mientras el sintonizador se encarga del acople de impedancias. Estas piezas trabajan juntas; lograr una ROE baja por sí solo no resuelve el problema del camino de retorno. Con un arreglo adecuado, un alambre que quepa en tu espacio todavía puede lograr contactos útiles en HF.

#### NVIS: tu potencia para la comunicación regional

Antes vimos cómo un dipolo bajo puede favorecer a las estaciones cercanas. Eso se vuelve útil durante las redes de emergencia o cuando quieres cubrir tu región en lugar de trabajar DX lejano. La onda ionosférica de incidencia casi vertical (NVIS) usa señales que se envían casi directamente hacia arriba y que la ionosfera devuelve a la región circundante.

> **Información clave:** El tipo de antena más efectivo como antena de onda ionosférica de incidencia casi vertical (NVIS) para comunicaciones de salto corto en 40 metros durante el día es un dipolo horizontal situado a una altura sobre el suelo de entre 1/10 y 1/4 de longitud de onda. {{< link id="G9D01" >}}

En 40 metros, eso significa montar el dipolo a unos 13–33 pies de altura. Imagínate una sombrilla sobre la región: las señales de ángulo alto pueden regresar cerca cuando la ionosfera soporta la frecuencia. Esto te puede ayudar a alcanzar estaciones detrás de las lomas que se interponen, a menudo dentro de unos cientos de millas. La [Sección 5.3]({{% pageref "5.3" %}}) explica cómo escoger una frecuencia para un trayecto NVIS regional.

#### Soluciones prácticas de antenas

Los privilegios de la licencia General incluyen las nueve bandas de HF de radioaficionado, pero eso no quiere decir que necesites nueve antenas. Un dipolo en abanico (“fan dipole”) conecta varios dipolos de distintos largos a un mismo punto de alimentación, y cada largo sirve para una banda diferente. Algunos diseños alimentados por un extremo también funcionan en varias bandas. Un dipolo alimentado con línea de escalerilla y un sintonizador también puede cubrir varias bandas, si tienes espacio para pasar la línea lejos del metal. Para otro diseño multibanda, mira las trampas de antena en la [Sección 4.5]({{% pageref "4.5" %}}).

¿Poco espacio? Las antenas se encogen a medida que sube la frecuencia. Un dipolo de media onda que necesita unos 132 pies en 80 metros cabe en unos 16 pies en 10 metros. Los lazos pequeños de transmisión, las antenas acortadas con bobinas de carga y las instalaciones en el ático ofrecen otras opciones cuando una antena exterior de tamaño completo no cabe.

Escoge la altura según los contactos que quieres hacer: una antena alta para DX y una antena baja para NVIS sirven a trayectos distintos. Usa un balun o un choque adecuado donde el diseño lo pida, verifica la ROE después de la instalación y protege de la intemperie las conexiones exteriores.

Recuerda que hasta las antenas modestas trabajan DX cuando las condiciones cooperan. Enfócate en montar algo en el aire y luego mejóralo con el tiempo. Tu primera antena no será la última, pero será la que te ponga en marcha.

Un dipolo envía su señal más fuerte de costado, en dos direcciones. En la próxima sección, veremos cómo añadir elementos puede concentrar esa energía en un haz.
