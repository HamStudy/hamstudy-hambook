---
chapter: "6"
section: "6.2"
questions: ["G6A01", "G6A02", "G4E03", "G4E04", "G4E09", "G4E08", "G4E10", "G4E11", "G0B09"]
status: publish1
---

### Sección 6.2: Baterías y sistemas de energía

Cuando estudiaste para tu licencia Technician viste lo básico de las baterías: las distintas químicas, la seguridad ante cortocircuitos y sobrecargas, y cómo calcular el tiempo de operación a partir de los amperios-hora. Ahora profundicemos en algunos detalles que importan a medida que amplías tus horizontes de operación: mantener saludables las baterías de plomo-ácido, escoger baterías que aguanten la corriente de transmisión, alimentar correctamente las estaciones móviles e integrar la carga solar de forma segura.

#### Baterías de plomo-ácido: baratas y fáciles

Las baterías de plomo-ácido existen desde siempre, y hay una razón por la que siguen siendo populares: son económicas, en general todavía se pueden usar a temperaturas frías y se consiguen en todas partes. A menudo puedes encontrar baterías usadas a las que todavía les queda mucha vida. No son la solución más liviana ni la más elegante, pero cuando necesitas muchos amperios-hora sin gastar muchos dólares, las de plomo-ácido cumplen.

Las baterías de plomo-ácido contienen ácido corrosivo y pueden liberar hidrógeno inflamable durante la carga. Cárgalas en un área ventilada, mantén alejadas las chispas y las llamas, y usa protección para los ojos cuando trabajes cerca de ellas. Nunca cargues una batería congelada o dañada.

##### El voltaje mínimo

Descargar demasiado una batería acorta su vida. En una batería de plomo-ácido, se forma sulfato de plomo durante la descarga normal y se vuelve a convertir durante la carga. Dejar la batería descargada puede permitir que se acumulen cristales duros de sulfato que reducen su capacidad. Cuánto la puedes descargar de forma segura depende de la batería y de las condiciones de operación.

> **Información clave:** El voltaje de descarga mínimo permitido para una vida máxima de una batería estándar de plomo y ácido de 12 voltios es 10.5 voltios. {{< link id="G6A01" >}}

Toma **10.5 voltios como la respuesta del examen para el límite inferior**, no como una meta diaria para una larga vida de la batería. Es un punto típico de descarga completa bajo una carga especificada. Las descargas menos profundas suelen alargar la vida; usa los límites de voltaje y de profundidad de descarga del fabricante de la batería.

Aquí está la trampa: el voltaje baja bajo carga. Una caída repentina cuando transmites no te dice, por sí sola, cuánta carga queda. Para estimar la carga a partir del voltaje, deja reposar la batería según indique su fabricante antes de medir. Vigila también el voltaje durante la transmisión, y usa un corte por bajo voltaje adecuado para tu batería y tu carga.

##### Resistencia interna: la especificación escondida

¿Alguna vez te has preguntado por qué dos baterías con los mismos amperios-hora rinden tan distinto? El secreto es la resistencia interna: la oposición al paso de la corriente dentro de la propia batería.

> **Información clave:** Una ventaja de las baterías con baja resistencia interna es una alta corriente de descarga. {{< link id="G6A02" >}}

Cuando tu transmisor exige más de 20 amperios, la resistencia interna determina si la batería cumple o te decepciona. Una resistencia interna alta causa una caída de voltaje considerable bajo carga, lo que puede hacer que tu transmisor se apague o funcione mal. Revisa la corriente de descarga nominal de la batería y su voltaje bajo carga, en lugar de confiar solo en una etiqueta de “alta tasa de descarga”. Un cortocircuito entre los terminales de la batería puede producir una corriente peligrosa; no dejes que herramientas o joyas los unan.

La batería de arranque de un carro tiene una resistencia interna muy baja, así que puede suministrar los cientos de amperios que consume el motor de arranque (“starter”) para prender el carro. Está diseñada para mantenerse casi siempre cargada, y las descargas profundas repetidas acortan rápido su vida. Las baterías de ciclo profundo toleran ciclos repetidos, pero a menudo tienen una resistencia más alta. AGM (Absorbed Glass Mat, fibra de vidrio absorbente) describe cómo una batería de plomo-ácido retiene su electrolito, no si es una batería de arranque o de ciclo profundo. Un modelo AGM especificado para ciclo profundo y para tu corriente de transmisión puede funcionar bien para la radioafición.

#### Baterías de litio: un estándar en crecimiento

Una batería LiFePO4 (litio-hierro-fosfato) normalmente pesa menos que una batería de plomo-ácido de la misma capacidad. Algunos modelos LiFePO4 pueden entregar el 80% de su capacidad durante miles de ciclos de carga. Con una batería de plomo-ácido, podrías planificar usar solo la mitad de su capacidad entre cargas para alargar su vida. Las baterías LiFePO4 suelen costar más de entrada.

