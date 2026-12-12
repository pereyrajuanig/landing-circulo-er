import comunidad from '../assets/reference/comunidad.jpg';
import habitacion from '../assets/reference/habitacion.jpg';
import habitacion2 from '../assets/reference/habitacion2.jpg';
import habitacion3 from '../assets/reference/habitacion3.jpg';
import entorno from '../assets/reference/entorno.jpg';
import salon from '../assets/reference/salon.jpg';
import salud from '../assets/reference/salud.jpg';
import tramites from '../assets/reference/tramites.jpg';
import farmacia from '../assets/reference/farmacia.jpg';
import recreacion from '../assets/reference/recreacion.jpg';
import gestion from '../assets/reference/gestion.jpg';
import institucion from '../assets/reference/institucion.jpg';

import type { ImageMetadata } from 'astro';
import inst02 from '../assets/institutional/parana-consultorio-02.jpg';
import inst03 from '../assets/institutional/parana-podologia-03.jpg';
import inst04 from '../assets/institutional/parana-habitacion-doble-04.jpg';
import inst05 from '../assets/institutional/parana-los-laureles-30-personas-05.jpg';
import inst06 from '../assets/institutional/parana-los-laureles-50-personas-06.jpg';
import inst07 from '../assets/institutional/parana-las-rosas-exterior-07.jpg';
import inst08 from '../assets/institutional/parana-las-rosas-parrillas-08.jpg';
import inst09 from '../assets/institutional/concepcion-del-uruguay-alojamiento-09.jpg';
import inst10 from '../assets/institutional/concordia-inauguracion-10.jpg';
import inst11 from '../assets/institutional/concordia-encuentro-social-11.jpg';
import inst12 from '../assets/institutional/rosario-del-tala-actividades-12.jpg';
import inst13 from '../assets/institutional/federacion-complejo-habitacional-13.jpg';
import inst14 from '../assets/institutional/federacion-salud-lentes-talleres-14.jpg';
import inst15 from '../assets/institutional/federal-nueva-sede-15.jpg';
import inst16 from '../assets/institutional/federal-actividades-16.jpg';
import inst17 from '../assets/institutional/feliciano-sede-salud-terreno-17.jpg';
import inst18 from '../assets/institutional/diamante-rehabilitacion-obras-18.jpg';
import inst19 from '../assets/institutional/crespo-salon-80-personas-19.jpg';
import inst20 from '../assets/institutional/maria-grande-alojamiento-20.jpg';
import inst21 from '../assets/institutional/maria-grande-comedor-21.jpg';
import inst22 from '../assets/institutional/hasenkamp-sede-salon-22.jpg';
import inst23 from '../assets/institutional/hasenkamp-sede-salon-23.jpg';
import inst24 from '../assets/institutional/chajari-asesoramiento-24.jpg';
import news00 from '../assets/news/parana-transposicion-de-mando.jpg';
import news01 from '../assets/news/parana-dia-del-policia-retirado.jpg';
import news02 from '../assets/news/concordia-complejo-habitacional.jpg';
import news03 from '../assets/news/gualeguaychu-salon-multieventos.jpg';
import news04 from '../assets/news/federal-asamblea-general.jpg';
import news05 from '../assets/news/federal-asamblea-instituciones.jpg';
import news06 from '../assets/news/campeones-de-bochas.jpg';
import news07 from '../assets/news/diamante-50-anos.jpg';
import news08 from '../assets/news/federacion-recetas-medicas.jpg';
import news09 from '../assets/news/concordia-encuentro-mujeres.jpg';
import dossierCaptions from '../content/dossier-photo-captions.json';
const stockPhotos = {
  comunidad: {
    src: comunidad,
    title: 'Encuentro de referencia',
    alt: 'Fotografía de referencia: personas mayores conversando y compartiendo una reunión.',
    note: 'Imagen ilustrativa de personas y actividades ajenas al Círculo.',
    author: 'Alena Darmel',
    source: 'https://www.pexels.com/photo/elderly-people-having-a-get-together-8153752/',
  },
  habitacion: {
    src: habitacion,
    title: 'Habitación de referencia',
    alt: 'Fotografía de referencia de una habitación de hotel con dos camas y muebles de madera.',
    note: 'Imagen ilustrativa de un espacio ajeno al Círculo.',
    author: 'Quang Nguyen Vinh',
    source: 'https://www.pexels.com/photo/interior-design-of-hotel-room-14021928/',
  },
  habitacion2: {
    src: habitacion2,
    title: 'Otra habitación de referencia',
    alt: 'Fotografía de referencia de un dormitorio con camas individuales y luz natural.',
    note: 'Imagen ilustrativa de un espacio ajeno al Círculo.',
    author: 'Amelia Hallsworth',
    source: 'https://www.pexels.com/photo/single-beds-inside-a-hotel-room-5461590/',
  },
  habitacion3: {
    src: habitacion3,
    title: 'Dormitorio de referencia',
    alt: 'Fotografía de referencia de un dormitorio con dos camas y revestimientos de madera.',
    note: 'Imagen ilustrativa de un espacio ajeno al Círculo.',
    author: 'Ahmet ÇÖTÜR',
    source: 'https://www.pexels.com/photo/bedroom-with-two-single-beds-26859040/',
  },
  entorno: {
    src: entorno,
    title: 'Paisaje de referencia',
    alt: 'Fotografía de referencia de un atardecer junto al río en un entorno natural.',
    note: 'Paisaje ilustrativo. La dirección del alojamiento se confirma con el Círculo.',
    author: 'Pato Mec',
    source: 'https://www.pexels.com/photo/relaxing-afternoon-by-river-in-entre-rios-35322404/',
  },
  salon: {
    src: salon,
    title: 'Salón de referencia',
    alt: 'Fotografía de referencia de un salón con mesas, sillas, plantas e iluminación para un encuentro.',
    note: 'Imagen ilustrativa de un espacio ajeno al Círculo.',
    author: 'Matheus Bertelli',
    source: 'https://www.pexels.com/photo/decorated-hall-in-restaurant-16985131/',
  },
  salud: {
    src: salud,
    title: 'Atención de referencia',
    alt: 'Fotografía de referencia de una profesional de salud conversando con una persona en un consultorio.',
    note: 'Imagen ilustrativa de una atención ajena al Círculo.',
    author: 'cottonbro studio',
    source: 'https://www.pexels.com/photo/a-doctor-talking-the-patient-7579831/',
  },
  tramites: {
    src: tramites,
    title: 'Asesoramiento de referencia',
    alt: 'Fotografía de referencia de una consulta con documentos sobre una mesa.',
    note: 'Imagen ilustrativa de una atención ajena al Círculo.',
    author: 'RDNE Stock project',
    source: 'https://www.pexels.com/photo/an-agent-showing-documents-to-his-client-7821671/',
  },
  farmacia: {
    src: farmacia,
    title: 'Farmacia de referencia',
    alt: 'Fotografía de referencia de la atención en el mostrador de una farmacia.',
    note: 'Imagen ilustrativa de una atención ajena al Círculo.',
    author: 'cottonbro studio',
    source: 'https://www.pexels.com/photo/a-man-giving-a-small-black-bottle-to-the-woman-8657359/',
  },
  recreacion: {
    src: recreacion,
    title: 'Actividad al aire libre de referencia',
    alt: 'Fotografía de referencia de personas mayores paseando y conversando en un jardín.',
    note: 'Imagen ilustrativa de personas y actividades ajenas al Círculo.',
    author: 'Wellness Gallery Catalyst Foundation',
    source: 'https://www.pexels.com/photo/elderly-women-walking-in-the-park-12085752/',
  },
  gestion: {
    src: gestion,
    title: 'Trabajo de gestión de referencia',
    alt: 'Fotografía de referencia de personas compartiendo documentos durante una reunión.',
    note: 'Imagen ilustrativa de una atención ajena al Círculo.',
    author: 'Mizuno K',
    source: 'https://www.pexels.com/photo/reading-documents-in-office-12899096/',
  },
  institucion: {
    src: institucion,
    title: 'Vínculos de referencia',
    alt: 'Fotografía de referencia de un abrazo entre dos personas mayores.',
    note: 'Imagen ilustrativa de personas y actividades ajenas al Círculo.',
    author: 'Kampus Production',
    source:
      'https://www.pexels.com/photo/photograph-of-an-elderly-man-hugging-another-person-8201170/',
  },
};

