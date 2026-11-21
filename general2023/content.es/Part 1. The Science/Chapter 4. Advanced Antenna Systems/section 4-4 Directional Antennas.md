---
chapter: "4"
section: "4.4"
questions: ["G9C02", "G9C03", "G9C11", "G9C12", "G9C05", "G9C01", "G9C08", "G9C07", "G9C10", "G9C09", "G9D05", "G9D06", "G9D07", "G9D10", "G9D09"]
status: publish1
---

### Sección 4.4: Antenas direccionales

Imagínate esto: estás tratando de trabajar una estación de DX rara en Japón desde tu estación en California. El “pile-up” está feroz: cientos de estaciones llamando a la vez. Entonces giras tu antena direccional (“beam”) hacia Japón, y la señal áspera se vuelve clara. Llamas de nuevo, y el operador te contesta enseguida con tu indicativo (“call sign”). Sigues usando 100 vatios, pero ahora tu antena dirige más de tu señal hacia Japón y también capta la respuesta con más fuerza. Esa es la magia de las antenas direccionales, y con privilegios de General que llegan a las nueve bandas de HF de radioaficionado, pueden ser una herramienta poderosa para lograr esos contactos soñados.

#### La antena Yagi: un haz de luz para tu señal

La antena Yagi convierte tu estación de una fogata en un faro. En la sección anterior vimos cómo un dipolo radia con más fuerza de costado a su alambre. Una Yagi concentra aún más esa energía en un haz. Esta concentración de potencia es lo que permite que estaciones modestas trabajen el mundo entero.

![Una Yagi de tres elementos tiene tres elementos paralelos montados de forma transversal sobre un “boom” que los sostiene. El elemento excitado está en el medio, con un punto de alimentación en su centro. El reflector que está detrás es más largo; el director que está delante es más corto. El haz delantero apunta a lo largo del “boom” hacia el director, perpendicular a los elementos. Los largos son ilustrativos, no medidas de construcción.](../../../images/s4-4-yagi-es.svg)
{.img-centered .mw-70 .img-mobile-full caption="Se muestran los largos relativos de los elementos; esto no es un plano de construcción."}

Una Yagi tiene elementos de aluminio montados en un soporte horizontal llamado **“boom”**. Usa tres tipos de elementos que trabajan juntos:

> **Información clave:**
> - La longitud aproximada del elemento excitado (“driven”) de una antena Yagi es de 1/2 longitud de onda. {{< link id="G9C02" >}}
> - En una Yagi de tres elementos, el reflector es más largo y el director, más corto que el elemento excitado. {{< link id="G9C03" >}}

**El elemento excitado** es el corazón de la antena: el único elemento conectado a tu coaxial. En muchos diseños, este elemento de *aproximadamente media longitud de onda* resuena cerca de tu frecuencia de operación, igual que un dipolo. Le añadimos elementos parásitos (que la línea de alimentación no alimenta directamente) que interactúan con el campo que radia el elemento excitado.

**El reflector** está detrás del elemento excitado y es *un poco más largo que el elemento excitado*. Cuando le llega la RF del elemento excitado, el reflector vuelve a radiar esa energía hacia el frente de la antena y refuerza la señal hacia adelante.

**Los directores** están delante del elemento excitado y son *un poco más cortos que el elemento excitado*. “Halan” la señal hacia adelante y concentran aún más la energía en la dirección deseada.

Esta relación entre los largos de los elementos ayuda a crear el diagrama direccional. Los elementos funcionan mediante corrientes inducidas. Sus campos se suman en la dirección hacia adelante y se cancelan en parte en las demás; los largos y la separación determinan las fases relativas.

#### Cómo acoplar la Yagi

El elemento excitado también necesita un buen acople con la línea de alimentación. Dos sistemas de acoplamiento comunes usan varillas o pedazos cortos de línea de transmisión en su punto de alimentación.

##### Acoplamiento beta (de horquilla)

