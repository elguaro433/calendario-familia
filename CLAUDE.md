# Calendario Familia Díaz González — notas para seguir trabajando

Lee primero `README.md` (arquitectura, datos, colores, tareas habituales).
Estado al 05/12/2026: **v1.45**, 58 eventos (41 cumpleaños, 38 con WhatsApp; 4 aniversarios, 2 recuerdos, 9 días de esquí, 2 recordatorios de la Ford).

## ⚠️ Lo primero: hay DOS calendarios con DOS perfiles

Un solo calendario de datos (los mismos cumpleaños para los dos) y **dos apps**, una por persona.
Cada una habla con la voz de su dueño y felicita a su pareja en sus días.

| | App de **Emmanuel** | App de **Elibel** |
|---|---|---|
| Enlace | `…/calendario-familia/` | `…/calendario-familia/elibel.html` |
| Perfil | `calendario_yo` vacío o `'emmanuel'` | `localStorage.calendario_yo = 'elibel'` (fijo en su móvil) |
| Manifiesto | `manifest.json` | `manifest-elibel.json` (start `index.html?yo=elibel`) |
| Cabecera | «Calendario de Emmanuel» | «Calendario de Elibel» |
| Mensajes | `mensajeWA()` (voz de Emmanuel) | `mensajeWAElibel()` (voz de Elibel) |
| Días de pareja | clave `elibel` de `celebraciones()` → `MENSAJES_ELIBEL` (Amor, Mujer, Flores, Madre AD/VE, Enfermera, Virgen del Carmen) | clave `emmanuel` → `MENSAJES_EMMANUEL` (Amor, Día del Padre AD/VE, Día del Hombre) |
| Aniversarios y su llegada a Andorra | a Elibel | a Emmanuel |
| Su propio cumpleaños | sin botón (`imp-cumple-papa`) | sin botón («¿De quién?» = Esposa) |
| Calendario del iPhone | `calendario.ics` | `calendario-elibel.ics` |
| «Mensaje propio» y «Solo en mi app» | los edita | no se ven (son de Emmanuel) |
| Eventos «Solo en mi app» (`privado`) | se ven | ocultos (Ricardo Paez, Jorge Tigua, ITV Ford) |
| Eventos «Solo en mi app» de Elibel (`soloElibel`) | ocultos (Giovanny) | se ven |

En el código: `YO`, `ES_ELIBEL`, `PAREJA`, `esElibel(ev)`, `esEmmanuel(ev)`, `telPareja()`, `claveDe(f)`, `MENSAJES_PAREJA`.
El número de cada uno sale de su cumpleaños (campo `telefono` en Firestore; no escribirlos aquí, el repositorio es público).
**Elibel aún no la usa** (11/10): se le manda desde Ajustes → «💌 Enviar a Elibel su calendario».

### Parentescos, mirados desde cada lado
«¿De quién?» está escrito desde el lado de Emmanuel. En la app de Elibel se traduce:
Elida («Suegra (madre de Elibel)») → **mamá** · Abuelo Samuel («Padre de Emmanuel») → **suegro** ·
Shamir, Magdaliyi, Samuel («Hermano/a») → **cuñado/a** · Ecleidis («Cuñada (hermana de Elibel)») → **hermanita** ·
Ana Salas («Cuñada (esposa de Shamir)») → **cuñada** · Tía Bety → **tía** (ella también le dice tía) ·
hijos, sobrinos y niños → el mismo mensaje en las dos apps. El resto: abrazo «de parte de Emmanuel, los niños y mío».
Samuel (hermano) es un niño (nació 5/8/2023): mensaje de «hermanito».
Familia: Eliette y Mathias = hijos de Shamir y Ana; Thiago = hijo de Magdaliyi; Sofía = hija de Ecleidis;
Antonella, Anabella, Nelliana = hijas de la prima Rosana; Pol = hijo de Jhon; Joan y Nuria = hijos de Xavier.
Los niños sin WhatsApp llevan el de su padre o madre (Pol → Jhon, Joan/Nuria → Xavier, Thiago → Magdaliyi,
Eliette/Mathias → Shamir, Antonella → Rosana, Joaquín → su mamá Marí Carmen).

## Cómo se trabaja aquí

