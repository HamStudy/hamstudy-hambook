---
chapter: "9"
section: "9.2"
questions: ["G1C11", "G1C02", "G1C05", "G1C06", "G1C01", "G1C03", "G1C04", "G1B01", "G1B06"]
status: publish1
---

### Sección 9.2: Límites de potencia y de antenas

Una frecuencia puede estar disponible para tu clase de licencia sin que lo esté la potencia que piensas usar. La mayoría de las bandas conocidas de MF y HF comparten un mismo límite general de potencia del transmisor, pero algunas tienen límites más bajos. En 60 metros, la ganancia de la antena también importa.

La regla de potencia mínima presentada en el [Capítulo 7]({{% pageref "chpt7" %}}) sigue aplicando: no uses más potencia que la necesaria para llevar a cabo la comunicación. Un máximo es un límite, no un ajuste recomendado.

#### Qué mide el límite de potencia

La potencia eléctrica de entrada de un amplificador, su salida de RF y la potencia radiada en una dirección particular son cantidades diferentes. Para el límite general del transmisor, la Comisión Federal de Comunicaciones (FCC) usa la medida de la salida de RF. Para un operador de control General, el máximo usual es de *1,500 vatios PEP de salida*, a menos que aplique una regla más restrictiva.

> **Información clave:**
> - Las normas de la FCC que regulan la potencia máxima del transmisor especifican la salida PEP del transmisor. {{< link id="G1C11" >}}
> - La potencia máxima del transmisor en la banda de 12 metros es de 1500 vatios PEP de salida. {{< link id="G1C02" >}}
> - El límite de potencia del transmisor en la banda de 28 MHz para un operador de control de categoría General es de 1500 vatios PEP de salida. {{< link id="G1C05" >}}
> - El límite de potencia del transmisor en la banda de 1.8 MHz es de 1500 vatios PEP de salida. {{< link id="G1C06" >}}

En banda lateral única (SSB), el límite aplica a los picos de voz que se explicaron en la [Sección 7.3]({{% pageref "7.3" %}}). Una lectura promedio baja en el medidor no demuestra que esos picos estén por debajo del límite.

Las especificaciones del equipo, los requisitos de exposición a RF y cualquier restricción especial de operación pueden requerir un ajuste más bajo.

#### El límite más bajo en 30 metros

La banda de 30 metros tiene un límite más bajo de salida del transmisor en todo su rango de 10.100–10.150 MHz:

> **Información clave:** La potencia máxima del transmisor que una estación de radioaficionado puede utilizar en 10.140 MHz es de 200 vatios PEP de salida. {{< link id="G1C01" >}}

#### Potencia y ancho de banda en 60 metros

Los cuatro canales de 60 metros y el segmento continuo presentados en la sección anterior comparten un límite de ancho de banda:

> **Información clave:** El máximo ancho de banda permitido para las transmisiones en USB en la banda de 60 metros es de 2.8 kHz. {{< link id="G1C03" >}}

La regla actual también aplica ese *máximo de 2.8 kHz* a las demás emisiones permitidas en 60 metros. Ajusta el transmisor al ancho de banda permitido en vez de suponer que una configuración predeterminada (“preset”) normal de SSB o de datos cabe.

En esta banda, la potencia se especifica como **potencia radiada efectiva (ERP)**, y no solo como la salida del transmisor. Por lo tanto, la ganancia de la antena afecta cuánta potencia de transmisor puedes usar.

La tabla da los límites de potencia vigentes cuando se publicó este libro.

| Operación en 60 metros | Potencia radiada máxima |
|---|---|
| Cuatro canales centrados en 5332.0, 5348.0, 5373.0 y 5405.0 kHz | 100 vatios ERP |
| Segmento continuo de 5351.5 a 5366.5 kHz | 9.15 vatios ERP, equivalente a 15 vatios EIRP |

La ERP usa un dipolo de media onda como antena de referencia. La **potencia isotrópica radiada equivalente (EIRP)** usa una antena isotrópica: una fuente ideal que radia por igual en todas las direcciones. La [Sección 1.5]({{% pageref "1.5" %}}) presentó estas referencias de ganancia. Las dos cifras de la segunda fila expresan el mismo límite con referencias distintas.

Para el cálculo de 60 metros de la FCC, multiplica la PEP del transmisor por la ganancia de la antena relativa a un dipolo. A un dipolo se le asigna un factor de ganancia de 1, o 0 dBd. Si otra antena tiene 3 dBd de ganancia, su factor de ganancia es aproximadamente 2. En el segmento continuo, un ajuste de 4.5 vatios produciría entonces unos 9 vatios ERP, por debajo del límite de 9.15 vatios. Deja margen para la incertidumbre en las medidas de ganancia y de potencia, en vez de escoger un ajuste que pueda exceder el límite.

Ese cálculo necesita un valor de ganancia documentado:

> **Información clave:** Cuando operas en la banda de 60 metros, si estás usando una antena que no sea un dipolo, debes mantener un registro de la ganancia de tu antena. {{< link id="G1C04" >}}

El registro puede basarse en los datos de ganancia del fabricante o en un cálculo apropiado. Verifica si un valor publicado está en dBd o en dBi antes de usarlo.

#### Altura de la antena y requisitos de aviación

Una antena puede ser eléctricamente adecuada y aun así requerir aprobación por su altura o su ubicación.

> **Información clave:** La altura máxima sobre el nivel del suelo de una estructura de antena que no está junto a un aeropuerto de uso público, sin necesidad de notificar a la Administración Federal de Aviación (FAA) y de registrarla ante la FCC, es generalmente de 200 pies. {{< link id="G1B01" >}}

El requisito basado en la altura generalmente aplica a estructuras de *más de 200 pies sobre el nivel del suelo*. Las estructuras más bajas que estén cerca de aeropuertos también pueden requerir notificación y registro. Mide la estructura completa, incluida cualquier antena montada encima, y no solo el largo de las secciones de la torre.

Antes de construir, verifica los criterios de la FAA y de la FCC para el lugar, junto con los requisitos de construcción y de zonificación aplicables. Los requisitos de señalización e iluminación, cuando se imponen, dependen de esa revisión.

#### Reglas estatales y locales sobre antenas

Las reglas locales pueden regular la seguridad, la ubicación, la altura y la apariencia de una instalación. La política federal limita hasta dónde pueden llegar esas restricciones:

> **Información clave:** Se permite a los gobiernos estatales y locales regular las estructuras de las antenas de radioaficionado en estas condiciones: las comunicaciones de Servicio de Radioaficionados deben ser razonablemente acomodadas, y las normas deben constituir el mínimo práctico para acomodar un propósito legítimo de la entidad estatal o local. {{< link id="G1B06" >}}

Este principio proviene de la decisión PRB-1 de la FCC y está recogido en la Sección 97.15(b). No garantiza que se apruebe toda antena propuesta.

Las condiciones restrictivas privadas en las escrituras, los contratos de arrendamiento y los reglamentos de las asociaciones de residentes son un asunto aparte; por lo general, PRB-1 no tiene prioridad sobre ellos. Verifica tanto los requisitos públicos como cualquier restricción privada que aplique a la propiedad.

Cumplir con un límite de potencia del transmisor no demuestra por sí solo que una instalación sea segura, ni elimina la obligación de evitar interferencias perjudiciales a otros servicios.

<!-- Editorial sources, checked 2026-09-26: 47 CFR 97.3(b)(9), 97.313, 97.307(f)(14), 97.15, and Part 17; FCC PRB-1, 101 FCC 2d 952 (1985); Federal Register 2026-00587. -->
