# Guía de traducción — General Class HamBook (español de Puerto Rico)

This guide governs the Spanish translation in `content.es/`. The audience is
Spanish-speaking ham radio students in **Puerto Rico** preparing for the US
General (Element 3) exam. When a term or phrasing is ambiguous across Spanish
dialects, use what Puerto Rico hams actually say. When a term appears in an
exam question, stay consistent with the official Spanish pool (`pool.es.json`,
HamStudy `E3_2023_es`) so the reader recognizes the exam wording.

## 1. Mechanics (do not break the build)

- **Same tree, same file names.** `content.es/` mirrors `content/` exactly,
  keeping the English directory and file names. The importer fails if the
  structure or the `questions:` lists differ.
- **Frontmatter:** translate only `title:` (when present). Leave `slug`,
  `section`, `chapter`, `questions`, `status`, `epubtype`, `pagebreak`,
  `fontsize`, `cascade`, etc. exactly as in English.
- **Shortcodes:** keep `{{< link id="G9A04" >}}`, `{{% pageref "4.3" %}}`,
  `{{< web-only >}}`, `{{< print-only >}}`, `{{< audiobook-only >}}`,
  `{{< questionList >}}`, etc. byte-for-byte. Translate only human-readable
  attribute values such as `caption="..."`.
- **Images:** translate alt text and `caption="..."`. Images that contain
  English text have a Spanish copy named `<name>-es.svg`; point to the `-es`
  file (list in section 7). Keep the CSS classes `{.img-centered ...}`.
- **Math:** keep LaTeX intact. Translate words inside `\text{...}` only when
  they are words (not unit symbols). Keep `\Omega`, `\cdot`, etc.
- **Numbers:** Puerto Rico follows US conventions: decimal **point** and comma
  for thousands (`7.150 MHz`, `1,000 pies`). Never change `.` to `,` in
  numbers. Keep US customary units where the English uses them (pies,
  pulgadas, millas); FCC rules are written in feet. Add a metric equivalent
  only if the English gives one.
- **Unit names** (spelled out): voltios, amperios, vatios, ohmios, faradios,
  henrios, hercios (but write the symbol — Hz, kHz, MHz — almost always),
  decibelios → use "dB" / "decibeles". Symbols (V, A, W, Ω, dB, dBm, dBi)
  unchanged.
- **Headings:** `# Parte 1: ...`, `## Capítulo 4: ...`, `### Sección 4.2: ...`.
- **Key Information blocks:** `> **Información clave:**` (exactly this,
  lowercase *clave*). The sentence(s) in a Key Information block restate an
  exam question and its correct answer: base them on the Spanish pool wording
  given in the pool-pairs file for that section, adjusted to read as an accurate
  statement. Preserve conditions such as center-tapped transformers, frequency
  separations, and whose behalf a message is sent on; matching words must not
  reverse or broaden a claim. For a source-pool error, teach the correct meaning,
  record the exception in section 8, and add a reader-facing clarification when
  the displayed pool could mislead. Keep the `{{< link id=... >}}` after the sentence.
- **Typography:** Spanish opening marks `¿ ¡`. Use curly double quotes “ ”
  (as the pool does), not « ». The em dash (—) is fine for asides; don't
  overuse it. Capitalize only the first word of headings and titles (Spanish
  style), except proper nouns.

## 2. Voice and register

- Address the reader as **tú** (conversational, like the English and like the
  Spanish Technician HamBook). Never *vosotros*.
- Keep the English text's tone: friendly, direct, a teacher talking to an
  adult learner. Preserve its teaching sequence, key information, and
  paragraph and list structure; don't drop content. Add a concise
  clarification when needed to correct a pool error or explain a
  Puerto Rico-specific rule; document the source and reason in the review.
  Avoid unrelated additions and jokes.
- Prefer natural Spanish sentence order over word-for-word calques. Avoid
  anglicisms that aren't actually used in PR (e.g. "aplicar" for "apply for
  a license" → "solicitar"; "eventualmente" meaning "finally" → "con el
  tiempo"; "remover" → "quitar/eliminar"; "en orden de" → "para").
