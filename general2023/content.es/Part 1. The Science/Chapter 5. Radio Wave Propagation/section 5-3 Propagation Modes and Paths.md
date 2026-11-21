---
chapter: "5"
section: "5.3"
questions: ["G3B09", "G3B10", "G3B01", "G3C06", "G3C07", "G3C08", "G3C09", "G3C10", "G3B02", "G3B03", "G3B04", "G3B12"]
status: publish1
---

### Sección 5.3: Modos y trayectos de propagación

Ahora que entiendes la estructura de la ionosfera y las fuerzas solares que la controlan, veamos cómo tus señales navegan realmente por este sistema tan cambiante. Tu señal sale de la antena y se dirige hacia el cielo. A veces rebota una sola vez y cae a 2,000 millas de distancia. A veces se dispersa hacia lugares inesperados o toma trayectos que parecen desafiar la lógica. Entender estos modos y trayectos de propagación te ayuda a predecir qué bandas van a funcionar y cuándo se pueden hacer contactos.

#### Propagación por salto: cómo las señales le dan la vuelta al mundo

Las señales de HF usan la ionosfera como una estación repetidora natural y rebotan entre la Tierra y el cielo para llegar a lugares lejanos. Tu señal sube, se curva de vuelta hacia la Tierra al pasar por la ionosfera, se refleja en la superficie de la Tierra y vuelve a subir. Cada rebote amplía tu alcance en cientos o miles de millas.

La distancia que cubre cada salto depende de qué capa de la ionosfera hace la refracción. {{< link id="G3B09" >}} {{< link id="G3B10" >}}

> **Información clave:** Distancia máxima a lo largo de la superficie de la Tierra cubierta normalmente en un salto:
> - Región F2: aproximadamente *2,500 millas*
> - Región E: aproximadamente *1,200 millas*

Un solo salto por la F2 puede cruzar una parte estrecha del Atlántico. En condiciones adecuadas, tres saltos pueden cubrir hasta unas 7,500 millas; la longitud real de los saltos varía. La capa más alta da saltos más largos porque la geometría favorece la distancia, igual que si tiras una bola contra un techo más alto, viaja más lejos antes de caer.

#### Paso corto y paso largo

Cada estación lejana ofrece dos trayectos posibles alrededor de nuestra Tierra esférica. El paso corto (“short path”) toma la ruta directa: la distancia más corta entre dos puntos del globo. De Nueva York a Tokio, la ruta corta por el círculo máximo va aproximadamente hacia el norte-noroeste y cubre unas 6,700 millas.

El paso largo (“long path”) va en la dirección opuesta, por el lado largo del mundo. Para ese mismo contacto, apunta hacia el sur-sureste desde Nueva York. El paso largo hasta Tokio cubre unas 18,100 millas. Este viaje más largo a veces encuentra mejores condiciones de propagación que la ruta directa.

![Las estaciones A y B están en un mismo círculo máximo alrededor de la Tierra. El paso corto sigue el arco más pequeño entre ellas. El paso largo sale de A en la dirección opuesta y sigue el resto de ese mismo círculo hasta B. Son dos rutas hacia la misma estación, así que sus rumbos iniciales de antena son opuestos. Las curvas marcan rutas sobre la superficie de la Tierra, no la altura de los saltos en la ionosfera.](../../../images/s5-3-long-short-path-es.svg)
{.img-centered .mw-70 .img-mobile-full caption="El paso corto y el paso largo entre A y B siguen un mismo círculo máximo en direcciones opuestas. Los trayectos muestran rutas sobre la superficie, no la altura de los saltos."}

Cuando ambos trayectos abren a la vez, puede que escuches una pista útil. {{< link id="G3B01" >}}

> **Información clave:** Una característica de las señales de onda ionosférica que llegan a tu ubicación por propagación tanto por el paso corto como por el largo es que se puede escuchar un *eco ligeramente retardado*.

