---
chapter: "3"
section: "3.4"
questions: ["G7C06", "G8B09", "G7C11", "G7C09", "G7C10"]
status: publish1
---

### Sección 3.4: Procesamiento digital de señales

Si alguna vez has comparado un transceptor moderno con un radio analógico más viejo, puede que hayas notado algunas diferencias. Los radios modernos logran mejor que las señales débiles suenen más claras y cambian al instante entre distintos tipos de filtro con solo oprimir un botón. También ofrecen funciones como el filtro de rechazo automático (“auto notch”), que parecen casi mágicas comparadas con los radios más viejos. La tecnología clave detrás de estas capacidades es el procesamiento digital de señales (DSP), que añade procesamiento por computadora a los circuitos analógicos que un radio todavía necesita.

#### Filtros DSP: opciones flexibles

Una de las aplicaciones más importantes del DSP es el filtrado avanzado:

> **Información clave:** Una ventaja de los filtros DSP en comparación con los filtros analógicos es que se puede crear una amplia gama de anchos de banda y formas de filtro. {{< link id="G7C06" >}}

Los filtros analógicos tradicionales pueden ser fijos, conmutables o ajustables. El DSP hace práctica una amplia variedad de respuestas al procesar matemáticamente muestras numéricas de la señal. El mismo hardware de procesamiento puede crear un filtro de CW de 200 Hz, un filtro de SSB de 2.8 kHz o muchas opciones intermedias, con solo cambiar los cálculos. Ofrecer todas esas opciones con filtros analógicos separados requeriría más componentes.

##### Cómo escoger el ancho de banda adecuado

Este es un principio clave para una buena recepción:

> **Información clave:** Es bueno ajustar el ancho de banda del receptor al ancho de banda del modo de operación porque provee la mejor relación señal/ruido. {{< link id="G8B09" >}}

¿Qué pasa a medida que cambias el ancho del filtro?
- **Demasiado ancho**: deja entrar ruido innecesario y reduce la relación señal/ruido
- **Demasiado estrecho**: puede distorsionar la señal, haciendo que suene apagada o cortando información
- **Adecuado**: deja entrar la señal deseada y rechaza el ruido fuera de su ancho de banda

Por ejemplo, una señal de CW estrecha no necesita la banda de paso amplia que se usa para voz. Estrechar esa banda de paso puede dejar fuera el ruido y conservar la señal de CW. En cambio, para una señal de voz, una banda de paso demasiado estrecha elimina partes del habla junto con el ruido.

![Ambas gráficas muestran la frecuencia aumentando de izquierda a derecha. Una señal estrecha de código Morse, o CW, cabe dentro de un filtro estrecho. Un filtro más ancho, marcado con bordes discontinuos, dejaría entrar ruido adicional fuera de la señal deseada. La señal de voz, más amplia, necesita un filtro más ancho para incluir todas sus frecuencias. Aquí, los bordes estrechos discontinuos atraviesan la señal de voz, lo que muestra que se perdería parte de la información deseada. Un filtro adecuado deja pasar la señal deseada sin admitir un rango de frecuencias innecesariamente amplio.](../../../images/s3-4-receiver-filter-width-es.svg)
{.img-centered .mw-70 .img-mobile-full caption="El recuadro sólido muestra un ancho de filtro adecuado; los bordes discontinuos muestran una mala elección. Demasiado ancho deja entrar ruido adicional; demasiado estrecho elimina información deseada."}

En un modo digital por computadora, el radio puede dejar pasar un rango más amplio que contenga varias señales mientras el programa filtra de forma estrecha cada señal que decodifica. La banda de paso del radio y el ancho de banda del decodificador no tienen que ser idénticos. La [Sección 7.2]({{% pageref "7.2" %}}) aplica estas decisiones a los controles del receptor.

#### Radio definido por software

> **Información clave:** El filtrado, la detección y la modulación son todas funciones que se llevan a cabo por software en un radio definido por software (“SDR”). {{< link id="G7C11" >}}

En un radio definido por software (SDR), el software realiza funciones que, de otro modo, quedarían fijadas por el diseño del circuito. Es útil imaginarlo como una computadora con una entrada de antena, pero el radio físico sigue siendo importante. Un convertidor analógico-digital (ADC) convierte en números los valores muestreados de la señal. El software puede filtrar esos valores, detectar la información que llevan o crear la modulación para un transmisor. Un convertidor digital-analógico (DAC) produce una salida analógica cuando hace falta, como el audio para una bocina. El radio todavía necesita filtros y amplificadores alrededor de esos convertidores.

