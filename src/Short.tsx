import React from 'react';
import {AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {ThreeCanvas} from '@remotion/three';
import {ESCENAS, Escena, FPS} from './guion';
import {Camion, Caja, Escenario} from './Escenario';
import {Emu, Expresion, Persona} from './Personajes';
import {Etiqueta, Subtitulos} from './Subtitulos';

const CAMARA_Z = 7;
const EMUS_BASE = [0.1, 0.9, 1.7, 2.4];
const EXPRESION_GRANJERO: Record<number, Expresion> = {6: 'risa', 7: 'risa'};
const EXPRESION_MAYOR: Record<number, Expresion> = {8: 'enojo', 9: 'enojo', 15: 'enojo'};
const BRAZO_APUNTA = -Math.PI / 2;
const BRAZO_REPOSO = -0.25;

const escenaEn = (t: number): Escena =>
  ESCENAS.find((e) => t >= e.inicio && t < e.fin) ?? ESCENAS[ESCENAS.length - 1];

const clamp01 = (x: number) => Math.min(1, Math.max(0, x));

// Movimiento de cada emú: solo depende del tiempo (nada aleatorio ni de reloj real).
const posicionEmu = (i: number, e: Escena, t: number, p: number, frame: number) => {
  const base = EMUS_BASE[i];
  const sentido = i % 2 === 0 ? -1 : 1;
  const transcurrido = t - e.inicio;
  switch (e.id) {
    case 3:
      return {x: -8 + p * 16 + i * 0.6, paso: Math.sin(frame * 0.45 + i) * 0.4, cuello: 0};
    case 10:
      return {x: base + sentido * transcurrido * 1.3, paso: Math.sin(frame * 0.5 + i) * 0.45, cuello: 0};
    case 11:
      return {x: base + Math.sin(frame * 0.11 + i) * 1.4, paso: Math.sin(frame * 0.5 + i) * 0.4, cuello: 0};
    case 13:
      return {x: base + sentido * transcurrido * 0.35, paso: Math.sin(frame * 0.2 + i) * 0.2, cuello: 0};
    case 14:
      return {x: -3.4 + p * 7.6 + i * 0.55, paso: Math.sin(frame * 0.65 + i) * 0.55, cuello: 0};
    case 15:
      return {x: base + (p < 0.5 ? p * 2 : 2 - p * 2) * 1.6, paso: 0, cuello: 0};
    case 16:
      return {x: base - p * 1.3, paso: 0, cuello: 0};
    case 2:
    case 6:
      return {x: base, paso: 0, cuello: -0.3 * (0.5 + 0.5 * Math.sin(frame * 0.15 + i))};
    default:
      return {x: base, paso: 0, cuello: 0};
  }
};

export const Short: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const e = escenaEn(t);
  const p = clamp01((t - e.inicio) / (e.fin - e.inicio));
  const suave = 1 - Math.pow(1 - p, 3);

  // Cámara: punch-in suave, paneo opcional y sacudida que se apaga al final de la escena.
  const zoom = e.zoom[0] + (e.zoom[1] - e.zoom[0]) * suave;
  const paneo = e.paneo ? e.paneo[0] + (e.paneo[1] - e.paneo[0]) * suave : 0;
  const amp = (e.sacudida ?? 0) * (1 - p);
  const sx = amp * Math.sin(frame * 1.9);
  const sy = amp * Math.cos(frame * 2.3);

  const mayorApunta = e.id === 9 || e.id === 15;
  const camionX = e.id === 5 ? 4.5 - 1.7 * p : e.id === 16 ? 3.2 + 3.5 * p : 3.2;

  return (
    <AbsoluteFill style={{backgroundColor: '#e9c98e'}}>
      <ThreeCanvas width={1080} height={1920}>
        <perspectiveCamera
          makeDefault
          position={[paneo + sx, 0.6 + sy, CAMARA_Z / zoom]}
          fov={50}
          near={0.1}
          far={100}
        />
        <Escenario />
        {e.elenco.includes('mayor') && (
          <Persona
            x={-1}
            color="#2f5597"
            pantalon="#222222"
            gorra
            expresion={EXPRESION_MAYOR[e.id] ?? 'normal'}
            brazoDer={mayorApunta ? BRAZO_APUNTA : BRAZO_REPOSO}
          />
        )}
        {e.elenco.includes('granjero') && (
          <Persona
            x={-1}
            color="#8a5a33"
            pantalon="#3d6aa8"
            expresion={EXPRESION_GRANJERO[e.id] ?? 'normal'}
          />
        )}
        {e.elenco.includes('camion') && <Camion x={camionX} />}
        {e.elenco.includes('caja') && <Caja x={0.4} />}
        {e.elenco.includes('emues') &&
          EMUS_BASE.map((_, i) => {
            const m = posicionEmu(i, e, t, p, frame);
            return <Emu key={i} x={m.x} z={-i * 0.2} paso={m.paso} cuello={m.cuello} />;
          })}
      </ThreeCanvas>

      <Subtitulos />
      {e.etiqueta && <Etiqueta texto={e.etiqueta} desde={e.inicio} />}

      {/* viñeta y grano: separa a los muñecos del fondo y da acabado de video */}
      <AbsoluteFill
        style={{
          background:
            'radial-gradient(120% 85% at 50% 45%, rgba(0,0,0,0) 52%, rgba(0,0,0,0.42) 100%)',
          pointerEvents: 'none',
        }}
      />
      <AbsoluteFill
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(255,255,255,0.02) 0 1px, rgba(0,0,0,0) 1px 3px)',
          pointerEvents: 'none',
        }}
      />

      <Audio src={staticFile('audio/ambiente.mp3')} volume={0.25} />
      <Audio src={staticFile('audio/voz.mp3')} />
      {ESCENAS.flatMap((s) =>
        s.sonido.map((fx, i) => (
          <Sequence key={`${s.id}-${i}`} from={Math.round((s.inicio + fx.desde) * FPS)} layout="none">
            <Audio src={staticFile(`audio/sfx/${fx.archivo}`)} volume={0.5} />
          </Sequence>
        ))
      )}
    </AbsoluteFill>
  );
};
