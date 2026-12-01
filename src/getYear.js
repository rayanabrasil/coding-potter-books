// Extrai o ano (4 dígitos) de datas como "Jun 26, 1997" ou "1997-06-26".
export function getYear(releaseDate) {
  const match = String(releaseDate ?? '').match(/\d{4}/);
  return match ? match[0] : 'Ano não informado';
}