En nuestro ejemplo, las rutas sobre la superficie difieren en unas 11,400 millas, aproximadamente 60 milisegundos de tiempo de viaje a la velocidad de la luz. Los trayectos reales por la ionosfera son algo más largos. La llegada más tardía puede crear un *sonido hueco característico*. Es una pista para probar el rumbo opuesto de la antena direccional, aunque otros trayectos múltiples también pueden causar ecos.

#### Propagación por dispersión: señales desde la zona imposible

La zona de silencio (“skip zone”) debería estar callada: demasiado lejos para la onda terrestre y demasiado cerca para el salto normal. De vez en cuando, la propagación por dispersión (“scatter”) trae una señal débil a esa zona “muerta”. En lugar de una refracción limpia, tu señal choca con irregularidades de la ionosfera y se dispersa en varias direcciones, como la luz que da en una bola de discoteca. {{< link id="G3C06" >}} {{< link id="G3C07" >}} {{< link id="G3C08" >}} {{< link id="G3C09" >}}

> **Información clave:** Características de la dispersión en HF:
> - Las señales tienen un *sonido de aleteo* (“fluttering”)
> - Las señales suenan a menudo *distorsionadas* porque la energía se dispersa hacia la zona de silencio a través de diferentes trayectos
> - Permite que se escuchen las señales en la *zona de silencio* de la estación transmisora
> - Las señales en la zona de silencio suelen ser *débiles* porque solo una *pequeña parte* de la energía de la señal se dispersa en la zona de silencio

Las múltiples señales dispersas llegan con tiempos y fases ligeramente distintos y se combinan en tu receptor para producir el *inconfundible sonido ondulante* de la propagación por dispersión. La mayor parte de tu señal sigue su trayecto normal o es absorbida; solo *una fracción minúscula se dispersa de vuelta hacia la zona de silencio*, lo que explica por qué estas señales apenas sobresalen del nivel de ruido de fondo. Los modos digitales se destacan aquí, ya que pueden decodificar señales demasiado débiles para la comunicación por voz.

#### NVIS: cobertura regional confiable

A veces necesitas cobertura en una región de unos cientos de millas de ancho, incluidos lugares dentro de la zona de silencio habitual. La onda ionosférica de incidencia casi vertical (NVIS) envía las señales casi directamente hacia arriba para que la ionosfera las curve de vuelta hacia estaciones cercanas. {{< link id="G3C10" >}}

> **Información clave:** La propagación de onda ionosférica de incidencia casi vertical (NVIS) es propagación en ondas MF o HF a corta distancia utilizando *ángulos de elevación elevados*.

Para una red (“net”) de emergencia regional en terreno montañoso, hasta un dipolo horizontal bajo puede ser útil. Una altura de 0.1 a 0.25 longitudes de onda favorece los ángulos altos que necesitas. Escoge una frecuencia por debajo de la frecuencia crítica para que haya retorno vertical, pero lo bastante alta como para evitar una absorción excesiva en la región D. De día, 40 o 60 metros pueden funcionar bien. A medida que la ionización baja después del anochecer, 80 o 160 metros pueden funcionar mejor. Prueba las bandas en tu trayecto y pregúntales a los operadores locales cuáles les funcionan para sus redes regionales.

![Dos rayos salen del mismo transmisor y se curvan de vuelta hacia la Tierra a través de la ionosfera. El rayo que sube con mucha inclinación regresa cerca; el rayo más rasante viaja mucho más lejos antes de regresar. Este es el principio de la onda ionosférica de incidencia casi vertical: un trayecto de ángulo alto puede llegar a estaciones cercanas por encima de las cuales pasa un trayecto de ángulo más bajo. Ambos rayos suponen una frecuencia que la ionosfera puede devolver. Los ángulos, las distancias y las alturas no están a escala.](../../../images/s5-3-nvis-es.svg)
{.img-centered .mw-70 .img-mobile-full caption="Ambos rayos suponen una frecuencia que la ionosfera puede devolver. El diagrama no está a escala."}

#### Cómo entender la MUF y la selección del trayecto

