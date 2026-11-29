# Encargo para opencode (pegar tal cual)

Trabaja en esta carpeta, que contiene un proyecto de Remotion + React Three Fiber. Es un short vertical de 1080x1920 a 60 fps y 38 segundos (`src/guion.ts` tiene las 15 escenas).

## Objetivo

Dejar el proyecto compilando y renderizado en `out/ejercito-pajaros.mp4`.

## Pasos

1. Comprueba `node -v` (hace falta Node 20 o superior) y `npm -v`. Si falta Node, dímelo antes de seguir.
2. `npm install`. Si hay conflictos de versiones entre `remotion`, `@remotion/three` y `@react-three/fiber`, resuélvelos subiendo todas las de Remotion a la misma versión y avisándome de qué cambiaste.
3. Genera audios de relleno en silencio para poder renderizar sin los archivos definitivos. Con ffmpeg:
   - `mkdir -p public/audio/sfx`
   - `public/audio/voz.mp3`: 38 segundos de silencio.
   - `public/audio/ambiente.mp3`: 38 segundos de silencio.
   - En `public/audio/sfx/`, un archivo de 1 segundo de silencio por cada nombre listado en `public/audio/sfx/LEEME.md`.
   Si no hay ffmpeg instalado, dímelo y en su lugar comenta temporalmente las tres etiquetas `<Audio>` de `src/Short.tsx`.
4. `npx tsc --noEmit` y corrige los errores de tipos. Los más probables:
   - El elemento `<perspectiveCamera>` de React Three Fiber en TypeScript.
   - El tipo del prop `forma` en `src/Personajes.tsx`.
   - `paintOrder` en el estilo de `src/Subtitulos.tsx`.
5. `npm run render`. Si falla por el renderizador de Chromium, prueba a quitar `Config.setChromiumOpenGlRenderer('angle')` de `remotion.config.ts`, o a cambiarlo por `'swiftshader'` o `'swangle'`.
6. Revisa que el MP4 exista, dure 38 segundos, mida 1080x1920 y tenga pista de audio.

## Qué NO cambiar

- El guion, la locución ni los tiempos de `src/guion.ts`: están aprobados.
- El número de escenas (15) ni su contenido.
- No añadas dependencias nuevas salvo que sea imprescindible para compilar, y dime cuáles.

## Qué me tienes que devolver

Un resumen con: versión de Node, dependencias que cambiaste y por qué, errores de tipos que corregiste y cómo, si el render terminó, duración y resolución del MP4, y la ruta final del archivo. Si algo no se pudo resolver, dilo con el error exacto en vez de darlo por bueno.

## Aviso

Este proyecto no se ha compilado nunca. Espera errores en el primer intento; no los maquilles.
