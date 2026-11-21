---
chapter: "6"
section: "6.5"
questions: ["G0A01", "G0A02", "G0A04", "G0A07", "G0A03", "G0A09", "G0A06", "G0A08", "G0A05", "G0A10", "G0A11", "G0A12"]
status: publish1
---

### Sección 6.5: Exposición a RF

Cuando transmites, ¿a dónde va toda esa energía de RF? La mayor parte se irradia a la atmósfera y sale hacia estaciones lejanas (ese es el plan, por lo menos). Parte de esa energía de RF también puede llegar a las personas que están cerca de la antena. Aunque no puedes ver ni oler la RF, es real, y a niveles suficientemente altos puede causar daño. La FCC requiere que las estaciones de radioaficionado cumplan con los límites de exposición a RF, ya sea que estés operando con baja potencia (QRP) o al límite legal.

#### Cómo te afecta la RF

Ya viste esto en tus estudios de Technician: a diferencia de la radiación ionizante de los rayos X, que daña las moléculas directamente, la energía de RF funciona más como un horno de microondas: causa calentamiento.

> **Información clave:** La energía de RF puede afectar el tejido del cuerpo humano porque *calienta el tejido corporal*. {{< link id="G0A01" >}}

Los campos de RF fuertes pueden calentar los tejidos, y no puedes depender de sentir calor para juzgar si la exposición es segura. Tocar un componente energizado también puede causar una quemadura, un peligro aparte que se discute más adelante. Los ojos son particularmente vulnerables porque no disipan bien el calor.

#### Qué determina tu exposición

Tres factores trabajan juntos para determinar cuánta exposición a RF recibe una persona:

> **Información clave:** La exposición a la RF de una señal transmitida se determina por su *frecuencia*, su *densidad de potencia* y su *ciclo de trabajo*. {{< link id="G0A02" >}}

La **frecuencia** determina con qué eficiencia tu cuerpo absorbe la energía. El cuerpo absorbe la RF con eficiencia en parte del rango de VHF, y los límites de densidad de potencia más bajos de la FCC aplican de 30 a 300 MHz. Quizás recuerdes los 50 MHz de tus estudios de Technician: un cuarto de longitud de onda en 6 metros es de unos 1.5 metros, o alrededor de 5 pies. Es un recordatorio útil de que el tamaño del cuerpo importa, no una resonancia exacta que comparte cada persona.

La **densidad de potencia** es la concentración de potencia de RF en el espacio, medida en milivatios por centímetro cuadrado. A suficiente distancia de una antena, en una dirección dada, alejarte el doble reduce la densidad de potencia a aproximadamente una cuarta parte (la ley del inverso del cuadrado en acción). Cerca de la antena, los campos son más complejos, así que ese atajo puede no aplicar.

El **ciclo de trabajo de transmisión** es el porcentaje del tiempo que estás transmitiendo. Si escuchas durante 5 minutos y transmites durante 5 minutos, eso es 50% a lo largo de los 10 minutos completos. El cálculo de exposición usa una ventana de tiempo especificada, que puede cubrir solo parte de la conversación. Si transmites en un turno de 15 segundos de FT8 sí y otro no, tu señal está en el aire unos 12.6 segundos de cada 30, o el 42% del tiempo. Usar 50% es un estimado conservador para ese patrón.

La FCC usa el “promedio de tiempo” (“time averaging”) para tomar en cuenta el ciclo de trabajo al evaluar la exposición:

> **Información clave:**
> - El promedio de tiempo, al evaluar la exposición a la radiación de RF, significa la *exposición total a RF promediada a lo largo de un tiempo determinado*. {{< link id="G0A04" >}}
> - Un *menor ciclo de trabajo* permite transmitir *mayores niveles de potencia*. {{< link id="G0A07" >}}

Para los límites de exposición máxima permisible (MPE) que se usan aquí, los períodos de promedio son de 6 minutos para la exposición controlada y de 30 minutos para la exposición no controlada. Bajo las reglas de radioaficionados, el licenciatario y las personas de su hogar inmediato pueden usar los límites controlados si tienen el adiestramiento y la información de seguridad de RF apropiados. Las demás personas cercanas deben evaluarse con los límites de población general/no controlados. Estar dentro de tu cuarto de radio no hace, por sí solo, que la exposición de alguien sea controlada.