- Idioms: translate the meaning, not the words. If an English pun or idiom
  doesn't survive, write a natural equivalent sentence.

## 3. Terminology policy

Evidence must distinguish the Spanish pool (`pool.es.json`), writing by Puerto
Rican radio amateurs, and broader Puerto Rican technical usage. Sources linked
below attest particular terms; they do not establish which term is most common
across the community. English and Spanish terms coexist in local writing.
Do not infer that a Spanish term is foreign to Puerto Rico merely because a
club or magazine uses an English name. PR hams code-switch freely, and English
terms used in Spanish are treated as **masculine** nouns (el radio, el
repetidor, el net, el coaxial, el power supply, el breaker, el upgrade).

Rules:

1. **Use exam wording inside Key Information blocks when it preserves the
   correct meaning.** Those blocks restate pool questions, so they normally
   use the pool's terms (e.g. *disyuntor (“breaker”)*, *fuente de alimentación*,
   *panel solar*, *categoría General*). Technical accuracy takes precedence over
   copying a defect; document exceptions in section 8.
2. **PR usage wins in running prose** where the pool term is not what PR hams
   actually say. Where the two differ and the section's Key Information uses
   the pool term, the first prose mention in that section connects them, e.g.
   *fuente de poder (en el examen: fuente de alimentación)*, *SWR (en el
   examen: ROE)*. Do this once per section, not every time.
   The second pass selected SWR, capacitor, AC/DC, and *subir de clase* for
   consistent running prose. Retain these as editorial choices with bridges
   to the pool. Local sources also use ROE and *acoplador*; the alternatives
   are not errors merely because the book chooses another form.
3. **Gloss the English** in parentheses with curly quotes the first time a
   glossed term appears in a section: *indicativo (“call sign”)*. After that use the
   Spanish (or the agreed form) alone. Don't gloss everything — only terms
   marked "gloss" below, or a term the reader will meet in English on gear,
   software, or on the air.
4. Acronyms stay in their usual English form unless the table says otherwise
   (RF, HF, VHF, UHF, SSB, LSB, USB, CW, AM, FM, PEP, RMS, ALC, AGC, DSP, SDR,
   ADC, DAC, MUF, LUF, NVIS, FT8, RTTY, PSK31, SSTV, DX, QRP, Q-codes, FCC,
   ARRL, NCVEC, VE, VEC, ULS, FRN, ARES, RACES, NEC, GFCI).

## 4. Everyday Puerto Rico vocabulary

| English | Use | Avoid |
|---|---|---|
| radio (the device) | **el radio**, un radio (*la radio* only for broadcasting as a medium) | la radio for a device |
| car | **carro**, vehículo | coche, auto |
| cell phone | **celular** | móvil |
| computer | **computadora** | ordenador |
| headphones | **audífonos** | auriculares, cascos |
| speaker | **bocina** | altavoz, altoparlante |
| light bulb | **bombillo** | foco |
| wall outlet | **receptáculo** (electrical), **enchufe** (casual) | toma (Spain) |
| extension cord / power strip | **extensión** / **regleta (“power strip”)** | alargador |
| generator | **generador**; first mention *generador (planta eléctrica)* | grupo electrógeno |
| transfer switch | **“transfer switch”** (PR uses the English; PR law requires one) | — |
| solar panel | prose: **placas solares**; Key Info: *panel solar* (pool) | — |
| carport / flat roof | marquesina / techo, azotea | tejado |
| to drive | manejar | conducir |
| safety glasses | gafas de seguridad | anteojos |
| training | adiestramiento | entrenamiento (in that sense) |
| to apply for (a license) | solicitar | aplicar |

## 5. Technical glossary

