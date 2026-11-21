---
chapter: "1"
section: "1.4"
questions: ["G5C01", "G5C02", "G5C05", "G5C06", "G5C07"]
status: publish1
---

### Sección 1.4: Transformadores y acoplamiento

Como vimos en la sección anterior, la impedancia afecta cómo fluye la energía de RF por tu estación. Cuando transmites en una banda de HF nueva y tu radio muestra lecturas altas de ROE (“SWR”) y reduce la potencia, estás experimentando un desacople de impedancias (“mismatch”): una situación en la que tu transceptor y tu sistema de antena no están bien acoplados.

En esta sección exploraremos los transformadores y las redes de acoplamiento, herramientas prácticas que ayudan a transferir potencia entre las distintas partes de tu estación.

#### El teorema de máxima transferencia de potencia

> El teorema de máxima transferencia de potencia establece que, *para obtener la máxima potencia externa de una fuente de energía que tiene resistencia interna, la resistencia de la carga debe ser igual a la resistencia de la fuente vista desde sus terminales de salida*.

Para la fuente resistiva que describe este teorema, resistencias iguales de fuente y de carga dan la máxima potencia en la carga. Cuando hay reactancia, la carga acoplada también necesita una reactancia opuesta. En la operación de la estación, la meta práctica es la carga que especifica el equipo, normalmente 50 ohmios con poca reactancia. Un desacople puede causar ondas reflejadas en la línea de alimentación, aumentar las pérdidas de la línea o hacer que el transmisor reduzca la potencia; la potencia reflejada no se pierde toda automáticamente.

Tu radio podría mostrar una ROE (relación de ondas estacionarias) alta en algunas bandas pero no en otras, porque la impedancia de la antena varía con la frecuencia, lo que crea acoplamientos en algunas frecuencias y desacoples en otras.

Veamos las herramientas que nos ayudan a acoplar impedancias distintas:

#### Transformadores: las herramientas para convertir impedancias

Los transformadores son dispositivos elegantes que transfieren energía entre circuitos mientras cambian las proporciones de voltaje y corriente y, en consecuencia, la impedancia. Funcionan por inducción electromagnética. Con embobinados separados, la energía puede pasar entre circuitos sin una conexión eléctrica directa. Los autotransformadores usan un solo embobinado con derivación (“tap”) y comparten una conexión eléctrica, así que el nombre “transformador” por sí solo no garantiza aislamiento.

> **Información clave:** La inductancia mutua hace que aparezca un voltaje en el embobinado (devanado) secundario de un transformador cuando se conecta una fuente de voltaje de CA (“AC”) al embobinado primario. {{< link id="G5C01" >}}

En un transformador de dos embobinados, las bobinas primaria y secundaria comparten un núcleo. Cuando la corriente alterna fluye por el embobinado primario, crea un campo magnético cambiante que induce un voltaje en el embobinado secundario. La corriente fluye cuando una carga completa ese circuito. La relación de vueltas (espiras) entre estos embobinados determina cómo se transforman el voltaje, la corriente y la impedancia.

Un uso común de un transformador es convertir entre distintos voltajes de CA. Por ejemplo, supón que un transformador tiene diez vueltas en el primario por cada vuelta en el secundario. Con 120 V CA en el embobinado primario, obtienes ($\frac{1}{10} \cdot 120V$) = 12 V CA a la salida. Este es el primer paso básico en muchos diseños sencillos de fuentes de poder (en el examen: fuente de alimentación). Como los transformadores funcionan con señales de CA, también pueden cambiar el voltaje *o la impedancia* de señales de audio o de RF cuando están diseñados para esa frecuencia y esa potencia.

##### Cómo entender la relación de vueltas

**NOTA:** Los símbolos pueden hacer que estas fórmulas se vean más complicadas de lo que son. Divide las vueltas del secundario entre las vueltas del primario para obtener la relación de vueltas. Multiplica el voltaje del primario por esa relación para obtener el voltaje del secundario. El doble de vueltas en el secundario significa el doble de voltaje. Si los símbolos no te resultan familiares, comienza con los ejemplos resueltos más abajo.

