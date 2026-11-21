---
chapter: "6"
section: "6.3"
questions: ["G0B04", "G0B11", "G0B13", "G4C05", "G4C06", "G4C11", "G4C10", "G4C09", "G4C12", "G4C07", "G0B10"]
status: publish1
---

### Sección 6.3: Conexión a tierra y rayos

Esa antena que se alza hacia el cielo hace un gran trabajo atrapando ondas de radio, pero también es bastante buena atrapando rayos. La conexión a tierra (“ground”) puede ser confusa porque significa cosas distintas para la protección contra rayos, el manejo de RF y la seguridad eléctrica básica. Vamos a aclararlo todo.

#### Protección contra rayos

Un rayo lleva una energía enorme y encontrará un camino a tierra de una forma u otra. Tu trabajo es darle un camino atractivo que no pase por tus equipos, ni por ti. El principio fundamental es sencillo: mantén el camino del rayo fuera de tu edificio y asegúrate de que todos tus sistemas de tierra estén conectados entre sí.

> **Información clave:**
> - El sistema de puesta a tierra contra rayos de la estación debe estar localizado *fuera del edificio*. {{< link id="G0B04" >}}
> - Las varillas de tierra (“ground rods”) de protección contra rayos deben estar unidas entre sí con el resto de tierras. {{< link id="G0B11" >}}

Piensa en tu casa como una zona protegida. Las tierras contra rayos, los descargadores de rayos (pararrayos de línea) y las conexiones entre ellos van todos afuera. Cuando un rayo cae en tu sistema de antena, quieres que esa energía fluya directo a la tierra sin entrar nunca por tus paredes. Durante una descarga, unas tierras separadas y sin unir pueden estar por un momento a voltajes muy distintos. Si la tierra de tu torre está a un potencial y la tierra de tu servicio eléctrico está a otro, esa diferencia tratará de igualarse, posiblemente a través de tus equipos o de ti.

Unir eléctricamente (“bond”) los sistemas ayuda a limitar las diferencias de voltaje entre los sistemas de tierra durante una descarga; no garantiza que cada punto se quede exactamente al mismo voltaje. Los calibres de los conductores, las conexiones y el recorrido deben ser apropiados para la instalación. El principio aquí es coordinar los sistemas de tierra en lugar de tratar cada varilla de tierra como una solución aislada.

Las varillas de tierra, los conductores de interconexión y los descargadores de rayos funcionan como un sistema. Los descargadores actúan como válvulas de alivio de presión: dejan pasar tus señales en condiciones normales, pero limitan un pico de voltaje desviando la corriente hacia el sistema de tierra interconectado. No llevan el voltaje del pico a cero.

> **Información clave:** Los descargadores de rayos (“lightning arrestor”) deben colocarse donde las líneas de alimentación entran al edificio. {{< link id="G0B13" >}}

Conecta los descargadores directamente al sistema de tierra exterior en el punto donde la línea de alimentación entra al edificio. Cada conductor que entra a tu cuarto de radio necesita protección: el coaxial, los cables de control, las líneas del rotor. Un solo camino sin protección puede anular toda tu otra protección.

Haz cualquier desconexión de cables que tengas planificada antes de que llegue una tormenta. Cuando oigas truenos, deja de operar y mantente alejado de los equipos conectados a antenas exteriores o al cableado de la casa. No manipules cables de antena ni conexiones a tierra mientras haya rayos cerca.

#### Tierra de RF

La protección contra rayos se trata de manejar corrientes enormes de forma segura. La tierra de RF se trata de algo completamente distinto: manejar la energía de radiofrecuencia para que no cause problemas en tu cuarto de radio. Las dos requieren enfoques distintos, y lo que funciona para una puede no funcionar para la otra.

Hasta un cable ordinario tiene algo de resistencia e inductancia. En radiofrecuencias, su longitud y su camino de retorno se vuelven especialmente importantes. Una conexión a tierra de cerca de un cuarto de longitud de onda puede ser *resonante* y presentar una impedancia alta en el extremo del equipo, aunque su otro extremo esté bien conectado a tierra. La corriente de RF a través de esa impedancia puede producir un voltaje alto.

> **Información clave:**
> - Los voltajes elevados de RF que producen quemaduras de RF pueden ser causados por un conductor de tierra que presenta una alta impedancia en esa frecuencia. {{< link id="G4C05" >}}
> - Un posible efecto de una conexión a tierra (“ground”) resonante son altos voltajes de RF en las carcasas de los equipos de la estación. {{< link id="G4C06" >}}

Un corrientazo o una quemadura de RF de un micrófono o una carcasa es razón para dejar de transmitir y corregir el problema, no una prueba para repetir tocando. Otras pistas incluyen un comportamiento errático de los equipos o realimentación de RF en tu audio.

Para la RF, una conexión a tierra no basta por sí sola. Unir eléctricamente las carcasas de los equipos ayuda a reducir las diferencias de voltaje de RF entre ellas. Las conexiones también tienen impedancia, así que su longitud y su disposición importan; la interconexión reduce un problema en lugar de garantizar que desaparezca toda la RF no deseada.