> **Información clave:** Un acoplamiento beta (“beta match”) o de horquilla (“hairpin match”) es un tramo corto de línea de transmisión en cortocircuito situado en el punto de alimentación de una antena Yagi para proporcionar el ajuste de la impedancia. {{< link id="G9C11" >}}

El acoplamiento beta usa *una sección de línea de transmisión en cortocircuito* (la “horquilla”) colocada en paralelo con el punto de alimentación de un elemento de la antena. Con un elemento excitado acortado de forma adecuada, la reactancia inductiva de la horquilla trabaja junto con la reactancia capacitiva del elemento para transformar la impedancia del punto de alimentación.

Este sistema de acoplamiento es popular en las antenas Yagi porque:
* Es relativamente sencillo de construir
* Puedes ajustarlo cambiando el largo o la forma de la horquilla
* Da un buen acople en un ancho de banda razonable

##### Acoplamiento gamma

El acoplamiento gamma es otra opción común para las antenas direccionales:

> **Información clave:** Un acoplamiento gamma (“gamma match”) con una antena Yagi no requiere que el elemento excitado esté aislado del “boom”. {{< link id="G9C12" >}}

El acoplamiento gamma ofrece varias ventajas:
* Permite la conexión directa del “boom” al elemento excitado *sin aislamiento*
* Proporciona un acople de impedancias ajustable; aun así, un choque de modo común aparte puede ser útil
* Te permite ajustar el acople cambiando el largo de la varilla gamma y el ajuste del capacitor

![Dos esquemas de alimentación muestran maneras diferentes de acoplar el elemento excitado de una Yagi. El acoplamiento de horquilla, o beta, usa un elemento dividido en su centro. Los alambres de la línea de alimentación se conectan a las dos mitades, y un conductor corto en forma de U une la separación como un tramo en cortocircuito. El acoplamiento gamma usa un elemento excitado continuo sujeto en su centro al “boom”. Una varilla gamma corre junto a parte de ese elemento y se conecta a él lejos del centro. La alimentación por coaxial se conecta a la varilla a través de un capacitor en serie, y su otro conductor se conecta en el centro del elemento.](../../../images/s4-4-yagi-matching-basics-es.svg)
{.img-centered .mw-70 .img-mobile-full caption="Una horquilla une un punto de alimentación dividido. Un acoplamiento gamma puede usar un elemento excitado continuo sujeto al “boom”. Estas son vistas esquemáticas, no dibujos de construcción."}

#### Cómo construir mejores antenas direccionales: factores de rendimiento

Cuando estés listo para montar una antena direccional, entender qué hace que una Yagi rinda mejor que otra te ayuda a escoger bien. Cada decisión de diseño implica un balance entre la ganancia, el ancho de banda y el tamaño físico.

**Añadir más elementos** es la forma más obvia de mejorar una Yagi. Cada director adicional enfoca más tu señal y le saca *más ganancia* a la misma potencia de entrada.

> **Información clave:** Aumentar la longitud del “boom” y añadir directores a una antena Yagi aumenta principalmente su ganancia. {{< link id="G9C05" >}}

Añadir directores con los largos y la separación correctos puede estrechar aún más el haz. Por ejemplo, si un diseño tiene 3 dB más de ganancia que otro usando la misma referencia, ¡eso duplica su potencia efectiva en la dirección de la comparación! Verifica si la ganancia se expresa en dBi o en dBd, como explica la [Sección 1.5]({{% pageref "1.5" %}}).

**El diámetro de los elementos** afecta cómo rinde tu antena a lo largo de una banda. Las bandas de HF son anchas —la de 20 metros abarca 350 kHz— y quieres una buena SWR (en el examen: ROE) en todo el rango.

> **Información clave:** Usar elementos de mayor diámetro aumentaría el ancho de banda de una antena Yagi. {{< link id="G9C01" >}}

Los elementos más gruesos son como tuberías más anchas: toleran mejor los pequeños cambios de frecuencia. Por eso las Yagis comerciales suelen usar tubos de aluminio en lugar de elementos de alambre. Aquí, “toleran mejor” significa que la impedancia del punto de alimentación tiende a cambiar menos rápido con la frecuencia, así que la SWR se mantiene dentro de un límite útil en un rango más amplio.

