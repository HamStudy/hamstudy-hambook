---
chapter: "6"
section: "6.1"
questions: ["G0B06", "G0B02", "G0B03", "G0B01", "G0B05", "G0B12"]
status: publish1
---

### Sección 6.1: Energía de AC y protección

Los cuartos de radio (“shacks”) vienen en todas las formas y tamaños: desde una esquina de la mesa de la cocina hasta un cuarto dedicado lleno de equipos. Cada vez que cambias la distribución eléctrica de tu estación, estás tomando decisiones que afectan la seguridad. Eso incluye desde añadir una simple regleta (“power strip”) para cargar tu radio portátil hasta instalar un circuito dedicado de 240 voltios para un amplificador.

#### La base: entender la electricidad de tu casa

Antes de pensar en lo que necesita tu estación, ayuda entender lo que ya tienes disponible en tu casa. El servicio residencial típico en EE. UU. es de **fase dividida (“split-phase”) de 120/240 V**: la compañía de electricidad entrega 240 voltios con una conexión de neutro a mitad del embobinado del transformador. El voltaje es de 120 voltios entre cualquiera de los dos cables vivos (en el examen: activos) y el neutro, y de 240 voltios entre los dos cables vivos. Esto te da acceso a ambos voltajes en toda la casa:

- **Circuitos de 120 voltios**: los receptáculos estándar que alimentan la mayoría de los aparatos del hogar: lámparas, televisores, computadoras, enseres de cocina, cargadores de celular.
- **Circuitos de 240 voltios**: enseres de alta potencia como secadoras eléctricas, hornos/estufas, aire acondicionado central, calentadores de agua y cargadores de vehículos eléctricos.
- **Circuitos de 120/240 voltios**: aparatos que necesitan ambos voltajes, como una secadora que usa 240 V para el elemento calefactor pero 120 V para el motor y el temporizador, o una estufa que calienta a 240 V pero alimenta su reloj y sus luces a 120 V.

La mayoría de las estaciones de radioaficionado funcionan sin problema en receptáculos estándar de 120 voltios. Un transceptor de HF típico de 100 vatios consume alrededor de 20-25 amperios a 13.8 voltios de DC, lo que se traduce en solo unos pocos amperios del receptáculo de 120 voltios a través de su fuente de poder (“power supply”; en el examen: fuente de alimentación). Revisa la especificación de entrada de AC (en el examen: CA) de la fuente para conocer el consumo real. Añade una computadora, un monitor y algunos accesorios, y todavía podrías estar muy por debajo de lo que aguanta un solo circuito de 15 o 20 amperios, pero cuenta también las otras cargas que comparten ese circuito.

Dicho esto, hay razones por las que con el tiempo podrías querer ampliar: añadir un amplificador que requiere 240 voltios, o simplemente querer un circuito dedicado para que el microondas no le cause fallos momentáneos a tu radio. La clave es ajustar el sistema eléctrico de tu estación a lo que de verdad necesitas.

#### Los cables dentro de tus paredes

Antes de hablar de la protección de circuitos, ayuda entender lo que realmente hay dentro de ese cable eléctrico. Un circuito estándar de 120 voltios tiene tres conductores. Estos son los colores habituales, pero el color por sí solo nunca prueba que un cable sea seguro:

- **Vivo (negro)**: conecta el breaker (en el examen: disyuntor) con la carga y tiene voltaje siempre que el circuito esté energizado.
- **Neutro (blanco)**: completa el circuito de regreso al panel. Transporta corriente y normalmente está cerca del potencial de tierra, pero no es seguro tocarlo solo porque sea el neutro.
- **Tierra (verde o cobre desnudo)**: un camino de seguridad que no transporta corriente durante la operación normal, pero que ofrece un camino para que la corriente de falla regrese a la fuente y así el fusible o el breaker pueda desconectar la energía.

Un circuito de 120/240 voltios de cuatro cables tiene dos cables vivos (normalmente negro y rojo) en lugar de uno, además del neutro y la tierra. Una carga que solo necesita 240 voltios puede usar dos vivos y la tierra, sin neutro. Entender qué hace cada cable importa cuando hablemos de dónde poner los fusibles y por qué.