- App estática en GitHub Pages (`elguaro433/calendario-familia`, rama `main`). Sin build: editar `index.html` / `compartido.js`.
- En cada versión, subir **a la vez** `APP_VERSION` y `compartido.js?v=…` en `index.html`.
- El robot de copias hace commits propios: traer `main` antes de subir.
- Datos: Firestore `familias/<id>/appdata/calendario-eventos`, campo `eventos` (mapa id → evento). El propietario no quiere inicio de sesión ni Google: no reintroducirlos.
- **Clave familiar (25/10/2026, v1.37):** `<id>` sale de la clave familiar (igual que en la app de finanzas; ver su CLAUDE.md). Está solo en el PC: `Proyectos\Familia\.clave_familiar_id`. La colección vieja `appdata` está cerrada. Los robots leen con el secreto de GitHub **`FAM_ID`** (lo pone Emmanuel).
- Escribir en la nube solo con PATCH + `updateMask` por evento, desde un `.py` con `PYTHONIOENCODING=utf-8`. Nunca una máscara vacía; volver a leer el total después.
- Campos del evento: `id, tipo, titulo, fecha, hora, repite, aviso (número), anioConocido, persona, notas, telefono, mensaje, privado, soloElibel`.
- La copia pública (`backup/eventos.json` y los dos `.ics`, repo público) va **sin** `telefono`, `mensaje` ni los eventos `privado` (v1.48, 02/01/2027). Los `privado` solo quedan en la nube y en la copia semanal del PC (`copias_nube`). Al restaurar la copia pública (`sinPrivados`), la app conserva los `privado` que ya haya.
- Probar en local con `python -m http.server 8765` (Chrome a 393 px) y probar **las dos apps** (`?yo=elibel`).
- El usuario escribe por voz: confirmar nombres dudosos. Respuestas cortas y en español.
- Colores: todo sale de `--tint`, `--hdr1`, `--hdr2`, `--pink`, `--pink2` y `COL_BASE`; se guardan por dispositivo.
- Ojo: `setTema()` es el de los estilos de color; la apariencia claro/oscuro/automático es `setApariencia()`.

## Historial reciente (11/10/2026)

- v1.23–1.24: campo «WhatsApp» (`telefono`) → el botón verde abre el chat de esa persona; botón «📋 Pegar» (o «👤 Contactos» si el navegador tiene Contact Picker).
- v1.25: calendario suscrito (`calendario.ics`) y avisos Web Push (robot `avisos.js`). El usuario **no quiere** poner el secreto `VAPID_PRIVATE`: el bloque de avisos está oculto con `hidden` y los avisos llegan por el calendario del iPhone.
- v1.26: días de Elibel con mensaje propio para ella.
- v1.27: «Mensaje para felicitar» por persona (`mensaje`, `{nombre}` y `{edad}`) y lavado de cara (3 pestañas sin «Año», iconos SVG, nombres enteros, botón de WhatsApp grande solo si es en ≤ 7 días, mes con mini iconos).
- v1.28: icono nuevo «Familia 2004» (imagen del usuario, esquinas rellenadas). `icon-1024.png` para la App Store.
- v1.29: app de Elibel. v1.30: Ajustes reordenado (resumen, Claro/Oscuro/Automático, colores plegados, «En el iPhone», copias).
- v1.31–1.32: Ecleidis, Ana Salas y tía Bety desde el lado de Elibel. v1.33: «Solo en mi app» (`privado`).
- v1.34: Día del Hombre (19/11) y `calendario-elibel.ics` (alarma 3 días antes y el mismo día a las 9:00).
- v1.35: Samuel, hermano pequeño, con mensaje de niño.
- v1.36 (24/10): «Solo en mi app» también para Elibel (`soloElibel`): en su app la casilla dice «a Emmanuel no le sale»;
  esos eventos no salen en la app de Emmanuel ni en `calendario.ics`. Primero: Giovanny (tío de Elibel). La ITV de la Ford es `privado` (solo Emmanuel).
- **Regla (24/10): nada de coches en la app de Elibel.** Todo evento de coches (ITV, seguro, impuestos, taller… de la Ford o el Dacia) va con `privado: true`. Hoy: `fordItv` y `fordSeguro`.

- v1.39 (24/11): al pulsar WhatsApp se guarda `felicitado.<emmanuel|elibel>` = fecha; el botón pasa a ✓ y el formulario dice «Ya lo felicitaste el…» (vale 300 días). `mensajeWA()` tiene 3 versiones por parentesco con `VAR([...])`: cambia cada año (2026 = la primera). Mensajes propios nuevos (24/11) para Ruben, Emiliano, Shamir, Ricardo Paez y Xavier, que ya se felicitaron en 2026.

- Revisión 05/12: desde el 24/11 solo hay un evento nuevo, Adriana (29/11, «Amiga», puesto y felicitado por Elibel). Tenía «año conocido» con año 2026 (le saldría 0 años): quitado. Esquí 04/02 con `anioConocido` igualado a los demás. Copia de antes: `..\calendario_copias_pc\antes_revision_20261205.json` (solo PC).
- Los cumpleaños creados desde la app sin año guardan el año en curso (Giovanny 2026, Araceli 2026, Adriana 2026) con `anioConocido: false`; los antiguos usan 2000. Las dos formas valen.

- Revisión de la app de Elibel (05/12): ve 54 eventos y 39 cumpleaños (no ve los 4 `privado`). Revisados uno por uno parentesco → mensaje con su voz, número de WhatsApp (todos los guardados valen para `waNumero`) y nombre de saludo: todo correcto. Sin WhatsApp: Sofía, Maita, Samuel. Sin año: 25 de los 39.
- Los recuerdos de mamá Eunice (madre de Emmanuel) salen en la app de Elibel con el título «…mamá Eunice» (escrito desde el lado de Emmanuel): no tienen botón de felicitar.

