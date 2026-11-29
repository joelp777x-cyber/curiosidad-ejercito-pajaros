# Audio del short

Coloca aquí los archivos con estos nombres exactos. El proyecto los busca en `public/audio/`.

## Voz y ambiente (en esta carpeta)

- `voz.mp3`: la narración completa, 38 segundos.
- `ambiente.mp3`: ambiente de campo abierto, en bucle. Se mezcla al 25 %.

## Efectos (en la carpeta `sfx/`)

| Archivo | Escena |
|---|---|
| `whoosh.mp3` | 1, 6, 10, 11 |
| `pop.mp3` | 2, 11, 12, 15 |
| `motor-camion.mp3` | 3, 13 |
| `risa.mp3` | 4 |
| `vine-boom.mp3` | 4 |
| `ametralladora.mp3` | 5 |
| `tierra.mp3` | 6 |
| `pasos.mp3` | 7, 9 |
| `casquillos.mp3` | 8 |
| `tic-mira.mp3` | 12 |
| `bombo.mp3` | 14 |
| `picoteo.mp3` | 15 |

Todos los efectos se reproducen al 50 % del volumen de la voz (unos 6 dB por debajo).

Si falta algún archivo, Remotion detiene el render con un error de archivo no encontrado. En ese caso, borra la línea correspondiente en el arreglo `sonido` de esa escena en `src/guion.ts`.
