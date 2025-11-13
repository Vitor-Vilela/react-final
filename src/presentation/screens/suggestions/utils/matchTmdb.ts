import { Movie } from '../../../../infrastructure/models/Movie';

export function pickBestMatch(
  results: Movie[],
  title: string,
): Movie | undefined {
  if (!results.length) return undefined;

  const exactTitle = results.find(
    r => r.title?.toLowerCase().trim() === title.toLowerCase().trim(),
  );
  if (exactTitle) return exactTitle;

  return results[0];
}
