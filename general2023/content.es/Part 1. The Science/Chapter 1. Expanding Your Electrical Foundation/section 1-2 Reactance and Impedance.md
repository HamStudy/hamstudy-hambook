---
chapter: "1"
section: "1.2"
questions: ["G5A02", "G5A11", "G5A09", "G5A03", "G5A05", "G5A04", "G5A06", "G5A08", "G5A07", "G5A01", "G5A12"]
status: publish1
---

### Sección 1.2: Reactancia e impedancia

En la sección anterior combinamos condensadores (capacitores) e inductores para hallar sus valores totales. Esos valores pueden mantenerse iguales mientras su oposición a la CA (“AC”) cambia con la frecuencia. A esta oposición que depende de la frecuencia la llamamos *reactancia*. La resistencia y la reactancia juntas determinan la *impedancia*, la oposición total a la corriente en un circuito de CA. La reactancia también afecta la sincronía entre el voltaje y la corriente, y eso nos lleva al concepto de fase.

#### Por qué los circuitos de CA son diferentes: el concepto de fase

Imagina una rueda que gira. A medida que la rueda da vueltas, un punto en su borde se mueve en círculo hasta completar una rotación completa. Cada rotación es un “ciclo”.

![Dos gráficas enlazadas relacionan el movimiento circular con una onda sinusoidal. Un punto se mueve a velocidad constante alrededor de un círculo, mientras un punto correspondiente sigue la onda. La gráfica de la onda muestra en el eje horizontal el ángulo alrededor del círculo y en el eje vertical la altura del punto en movimiento por encima o por debajo del centro del círculo. Comenzando a la altura del centro, un cuarto de vuelta llega al pico positivo. Media vuelta regresa a cero, tres cuartos de vuelta llegan al pico negativo y una vuelta completa regresa a la altura inicial. Esa subida y bajada repetida forma una onda sinusoidal.](../../../images/circle_sine_animated-es.gif)
{.img-centered caption="Cuando un punto se mueve a velocidad constante alrededor de un círculo, su posición vertical traza una onda sinusoidal a lo largo del tiempo."}

* La **fase** nos dice en qué parte de su rotación está un punto. Medimos la fase en grados (un círculo completo tiene 360°).
* En esta explicación usamos CA de onda sinusoidal y componentes ideales. Las señales reales pueden tener otras formas.
* Si el voltaje y la corriente suben y bajan juntos, están “en fase”.
* Cuando la corriente llega a su pico en un momento distinto al del voltaje, están “desfasados”.

#### Reactancia: una oposición más allá de la resistencia

A diferencia de la resistencia, que simplemente convierte energía eléctrica en calor, la reactancia almacena energía temporalmente y luego la devuelve al circuito. Este almacenamiento de energía crea un desfase entre el voltaje y la corriente.

> **Información clave:** 
> - La reactancia es la oposición al flujo de la corriente alterna causada por la capacidad o la inductancia. {{< link id="G5A02" >}}
> - La letra X representa la reactancia {{< link id="G5A11" >}}
> - La reactancia se mide en ohmios (Ω) {{< link id="G5A09" >}}

Hay dos tipos, cada uno con su propio comportamiento:

##### Reactancia inductiva

> **Información clave:** 
> - La reactancia inductiva es la oposición al flujo de la corriente alterna en un inductor. {{< link id="G5A03" >}}
> - A medida que la frecuencia de la CA aplicada aumenta, la reactancia inductiva aumenta. {{< link id="G5A05" >}}

El campo magnético cambiante de un inductor produce un voltaje que se opone a los cambios de corriente. En un inductor ideal, la corriente va 90° atrasada con respecto al voltaje.

La reactancia de un inductor depende de la frecuencia. Piensa en el inductor como algo cada vez más “terco” ante los cambios en el flujo de corriente a medida que sube la frecuencia. Eso hace que los inductores sean útiles como choques de RF (“RF chokes”) que bloquean las frecuencias altas mientras dejan pasar la CC y las frecuencias bajas.

**Aplicación práctica:** Cuando ves un choque de RF en la línea de alimentación de una antena o una ferrita (“ferrite bead”) en el cable de una computadora, estás viendo la impedancia en acción: se opone a las corrientes de RF no deseadas y deja pasar las corrientes deseadas. Las ferritas pueden aportar tanto reactancia como pérdidas; el tema de los componentes de RF en el próximo capítulo explica cómo eso ayuda a suprimir la interferencia.

##### Reactancia capacitiva

> **Información clave:**
> - La reactancia capacitiva es la oposición al flujo de la corriente alterna en un condensador. {{< link id="G5A04" >}}
> - A medida que la frecuencia de la CA aplicada aumenta, la reactancia capacitiva disminuye. {{< link id="G5A06" >}}

Los condensadores se resisten a los cambios de voltaje almacenando energía en un campo eléctrico. En un condensador ideal, la corriente va 90° adelantada con respecto al voltaje.

