---
chapter: "1"
section: "1.1"
questions: ["G5B02", "G5C03", "G5C04", "G5C13", "G5C08", "G5C09", "G5C12", "G5C14", "G5C11", "G5C10"]
status: publish1
---

### Sección 1.1: Circuitos en serie y en paralelo

¿Alguna vez usaste esas luces de Navidad de antes, en las que un solo bombillito fundido apagaba toda la tira? Ese es un ejemplo de un circuito en serie: componentes conectados uno tras otro en un solo camino. Ahora piensa en los receptáculos de tu casa: desconectas la lámpara y tu radio sigue sonando. Ese es un circuito en paralelo: cada aparato tiene su propio camino hacia la electricidad.

Los condensadores (capacitores) en paralelo se suman y dan más filtrado, pero los condensadores en serie en realidad disminuyen su valor total. Entender por qué los componentes se combinan de forma distinta en serie y en paralelo te ayuda a comprender los circuitos de toda tu estación, desde los filtros hasta las redes de acoplamiento de antena.

#### Cómo se comportan la corriente y el voltaje en circuitos en serie y en paralelo

![Dos circuitos con batería comparan las conexiones en serie y en paralelo. A la izquierda, la misma corriente total pasa por los resistores R1, R2 y R3 en un solo lazo. A la derecha, la corriente total de la batería se divide en tres ramas, una por cada resistor, y luego se vuelve a unir en el camino de regreso. Las tres corrientes de rama suman la corriente total, y cada rama en paralelo tiene aplicado el voltaje completo de la batería. Las flechas muestran la corriente convencional saliendo del terminal positivo de la batería. Las fórmulas muestran que las resistencias en serie se suman; para resistores en paralelo, se suman los recíprocos de las resistencias individuales y luego se toma el recíproco de esa suma.](../../../images/s1-1-parallel-series-es.svg)
{.img-full .img-centered caption="Diagramas de circuitos en serie y en paralelo"}

Podemos imaginar la electricidad como agua que fluye por tuberías. Veamos:

##### Circuitos en serie:

Imagina mangueras de jardín conectadas una tras otra. La misma agua fluye por cada tramo, igual que la misma corriente fluye por cada resistor en un circuito en serie. La presión (el voltaje) cae a través de las restricciones en el camino. En nuestro circuito, los resistores son esas restricciones. Consideramos que los cables y las conexiones tienen una resistencia despreciable, así que casi toda la caída de voltaje ocurre en los resistores.

* **Un solo camino:** Los componentes están conectados uno tras otro en un solo lazo; la corriente tiene que pasar por cada uno en orden.
* **La misma corriente en todas partes:** Como en nuestro ejemplo de la manguera, la misma corriente fluye por cada componente.
* **El voltaje se divide:** El voltaje total se reparte entre los componentes. Cada uno produce una caída de voltaje; todas las caídas suman el voltaje de la fuente.
* **Ley de Ohm:** Como la corriente es constante, la caída de voltaje depende de la resistencia: $E = I \times R$. Mayor resistencia significa mayor caída de voltaje.
* **Modos de falla:** Un componente abierto, como un bombillo fundido, interrumpe el camino y detiene el flujo de corriente. Un corto le pasa por el lado a la resistencia normal de un componente; con el mismo voltaje de la fuente, fluye más corriente por los resistores que quedan.

##### Circuitos en paralelo:

Un circuito en paralelo se parece más a la plomería de tu casa, donde la línea principal se ramifica hacia los distintos cuartos. Cada rama recibe la presión completa de la casa (el mismo voltaje), pero a cada parte de la casa solo llega una parte de la corriente (la corriente se divide). Cierras una llave y las demás siguen funcionando.


* **Varios caminos:** Los componentes están conectados lado a lado; la corriente puede fluir por cualquier rama.
* **El mismo voltaje en todas partes:** Como en la plomería de la casa, cada rama recibe el voltaje completo de la fuente.
* **La corriente se divide:** La corriente total se reparte entre las ramas según su resistencia. Las corrientes de las ramas suman la corriente total.

> **Información clave:** En un circuito de resistencias en paralelo, la corriente total es igual a la suma de las corrientes a través de cada rama. {{< link id="G5B02" >}}

* **Ley de Ohm:** Como el voltaje es constante, la corriente por cada rama depende de su resistencia: $I = \frac{E}{R}$. Menor resistencia significa más corriente.
* **Funcionamiento independiente:** Si una rama se abre, la corriente todavía puede fluir por las demás, igual que desconectar una lámpara no afecta tus otros receptáculos. Una rama en corto es otra cosa: puede sobrecargar la fuente compartida o disparar su protección.