Revisa la ventana aplicable de más actividad. Cinco minutos transmitiendo seguidos de cinco minutos escuchando incluyen una ventana de exposición controlada de seis minutos con cinco minutos de transmisión: $5 \div 6 \approx 83\%$, en lugar de 50%. Repetir ese patrón a lo largo de una ventana de exposición no controlada de 30 minutos da 50%.

![El radio transmite desde el minuto cero hasta el minuto cinco y luego recibe hasta el minuto diez. A lo largo de los diez minutos, la transmisión ocupa cinco de diez minutos, o el cincuenta por ciento. La ventana de seis minutos que empieza en cero incluye cinco minutos de transmisión y solo un minuto de recepción. Cinco dividido entre seis es aproximadamente ochenta y tres por ciento. Tener igual tiempo de transmisión y de recepción en diez minutos no significa cincuenta por ciento dentro de cada ventana más corta.](../../../images/s6-5-time-averaging-es.svg)
{.img-centered .mw-70 .img-mobile-full caption="La ventana de exposición controlada de seis minutos incluye cinco minutos de transmisión. Repetir el patrón a lo largo de una ventana de exposición no controlada de 30 minutos da un promedio de 50%."}

Hay un segundo factor, el **ciclo de trabajo de la modulación**: la potencia promedio **mientras transmites** comparada con la potencia pico de la envolvente (PEP). La voz en SSB sube y baja, y el CW tiene espacios entre los elementos manipulados, así que su potencia promedio puede estar por debajo de la PEP. Las señales de FM, RTTY y FT8 están cerca de la potencia completa mientras la señal está realmente en el aire. No cuentes las mismas pausas en ambos factores.

Por ejemplo, supón que una señal SSB de 100 vatios PEP tiene un promedio de la mitad de su PEP mientras transmites. Además, transmites durante la mitad de la ventana de promedio aplicable. La potencia promedio es $100 \times 0.5 \times 0.5 = 25$ vatios. Estos son factores de ejemplo; el procesamiento de voz y los hábitos de operación cambian los valores reales. Una fracción de transmisión más baja puede permitir más potencia sin dejar de cumplir con los límites de exposición, pero nunca pasa por encima del límite legal de potencia de la banda ([Sección 9.2]({{% pageref "9.2" %}})).

#### Cómo evaluar tu estación

La FCC requiere que te asegures de que tu estación cumple con los límites de exposición a RF. Hay tres maneras aceptadas de hacerlo:

> **Información clave:**
> - Puedes determinar que tu estación cumple con las normas de exposición a RF de la FCC por cálculo basado en el Boletín FCC OET 65, por cálculo basado en el modelado por ordenador (computadora) o mediante la medición de la intensidad de campo utilizando un equipo calibrado. {{< link id="G0A03" >}}
> - Se puede utilizar un medidor de intensidad de campo calibrado con una antena calibrada para medir con precisión la fuerza de un campo de RF. {{< link id="G0A09" >}}

El **Boletín OET 65** es el documento oficial de orientación de la FCC para la evaluación de la exposición a RF. “OET” significa Office of Engineering and Technology (Oficina de Ingeniería y Tecnología). El boletín ofrece fórmulas y tablas que te permiten calcular la exposición esperada según tu potencia, la ganancia de la antena y la distancia. Muchas calculadoras en línea automatizan estas matemáticas, pero el resultado solo es útil cuando sus suposiciones se ajustan a tu estación, incluida la altura, la dirección y la distancia de la antena.

El **modelado por computadora** usa programas de simulación de antenas para predecir los campos de RF alrededor de tu instalación específica. Esto maneja situaciones complejas, como antenas apiladas o configuraciones poco comunes.

La **medición directa** requiere equipo calibrado y un método adecuado para la frecuencia, el campo y los lugares que se están revisando. Una lectura casual con un medidor puede pasar por alto la exposición más alta. Algunos clubes tienen el equipo adecuado y socios con experiencia que te pueden ayudar.

Para muchas estaciones de radioaficionado, los cálculos adecuados según OET 65 son un punto de partida práctico. Muy cerca de una antena, o con una instalación compleja, usa un método válido para esas condiciones o busca ayuda calificada.

#### Lo que requiere la FCC

