---
chapter: "9"
section: "9.4"
questions: ["G1B05", "G1B04", "G1B03", "G1B09", "G1B10", "G1B02", "G1E11", "G1E03", "G1C07", "G1E07", "G1E08"]
status: publish1
---

### Sección 9.4: Usos especiales y control

En los contactos del capítulo anterior, por lo general, las estaciones intercambiaban información entre sí. Una transmisión de práctica de código o un radiofaro (“beacon”) de propagación funciona de otra manera: envía algo útil sin esperar que cada oyente responda. Un portal (“gateway”) digital puede contestar sin que un operador tome cada turno en el teclado.

Estas diferencias plantean dos preguntas separadas: ¿permiten las reglas esa transmisión? y ¿cómo se controla la estación? Aun cuando una transmisión unidireccional está permitida, el control automático necesita un permiso aparte.

#### Transmisiones unidireccionales permitidas

La radioafición no es un servicio de radiodifusión general, pero las reglas permiten ciertos tipos específicos de transmisión unidireccional. La *práctica de código Morse* es un ejemplo:

> **Información clave:** Están permitidas las transmisiones unidireccionales para ayudar a aprender el código Morse Internacional. {{< link id="G1B05" >}}

Por lo general, las estaciones de radioaficionado no pueden retransmitir señales de otro servicio de radio, pero las reglas permiten esta excepción limitada:

> **Información clave:** Todas las estaciones de radioaficionado pueden retransmitir ocasionalmente información meteorológica y de pronóstico de propagación proveniente de estaciones del Gobierno de los Estados Unidos. {{< link id="G1B04" >}}

Por ejemplo, un operador puede compartir información de propagación del gobierno durante una red (“net”) de radioaficionados. Este permiso cubre la *retransmisión ocasional* como parte de la comunicación entre radioaficionados.

#### Cómo operar un radiofaro de propagación

Un radiofaro proporciona una señal que otros operadores pueden usar para *investigar un trayecto de radio*:

> **Información clave:** La observación de la propagación y recepción es un propósito de una estación de radiofaro (“beacon”). {{< link id="G1B03" >}}

Importa cómo se controla el radiofaro. El **punto de control** es el lugar desde el cual el operador de control dirige la estación. Con **control automático**, unos dispositivos y procedimientos mantienen la estación dentro de las reglas sin que el operador de control esté en el punto de control. El titular de la licencia y el operador de control siguen siendo responsables.

![Tres escenas, una al lado de la otra, muestran el mismo transceptor con distintos métodos de control. A la izquierda, un operador junto al radio representa el control local: el operador ajusta el radio directamente. En el centro, un operador usa una consola de control separada; una línea discontinua conecta esa consola con el radio: control remoto. A la derecha, una pequeña caja controladora marcada con el símbolo de un chip opera el radio, sin ninguna persona: control automático. La diferencia está en cómo se controla la estación, no simplemente en si usa una computadora. Los tres métodos siguen teniendo un titular de licencia de la estación y un operador de control responsables. El diagrama explica los métodos de control, no el permiso para ninguna transmisión en particular.](../../../images/s9-4-station-control.svg)
{.img-centered .mw-70 .img-mobile-full caption="Izquierda: control local, con el operador ajustando el radio directamente. Centro: control remoto a través de un enlace de control. Derecha: control automático, con un controlador que opera el radio sin un operador en un punto de control. Cada método sigue requiriendo un titular de licencia y un operador de control responsables."}

Normalmente, la Comisión Federal de Comunicaciones (FCC) permite el control automático de radiofaros de HF solo dentro de un rango específico. Aplican otros dos límites para los radiofaros:

> **Información clave:**
> - Los radiofaros con control automático están permitidos en las frecuencias de HF de 28.20 MHz a 28.30 MHz. {{< link id="G1B09" >}}
> - El límite de potencia para las estaciones radiofaro es una salida de 100 vatios PEP. {{< link id="G1B10" >}}
> - Las estaciones radiofaro deben cumplir esta condición: no más de una señal de radiofaro se puede transmitir en la misma banda desde la misma ubicación de la estación. {{< link id="G1B02" >}}

Un radiofaro de HF que se escuche fuera de ese rango puede estar usando otra forma de control autorizada, operando bajo las reglas de otro país o con una autorización específica.

La restricción de ubicación es **por banda**. Puedes tener radiofaros en bandas distintas en un mismo lugar, siempre que cada uno cumpla con las demás reglas.

