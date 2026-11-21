---
chapter: "1"
section: "1.5"
questions: ["G5B04", "G5B05", "G5B03", "G5B07", "G5B09", "G5B08", "G5B12", "G5B11", "G5B13", "G5B06", "G5B14", "G5B01", "G5B10", "G9C04"]
status: publish1
---

### Sección 1.5: Potencia y mediciones

Ya exploramos cómo el acoplamiento de impedancias ayuda a transferir potencia entre componentes; ahora necesitamos entender cómo medir y cuantificar esa potencia.

#### Fundamentos de potencia

En su nivel más básico, la potencia eléctrica es la rapidez con la que se transfiere energía en un circuito:

$P = I \times E$

Donde:
- $P$ es la potencia en vatios (W)
- $I$ es la corriente en amperios (A)
- $E$ es el voltaje (fuerza **e**lectromotriz) en voltios (V)

Si sustituimos $I$ en $P = I \times E$ por $E/R$ de la ley de Ohm, obtenemos $P = E^2/R$. Si en cambio sustituimos $E$ por $I \times R$, obtenemos $P = I^2 \times R$. Eso nos da tres formas equivalentes:

$$\begin{align*}
P &= I \times E\\[1.25em]
P &= \frac{E^2}{R}\\[1.25em]
P &= I^2 \times R
\end{align*}$$

Estas ecuaciones nos permiten calcular la potencia en una carga resistiva cuando conocemos al menos dos de estos valores: voltaje, corriente o resistencia. En los circuitos de AC (en el examen: CA) que contienen reactancia también hay que prestar atención a la relación de fase entre el voltaje y la corriente.

Por ejemplo:
- Con 12 voltios y 0.2 amperios: {{< link id="G5B04" >}} $P = I \times E = 0.2A \times 12V = 2.4W$
- Con 7 miliamperios a través de 1,250 ohmios: {{< link id="G5B05" >}} $P = I^2 \times R = (0.007A)^2 \times 1250\Omega \approx 0.061W = 61mW$

Si aplicamos 400 V de DC (en el examen: CC) a una carga de 800 ohmios, podemos calcular la potencia: {{< link id="G5B03" >}}

$$\begin{align*}
I &= \frac{E}{R} = \frac{400V}{800\Omega} = 0.5A \\[1.25em]
P &= I \times E = 0.5A \times 400V = 200W
\end{align*}$$

#### Potencia de AC y mediciones RMS

Con la corriente alterna, el voltaje y la corriente cambian constantemente. En una onda sinusoidal centrada en cero, las mitades positiva y negativa se cancelan cuando promediamos su voltaje. Si el voltaje promedio es cero, ¿cómo calculamos la potencia que se entrega a un resistor?

Podemos usar las fórmulas de potencia que ya conocemos para resistores si usamos el valor de voltaje o de corriente RMS (valor cuadrático medio, del inglés *root mean square*).

> **Información clave:** El valor RMS de una señal de CA produce la misma disipación de potencia en una resistencia que un voltaje de CC del mismo valor. {{< link id="G5B07" >}}

¿Por qué usar RMS en vez de promediar los valores absolutos, es decir, las lecturas de voltaje sin su signo negativo? Por la forma en que funciona la potencia en los circuitos resistivos. La potencia es proporcional al cuadrado del voltaje ($P = \frac{E^2}{R}$), no al voltaje directamente. El efecto de calentamiento en un resistor, que es lo que realmente importa en los cálculos de potencia, depende de esta relación al cuadrado.

Si usáramos el promedio de los valores absolutos, nuestros cálculos de potencia serían incorrectos. **Aunque no hace falta para el examen**, es útil saber que el RMS toma en cuenta esta relación al cuadrado entre el voltaje y la potencia así:
1. Se eleva al cuadrado cada valor instantáneo (la “S” de *Square*, cuadrado, en RMS)
2. Se halla el promedio (*Mean*, la “M”) de esos valores al cuadrado
3. Se saca la raíz cuadrada (*Root*, la “R”) de ese promedio