Algunas estaciones califican para una exención de la evaluación rutinaria según los criterios actuales de la FCC. Esos criterios pueden depender de la frecuencia, la potencia y la distancia de separación, y no eximen a una estación de los límites de exposición en sí. Usa los criterios actuales del [47 CFR §1.1307](https://www.ecfr.gov/current/title-47/chapter-I/subchapter-A/part-1/subpart-I/section-1.1307), en lugar de una tabla vieja para radioaficionados basada solo en la potencia. Si tu estación no califica:

> **Información clave:**
> - Si tu estación no cumple con los criterios de exención de exposición a la RF de la FCC, debes llevar a cabo una evaluación de exposición a la RF siguiendo el Boletín 65 de OET de la FCC. {{< link id="G0A06" >}}
> - Un operador radioaficionado debe realizar una evaluación rutinaria de la exposición a RF cuando se requiera y prevenir la exposición humana por encima de los límites aplicables, incluso previniendo el acceso a cualquier zona de alta exposición identificada. {{< link id="G0A08" >}}
> - Si una evaluación de tu estación muestra que la energía de RF radiada desde tu estación excede los límites permitidos para una posible absorción humana, debes tomar medidas para prevenir la exposición humana a los campos de RF excesivos. {{< link id="G0A05" >}}

“Tomar medidas” puede significar varias cosas: reducir la potencia, subir o reubicar las antenas, limitar el acceso a las zonas de alta exposición durante la transmisión o cambiar los patrones de operación.

#### Situaciones especiales

Algunos escenarios merecen atención adicional:

> **Información clave:**
> - Si la evaluación muestra que un vecino puede estar sometido a más del límite permitido de exposición a RF desde el lóbulo principal de una antena direccional, toma precauciones para asegurar que la antena *no puede ser orientada en la dirección donde está presente*. {{< link id="G0A10" >}}
> - Al instalar una antena de transmisión en interiores, asegúrate de que no se excedan los **límites de MPE** en las áreas ocupadas. {{< link id="G0A11" >}}
> - Todas las estaciones con una transmisión promediada en el tiempo de más de un milivatio están sujetas a las normas de la FCC sobre exposición a RF. {{< link id="G0A12" >}}
{.compact-block}

Las **antenas direccionales** concentran tu señal, y la exposición a RF, en direcciones específicas. Excelentes para trabajar DX, pero vale la pena pensarlo si tu antena direccional (“beam”) barre el patio del vecino. Las opciones incluyen topes mecánicos que impiden la rotación hacia las direcciones problemáticas, o reducir la potencia lo suficiente para cumplir con el límite. Si dependes de horarios de operación o de controles de acceso, estos deben impedir de forma confiable la exposición excesiva siempre que haya personas presentes.

Las **antenas interiores** necesariamente están cerca de los espacios donde vive la gente. Ese dipolo en el ático podría estar a solo unos pies por encima de tu cuarto. Operar desde un apartamento con una antena interior exige prestar mucha atención a los niveles de potencia y a quién está cerca cuando transmites. Incluye los espacios ocupados de arriba, de abajo y de al lado, y usa un método de evaluación válido a esas distancias cortas.

Las **estaciones de baja potencia** no están exentas automáticamente de las reglas. Un milivatio es 0.001 vatios. Las reglas actuales incluyen una exención de la evaluación rutinaria para una fuente individual con una potencia disponible promediada en el tiempo igual o menor que esa. La obligación general de evitar la exposición excesiva sigue aplicando. Por encima de esa potencia, revisa los criterios de exención o de evaluación aplicables; la baja potencia por sí sola no establece un margen seguro a todas las distancias.

#### La exposición y las quemaduras por contacto son problemas distintos

La [Sección 6.3]({{% pageref "6.3" %}}) explica cómo el voltaje de RF en la carcasa de un micrófono u otro equipo puede causar una quemadura por contacto y cómo la interconexión (“bonding”) ayuda a reducir ese voltaje. Pasar una evaluación de exposición no prueba que sea seguro tocar el equipo, y unir eléctricamente el equipo no establece el cumplimiento con los límites de exposición a la radiación.

#### Mantenerte en cumplimiento

Manejar la exposición a RF no tiene que ser complicado:

1. Usa una calculadora adecuada o el método de OET 65 para evaluar tu estación
2. Identifica cualquier área que pueda exceder los límites
3. Atiende los problemas con más distancia, menos potencia o acceso restringido
4. Documenta tu evaluación
5. Vuelve a evaluar cuando hagas cambios importantes en la estación
