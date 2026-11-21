---
chapter: "7"
section: "7.4"
status: publish1
questions: ["G4A05", "G4A09", "G4A04", "G4A08"]
---

### Sección 7.4: Amplificadores de potencia

Un amplificador externo aumenta la potencia de la señal de RF que sale de tu transceptor. El transceptor sigue creando la señal, pero ahora su salida excita el amplificador en lugar de alimentar directamente el sistema de antena. Eso cambia los ajustes de potencia necesarios y la temporización de la transmisión; algunos amplificadores también necesitan sintonía manual.

#### Cómo integrar el amplificador

Un amplificador a menudo alcanza su salida nominal con menos excitación (“drive”) de la que el transceptor puede entregar. Ajusta la salida del radio según las instrucciones del fabricante del amplificador. Demasiada excitación puede distorsionar la señal transmitida o dañar el amplificador.

Si ambos equipos admiten una conexión compatible de control automático de nivel (ALC) externo, el amplificador puede indicarle al transceptor que reduzca la potencia:

> **Información clave:** El Control Automático de Nivel (ALC) se usa con un amplificador de potencia de RF para prevenir una excitación (“drive”) excesiva. {{< link id="G4A05" >}}

Trata la conexión de ALC del amplificador como una protección, no como la forma normal de ajustar la potencia de salida. Ajusta primero la excitación correcta y luego configura el ALC según las instrucciones del equipo. Depender del ALC para reducir constantemente una excitación excesiva puede, por sí mismo, introducir distorsión.

El amplificador también tiene que completar su conmutación de recepción a transmisión antes de que llegue la RF. Por eso el radio activa primero la línea de manipulación (“keying line”) del amplificador y luego espera un momento antes de enviar RF. Conmutar cuando ya hay RF presente puede dañar los componentes de conmutación:

> **Información clave:** El propósito de retrasar la salida de RF después de activar la línea de manipulación de un transmisor a un amplificador externo es dar tiempo para que el amplificador cambie la antena entre el transceptor y la salida del amplificador. {{< link id="G4A09" >}}

Algunas combinaciones de radio y amplificador coordinan esta temporización automáticamente. Otras requieren una conexión de manipulación aparte y un ajuste adecuado del retardo de transmisión. Sigue las instrucciones de ambos fabricantes para las conexiones y la temporización.

#### Cómo operar un amplificador de tubos

Los amplificadores de estado sólido por lo general no requieren sintonía manual de la salida. Muchos amplificadores de tubos usan controles TUNE y LOAD o COUPLING. Tienes que ajustar estos controles cuando cambias de banda o te mueves bastante dentro de una banda.

> **Información clave:**
> - El ajuste correcto del control de sintonía (“TUNE”) de un amplificador de potencia de RF de tubo de vacío produce una caída pronunciada en la corriente de placa. {{< link id="G4A04" >}}
> - El ajuste correcto del control de carga (“LOAD”) o de acoplamiento (“COUPLING”) de un amplificador de potencia de RF con tubo de vacío es lograr la potencia de salida deseada sin exceder la corriente máxima permitida en la placa. {{< link id="G4A08" >}}

El control TUNE lleva el circuito de salida a resonancia. El control LOAD o COUPLING ajusta la carga que el circuito de salida le presenta al tubo. Su ajuste afecta tanto la potencia de salida como la corriente de placa.

TUNE y LOAD interactúan, así que ajustar uno puede requerir reajustar el otro. Sigue el procedimiento de sintonía del fabricante y respeta sus límites de excitación, corriente, potencia de salida y tiempo de sintonía.

#### Cómo usar bien un amplificador

Los conceptos de linealidad de la [Sección 2.2]({{% pageref "2.2" %}}) aplican a todo el sistema de transmisión. Un amplificador pensado solo para modos de amplitud constante, como FM, puede distorsionar el SSB, cuya amplitud cambiante lleva la información. Usa equipo diseñado para el modo, y recuerda que hasta un amplificador adecuado puede distorsionar si lo sobreexcitas.

La potencia media también importa para el enfriamiento. Como explicó la sección anterior, la voz alcanza su potencia pico solo por momentos. Una señal digital sostenida puede mantenerse cerca de la salida ajustada durante toda una transmisión. Cuando eso pasa, le impone al amplificador una carga de calor mayor que la voz a la misma potencia pico. Mantén libre el flujo de aire y sigue los límites del fabricante de ciclo de trabajo (“duty cycle”) y de salida continua; una especificación para SSB no necesariamente aplica a transmisiones de datos sostenidas.

#### Cómo operar con seguridad

Una mayor salida de RF también aumenta los voltajes y las corrientes que el sistema de antena tiene que manejar. Las líneas de alimentación, los conmutadores, los medidores, los sintonizadores y demás accesorios después del amplificador tienen que estar diseñados para la potencia que se usa. Un desacople de impedancias que produce una ROE (“SWR”) alta puede crear picos de voltaje y de corriente todavía más altos, así que mantente también dentro de los límites de acoplamiento del equipo. Verifica que la evaluación de exposición a RF de tu estación del capítulo anterior cubra el nivel de potencia más alto.

Los amplificadores de tubos contienen voltajes internos potencialmente mortales que pueden permanecer aun después de que apagas y desenchufas el amplificador. Nunca le quites la tapa ni intentes reparaciones internas a menos que tengas el adiestramiento para hacerlo y sigas los procedimientos de seguridad del fabricante.

Más potencia no es la única forma de hacer utilizable una señal débil. Algunos modos digitales pueden decodificar señales demasiado débiles para un contacto de voz, pero requieren una coordinación cuidadosa entre la computadora y el radio.