export interface SitePhoto {
  src: ImageMetadata;
  title: string;
  alt: string;
  note: string;
  kind: 'institutional' | 'reference';
  credit: string;
  source?: string;
  /** 'top' mantiene visible la parte de arriba (carteles, cartas) cuando la foto se recorta. */
  focus?: 'top';
}
export const photos: Record<string, SitePhoto> = Object.fromEntries(
  Object.entries(stockPhotos).map(([key, photo]) => [
    key,
    {
      ...photo,
      kind: 'reference' as const,
      credit: 'Foto: ' + photo.author + ' / Pexels ↗',
    },
  ]),
);

photos['parana-consultorio-02'] = {
  src: inst02,
  title: 'Paraná · consultorio',
  alt: 'Consultorio de Paraná con camilla y equipamiento de atención.',
  note: 'Paraná · consultorio.',
  kind: 'institutional',
  credit: 'Foto del Círculo',
};

photos['parana-podologia-03'] = {
  src: inst03,
  title: 'Paraná · podología',
  alt: 'Sillón y equipamiento de podología de la sede de Paraná.',
  note: 'Paraná · podología.',
  kind: 'institutional',
  credit: 'Foto del Círculo',
};

photos['parana-habitacion-doble-04'] = {
  src: inst04,
  title: 'Paraná · habitación',
  alt: 'Habitación de Paraná con dos camas individuales, televisor y armario.',
  note: 'Paraná · habitación.',
  kind: 'institutional',
  credit: 'Foto del Círculo',
};

