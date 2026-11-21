---
chapter: "7"
section: "7.1"
questions: ["G4A06", "G4B10", "G4B11"]
status: publish1
---

### Sección 7.1: Fundamentos de la estación

Como Technician, quizás empezaste con un radio portátil de mano: transmisor, receptor, antena y batería, todo en un solo paquete que te podías enganchar en la correa. Las estaciones de HF por lo general no vienen así. En cambio, vas a empezar con unas cuantas partes básicas y les irás añadiendo según tus metas específicas. Esas decisiones, sobre todo en cuanto a antenas y potencia, determinan lo que tu estación puede hacer.

Lo básico es lo mismo para casi cualquier estación de HF: un transceptor, una fuente de energía, una línea de alimentación y una antena. Otros accesorios de la estación mejoran el rendimiento, añaden flexibilidad o te ayudan a localizar averías, pero no siempre son necesarios.

#### Lo esencial

**Transceptor**: El corazón de tu estación, que combina el transmisor y el receptor en una sola caja. La mayoría de los transceptores de HF modernos entregan 100 vatios y cubren de 160 a 10 metros. Otras opciones pueden tener bandas adicionales o menos bandas, especializarse en operación súper portátil de baja potencia u ofrecer capacidades avanzadas de radio definido por software (SDR).

**Fuente de energía**: La mayoría de los transceptores de HF de 100 vatios funcionan con 13.8 voltios de CC (“DC”) y consumen de 20 a 25 amperios a plena potencia. Eso puede venir de una fuente de poder (“power supply”) de CA (“AC”) a CC, de una batería o de un cable de calibre grueso conectado a la batería de tu vehículo. Sigue las instrucciones de los fabricantes del radio y del vehículo en cuanto al calibre del cable, los fusibles y las conexiones a la batería; el enchufe de accesorios de un vehículo y su cableado podrían no aguantar tanta corriente.

**Línea de alimentación**: Conecta el transceptor a la antena.

**Antena**: Empieza por las bandas que quieres usar y el espacio que tienes para levantar una antena.

Esas son las partes básicas de la estación: transceptor, fuente de energía, línea de alimentación y antena. Antes de salir al aire, completa las verificaciones de seguridad del capítulo anterior y confirma que tu frecuencia y tu modo están dentro de tus privilegios actuales.

#### Los complementos opcionales

Los cuatro elementos esenciales suponen que todo coopera: que tu antena presenta una bonita carga de 50 ohmios, que tu acoplamiento se mantiene bueno con el tiempo y que 100 vatios siempre son suficientes. Las estaciones reales rara vez se mantienen tan ordenadas, y por eso unas cuantas categorías de accesorios aparecen en un cuarto de radio (“shack”) tras otro. Cada uno existe para resolver un problema específico.

##### Sintonizador de antena

Tu dipolo de 40 metros debería darle a tu radio un buen acoplamiento en 40 metros. Pero si pruebas ese mismo dipolo en 20 u 80 metros, la impedancia puede estar muy lejos de los 50 ohmios que tu radio espera. Un sintonizador de antena (“tuner”; en el examen: *acoplador de antena*) transforma esa impedancia para que el transmisor vea una carga cercana a los 50 ohmios para los que fue diseñado.

> **Información clave:** El propósito de un acoplador de antena es aumentar la transferencia de potencia desde el transmisor hacia la línea de alimentación. {{< link id="G4A06" >}}

Un sintonizador en el radio no cambia la frecuencia de resonancia de la antena ni elimina el desacople entre la antena y la línea de alimentación; ese desacople, y sus pérdidas, siguen ahí. Un sintonizador en el punto de alimentación de la antena, en cambio, cambia la carga que se le presenta a la línea de alimentación.

Muchos transceptores traen un sintonizador integrado, aunque por lo general estos solo manejan un rango limitado de impedancias. Los sintonizadores externos a menudo pueden acoplar una variedad más amplia de sistemas de antena.

##### Monitoreo de la ROE

La [Sección 4.2]({{% pageref "4.2" %}}) explicó la ROE (“SWR”) como la medida de qué tan bien acoplado está tu sistema de antena. Un medidor de ROE te pone ese número delante mientras operas, y resuelve más de un problema. Muestra el acoplamiento en el punto donde lo conectas y verifica el acoplamiento del lado del radio cuando lo colocas entre el radio y un sintonizador. Muchos medidores también muestran si tu transmisor está entregando potencia. Una buena lectura en el radio no prueba, por sí sola, un buen acoplamiento en la antena.