Para una onda sinusoidal, esto resulta en:

$E_{RMS} = E_{pico} \cdot \frac{1}{\sqrt{2}} \approx 0.707 \cdot E_{pico}$

En un resistor, usar el voltaje RMS en $P = E^2/R$ da la potencia promedio que se disipa como calor. Cuando oyes que la electricidad de la casa es de 120 voltios, ese es el valor RMS, no el pico de aproximadamente 170 voltios de su onda sinusoidal.

Por ejemplo:

- Si tienes 17 voltios pico de AC, el voltaje RMS es: {{< link id="G5B09" >}} $E_{RMS} = \frac{17V}{1.414} \approx 12V$
- Si tienes 120 voltios RMS de AC, el voltaje pico a pico es: {{< link id="G5B08" >}} $E_{p-p} = 120V \times 2.828 = 339.4V$

También podemos calcular el voltaje RMS a partir de mediciones de potencia:
- Con una carga de 50 ohmios que disipa 1200 vatios: {{< link id="G5B12" >}} $E_{RMS} = \sqrt{P \times R} = \sqrt{1200W \times 50\Omega} = \sqrt{60000} \approx 245V$

La siguiente tabla muestra las relaciones entre las mediciones de voltaje para una **onda sinusoidal**:

| Medida        | Relación con el RMS |
|:-------------:|:--------------------:|
| RMS           | $E_{RMS}$  (referencia) |
| Pico          | $$\begin{align*} E_{pico} &= E_{RMS} \times \sqrt{2} \\ &\approx E_{RMS} \times 1.414 \end{align*}$$ |
| Pico a pico  | $$\begin{align*} E_{p-p} &= 2 \times E_{pico} \\ &= 2 \times E_{RMS} \times \sqrt{2} \\ &\approx E_{RMS} \times 2.828 \end{align*}$$ |

![La gráfica de arriba muestra un voltaje de onda sinusoidal que cruza el cero entre los picos positivo y negativo. El voltaje pico se mide desde cero hasta una cresta; el voltaje pico a pico abarca toda la distancia desde el pico negativo hasta el pico positivo, el doble del voltaje pico. El nivel RMS es aproximadamente 0.707 veces el voltaje pico. La gráfica de abajo muestra muchos ciclos rápidos de radiofrecuencia dentro de una envolvente que cambia más lentamente. En la cresta de la envolvente, los ciclos de RF tienen su mayor amplitud. La potencia de pico de la envolvente usa la potencia promedio durante un ciclo de RF en esa cresta.](../../../images/s1-5-power-waveforms-es.svg)
{.img-centered .mw-70 .img-mobile-full caption="El pico, el pico a pico y el RMS describen el voltaje de una onda sinusoidal. La PEP usa la potencia promedio de un ciclo de RF en la cresta de la envolvente de modulación, que cambia más lentamente."}

#### Mediciones de potencia de RF: la PEP

Cuando transmites voz u otras señales complejas, la potencia de RF puede variar de un momento a otro, según lo que envíes. Necesitamos una medida consistente. La potencia de pico de la envolvente (PEP, “peak envelope power”) nos da ese estándar, y nos ayuda a cumplir con las reglas y a evitar dañar el equipo.

La PEP es la potencia promedio durante un ciclo de RF en la cresta de la envolvente de modulación. La envolvente sigue los cambios más lentos en la amplitud de la señal de RF, como los picos del habla. La PEP describe esos picos de la envolvente, no la potencia instantánea más alta dentro de un solo ciclo de RF. Esa distinción nos permite comparar señales cambiantes con una medida de potencia consistente.

> **Información clave:** Para una portadora (“carrier”) no modulada, la relación entre la PEP y la potencia media es 1.00, lo que significa que la PEP y la potencia media son iguales. {{< link id="G5B11" >}}

