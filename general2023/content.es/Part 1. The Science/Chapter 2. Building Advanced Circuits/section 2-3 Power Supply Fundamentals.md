---
chapter: "2"
section: "2.3"
questions: ["G7A05", "G7A06", "G7A04", "G7A07", "G7A03", "G7A02", "G7A01", "G7A08"]
status: publish1
---

### Sección 2.3: Fundamentos de las fuentes de poder

Ahora que vimos cómo los transistores y los tubos amplifican las señales, fijémonos en lo que les da energía. Los circuitos activos de tu radio necesitan energía de DC (en el examen: CC) limpia y estable para funcionar bien. Los receptáculos de tu casa proveen energía de AC (en el examen: CA), así que necesitamos una forma de convertir esa corriente alterna en la corriente continua que necesitan nuestros radios.

Ya sea que estés montando una estación nueva o tratando de dar con ese molestoso zumbido (“hum”) en tu audio transmitido, estos fundamentos te van a servir mucho.

#### El recorrido de la fuente de poder: de AC a DC

Convertir la AC del receptáculo de la pared en DC limpia para tu radio involucra estas etapas básicas:

1. **Transformación** - Cambiar el nivel de voltaje (si hace falta)
2. **Rectificación** - Convertir la AC en DC pulsante
3. **Filtrado** - Suavizar los pulsos
4. **Regulación** - Mantener el voltaje constante aunque cambie la carga

El capítulo anterior cubrió los transformadores y las relaciones de voltaje. Aquí empezaremos con la rectificación y luego seguiremos la salida a través del filtrado y la regulación.

#### Rectificación: cómo convertir AC en DC

La rectificación convierte la corriente alterna, que fluye en un sentido y en el otro, en corriente continua, que fluye en una sola dirección. Hay dos enfoques básicos para la rectificación: de media onda y de onda completa.

> **Información clave:**
> * Un rectificador de media onda convierte en CC 180 grados del ciclo de CA. {{< link id="G7A05" >}}
> * Un rectificador de onda completa convierte en CC 360 grados del ciclo de CA. {{< link id="G7A06" >}}

![Tres gráficas de voltaje comparten la misma escala de tiempo. La entrada de AC alterna entre semiciclos positivos y negativos. La salida de media onda conserva cada semiciclo positivo y se queda en cero durante cada semiciclo negativo, lo que produce un pulso por cada ciclo de entrada. La salida de onda completa convierte los semiciclos negativos en pulsos positivos, lo que produce dos pulsos por cada ciclo de entrada. Ambos voltajes rectificados se mantienen positivos o en cero, pero siguen subiendo y bajando; la salida de onda completa sin filtrar llega a cero entre pulsos.](../../../images/s2-3-rectifier-waveforms-es.svg)
{.img-centered .mw-70 .img-mobile-full}

Como puedes ver en la comparación de formas de onda:
- La señal de AC de entrada alterna entre positiva y negativa
- La rectificación de media onda conserva solo las partes positivas, lo que deja huecos en la salida
- La rectificación de onda completa invierte las partes negativas para crear una serie continua de pulsos positivos

#### Rectificación de media onda

> **Información clave:** Una característica de un rectificador de media onda en una fuente de alimentación es que solo se necesita un diodo. {{< link id="G7A04" >}}

![Una fuente de AC, el diodo D1 y una carga resistiva forman un solo lazo en serie. La barra del cátodo del diodo mira hacia la carga. Durante el semiciclo que hace positivo el terminal superior de la fuente, la corriente pasa por el diodo, por la carga y regresa a la fuente. Durante el semiciclo opuesto, el diodo bloquea ese camino. Por lo tanto, la carga recibe corriente en una sola dirección y solo durante la mitad de cada ciclo de AC.](../../../images/s2-3-half-wave-rectifier-es.svg)
{.img-med .float-right .img-bw}

El rectificador de media onda es el diseño más sencillo:
- Un solo diodo permite que la corriente fluya solo durante el semiciclo positivo
- El diodo bloquea por completo el semiciclo negativo
- Los pulsos de salida ocurren a la misma frecuencia que la AC de entrada

Aunque deja sin usar la mitad de cada ciclo de AC, la rectificación de media onda se usa a veces en:
- Cargadores de baterías sencillos
- Indicadores de encendido
- Aplicaciones donde el costo y la sencillez pesan más que la eficiencia
- Circuitos que necesitan solo una pequeña cantidad de energía de DC



#### Rectificación de onda completa

Un rectificador de onda completa hace pasar la corriente por la carga en la misma dirección durante ambas mitades del ciclo de AC. Donde un rectificador de media onda deja un hueco, el rectificador de onda completa aporta otro pulso. Para el mismo voltaje pico, ese pulso adicional da un voltaje de DC promedio más alto en la carga.

