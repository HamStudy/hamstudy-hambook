---
chapter: "3"
section: "3.1"
questions: ["G8A05", "G8A11", "G8A10", "G8A07", "G7C02", "G7C01", "G7C04", "G8A03", "G8A02", "G8A04", "G8A08"]
status: publish1
---

### Sección 3.1: Métodos de modulación analógica

Como Technician, probablemente te enfocaste en FM para las comunicaciones locales. Ahora que te preparas para los privilegios de la clase General, vas a trabajar con una variedad mucho más amplia de métodos de modulación —en particular la banda lateral única (SSB)— para tus contactos en HF. Pero, ¿para qué necesitamos tantas maneras distintas de poner información en una onda de radio? Cada método se desarrolló para resolver problemas específicos, y entender esas soluciones te ayudará a escoger el modo adecuado y a operar con más eficacia.

#### Por qué importan los distintos métodos de modulación

Las primeras comunicaciones por radio usaban señales manipuladas para enviar código Morse. Enviar voz planteaba un problema distinto, porque el sonido cambia de un momento a otro. Para transportar esos cambios, podemos variar una de tres características de una onda de radio:

1. **Amplitud** (la fuerza o altura de la onda)
2. **Frecuencia** (qué tan rápido oscila)
3. **Fase** (la sincronización dentro de cada ciclo)

Cada manera de modificar estas características implica concesiones distintas entre ancho de banda, eficiencia de potencia, resistencia al ruido y complejidad.

#### Modulación de amplitud: la base

La modulación de amplitud ofrece una manera directa de enviar voz por radio, y entenderla es fundamental, porque los métodos más avanzados se basan en estos conceptos.

La amplitud de RF sigue el voltaje instantáneo del audio: las partes positivas y negativas de la onda de audio hacen que suba por encima y baje por debajo de su nivel sin modular. Un audio más fuerte hace que esos cambios sean mayores.

> **Información clave:**
> - La modulación de amplitud varía el nivel de potencia instantánea de la señal de RF. {{< link id="G8A05" >}}
> - La envolvente de modulación de una señal AM es la forma de onda creada al conectar los valores de pico de la señal modulada. {{< link id="G8A11" >}}

![Una onda sinusoidal de audio aparece encima de una onda de radiofrecuencia modulada en amplitud. En ambas, el tiempo avanza de izquierda a derecha. Muchos ciclos de RF caben dentro de cada ciclo lento de audio. A medida que el voltaje del audio sube, los picos de RF se hacen más altos; cuando baja, se encogen. Los ciclos de RF mantienen la misma separación. Unas líneas discontinuas que unen sus picos positivos y negativos delinean la envolvente de modulación. Su borde superior sigue la forma de la onda de audio.](../../../images/s3-1-amplitude-modulation-es.svg)
{.img-centered .mw-60 .img-mobile-full caption="Las líneas discontinuas unen los picos de RF para mostrar la envolvente de modulación."}

Si miras una señal AM en un osciloscopio, puedes ver la forma de la señal de audio trazada por los picos de la señal de RF. Con una modulación correcta, la envolvente es una versión a escala del audio, desplazada por encima de cero; así es como un **detector de envolvente**, un circuito que sigue esos picos, recupera la voz.

##### El problema de AM

Aunque AM funciona bien, tiene un problema fundamental de ineficiencia. Cuando transmites una señal AM, en realidad estás enviando tres componentes separados:
- Una onda portadora (no contiene información)
- Una banda lateral superior (contiene tu voz)
- Una banda lateral inferior (contiene la misma información de voz)

Con una modulación del 100% por un solo tono sinusoidal, cerca de dos tercios de la potencia promedio está en la portadora y un sexto en cada banda lateral. La voz no tiene una división fija como esa. ¡Estás enviando la misma información de audio en dos bandas laterales y, además, suministrando potencia a una portadora que no lleva ningún mensaje cambiante!

##### Cuando AM sale mal

AM es particularmente susceptible a un problema llamado aplanamiento de crestas (“flat-topping”). Sobreexcitar un transmisor de AM recorta los picos de la forma de onda dejándolos planos, lo que crea un sonido áspero y distorsionado e interferencia por salpicaduras (“splatter”) en las frecuencias adyacentes.