Para una *portadora no modulada*, como una señal de CW con el manipulador oprimido, *la PEP es igual a la potencia promedio*, porque cada ciclo de RF tiene la misma potencia promedio. {{< link id="G5B13" >}} Con voz en SSB, la potencia de salida llega a sus picos en las sílabas más fuertes. Estos picos momentáneos pueden ser varias veces más altos que el nivel de potencia promedio.

Para una señal de RF sinusoidal a través de una carga resistiva, usar el voltaje de RF pico en la cresta de la envolvente da:

$$PEP = \frac{E_{pico}^2}{2R}$$

Cuando trabajas con mediciones de voltaje pico a pico, esto se convierte en:

$$PEP = \frac{(\frac{E_{p-p}}{2})^2}{2R} = \frac{E_{p-p}^2}{8R}$$

Por ejemplo:
- Con 200 voltios pico a pico a través de 50 ohmios: {{< link id="G5B06" >}} $PEP = \frac{(200V)^2}{8 \times 50\Omega} = \frac{40000}{400} = 100W$
- Con 500 voltios pico a pico a través de 50 ohmios: {{< link id="G5B14" >}} $PEP = \frac{(500V)^2}{8 \times 50\Omega} = \frac{250000}{400} = 625W$

#### Mediciones logarítmicas: los decibeles

En la ciencia de la radio se usan mucho los decibeles (dB) porque simplifican la forma de expresar cambios grandes de potencia. En vez de decir que una señal tiene “100 veces la potencia”, podemos decir que es “20 dB más fuerte”. Esto facilita los cálculos y nos permite sumar ganancias y pérdidas en vez de multiplicar y dividir.

> **Información clave:**
> - Un cambio de aproximadamente 3 dB representa un factor de aumento o disminución de potencia de dos: un aumento de 3 dB duplica la potencia y una disminución de 3 dB la reduce a la mitad. {{< link id="G5B01" >}}
> - Una pérdida de 1 dB equivale a una pérdida de potencia de aproximadamente 20.6 por ciento. {{< link id="G5B10" >}}

Los valores positivos de dB representan aumentos de potencia, mientras que los valores negativos representan disminuciones. Estas son algunas relaciones de potencia aproximadas que vale la pena recordar:

| dB | Relación de potencia | Descripción |
|:--:|:-----------:|:-----------:|
| 1 dB | 1.26 | 26% de aumento |
| 2 dB | 1.58 | 58% de aumento |
| 3 dB | 2    | 2x la potencia |
| -3 dB | 0.5 | $\frac{1}{2}$ de la potencia |
| 6 dB | 4    | 4x la potencia |
| 9 dB | 8    | 8x la potencia |
| 10 dB | 10  | 10x la potencia |
| 20 dB | 100 | 100x la potencia |
| 30 dB | 1000 | 1000x la potencia |

**Nota:** Para una disminución de potencia, toma el recíproco de la relación correspondiente al valor **positivo de dB**. Para una pérdida de 3 dB, comienza con la relación de +3 dB, que es 2: queda la mitad de la potencia. Si esa relación de dB positivos es $r$, la fracción que se pierde es $1-1/r$; multiplícala por 100 para expresar la pérdida como porcentaje. Por ejemplo:
* -3 dB: $(1 - \frac{1}{2}) = (1 - 0.5) = 0.5 = 50\%$
* -1 dB: $(1 - \frac{1}{1.26}) \approx (1 - 0.794) \approx 0.206 = 20.6\%$

#### Los decibeles en aplicaciones de radio

La flexibilidad del decibel lo hace ideal para varias mediciones especializadas de radio:

##### Mediciones de ganancia de antena
> **Información clave:** La ganancia de una antena expresada en dBi es 2.15 dB superior a la misma ganancia expresada en dBd. {{< link id="G9C04" >}}