| English | Spanish (book) | Notes |
|---|---|---|
| amateur radio / ham | **radioafición**; **radioaficionado(a)**; “ham” in quotes, sparingly | PR hams also call themselves “KP4” |
| General class (license) | **licencia General**, **clase General**; Key Info: *categoría General* | Technician, General, Amateur Extra stay in English (pool does this) |
| upgrade | **subir de clase (“upgrade”)**; pool noun: *ascenso* | matches *clase General* (ARRL Spanish uses *clase*); PR hams also say "hacer el upgrade" |
| Element 3 | Elemento 3 | |
| question pool | **banco de preguntas** | |
| Volunteer Examiner (VE) | examinador voluntario (VE) | VEC = Coordinador de Examinadores Voluntarios |
| CSCE | Certificado de Finalización Exitosa del Examen (CSCE) | pool |
| call sign | **indicativo (“call sign”)** | |
| control operator | operador de control | |
| privileges | privilegios | |
| band / band segment | banda / segmento de banda | “banda de 20 metros” |
| phone (voice) | **fonía**, voz | pool uses both |
| net | **red (“net”)**; “el net” is fine in casual examples | |
| contact / QSO | **contacto**; QSO used freely | *comunicado* also PR usage |
| contest | **concurso (“contest”)** | |
| DXpedition | DXpedición | |
| emergency communications | comunicaciones de emergencia | ARES = Servicio de Emergencia de Radioaficionados; RACES glossed |
| repeater | **el repetidor** | not *la repetidora* |
| transceiver / rig | **transceptor**; casually **el radio** or **el equipo** | |
| ham shack | **la estación**, **cuarto de radio (“shack”)** | |
| power supply | prose: **fuente de poder (“power supply”)**; Key Info: *fuente de alimentación* | |
| switchmode power supply | fuente conmutada | pool: fuente de alimentación conmutada |
| circuit breaker | prose: **breaker**; Key Info: *disyuntor (“breaker”)* | |
| fuse | fusible | |
| hot / neutral / ground wire | cable **vivo** (pool: *activo*), neutro, de tierra | first mention: *vivo (en el examen: activo)* |
| ground, grounding | **tierra**, **conexión a tierra**, conectar a tierra; gloss (“ground”) once | never *aterrizar* |
| ground loop | lazo de tierra (“ground loop”) | |
| ground rod | varilla de tierra | |
| lightning arrestor | descargador de rayos (pararrayos de línea) | pool: descargador |
| bonding | interconexión / unir eléctricamente (“bond”) | |
| AC / DC | prose: **AC / DC**; Key Info: *CA / CC* (pool); bridge *AC (en el examen: CA)* | PR technical usage (UPR labs: "voltaje dc", "fuente ac") |
| voltage | **voltaje** (not *tensión*) | |
| current / power | corriente / potencia | |
| resistor | resistor; resistance = **resistencia** | |
| capacitor | prose: **capacitor**; Key Info: *condensador* (pool); bridge *capacitor (en el examen: condensador)* | Attested in writing by WP4OV and in UPR Humacao lab material; see sources below |
| capacitance | prose: **capacitancia** (first mention: *capacitancia (en el examen: capacidad)*); Key Info and restated questions: *capacidad* | *capacidad* alone also means "capacity"; keep pool term *sombrero de capacidad* |
| (impedance) mismatch | **desacople** (de impedancias) (“mismatch”) | pool has no term |
| matching | acoplamiento / acople | pool: *adaptar la impedancia* in G5A10 |
| inductor / coil | inductor / bobina | |
| winding / turns | **embobinado** (devanado) / **vueltas** (espiras) | pool convention |
| transformer (step-up/down) | transformador (elevador/reductor) | |
| reactance / impedance | reactancia / impedancia | |
| resonance | resonancia | |
| filter: low-pass, high-pass, band-pass, notch | pasa-bajos, pasa-altos, pasa-banda, **filtro de rechazo (“notch”)** | pool uses *de paso bajo* / *pasa-banda* / *hendidura*; prefer pool form in Key Info |
| cutoff / rolloff | frecuencia de corte / atenuación progresiva (“rolloff”) | |
| ripple | rizado (“ripple”) | |
| bypass capacitor | condensador de derivación (“bypass”) | |
| choke | choque / inductor de ferrita (“choke”) | |
| diode / rectifier | diodo / rectificador | half-wave = media onda; full-wave = onda completa; bridge = puente |
| forward/reverse biased | polarizado directamente / inversamente | |
| transistor, FET, gate, drain, source | transistor, FET, puerta (“gate”), drenaje (“drain”), fuente (“source”) | pool |
| op-amp | amplificador operacional (op-amp) | |
| logic gate (AND/OR) | compuerta lógica AND/OR | Editorial choice; local prevalence remains unverified |
| shift register | registro de desplazamiento | |
| oscillator / mixer / IF / LO | oscilador / mezclador / frecuencia intermedia (FI, “IF”) / oscilador local (OL, “LO”) | |
| image frequency | frecuencia imagen | |
| carrier / sideband | portadora / banda lateral | SSB = banda lateral única (SSB), then SSB; never BLU |
| modulation, envelope | modulación, envolvente | |
| flat-topping / splatter | aplanamiento de crestas (“flat-topping”) / salpicaduras (“splatter”) | |
| key clicks / chirp | chasquidos de manipulación (“key clicks”) / señal gorjeante (“chirp”) | |
| intermodulation | intermodulación | |
| bandwidth | ancho de banda | |
| DSP | procesamiento digital de señales (DSP) | |
| SDR | radio definido por software (SDR) | masculine |
| noise blanker / noise reduction | supresor de ruido (“noise blanker”) / reducción de ruido | |
| S meter | medidor S (“S meter”) | |
| waterfall display | visualizador en cascada (“waterfall”) | |
| mark / space | marca / espacio | |
| frequency shift keying | FSK (manipulación por desplazamiento de frecuencia) | |
| packet header | **cabecera** | pool |
| gateway | **portal (“gateway”)** | pool |
| speech processor | procesador de audio (“speech processor”) | pool |
| drive / overdrive | excitación (“drive”) / sobreexcitar | pool |
| keyer / straight key / paddle | manipulador electrónico (“keyer”) / llave manual / paleta (“paddle”) | |
| thunderstorm | tronada, tormenta eléctrica | |
| umbrella | sombrilla | PR |
| highway | expreso | PR |
| error correction (FEC), checksum | corrección de errores hacia adelante (FEC), suma de comprobación | |
| antenna tuner / matching network | **sintonizador de antena (“tuner”)**; *acoplador de antena* where pool says so; red de acoplamiento | |
| SWR | prose: **SWR** (*la SWR*); Key Info: *ROE* (pool); bridge *SWR (en el examen: ROE)* | SWR is the editorial prose choice; WP4OV also uses ROE in SWR Magazine. Both occur in Puerto Rican ham writing |
| SWR meter / wattmeter | medidor de SWR / vatímetro (direccional) | |
| antenna analyzer | analizador de antenas | |
| dummy load | **carga ficticia (“dummy load”)** | Editorial choice with an English gloss; relative local usage of alternatives remains unverified |
| feed line | **línea de alimentación** | 4.1 may mention PR slang *bajante* once |
| coax | **cable coaxial**, **el coaxial** (gloss “coax” once) | |
| window line / ladder line / twin-lead | línea de escalerilla (“window line”) / línea paralela (“twin-lead”) | |
| shield (coax) | malla (“shield”) | |
| characteristic impedance | impedancia característica | |
| feed point | punto de alimentación | |
| balun / common-mode current | balun / corriente en modo común | |
| dipole, inverted V | dipolo, V invertida | |
| vertical, ground-plane, radials | vertical, plano de tierra (“ground-plane”), radiales | |
| end-fed half-wave | antena de media onda alimentada por un extremo (EFHW) | |
| beam / Yagi | **antena direccional (“beam”)** / Yagi | |
| driven element / reflector / director | elemento excitado / reflector / director | |
| boom | “boom” | pool keeps the English |
| front-to-back ratio | relación frente-espalda (“front-to-back”) | |
| gain (dBi, dBd) | ganancia | |
| main lobe / null | lóbulo principal / nulo | |
| gamma / hairpin (beta) match | acoplamiento gamma / de horquilla (beta) | |
| loading coil / capacitance hat | bobina de carga / sombrero de capacidad | |
| whip | antena de látigo | |
| log-periodic | log-periódica | |
| loop | lazo | |
| tower / climbing harness | torre / arnés | |
| propagation | propagación | |
| ionosphere, D/E/F layers/regions | ionosfera, capas/regiones D, E, F | |
| skywave / ground wave | **onda ionosférica** / onda terrestre | |
| skip / skip zone | salto / zona de silencio (“skip zone”) | |
| sunspots / solar flare / CME | manchas solares / **erupción solar** / eyección de masa coronal (CME) | |
| solar flux index, K/A index | índice de flujo solar, índice K / índice A | |
| geomagnetic storm | tormenta geomagnética | |
| long path / short path | paso largo / paso corto | pool |
| scatter / fading | dispersión (“scatter”) / desvanecimiento (“fading”) | |
| beacon | radiofaro (“beacon”) | |
| RF exposure, MPE | exposición a RF, MPE | |
| link budget / link margin | balance de enlace / margen de enlace | pool: análisis de un enlace (“link budget”) |
| CW break-in (full/semi) | “break-in” completo / semi “break-in” | |
| zero beat | batido cero (“zero beat”) | |
| spot / spotting network | aviso (“spot”) / red de avisos | |
| third party traffic | tráfico de terceros | |
| reciprocal operating | operación recíproca | |
| remote control / automatic control | control remoto / control automático | |
| spread spectrum | espectro ensanchado | |
| primary / secondary allocation | atribución primaria / secundaria | |
| Part 97 | Parte 97 | FCC rules |