photos['parana-los-laureles-30-personas-05'] = {
  src: inst05,
  title: 'Los Laureles · cocina',
  alt: 'Cocina de Los Laureles con heladera, mesada y cocina.',
  note: 'Los Laureles · cocina.',
  kind: 'institutional',
  credit: 'Foto del Círculo',
};

photos['parana-los-laureles-50-personas-06'] = {
  src: inst06,
  title: 'Los Laureles · salón',
  alt: 'Salón Los Laureles con mesas y sillas junto a sus ventanales.',
  note: 'Los Laureles · salón.',
  kind: 'institutional',
  credit: 'Foto del Círculo',
};

photos['parana-las-rosas-exterior-07'] = {
  src: inst07,
  title: 'Las Rosas · asador',
  alt: 'Asador circular techado y espacio verde de Las Rosas, Paraná.',
  note: 'Las Rosas · asador.',
  kind: 'institutional',
  credit: 'Foto del Círculo',
};

photos['parana-las-rosas-parrillas-08'] = {
  src: inst08,
  title: 'Las Rosas · parrilla',
  alt: 'Parrillas techadas del espacio Las Rosas en Paraná.',
  note: 'Las Rosas · parrilla.',
  kind: 'institutional',
  credit: 'Foto del Círculo',
};

photos['concepcion-del-uruguay-alojamiento-09'] = {
  src: inst09,
  title: 'C. del Uruguay · habitación',
  alt: 'Habitación con dos camas individuales en Concepción del Uruguay.',
  note: 'C. del Uruguay · habitación.',
  kind: 'institutional',
  credit: 'Foto del Círculo',
};

photos['concordia-inauguracion-10'] = {
  src: inst10,
  title: 'Concordia · inauguración',
  alt: 'Acto de inauguración de un espacio institucional en Concordia.',
  note: 'Concordia · inauguración.',
  kind: 'institutional',
  credit: 'Foto del Círculo',
};

