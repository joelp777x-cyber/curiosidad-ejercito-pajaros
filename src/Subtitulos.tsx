import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {TROZOS, esClave} from './guion';

// Subtítulos de una o dos palabras, como el canal de referencia: blancos,
// negrita cuadrada, contorno negro, centrados al 72 % de la altura.
export const Subtitulos: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const actual = TROZOS.find((p) => t >= p.inicio && t < p.fin + 0.08);
  if (!actual) return null;

  // un golpe corto al entrar, y luego quieto
  const edad = t - actual.inicio;
  const pop = 1 + 0.08 * Math.max(0, 1 - edad / 0.12);

  const clave = actual.texto.split(' ').some((p) => esClave(p));

  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          top: '72%',
          left: 0,
          right: 0,
          textAlign: 'center',
          transform: `translateY(-50%) scale(${pop})`,
        }}
      >
        <span
          style={{
            fontFamily: '"Archivo", "Montserrat", Impact, "Arial Black", sans-serif',
            fontWeight: 900,
            fontSize: 108,
            letterSpacing: -2,
            lineHeight: 1.05,
            color: clave ? '#ffd83a' : '#ffffff',
            WebkitTextStroke: '12px #000000',
            paintOrder: 'stroke fill',
            textShadow: '0 10px 0 rgba(0,0,0,0.55)',
            padding: '0 40px',
          }}
        >
          {actual.texto}
        </span>
      </div>
    </AbsoluteFill>
  );
};

// Etiqueta grande (1932, 9.000, 50 km/h) sobre la imagen, en la parte alta.
export const Etiqueta: React.FC<{texto: string; desde: number}> = ({texto, desde}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const visible = Math.min(1, Math.max(0, (t - desde) * 6));
  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          top: '13%',
          left: 0,
          right: 0,
          textAlign: 'center',
          opacity: visible,
          transform: `scale(${0.8 + 0.2 * visible})`,
        }}
      >
        <span
          style={{
            display: 'inline-block',
            fontFamily: 'Impact, "Arial Black", sans-serif',
            fontWeight: 900,
            fontSize: 150,
            color: '#ffffff',
            background: '#d62828',
            border: '10px solid #000000',
            padding: '10px 40px',
          }}
        >
          {texto}
        </span>
      </div>
    </AbsoluteFill>
  );
};
