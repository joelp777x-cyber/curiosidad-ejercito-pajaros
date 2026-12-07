// Guion aprobado: "El ejército que perdió contra los pájaros" (1932, Australia Occidental).
// 16 escenas, 67 segundos. Los hechos son reales; el granjero y los diálogos son inventados.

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
  {id: 1, inicio: 0, fin: 4.2, locucion: 'Australia declaró la guerra a unos pájaros.', elenco: ['mayor', 'emues'], zoom: [1.0, 1.16], sonido: [{archivo: 'whoosh.mp3', desde: 0}]},
  {id: 2, inicio: 4.2, fin: 8.4, locucion: 'Eran emúes, y arrasaban los trigales del oeste en aquel entonces.', elenco: ['granjero', 'emues'], zoom: [1.0, 1.08], etiqueta: '1932', sonido: [{archivo: 'pop.mp3', desde: 0.6}]},
  {id: 3, inicio: 8.4, fin: 12.6, locucion: 'Miles de aves cruzaban las cercas y se comían la cosecha entera.', elenco: ['emues'], zoom: [1.02, 1.14], paneo: [-0.6, 0.4], sonido: [{archivo: 'pasos.mp3', desde: 0.2}]},
  {id: 4, inicio: 12.6, fin: 16.8, locucion: 'Los granjeros pidieron al ejército, y el ejército mandó al mayor Meredith.', elenco: ['granjero', 'mayor'], zoom: [1.0, 1.1], sonido: [{archivo: 'pop.mp3', desde: 1.0}]},
  {id: 5, inicio: 16.8, fin: 21, locucion: 'Meredith llegó con dos ametralladoras Lewis y un permiso firmado.', elenco: ['camion', 'mayor'], zoom: [1.0, 1.12], paneo: [-0.9, 0.3], sonido: [{archivo: 'motor-camion.mp3', desde: 0}]},
  {id: 6, inicio: 21, fin: 25.2, locucion: 'Un granjero se rió: «Esos bichos no le tienen miedo a nadie.»', elenco: ['granjero', 'emues'], zoom: [1.0, 1.14], sonido: [{archivo: 'risa.mp3', desde: 1.4}, {archivo: 'vine-boom.mp3', desde: 1.4}]},
  {id: 7, inicio: 25.2, fin: 29.4, locucion: 'Otro gritó: «Con dos balas por ave, sobra.»', elenco: ['granjero', 'camion'], zoom: [1.04, 1.16], sonido: [{archivo: 'risa.mp3', desde: 0.8}]},
  {id: 8, inicio: 29.4, fin: 33.6, locucion: 'Meredith no contestó. Montó las armas y esperó.', elenco: ['mayor', 'camion'], zoom: [1.0, 1.2], sonido: [{archivo: 'tic-mira.mp3', desde: 1.2}]},
  {id: 9, inicio: 33.6, fin: 37.8, locucion: 'La primera ráfaga barrió el trigo y levantó polvo.', elenco: ['mayor', 'camion', 'emues'], zoom: [1.05, 1.28], sacudida: 0.09, sonido: [{archivo: 'ametralladora.mp3', desde: 0.5}]},
  {id: 10, inicio: 37.8, fin: 42, locucion: 'Los emúes corrieron en abanico, y el fuego cayó en el hueco.', elenco: ['emues'], zoom: [1.0, 1.12], sonido: [{archivo: 'whoosh.mp3', desde: 0.2}, {archivo: 'tierra.mp3', desde: 1.1}]},
  {id: 11, inicio: 42, fin: 46.2, locucion: 'Se fueron. Y volvieron. Y volvieron a irse.', elenco: ['emues'], zoom: [1.0, 1.07], sonido: [{archivo: 'pasos.mp3', desde: 0}]},
  {id: 12, inicio: 46.2, fin: 50.4, locucion: 'Se gastaron unas nueve mil balas en pocas semanas.', elenco: ['caja'], zoom: [1.0, 1.22], etiqueta: '9.000', sonido: [{archivo: 'casquillos.mp3', desde: 0.5}]},
  {id: 13, inicio: 50.4, fin: 54.6, locucion: 'Los emúes cruzaban el campo sin prisa, entre los casquillos.', elenco: ['mayor', 'emues'], zoom: [1.0, 1.06], paneo: [0.3, -0.3], sonido: [{archivo: 'pasos.mp3', desde: 0}]},
  {id: 14, inicio: 54.6, fin: 58.8, locucion: 'Verás: un emú corre a unos cincuenta kilómetros por hora.', elenco: ['emues'], zoom: [1.0, 1.12], etiqueta: '50 km/h', sonido: [{archivo: 'whoosh.mp3', desde: 0.1}]},
  {id: 15, inicio: 58.8, fin: 63, locucion: 'Y cambia de dirección sin avisar. La mira apunta a un lugar.', elenco: ['emues', 'mayor'], zoom: [1.05, 1.16], sacudida: 0.03, sonido: [{archivo: 'tic-mira.mp3', desde: 0.4}]},
  {id: 16, inicio: 63, fin: 67, locucion: 'El emú ya está en otro. Los pájaros ganaron.', elenco: ['emues', 'mayor'], zoom: [1.0, 1.1], sonido: [{archivo: 'bombo.mp3', desde: 1.0}]},
];

export const DURACION_SEG = ESCENAS[ESCENAS.length - 1].fin;

// Palabras clave: se resaltan en amarillo en los subtítulos.
export const CLAVES = ['guerra', 'pájaros', 'nueve', 'mil', '50', 'cambia', 'ganaron', '1932', 'ametralladoras', 'emúes'];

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

export type Trozo = {texto: string; inicio: number; fin: number};

// El estilo del canal de referencia pone una o dos palabras por cartel.
// Se agrupan de dos en dos, salvo que alguna sea larga: entonces va sola.
export const TROZOS: Trozo[] = (() => {
  const salida: Trozo[] = [];
  for (const e of ESCENAS) {
    const lista = PALABRAS.filter((p) => p.inicio >= e.inicio && p.inicio < e.fin);
    for (let i = 0; i < lista.length; i += 2) {
      const a = lista[i];
      const b = lista[i + 1];
      const juntas = b && a.texto.length + b.texto.length <= 14;
      salida.push({
        texto: juntas ? `${a.texto} ${b.texto}` : a.texto,
        inicio: a.inicio,
        fin: juntas ? b.fin : a.fin,
      });
      if (juntas) i += 1;
    }
  }
  return salida;
})();