Escoger entre estos trayectos también significa escoger una frecuencia. La [Sección 5.1]({{% pageref "5.1" %}}) presentó la frecuencia máxima utilizable (MUF) de un trayecto. ¿Cómo cambia esa frecuencia cuando apuntas a otra estación? {{< link id="G3B02" >}}

> **Información clave:**
> - A la MUF la afectan la posición y la distancia del trayecto, la hora del día y la estación del año, y la radiación solar y las perturbaciones ionosféricas.
> - Para la propagación por salto a larga distancia, la menor atenuación ocurre a frecuencias *justo debajo de la MUF*.

Cada trayecto entre dos estaciones tiene su propia MUF en un momento dado. El trayecto de Nueva York a Londres podría permitir 21 MHz, mientras que el de Nueva York a Tokio llega como máximo a 14 MHz. Estas variaciones dependen de las condiciones de la ionosfera a lo largo de todo el trayecto, no solo en los extremos.

Escoger la frecuencia correcta en relación con la MUF determina el éxito de la propagación. {{< link id="G3B03" >}} Operar *justo debajo de la MUF* reduce la absorción mientras la ionosfera todavía puede devolver la señal. Eso explica la respuesta del examen sobre la menor atenuación. Sin embargo, la MUF cambia: dejar un poco más de margen por debajo de ella puede mantener un enlace funcionando cuando cambian las condiciones. Menor atenuación no significa necesariamente menos desvanecimiento (“fading”) ni mayor confiabilidad.

#### Cómo vigilar la propagación real

La tecnología moderna te da otra forma de revisar las condiciones de las bandas. {{< link id="G3B04" >}}

> **Información clave:** Se puede determinar la propagación actual en una banda dada desde tu estación usando una red de estaciones receptoras automáticas en Internet para ver dónde están siendo recibidas tus transmisiones.

Redes como la Reverse Beacon Network y PSK Reporter muestran dónde los receptores participantes han escuchado señales. Envía un CQ en un modo que la red vigile, y los informes pueden aparecer en cuestión de segundos en la Reverse Beacon Network o en unos pocos minutos en PSK Reporter. Esa es una prueba directa de un trayecto que funciona. Que no haya informes no prueba que el trayecto esté cerrado: puede que no haya un receptor, que esté ocupado o que no pueda decodificar tu señal.

#### Patrones de propagación según la estación del año

Encontrar un trayecto abierto es solo parte del trabajo; tu señal también tiene que competir con el ruido. El verano trae retos particulares para la operación en HF. {{< link id="G3B12" >}}

> **Información clave:** Las frecuencias de HF más bajas suelen tener altos niveles de ruido atmosférico o “estática” durante el *verano*.

Las tronadas en los trópicos y en las regiones templadas generan ruido de radio que afecta a 160, 80 y 40 metros desde finales de la primavera hasta principios del otoño. Cada rayo funciona como un transmisor de banda ancha y eleva los niveles de ruido, lo que puede tapar las señales débiles. Mientras más baja la frecuencia, peor es el ruido. Los operadores suelen llamar QRN a esta estática y QRM a la interferencia de otras señales; la diferencia es ruido frente a señales que interfieren, no simplemente natural frente a hecho por el ser humano. Los filtros y los controles de ruido pueden ayudar, pero no siempre pueden separar el ruido de una señal deseada en la misma banda de paso.

El invierno a menudo trae menos ruido de tronadas locales, aunque todavía puedes escuchar tormentas lejanas. Las noches más largas del invierno favorecen la propagación en las bandas bajas. La primavera y el otoño también pueden ofrecer aperturas útiles de DX; importan los cambios estacionales de la ionosfera y la luz del día a lo largo de cada trayecto.

#### De la ciencia de la propagación a la operación práctica

Escoger la banda y el momento es solo una parte de salir al aire. La próxima parte trata de la estación que operas, empezando por la seguridad antes de pasar al montaje de los equipos y a los procedimientos de operación.