![La señal recibida viaja desde la antena y los circuitos analógicos de entrada hasta un convertidor analógico-digital, o ADC, que convierte las muestras de la señal en números. Luego, el procesamiento digital de señales filtra esos números y recupera la información que lleva la señal. Después, un convertidor digital-analógico convierte los datos de audio procesados de nuevo en una señal analógica, y un amplificador de audio alimenta la bocina. Unas flechas conectan las etapas en ese orden. El procesamiento digital está en el medio del recorrido, con circuitos analógicos antes y después.](../../../images/s3-4-dsp-signal-path-es.svg)
{.img-centered .mw-70 .img-mobile-full caption="Algunos radios convierten la RF directamente; otros primero la desplazan a una frecuencia más baja. Ambos siguen necesitando hardware analógico."}

#### Señales I y Q: la base técnica

Los radios DSP modernos usan una técnica especial con señales I y Q:

> **Información clave:**
> - La diferencia de fase entre las señales de RF I y Q que utilizan los equipos de radio definidos por software (“SDR”) para la modulación y demodulación es de 90 grados. {{< link id="G7C09" >}}
> - Una ventaja de utilizar modulación I-Q con radios definidos por software (“SDR”) es que se pueden crear todos los tipos de modulación con el procesamiento apropiado. {{< link id="G7C10" >}}

Los componentes “I” (en fase, “in-phase”) y “Q” (en cuadratura, “quadrature”) usan direcciones de referencia separadas por 90 grados. ¿Recuerdas los conceptos de fase de la [Sección 1.2]({{% pageref "1.2" %}})? Las dos series de valores nos dicen cuánto de cada componente está presente; no son necesariamente copias idénticas de una forma de onda separadas por un retraso.

![El eje horizontal I y el eje vertical Q se encuentran en ángulo recto, a 90 grados. Partiendo de su origen común, muévete hacia la derecha según el componente I y luego hacia arriba según el valor Q. Una flecha diagonal conecta el origen con ese punto final y representa la señal combinada. Su longitud representa la amplitud, y su ángulo con respecto al eje I representa la fase. Cambiar I o Q puede cambiar tanto la longitud como el ángulo de la señal combinada.](../../../images/s3-4-iq-components-es.svg)
{.img-centered .mw-60 .img-mobile-full caption="I y Q usan direcciones de referencia separadas por 90°. Sus valores determinan el tamaño y el ángulo de la señal combinada."}

Por ejemplo, un valor positivo de I por sí solo apunta a lo largo del eje I. Añadir un valor positivo de Q cambia tanto el tamaño como el ángulo de la señal combinada. Cambiar estos valores con el tiempo le permite al radio controlar la amplitud y la fase.

Al manipular matemáticamente las señales I y Q, el mismo hardware puede generar AM, FM, SSB, PSK, FSK u otros tipos de modulación dentro de las capacidades de ese hardware. Por eso los transceptores modernos pueden cambiar de modo al instante y admitir nuevos modos digitales mediante actualizaciones de firmware.

#### Beneficios prácticos del DSP

La tecnología DSP ofrece varias ventajas para la operación en radioafición:

**Filtrado adaptativo**: los filtros DSP pueden ajustar sus características automáticamente, crear varios filtros de rechazo (“notch”) a la vez o seguir una interferencia que se mueve.

**Reducción de ruido**: el DSP puede distinguir entre el ruido y las señales deseadas, y a menudo reduce parte del ruido mientras conserva la señal que quieres escuchar. Un ajuste demasiado agresivo puede distorsionar el audio deseado, y el DSP no puede restaurar de forma confiable la información que se perdió en una etapa anterior sobrecargada.

**Análisis en tiempo real**: muchos radios con DSP ofrecen visualizadores en cascada (“waterfall”) que muestran de forma visual la actividad de la banda y los tipos de señal.

Algunos radios también usan DSP para decodificar mensajes digitales. Puedes volver a usar más adelante los mismos ajustes de filtro digital, aunque los circuitos analógicos del radio se desvíen con el tiempo o la temperatura.
