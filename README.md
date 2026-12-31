# Didactic Education Mx

## [▶ Abrir en el navegador](https://nahumsolcas01.github.io/Didactic-Education-Mx/)

Plataforma interactiva para que niñas y niños de primaria en México repasen lo que ven en clase, con un personaje original por materia. El diseño completo está en [docs/DISENO.md](docs/DISENO.md).

## Qué incluye el prototipo

- Menú principal con los seis años y todos los personajes.
- Menú de 1.º con las ocho materias.
- Dos lecciones completas: *Sumar: juntar y agregar* (Matemáticas) y *Las vocales y sus sonidos* (Español).

Lo demás aparece como «Muy pronto».

## Cómo abrirlo

- **Sin internet:** descarga el repositorio (Code → Download ZIP), descomprímelo y abre `index.html` con doble clic.
- **En línea:** abre https://nahumsolcas01.github.io/Didactic-Education-Mx/. Se actualiza con cada cambio en `main`. Tras la primera visita queda guardada y funciona sin internet.
- **iPhone y iPad:** abre el enlace en Safari y elige Compartir → Agregar a inicio.

El avance se guarda solo en el dispositivo. La voz es la del propio equipo; si no tiene voz en español, la lección avanza con texto.

## Archivos

| Archivo | Contenido |
|---|---|
| `js/personajes.js` | Dibujos de los personajes |
| `js/escenarios.js` | Fondos y objetos |
| `js/leccion.js` | Motor común de las lecciones |
| `js/lecciones/` | Contenido de cada lección, un archivo por lección |
| `js/dibujos.js` | Dibujos de palabras y fondo de Español |
| `js/app.js` | Menús y navegación |
| `js/voz.js` | Voz y sonidos |
| `js/datos.js` | Materias, frases y avance |
| `sw.js` | Uso sin internet |

Las licencias de las tipografías están en [lib/LICENCIAS.md](lib/LICENCIAS.md).