> **Información clave:** El “aplanado de crestas” (“flat-topping”) en una señal de fonía modulada en amplitud se refiere a la distorsión de la señal causada por un exceso de nivel de excitación (“drive”) o de voz. {{< link id="G8A10" >}}

![Una envolvente AM normal se expande y se contrae suavemente, con picos redondeados por encima y por debajo de una línea central. En el ejemplo con crestas aplanadas, los picos más grandes llegan a un límite y se quedan planos durante parte del ciclo. Tanto el borde superior como el inferior están recortados. Esas secciones aplanadas sustituyen a los picos redondeados, de modo que la envolvente ya no sigue fielmente el audio. Esta es la forma distorsionada que causa un exceso de nivel de excitación o de voz.](../../../images/s3-1-flat-topping-es.svg)
{.img-centered .mw-60 .img-mobile-full}

#### Banda lateral única: cambiar sencillez por eficiencia

La banda lateral única se desarrolló para lograr la máxima eficiencia en las comunicaciones punto a punto. Si ambas bandas laterales contienen la misma información y la portadora no contiene ninguna, ¿por qué no eliminar lo que sobra?

SSB elimina la portadora y una de las bandas laterales, y conserva una sola copia de la información de tu voz. Esto produce mejoras importantes de eficiencia:
- Usa la mitad del ancho de banda de AM para el mismo rango de audio
- Pone toda tu potencia en la señal que lleva la información
- Puede mejorar la comunicación con señales débiles para la misma potencia del transmisor

> **Información clave:** Entre las emisiones de fonía analógicas convencionales, la banda lateral única utiliza el ancho de banda más estrecho. {{< link id="G8A07" >}}

Sin embargo, SSB tiene sus concesiones. Requiere equipos más complejos, una sintonía precisa y más destreza para operarla bien. AM sigue siendo la preferida para la radiodifusión porque es más sencilla para los oyentes: cualquier radio AM básico puede recibirla sin tener que reconstruir una portadora suprimida. SSB brilla donde más importan la eficiencia y el ahorro de espectro, particularmente en la radioafición y en otros servicios punto a punto.

##### Cómo se crea SSB: el proceso de dos pasos

Una manera común de construir un transmisor de SSB usa dos circuitos clave que trabajan juntos:

> **Información clave:**
> - Un modulador balanceado produce RF modulada por una doble banda lateral. {{< link id="G7C02" >}}
> - Se usa un filtro para seleccionar una de las bandas laterales provenientes de un modulador balanceado. {{< link id="G7C01" >}}

**Paso 1: el modulador balanceado:**
Este circuito mezclador especial combina tu audio con la frecuencia portadora, pero, gracias a un diseño de circuito ingenioso, cancela la portadora misma. La salida contiene solo las bandas laterales superior e inferior: la información de tu voz ahora viaja en dos bandas de frecuencia separadas, por encima y por debajo de donde antes estaba la portadora.

**Paso 2: el filtro de banda lateral:**
Este filtro tiene un corte muy abrupto que deja pasar una banda lateral y rechaza la otra. El resultado es una sola banda lateral que contiene toda la información de tu voz.

![El audio y una referencia de radiofrecuencia entran a un modulador balanceado. Este produce una banda lateral inferior y una banda lateral superior, y suprime la portadora entre ellas. Luego la señal pasa por un filtro de banda lateral hasta la salida de banda lateral única. En este ejemplo, el filtro deja pasar la banda lateral superior y rechaza la inferior. Las pequeñas gráficas de frecuencia muestran ambas bandas laterales antes del filtrado y solo la banda lateral superior después. La frecuencia aumenta de izquierda a derecha; una marca discontinua indica dónde estaría la portadora suprimida.](../../../images/s3-1-ssb-generation-es.svg)
{.img-centered .mw-70 .img-mobile-full}

##### Cómo se recibe SSB: volver a armarla