![Tres gráficas muestran relaciones de fase. Una onda sinusoidal comienza en cero, llega a su pico positivo a los 90 grados, cruza el cero a los 180 grados, llega a su pico negativo a los 270 grados y completa un ciclo a los 360 grados. En la gráfica del inductor, la corriente llega a cada pico y a cada cruce por cero un cuarto de ciclo, o 90 grados, después que el voltaje: la corriente va atrasada. En la gráfica del condensador, la corriente llega a esos puntos un cuarto de ciclo antes que el voltaje: la corriente va adelantada. La línea continua representa el voltaje y la línea discontinua representa la corriente.](../../../images/s1-2-phase-and-reactance-es.svg)
{.img-centered .img-xlarge .img-mobile-full caption="En un inductor ideal, la corriente va atrasada con respecto al voltaje por un cuarto de ciclo (90 grados). En un condensador ideal, va adelantada por la misma cantidad."}

La reactancia de un condensador también depende de la frecuencia, pero al revés que en los inductores. Los condensadores se vuelven más “dispuestos” a dejar pasar la corriente a medida que sube la frecuencia. Eso los hace excelentes como condensadores de derivación (“bypass”), que ofrecen un camino fácil a las señales de RF mientras bloquean la CC.

#### Impedancia: el panorama completo

Los circuitos de radio del mundo real generalmente contienen tanto resistencia como reactancia. A su efecto combinado lo llamamos impedancia.

¿Recuerdas la ley de Ohm de tus estudios para la licencia Technician? En los circuitos de CC (“DC”), la resistencia es igual al voltaje dividido entre la corriente: $R = \frac{E}{I}$. Esta relación fundamental no cambia en los circuitos de CA; solo tenemos que tomar en cuenta los desfases que causa la reactancia.

> **Información clave:** La impedancia es el cociente entre voltaje y corriente en un circuito de CA. {{< link id="G5A08" >}}

En un circuito de CA, el cociente entre el voltaje y la corriente da la impedancia, $Z = \frac{E}{I}$. La impedancia (Z) representa la oposición total al flujo de corriente, y la seguimos midiendo en ohmios (Ω), igual que la resistencia. La diferencia clave es que la impedancia incluye tanto la magnitud como las relaciones de fase.

Podemos combinar matemáticamente la resistencia y la reactancia para hallar la impedancia, pero no se suman como números ordinarios. Un analizador de antenas puede mostrar la resistencia y la reactancia por separado, o la magnitud de la impedancia, es decir, el tamaño de la oposición total.

**Por qué importa la impedancia:** La impedancia es crucial porque determina con qué eficiencia se transfiere la potencia entre componentes. El acoplamiento toma en cuenta tanto la resistencia como la reactancia, un principio central en los sistemas de antena, las líneas de alimentación y el diseño de amplificadores. Más adelante en este capítulo examinaremos las condiciones de acoplamiento y el requisito usual de 50 ohmios de los equipos.

#### Admitancia: la perspectiva inversa

Hay un atajo práctico para los componentes en paralelo.

> **Información clave:** La admitancia es el inverso de la impedancia. {{< link id="G5A07" >}}

La impedancia nos dice cuánto se opone un circuito a la CA a una frecuencia dada. La admitancia (Y), su inverso, nos dice con qué facilidad fluye esa corriente. Mientras más alta la impedancia, más baja la admitancia.

$$Y = \frac{1}{Z}$$

La admitancia se mide en siemens (S). En paralelo, las admitancias se suman.

#### Introducción a la resonancia: un caso especial

Los comportamientos opuestos de los inductores y los condensadores crean una situación fascinante cuando los combinas en un circuito:

> **Información clave:** 
> - En un circuito LC en serie en resonancia, la impedancia es muy baja {{< link id="G5A01" >}}
> - En resonancia, la reactancia inductiva y la reactancia capacitiva son iguales y se cancelan entre sí {{< link id="G5A12" >}}

Como la reactancia inductiva aumenta con la frecuencia mientras que la reactancia capacitiva disminuye, un circuito LC ideal sencillo tiene una frecuencia en la que ambas son iguales: la frecuencia de resonancia.

En la próxima sección exploraremos lo que ocurre en resonancia. La resonancia es la base de los filtros que seleccionan las frecuencias deseadas, de los osciladores que generan señales, de las antenas sintonizadas para bandas específicas y de las redes de acoplamiento de impedancias.

#### Para entender tu equipo

Una antena también tiene resistencia y reactancia. Su impedancia puede cambiar con la frecuencia, lo que cambia la ROE (“SWR”) aunque la antena no se haya movido. Los núcleos de ferrita reducen la interferencia porque su impedancia puede incluir tanto reactancia como pérdidas. Los condensadores de derivación limpian las fuentes de poder (“power supplies”) al ofrecerle una reactancia capacitiva baja al ruido.