En un transformador ideal, la relación de vueltas determina cómo cambian el voltaje, la corriente y la impedancia:

![Un transformador enlaza dos circuitos separados a través de un núcleo magnético. Una fuente de CA alimenta el embobinado primario a la izquierda; el embobinado secundario a la derecha alimenta una carga. No hay conexión directa por cable entre los embobinados. El secundario tiene el doble de vueltas que el primario. En este transformador ideal, eso da el doble del voltaje del primario en el secundario y la mitad de la corriente del primario a través de su carga, con la misma potencia transferida. Las flechas indican la corriente en cada circuito.](../../../images/s1-4-transformer-ratios-es.svg)
{.img-centered caption="El doble de vueltas en el secundario duplica el voltaje y reduce a la mitad la corriente de carga, con la misma potencia transferida en un transformador ideal."}

* **Relación de vueltas**: Una comparación de las vueltas de los dos embobinados. En estas fórmulas, $p$ es el primario, $s$ es el secundario y $n$ significa las vueltas del secundario divididas entre las vueltas del primario ($N_s/N_p$)
  
  $$n = \frac{N_\text{secundario}}{N_\text{primario}} = \frac{N_s}{N_p}$$

* **Transformación de voltaje**: La relación de voltajes es igual a la relación de vueltas (ver arriba)
  
  $$ V_s = V_p \cdot n = \frac{V_p \cdot N_s}{N_p}$$

* **Transformación de corriente**: La relación de corrientes es igual al inverso de la relación de vueltas
  
  $$I_s = I_p \cdot \frac{1}{n} = \frac{I_p \cdot N_p}{N_s}$$
  
* **Transformación de impedancia**: La relación de impedancias es igual al cuadrado de la relación de vueltas
  
  $$Z_s = Z_p \cdot n^2 = \frac{Z_p \cdot {N_s}^2}{ {N_p}^2 }$$

Por ejemplo, un transformador con el doble de vueltas en el secundario que en el primario (relación de vueltas 2:1):
* Duplica el voltaje
* Reduce la corriente a la mitad
* Cuadruplica la impedancia (2²)

Con esta relación de vueltas, una carga de 200 ohmios en el secundario se ve como 50 ohmios en el primario. Fíjate bien en cuál embobinado tiene más vueltas.

##### Aplicaciones de los transformadores

La capacidad de cambiar la impedancia hace que los transformadores sean útiles en la radioafición para:

1. **Acoplamiento de antenas**: Convertir la impedancia de la antena para que coincida con la salida del transmisor
2. **Baluns** (de balanceado a no balanceado): Conectar antenas balanceadas a líneas de alimentación no balanceadas
3. **Ununs** (de no balanceado a no balanceado): Acoplar entre distintas impedancias no balanceadas
4. **Acoplamiento entre etapas**: Acoplar entre etapas de un amplificador

##### Cómo invertir las conexiones de un transformador

¿Qué pasa cuando aplicas una señal al embobinado secundario en vez de al primario? El transformador sigue funcionando, pero las relaciones de transformación se invierten:

> **Información clave:** Cuando aplicas una señal de entrada al embobinado secundario de un transformador reductor (“step-down”) de voltaje 4:1, el voltaje de salida es igual al voltaje de entrada multiplicado por 4. {{< link id="G5C02" >}}

Aquí, reductor 4:1 significa cuatro vueltas en el primario por cada vuelta en el secundario. Invertir las conexiones da la transformación opuesta sin tener que volver a embobinar el transformador. Un transformador reductor se convierte en un transformador elevador (“step-up”) cuando inviertes las conexiones, siempre que respetes sus especificaciones de voltaje, corriente y frecuencia.

##### Consideraciones de construcción de transformadores

El diseño de un transformador conlleva consideraciones prácticas importantes más allá de la relación de vueltas:

> **Información clave:** El alambre del embobinado primario de un transformador elevador de voltaje normalmente es de mayor diámetro que el del embobinado secundario, para soportar la corriente más alta del primario. {{< link id="G5C05" >}}

Como la potencia ($P = I \cdot E$) se mantiene aproximadamente constante (menos las pérdidas), un transformador elevador que aumenta el voltaje tiene que disminuir la corriente en la misma proporción. Por lo tanto:

* El embobinado primario maneja *más corriente* y necesita alambre más grueso
* El embobinado secundario lleva menos corriente y puede usar alambre más fino

##### Cómo calcular el voltaje de un transformador

Resolvamos un ejemplo práctico que podría aparecer en tu examen:

¿Cuál es el voltaje de salida de un transformador con un primario de 500 vueltas y un secundario de 1500 vueltas cuando se aplican 120 V CA al primario? {{< link id="G5C06" >}}

Usando la fórmula de transformación de voltaje:

$$V_s = V_p \cdot \frac{N_s}{N_p}$$

$$
\begin{align*}
V_s &= 120V \cdot \frac{1500}{500}\\[1.25em]
&= 120V \cdot 3\\[1.25em]
&= 360V
\end{align*}
$$

Este transformador con relación de vueltas 3:1 triplica el voltaje de 120V a 360V.

##### Cómo calcular la relación de vueltas para acoplar impedancias

A veces necesitamos determinar la relación de vueltas correcta para acoplar impedancias específicas. Por ejemplo:

¿Qué relación de vueltas de un transformador acopla una impedancia de 600 ohmios en el punto de alimentación de una antena con un cable coaxial de 50 ohmios? {{< link id="G5C07" >}}

Usando la fórmula de transformación de impedancia:

$$\frac{Z_s}{Z_p} = n^2$$

Despejando n:

$$
\begin{align*}
n &= \sqrt{\frac{Z_s}{Z_p}} \\[1.25em]
&= \sqrt{\frac{600 \Omega}{50 \Omega}} \\[1.25em]
&= \sqrt{12} \\[1.25em]
&\approx 3.46
\end{align*}
$$

Por lo tanto, una relación de vueltas de aproximadamente *3.5:1* acopla una antena de 600 ohmios a un cable coaxial (“coax”) de 50 ohmios, con más vueltas en el lado de 600 ohmios.

#### Transformadores especializados de RF

En los sistemas de RF, el balun (de balanceado a no balanceado) es particularmente importante. Resuelve un problema fundamental de los sistemas de antena:

* **Línea balanceada**: Dos conductores con relaciones iguales con su entorno, como en la línea de escalerilla (“ladder line” o “window line”). La señal deseada usa corrientes iguales y opuestas.

* **Línea no balanceada**: Un conductor sirve como referencia de la señal y rodea al otro, como en el coaxial. La corriente deseada viaja por el conductor central y regresa por el interior de la malla (“shield”).

Conectar un coaxial a una antena balanceada también puede permitir una corriente en modo común no deseada en el exterior de la malla, lo que puede distorsionar el patrón de radiación o traer RF a la estación. Un balun de corriente adecuado se opone a esa corriente. Un balun 1:1 puede hacerlo sin cambiar la relación de impedancias.

#### Redes de acoplamiento LC

Además de los transformadores, las combinaciones sencillas de inductores y condensadores (capacitores), o redes LC, también pueden acoplar impedancias. Aparecen en varias configuraciones (redes en L, en Pi o en T) en los sintonizadores de antena y en los circuitos de salida de los amplificadores. En un sintonizador de antena (“tuner”), la red ayuda a que tu transmisor vea la carga de 50 ohmios que espera. Un buen acoplamiento en la entrada no elimina las pérdidas de la línea de alimentación ni hace eficiente una antena ineficiente.

Cuando cambies de banda, compara la ROE con los límites de tu transmisor para la potencia que piensas usar. Si estás dentro de esos límites, normalmente se gana poco con ajustar el sintonizador hasta lograr una lectura perfecta de 1:1.