## 6. Images

Translated copies are named `<name>-es.svg` (and `circle_sine_animated-es.gif`)
in `general2023/images/`. In `content.es`, reference the `-es` file for every
image listed in section 7, and the original file otherwise (images whose only
words are the accessibility title or that contain no words: `G7-1.svg`,
`s2-4-op-amp.svg`, `s2-5-meter-loading.svg`, `s3-2-qpsk-constellation.svg`,
`s4-4-log-periodic.svg`, `s5-2-solar-disturbances.svg`,
`s8-5-winlink-message-path.svg`, `s9-4-station-control.svg`, and the two
illustrations in `images/illus/`).

## 7. Images with Spanish versions

s1-1-parallel-series, s1-2-phase-and-reactance, s1-3-filter-responses,
s1-3-resonance-comparison, s1-4-transformer-ratios, s1-5-power-waveforms,
s2-1-inductor-self-resonance, s2-2-amplifier-conduction,
s2-2-oscillator-feedback, s2-3-bridge-rectifier, s2-3-center-tap-rectifier,
s2-3-half-wave-rectifier, s2-3-rectifier-waveforms, s2-3-supply-ripple,
s2-4-and-gate, s2-4-shift-register-static, s3-1-amplitude-modulation,
s3-1-flat-topping, s3-1-frequency-modulation, s3-1-ssb-generation,
s3-2-fsk-modulation, s3-2-packet-fields, s3-3-intermodulation-products,
s3-3-mixer-image, s3-4-dsp-signal-path, s3-4-iq-components,
s3-4-receiver-filter-width, s4-1-feed-lines, s4-2-tuner-location,
s4-3-dipole-pattern, s4-3-inverted-v, s4-3-radials, s4-4-loop-nulls,
s4-4-yagi-matching-basics, s4-4-yagi, s4-5-loaded-whips,
s5-1-frequency-window, s5-1-ionosphere, s5-3-long-short-path, s5-3-nvis,
s6-1-hot-wire-protection, s6-2-solar-power, s6-5-time-averaging,
s7-1-station-signal-path, s7-3-ssb-frequency-edges, s7-5-digital-waterfall,
s7-6-rf-sampling-path, s8-3-cw-break-in-timing, s8-5-ft8-turn-taking,
s9-5-remote-station-jurisdiction (all `.svg`), and `circle_sine_animated` (`.gif`).

