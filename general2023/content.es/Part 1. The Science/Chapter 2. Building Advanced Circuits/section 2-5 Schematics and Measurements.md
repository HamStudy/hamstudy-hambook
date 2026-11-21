---
chapter: "2"
section: "2.5"
slug: section-25-test-equipment-and-schematic-reading
questions: ["G7A09", "G7A11", "G7A10", "G7A12", "G7A13", "G4B01", "G4B02", "G4B05"]
status: publish1
---

### Sección 2.5: Esquemáticos y mediciones

Ya conoces los componentes que amplifican señales, convierten la CA (“AC”) en CC (“DC”) y procesan información digital. Dentro de un radio, esos componentes trabajan juntos. Un diagrama esquemático muestra cómo están conectados; las mediciones te permiten comparar lo que el circuito realmente hace con lo que esperas que haga. Aprender a conectar esas dos vistas es más útil que reconocer una colección de piezas por separado.

#### Cómo leer las conexiones

Un esquemático describe las conexiones eléctricas, no la disposición física de las piezas en una placa de circuito. Dos componentes dibujados lejos uno del otro pueden estar uno al lado del otro en el equipo. Las líneas representan conductores, y los puntos de unión identifican las ramas conectadas. Un cruce sin punto de unión generalmente significa que los cables no están conectados; si tienes dudas, revisa las convenciones del dibujo. En la Figura G7-1, un cable que termina en otro formando una T está conectado aunque no tenga punto.

Los símbolos te dicen qué es lo que esas conexiones unen. Un resistor limita la corriente, un condensador (capacitor) almacena carga y un transistor puede controlar una corriente mayor con una señal de entrada más pequeña. Reconocer los símbolos te permite llevar las ideas de las secciones anteriores a un diagrama de circuito real.

![La Figura G7-1 es un esquemático con once componentes numerados. Los cables unen los símbolos en un circuito, con una conexión al suministro de CC positivo arriba, una salida a la derecha y símbolos de tierra repetidos que marcan una conexión común. El número 1 es un transistor de efecto de campo, con una flecha en la puerta que apunta hacia su canal. El número 2 es un transistor NPN, con una flecha en el emisor que apunta hacia afuera. El número 3 es un diodo común, con una barra de cátodo recta. El número 4 es un diodo varactor, con un par adicional de placas parecido a un condensador. El número 5 es un diodo Zener, cuya barra de cátodo tiene los extremos doblados. El número 6 es un transformador con dos embobinados y líneas entre ellos que indican un núcleo sólido. El número 7 es un inductor con una derivación conectada en un punto intermedio de su bobina. Los números 8 y 10 son condensadores, cada uno dibujado con una placa recta y una placa curva. El número 9 es un resistor fijo, dibujado como un zigzag. El número 11 es un potenciómetro, dibujado como un resistor con una flecha que lo toca para representar una conexión ajustable.](../../../images/G7-1.svg)
{.img-full .img-centered caption="Figura G7-1: símbolos esquemáticos electrónicos del banco de preguntas oficial"}

#### Cómo reconocer los componentes

Las respuestas correctas de las preguntas actuales del examen usan los símbolos 1, 2, 5, 6 y 7. Los demás símbolos aparecen entre las opciones de respuesta y te ayudan a entender el diagrama completo.

Los dos símbolos de transistor de la Figura G7-1 representan maneras distintas de controlar la corriente:

> **Información clave:**
> - El símbolo 1 representa un transistor de efecto de campo (FET). {{< link id="G7A09" >}}
> - El símbolo 2 representa un transistor de unión bipolar NPN. {{< link id="G7A11" >}}

Recuerda de antes en este capítulo que el voltaje de la puerta (“gate”) de un FET controla la conducción a través de su canal. En un transistor bipolar, la corriente de base controla la corriente de colector, que es mayor. En el símbolo NPN, la flecha está en el terminal del **emisor** y apunta hacia afuera; en un símbolo PNP, apunta hacia adentro. Esa pequeña diferencia identifica el tipo de transistor.

Los tres símbolos de diodo muestran cómo pequeños cambios en un símbolo distinguen funciones diferentes:

