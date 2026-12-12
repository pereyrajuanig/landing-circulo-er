import { normalize } from './search.ts';
export interface NewsItem {
  id: string;
  data: {
    title: string;
    summary: string;
    category: 'noticia' | 'logro';
    status: 'draft' | 'published';
    publishedAt: string;
    featured?: boolean;
  };
}
export function publishedNews<T extends NewsItem>(items: T[], now = new Date()): T[] {
  for (const item of items)
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(item.id))
      throw new Error('Identificador de publicación inválido.');
  return items
    .filter(
      ({ data }) =>
        data.status === 'published' && new Date(data.publishedAt).getTime() <= now.getTime(),
    )
    .sort(
      (a, b) =>
        Date.parse(b.data.publishedAt) - Date.parse(a.data.publishedAt) || a.id.localeCompare(b.id),
    );
}
export function matchesNews(
  title: string,
  summary: string,
  category: string,
  query: string,
  selected: string,
) {
  return (
    (selected === 'all' || category === selected) &&
    normalize(title + ' ' + summary).includes(normalize(query))
  );
}
export const NEWS_BRANCHES = [
  'Paraná',
  'Cerrito',
  'Chajarí',
  'Colón',
  'Concepción del Uruguay',
  'Concordia',
  'Crespo',
  'Diamante',
  'Federación',
  'Federal',
  'Feliciano',
  'General Ramírez',
  'Gualeguay',
  'Gualeguaychú',
  'Hasenkamp',
  'La Paz',
  'María Grande',
  'Nogoyá',
  'Rosario del Tala',
  'San Salvador',
  'Santa Elena',
  'Urdinarrain',
  'Viale',
  'Victoria',
  'Villaguay',
] as const;
export function leadFirst<T extends { data: { featured?: boolean } }>(items: T[]): T[] {
  const index = items.findIndex(({ data }) => data.featured);
  if (index <= 0) return items;
  return [items[index], ...items.slice(0, index), ...items.slice(index + 1)];
}
const dateFormat = new Intl.DateTimeFormat('es-AR', {
  timeZone: 'America/Argentina/Buenos_Aires',
  day: 'numeric',
  month: 'long',
  year: 'numeric',
});
/**
 * Fecha visible de una novedad: la de la actividad cuando se conoce. Si la nota aclara que la
 * actividad fue anterior a la publicación y no hay fecha del hecho, no se muestra ninguna fecha.
 */
export function newsDate(data: {
  eventDate?: string;
  publishedAt: string;
  sourceContext?: string;
}) {
  if (data.eventDate) {
    const iso = data.eventDate + 'T12:00:00-03:00';
    return { iso: data.eventDate, label: dateFormat.format(new Date(iso)) };
  }
  if (data.sourceContext) return undefined;
  return { iso: data.publishedAt, label: dateFormat.format(new Date(data.publishedAt)) };
}
