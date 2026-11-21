---
chapter: "1"
section: "1.3"
questions: ["G7B09", "G7C12", "G7C14", "G7C07", "G7C13", "G5A10"]
status: publish1
---

### Sección 1.3: Resonancia y filtros

Acabas de aprender que la reactancia inductiva sube con la frecuencia mientras que la reactancia capacitiva baja. En un circuito LC en serie ideal y sencillo, las reactancias inductiva y capacitiva son iguales a una sola frecuencia, y esas reactancias opuestas se cancelan por completo. Esta frecuencia especial convierte circuitos LC comunes y corrientes en poderosos selectores de frecuencia, una de las bases de los filtros que encontrarás en la radioafición.

La resonancia es el principio que permite que tu antena “resuene” justo en la frecuencia correcta, que tu radio ignore miles de señales no deseadas y que ese filtro estrecho de CW corte a través de la interferencia como el bisturí de un cirujano.

#### Por qué importa la resonancia en la radioafición

En resonancia, en un circuito LC, la reactancia inductiva y la reactancia capacitiva son iguales ($X_L = X_C$) y se cancelan entre sí. Según cómo esté conectado, la impedancia de un circuito LC en resonancia puede ser mucho más baja o mucho más alta que en las frecuencias cercanas. Esta selectividad es precisamente lo que necesitamos para:

- Sintonizar estaciones específicas
- Rechazar la interferencia
- Generar frecuencias de oscilador estables
- Limitar el rango de frecuencias que transmitimos

Cambiar la inductancia o la capacitancia (en el examen: *capacidad*) cambia la frecuencia de resonancia. Si el otro valor no cambia, aumentar cualquiera de las dos baja la frecuencia de resonancia; disminuir cualquiera de las dos la sube.

Veamos cómo funciona la resonancia en configuraciones de circuito prácticas.

#### Resonancia en serie y en paralelo: dos comportamientos fundamentales

Hay dos formas fundamentales de conectar inductores y condensadores (capacitores) en circuitos resonantes, y se comportan de manera muy distinta:

![Dos circuitos comparan un inductor y un condensador en serie y en paralelo. En el circuito en serie, la corriente sigue un solo camino a través de ambos componentes. En el circuito en paralelo, el inductor y el condensador forman ramas separadas entre los mismos dos terminales. Debajo de cada circuito, una gráfica muestra la frecuencia aumentando hacia la derecha y la impedancia aumentando hacia arriba. La curva en serie baja hasta su mínimo en resonancia y luego vuelve a subir. La curva en paralelo llega a su máximo en resonancia y baja a ambos lados. Son respuestas simplificadas; las pérdidas reales de los componentes limitan el mínimo y el máximo.](../../../images/s1-3-resonance-comparison-es.svg)
{.img-centered .img-xlarge .img-mobile-full caption="Cada línea central discontinua marca la frecuencia de resonancia en el eje horizontal. En estos circuitos sencillos, la resonancia en serie da la impedancia mínima y la resonancia en paralelo da la impedancia máxima. Los componentes reales limitan ambas respuestas."}

1. **Circuito resonante en serie**: Cuando L y C están en serie, sus reactancias se cancelan en resonancia y solo queda la resistencia para limitar el flujo de corriente. Esto crea una impedancia mínima en la frecuencia de resonancia, lo que permite el flujo máximo de corriente.
   
   *Aplicación*: Colocado en línea con la señal, un circuito resonante en serie puede formar un filtro pasa-banda que selecciona un rango de frecuencias específico.

2. **Circuito resonante en paralelo (circuito tanque)**: Cuando L y C están en paralelo, ocurre lo contrario: la impedancia es máxima en resonancia. Las corrientes del inductor y del condensador se cancelan en la conexión externa, lo que crea un camino de alta impedancia en resonancia aun mientras la corriente circula entre los dos componentes.
   
   La analogía del tanque encaja bien: la energía va y viene entre el campo magnético del inductor y el campo eléctrico del condensador, como el agua que se mece de un lado a otro en un tanque, y eso crea una corriente oscilante. En un circuito real, las pérdidas hacen que esa oscilación se apague a menos que una fuente reponga la energía perdida.

> **Información clave:** La inductancia y la capacidad en el circuito tanque determinan la frecuencia de un oscilador LC. {{< link id="G7B09" >}}

**Nota práctica:** Aunque muchos transceptores modernos usan síntesis digital de frecuencia para sintonizar, todavía pueden contener circuitos sintonizados. Entender estos circuitos resonantes sigue siendo útil para los sintonizadores de antena, los filtros y muchos proyectos caseros (“homebrew”).