- **El símbolo 3 es un diodo común.** Conduce fácilmente cuando está polarizado directamente y normalmente bloquea la corriente en la dirección inversa. La barra identifica su cátodo.
- **El símbolo 4 es un diodo varactor**, también llamado varicap. El añadido parecido a un condensador en el símbolo del diodo indica su propósito: cuando está polarizado inversamente, su capacitancia cambia con el voltaje aplicado. Esto permite que un voltaje ajuste un circuito sintonizado en lugar de girar mecánicamente un condensador variable.
- **El símbolo 5 es un diodo Zener.** Su barra de cátodo tiene los extremos doblados. A diferencia de un diodo común, está diseñado para operar en ruptura inversa a un voltaje especificado, lo que lo hace útil para establecer una referencia de voltaje.

> **Información clave:** El símbolo 5 representa un diodo Zener. {{< link id="G7A10" >}}

Los dos símbolos de bobina conectan con los inductores y transformadores del capítulo anterior:

> **Información clave:**
> - El símbolo 6 representa un transformador de núcleo sólido. {{< link id="G7A12" >}}
> - El símbolo 7 representa un inductor con derivación (“tapped inductor”). {{< link id="G7A13" >}}

El transformador tiene dos embobinados, con líneas entre ellos que indican su núcleo magnético. El inductor con derivación tiene una conexión adicional en un punto intermedio de un embobinado. Esa conexión da acceso a una parte del embobinado sin necesidad de un inductor aparte. Busca estos rasgos distintivos, no solo la forma general de bobina.

Los demás componentes numerados son condensadores y resistores conocidos, usados en distintos lugares del circuito:

- **Los símbolos 8 y 10 son condensadores.** Cada símbolo tiene una placa recta y una placa curva. En el 8, el condensador conecta la línea de alimentación con la tierra (“ground”) del circuito y provee un camino de derivación (“bypass”) para las variaciones de CA en el suministro. En el 10, el condensador acopla una señal variable al circuito del FET mientras bloquea la CC. Las conexiones muestran estas funciones distintas; el componente básico es el mismo. Este dibujo no marca explícitamente la polaridad de ninguno de los dos condensadores.
- **El símbolo 9 es un resistor fijo.** Su zigzag representa la resistencia. Aquí conecta el circuito del emisor del transistor NPN a tierra; en otras partes del dibujo, el mismo símbolo aparece sin número.
- **El símbolo 11 es un potenciómetro.** Le añade a un resistor un contacto móvil, indicado con una flecha. Mover ese contacto selecciona una fracción distinta del voltaje a través del resistor. En este circuito, el contacto se conecta al varactor y le provee un voltaje de control ajustable.

Las marcas de tierra repetidas identifican la conexión de referencia común del circuito, así que esos puntos no tienen que unirse con líneas a través de la página. Las etiquetas **+DC** y **OUT** identifican la conexión al suministro de CC y la salida de señal.

#### Del diagrama a la medición

Una vez que puedes identificar las piezas y seguir sus conexiones, una medición tiene un propósito. Supón que una fuente de poder (“power supply”) de bajo voltaje contiene un rectificador y un condensador de filtro, como los que estudiamos antes en este capítulo. El diagrama te dice dónde llega el voltaje rectificado al condensador. Esperarías que el condensador suavizara los pulsos y dejara una salida de CC relativamente estable.

Un voltímetro te puede decir si esa salida está cerca del voltaje de CC esperado. Esa lectura por sí sola puede ocultar cuánto baja el voltaje entre los pulsos de carga. Para eso necesitas ver cómo cambia el voltaje con el tiempo: una *forma de onda*.

#### Cómo ver una forma de onda

En su modo de pantalla habitual, un osciloscopio grafica el voltaje en el eje vertical y el tiempo en el horizontal. Un voltaje de CC constante aparece como una línea horizontal; un voltaje que cambia sube y baja con respecto a su nivel anterior a medida que el trazo avanza por la pantalla.

> **Información clave:**
> - Un osciloscopio contiene amplificadores de canal horizontal y vertical. {{< link id="G4B01" >}}
> - Una ventaja de un osciloscopio frente a un voltímetro digital es que se pueden medir formas de onda complejas. {{< link id="G4B02" >}}

En un osciloscopio analógico tradicional, el amplificador vertical mueve el trazo hacia arriba y hacia abajo según la señal medida. Un circuito de base de tiempo aparte genera una señal de barrido, que el amplificador horizontal usa para mover el trazo a lo largo de la pantalla. Los osciloscopios digitales muestrean la entrada y construyen la imagen electrónicamente, pero se mantiene la conocida vista de voltaje contra tiempo.