Muchos transceptores modernos incluyen un medidor de ROE integrado. Si el tuyo no lo tiene, o si necesitas una lectura en otro punto o a otro nivel de potencia, puedes añadir uno de dos instrumentos muy parecidos:

> **Información clave:** Con un vatímetro direccional (“directional wattmeter”) se puede determinar la relación de ondas estacionarias (“SWR”). {{< link id="G4B10" >}}

* **Vatímetro direccional**: Mide por separado la potencia directa (“forward”) y la potencia reflejada. Al comparar las dos obtienes la ROE, y muchos medidores traen una práctica escala de ROE integrada. La lectura de potencia directa también sirve para verificar “¿de verdad estoy transmitiendo?”. El flujo neto de potencia en el medidor es la potencia directa menos la potencia reflejada; la potencia directa por sí sola no te dice cuánta llega a la antena o sale de ella.

* **Medidor de ROE**: Muestra la ROE directamente. Por dentro suele ser el mismo dispositivo básico que un vatímetro direccional, solo que presenta menos información de una forma más sencilla.

![Una fuente de energía de CC alimenta el transceptor. De izquierda a derecha, la señal de transmisión pasa del transceptor a través de un medidor de ROE, un sintonizador opcional de la estación, la línea de alimentación y la antena. El medidor está antes del sintonizador, así que verifica el acoplamiento que se le presenta al radio. Una buena lectura ahí no prueba que la línea de alimentación y la antena estén acopladas.](../../../images/s7-1-station-signal-path-es.svg)
{.img-centered .img-xlarge .img-mobile-full caption="El medidor de ROE verifica el acoplamiento que se le presenta al radio. Un sintonizador de la estación puede mejorar ese acoplamiento mientras sigue habiendo un desacople en la línea de alimentación más allá de él."}

Estos medidores también se ganan su lugar mucho después del día de la instalación. El clima, los daños a la antena, los problemas en la línea de alimentación y otros factores pueden cambiar las características de tu sistema de antena con el tiempo. Una ROE que sube poco a poco suele ser tu primer aviso de que algo afuera necesita atención. Vigilar la ROE se vuelve más importante a medida que aumenta la potencia, tanto para proteger tu equipo como para que tu señal siga llegando a donde quieres.

##### Analizador de antenas

Un medidor de ROE es excelente para vigilar las cosas mientras operas, pero tiene dos limitaciones. Requiere que transmitas para hacer una medición, y solo muestra la ROE en la frecuencia en la que estás transmitiendo. Cuando estás construyendo, ajustando o buscando averías en una antena, lo que quieres es un instrumento que genere su propia señal de prueba de baja potencia: un analizador de antenas.

> **Información clave:** Cuando se utiliza un analizador de antena para mediciones de ROE (“SWR”), deben estar conectadas la antena y la línea de alimentación. {{< link id="G4B11" >}}

Los analizadores te permiten probar antenas antes de instalarlas, localizar averías midiendo en distintos puntos del sistema, identificar una línea de alimentación dañada y graficar la ROE y la impedancia a lo largo de una banda. Un analizador puede ayudar con las verificaciones iniciales, pero haz las mediciones finales con la antena en su posición definitiva. Su altura y los objetos cercanos pueden cambiar el resultado. Más adelante en este capítulo profundizaremos en lo que los analizadores pueden medir.

##### Amplificador

Una vez entren en vigor tus privilegios de General, puedes usar hasta 1,500 vatios PEP en muchas bandas, sujeto a los límites de la [Sección 9.2]({{% pageref "9.2" %}}). La regla que guía la radioafición es usar solo la potencia que haga falta. Más potencia puede ayudar a que la otra estación te escuche, pero no puede mejorar tu recepción. Si tú los escuchas bien pero ellos no te escuchan a ti, un amplificador podría ayudar. Hablaremos de los amplificadores más adelante en este capítulo.

#### Cómo armar tu estación

Con todas estas piezas para escoger, ¿por dónde empiezas? No con una lista de compras, sino con preguntas:

* ¿Dónde quiero operar? ¿En la casa, en el carro, en el campo?
* ¿Qué tipo de antena puedo levantar, y cuánto espacio tengo para ella?
* ¿Qué tipos de operación me interesan, y en qué modos me quiero enfocar?

Una vez conectes los equipos y prendas la estación, lo primero que va a hacer tu nueva estación es recibir.