#### Filtros: cómo controlar el paso de las señales

Los filtros son circuitos que dejan pasar algunas frecuencias y rechazan otras. El rango que un filtro está diseñado para dejar pasar es su **banda de paso** (“passband”). Al empezar a operar con la licencia General, te encontrarás con varios tipos:

![Cuatro gráficas muestran la salida de un filtro a medida que la frecuencia aumenta de izquierda a derecha; una curva más alta significa más salida. La curva pasa-bajos se mantiene alta en las frecuencias bajas y luego baja en las frecuencias más altas. La curva pasa-altos hace lo contrario. La curva pasa-banda sube en un rango intermedio de frecuencias y baja a ambos lados. La curva de rechazo (notch) se mantiene alta excepto por una caída estrecha alrededor de una frecuencia. Las transiciones inclinadas muestran que estos filtros no cambian de golpe entre dejar pasar y rechazar una señal.](../../../images/s1-3-filter-responses-es.svg)
{.img-centered .mw-70 .img-mobile-full caption="Las curvas muestran qué frecuencias deja pasar o reduce cada filtro. El filtro de rechazo es estrecho para poder reducir un tono interferente sin afectar la mayor parte de la señal a su alrededor."}

1. **Filtros pasa-bajos**: Dejan pasar las frecuencias por debajo de un punto de corte
   - *Aplicación*: Reducir los armónicos a la salida de tu transmisor
   - *Ejemplo*: Un filtro pasa-bajos en el transmisor que reduce la interferencia por armónicos, o un filtro telefónico que deja pasar la voz y rechaza la RF

2. **Filtros pasa-altos**: Dejan pasar las frecuencias por encima de un punto de corte
   - *Aplicación*: Reducir el ruido de baja frecuencia
   - *Ejemplo*: Un filtro pasa-altos adecuado en la entrada de antena de un televisor, que reduce la interferencia de HF de frecuencias más bajas

3. **Filtros pasa-banda**: Dejan pasar un rango específico de frecuencias
   - *Aplicación*: Seleccionar tu banda de operación
   - *Ejemplo*: Los filtros de la etapa de entrada (“front-end”) del receptor

4. **Filtros supresores de banda (de rechazo, “notch”)**: Bloquean frecuencias específicas
   - *Aplicación*: Reducir una señal interferente estrecha
   - *Ejemplo*: Los filtros de rechazo (“notch”) de los transceptores modernos

#### Especificaciones de filtros que debes conocer

Ya sea que estés evaluando un equipo o construyendo tus propios circuitos, entender estas especificaciones te ayudará a tomar decisiones informadas:

##### Frecuencia de corte

> **Información clave:** La frecuencia de corte (“cutoff”) de un filtro de paso bajo (“low pass”) es la frecuencia por encima de la cual su potencia de salida es menor que la mitad de la potencia de entrada. {{< link id="G7C12" >}}

Este punto de “media potencia” corresponde a una reducción de potencia de 3 dB. Cuando veas especificaciones de filtros que mencionan los “puntos de -3 dB”, se refieren a estas frecuencias de corte.

##### Ancho de banda del filtro

> **Información clave:** El ancho de banda de un filtro pasa-banda (“band-pass”) se mide entre sus frecuencias superior e inferior a media potencia (-3 dB). {{< link id="G7C14" >}}

Los ajustes típicos de filtro del receptor varían según el modo y la señal que recibes:
- CW: 250-500 Hz
- SSB: 2.4-2.8 kHz
- AM: 6 kHz
- FM: alrededor de 10-16 kHz para las señales de voz comunes, según la desviación

**Consejo de operación:** Usar un filtro más ancho de lo necesario reduce tu relación señal/ruido, mientras que usar uno demasiado estrecho puede distorsionar la señal recibida. Los transceptores modernos te permiten seleccionar el ancho de banda de filtro adecuado para cada modo.

##### Factor Q y selectividad

El factor Q (factor de calidad) de un circuito resonante describe qué tan aguda es su respuesta. Un Q más alto significa un ancho de banda más estrecho y un filtrado más selectivo, justo lo que quieres cuando tratas de sacar una señal débil de entre la interferencia. Un Q más bajo significa un ancho de banda más amplio, pero menos selectividad.

Por lo general, menos pérdidas dan un Q más alto. Cuando cambias el filtro de tu radio de “ancho” a “estrecho”, puede que estés seleccionando otro filtro o cambiando cálculos digitales, en vez de cambiar el Q de un circuito LC.