#### Cómo entender las especificaciones de una antena

**El lóbulo principal** es donde tu antena concentra su potencia: la *dirección principal de radiación*.

> **Información clave:** El lóbulo principal (“main lobe”) de una antena direccional es la dirección de la intensidad de campo máxima radiada desde la antena. {{< link id="G9C08" >}}

El ancho de este lóbulo principal, llamado **ancho del haz (“beamwidth”)**, determina con cuánta precisión tienes que apuntar. Un haz agudo y estrecho requiere apuntar con exactitud, pero le da el máximo golpe a tu objetivo. Un haz más ancho perdona más, pero reparte tu potencia sobre un área mayor.

**La relación frente-espalda (“front-to-back”)** te dice qué tan bien tu antena ignora las señales que llegan por detrás.

> **Información clave:** La relación frente/espalda (“front-to-back ratio”) significa la potencia radiada en el lóbulo principal de radiación comparada con la de la dirección opuesta. {{< link id="G9C07" >}}

Imagínate que estás trabajando Europa desde la costa este mientras una estación fuerte en California está en la misma frecuencia. Una Yagi con una relación frente-espalda de 20 dB les da a dos señales que llegan con la misma intensidad una diferencia de potencia recibida de 100 a 1 entre el frente y la espalda. Las señales reales de California y de Europa también dependen de sus potencias y sus trayectos. ¡Es como tener un oído selectivo que se enfoca en la conversación que quieres!

#### Cómo optimizar tu antena direccional

Todo diseño de Yagi implica concesiones. ¿Quieres la máxima ganancia? Puede que sacrifiques ancho de banda. ¿Necesitas cubrir una banda completa con SWR baja? Puede que renuncies a algo de ganancia. Lo bonito es que puedes adaptar la antena a tu estilo de operación.

> **Información clave:** La ganancia hacia adelante (“forward gain”), la relación frente/espalda y el ancho de banda de la ROE de una antena Yagi se pueden optimizar ajustando la longitud física del “boom”, el número de elementos en el “boom” y la separación de cada elemento a lo largo del “boom”. {{< link id="G9C10" >}}

El modelado por computadora ha revolucionado el diseño de antenas. Las Yagis modernas se optimizan para metas específicas: los cazadores de DX podrían escoger la máxima ganancia hacia adelante, los que participan en concursos (“contests”) suelen preferir un ancho de banda amplio para cambiar de frecuencia rápido, y quienes luchan contra el ruido podrían optimizar la relación frente-espalda.

#### Apilamiento: cuando una antena no basta

Este es un truco interesante cuando quieres más ganancia de tu sistema de antenas: puedes combinar varias antenas usando un método llamado “apilamiento” (“stacking”). El principio es combinar los diagramas de las antenas con una separación y una fase relativa adecuadas; la potencia total del transmisor se reparte entre ellas.

¿El inconveniente? La separación y la fase de la alimentación tienen que corresponder al diseño; el ejemplo del examen en el espacio libre usa antenas en fase separadas por media longitud de onda. Si lo haces bien, ganas *3 dB*, como si duplicaras la potencia de tu transmisor. Si lo haces mal, las señales pueden cancelarse en parte, lo que reduce la ganancia o envía el haz en la dirección equivocada.

> **Información clave:**
> - En el espacio libre, la ganancia de dos antenas Yagi de 3 elementos polarizadas horizontalmente y separadas verticalmente por 1/2 longitud de onda es aproximadamente 3 dB más alta que la de una sola Yagi de 3 elementos. {{< link id="G9C09" >}}
> - Una ventaja de apilar en vertical antenas Yagi polarizadas horizontalmente es que estrecha el lóbulo principal en elevación. {{< link id="G9D05" >}}

