---
chapter: "7"
section: "7.3"
questions: ["G4D01", "G4D02", "G4D03", "G4D08", "G4D10", "G4D09", "G4D11", "G4A12", "G4A10", "G4A02"]
status: publish1
---

### Sección 7.3: Técnicas de transmisión

En SSB, tu potencia de salida de RF cambia con el nivel de audio que llega al transmisor. Un transmisor de FM produce una potencia casi constante mientras hablas o haces una pausa, pero un transmisor de SSB produce muy poca potencia durante una pausa, a menos que el micrófono capte sonido de fondo.

El ajuste de potencia del radio limita la potencia pico de la envolvente (PEP), no una salida constante a lo largo de toda la transmisión. Con un ajuste de 100 vatios, los picos de tu voz pueden llegar a ese nivel mientras que los sonidos más suaves producen menos potencia.

#### Cómo ajustar la ganancia del micrófono y el procesamiento

El habla normal contiene picos breves y fuertes y muchos sonidos más suaves, así que su potencia media está muy por debajo de su potencia pico. Empieza con el procesamiento de voz apagado y ajusta la ganancia del micrófono para una voz de conversación normal, siguiendo las instrucciones del fabricante del radio. Si tu radio tiene un medidor de ALC, busca quedarte en el rango recomendado; algo de acción del ALC en los picos de voz puede ser normal. Gritar o usar demasiada ganancia puede causar distorsión en vez de mejorar la legibilidad.

Una vez que hayas ajustado bien la ganancia del micrófono, un procesador de audio (“speech processor”) puede hacer que las partes más suaves de tu voz suenen más fuertes en relación con los picos. Esto sube la potencia media transmitida sin subir la potencia pico. El control puede estar rotulado **PROC**, **COMP** o algo parecido:

> **Información clave:**
> - El propósito de un procesador de audio en un radio es aumentar el volumen (“loudness”) aparente de las señales de voz transmitidas. {{< link id="G4D01" >}}
> - Un procesador de audio aumenta la potencia media de una señal de voz de banda lateral única (SSB). {{< link id="G4D02" >}}
> - Los efectos de un procesador de audio mal ajustado incluyen distorsión del habla, productos de intermodulación excesivos y ruido de fondo excesivo. {{< link id="G4D03" >}}

Ese nivel medio más alto puede ayudar al operador que te recibe a entenderte a través del ruido. Un procesamiento excesivo también puede amplificar los sonidos de fondo o distorsionar tu voz. Empieza con un nivel de procesamiento moderado. La meta es una voz más fácil de entender, no la lectura de potencia media más alta posible.

#### Cómo mantener tu señal dentro de la banda

Tu señal ocupa un rango de frecuencias, no solo el número que aparece en la pantalla. En el modo SSB, ese número normalmente indica la frecuencia de la portadora suprimida. La banda lateral de voz queda por encima o por debajo de ella:

* **LSB (banda lateral inferior):** La señal se extiende por debajo de la frecuencia que muestra la pantalla.
* **USB (banda lateral superior):** La señal se extiende por encima de la frecuencia que muestra la pantalla.

Por lo tanto, una señal de unos 3 kHz de ancho necesita unos 3 kHz de espacio en el lado correspondiente de la frecuencia que muestra la pantalla. Cerca del borde de una banda o del límite de tus privilegios, que la lectura de la pantalla sea legal no garantiza que toda la transmisión esté dentro de tu segmento autorizado.

Con LSB cerca del borde inferior de un segmento, la señal se extiende hacia abajo:

> **Información clave:**
> - Una señal LSB de 3 kHz, cuando la frecuencia portadora (“carrier”) visualizada se ajusta a 7.178 MHz, ocupa de 7.175 MHz a 7.178 MHz. {{< link id="G4D08" >}}
> - Cuando se utiliza LSB de 3 kHz de ancho, la frecuencia portadora (“carrier”) que se muestra debe estar al menos 3 kHz por encima del borde del segmento. {{< link id="G4D10" >}}

Si le restas 0.003 MHz a 7.178 MHz obtienes 7.175 MHz, el borde inferior del segmento superior de fonía para General en 40 metros. Si en cambio pusieras la pantalla en ese borde inferior, la banda lateral quedaría por debajo de él.

Con USB cerca del borde superior, deja el mismo espacio por encima de la frecuencia que muestra la pantalla:

