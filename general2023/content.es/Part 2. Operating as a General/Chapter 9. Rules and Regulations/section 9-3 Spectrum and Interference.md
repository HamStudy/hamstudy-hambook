---
chapter: "9"
section: "9.3"
questions: ["G1A06", "G1E04", "G1E10", "G2D01", "G2D02", "G2D03", "G1B11"]
status: publish1
---

### Sección 9.3: Espectro e interferencia

Que una banda tenga una atribución de radioaficionado no siempre significa que los radioaficionados sean los únicos usuarios de esas frecuencias. Algunas bandas se comparten con estaciones del gobierno o con otros servicios de radio. Tienes que cumplir con tus propios límites de frecuencia y de potencia, y también saber cómo compartir la banda.

#### Operar como servicio secundario

Las categorías primaria y secundaria de una atribución describen cómo los servicios de radio comparten una banda, no qué contacto entre radioaficionados tiene prioridad:

> **Información clave:** Cuando el Servicio de Radioaficionados es secundario en una banda, las estaciones de radioaficionado no deben causar interferencias perjudiciales a los usuarios primarios y deben aceptar las interferencias de usuarios primarios. {{< link id="G1A06" >}}

En 30 metros, los radioaficionados tienen que proteger a los servicios fijos que aparecen en las reglas de compartición: enlaces de radio entre ubicaciones fijas. Si le causas interferencia perjudicial a un usuario primario, debes corregirla o dejar de transmitir, aunque hayas estado primero en la frecuencia.

Aceptar interferencia significa que una estación secundaria *no puede exigir protección frente a la operación de un servicio primario*. Los canales de 60 metros y el segmento continuo también tienen categoría secundaria.

#### Situaciones que requieren precauciones adicionales

Algunas situaciones requieren pasos adicionales para proteger a otras estaciones. Una de ellas tiene que ver con el **espectro ensanchado** (“spread spectrum”), que distribuye deliberadamente una señal sobre un ancho de banda mayor:

> **Información clave:** Un operador radioaficionado con licencia debe tomar medidas específicas para evitar interferencias perjudiciales a otros usuarios o instalaciones cuando se opera a menos de una milla de una estación de monitoreo de la FCC, cuando se utiliza una banda en la que el Servicio de Radioaficionados es secundario o cuando una estación transmite emisiones de espectro ensanchado. {{< link id="G1E04" >}}

Cerca de una estación de monitoreo de la Comisión Federal de Comunicaciones (FCC), incluso una señal que cumpla con las demás reglas puede interferir con su trabajo. La FCC puede restringir tu operación para proteger esa estación. Cuando usas espectro ensanchado, debes proteger las señales que usan otros tipos de modulación permitidos y aceptar la interferencia que causen. La próxima sección cubre el límite de potencia del espectro ensanchado.

Las precauciones que necesitas dependen de la situación. Bajar la potencia, cambiar de frecuencia o modificar tu instalación de antena puede ayudar, pero aun así tienes que cumplir con las reglas.

#### Dejar espacio para los radiofaros de propagación

Reconocer un uso establecido antes de transmitir puede ayudarte a evitar interferencias. Una red de radiofaros (“beacons”) de propagación usa estas frecuencias:

> **Información clave:** Normalmente debes evitar transmitir en 14.100, 18.110, 21.150, 24.930 y 28.200 MHz porque un sistema de radiofaros (“beacon”) de propagación funciona en esas frecuencias. {{< link id="G1E10" >}}

Los radiofaros se turnan para transmitir sus indicativos (“call signs”) siguiendo un horario que se repite. Escuchar un radiofaro ubicado en un lugar conocido te ayuda a evaluar ese trayecto de radio. Un hueco en la secuencia no es necesariamente una frecuencia sin uso; puede haber un radiofaro transmitiendo que tú no escuchas.

Dale espacio a la frecuencia del radiofaro y al ancho de banda de su señal, en vez de verificar solamente si tu dial muestra uno de esos números exactos.

#### Investigar un reporte de interferencia

Un reporte de interferencia es motivo para investigar, no prueba de que alguna de las dos estaciones tenga la culpa. Trabajen juntos para rastrear el problema con las verificaciones de medición y de interferencia de RF del [Capítulo 7]({{% pageref "chpt7" %}}).

Los radioaficionados también se ayudan unos a otros a cumplir las reglas mediante un programa organizado de monitoreo:

> **Información clave:**
> - El Programa de Monitores Voluntarios está formado por radioaficionados voluntarios reclutados formalmente para monitorear las ondas en busca de violaciones a las normas. {{< link id="G2D01" >}}
> - Un objetivo del Programa de Monitores Voluntarios es animar a los radioaficionados a autorregularse y cumplir las normas. {{< link id="G2D02" >}}

Los Monitores Voluntarios tienen un papel distinto al de los examinadores voluntarios (VE), que ofrecen los exámenes de licencia. Monitorear y reportar no le da a un voluntario la autoridad de la FCC para hacer cumplir las reglas.

#### Localizar una señal sin suponer su causa

Supón que una portadora continua mantiene un repetidor transmitiendo. Si usas una antena direccional para buscar la señal de salida del repetidor, llegarás al repetidor, no necesariamente a la estación que causa el problema. Para investigar la señal original, *escucha en la entrada del repetidor*:

> **Información clave:** Para localizar una estación cuya portadora continua está bloqueando un repetidor en su área, los Monitores Voluntarios pueden comparar rumbos en la frecuencia de entrada desde sus posiciones con los de otros Monitores Voluntarios. {{< link id="G2D03" >}}

Cada rumbo da una dirección desde un punto de recepción. Trazar varias direcciones ayuda a reducir la búsqueda al área donde se cruzan, aunque los reflejos y los errores de medición pueden hacer que la ubicación sea incierta. Incluso encontrar la fuente no prueba que la interferencia sea deliberada; la causa puede ser un transmisor que se quedó pegado transmitiendo. Anota tus observaciones y sigue el proceso de reporte en vez de confrontar a nadie.

#### Cuando una regla específica no resuelve la pregunta

Si la Parte 97 no cubre una situación, de todos modos exige buena ingeniería y buenas prácticas de radioaficionado:

> **Información clave:** La FCC determina “la buena ingeniería y las buenas prácticas de radioaficionado”, tal como se aplican a la operación de una estación de radioaficionado en todos los aspectos no cubiertos específicamente por las normas de la Parte 97. {{< link id="G1B11" >}}

Los métodos de operación establecidos y la orientación técnica te ayudan a tomar una decisión sensata, pero una costumbre popular no puede estar por encima de una regla. Piensa en cómo tu decisión afecta a otras estaciones. Verifica las reglas que aplican y pide orientación si no están claras.

Los radiofaros, las transmisiones de práctica de código y las estaciones digitales con control automático tienen permisos específicos, no una exención general de las reglas.

<!-- Editorial sources, checked 2026-09-26: 47 CFR 97.101, 97.13(b), 97.303, 97.307, and 97.311; ARRL Volunteer Monitor Program; NCDXF/IARU International Beacon Project; current questions G2D01–G2D03. -->