##### Pérdida de inserción

> **Información clave:** La pérdida de inserción especifica la atenuación de un filtro dentro de su banda de paso. {{< link id="G7C07" >}}

Idealmente, un filtro dejaría pasar las señales en las frecuencias deseadas sin debilitarlas, pero los componentes del mundo real siempre introducen alguna pérdida. Una pérdida de inserción más baja conserva más de la señal deseada; el ancho de banda y el rechazo también siguen importando.

Por ejemplo, un filtro con 1 dB de pérdida de inserción deja pasar alrededor del 80% de la potencia de entrada dentro de su banda de paso.

##### Rechazo final

> **Información clave:** El rechazo final (“ultimate rejection”) especifica la capacidad máxima de un filtro para rechazar señales fuera de su banda de paso. {{< link id="G7C13" >}}

Un valor más alto (medido en dB) significa un mejor filtrado de la interferencia. Un filtro con 60 dB de rechazo final reduce las señales no deseadas a una millonésima de su potencia original. La curva de respuesta muestra dónde se aplica ese rechazo; no tiene que cumplirse en todas las frecuencias fuera de la banda de paso.

#### Acoplamiento de impedancias con filtros

Algunos filtros cumplen una doble función: acoplan impedancias además de seleccionar frecuencias. Otros dispositivos también pueden acoplar impedancias:

> **Información clave:** Los transformadores, las redes en Pi y los tramos de línea de transmisión pueden utilizarse para adaptar la impedancia en frecuencias de radio. {{< link id="G5A10" >}}

Una red de acoplamiento cambia la relación entre voltaje y corriente que se ve en su entrada, de modo que una carga distinta puede parecer la impedancia que el equipo necesita. Algunos ejemplos comunes:

- **Transformadores**: Cambian el voltaje y la corriente en proporciones inversas; la próxima sección lo explica en detalle.

- **Redes en Pi**: El nombre viene de que en un diagrama esquemático se parecen a la letra griega π (condensador-inductor-condensador). Los sintonizadores de antena y los circuitos de salida de los amplificadores usan a menudo estas redes.

- **Redes en L**: Más sencillas que las redes en Pi, usan solo dos componentes (uno en serie y uno en paralelo) y son comunes en aplicaciones de acoplamiento de antenas.

- **Transformadores de cuarto de onda**: Tramos especiales de línea de transmisión que transforman la impedancia según su impedancia característica.

#### Tecnologías de filtros en tu radio

Los equipos modernos de radioafición emplean varias tecnologías de filtros:

1. **Filtros LC**: Combinaciones tradicionales de inductores y condensadores

2. **Filtros de cristal**: Usan cristales de cuarzo para un filtrado preciso y estrecho

3. **Filtros mecánicos**: Usan elementos resonantes mecánicos; aparecen mayormente en equipos más viejos

4. **Filtros de procesamiento digital de señales (DSP)**: Usan cálculos para filtrar una señal después de que un convertidor analógico-digital convierte en números las mediciones de su voltaje. Luego, un convertidor digital-analógico puede convertir el resultado de nuevo en una señal analógica, como el audio para una bocina.

#### Tu caja de herramientas de filtros está lista

Ahora entiendes cómo la resonancia convierte circuitos LC sencillos en poderosos selectores de frecuencia. El filtro de techo (“roofing filter”) de tu receptor limita las señales que llegan a las etapas posteriores y puede usar resonadores de cristal en vez de un circuito tanque LC. El filtro de rechazo que reduce una portadora molestosa podría usar un circuito analógico o procesamiento digital. Tu sintonizador de antena es una red de acoplamiento que cambia la impedancia que ve tu transmisor.

Cuando giras la perilla de filtro de tu radio de “ancho” a “estrecho”, estás escogiendo un rango de frecuencias más pequeño. Un filtro de CW de 500 Hz puede rechazar el ruido y la interferencia fuera de ese rango mientras deja pasar la señal que quieres. Hasta tu antena actúa como un filtro resonante, que favorece de forma natural las frecuencias para las que está cortada.

Un filtro puede seleccionar una frecuencia, pero la transferencia de potencia entre circuitos también depende de qué tan bien se acoplan sus impedancias. A continuación exploraremos cómo los transformadores mueven energía entre circuitos y a la vez ofrecen acoplamiento de impedancias, posible aislamiento eléctrico y la capacidad de elevar o reducir voltajes.