- v1.40 (05/12): los mensajes de la app de Elibel (`mensajeWAElibel`) también tienen 3 versiones por parentesco con `VAR([...])` y cambian cada año (2026 = la de siempre): Emmanuel, aniversarios (boda y su llegada), suegro, mamá, hermanita, tíos, cuñados, cuñadito pequeño, amigas, primos y el resto. Ramas nuevas: `amig[ao]` (sus amigas, con voz propia) y `prim[ao]`. Los niños siguen usando `mensajeWA`. Probado con node (126 mensajes 2026-2028, sin `undefined`); sin probar en el móvil.

- v1.41 (05/12): en la app de Elibel salía «💌 Enviar a Elibel su calendario» porque `.btn.aj-ancho { display: flex }` ganaba al atributo `hidden`. Añadido `.btn[hidden] { display: none; }`. Visto en su iPhone (05/12): la app ya le funciona (54 fechas, 39 cumpleaños, 36 con WhatsApp).

- v1.42 (05/12): Ajustes → «Versión de la app»: dice la versión que tienes y botón «🔄 Buscar actualización» (`buscarActualizacion()`): compara con la publicada; si hay una nueva, el botón pasa a «⬇️ Actualizar a vX» (`actualizarAhora()`: `serviceWorker.update()` + recargar); sin red avisa. Probado con node (al día / nueva / sin red); sin probar en el móvil. También en la 1.42: título de la cabecera nítido (en el iPhone de Elibel se veía borroso y con doble espacio «Calendario  de Elibel»): `<span class="hdr-tit">`, 17 px y 800 en el móvil, sombra suave y cabecera algo más oscura.

- v1.43 (05/12): la cabecera seguía borrosa en los dos iPhone con la 1.42. Cambios: alto EXACTO en el móvil (`height: calc(52px + env(safe-area-inset-top))`, antes `min-height` + texto → posible medio píxel en la capa pegajosa), sin `text-shadow` ni `box-shadow`, fondo liso `--hdr1` y `line-height: 24px`. Sin poder comprobarlo en un iPhone: si sigue borrosa, probar quitar `position: sticky` en el móvil.
- v1.45 (05/12): Emmanuel vio que al arrastrar hacia abajo el nombre se ve bien: la sombra la pone el iPhone en la zona de la hora. El título baja 12 px (`padding-top: calc(env(safe-area-inset-top) + 12px)`, alto 64 px + zona). Cabecera de su app: «Calendario de Emmanuel» (antes «Díaz González»). Sin comprobar en el iPhone.
- v1.44 (05/12): en un vídeo del iPhone de Elibel (con la 1.43) solo la cabecera salía con halo (el resto nítido) → la capa `position: sticky` era la culpable. En el móvil la cabecera ya no va pegada (`position: relative`); solo queda fijo el color detrás de la hora (`body::before`, alto `env(safe-area-inset-top)`). Sin comprobar aún en el iPhone.
- v1.43 también: Ajustes más corto: «Qué mostrar» arriba y Apariencia + Estilo + Color de cada tipo dentro de un plegable «🎨 Colores y apariencia». En la app de Elibel no sale «Copias de seguridad» (`aj-copias`). Ajustes → «Restaurar» reemplaza TODOS los eventos de la nube (los de las dos apps) con `cloudReplaceAll`.

## Pendiente
- Respuestas de Elibel (05/12) ya cargadas: Araceli y Adriana = «Amiga» (sus amigas; NO «Amiga de …», que el código trata como amigo de un niño), aviso el mismo día. Años: Elida 1975, Ecleidis 1993, Sofía 2013, Eliette 2025, Thiago 2020. Maita = abuela de Emmanuel (madre del padrastro). No quiere ocultarle nada a Emmanuel. Copia de antes: `..\calendario_copias_pc\antes_respuestas_elibel_20261205.json` (solo PC).

- WhatsApp sin número: Sofía (hija de Ecleidis; Elibel dice que sí tiene: pedirle el número), Maita, Samuel (hermano; se puede poner el del papá si él dice).
- Año de nacimiento: falta en 17 cumpleaños. El usuario los pasa en fotos de documentos: usar solo la fecha de nacimiento.
- Sin probar en iPhone real: los dos calendarios suscritos y la instalación de la app de Elibel.
- Ideas: preparar la versión para la App Store como en Mi Música (separar lo personal, festivos por país, inglés, avisos y Contactos nativos).
- v1.47 (13/12/2026): «Restaurar» conserva `telefono` y `mensaje` de los eventos actuales cuando la copia no los trae (la de GitHub va sin ellos). Buscador en Cumples (nombre, «¿De quién?», notas; sin tildes). Botón «📋 Copiar mensaje» en la ficha (`copiarMensaje`). Año del pie automático. `sw.js` (caché -4) guarda también compartido.js, elibel.html, manifest-elibel.json e icon-32 para abrir sin internet.
