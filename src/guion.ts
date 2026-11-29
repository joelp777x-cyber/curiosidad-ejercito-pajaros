// Guion aprobado: "El ejército que perdió contra los pájaros" (1932, Australia Occidental).
// Tiempos en segundos. Los hechos son reales; el granjero y el diálogo son inventados.

export type Elenco = 'mayor' | 'granjero' | 'emues' | 'camion' | 'caja';

// desde: segundos después del inicio de la escena
export type Sonido = {archivo: string; desde: number};

export type Escena = {
  id: number;
  inicio: number;
  fin: number;
  locucion: string;
  elenco: Elenco[];
  zoom: [number, number];
  paneo?: [number, number];
  sacudida?: number;
  etiqueta?: string;
  sonido: Sonido[];
};

export const FPS = 60;
export const SUELO = -2.2;

export const ESCENAS: Escena[] = [
  {id: 1, inicio: 0, fin: 2.5, locucion: 'Australia declaró la guerra a unos pájaros.', elenco: ['mayor', 'emues'], zoom: [1.0, 1.15], sonido: [{archivo: 'whoosh.mp3', desde: 0}]},
  {id: 2, inicio: 2.5, fin: 5, locucion: 'Eran emúes, y arrasaban los campos de trigo en 1932.', elenco: ['granjero', 'emues'], zoom: [1.0, 1.08], etiqueta: '1932', sonido: [{archivo: 'pop.mp3', desde: 0.6}]},
  {id: 3, inicio: 5, fin: 7.5, locucion: 'El gobierno mandó al mayor Meredith con dos ametralladoras Lewis.', elenco: ['camion', 'mayor'], zoom: [1.0, 1.1], paneo: [-0.8, 0.2], sonido: [{archivo: 'motor-camion.mp3', desde: 0}]},
  {id: 4, inicio: 7.5, fin: 10, locucion: 'Un granjero se rió: «Esos bichos no le tienen miedo a nadie.»', elenco: ['granjero', 'emues'], zoom: [1.0, 1.12], sonido: [{archivo: 'risa.mp3', desde: 1.2}, {archivo: 'vine-boom.mp3', desde: 1.2}]},
  {id: 5, inicio: 10, fin: 12.5, locucion: 'Meredith apuntó, y disparó.', elenco: ['mayor', 'camion', 'emues'], zoom: [1.05, 1.25], sacudida: 0.08, sonido: [{archivo: 'ametralladora.mp3', desde: 0.8}]},
  {id: 6, inicio: 12.5, fin: 15, locucion: 'Los emúes se dispersaron, y el fuego cayó en el hueco.', elenco: ['emues'], zoom: [1.0, 1.1], sonido: [{archivo: 'whoosh.mp3', desde: 0.2}, {archivo: 'tierra.mp3', desde: 1.0}]},
  {id: 7, inicio: 15, fin: 17.5, locucion: 'Se fueron. Y volvieron. Una y otra vez.', elenco: ['emues'], zoom: [1.0, 1.06], sonido: [{archivo: 'pasos.mp3', desde: 0}]},
  {id: 8, inicio: 17.5, fin: 20, locucion: 'Se gastaron unas nueve mil balas.', elenco: ['caja'], zoom: [1.0, 1.2], etiqueta: '9.000', sonido: [{archivo: 'casquillos.mp3', desde: 0.5}]},
  {id: 9, inicio: 20, fin: 22.5, locucion: 'Y los emúes cruzaban el campo sin prisa.', elenco: ['mayor', 'emues'], zoom: [1.0, 1.05], paneo: [0.3, -0.3], sonido: [{archivo: 'pasos.mp3', desde: 0}]},
  {id: 10, inicio: 22.5, fin: 25, locucion: 'Verás: un emú corre a unos 50 kilómetros por hora.', elenco: ['emues'], zoom: [1.0, 1.1], etiqueta: '50 km/h', sonido: [{archivo: 'whoosh.mp3', desde: 0.1}]},
  {id: 11, inicio: 25, fin: 27.5, locucion: 'Y cambia de dirección sin avisar.', elenco: ['emues', 'mayor'], zoom: [1.05, 1.15], sacudida: 0.03, sonido: [{archivo: 'pop.mp3', desde: 1.0}, {archivo: 'whoosh.mp3', desde: 1.0}]},
  {id: 12, inicio: 27.5, fin: 30, locucion: 'Una ametralladora apunta a un lugar. El emú ya está en otro.', elenco: ['mayor', 'emues'], zoom: [1.0, 1.15], sonido: [{archivo: 'tic-mira.mp3', desde: 0.4}, {archivo: 'pop.mp3', desde: 1.4}]},
  {id: 13, inicio: 30, fin: 32.5, locucion: 'Así que el ejército se retiró.', elenco: ['camion', 'mayor'], zoom: [1.1, 1.0], paneo: [0, 0.8], sonido: [{archivo: 'motor-camion.mp3', desde: 0}]},
  {id: 14, inicio: 32.5, fin: 35, locucion: 'Los pájaros ganaron.', elenco: ['emues', 'mayor'], zoom: [1.0, 1.05], sonido: [{archivo: 'bombo.mp3', desde: 1.2}]},
  {id: 15, inicio: 35, fin: 38, locucion: 'El granjero que se reía mira ahora cómo comen su trigo.', elenco: ['granjero', 'emues'], zoom: [1.05, 1.2], sonido: [{archivo: 'picoteo.mp3', desde: 0.2}, {archivo: 'pop.mp3', desde: 2.6}]},
];

export const DURACION_SEG = ESCENAS[ESCENAS.length - 1].fin;

// Palabras clave: se resaltan en amarillo en los subtítulos.
export const CLAVES = ['guerra', 'pájaros', 'nueve', 'mil', '50', 'cambia', 'ganaron', '1932', 'ametralladoras'];

const normalizar = (s: string) => s.toLowerCase().replace(/[^\p{L}\d]/gu, '');
export const esClave = (palabra: string) => CLAVES.includes(normalizar(palabra));

export type Palabra = {texto: string; inicio: number; fin: number};

// Tiempos repartidos a partes iguales dentro de cada escena.
// Para sincronía exacta, sustituye inicio/fin por los tiempos de ElevenLabs.
export const PALABRAS: Palabra[] = ESCENAS.flatMap((e) => {
  const lista = e.locucion.split(/\s+/);
  const duracion = (e.fin - e.inicio - 0.25) / lista.length;
  return lista.map((texto, i) => ({
    texto,
    inicio: e.inicio + i * duracion,
    fin: e.inicio + (i + 1) * duracion,
  }));
});
