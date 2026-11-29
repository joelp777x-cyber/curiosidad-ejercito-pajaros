import React from 'react';
import {AbsoluteFill, useCurrentFrame, useVideoConfig} from 'remotion';
import {PALABRAS, esClave} from './guion';

// Subtítulos palabra por palabra en el tercio medio-inferior.
export const Subtitulos: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const t = frame / fps;
  const actual = PALABRAS.find((p) => t >= p.inicio && t < p.fin + 0.1);
  if (!actual) return null;
  return (
    <AbsoluteFill>
      <div
        style={{
          position: 'absolute',
          top: '56%',
          left: 0,
          right: 0,
          textAlign: 'center',
          fontFamily: 'Impact, "Arial Black", sans-serif',
          fontWeight: 900,
          fontSize: 120,
          lineHeight: 1.05,
          textTransform: 'uppercase',
          color: esClave(actual.texto) ? '#ffd400' : '#ffffff',
          WebkitTextStroke: '14px #000000',
          paintOrder: 'stroke fill',
          textShadow: '0 8px 0 #000000',
          padding: '0 40px',
        }}
      >
        {actual.texto}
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
          top: '14%',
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