## 8. Información clave wording and known Spanish-pool defects

"Información clave" statements restate the Spanish pool's questions and
correct answers, reusing their wording wherever it preserves the concept.
Retain qualifications and logical direction when combining a question and
answer into a statement. For "Todas estas opciones son correctas" questions,
list the substantive options; the publishing code must show those options too.
The November 2026 review found that word matching alone had introduced errors
in G7A03 and G1E05. The corrected statements preserve the teaching meaning.

Where the Spanish pool is wrong or loses meaning, the book keeps the correct
meaning instead of copying the error:

| ID | Spanish pool problem | Book |
|---|---|---|
| G9A08 | correct answer reads "301" | 5:1; reader-facing note in 4.2 and the pool appendix |
| G3B06 | "completamente absorbidas" overstates "attenuated" | "se atenúan" + note quoting the Spanish exam |
| G3A10 | "aproximadamente 28 días" for "26- to 28-day" | 26 a 28 días + note |
| G8A14 | "mínimo recibido" for "minimum required" | "requerido"; reader-facing note in 4.2 and the pool appendix |
| G9B06 | "centímetros" for "inches" | "pulgadas"; clarified in the pool appendix |
| G8B02 | wording can imply an absolute frequency of twice the IF | explicitly separates image and desired frequencies by twice the IF |
| G1E05 | both pool versions describe messages sent to a third party; the ambiguity is inherited from English | "mensajes de terceros enviados a un país"; definition and pool appendix clarify the regulatory on-behalf-of meaning |
| G2D01 | "preparados" for "enlisted" | "reclutados" |
| G2B05 | "USB" where the English says SSB | SSB |
| G9D03 | adds "portátil" | omitted |
| G2C02 | "QRS" without "?" | note in 8.3 |
| G5C02 | question drops "4:1" | keeps 4:1 |
| G8A12 | answer is missing a word | "usando" added |
| G8A13 | singular "ganancia de la antena" | "ganancia de las antenas" |
| G1B04 | drops "pronóstico" (forecast) | keeps it |
| G1E12, G2D03, G6B04 | agreement slips | corrected grammar |
| G6A08 | "coste" (Spain) | "costo" (PR) |
| G0A03 | "ordenador" | "ordenador (computadora)" |