#### Cómo se combinan los distintos componentes

Ahora que entendemos cómo se comportan la corriente y el voltaje, veamos cómo se combinan los componentes. Lo veremos con más detalle más abajo, pero esta es la versión corta:

{{< captioned caption="Resumen de las ecuaciones de los circuitos en serie y en paralelo. En tu examen puede aparecer como máximo una pregunta sobre estas combinaciones." >}}
| Componente | Conexión en serie | Conexión en paralelo |
|-----------|------------------|---------------------|
| Resistores | Suma directa: <br />$$R_{total} = R_1 + R_2 + R_3 + \ldots$$ | Método recíproco:<br /> $$\frac{1}{R_{total}} = \frac{1}{R_1} + \frac{1}{R_2} + \frac{1}{R_3} + \ldots$$|
| Condensadores | Método recíproco: <br />$$\frac{1}{C_{total}} = \frac{1}{C_1} + \frac{1}{C_2} + \frac{1}{C_3} + \ldots$$| Suma directa: <br />$$C_{total} = C_1 + C_2 + C_3 + \ldots$$ |
| Inductores | Suma directa: <br />$$L_{total} = L_1 + L_2 + L_3 + \ldots$$ | Método recíproco:<br /> $$\frac{1}{L_{total}} = \frac{1}{L_1} + \frac{1}{L_2} + \frac{1}{L_3} + \ldots$$|
{{< /captioned >}}

**Truco para recordar:** Los resistores y los inductores siguen las mismas reglas (se suman en serie, recíproco en paralelo). Los condensadores invierten el patrón: se suman en paralelo porque placas en paralelo significan más área para almacenar carga. Ahora exploremos cada tipo con ejemplos prácticos.

#### Combinaciones de resistores

Cuando los resistores están en serie, sus valores se suman. Cuando los resistores están en paralelo, la resistencia total siempre es menor que la del resistor más pequeño del grupo.

##### **Resistores en paralelo (método recíproco):**
Cada resistor en paralelo añade un camino para la corriente. Con el mismo voltaje fluye más corriente total, lo que significa menos resistencia total. Para usar la regla del recíproco, divide 1 entre cada resistencia, suma esos resultados y luego divide 1 entre esa suma.

Veamos algunos problemas que te podrías encontrar en el examen:

¿Cuál es la resistencia total de un resistor de 10 ohmios, uno de 20 ohmios y uno de 50 ohmios conectados en paralelo? {{< link id="G5C03" >}}

$$\begin{align*}
\frac{1}{R_{\text{total}}} &= \frac{1}{10} + \frac{1}{20} + \frac{1}{50} \\[1.25em]
&= 0.10 + 0.05 + 0.02 \\[1.25em]
&= 0.17 \\[1.25em]
R_{\text{total}} &= \frac{1}{0.17} \approx 5.9 \text{ ohmios}
\end{align*}$$

¿Te fijaste en que 5.9 Ω es menos que nuestro resistor más pequeño (10 Ω)? Esto SIEMPRE se cumple con resistores en paralelo, ¡y es una excelente forma de verificar tu trabajo!

Para solo dos resistores, hay un atajo:

$$R_{\text{total}} = \frac{R_1 \cdot R_2}{R_1 + R_2}$$

¿Cuál es la resistencia total aproximada de un resistor de 100 ohmios y uno de 200 ohmios en paralelo? {{< link id="G5C04" >}}

$$\begin{align*}
R_{\text{total}} &= \frac{R_1 \cdot R_2}{R_1 + R_2} \\[1.25em]
&= \frac{100 \cdot 200}{100 + 200} \\[1.25em]
&= \frac{20{,}000}{300} \\[1.25em]
&\approx 66.7 \text{ ohmios} \approx 67 \text{ ohmios}
\end{align*}$$

#### Combinaciones de condensadores

Recuerda que un condensador no es más que dos conductores (normalmente placas de metal) separados por un aislante (el dieléctrico). La capacitancia (en el examen: *capacidad*) mide cuánta carga almacena un condensador por cada voltio. Depende del área de las placas: placas más grandes pueden almacenar más carga. Cuando conectas condensadores en paralelo, en esencia estás combinando el área de sus placas en un solo condensador más grande. En serie, cada condensador almacena la misma cantidad de carga, pero sus caídas de voltaje se suman. Almacenar esa carga requiere más voltaje total, así que la capacitancia combinada es menor. Por eso los condensadores se suman en paralelo, mientras que los resistores se suman en serie.

> **Información clave:** Para aumentar la capacidad total de un circuito, añade un condensador en paralelo. {{< link id="G5C13" >}}