La ganancia adicional también ayuda en recepción. Para imaginarte cómo un apilamiento vertical cambia el diagrama, piensa en estrechar de arriba a abajo el haz de un faro. El lóbulo principal cubre un rango menor de ángulos de elevación sobre el horizonte, mientras mantiene más o menos el mismo ancho alrededor del horizonte.

Eso no garantiza un ángulo de salida (“takeoff angle”) más bajo (la elevación del lóbulo principal): la altura de la antena, la separación, la fase de la alimentación y las reflexiones del suelo afectan hacia dónde apunta el lóbulo principal. La radiación de ángulo alto también puede ser útil para contactos regionales, como vimos con el NVIS en la sección anterior.

#### La log-periódica: una antena, muchas bandas

¿No sería bueno cubrir varias bandas de HF con una sola antena direccional? Un **arreglo de dipolos log-periódico (LPDA)** es una antena direccional hecha de una hilera de dipolos de largos que van cambiando progresivamente. Todos se conectan a un sistema de alimentación común.

> **Información clave:**
> - Una ventaja de una antena log-periódica es su ancho de banda amplio. {{< link id="G9D06" >}}
> - En una antena log-periódica, la longitud y el espaciamiento de los elementos varían logarítmicamente a lo largo del “boom”. {{< link id="G9D07" >}}

Mientras una Yagi monobanda está optimizada para una sola banda, una log-periódica cubre *un rango de frecuencias enorme*, a menudo de 14 a 30 MHz en una sola antena. El secreto está en su construcción particular. Imagínate una Yagi en la que cada elemento es más pequeño que el anterior *en una proporción constante*. Los elementos más largos resuenan en la frecuencia más baja, mientras que los elementos progresivamente más cortos se encargan de las frecuencias más altas. Al cambiar de banda, distintos grupos de elementos “se despiertan” y se activan.

A diferencia de los elementos parásitos de la Yagi, los elementos de un LPDA se conectan a una estructura de alimentación. Verifica el rango de frecuencias del modelo; un diseño de 14–30 MHz no cubre las nueve bandas de HF.

![Siete dipolos se vuelven más cortos y más cercanos entre sí, en una proporción constante, hacia un extremo del arreglo. Los elementos más largos sirven para las frecuencias más bajas; los más cortos, para las frecuencias más altas. Cada dipolo se conecta en su centro a un sistema de alimentación común de dos conductores. Las conexiones se alternan entre dipolos vecinos, lo que se muestra con líneas de alimentación cruzadas con espacios en los cruces para indicar que los alambres no se tocan. La alimentación externa entra por el extremo de los elementos cortos. Este esquema explica la disposición; no es un plano de construcción ni una gráfica del diagrama de radiación.](../../../images/s4-4-log-periodic.svg)
{.img-centered .mw-60 .img-mobile-full caption="Los elementos más largos, a la izquierda, sirven para las frecuencias más bajas; los más cortos, a la derecha, para las más altas. La alimentación común conecta todos los dipolos, alternando las conexiones entre vecinos, y entra por el extremo de los elementos cortos."}

¿La desventaja? Un LPDA puede dar menos ganancia que una Yagi monobanda de tamaño comparable; la diferencia depende de los diseños. Muchos operadores aceptan esa desventaja para poder cambiar de banda sin volver a sintonizar ni cambiar de antena.

#### Antenas especializadas para necesidades específicas

Además de las Yagis y las log-periódicas, hay dos antenas receptoras direccionales especializadas que resuelven retos particulares y que vale la pena conocer.

**Los lazos pequeños** (de menos de 1/10 de longitud de onda de circunferencia) se destacan en una cosa: nulos profundos para la radiogoniometría o el rechazo de interferencias. {{< link id="G9D10" >}}

> **Información clave:** Un lazo (“loop”) eléctricamente pequeño (circunferencia de menos de 1/10 de la longitud de onda) tiene nulos en su diagrama de radiación por los costados del lazo.

Gira el lazo hasta que una señal desaparezca, y sabrás que la fuente está *perpendicular al plano del lazo*. Hay dos direcciones de nulo opuestas, así que eso por sí solo no te dice de qué lado está la fuente.

