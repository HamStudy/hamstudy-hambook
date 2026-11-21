---
chapter: "5"
section: "5.1"
questions: ["G3C01", "G3C11", "G3C05", "G3C03", "G3C04", "G3C02", "G3B08", "G3B07", "G3B06", "G3B11", "G3B05"]
status: publish1
---

### Sección 5.1: La ionosfera y las ondas de radio

Tu antena lanza una señal hacia el cielo. Menos de un segundo después, alguien al otro lado del planeta la escucha. Entender cómo funciona la ionosfera es la clave para saber cuándo y por qué abren y cierran las distintas bandas.

#### Cómo funciona la ionosfera

Aunque a menudo decimos que las ondas de radio “rebotan” en la ionosfera, en realidad se refractan, es decir, se curvan poco a poco. La radiación ultravioleta y los rayos X del Sol les arrancan electrones a los átomos de la alta atmósfera y crean capas de partículas cargadas desde unas 30 millas hasta más de 350 millas de altura. Cuando tu señal de radio entra en estas capas cargadas con la frecuencia y el ángulo adecuados, se curva de vuelta hacia la Tierra y cae a miles de millas de distancia.

#### Las múltiples personalidades de la ionosfera

La ionosfera no es una manta uniforme; piensa en ella más bien como un bizcocho de varias capas, en el que cada capa tiene propiedades distintas y afecta tus señales de manera diferente. {{< link id="G3C01" >}}

> **Información clave:** La región D (capa D) es la región ionosférica que está más cerca de la superficie de la Tierra.

![Subiendo desde la superficie de la Tierra, las regiones diurnas son D, E, F uno y F dos. La D es la más baja y la F dos es la más alta. De noche, la región D se debilita mucho, la región E se debilita y queda una sola región F en lugar de las regiones F uno y F dos separadas. Los bloques muestran su orden, no las alturas ni los grosores exactos, ni límites bien definidos.](../../../images/s5-1-ionosphere-es.svg)
{.img-centered .mw-70 .img-mobile-full caption="Las regiones y su separación son esquemáticas."}

##### Región D: la que absorbe las señales de día

Ubicada entre 30 y 55 millas de altura, la región D se ioniza mucho más con la luz del día y se debilita muchísimo después del anochecer. Piensa en ella como una manta mojada que el Sol les tira encima a tus señales de frecuencias más bajas durante el día. {{< link id="G3C11" >}} {{< link id="G3C05" >}}

> **Información clave:** 
> - La capa D es la región ionosférica *más absorbente para las señales por debajo de 10 MHz* durante las horas diurnas
> - La comunicación a larga distancia en las *bandas de 40, 60, 80 y 160 metros* es más difícil durante el día porque la capa D absorbe las señales en esas frecuencias durante las horas diurnas

Esto es lo que pasa: tu señal de 80 metros, que funcionaba de maravilla para alcanzar estaciones lejanas al amanecer, es absorbida por la región D antes de poder llegar a las capas reflectoras más altas. Cuando cae la noche y baja la ionización de la región D, esas mismas bandas de repente cobran vida con señales de todo el mundo. Esta transformación diaria es la razón por la que los operadores con experiencia planifican su operación en las bandas bajas alrededor del amanecer y el atardecer: trabajan con la naturaleza, no en contra de ella.

La absorción viene de los choques: la onda les transfiere energía a los electrones, que chocan con las moléculas del aire y convierten parte de esa energía en calor. A esta altura de la atmósfera el aire es más denso, así que los choques son mucho más frecuentes que en las regiones más altas.

##### Región E: la capa intermedia

A unas 50 a 90 millas sobre la Tierra, la región E se forma por una ionización solar moderada durante las horas diurnas. Igual que la región D, que de noche queda muy debilitada, la región E conserva algo de ionización débil después del anochecer.

La región E tiene más electrones libres que la región D, pero su aire más tenue significa menos choques. Por eso puede curvar algunas señales de vuelta sin la fuerte absorción que afecta a la región D. Un trayecto por la región E de todos modos pasa a través de la región D, así que no evita la absorción diurna. En condiciones adecuadas, puede devolver señales por trayectos de onda ionosférica más cortos que los de la región F, que está más alta.