> **Información clave:**
> - Una señal USB de 3 kHz con la frecuencia portadora (“carrier”) indicada ajustada a 14.347 MHz ocupa de 14.347 MHz a 14.350 MHz. {{< link id="G4D09" >}}
> - Cuando se utiliza USB de 3 kHz de ancho, la frecuencia portadora (“carrier”) que se muestra debe estar al menos 3 kHz por debajo del borde de la banda. {{< link id="G4D11" >}}

Estos ejemplos suponen una señal de 3 kHz. Si tu transmisor está ajustado para un ancho de banda mayor, deja más espacio. Deja también un margen para el error de frecuencia, y toma en cuenta las estaciones cercanas además de los bordes de la banda.

![Dos barras de frecuencia aumentan de izquierda a derecha. En banda lateral inferior, un dial ajustado a 7.178 megahercios coloca la señal de tres kilohercios por debajo de la frecuencia del dial, hasta el borde del segmento en 7.175 megahercios. En banda lateral superior, un dial ajustado a 14.347 megahercios coloca la señal por encima de la frecuencia del dial, hasta el borde del segmento en 14.350 megahercios. Cada banda lateral completa cabe dentro del segmento permitido; poner el dial de LSB en el borde inferior, o el dial de USB en el borde superior, sacaría parte de la señal fuera de él.](../../../images/s7-3-ssb-frequency-edges-es.svg)
{.img-centered .img-xlarge .img-mobile-full caption="Toda la banda lateral tiene que caber dentro de tus frecuencias permitidas, no solo el ajuste del dial."}

#### Cómo trabajar en “split”

Muchos transceptores de HF tienen dos ajustes de sintonía independientes, rotulados **VFO A** y **VFO B**. VFO significa *oscilador de frecuencia variable* (“variable frequency oscillator”). Normalmente usas la misma frecuencia para transmitir y recibir. En la *operación en “split”* (frecuencias separadas), el radio recibe con un VFO y transmite con el otro:

> **Información clave:** Un uso común de la característica de doble VFO de un transceptor es transmitir en una frecuencia y recibir en otra. {{< link id="G4A12" >}}

Cuando muchos operadores llaman a la misma estación a la vez (un *pileup*), sus transmisiones pueden tapar las respuestas de esa estación. La operación en “split” permite que los que llaman escuchen en la frecuencia de transmisión de la estación y contesten en otra.

Por ejemplo, una estación que usa USB en 14.250 MHz puede anunciar “up 5” (5 arriba). Está escuchando 5 kHz más arriba, así que tú recibes en 14.250 MHz y transmites en 14.255 MHz. Ambos ajustes de frecuencia están dentro de los privilegios de fonía de General de EE. UU. en 20 metros.

El “split” también puede hacer posible un contacto cuando los operadores tienen privilegios de transmisión diferentes. Una estación puede transmitir en una frecuencia donde tú puedes escuchar pero no puedes transmitir. Luego puede escuchar tu respuesta dentro de un segmento que tú sí puedes usar. Antes de llamar, verifica qué VFO controla la transmisión y confirma que toda tu señal va a quedar dentro de tus privilegios.

#### Operación en código Morse (CW)

El CW ofrece otra forma de enviar una señal legible cuando el SSB es difícil de copiar. Usa mucho menos ancho de banda que la voz y puede ser eficaz con poca potencia. En vez de transmitir habla, el transmisor prende y apaga una portadora para formar puntos y rayas.

Una llave manual (“straight key”) te permite controlar la duración y el espaciado de cada elemento. Con una paleta (“paddle”) y un manipulador electrónico (“keyer”), tú escoges puntos o rayas y el manipulador genera su temporización automáticamente:

> **Información clave:** La función de un manipulador electrónico es la generación automática de cadenas de puntos y rayas para operar CW. {{< link id="G4A10" >}}

Cuando transmites con una paleta, todavía tienes que formar los caracteres y dejar los espacios entre letras y palabras. El manipulador mantiene uniformes los elementos individuales a la velocidad que escojas.

La recepción en CW también ofrece otra manera de lidiar con la interferencia cercana. El CW sigue siendo legible con cualquiera de las dos bandas laterales de recepción. El ajuste **CW-R** selecciona la banda lateral opuesta, lo que puede cambiar dónde caen las señales cercanas que interfieren dentro de la banda de paso del receptor:

> **Información clave:** Un beneficio de usar la banda lateral opuesta o “inversa” cuando se recibe CW es que puede ser posible reducir o eliminar la interferencia de otras señales. {{< link id="G4A02" >}}

Más potencia puede ayudar cuando una señal limpia todavía llega muy débil a la otra estación. Un amplificador necesita sus propios ajustes y protecciones para aumentar esa potencia sin crear problemas nuevos.