¿Cuál es la capacidad equivalente de dos condensadores de 5.0 nanofaradios y un condensador de 750 picofaradios conectados en paralelo? {{< link id="G5C08" >}}

Como los condensadores en paralelo se suman directamente, solo tenemos que convertirlos a la misma unidad (750 pF = 0.75 nF) y sumar:

$$\begin{align*}
C_{\text{total}} &= 5.0 \text{ nF} + 5.0 \text{ nF} + 0.75 \text{ nF} \\[1.25em]
&= 10.75 \text{ nF}
\end{align*}$$

¿Cuál es la capacidad de tres condensadores de 100 microfaradios conectados en serie? {{< link id="G5C09" >}}

$$\begin{align*}
\frac{1}{C_{\text{total}}} &= \frac{1}{100} + \frac{1}{100} + \frac{1}{100} \\[1.25em]
&= \frac{3}{100} \\[1.25em]
C_{\text{total}} &= \frac{100}{3}\\[1.25em]
&\approx 33.33 \,\mu\mathrm{F}
\end{align*}$$

Para dos condensadores en serie, podemos usar el mismo atajo que para dos resistores en paralelo. Multiplica sus valores y luego divide entre su suma:

$$C_{\text{total}} = \frac{C_1 \cdot C_2}{C_1 + C_2}$$

El resultado es menor que la capacitancia individual más pequeña: otra forma útil de verificar tu trabajo.

¿Cuál es la capacidad de un condensador de 20 microfaradios conectado en serie con un condensador de 50 microfaradios? {{< link id="G5C12" >}}

$$\begin{align*}
C_{\text{total}} &= \frac{C_1 \cdot C_2}{C_1 + C_2} \\[1.25em]
&= \frac{20 \cdot 50}{20 + 50} \\[1.25em]
&= \frac{1000}{70} \\[1.25em]
&\approx 14.3 \,\mu\mathrm{F}
\end{align*}$$

#### Combinaciones de inductores

Los inductores almacenan energía en campos magnéticos. Si las bobinas están lo bastante separadas para que sus campos no interactúen, sus valores se suman en serie y siguen la regla del recíproco en paralelo, igual que los resistores. Las bobinas acopladas, como en un transformador, se comportan de otra manera.

> **Información clave:** Para aumentar la inductancia total de un circuito, añade un inductor en serie. {{< link id="G5C14" >}}

¿Cuál es la inductancia de un circuito con un inductor de 20 mH conectado en serie con un inductor de 50 mH? {{< link id="G5C11" >}}

$$\begin{align*}
L_{\text{total}} &= 20 \text{ mH} + 50 \text{ mH} \\
&= 70 \text{ mH}
\end{align*}$$

¿Cuál es la inductancia de tres inductores de 10 mH conectados en paralelo? {{< link id="G5C10" >}}

$$\begin{align*}
\frac{1}{L_{\text{total}}} &= \frac{1}{10} + \frac{1}{10} + \frac{1}{10} \\[1.25em]
&= \frac{3}{10} \\[1.25em]
L_{\text{total}} &= \frac{10}{3} \approx 3.33 \text{ mH} \approx 3.3 \text{ mH}
\end{align*}$$

#### Aplicaciones reales en la radioafición

Estos cálculos no son solo para el examen: son herramientas que te ayudan a entender lo que está haciendo tu equipo. Aquí tienes algunos ejemplos de dónde verás estos principios en acción:

1. **Circuitos resonantes**: Ajustar un condensador variable conectado en paralelo con un inductor cambia la frecuencia de resonancia del circuito.
2. **Acoplamiento de impedancias**: Los sintonizadores de antena (“tuners”) pueden combinar inductores y condensadores en arreglos en serie y en paralelo para presentarle al transmisor una carga de 50Ω
3. **Filtrado**: Un diseño de filtro pasa-bajos usa inductores en línea con la señal para oponerse a las frecuencias más altas, y condensadores desde la línea de señal a tierra para desviarlas
4. **Distribución de potencia**: Con cargas resistivas de CC (“DC”), la misma corriente fluye por cada resistor en serie ($P = I^2R$), mientras que cada resistor en paralelo tiene el mismo voltaje aplicado ($P = E^2/R$)

#### Tu base está lista

Puedes predecir cómo se divide la corriente en las ramas en paralelo y cómo se divide el voltaje entre los componentes en serie. Sabes por qué los resistores en paralelo siempre te dan menos resistencia que la del más pequeño del grupo.

Pero aquí viene la sorpresa: aunque la capacitancia y la inductancia no cambien, su oposición a la corriente cambia con la frecuencia de la CA (“AC”). Este tipo especial de oposición abre nuevas posibilidades para filtrar, sintonizar y acoplar.
