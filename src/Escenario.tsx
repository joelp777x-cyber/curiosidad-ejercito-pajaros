import React from 'react';
import {Parte} from './Personajes';
import {SUELO} from './guion';

// Campo de trigo con tres capas de profundidad: lomas al fondo, una franja de
// trigo lejano y el trigo de primer plano. La niebla separa los planos.
export const Escenario: React.FC = () => {
  // Trigo de primer plano: tallos altos y separados.
  const cerca = Array.from({length: 70}, (_, i) => ({
    x: ((i * 37) % 19) - 9,
    z: -((i * 53) % 9) - 0.5,
    h: 0.5 + ((i * 7) % 5) * 0.06,
  }));
  // Trigo lejano: más denso, más bajo, más apagado.
  const lejos = Array.from({length: 90}, (_, i) => ({
    x: ((i * 41) % 34) - 17,
    z: -((i * 29) % 12) - 11,
  }));
  // Lomas del horizonte.
  const lomas = [
    {x: -18, y: 1.2, z: -26, w: 16, h: 5.5},
    {x: -4, y: 1.6, z: -28, w: 14, h: 7},
    {x: 12, y: 1.0, z: -27, w: 18, h: 5},
  ];

  return (
    <>
      <fog attach="fog" args={['#e9c98e', 9, 30]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[3, 6, 5]} intensity={1.4} color="#fff1d0" />
      {/* contraluz frío para que las siluetas se despeguen del fondo */}
      <directionalLight position={[-5, 3, -6]} intensity={0.35} color="#c9d8ff" />

      {/* cielo: banda alta más pálida que el horizonte */}
      <mesh position={[0, 0, -20]}>
        <planeGeometry args={[80, 34]} />
        <meshBasicMaterial color="#f7dcae" />
      </mesh>
      <mesh position={[0, 9, -19.5]}>
        <planeGeometry args={[80, 12]} />
        <meshBasicMaterial color="#f2c879" />
      </mesh>

      {/* lomas del horizonte, desenfocadas por la niebla */}
      {lomas.map((l, i) => (
        <mesh key={i} position={[l.x, SUELO + l.h / 2, l.z]}>
          <sphereGeometry args={[l.w / 2, 12, 8]} />
          <meshBasicMaterial color="#c9a163" />
        </mesh>
      ))}

      {/* suelo */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, SUELO, 0]}>
        <planeGeometry args={[60, 60]} />
        <meshLambertMaterial color="#b8903a" />
      </mesh>

      {/* trigo lejano */}
      {lejos.map((g, i) => (
        <mesh key={`l${i}`} position={[g.x, SUELO + 0.2, g.z]}>
          <boxGeometry args={[0.05, 0.42, 0.05]} />
          <meshLambertMaterial color="#cfa94e" />
        </mesh>
      ))}

      {/* trigo de primer plano, con espigas */}
      {cerca.map((g, i) => (
        <group key={`c${i}`} position={[g.x, SUELO, g.z]}>
          <mesh position={[0, g.h / 2, 0]}>
            <boxGeometry args={[0.05, g.h, 0.05]} />
            <meshLambertMaterial color="#e0b653" />
          </mesh>
          <mesh position={[0, g.h + 0.07, 0]}>
            <boxGeometry args={[0.08, 0.16, 0.08]} />
            <meshLambertMaterial color="#f2cf74" />
          </mesh>
        </group>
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

// Caja de munición. El número "9.000" se muestra como etiqueta sobre la imagen.
export const Caja: React.FC<{x: number}> = ({x}) => (
  <group position={[x, SUELO, 0]}>
    <Parte forma={{tipo: 'caja', x: 1.0, y: 0.6, z: 0.7}} color="#4f5b3c" position={[0, 0.3, 0]} />
    <Parte forma={{tipo: 'caja', x: 0.8, y: 0.12, z: 0.02}} color="#f0e6c8" position={[0, 0.5, 0.36]} contorno={0.01} />
  </group>
);