Las escalas importan. Cada cuadro de la cuadrícula de la pantalla es una **división**. A 1 voltio por división vertical, un cambio de dos divisiones representa 2 voltios. A 1 milisegundo por división horizontal, un patrón que se repite cada cuatro divisiones tiene un período de 4 milisegundos. La pantalla te da tanto el tamaño de un cambio como la rapidez con que ocurre.

Volvamos al ejemplo de la fuente de poder. Dos fuentes podrían mostrar lecturas de CC parecidas en un medidor y, sin embargo, una podría tener un rizado (“ripple”) mucho mayor montado sobre su salida. Un osciloscopio (“scope”) puede revelar esas subidas y bajadas repetidas. Más adelante, esa misma capacidad de ver la forma y el tiempo te ayudará a evaluar las señales transmitidas. La [Sección 7.6]({{% pageref "7.6" %}}) cubre esas pruebas prácticas; aquí la distinción importante es entre una lectura numérica y una imagen de la señal que cambia.

#### Cómo medir sin alterar demasiado el circuito

Toda medición tiene una complicación: el instrumento pasa a formar parte del circuito. Conecta un voltímetro a través de un resistor y le añades otro camino a la corriente, en paralelo con ese resistor. Si el medidor consume suficiente corriente, cambia el voltaje que querías medir. Esto se llama *carga* (“loading”).

> **Información clave:** Los voltímetros tienen alta impedancia de entrada para disminuir la carga en los circuitos a medir. {{< link id="G4B05" >}}

Un kilohmio es 1,000 ohmios. Considera dos resistores de 10 kilohmios en serie conectados a una fuente de 10 voltios. Antes de conectar un medidor, cada resistor tiene 5 voltios entre sus terminales. Un medidor con solo 10 kilohmios de resistencia de entrada, colocado en paralelo con el resistor de abajo, hace que esa combinación en paralelo sea de 5 kilohmios. Ahora el divisor tiene 10 kilohmios arriba y 5 kilohmios abajo, así que el voltaje medido pasa a ser $10 \times 5/(10+5)$, o unos 3.3 voltios. El medidor cambió el circuito.

![Dos circuitos divisores de voltaje, uno al lado del otro, tienen cada uno una fuente de 10 voltios y dos resistores de 10 kilohmios en serie. A la izquierda, sin medidor, el punto medio está a 5 voltios sobre tierra. A la derecha, un círculo marcado V representa un voltímetro con 10 kilohmios de resistencia de entrada. Se conecta entre el punto medio y tierra, en paralelo con el resistor de abajo. Ese par tiene una resistencia equivalente de 5 kilohmios. El resistor de arriba sigue siendo de 10 kilohmios, así que el punto medio baja a unos 3.3 voltios, resaltado en rojo. Los puntos de unión muestran cada conexión en paralelo. El medidor cambia el circuito que mide.](../../../images/s2-5-meter-loading.svg)
{.img-full .img-centered caption="El voltímetro de la derecha añade una carga de 10 kΩ en paralelo, lo que baja el voltaje en el resistor de abajo de 5 V a unos 3.3 V. Una impedancia de entrada más alta reduce esta carga."}

Una resistencia de entrada mucho más alta consume menos corriente y deja la lectura mucho más cerca de los 5 voltios originales. Una impedancia de entrada alta reduce la perturbación; no significa que el instrumento no tenga ningún efecto en todas las condiciones. Las puntas de prueba del osciloscopio también cargan los circuitos, sobre todo a frecuencias altas.

Estos ejemplos explican qué significan las mediciones, no cómo trabajar con seguridad dentro de equipos energizados. Antes de hacer una medición física hay que entender las especificaciones del instrumento, las conexiones de las puntas de prueba y los peligros del circuito. Por ahora, puedes usar un esquemático para predecir el comportamiento y preguntarte qué tipo de observación pondría a prueba esa predicción.

Los componentes de este capítulo proveen formas de generar, amplificar y medir voltajes que cambian. La modulación nos permite usar esas señales para transportar información. El próximo capítulo conecta el comportamiento de los circuitos con la modulación, el ancho de banda y las señales que escuchas en el aire.
