import {Config} from '@remotion/cli/config';

// Three.js necesita el renderizador ANGLE para que el render en Chromium funcione.
Config.setChromiumOpenGlRenderer('angle');