Durante los meses de verano, unos parches de ionización inusualmente densa, llamados “E esporádica” (“sporadic E”), pueden abrir trayectos sorprendentes. Los vientos atmosféricos pueden concentrar iones metálicos de larga duración en láminas delgadas capaces de devolver incluso señales de VHF que normalmente se escaparían al espacio.

##### Región F: tu puerta al mundo

La región F es donde ocurre el DX. Ubicada a unas 90 a 300 millas de altura, se divide en las capas F1 y F2 durante el día y se une en una sola capa de noche. {{< link id="G3C03" >}}

> **Información clave:** La propagación por salto a través de la región F2 es más larga que a través de las otras regiones ionosféricas porque es la más alta.

La altura de la región F2 permite un solo salto de hasta aproximadamente *2,500 millas* en condiciones adecuadas. Varios saltos pueden llevar una señal a través de un océano, como veremos más adelante en este capítulo.

#### La física del salto: ángulos y frecuencias

Hacer contactos a través de la ionosfera requiere entender dos conceptos críticos que determinan si tu señal regresa a la Tierra o se escapa al espacio.

##### Ángulo crítico: cómo se forma la zona de silencio

{{< link id="G3C04" >}}

> **Información clave:** El ángulo crítico es el ángulo de despegue más alto que devolverá una onda de radio a la Tierra bajo condiciones ionosféricas específicas.

Para la frecuencia y las condiciones que se estén considerando, los rayos por debajo del ángulo crítico pueden regresar, mientras que los rayos más empinados atraviesan la ionosfera. Esto puede crear una zona de silencio (“skip zone”) entre la cobertura útil de la onda terrestre (señales que siguen la superficie de la Tierra) y el primer retorno ordinario de la onda ionosférica. Como ejemplo hipotético, podrían escucharte a 50 millas por onda terrestre y a 500 millas por onda ionosférica, mientras que las estaciones a 200 millas no escuchan nada. No es un anillo fijo: la dirección, la frecuencia y otros trayectos de propagación pueden cambiarlo.

Entender el ángulo crítico te ayuda a escoger antenas para las zonas que quieres alcanzar. Los dipolos bajos tienen ángulos de despegue altos (buenos para saltos más cercanos), mientras que una antena con un lóbulo útil de ángulo bajo puede favorecer el DX. Además del tipo de antena, también importan la altura y el entorno.

##### Frecuencia crítica: cuando las ondas se escapan

Haz este experimento mental: imagina que envías un rayo directamente hacia arriba (a 90 grados sobre el horizonte) mientras vas aumentando la frecuencia poco a poco. En algún momento, tu señal deja de reflejarse de vuelta y se escapa al espacio. {{< link id="G3C02" >}}

> **Información clave:** La frecuencia crítica a un ángulo de incidencia dado es la mayor frecuencia que es refractada de vuelta a la Tierra.

El examen especifica un ángulo dado. Una **ionosonda** es un radar que sondea la ionosfera enviando señales directamente hacia arriba. La frecuencia crítica que aparece en su informe normalmente se refiere a la **incidencia vertical**; los trayectos inclinados pueden regresar a frecuencias más altas que ese valor vertical.

Esta frecuencia crítica cambia constantemente según las condiciones de la ionosfera. Piensa en ella como la “fuerza” de la ionosfera en un momento dado. Durante una alta actividad solar, la frecuencia crítica puede llegar a 12 MHz o más. Durante el mínimo solar, puede bajar a 5 MHz o menos. Los datos de ionosondas en tiempo real muestran las frecuencias críticas actuales y te ayudan a escoger bandas que funcionen, en lugar de dejar que tus señales se escapen al espacio.

#### Frecuencias máxima y mínima utilizables: tu ventana de operación

Cuando un trayecto de onda ionosférica está abierto, hay un rango de frecuencias que puedes usar. La frecuencia máxima utilizable (MUF) marca el borde superior de esa ventana y la frecuencia mínima utilizable (LUF) marca el borde inferior.