photos['concordia-encuentro-social-11'] = {
  src: inst11,
  title: 'Concordia · encuentro',
  alt: 'Encuentro social de integrantes del Círculo en Concordia.',
  note: 'Concordia · encuentro.',
  kind: 'institutional',
  credit: 'Foto del Círculo',
};

photos['rosario-del-tala-actividades-12'] = {
  src: inst12,
  title: 'Rosario del Tala · salón',
  alt: 'Salón preparado para una actividad en Rosario del Tala.',
  note: 'Rosario del Tala · salón.',
  kind: 'institutional',
  credit: 'Foto del Círculo',
};

photos['federacion-complejo-habitacional-13'] = {
  src: inst13,
  title: 'Federación · alojamiento',
  alt: 'Exterior del complejo habitacional presentado para Federación.',
  note: 'Federación · alojamiento.',
  kind: 'institutional',
  credit: 'Foto del Círculo',
};

photos['federacion-salud-lentes-talleres-14'] = {
  src: inst14,
  title: 'Federación · taller',
  alt: 'Personas participando de un taller creativo en Federación.',
  note: 'Federación · taller.',
  kind: 'institutional',
  credit: 'Foto del Círculo',
};

photos['federal-nueva-sede-15'] = {
  src: inst15,
  title: 'Federal · sede',
  alt: 'Frente de la sede del Círculo en Federal.',
  note: 'Federal · sede.',
  kind: 'institutional',
  credit: 'Foto del Círculo',
};

photos['federal-actividades-16'] = {
  src: inst16,
  title: 'Federal · viaje',
  alt: 'Grupo participante de una actividad sociocultural de Federal.',
  note: 'Federal · viaje.',
  kind: 'institutional',
  credit: 'Foto del Círculo',
};

photos['feliciano-sede-salud-terreno-17'] = {
  src: inst17,
  title: 'Feliciano · atención',
  alt: 'Atención y conversación con integrantes en Feliciano.',
  note: 'Feliciano · atención.',
  kind: 'institutional',
  credit: 'Foto del Círculo',
};

photos['diamante-rehabilitacion-obras-18'] = {
  src: inst18,
  title: 'Diamante · rehabilitación',
  alt: 'Bicicletas y elementos del gimnasio de rehabilitación de Diamante.',
  note: 'Diamante · rehabilitación.',
  kind: 'institutional',
  credit: 'Foto del Círculo',
};

photos['crespo-salon-80-personas-19'] = {
  src: inst19,
  title: 'Crespo · salón',
  alt: 'Sector iluminado del salón presentado para Crespo.',
  note: 'Crespo · salón.',
  kind: 'institutional',
  credit: 'Foto del Círculo',
};

photos['maria-grande-alojamiento-20'] = {
  src: inst20,
  title: 'María Grande · habitación',
  alt: 'Habitación del alojamiento de María Grande.',
  note: 'María Grande · habitación.',
  kind: 'institutional',
  credit: 'Foto del Círculo',
};

photos['maria-grande-comedor-21'] = {
  src: inst21,
  title: 'María Grande · comedor',
  alt: 'Comedor y cocina del alojamiento de María Grande.',
  note: 'María Grande · comedor.',
  kind: 'institutional',
  credit: 'Foto del Círculo',
};

photos['hasenkamp-sede-salon-22'] = {
  src: inst22,
  title: 'Hasenkamp · salón',
  alt: 'Interior del salón presentado para Hasenkamp.',
  note: 'Hasenkamp · salón.',
  kind: 'institutional',
  credit: 'Foto del Círculo',
};

photos['hasenkamp-sede-salon-23'] = {
  src: inst23,
  title: 'Hasenkamp · cocina',
  alt: 'Cocina del espacio institucional de Hasenkamp.',
  note: 'Hasenkamp · cocina.',
  kind: 'institutional',
  credit: 'Foto del Círculo',
};

photos['chajari-asesoramiento-24'] = {
  src: inst24,
  title: 'Chajarí · oficina',
  alt: 'Oficina de asesoramiento presentada para Chajarí.',
  note: 'Chajarí · oficina.',
  kind: 'institutional',
  credit: 'Foto del Círculo',
};