Esas son comparaciones útiles, no especificaciones universales. Revisa la capacidad utilizable, las condiciones del ciclo de vida y la corriente máxima de la batería en particular.

¿La desventaja? Son más exigentes con la carga, algo que veremos cuando lleguemos a los sistemas solares.

#### Energía móvil: hacerlo bien

Operar HF desde tu vehículo puede ser muy divertido cuando vas de pasajero y puedes hacerlo con seguridad. Un transceptor de HF de 100 vatios puede consumir más de 20 amperios en los picos de voz, así que necesita una conexión de energía con capacidad para esa corriente.

##### Directo a la fuente

Para la mayoría de los radios móviles, planifica una conexión dedicada, con fusible, a la batería del vehículo.

> **Información clave:** La mejor conexión de potencia directa, con fusibles, para una instalación de HF móvil de 100 vatios es a la batería utilizando un alambre de gran calibre. {{< link id="G4E03" >}}

Dimensiona el cableado de energía tanto para el consumo de corriente del radio como para la longitud del tramo: los tramos más largos necesitan cable más grueso para limitar la caída de voltaje. Coloca un fusible en el cable positivo, cerca de la batería. Escoge su capacidad para proteger el cable además de alimentar el radio. Ese fusible protege contra un cortocircuito a lo largo del cable, no solo contra una falla dentro del radio. Mantén el cableado lejos de piezas calientes o en movimiento, y protégelo con un pasacables de goma (“grommet”) dondequiera que atraviese un panel de metal, para que la vibración no desgaste el aislamiento.

Sigue las instrucciones de conexión de los fabricantes del radio y del vehículo, incluido dónde conectar el cable negativo de alimentación. Algunos vehículos requieren un punto aprobado en el chasis para que la conexión no se salte un sensor de corriente de la batería.

Una conexión dedicada a la batería evita depender del cableado de accesorios compartido con otras cargas, pero no elimina todas las fuentes de ruido eléctrico. El ruido todavía puede llegar al radio por sus cables de alimentación o por la antena. Sí, correr una línea de energía dedicada es más trabajo que conectarse a un circuito existente, pero ese circuito puede no estar diseñado para aguantar la carga.

##### Ese tentador enchufe del encendedor de cigarrillos

Está ahí mismo. Ya está cableado. Hasta tiene un enchufe conveniente...

> **Información clave:** El voltaje CC (“DC”) para un transceptor de HF de 100 vatios no se debe suministrar desde la toma de energía auxiliar de un vehículo, porque el cableado de la toma puede ser inadecuado para la corriente que consume el transceptor. {{< link id="G4E04" >}}

La capacidad de los enchufes de accesorios varía, y muchos no pueden suministrar la corriente que necesita un transceptor de 100 vatios. Cable fino, fusibles pequeños y conectores que no se diseñaron para más de 20 amperios suman problemas. En el mejor de los casos, se te funden fusibles en los momentos menos oportunos. En el peor, el cableado se recalienta sin que nadie lo note en algún lugar detrás del tablero. No lo hagas.

#### Carga solar

Lejos de tu vehículo o de un receptáculo, la luz del sol te da otra forma de reponer la carga de la batería de la estación. Una placa solar (en el examen: panel solar) convierte la luz en energía eléctrica usando celdas fotovoltaicas, pero una sola celda no puede dar suficiente voltaje para cargar una batería de 12 voltios.

> **Información clave:**
> - Una célula fotovoltaica de silicio totalmente iluminada tiene un voltaje aproximado en circuito abierto de 0.5 V CC. {{< link id="G4E09" >}}
> - El examen describe las celdas individuales de un panel solar como conectadas en una configuración en serie-paralelo. {{< link id="G4E08" >}}

*Circuito abierto* significa medido sin ninguna carga conectada. No es una promesa de que la celda mantendrá ese voltaje mientras suministra cualquier cantidad de corriente que le pidas.

Para hacer una placa útil, los fabricantes combinan celdas usando las relaciones en serie y en paralelo de la [Sección 1.1]({{% pageref "1.1" %}}). Las celdas en serie suman sus voltajes; las cadenas en paralelo aumentan la corriente disponible. En un ejemplo simplificado, 36 celdas de 0.5 voltios cada una sumarían 18 voltios en circuito abierto, en lugar del medio voltio de una sola celda.

Las celdas y placas reales pueden tener voltajes de circuito abierto más altos; usa las especificaciones de la placa al escoger el equipo. El voltaje y la corriente reales dependen de la iluminación, la temperatura y la carga. La placa debe suministrar suficiente voltaje para cargar bajo carga, y el equipo de carga debe mantener la batería dentro de sus límites. Eso plantea dos preocupaciones: controlar la corriente hacia la batería e impedir que la corriente fluya de regreso desde ella.

