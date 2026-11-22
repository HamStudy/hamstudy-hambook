---
chapter: "9"
section: "9.1"
questions: ["G1A01", "G1A08", "G1A11", "G1A05", "G1A09", "G1A02", "G1A03", "G1A07", "G1A10", "G1E02"]
status: publish1
---

### Sección 9.1: Privilegios de frecuencia de la clase General

Una licencia General te da acceso a muchas más frecuencias y modos de HF, pero el rango de sintonía de un radio no es una guía de tus privilegios. Algunas frecuencias requieren otra clase de licencia, y otras permiten CW o datos, pero no voz. Verifica tanto la frecuencia como el tipo de emisión antes de transmitir.

Una tabla de bandas de radioaficionado actualizada (“band chart”) reúne esos dos tipos de permiso. Los límites por clase de licencia que muestra la tabla provienen de las reglas de la Comisión Federal de Comunicaciones (FCC); los lugares sugeridos para actividades específicas provienen de planes de banda voluntarios.

#### Cómo leer los límites por clase de licencia

En varias bandas muy utilizadas, los privilegios General cubren solo una parte de la atribución de radioaficionados:

> **Información clave:**
> - Los licenciados de categoría General no pueden transmitir en porciones de las bandas de 80, 40, 20 y 15 metros. {{< link id="G1A01" >}}
> - Las bandas de HF que tienen segmentos asignados exclusivamente a los licenciados Amateur Extra son 80, 40, 20 y 15 metros. {{< link id="G1A08" >}}

Estas afirmaciones no significan que toda frecuencia no disponible para un General sea exclusiva de los Extra. Algunas también están disponibles para operadores que tienen licencia Advanced.

Para la voz, hay un patrón útil:

> **Información clave:** Cuando a los licenciatarios de categoría General no se les permite utilizar toda la porción de voz de una banda, la porción de frecuencia superior está disponible para ellos. {{< link id="G1A11" >}}

Por ejemplo, el segmento de fonía completo de 20 metros es 14.150–14.350 MHz; los privilegios General cubren *la parte superior, 14.225–14.350 MHz*. En el segmento superior de fonía de 40 metros, los privilegios General comienzan en 7.175 MHz:

> **Información clave:** Un licenciado de categoría General tiene prohibido operar como operador de control en transmisiones de 7.125 MHz a 7.175 MHz. {{< link id="G1A05" >}}

Ese intervalo de 40 metros está disponible para operadores Advanced y Amateur Extra. Escuchar una estación allí no autoriza a un operador General a contestarle en la misma frecuencia.

#### Cómo verificar una frecuencia en la práctica

Supón que escuchas una estación de voz en 21.300 MHz (21,300 kHz). Primero identifica la banda: 21.000–21.450 MHz es la banda de radioaficionado de 15 metros. Luego verifica el segmento de fonía General, que va de 21.275 a 21.450 MHz:

> **Información clave:** La frecuencia de 21300 kHz (21.300 MHz) está dentro de la porción de la categoría General de la banda de 15 metros. {{< link id="G1A09" >}}

Está bien adentro de ese segmento de fonía, así que una señal de banda lateral única (SSB) de ancho normal cabe allí. Cerca de un borde, verifica que toda la señal quede dentro de tus privilegios, como se explica en la [Sección 7.3]({{% pageref "7.3" %}}).

#### Verifica el modo además de la banda

La banda de 30 metros tiene solo 50 kHz de ancho, de 10.100 a 10.150 MHz. Los privilegios de radioaficionado de EE. UU. en esa banda permiten CW y las emisiones de RTTY/datos autorizadas, pero excluyen otras dos categorías de emisión:

> **Información clave:**
> - Está prohibido el uso de fonía en la banda de 30 metros. {{< link id="G1A02" >}}
> - Está prohibida la transmisión de imágenes en la banda de 30 metros. {{< link id="G1A03" >}}

En la operación habitual, trata los 30 metros como una banda de CW y de datos autorizados, *no como un lugar para voz ni para un modo de imagen como la televisión de barrido lento (SSTV)*.

La CW tiene un permiso más amplio en la mayoría de las bandas: los operadores de control generalmente pueden usarla dondequiera que tengan privilegios de frecuencia, sujeto a cualquier restricción especial. En 10 metros, un operador General tiene acceso a *toda la banda*:

> **Información clave:** Las estaciones con un operador de control de categoría General pueden transmitir emisiones de CW en toda la banda de 10 metros. {{< link id="G1A07" >}}

Eso significa 28.000–29.700 MHz para CW. No hace que todo ese rango esté disponible para fonía; los privilegios de fonía e imagen en 10 metros comienzan en 28.300 MHz.

#### Las disposiciones particulares de 60 metros