#### El Código Eléctrico Nacional

Las normas para un cableado residencial seguro no son arbitrarias: vienen del Código Eléctrico Nacional (NEC), que recoge décadas de lecciones aprendidas a la mala sobre lo que causa incendios y electrocuciones. El NEC cubre todo, desde el calibre de los cables hasta la ubicación de los receptáculos, y también aplica a tu estación de radioaficionado.

> **Información clave:** El Código Eléctrico Nacional cubre la seguridad eléctrica de la estación. {{< link id="G0B06" >}}

Las reglas locales pueden adoptar una edición particular del NEC con enmiendas, así que sigue las reglas de tu área. Si vas a añadir circuitos o hacer cambios importantes, trabaja con un electricista calificado para que el trabajo quede bien hecho.

#### Protección de circuitos y calibre de los cables

La corriente que fluye por un cable de calibre insuficiente genera calor, posiblemente suficiente para derretir el aislamiento e iniciar un incendio.

Podemos aprovechar esta propiedad haciendo pasar la corriente por un alambre pequeño, escogido con cuidado para que se queme y se rompa si la corriente sobrepasa un nivel seguro. ¡Eso es un fusible! Los breakers logran la misma protección usando un mecanismo electromagnético o térmico que dispara un interruptor; tienen la ventaja de que se pueden reutilizar: solo hay que restablecerlos después de arreglar lo que causó la sobrecarga.

El NEC especifica qué calibres de cable son seguros para distintas cargas de corriente. **AWG** significa American Wire Gauge (calibre de alambre estadounidense); un número más pequeño significa un cable más grueso:

> **Información clave:**
> - De acuerdo con el Código Eléctrico Nacional, el tamaño mínimo de cable que se puede usar con seguridad para el cableado con un disyuntor (“breaker”) de 20 amperios es AWG número 12. {{< link id="G0B02" >}}
> - Un fusible o disyuntor (“breaker”) de 15 amperios sería apropiado para usar con un circuito que utiliza cableado AWG número 14. {{< link id="G0B03" >}}

**Ejemplos comunes de cable de cobre y breaker:**

| Calibre del cable | Breaker de ejemplo | Uso típico |
|-----------|-----------------|-------------|
| AWG 14    | 15 amperios        | Circuitos estándar de alumbrado, receptáculos de uso ligero. |
| AWG 12    | 20 amperios        | Receptáculos de cocina, talleres, la mayoría de las estaciones de radioaficionado. |
| AWG 10    | 30 amperios        | Aires acondicionados de ventana, algunas herramientas eléctricas. |
| AWG 8     | 40 amperios        | Estufas eléctricas, enseres grandes. |
| AWG 6     | 50 amperios        | Equipos de alta potencia. |

Estos ejemplos con cable de cobre suponen condiciones de instalación adecuadas; el material del conductor, el aislamiento, los terminales y la temperatura pueden cambiar los requisitos. Los tramos largos pueden necesitar cable más grueso para limitar la caída de voltaje. Usa el código aplicable y las instrucciones del equipo al dimensionar un circuito real.

Además del calibre, importa *dónde* colocas la protección del circuito. Si te equivocas, un equipo podría parecer apagado y seguir siendo peligroso.

> **Información clave:** En una conexión de cuatro conductores de un circuito de 240 V CA, solo los cables activos deben conectarse a fusibles o disyuntores (“breaker”). {{< link id="G0B01" >}}

![En este circuito de 240 voltios de cuatro cables, ambos conductores vivos pasan por un breaker enlazado antes de llegar a la carga. El breaker desconecta los dos vivos a la vez. El neutro llega a la carga sin pasar por el breaker y se mantiene separado del chasis del equipo. La tierra de protección se conecta al chasis. Esto es un concepto de protección, no un plan de cableado para una instalación.](../../../images/s6-1-hot-wire-protection-es.svg)
{.img-centered .mw-70 .img-mobile-full caption="En este circuito de 240 V de cuatro cables, el breaker protege ambos cables vivos y el neutro se mantiene separado del chasis. Es un diagrama conceptual; sigue los códigos de cableado aplicables."}