![Un lazo eléctricamente pequeño tiene dos direcciones opuestas de respuesta mínima, llamadas nulos. Ambas están en ángulo recto con el plano que encierra el lazo y apuntan hacia afuera a través de sus dos caras, no a lo largo de su borde. Por eso, girar el lazo para minimizar una señal deja dos direcciones posibles hacia su fuente, una a través de cada cara.](../../../images/s4-4-loop-nulls-es.svg)
{.img-centered .mw-70 .img-mobile-full caption="Un lazo eléctricamente pequeño tiene nulos perpendiculares a su plano."}

¿El televisor de plasma del vecino está causando estragos en 40 metros? Orienta un lazo receptor pequeño para anularlo.

**La antena Beverage** es la antena receptora definitiva para DX en las bandas bajas: un sencillo alambre largo (de 500 a 1000 pies) montado bajo, con un resistor de terminación. {{< link id="G9D09" >}}

> **Información clave:** El uso principal de una antena Beverage es la recepción direccional para las bandas de MF y las bandas bajas de HF.

Una antena Beverage transmite de forma ineficiente, pero su directividad te puede ayudar a escuchar DX débil en 160 y 80 metros por encima del ruido que llega de otras direcciones. Las DXpediciones de primer nivel a menudo instalan varias antenas Beverage en direcciones diferentes para lograr la mejor recepción.

#### Cómo hacer que las antenas direccionales trabajen para ti

Antes de salir a comprar esa antena direccional soñada, hablemos de la realidad de montar una.

**El tamaño físico** se vuelve una consideración real en HF. Una Yagi de tres elementos de tamaño completo para 20 metros puede medir más de 35 pies de ancho, con un “boom” de decenas de pies de largo. Lleva un diseño parecido a 40 metros, ¡y esas dimensiones más o menos se duplican! Muchos radioaficionados comienzan con una antena direccional para 15 o 10 metros, donde las antenas son manejables, y van subiendo a antenas más grandes a medida que ganan experiencia.

**Los requisitos mecánicos** van más allá de la antena. Una antena direccional necesita:
- Una torre o un mástil lo bastante fuerte para soportar el peso
- Un rotor para apuntarla hacia donde quieres
- Vientos (“guy wires”) adecuados para aguantar la carga del viento
- Prácticas de instalación seguras: trabajar en altura es peligroso, y las líneas eléctricas son mortales

Muchos radioaficionados, con buen juicio, contratan a profesionales para el trabajo en la torre. No hay nada de vergonzoso en poner la seguridad por encima del ahorro.

**El factor vecino** es real. Algunas instalaciones de antenas tienen protecciones legales, pero las reglas locales y las restricciones privadas también importan (mira la [Sección 9.2]({{% pageref "9.2" %}})). Mantener buenas relaciones también importa. Muchos radioaficionados encuentran que explicar el papel de servicio público de la radioafición ayuda a ganar aceptación. Otros escogen opciones de menor impacto visual, como las “hex beam” o las tribandas compactas.

**La realidad del presupuesto** golpea fuerte cuando cotizas una estación direccional completa. Una tribanda modesta, una torre de 50 pies, un rotor y la instalación pueden pasar fácilmente de $5,000. Muchos DXistas exitosos comenzaron con antenas de alambre y fueron mejorando poco a poco. Algunos construyen sus propias Yagis con materiales de la ferretería y aprenden lecciones valiosas por el camino.

#### Tu camino al éxito con antenas direccionales

Algunos radioaficionados encuentran soluciones creativas: comenzar en pequeño con Yagis de VHF/UHF, probar operaciones portátiles con antenas direccionales livianas, construir arreglos de dirección fija sin rotores o compartir recursos mediante las estaciones de los clubes.

Llevarte el radio de viaje añade otro reto: acomodar una antena de HF eficaz en un vehículo o cargar una hasta un sitio temporero. En la próxima sección, veremos los diseños y los balances que hacen prácticas las antenas móviles y portátiles.