> **Información clave:** Un rectificador de onda completa sin filtrar conectado a una carga resistiva produce una serie de pulsos de CC al doble de la frecuencia de la entrada de CA. {{< link id="G7A07" >}}

Con un suministro de 60 Hz, la carga recibe 120 pulsos por segundo en lugar de 60. El voltaje sin filtrar todavía cae a cero entre picos, pero un capacitor (en el examen: condensador) de filtro puede suministrarle corriente a la carga hasta que el siguiente pico lo recargue. Como los picos quedan a la mitad de distancia, el mismo capacitor se descarga durante menos tiempo para una corriente de carga dada. Su voltaje baja menos entre una recarga y otra, así que la salida tiene menos rizado (“ripple”).

El examen cubre dos diseños comunes de rectificador de onda completa: con transformador con derivación central y en puente.

##### **Diseño con transformador con derivación central**

> **Información clave:** Un circuito rectificador que utiliza dos diodos y un transformador con derivación central es de onda completa. {{< link id="G7A03" >}}

![Una fuente de AC alimenta un transformador cuyo embobinado secundario tiene una conexión en su punto medio, llamada derivación central (“center tap”). Cada extremo del secundario se conecta a través de su propio diodo, D1 o D2, al mismo lado positivo de la carga. El otro lado de la carga regresa a la derivación central. Cuando el extremo superior es positivo con respecto a la derivación, conduce D1; cuando el extremo inferior es positivo, conduce D2. Ambos caminos hacen pasar la corriente por la carga en la misma dirección, así que ambos semiciclos producen pulsos de salida positivos.](../../../images/s2-3-center-tap-rectifier-es.svg)
{.img-centered .mw-70 .img-mobile-full caption="Los dos diodos conducen en semiciclos alternos y mantienen la corriente por la carga en la misma dirección."}

La derivación central, a mitad del embobinado secundario, es la conexión de retorno de la carga. D1 conduce cuando el extremo superior del embobinado es positivo con respecto a la derivación. En el siguiente semiciclo el extremo inferior es positivo, así que conduce D2. En ambos casos, la corriente entra por el lado positivo de la carga y regresa a la derivación.

##### **Diseño de rectificador en puente**

![Cuatro diodos forman un rombo. La fuente de AC se conecta a su esquina superior, N, y a su esquina inferior, S. La carga se conecta entre la esquina derecha, marcada como positivo de DC, y la esquina izquierda, marcada como negativo de DC. Cuando N es positivo, la corriente pasa por D2 hacia el positivo de DC, por la carga hacia el negativo de DC y luego por D4 hacia S. Cuando S es positivo, la corriente pasa por D3, por la carga en la misma dirección y por D1 de regreso a N. En cada semiciclo conduce un par distinto de diodos, pero la corriente por la carga mantiene la misma dirección.](../../../images/s2-3-bridge-rectifier-es.svg)
{.img-centered .img-large .caption-wide .img-mobile-full .img-bw caption="En el cruce de cables sin punto, los cables no están conectados."}

El rectificador en puente usa cuatro diodos dispuestos para:
- Hacer pasar la corriente por la carga en la misma dirección, sin importar la polaridad de la entrada
- Eliminar la necesidad de un transformador con derivación central

Las conexiones de AC del diagrama están marcadas N (arriba) y S (abajo). Usaremos la convención de “positivo a negativo” para seguir el flujo de corriente.



- Cuando N es positivo, la corriente fluye de `N` -> `D2` -> `DC+` -> `Carga` -> `DC−` -> `D4` -> `S`
- Cuando N es negativo, la corriente fluye de `S` -> `D3` -> `DC+` -> `Carga` -> `DC−` -> `D1` -> `N`


#### Diseños con derivación central vs. en puente

En el diseño con derivación central, la corriente pasa por la mitad del embobinado secundario y por un diodo en cada semiciclo. Un puente usa todo el embobinado en ambos semiciclos, lo que lo hace una opción común para fuentes de poder (“power supplies”; en el examen: *fuentes de alimentación*) con un secundario ordinario de dos cables. La desventaja es que la corriente pasa por dos diodos en serie.

Para estimar a grandes rasgos el voltaje de salida, cuenta con una caída de unos 0.7 V por cada diodo de silicio que conduce. Eso da unos 0.7 V para un rectificador de media onda o con derivación central, y unos 1.4 V para un puente. La caída real depende del dispositivo, la corriente y la temperatura. Con corrientes altas, la potencia que disipan los diodos puede producir bastante calor.

#### Filtrado: cómo suavizar los pulsos

El rectificador envía la corriente en una sola dirección, pero su voltaje de salida todavía sube y baja. Un filtro suaviza esos pulsos.

> **Información clave:** En una red de filtro de una fuente de alimentación se usan condensadores e inductores. {{< link id="G7A02" >}}