La atribución de 60 metros de EE. UU. cambió el 13 de febrero de 2026. Ahora incluye un rango continuo de **5351.5 a 5366.5 kHz**, más cuatro canales separados. Una tabla antigua que muestre solo cinco canales ya no es suficiente. Para la versión más reciente de este libro, visita [hambook.org](https://hambook.org).

Para los cuatro canales separados, estas son las frecuencias centrales de cada canal y los ajustes correspondientes de portadora suprimida en banda lateral superior (USB):

| Centro del canal (kHz) | Frecuencia en el dial en USB (kHz) |
|---|---|
| 5332.0 | 5330.5 |
| 5348.0 | 5346.5 |
| 5373.0 | 5371.5 |
| 5405.0 | 5403.5 |

Las dos columnas describen el mismo canal de maneras distintas. El ajuste del dial en USB está 1.5 kHz por debajo del centro del canal porque el audio desplaza la señal transmitida por encima de la portadora suprimida. En CW, en cambio, la portadora transmitida va en el centro del canal. Sigue las instrucciones de tu radio para cada modo, de manera que la frecuencia que muestra produzca la frecuencia de RF requerida.

Los cuatro canales separados permiten fonía en USB, CW y las emisiones de RTTY/datos especificadas. En el segmento continuo, las emisiones permitidas de fonía, CW, RTTY y datos siguen sujetas a las reglas técnicas aplicables. En cualquiera de las dos modalidades, toda la señal debe mantenerse dentro del espectro autorizado y *no debe exceder 2.8 kHz de ancho de banda*. El segmento continuo y los cuatro canales tienen límites de potencia diferentes, que se cubren en la próxima sección. En particular, el antiguo canal centrado en 5358.5 kHz ahora queda dentro del nuevo segmento de menor potencia.

#### Repetidores en 10 metros

Algunos contactos en 10 metros usan repetidores en vez de un trayecto directo entre los dos operadores. La operación de repetidores tiene su propia restricción de frecuencia:

> **Información clave:** La porción de la banda de 10 metros disponible para el uso de repetidores es la porción por encima de 29.5 MHz. {{< link id="G1A10" >}}

Tanto la frecuencia de recepción como la de transmisión del repetidor tienen que estar permitidas para ese uso. Usa el par de frecuencias publicado del repetidor y la información de coordinación local en vez de escoger un desplazamiento (“offset”) arbitrario.

Un repetidor también puede enlazar dos bandas distintas. En ese caso, la estación del usuario y el repetidor tienen cada uno un operador de control con los privilegios apropiados:

> **Información clave:** Un repetidor de 10 metros puede retransmitir la señal de 2 metros de una estación con un operador de control de categoría Technician solo si el operador de control del repetidor de 10 metros tiene una licencia de al menos categoría General. {{< link id="G1E02" >}}

El Technician está transmitiendo en 2 metros, donde ese operador tiene privilegios. El repetidor hace una transmisión aparte en 10 metros bajo la autoridad de su propio operador de control.

#### Rangos de referencia en MF y HF

La siguiente tabla resume los privilegios General comunes para una estación en los **48 estados contiguos de Estados Unidos**, en MHz. La CW también puede usarse en los rangos de fonía/imagen que se muestran. Fíjate en los huecos: el permiso para CW no cruza un intervalo de frecuencias que no está disponible para tu clase de licencia.

| Banda | CW | RTTY/datos | Fonía/imagen |
|---|---|---|---|
| 160 m | 1.800–2.000 | 1.800–2.000 | 1.800–2.000 |
| 80/75 m | 3.525–3.600; 3.800–4.000 | 3.525–3.600 | 3.800–4.000 |
| 60 m | Canales especiales y segmento descritos arriba | Canales especiales y segmento descritos arriba | Fonía según las reglas especiales de 60 metros; sin imagen |
| 40 m | 7.025–7.125; 7.175–7.300 | 7.025–7.125 | 7.175–7.300 |
| 30 m | 10.100–10.150 | 10.100–10.150 | No permitido |
| 20 m | 14.025–14.150; 14.225–14.350 | 14.025–14.150 | 14.225–14.350 |
| 17 m | 18.068–18.168 | 18.068–18.110 | 18.110–18.168 |
| 15 m | 21.025–21.200; 21.275–21.450 | 21.025–21.200 | 21.275–21.450 |
| 12 m | 24.890–24.990 | 24.890–24.930 | 24.930–24.990 |
| 10 m | 28.000–29.700 | 28.000–28.300 | 28.300–29.700 |

Algunas áreas geográficas tienen disposiciones distintas. **En Puerto Rico**, por ejemplo, una estación con operador de control General también puede transmitir fonía e imagen de **7.075 a 7.100 MHz**, además del segmento de 7.175 a 7.300 MHz que aparece en la tabla. Esta autorización corresponde a estaciones de la Región 2 al sur de 20° de latitud norte, según las [Secciones 97.305(c)](https://www.ecfr.gov/current/title-47/chapter-I/subchapter-D/part-97/subpart-D/section-97.305) y [97.307(f)(11)](https://www.ecfr.gov/current/title-47/chapter-I/subchapter-D/part-97/subpart-D/section-97.307). Toda la señal debe quedar dentro del segmento autorizado. Esta disposición no amplía los privilegios General al intervalo de 7.125 a 7.175 MHz.

Las atribuciones aparte de 630 y 2200 metros también tienen [requisitos especiales en la Sección 97.303(g)](https://www.ecfr.gov/current/title-47/chapter-I/subchapter-D/part-97/subpart-D/section-97.303) que no se resumen aquí.

Mantén una tabla de bandas actualizada cerca de tu posición de operación y verifica las frecuencias que no conozcas antes de transmitir. Una vez que la frecuencia y el modo estén permitidos, el próximo límite que debes verificar es la potencia y la instalación de antena que piensas usar.

<!-- Editorial sources, checked 2026-09-26: 47 CFR 97.301, 97.303, 97.305, 97.307, 97.205; Federal Register 2026-00587 (effective 2026-02-13). Puerto Rico 40-meter note checked 2026-11-21: 47 CFR 97.301(d), 97.305(c)(3)(v), and 97.307(f)(11). -->