Como SSB no tiene portadora, el receptor tiene que suministrar una para que la señal sea inteligible. Un detector de producto mezcla la señal SSB entrante con una portadora local generada por un oscilador de frecuencia de batido, o BFO. Cuando sintonizas una señal SSB, alineas la señal recibida con esa referencia local hasta que las voces suenan naturales. El detector de producto recupera el audio a partir de la diferencia entre la señal recibida y esa referencia local.

> **Información clave:** Un detector de producto se usa para extraer la señal modulada en un receptor de banda lateral única. {{< link id="G7C04" >}}

Por eso las señales SSB suenan como el “Pato Donald” cuando no estás bien sintonizado: la frecuencia de la portadora local está un poco desviada, lo que hace que las voces suenen demasiado agudas o demasiado graves.

##### Selección de banda lateral: USB vs. LSB

Para voz en SSB, la convención en la radioafición es:
- **Banda lateral inferior (LSB)**: 160, 80 y 40 metros
- **Banda lateral superior (USB)**: 20, 17, 15, 12 y 10 metros (y todas las de VHF/UHF)

Ambas bandas laterales contienen la misma información, pero escoger la equivocada hace que el audio recibido suene invertido e ininteligible. Estas convenciones ayudan a las estaciones a escoger configuraciones compatibles. Los modos digitales pueden usar otras convenciones, y la banda de 60 metros tiene reglas especiales; la [Sección 9.1]({{% pageref "9.1" %}}) cubre las frecuencias y emisiones que realmente están permitidas.

#### Modulación de frecuencia y de fase: alternativas de amplitud constante

Mientras que AM varía la fuerza de la señal, la modulación de frecuencia y la de fase mantienen la amplitud constante y, en su lugar, varían otras características. Este enfoque resiste el ruido de amplitud, porque el receptor puede limitar los cambios de amplitud no deseados antes de detectar la señal.

##### Modulación de frecuencia (FM)

El voltaje instantáneo del audio mueve la frecuencia de RF por encima o por debajo de su valor central. Un audio más fuerte produce una mayor **desviación**, que es el cambio máximo de frecuencia. Un tono de audio más agudo hace que esas oscilaciones se repitan más rápido; no simplemente sube la portadora.

> **Información clave:** La modulación de frecuencia cambia la frecuencia instantánea de una onda de radiofrecuencia para transmitir información. {{< link id="G8A03" >}}

![Una onda de audio sube y baja encima de una onda de radiofrecuencia modulada en frecuencia. El tiempo avanza de izquierda a derecha. Los picos de RF mantienen la misma altura, pero los ciclos se juntan y luego se separan a medida que cambia el audio. Los ciclos muy juntos indican una frecuencia instantánea más alta; los ciclos muy separados, una más baja. El patrón se repite con la onda de audio. Aquí la información cambia la separación de los ciclos de RF, no su altura.](../../../images/s3-1-frequency-modulation-es.svg)
{.img-centered .mw-60 .img-mobile-full caption="Los ciclos de RF se acercan o se separan mientras su amplitud se mantiene constante."}

La amplitud constante de FM permite que los receptores rechacen parte del ruido de amplitud, lo que la hace útil para la comunicación local en VHF/UHF y para la radiodifusión. Aun así, se vuelve ruidosa cuando la señal es débil y puede sufrir interferencias.

##### Modulación de fase (PM)

En la [Sección 1.2]({{% pageref "1.2" %}}) presentamos el concepto de fase con la analogía de una rueda que gira: la fase nos dice en qué punto de su ciclo de rotación está un punto, medido en grados. La modulación de fase se basa directamente en estos conceptos.

En lugar de mantener constante la sincronización de la onda portadora, la modulación de fase corre el momento en que empieza cada ciclo con respecto a una sincronización de referencia.

> **Información clave:** La modulación de fase cambia el ángulo de fase de una señal de radiofrecuencia para transmitir información. {{< link id="G8A02" >}}