> **Información clave:**
> - Unir todas las cajas de los equipos entre sí ayuda a minimizar los “puntos calientes” de RF en una estación de radioaficionado. {{< link id="G4C11" >}}

La interconexión también ayuda con otro problema: corrientes no deseadas en tus conexiones de audio. Los equipos pueden estar conectados tanto por sus conductores de tierra como por las mallas (“shields”) de los cables de audio. Pequeñas diferencias de voltaje pueden empujar corriente por esos múltiples caminos y crear un *lazo de tierra* (“ground loop”). Si esa corriente le añade zumbido a tu micrófono o al audio de la computadora, el transmisor envía el zumbido junto con la señal que querías enviar.

> **Información clave:**
> - Recibir informes de zumbido (“hum”) en la señal transmitida por tu estación puede ser un síntoma de un lazo de tierra en las conexiones de audio de tu estación. {{< link id="G4C10" >}}
> - Los efectos de los lazos de tierra se pueden evitar conectando (“bond”) juntas todas las carcasas de los equipos. {{< link id="G4C09" >}}

Un informe de zumbido es una pista, no una prueba de que todo zumbido venga de un lazo de tierra. Revisa las conexiones de audio y la interconexión de los equipos en lugar de suponer que más ganancia de micrófono va a ayudar.

Un punto común de interconexión ayuda a reducir las diferencias de voltaje entre las carcasas. A veces también ayuda alimentar los equipos interconectados desde el mismo receptáculo o regleta (“power strip”) adecuado. No desconectes una tierra de seguridad eléctrica para interrumpir un lazo; resolver un problema de audio no debe crear un peligro de corrientazo.

#### Tierra de seguridad eléctrica

Más allá de los rayos y la RF, está la seguridad eléctrica básica. Los equipos alimentados por la línea eléctrica que están diseñados para una tierra de protección necesitan esa tierra: el cable verde de un cable de alimentación típico. Los equipos con doble aislamiento y los dispositivos de bajo voltaje tienen diseños distintos; no añadas ni alteres una tierra de la red eléctrica sin entender el equipo.

> **Información clave:** Las cajas metálicas de los equipos de la estación se conectan a tierra para asegurar que no puedan aparecer voltajes peligrosos en el chasis. {{< link id="G4C12" >}}

Cuando falla el aislamiento o un componente hace cortocircuito dentro de tu equipo, el chasis podría quedar energizado al voltaje de la línea. Una tierra de seguridad adecuada le da a la corriente de falla un camino de baja impedancia, lo que permite que el fusible o el breaker (en el examen: disyuntor) desconecte la energía. Una varilla de tierra no reemplaza el cable de tierra de protección que regresa a la fuente de suministro eléctrico. La conexión a tierra reduce el peligro; no es un permiso para tocar un equipo que sospechas que tiene una falla.

Nunca anules las tierras de seguridad cortando la pata de tierra, usando adaptadores de dos patas o dejando las tierras “flotando” para arreglar problemas de zumbido. Si tienes un equipo antiguo con un enchufe de dos patas, haz que un técnico calificado evalúe su seguridad. Un cable de tres conductores por sí solo no es un arreglo adecuado para todos los diseños de circuito.

#### Soldadura: dos preocupaciones de seguridad distintas

Una unión soldada que funciona bien dentro de un circuito electrónico no es necesariamente adecuada para una conexión de protección contra rayos. La diferencia es el enorme calentamiento que puede producir la corriente de un rayo.

> **Información clave:** No se deben usar uniones soldadas en las conexiones a tierra de una protección contra rayos porque una unión soldada quedaría posiblemente destruida por el calor de un impacto de rayo. {{< link id="G4C07" >}}

La protección contra rayos requiere métodos de conexión adecuados para ese propósito, en lugar de depender de la soldadura de electrónica. Diseñar esas conexiones va más allá de esta sección; usa las guías aplicables de electricidad y de protección contra rayos para la instalación real.

La soldadura de electrónica ordinaria tiene una preocupación de seguridad aparte. La soldadura de plomo-estaño puede dejar contaminación de plomo en tus manos, que luego puede pasar a la comida.

> **Información clave:** El plomo puede contaminar los alimentos si no se lavan las manos cuidadosamente después de manipular la soldadura de plomo-estaño. {{< link id="G0B10" >}}

Mantén la comida lejos del área de trabajo y lávate bien las manos después de manipular la soldadura, especialmente antes de comer. Esa precaución de higiene atiende la ingestión de plomo; la ventilación atiende el problema distinto de respirar los humos de la soldadura. Escoger soldadura sin plomo no elimina la necesidad de manejar el calor y los humos mientras trabajas.

#### Juntándolo todo

La protección contra rayos desvía los picos de voltaje hacia afuera, mientras que la interconexión de RF reduce las diferencias de voltaje entre las carcasas de los equipos. La tierra de seguridad eléctrica le da a la corriente de falla un camino de regreso a la fuente de suministro para que el fusible o el breaker pueda abrir el circuito. Cada una protege contra un peligro distinto.

Ningún sistema de tierra es perfecto, y un impacto directo de rayo puede sobrepasar cualquier protección.

La próxima sección pasa de las conexiones eléctricas a la instalación y el mantenimiento de antenas, incluidos los peligros de trabajar en las alturas.