La configuración de filtro más común usa capacitores electrolíticos grandes que se cargan durante los picos de voltaje y se descargan durante los valles, rellenando los huecos para crear una DC más suave. En los circuitos de filtro, los inductores pueden oponerse a los cambios de corriente y suavizar aún más la salida.

Piensa en los capacitores de filtro como los tanques elevados de un acueducto municipal. La presión alta (voltaje) vuelve a llenar el tanque cerca de cada pico. Entre picos, el tanque mantiene la presión mientras el pueblo consume agua (corriente). Mientras más grande sea el capacitor, más energía puede almacenar y más suave queda la salida.

![Una gráfica compara el voltaje rectificado con la salida filtrada por un capacitor a lo largo del tiempo. El voltaje rectificado sin filtrar sube repetidamente hasta un pico y cae a cero. La salida filtrada sube con el primer pico y luego baja solo gradualmente mientras el capacitor le suministra corriente a la carga. Cada pico siguiente recarga el capacitor. El resultado es un voltaje positivo casi constante con pequeñas caídas repetidas entre los picos de recarga; esas subidas y bajadas que quedan son el rizado.](../../../images/s2-3-supply-ripple-es.svg)
{.img-centered .mw-70 .img-mobile-full caption="Entre los picos de recarga, el capacitor alimenta la carga. Más corriente de carga lo descarga más rápido."}

La pequeña subida y bajada repetida que queda en la salida filtrada se llama **rizado**. Demasiado rizado puede causar zumbido en tu audio.

Un **regulador** ajusta el funcionamiento de la fuente para mantener su voltaje de salida cerca del valor deseado cuando cambian el voltaje de entrada o la corriente de carga. El filtrado suaviza los pulsos; la regulación controla el nivel de salida.

#### Seguridad: resistores de purga

Cuando apagas una fuente de poder, esos capacitores de filtro grandes pueden retener cargas peligrosas durante minutos o hasta horas. Esto crea un riesgo serio de descarga eléctrica para cualquiera que trabaje en el equipo.

> **Información clave:** La resistencia de purga de una fuente de alimentación descarga los condensadores de filtro cuando se desconecta la corriente. {{< link id="G7A01" >}}

Los resistores de purga (“bleeder resistors”; en el examen: *resistencia de purga*) son resistores de alto valor conectados en paralelo con los capacitores de filtro. Proveen un camino de descarga que drena con seguridad la energía almacenada cuando se apaga la fuente de poder. Aunque consumen un poquito de potencia durante la operación, el beneficio de seguridad pesa mucho más que esa pequeña ineficiencia.

¡Nunca asumas que una fuente de poder es segura solo porque está desenchufada! Esos capacitores pueden darte una descarga dolorosa o hasta peligrosa. Un resistor de purga puede fallar o no estar instalado, así que esperar no basta para demostrar que la fuente es segura. Sigue el procedimiento de servicio del equipo y haz que se verifique el voltaje almacenado antes de trabajar por dentro. El [Capítulo 6]({{% pageref "chpt6" %}}) cubre los peligros eléctricos.

#### Alternativa moderna: fuentes de poder conmutadas

El transformador, el rectificador, el filtro y el regulador que hemos seguido forman una **fuente de poder lineal** tradicional. Estas fuentes funcionan bien, pero suelen ser grandes y pesadas por sus transformadores de 60 Hz y sus enormes capacitores de filtro. Las fuentes conmutadas (“switching” o “switchmode”) ofrecen una alternativa más compacta.

> **Información clave:** En una fuente de alimentación conmutada (“switchmode power supply”), la operación a alta frecuencia permite el uso de componentes más pequeños en comparación con una fuente de alimentación lineal. {{< link id="G7A08" >}}

En lugar de transformar directamente la AC de 60 Hz, una fuente conmutada típica que funciona con la AC de la casa y provee aislamiento eléctrico:
1. Rectifica la AC de entrada para convertirla en DC
2. Usa transistores de conmutación de alta velocidad para crear AC de alta frecuencia
3. Transforma esta AC de alta frecuencia al voltaje deseado
4. Rectifica y filtra la salida

Como los transformadores y los componentes de filtro pueden ser mucho más pequeños a frecuencias más altas, las fuentes conmutadas logran la misma potencia de salida en una fracción del tamaño y del peso. Por eso las fuentes conmutadas son comunes en las estaciones de radio a pesar de su mayor complejidad.

¿La desventaja? Las fuentes conmutadas pueden generar interferencia de RF debido a su conmutación de alta frecuencia. Un buen diseño y un buen blindaje minimizan este problema, pero es algo a considerar al escoger entre fuentes lineales y conmutadas para tu estación.

---

A continuación exploraremos los circuitos digitales y veremos cómo los radios modernos usan la tecnología digital para mejorar su rendimiento.
