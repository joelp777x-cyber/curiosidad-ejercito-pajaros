import React from 'react';
import {BackSide} from 'three';
import {SUELO} from './guion';

export type Forma =
  | {tipo: 'esfera'; r: number}
  | {tipo: 'cilindro'; rt: number; rb: number; h: number}
  | {tipo: 'caja'; x: number; y: number; z: number};

export type Expresion = 'normal' | 'risa' | 'enojo' | 'sorpresa';

type Vec = [number, number, number];

const Geo = ({forma, extra}: {forma: Forma; extra: number}) => {
  if (forma.tipo === 'esfera') return <sphereGeometry args={[forma.r + extra, 20, 14]} />;
  if (forma.tipo === 'cilindro') {
    return <cylinderGeometry args={[forma.rt + extra, forma.rb + extra, forma.h, 14]} />;
  }
  return <boxGeometry args={[forma.x + 2 * extra, forma.y + 2 * extra, forma.z + 2 * extra]} />;
};

// Pieza con contorno negro grueso (casco invertido): da el look de línea 2D sobre volumen 3D.
export const Parte: React.FC<{
  forma: Forma;
  color: string;
  position?: Vec;
  rotation?: Vec;
  contorno?: number;
}> = ({forma, color, position = [0, 0, 0], rotation = [0, 0, 0], contorno = 0.035}) => (
  <group position={position} rotation={rotation}>
    <mesh>
      <Geo forma={forma} extra={contorno} />
      <meshBasicMaterial color="#000000" side={BackSide} />
    </mesh>
    <mesh>
      <Geo forma={forma} extra={0} />
      <meshLambertMaterial color={color} />
    </mesh>
  </group>
);

export const Persona: React.FC<{
  x: number;
  color: string;
  pantalon: string;
  expresion?: Expresion;
  gorra?: boolean;
  brazoDer?: number;
}> = ({x, color, pantalon, expresion = 'normal', gorra = false, brazoDer = -0.25}) => {
  const ceja = expresion === 'enojo' ? 0.5 : 0;
  return (
    <group position={[x, SUELO, 0]} scale={1.5}>
      <Parte forma={{tipo: 'cilindro', rt: 0.09, rb: 0.09, h: 0.8}} color={pantalon} position={[-0.13, 0.4, 0]} />
      <Parte forma={{tipo: 'cilindro', rt: 0.09, rb: 0.09, h: 0.8}} color={pantalon} position={[0.13, 0.4, 0]} />
      <Parte forma={{tipo: 'cilindro', rt: 0.24, rb: 0.2, h: 0.75}} color={color} position={[0, 1.15, 0]} />
      <Parte forma={{tipo: 'cilindro', rt: 0.07, rb: 0.07, h: 0.7}} color={color} position={[-0.32, 1.25, 0]} rotation={[0, 0, 0.25]} />
      <Parte forma={{tipo: 'cilindro', rt: 0.07, rb: 0.07, h: 0.7}} color={color} position={[0.32, 1.25, 0]} rotation={[0, 0, brazoDer]} />
      <Parte forma={{tipo: 'esfera', r: 0.26}} color="#f2c9a0" position={[0, 1.95, 0]} />

      {/* ojos grandes y cejas expresivas */}
      <Parte forma={{tipo: 'esfera', r: 0.09}} color="#ffffff" position={[-0.1, 2.0, 0.2]} contorno={0.02} />
      <Parte forma={{tipo: 'esfera', r: 0.09}} color="#ffffff" position={[0.1, 2.0, 0.2]} contorno={0.02} />
      <Parte forma={{tipo: 'esfera', r: 0.045}} color="#000000" position={[-0.1, 2.0, 0.28]} contorno={0.01} />
      <Parte forma={{tipo: 'esfera', r: 0.045}} color="#000000" position={[0.1, 2.0, 0.28]} contorno={0.01} />
      <Parte forma={{tipo: 'caja', x: 0.14, y: 0.035, z: 0.02}} color="#3a2412" position={[-0.1, 2.12, 0.23]} rotation={[0, 0, ceja]} />
      <Parte forma={{tipo: 'caja', x: 0.14, y: 0.035, z: 0.02}} color="#3a2412" position={[0.1, 2.12, 0.23]} rotation={[0, 0, -ceja]} />

      {/* boca según la expresión */}
      {expresion === 'sorpresa' && (
        <Parte forma={{tipo: 'esfera', r: 0.06}} color="#3a0000" position={[0, 1.8, 0.25]} contorno={0.01} />
      )}
      {expresion === 'risa' && (
        <Parte forma={{tipo: 'caja', x: 0.26, y: 0.12, z: 0.02}} color="#3a0000" position={[0, 1.8, 0.25]} contorno={0.01} />
      )}
      {(expresion === 'normal' || expresion === 'enojo') && (
        <Parte forma={{tipo: 'caja', x: 0.16, y: 0.03, z: 0.02}} color="#3a0000" position={[0, 1.8, 0.25]} contorno={0.01} />
      )}

      {gorra && (
        <>
          <Parte forma={{tipo: 'cilindro', rt: 0.27, rb: 0.27, h: 0.12}} color="#1d2a44" position={[0, 2.18, 0]} />
          <Parte forma={{tipo: 'caja', x: 0.4, y: 0.04, z: 0.25}} color="#1d2a44" position={[0, 2.14, 0.22]} />
        </>
      )}
    </group>
  );
};

export const Emu: React.FC<{x: number; z: number; paso: number; cuello: number}> = ({x, z, paso, cuello}) => (
  <group position={[x, SUELO, z]} scale={1.2}>
    <Parte forma={{tipo: 'cilindro', rt: 0.05, rb: 0.05, h: 0.8}} color="#c49a5a" position={[-0.16, 0.4, 0]} rotation={[0, 0, paso]} />
    <Parte forma={{tipo: 'cilindro', rt: 0.05, rb: 0.05, h: 0.8}} color="#c49a5a" position={[0.16, 0.4, 0]} rotation={[0, 0, -paso]} />
    <Parte forma={{tipo: 'esfera', r: 0.42}} color="#7a6248" position={[0, 0.85, 0]} />
    <Parte forma={{tipo: 'cilindro', rt: 0.07, rb: 0.09, h: 0.7}} color="#6e5a44" position={[0, 1.3 + cuello / 2, 0.25]} rotation={[0.5, 0, 0]} />
    <Parte forma={{tipo: 'esfera', r: 0.15}} color="#6e5a44" position={[0, 1.6 + cuello, 0.45]} />
    <Parte forma={{tipo: 'caja', x: 0.08, y: 0.06, z: 0.25}} color="#e0b040" position={[0, 1.56 + cuello, 0.66]} />
    <Parte forma={{tipo: 'esfera', r: 0.04}} color="#000000" position={[0.08, 1.66 + cuello, 0.55]} contorno={0.01} />
  </group>
);