La lógica es sencilla: si interrumpes el suministro por el vivo, desconectas la carga de esa fuente. Interrumpir solo el neutro puede hacer que el equipo deje de funcionar mientras sigue conectado a un cable vivo con voltaje.

En un circuito de 120 voltios, la protección va en su único conductor vivo. En el circuito de 240 voltios de cuatro cables, protege ambos vivos, no el neutro ni la tierra. Un breaker común de dos polos desconecta ambos vivos a la vez cuando se dispara. El equipo todavía puede tener energía almacenada u otra fuente de alimentación, así que un breaker disparado no prueba por sí solo que sea seguro tocarlo.

#### Protección GFCI

Ese receptáculo con los botones de prueba (“test”) y restablecer (“reset”) podría salvarte la vida. Los interruptores de circuito de falla de tierra (GFCI) detectan cuando la corriente no está regresando por donde debe y cortan el circuito en milisegundos.

En un circuito de 120 voltios en operación normal, toda la corriente que sale por el cable vivo regresa por el neutro. Si parte de la corriente toma otro camino —directo a tierra, a través de agua derramada, a través de una persona, etc.—, las corrientes de salida y de regreso ya no coinciden. Un GFCI detecta este desbalance y abre el circuito que protege. Un receptáculo GFCI no necesita disparar el breaker del circuito ramal; la protección contra sobrecarga es otro trabajo aparte.

> **Información clave:** Un interruptor de circuito de falla de tierra (GFCI) desconectará la alimentación de CA si una corriente fluye de uno o más de los cables activos directamente a tierra. {{< link id="G0B05" >}}

La protección GFCI se exige en muchos lugares, incluidos baños, cocinas, garajes, exteriores y sótanos. Los requisitos exactos dependen del código adoptado en tu área. También puede añadir protección en otras partes de tu cuarto de radio.

#### Bloqueos de seguridad y energía almacenada

Los equipos de alto voltaje pueden ser peligrosos incluso desenchufados: los capacitores almacenan energía que tarda en disiparse. Muchas fuentes de poder y amplificadores incluyen bloqueos de seguridad (“interlocks”): interruptores que desconectan automáticamente los voltajes peligrosos cuando se abre el gabinete.

> **Información clave:** El propósito del bloqueo (“interlock”) de una fuente de alimentación es asegurarse de que se eliminan los voltajes peligrosos si se abre el armario (gabinete). {{< link id="G0B12" >}}

Cuando el bloqueo abre el circuito de la fuente, los capacitores todavía pueden retener una carga peligrosa.

Los bloqueos ofrecen una capa importante de protección, pero no son infalibles. Deja el trabajo interno de alto voltaje a alguien adiestrado para hacerlo. Dar servicio de forma correcta requiere aislar el equipo de todas sus fuentes de energía, seguir el procedimiento del fabricante para la energía almacenada y verificar que está en condición segura con un equipo de prueba adecuado. Esperar unos minutos o confiar en el bloqueo no sustituye esa verificación.

#### Consideraciones prácticas

Algunos consejos prácticos al montar o ampliar tu estación:

- **Conoce tus circuitos.** Averigua qué breakers controlan qué receptáculos antes de necesitar esa información en una emergencia.
- **No sobrecargues los receptáculos ni las regletas.** Conecta las regletas directamente a un receptáculo de pared, no a otra regleta ni a una extensión.
- **Prueba antes de confiar.** Un probador de receptáculos sencillo puede encontrar algunas fallas comunes de cableado: vale la pena revisar cualquier receptáculo del que vayas a depender, pero eso no prueba que cada parte del circuito sea segura.
- **Considera un interruptor general.** Poder cortar rápidamente la energía de toda tu estación puede ser valioso si algo sale mal.

La meta no es exagerar con la ingeniería de tu sistema eléctrico, sino entenderlo lo suficiente para usarlo con seguridad y saber cuándo necesitas ayuda profesional.