#### Intercambios digitales con control automático

Los ejemplos de portales del capítulo anterior usan otra forma de operación automática. Un portal podría intercambiar señales con otra estación con control automático o contestarle a una estación controlada por un operador. Las reglas son distintas para estos dos casos:

> **Información clave:**
> - Las estaciones controladas automáticamente pueden transmitir emisiones de RTTY o datos para comunicarse con otras estaciones digitales controladas automáticamente en cualquier segmento de las bandas de longitud de onda de 6 metros y más cortas, y en determinados segmentos de algunas bandas de HF. {{< link id="G1E11" >}}
> - Para realizar comunicaciones con una estación digital que funciona bajo control automático fuera de los segmentos de la banda de control automático, la estación que inicia el contacto debe estar bajo control local o remoto. {{< link id="G1E03" >}}

Las estaciones todavía tienen que usar frecuencias y tipos de emisión que las reglas permitan. “6 metros y longitudes de onda más cortas” significa las bandas de frecuencia más alta. En HF, la [Sección 97.221(b)](https://www.ecfr.gov/current/title-47/chapter-I/subchapter-D/part-97/subpart-C/section-97.221) enumera los segmentos permitidos; revisa esa lista antes de montar una estación desatendida.

Fuera de esos segmentos de HF, una estación con control automático solo puede contestar bajo límites más estrictos. La Sección 97.221(c) limita su respuesta a un ancho de banda de **500 Hz** o menos. Este permiso no aplica en los cuatro canales de 60 metros especificados en la Sección 97.303(h). Las reglas también tienen que permitir ese tipo de emisión en la frecuencia escogida. El control local en la estación que llama no hace que todos los modos de un portal sean legales en cualquier lugar. Una respuesta automática más ancha sigue necesitando un segmento donde las reglas la permitan.

Usar software no es, por sí solo, control automático. Un operador puede usar una computadora para generar señales y seguir siendo responsable de iniciar, supervisar y terminar el intercambio.

#### Cómo documentar un nuevo protocolo digital

Puedes desarrollar un nuevo protocolo digital, pero tiene que cumplir con las reglas técnicas. Los demás operadores también necesitan tener acceso a su descripción técnica:

> **Información clave:** Antes de utilizar un nuevo protocolo digital en el aire, se deben documentar públicamente las características técnicas del protocolo. {{< link id="G1C07" >}}

Describe cómo funciona la señal, incluyendo su modulación, codificación, temporización, ancho de banda y cualquier método de corrección de errores. Revisa también las reglas sobre códigos digitales que aplican según la Sección 97.309.

Además del protocolo, importa el servicio de radio. Aunque dos radios puedan intercambiar señales, puede que las reglas no permitan el contacto:

> **Información clave:** Una estación de radioaficionado no puede comunicarse por su enlace de radioaficionado con estaciones Wi-Fi sin licencia en ninguna parte de la banda de 2.4 GHz. {{< link id="G1E07" >}}

Aquí, la transmisión de radioaficionado se rige por la Parte 97, mientras que el dispositivo Wi-Fi se rige por la Parte 15, las reglas de la FCC para dispositivos sin licencia. Tener una licencia de radioaficionado no convierte automáticamente la conexión Wi-Fi ordinaria de tu computadora portátil en una estación de radioaficionado.

Aun así, puedes conectar la computadora de una estación de radioaficionado a una red doméstica o a Internet. Las conexiones de red separadas pueden servir para el control de la estación o para una red de datos de radioaficionados.

#### Cómo verificar los límites técnicos de la señal

El nombre de un protocolo digital no basta para determinar su límite de potencia. Algunos usan espectro ensanchado (“spread spectrum”):

> **Información clave:** La máxima potencia PEP de salida permitida para las transmisiones de espectro ensanchado de radioaficionado es de 10 vatios. {{< link id="G1E08" >}}

Ese es un límite de salida del transmisor, a diferencia de los límites de ERP en 60 metros. No apliques esta regla de 10 vatios a todos los modos digitales, ni supongas que todo sistema derivado de Wi-Fi tiene el mismo tipo de emisión.

También tienes que considerar el mensaje en sí, sobre todo cuando transmites información en nombre de otra persona o la envías a través de una frontera internacional.

<!-- Editorial sources, checked 2026-09-26: 47 CFR 97.3, 97.109, 97.111, 97.113, 97.203, 97.221, 97.305, 97.309, 97.311, and 97.313(j); AREDN Home Router Connection documentation. -->