## 9. Traceable terminology evidence (reviewed 2026-11-21)

These examples support local usage, not a statistical ranking of variants.

| Source | What it supports | Limit |
|---|---|---|
| [KP3AV, Nuestros Repetidores](https://www.kp3av.net/nuestros-repetidores/) | The operator's own equipment descriptions use *fuente de poder*, *Power Supply*, *bajante*, and *repetidor*. | One operator/site; not a community survey. |
| [Juan R. Montijo, WP4OV, “De Transmatch a ATU,” SWR Magazine, Nov. 2026, pp. 27–31](https://fliphtml5.com/kqkyd/SWR_Noviembre_2026_ES_Contenido_Enlazado/) | A Puerto Rican amateur's article uses *ROE*, *acoplador*, and *capacitores*. | Refutes “no PR source uses ROE”; does not prove ROE or SWR is more common. |
| [UPR Humacao, FISI 3143 laboratory 2](https://mate.uprh.edu/~iramos/fisi3143/lab2.pdf) | Puerto Rican teaching material uses *capacitor*, *capacitancia*, and ac/dc notation. | Academic technical usage, not direct evidence of ham-community prevalence. |
| [Radio Club de Puerto Rico material hosted by KP4MD](https://www.qsl.net/kp4md/rcprsp.htm) | A traceable historical club source. | KP4MD is the host's call sign, not the club call sign; historical wording is not a current frequency survey. |

Terms such as *carga ficticia*, *portal*, *paleta*, *choque*, *gorjeo*, *vientos*,
*filtro de techo*, *puerta/compuerta*, and *cifra de ruido* still need direct
local practitioner validation before anyone claims they are the most common
Puerto Rican ham terms. Keep clear glosses and accurate pool bridges meanwhile;
do not replace them solely on an unsupported dialect preference.

The raw `pool.es.json` remains the synchronized exam source. The Spanish pool
appendix identifies substantive translation defects for readers, and section
4.2 explains the G9A08 and G8A14 contradictions next to the lesson. These are
editorial clarifications, not a claim that the exam authority has issued errata.
