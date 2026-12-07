import {Config} from '@remotion/cli/config';

// Three.js necesita ANGLE para que el render en Chromium funcione.
// En GitHub Actions no hay GPU: swangle es ANGLE en software y funciona igual.
// En tu ordenador con GPU se usa 'angle', que es más rápido.
Config.setChromiumOpenGlRenderer(process.env.CI ? 'swangle' : 'angle');