Imagínatelo así: si una portadora sin modular es como un metrónomo que lleva el tiempo perfecto, la modulación de fase es como hacer que el metrónomo marque un poquito antes o un poquito después a medida que cambia tu voz. Cuando la señal de tu voz es positiva, la fase de la portadora podría adelantarse (cada ciclo empieza un poco antes); cuando la señal de tu voz es negativa, la fase podría atrasarse (cada ciclo empieza un poco después).

Aquí viene lo interesante: cuando cambias la fase de una señal, en realidad estás creando pequeños cambios de frecuencia. Recuerda que la frecuencia nos dice cuántos ciclos ocurren por segundo. Si adelantas la fase, temporalmente estás metiendo más ciclos en el mismo período de tiempo (frecuencia más alta). Si atrasas la fase, temporalmente estás metiendo menos ciclos (frecuencia más baja). Mientras la fase está cambiando, la frecuencia instantánea también cambia. Un desfase fijo, por sí solo, no causa un cambio de frecuencia continuo.

Tanto FM como PM producen variaciones de frecuencia, pero responden al audio de manera distinta. En PM, las frecuencias de audio más altas causan oscilaciones de frecuencia mayores para el mismo voltaje de audio. Reducir los tonos agudos antes de la modulación de fase compensa este efecto y produce FM. Este método se llama **FM indirecta**.

Un modulador de reactancia es un dispositivo controlado por voltaje que cambia su reactancia (la X que estudiamos antes) en respuesta a la señal de audio. Recuerda que la reactancia es la oposición al flujo de corriente alterna causada por la inductancia o la capacitancia. En una etapa amplificadora de RF, cambiar la reactancia corre la fase de la señal que pasa por esa etapa. En el circuito sintonizado de un oscilador, el mismo cambio de reactancia corre la frecuencia generada y produce FM. La distinción entre amplificador y oscilador es la clave de esta pregunta de examen.

> **Información clave:** Un modulador de reactancia conectado a una etapa de amplificación de RF del transmisor produce modulación de fase. {{< link id="G8A04" >}}



#### Cómo prevenir problemas de modulación

Sin importar qué método de modulación uses, una operación correcta evita interferencias y asegura una buena calidad de señal.

##### Qué es la sobremodulación

Uno de los problemas más comunes en todos los tipos de modulación es la sobremodulación. Cuando le exiges demasiado a tu transmisor —ya sea con niveles de voz demasiado altos, la ganancia del micrófono muy alta o el procesador de audio (“speech processor”) ajustado de forma demasiado agresiva—, la señal se extiende más allá de su ancho de banda normal y crea interferencia en las frecuencias adyacentes.

> **Información clave:** Un ancho de banda excesivo es un efecto de la sobremodulación. {{< link id="G8A08" >}}

Los indicios de sobremodulación incluyen:
- Reportes de otras estaciones de que tu audio suena distorsionado
- Indicaciones del ALC (control automático de nivel, que reduce el exceso de excitación) fuera del rango recomendado por el fabricante del radio
- Formas de onda con crestas aplanadas en un osciloscopio
- Quejas de interferencia de estaciones en frecuencias cercanas

##### Cómo escoger y configurar un modo de voz

**SSB** pone tu potencia en una sola banda lateral de voz, lo cual es útil para contactos a larga distancia en una banda de HF congestionada. Habla con voz normal a la distancia del micrófono recomendada y ajusta la ganancia para obtener la indicación de ALC que especifica tu radio. Un poco de procesamiento de audio puede ayudar a que una señal débil se destaque, pero demasiado distorsiona tu voz. La [Sección 7.3]({{% pageref "7.3" %}}) explica esos ajustes paso a paso.

**FM** es una opción común para contactos locales en VHF o UHF a través de un repetidor. Mantén la ganancia del micrófono moderada y selecciona la desviación que espera el repetidor, comúnmente 5 kHz para FM estándar o 2.5 kHz para FM estrecha.

**AM** es útil para contactos con equipos antiguos o cuando la otra estación tiene un receptor de AM sencillo.

Para comprobar cómo suena tu señal, escúchala en un segundo receptor o pídele a otro operador un reporte de audio. Un osciloscopio puede mostrar distorsión que el medidor de SWR no te va a revelar. La SWR te dice qué tan bien acoplada está la carga.