##### Cuando cae la noche

Aquí hay algo que es fácil pasar por alto: sin protección contra corriente inversa, una placa solar puede convertirse en una pequeña carga durante la noche y drenar poco a poco tu batería en sentido contrario a través de las celdas.

> **Información clave:** Se debe conectar un diodo en serie entre un panel solar y una batería de almacenamiento que está siendo cargada por el panel para prevenir la descarga de la batería a través del panel en momentos de poca o nula iluminación. {{< link id="G4E10" >}}

Un diodo de bloqueo actúa como una válvula de una sola vía: deja que la corriente fluya hacia la batería e impide que se escape de regreso durante la noche. Un controlador de carga solar regula el voltaje y la corriente de carga de la batería, y muchos incluyen protección contra corriente inversa. Revisa sus especificaciones antes de añadir un diodo de bloqueo aparte.

##### Las baterías de litio necesitan un chaperón

¿Recuerdas que dijimos que las baterías LiFePO4 son más exigentes con la carga? Aquí es donde eso importa.

> **Información clave:** Cuando se conecta un panel solar a una batería de litio-hierro-fosfato, el panel solar debe tener un controlador de carga. {{< link id="G4E11" >}}

Todos los tipos de batería necesitan cargarse dentro de los límites del fabricante. Sobrecargar las baterías de plomo-ácido puede causar calor, pérdida de agua y gases peligrosos; las baterías de litio también necesitan la configuración de carga correcta para evitar daños y riesgos de seguridad. Usa un controlador de carga ajustado a las especificaciones del fabricante de la batería. Por lo general, una batería de litio también tiene un sistema de gestión de baterías (“Battery Management System”, BMS), ya sea integrado o añadido. Este se encarga del balanceo de las celdas y de funciones de seguridad adicionales.

El BMS es un respaldo de protección, no un sustituto de un controlador de carga compatible.

![La energía fluye desde la placa solar, a través de un controlador de carga y un fusible, hasta la batería. La batería alimenta el radio a través de otro fusible. Ambos fusibles están cerca de la batería, uno en su cable de carga y otro en el cable que alimenta el radio. El controlador limita la carga y también puede impedir que la corriente fluya de regreso hacia la placa. Las flechas muestran el flujo de energía, no las conexiones completas del cableado.](../../../images/s6-2-solar-power-es.svg)
{.img-centered .mw-70 .img-mobile-full caption="El controlador limita la carga y puede bloquear la corriente inversa hacia la placa. Las flechas muestran el flujo de energía; se omiten los detalles del cableado."}

La carga en clima frío requiere atención especial. Una batería LiFePO4 puede permitir la descarga a una temperatura en la que cargarla la dañaría. Sigue sus límites separados de carga y de descarga, y verifica si su BMS realmente bloquea la carga cuando hace demasiado frío.

#### Seguridad con generadores

Cuando el sol no brilla y las baterías están bajas, el generador (planta eléctrica) te salva el día.

##### Monóxido de carbono: la amenaza silenciosa

El escape de un generador contiene monóxido de carbono: incoloro, inodoro y mortal. No lo puedes oler, no lo puedes ver y, para cuando sientes los síntomas, puede que estés demasiado confundido para salvarte.

> **Información clave:** En una instalación de generador de emergencia, el generador debe estar ubicado en un área bien ventilada. {{< link id="G0B09" >}}

Para un generador portátil de combustible, “bien ventilado” significa *al aire libre*, nunca dentro de una casa o un garaje, aunque tenga las puertas o ventanas abiertas. El escape todavía puede entrar a un edificio desde un generador que está afuera, así que estar afuera por sí solo no garantiza una ubicación segura.

Mantenlo por lo menos a 20 pies de las casas y otros edificios ocupados, lejos de puertas, ventanas y respiraderos, con el escape dirigido lejos de las personas y los edificios. Usa en la casa alarmas de monóxido de carbono que funcionen con baterías o tengan respaldo de batería. Si suena una alarma o alguien se siente mareado o enfermo, sal al aire fresco de inmediato y llama al 911.

La ventilación es solo una parte de la seguridad con generadores. Apaga el generador y déjalo enfriar antes de echarle combustible. Usa extensiones para exteriores con capacidad para la carga, y mantén secos el generador y las conexiones eléctricas. Nunca alimentes un receptáculo de pared con un generador; alimentar los circuitos de la casa requiere un equipo de transferencia adecuado (“transfer switch”) instalado por un electricista calificado. Sigue las instrucciones de seguridad del generador para tu instalación real.

La fuente de energía es solo una parte del sistema eléctrico de una estación. La próxima sección examina sus conexiones a tierra e interconexiones (“bonding”), y por qué “conexión a tierra” significa cosas distintas en la protección contra rayos, el manejo de RF y la seguridad eléctrica.
