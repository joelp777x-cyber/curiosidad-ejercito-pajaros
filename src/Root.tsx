import React from 'react';
import {Composition} from 'remotion';
import {Short} from './Short';
import {DURACION_SEG, FPS} from './guion';

export const RemotionRoot: React.FC = () => (
  <Composition
    id="EjercitoPajaros"
    component={Short}
    durationInFrames={Math.round(DURACION_SEG * FPS)}
    fps={FPS}
    width={1080}
    height={1920}
  />
);