const dossierImages = import.meta.glob<ImageMetadata>('../assets/institutional/dossier/*.webp', {
  eager: true,
  import: 'default',
});
const captions: Record<string, { title: string; alt: string }> = dossierCaptions;
for (const [path, src] of Object.entries(dossierImages)) {
  const key = path.slice(path.lastIndexOf('/') + 1, -'.webp'.length);
  const caption = captions[key];
  if (caption) {
    photos[key] = {
      ...caption,
      src,
      note: caption.title + '.',
      kind: 'institutional',
      credit: 'Foto del Círculo',
    };
  } else {
    const existing = photos[key];
    if (!existing) throw new Error('Falta el epígrafe de ' + key);
    photos[key] = { ...existing, src };
  }
}

// Fotos de novedades publicadas en Facebook por el Círculo y sus filiales.
photos['news-parana-transposicion-de-mando'] = {
  src: news00,
  title: 'Paraná · asunción',
  alt: 'Acto de transposición de mando en la sede del Círculo en Paraná.',
  note: 'Paraná · asunción.',
  kind: 'institutional',
  credit: 'Foto publicada en Facebook por el Círculo',
};
photos['news-parana-dia-del-policia-retirado'] = {
  src: news01,
  title: 'Paraná · Día del Policía Retirado',
  alt: 'Carta del presidente del Círculo, Comisario General Luis Orlando Núñez, por el Día del Policía Retirado.',
  note: 'Paraná · Día del Policía Retirado.',
  kind: 'institutional',
  credit: 'Foto publicada en Facebook por el Círculo',
  focus: 'top',
};
photos['news-concordia-complejo-habitacional'] = {
  src: news02,
  title: 'Concordia · complejo habitacional',
  alt: 'Integrantes del Círculo celebran la inauguración del complejo habitacional de Concordia.',
  note: 'Concordia · complejo habitacional.',
  kind: 'institutional',
  credit: 'Foto publicada en Facebook por el Círculo',
};
photos['news-gualeguaychu-salon-multieventos'] = {
  src: news03,
  title: 'Gualeguaychú · salón multieventos',
  alt: 'Acto de inauguración del salón multieventos de la Filial Gualeguaychú.',
  note: 'Gualeguaychú · salón multieventos.',
  kind: 'institutional',
  credit: 'Foto publicada en Facebook por el Círculo',
};
photos['news-federal-asamblea-general'] = {
  src: news04,
  title: 'Federal · asamblea',
  alt: 'Mesa de autoridades durante la Asamblea General Ordinaria en Federal.',
  note: 'Federal · asamblea.',
  kind: 'institutional',
  credit: 'Foto publicada en Facebook por el Círculo',
};
photos['news-federal-asamblea-instituciones'] = {
  src: news05,
  title: 'Federal · asamblea',
  alt: 'Asociados reunidos en el salón durante la Asamblea del Círculo en Federal.',
  note: 'Federal · asamblea.',
  kind: 'institutional',
  credit: 'Foto publicada en Facebook por el Círculo',
};
photos['news-campeones-de-bochas'] = {
  src: news06,
  title: 'Círculo · bochas',
  alt: 'Campeones de bochas del Círculo con sus premios.',
  note: 'Círculo · bochas.',
  kind: 'institutional',
  credit: 'Foto publicada en Facebook por el Círculo',
};
photos['news-diamante-50-anos'] = {
  src: news07,
  title: 'Diamante · 50 años',
  alt: 'Discurso durante el acto por los 50 años de la Filial Diamante.',
  note: 'Diamante · 50 años.',
  kind: 'institutional',
  credit: 'Foto publicada en Facebook por el Círculo',
};
photos['news-federacion-recetas-medicas'] = {
  src: news08,
  title: 'Federación · atención médica',
  alt: 'Aviso de atención médica para recetas en la Filial Federación.',
  note: 'Federación · atención médica.',
  kind: 'institutional',
  credit: 'Foto publicada en Facebook por el Círculo',
};
photos['news-concordia-encuentro-mujeres'] = {
  src: news09,
  title: 'Concordia · encuentro',
  alt: 'Retiradas y pensionadas reunidas en un encuentro de camaradería en Concordia.',
  note: 'Concordia · encuentro.',
  kind: 'institutional',
  credit: 'Foto publicada en Facebook por el Círculo',
};

