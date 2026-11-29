import React from 'react';
import {Parte} from './Personajes';
import {SUELO} from './guion';

// Campo de trigo con niebla para dar profundidad. Sin texturas: colores planos y luz de estudio.
export const Escenario: React.FC = () => {
  const granos = Array.from({length: 60}, (_, i) => ({
    x: ((i * 37) % 17) - 8,
    z: -((i * 53) % 14) - 1,
  }));
  return (
    <>
      <fog attach="fog" args={['#e9c98e', 9, 26]} />
      <ambientLight intensity={0.9} />
      <directionalLight position={[3, 6, 5]} intensity={1.3} color="#fff1d0" />

      <mesh position={[0, 0, -12]}>
        <planeGeometry args={[60, 30]} />
        <meshBasicMaterial color="#f2c879" />
      </mesh>

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, SUELO, 0]}>
        <planeGeometry args={[60, 60]} />
        <meshLambertMaterial color="#b8903a" />
      </mesh>

      {granos.map((g, i) => (
        <mesh key={i} position={[g.x, SUELO + 0.25, g.z]}>
          <boxGeometry args={[0.05, 0.5, 0.05]} />
          <meshLambertMaterial color="#e0b653" />
        </mesh>
      ))}
    </>
  );
};

export const Camion: React.FC<{x: number}> = ({x}) => (
  <group position={[x, SUELO, 0]}>
    <Parte forma={{tipo: 'caja', x: 1.8, y: 0.8, z: 1.0}} color="#5f6e3d" position={[0, 0.7, 0]} />
    <Parte forma={{tipo: 'caja', x: 0.8, y: 0.7, z: 1.0}} color="#4a5a2e" position={[1.3, 0.6, 0]} />
    {[-0.7, -0.2].map((dx) => (
      <Parte
        key={`arma${dx}`}
        forma={{tipo: 'cilindro', rt: 0.06, rb: 0.06, h: 1.2}}
        color="#222222"
        position={[dx + 0.3, 1.2, 0.5]}
        rotation={[0, 0, Math.PI / 2]}
      />
    ))}
    {[-0.6, 0.9].map((dx) => (
      <Parte
        key={`rueda${dx}`}
        forma={{tipo: 'cilindro', rt: 0.3, rb: 0.3, h: 0.2}}
        color="#2b2b2b"
        position={[dx, 0.3, 0.6]}
        rotation={[Math.PI / 2, 0, 0]}
      />
    ))}
  </group>
);

// Caja de munición. El número "9.000" se muestra como etiqueta sobre la imagen (ver Subtitulos.tsx).
export const Caja: React.FC<{x: number}> = ({x}) => (
  <group position={[x, SUELO, 0]}>
    <Parte forma={{tipo: 'caja', x: 1.0, y: 0.6, z: 0.7}} color="#4f5b3c" position={[0, 0.3, 0]} />
    <Parte forma={{tipo: 'caja', x: 0.8, y: 0.12, z: 0.02}} color="#f0e6c8" position={[0, 0.5, 0.36]} contorno={0.01} />
  </group>
);
