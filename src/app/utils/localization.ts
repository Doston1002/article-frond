export function getLocalizedText(item: any, field: string, language: string): string {
  if (!item) return '';

  const normalizedLang = language?.toLowerCase().startsWith('ru')
    ? 'Ru'
    : language?.toLowerCase().startsWith('en')
    ? 'En'
    : 'Uz';

  const preferredKey = `${field}${normalizedLang}`;
  const preferredValue = item[preferredKey];

  if (typeof preferredValue === 'string' && preferredValue.trim().length > 0) {
    return preferredValue;
  }

  const generalValue = item[field];
  if (typeof generalValue === 'string' && generalValue.trim().length > 0) {
    return generalValue;
  }

  const fallbackKeys = [`${field}Uz`, `${field}Ru`, `${field}En`];
  for (const key of fallbackKeys) {
    const value = item[key];
    if (typeof value === 'string' && value.trim().length > 0) {
      return value;
    }
  }

  return '';
}