Dos puntos de referencia comunes para la ganancia de antena son:
- **dBi**: Ganancia comparada con un radiador isotrópico, una fuente ideal que irradia por igual en todas las direcciones
- **dBd**: Ganancia comparada con un dipolo de media onda en el espacio libre

Ese dipolo de referencia tiene una ganancia de aproximadamente 2.15 dBi. Por lo tanto, podemos expresar una ganancia de 6 dBd de una antena como 8.15 dBi. La antena no ha cambiado; solo cambió la referencia.

##### Cómo contar las pérdidas

Los decibeles también describen la potencia que no llega a su destino. Supón que tu transmisor entrega 100 vatios y la línea de alimentación pierde 3 dB antes de la antena. Aproximadamente la mitad de la potencia, o 50 vatios, llega a la antena. Si otro componente introduce otra pérdida de 3 dB, quedan aproximadamente 25 vatios. Las pérdidas suman 6 dB, mientras que la potencia se reduce a la mitad dos veces.

Con esas dos pérdidas, aproximadamente 25 de los 100 vatios originales llegan a la antena. La [Sección 4.1]({{% pageref "4.1" %}}) aplica esta contabilidad a líneas de alimentación reales y a sus especificaciones de pérdidas. Por ahora, la herramienta útil es la relación entre un cambio en dB y la relación de potencia correspondiente.

#### Preguntas del examen

En tu examen puede aparecer como máximo una de las preguntas de esta tabla.

| **Pregunta**                                             | **Ecuación**                    | **Respuesta** |
|----------------------------------------------------------|--------------------------------|------------|
| **G5B01**: Cambio en dB para duplicar o reducir a la mitad la potencia      | $10 \log_{10}(2) \approx 3$ dB | 3 dB |
| **G5B03**: Potencia con 400 V DC y 800 ohmios              | $P = \frac{E^2}{R}$           | $P = 200W$ |
| **G5B04**: Potencia con 12V y 0.2 amperios               | $P = I \times E$               | $P = 2.4W$ |
| **G5B05**: Potencia con 7mA y 1,250 ohmios                | $P = I^2 \times R$            | $P = 61mW$ |
| **G5B06**: PEP con 200V pico a pico a través de 50 ohmios    | $PEP = \frac{E_{p-p}^2}{8R}$  | $PEP = 100W$ |
| **G5B08**: Voltaje pico a pico a partir de 120V RMS           | $E_{p-p} = E_{RMS} \times 2.828$ | $E_{p-p} = 339.4V$ |
| **G5B09**: Voltaje RMS a partir de 17V pico                     | $E_{RMS} = \frac{E_{pico}}{1.414}$ | $E_{RMS} = 12V$ |
| **G5B10**: Pérdida de potencia por 1 dB                          | $1 - 10^{-0.1} \approx 0.206$ | 20.6% |
| **G5B11**: Relación entre PEP y potencia promedio para una portadora no modulada  | $\frac{PEP}{P_{prom}} = 1$ | 1.00 |
| **G5B12**: Voltaje RMS con 1200W a través de 50 ohmios        | $E_{RMS} = \sqrt{P \times R}$ | $E_{RMS} = 245V$ |
| **G5B13**: PEP de una portadora no modulada con 1060W de promedio | PEP = potencia promedio (para una portadora no modulada) | $PEP = 1060W$ |
| **G5B14**: PEP con 500V pico a pico a través de 50 ohmios    | $PEP = \frac{E_{p-p}^2}{8R}$  | $PEP = 625W$ |

Puedes aprender los métodos de cálculo o, por ahora, memorizar estas respuestas. Regresa a los ejemplos resueltos cuando necesites aplicar las matemáticas.

#### Lo que sigue

Estos principios servirán de base para evaluar el rendimiento del transmisor, entender la sensibilidad del receptor y optimizar los sistemas de antena a medida que avanzamos por el libro. En el próximo capítulo partiremos de este conocimiento para explorar los componentes que forman los circuitos de radioafición.
