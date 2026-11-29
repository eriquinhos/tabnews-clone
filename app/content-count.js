export async function getPublishedContentCount(fetcher = fetch) {
  const response = await fetcher(
    'https://www.tabnews.com.br/api/v1/contents?per_page=1&strategy=new',
    { next: { revalidate: 60 }, signal: AbortSignal.timeout(8000) },
  );

  if (!response.ok) {
    throw new Error(`API do TabNews retornou HTTP ${response.status}`);
  }

  const total = response.headers.get('x-pagination-total-rows');
  if (total === null || !/^\d+$/.test(total) || !Number.isSafeInteger(Number(total))) {
    throw new Error('A API do TabNews retornou um total de conteúdos inválido');
  }

  return Number(total);
}
