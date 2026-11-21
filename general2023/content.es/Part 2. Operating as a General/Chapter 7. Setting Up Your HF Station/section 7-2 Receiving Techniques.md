---
chapter: "7"
section: "7.2"
questions: ["G4A13", "G4A01", "G4C02", "G4A03", "G4E07", "G4A07", "G4C03", "G4C04", "G4C01", "G4C08", "G4D04", "G4D06", "G4D05", "G4D07"]
status: publish1
---

### Sección 7.2: Técnicas de recepción

Un receptor de HF puede entregarte la estación que quieres junto con estática, ruido de equipos electrónicos cercanos y otras estaciones cerca de la misma frecuencia. Si la mayor parte de tu experiencia es en FM, escuchar todos estos sonidos juntos puede resultarte extraño. En FM, la señal más fuerte tiende a imponerse; en SSB, a menudo escuchas varias señales a la vez. El ajuste correcto depende de si el problema es un receptor sobrecargado, un tono constante u otro tipo de interferencia.

#### Cuando las señales sobrecargan el receptor

Una señal fuerte puede sobrecargar el receptor, causando distorsión o haciendo que las señales más débiles sean difíciles de escuchar. Subir la ganancia no va a resolver ese problema; en cambio, reducir el nivel de la señal que llega al receptor puede ayudar.

> **Información clave:** El propósito de usar un atenuador en recepción es prevenir la sobrecarga del receptor por señales entrantes fuertes. {{< link id="G4A13" >}}

Un atenuador reduce todas las señales entrantes, incluida la estación que quieres. Si devuelve un receptor sobrecargado a su rango normal de operación, la señal deseada puede volverse más fácil de entender aunque sea más débil. Esto puede ser útil en el Field Day, donde varios transmisores pueden estar operando cerca, o siempre que señales inusualmente fuertes interfieran con la recepción.

#### Cómo reducir el ruido y la interferencia

La sobrecarga es solo una de las causas de una mala recepción. Cuando una estación cercana cae dentro de la banda de paso (“passband”) del receptor, intenta estrechar el filtro, dejándolo lo suficientemente ancho para la señal deseada. La voz necesita más ancho que el CW.

Un receptor que funciona normalmente todavía puede dejar pasar un tono no deseado, pulsos de ruido repetidos o un siseo de fondo. Los filtros de rechazo (“notch”), los supresores de ruido (“noise blanker”) y los controles de reducción de ruido atacan estos problemas distintos.

Supón que un silbido constante se superpone a la voz que intentas escuchar. Puede venir de la portadora de otra estación o de equipos electrónicos cercanos. Un filtro de rechazo (en el examen: *filtro de hendidura*) reduce un rango estrecho de frecuencias alrededor de ese tono:

> **Información clave:** El filtro de hendidura (“notch filter”) que se encuentra en muchos transceptores de HF reduce la interferencia de portadoras (“carrier”) en la banda de paso del receptor. {{< link id="G4A01" >}}

El filtro de rechazo también reduce cualquier señal deseada dentro de ese rango estrecho. Un “notch” manual te deja escoger la frecuencia; un “notch” automático encuentra y sigue un tono que interfiere.

No toda la interferencia se limita a un rango estrecho de frecuencias. Una conexión eléctrica floja o corroída puede formar arcos y crear ruido a lo largo de gran parte de la banda:

> **Información clave:**
> - La formación de arcos en una mala conexión eléctrica puede causar interferencia que ocupa una amplia gama de frecuencias. {{< link id="G4C02" >}}
> - Un supresor de ruido (“noise blanker”) funciona reduciendo la ganancia del receptor durante el pulso de ruido. {{< link id="G4A03" >}}

El cambio rápido de corriente durante cada chispa produce un breve pulso de energía repartido a lo largo de muchas frecuencias. Un supresor de ruido reduce el efecto de estos pulsos. El receptor regresa a su ganancia normal entre un pulso y otro. Esto puede reducir el ruido impulsivo de los sistemas de ignición, de las líneas eléctricas que chispean o de las verjas eléctricas, pero no está pensado para un tono continuo ni para un siseo constante. Si sospechas de una falla en una línea eléctrica, repórtala a la compañía de energía eléctrica en lugar de inspeccionar o reparar el equipo tú mismo.

Los sistemas de ignición no son las únicas fuentes de ruido en un vehículo:

> **Información clave:** El sistema de carga de la batería, el sistema de suministro de combustible y las computadoras del vehículo pueden crear interferencia en la recepción a un transceptor de HF instalado en un vehículo. {{< link id="G4E07" >}}

Parte de esta interferencia consiste en pulsos; otras fuentes producen un zumbido o un chillido constante. El ruido que sigue la velocidad del motor, o que empieza y se detiene cuando un equipo cercano se prende o se apaga, puede ayudarte a identificar la fuente.

Un ruido de fondo más constante requiere otro enfoque. La reducción de ruido (“noise reduction”), a menudo rotulada **NR**, usa procesamiento digital para reducir el ruido en el audio recibido. Intenta preservar el habla mientras suprime el ruido, pero un procesamiento más fuerte también puede alterar la señal deseada:

> **Información clave:** Cuando se aumenta el nivel del control de reducción de ruido (“noise reduction”) en un receptor, las señales recibidas pueden distorsionarse. {{< link id="G4A07" >}}

Empieza con un nivel bajo y súbelo solo mientras la voz se vuelva más fácil de entender. Compara con el control apagado; un fondo más silencioso no es una mejora si las palabras se vuelven más difíciles de seguir.

#### Cuando la RF se mete en los equipos de audio

Los controles del receptor no pueden corregir todos los sonidos que salen de las bocinas de la estación. La RF puede entrar en un dispositivo de audio aparte, como unas bocinas amplificadas de computadora, donde el amplificador puede actuar como un detector accidental y convertir la RF en sonido. Ese sonido nunca pasa por los filtros de tu receptor. El transmisor que interfiere puede ser el tuyo o el de otra estación cercana.

Lo que escuchas puede ayudarte a identificar el tipo de transmisión:

> **Información clave:**
> - La interferencia de RF de un transmisor de fonía en banda lateral única puede producir voz distorsionada en un dispositivo de audio. {{< link id="G4C03" >}}
> - La interferencia de RF de un transmisor de CW puede producir un zumbido o chasquido intermitente en un dispositivo de audio. {{< link id="G4C04" >}}

La solución depende de por dónde entra la RF o dónde se detecta:

> **Información clave:**
> - Un condensador en derivación (“bypass capacitor”) puede ser útil para reducir la interferencia de RF en los circuitos de audiofrecuencia. {{< link id="G4C01" >}}
> - Colocar un inductor de ferrita (“choke”) en un cable de audio puede reducir la interferencia de RF causada por la corriente en modo común en ese cable. {{< link id="G4C08" >}}

Un capacitor (en el examen: condensador) de derivación (“bypass”) bien escogido puede desviar la RF lejos de un punto sensible del circuito de audio. El capacitor tiene menor reactancia en RF que en las frecuencias de audio. Eso le permite reducir la interferencia sin afectar mucho el audio deseado.

La RF también puede llegar al equipo como corriente en modo común en un cable de audio. Un inductor de ferrita (“choke”) puede añadirle impedancia a esa corriente sin cambiar el circuito dentro del equipo.

El valor y la ubicación del capacitor importan, y un “choke” tiene que ser eficaz en la frecuencia que interfiere. Deja las modificaciones internas a alguien que conozca el circuito y sus peligros.

#### Cómo entender las lecturas del medidor S

Escuchar te dice si una señal se entiende. El medidor S (“S meter”) te da otro dato: la intensidad con la que se recibe. La escala va de S1 a S9, seguida de lecturas en decibeles por encima de S9, como “20 sobre S9”.

> **Información clave:**
> - Un medidor S (“S meter”) mide la intensidad de la señal recibida. {{< link id="G4D04" >}}
> - Una unidad S representa típicamente un cambio de 6 dB en la fuerza de la señal. {{< link id="G4D06" >}}
> - Una señal que lee 20 dB sobre S9 es 100 veces más potente que una que lee S9, suponiendo que el medidor S esté correctamente calibrado. {{< link id="G4D05" >}}
> - La potencia de salida de un transmisor debe aumentarse aproximadamente 4 veces para cambiar la lectura del medidor S en un receptor distante de S8 a S9. {{< link id="G4D07" >}}

Con 6 dB por unidad S, una señal S9 representa unas cuatro veces la potencia recibida de una S8 y dieciséis veces la de una S7. Por lo tanto, cambios pequeños en esta escala pueden representar cambios grandes en la potencia. Cada aumento de 10 dB multiplica la potencia por diez, así que 20 dB corresponden a $10 \times 10 = 100$ veces la potencia. De igual manera, aumentar la salida del transmisor de 100 a 400 vatios es un cambio de aproximadamente 6 dB. Si las demás condiciones no cambian, eso equivale a más o menos una unidad S adicional en el receptor distante.

![Un niño de caricatura sonríe con dulzura y levanta un dedo índice, como si acabara de entender la explicación.](../../../images/illus/s7-2-understanding-child.svg)
{.img-xsmall .float-right .mb-1}

Los medidores S reales varían, así que las lecturas son más útiles para comparar señales en el mismo receptor sin cambiarle los ajustes. Te pueden ayudar a comparar antenas o a observar el desvanecimiento (“fading”).

La intensidad de la señal también es independiente de la legibilidad. En un reporte de fonía de “52”, el 5 significa perfectamente legible y el 2 significa muy débil. Puede que logres completar un contacto sin aumentar la potencia, aun cuando el número de intensidad de la señal sea bajo.

#### Escucha primero

Puedes empezar antes de obtener tu licencia General escuchando señales de radioaficionados en HF. Prueba un control a la vez y juzga el resultado según qué tan bien puedes seguir la señal.

Escuchar también te ayuda a no interrumpir un contacto. Una pausa no significa que una frecuencia esté libre, sobre todo si solo puedes escuchar un lado de una conversación. Escucha lo suficiente para saber qué está pasando antes de transmitir.

El operador que recibe tu transmisión enfrenta muchos de estos mismos problemas. Tu elección del nivel de audio, el ancho de banda y la frecuencia puede hacerle el trabajo más fácil o más difícil.