// Galerías de las novedades: una carpeta con fotos nombradas <nota>-<origen>-<n>.jpg.
const newsGalleryFiles = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/news/gallery/*.jpg',
  {
    eager: true,
  },
);
const newsGalleryText: Record<string, { title: string; alt: string }> = {
  'asumio-la-nueva-comision-directiva': {
    title: 'Paraná · asunción',
    alt: 'Firma del acta en el acto de asunción de la nueva Comisión Directiva, en Paraná.',
  },
  'concordia-complejo-habitacional': {
    title: 'Concordia · complejo habitacional',
    alt: 'Inauguración del complejo habitacional de la Filial Concordia.',
  },
  'gualeguaychu-salon-jose-gareca-hernandez': {
    title: 'Gualeguaychú · salón multieventos',
    alt: 'Inauguración del salón multieventos de la Filial Gualeguaychú.',
  },
  'asamblea-general-ordinaria-federal': {
    title: 'Federal · asamblea',
    alt: 'Asamblea General Ordinaria del Círculo en Federal.',
  },
  'oser-caja-y-caysper-en-la-asamblea': {
    title: 'Federal · asamblea',
    alt: 'Asociados durante la Asamblea del Círculo en Federal.',
  },
  'campeones-de-bochas': {
    title: 'Círculo · bochas',
    alt: 'Entrega de premios a los campeones de bochas del Círculo.',
  },
  'diamante-50-anos': {
    title: 'Diamante · 50 años',
    alt: 'Celebración de los 50 años de la Filial Diamante.',
  },
  'encuentros-de-mujeres-retiradas-y-pensionadas': {
    title: 'Concordia · encuentro',
    alt: 'Encuentro de camaradería de retiradas y pensionadas en Concordia.',
  },
};
for (const [path, file] of Object.entries(newsGalleryFiles)) {
  const name = path
    .split('/')
    .pop()!
    .replace(/\.jpg$/, '');
  const note = Object.keys(newsGalleryText).find((id) => name.startsWith(id + '-'));
  if (!note) throw new Error('Foto de galería sin nota: ' + name);
  const { title, alt } = newsGalleryText[note];
  photos['news-gallery-' + name] = {
    src: file.default,
    title,
    alt,
    note: title + '.',
    kind: 'institutional',
    credit: 'Foto publicada en Facebook por el Círculo',
  };
}

export const servicePhotoKeys: Record<string, string> = {
  salud: 'parana-consultorio-02',
  tramites: 'chajari-asesoramiento-24',
  farmacia: 'farmacia',
  turismo: 'federacion-complejo-habitacional-13',
  recreacion: 'concordia-encuentro-social-11',
};
export const stayGalleryKeys: Record<string, string[]> = {
  parana: [
    'parana-habitacion-doble-04',
    'parana-habitacion-matrimonial',
    'parana-alojamiento-bano',
    'parana-alojamiento-bano-amplio',
  ],
  'maria-grande': ['maria-grande-alojamiento-20', 'maria-grande-comedor-21', 'maria-grande-bano'],
  'concepcion-del-uruguay': [
    'concepcion-del-uruguay-alojamiento-09',
    'concepcion-comedor',
    'concepcion-fachada',
  ],
  federacion: ['federacion-complejo-habitacional-13'],
  victoria: ['habitacion3', 'entorno'],
  nogoya: ['habitacion2', 'entorno'],
  'la-paz': ['habitacion3', 'entorno'],
  'santa-elena': ['habitacion', 'entorno'],
};
export const stayPhotoKeys: Record<string, string> = Object.fromEntries(
  Object.entries(stayGalleryKeys).map(([key, value]) => [key, value[0]]),
);
