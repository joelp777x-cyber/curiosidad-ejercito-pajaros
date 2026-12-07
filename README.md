# El ejército que perdió contra los pájaros

Short vertical 1080x1920, 60 fps, 67 segundos, 16 escenas. Remotion + React Three Fiber.
Formato y acabado medidos del canal de referencia: muñecos 2D con contorno grueso sobre
un campo 3D con profundidad, subtítulos de una o dos palabras al 72 % de la altura.

## 1. Instalar (una sola vez)

Necesitas Node.js 20 o superior (nodejs.org).

```
npm install
```

## 2. Poner el audio

Crea estas carpetas dentro de `public/` y pon los archivos con estos nombres:

- `public/audio/voz.mp3`: la narración (exporta el guion de ElevenLabs). El texto exacto para pegar en ElevenLabs, con los ajustes de voz y velocidad, está en `public/audio/LOCUCION.txt`. Objetivo: 65 segundos para un video de 67.
- `public/audio/ambiente.mp3`: ambiente de campo abierto.
- `public/audio/sfx/`: whoosh.mp3, pop.mp3, motor-camion.mp3, risa.mp3, vine-boom.mp3, ametralladora.mp3, tierra.mp3, pasos.mp3, casquillos.mp3, tic-mira.mp3, bombo.mp3, picoteo.mp3.

Si falta un efecto, el render falla: borra su línea en `src/guion.ts` o consíguelo antes.

Para que los subtítulos queden exactos, pon en `src/guion.ts` los tiempos reales de cada palabra (ahora se reparten a partes iguales dentro de cada escena).

## 3. Previsualizar

```
npm run studio
```

Se abre Remotion Studio en el navegador. Revisa cada escena antes de renderizar.

## 4. Exportar el MP4

```
npm run render
```

El resultado queda en `out/ejercito-pajaros.mp4`.

## Qué hay en cada archivo

- `src/guion.ts`: escenas, tiempos, locución, cámara, efectos de sonido y palabras clave.
- `src/Short.tsx`: cámara, posición de los personajes y audio.
- `src/Personajes.tsx`: personas y emúes con contorno negro grueso.
- `src/Escenario.tsx`: campo de trigo, niebla, camión y caja de munición.
- `src/Subtitulos.tsx`: subtítulos palabra por palabra y etiquetas (1932, 9.000, 50 km/h).
- `PROMPT_MAESTRO.md`: el prompt para generar los próximos shorts con este mismo estilo, con la especificación medida y el flujo de 5 pasos.

## Limitaciones conocidas

- Los personajes están hechos con formas simples y contorno, no con dibujo 2D a mano.
- El número "9.000" aparece como etiqueta sobre la imagen, no escrito en la caja.
- Sin sombras proyectadas; la luz es ambiental y direccional.
- Los emúes solo cambian de posición y piernas; no hay animación de huesos.
- El proyecto no se ha compilado ni renderizado en este dispositivo: el primer `npm run studio` puede mostrar errores de tipos o de dependencias que hay que corregir.