##### Frecuencia máxima utilizable: el techo

La MUF marca tu límite superior: si subes más, tu señal se escapa al espacio. {{< link id="G3B08" >}}

> **Información clave:** MUF significa la frecuencia máxima utilizable (“Maximum Usable Frequency”) para las comunicaciones entre dos puntos.

Piensa en la MUF como un techo que cambia de altura a lo largo del día. En la mañana, la banda de 20 metros puede estar muerta hacia Europa (tu frecuencia está por encima de la MUF), pero en la tarde la MUF sube y de repente las estaciones europeas entran con fuerza. La MUF depende de:
- Las condiciones actuales de la ionosfera
- La distancia de tu trayecto
- La hora del día
- La actividad solar

##### Frecuencia mínima utilizable: el piso de absorción

Mientras la MUF marca el techo, la LUF marca el piso por debajo del cual tus señales son absorbidas. {{< link id="G3B07" >}} {{< link id="G3B06" >}} {{< link id="G3B11" >}}

> **Información clave:** 
> - LUF significa la *frecuencia mínima utilizable* (“Lowest Usable Frequency”) para las comunicaciones entre dos puntos específicos
> - Las ondas de radio con frecuencias *por debajo de la LUF se atenúan (se debilitan)* antes de llegar a su destino (la versión en español del examen lo expresa como que “son completamente absorbidas por la ionosfera”)
> - Cuando la LUF es mayor a la MUF, *no es posible la propagación por onda ionosférica ordinaria* en ese trayecto

La región D es la principal culpable. Durante el día, absorbe las señales de baja frecuencia antes de que puedan llegar a las capas F reflectoras. De noche, a medida que se debilita la absorción de la región D, la LUF a menudo baja. El ruido, la potencia del transmisor, las antenas y la calidad de señal requerida también la afectan. Por eso 80 metros funciona mal para DX al mediodía pero cobra vida después de la puesta del sol: el piso de absorción ha bajado.

¡Si el piso sube por encima del techo, no queda espacio para operar en ese trayecto! Esto puede ocurrir durante una perturbación ionosférica severa o cerca del amanecer o el atardecer. Hasta que cambien las condiciones, prueba otro trayecto u otro modo de propagación.

#### Cómo trabajar dentro de la ventana de la naturaleza

> **Información clave:** {{< link id="G3B05" >}} La ionosfera refracta de vuelta a la Tierra las ondas de radio con frecuencias por debajo de la MUF y por encima de la LUF.

Esto crea una “ventana” de frecuencias utilizables que se desplaza a lo largo del día.

![En esta comparación, la frecuencia aumenta hacia arriba. Para un trayecto de radio, la frecuencia mínima utilizable, o LUF, está por debajo de la frecuencia máxima utilizable, o MUF. Las frecuencias entre los dos límites forman un rango utilizable de onda ionosférica. En el segundo caso, la LUF es mayor que la MUF. Entonces ninguna frecuencia puede estar a la vez por encima de la LUF y por debajo de la MUF, así que la onda ionosférica ordinaria no tiene un intervalo utilizable en ese trayecto.](../../../images/s5-1-frequency-window-es.svg)
{.img-centered .mw-70 .img-mobile-full caption="Para un mismo trayecto, la frecuencia tiene que estar por encima de la LUF y por debajo de la MUF."}

Las bandas bajas (160 m, 80 m, 40 m) sufren la absorción de la región D durante el día, pero son excelentes de noche. Las bandas intermedias (30 m, 20 m, 17 m) a menudo ofrecen aperturas útiles con menos absorción, pero su disponibilidad de día o de noche depende del trayecto y de la ionización. Las bandas altas (15 m, 12 m, 10 m) dependen mucho de la actividad solar: son menos confiables durante el mínimo solar y tienen aperturas más frecuentes durante el máximo solar.

A continuación, veremos cómo el Sol crea y controla estas capas. La radiación solar forma la ionosfera, y las perturbaciones solares pueden mejorar o destruir drásticamente las condiciones de propagación.
