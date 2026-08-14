import type { FipeBrand, FipeModel, FipeResult, FipeYear } from './types';

// API pública e gratuita da tabela FIPE (mesma usada na landing page em index.html).
const FIPE_API = 'https://parallelum.com.br/fipe/api/v1/carros';

async function getJSON<T>(path: string): Promise<T> {
  const res = await fetch(FIPE_API + path);
  if (!res.ok) throw new Error(`FIPE request failed (${res.status}) for ${path}`);
  return res.json() as Promise<T>;
}

export function fetchBrands(): Promise<FipeBrand[]> {
  return getJSON('/marcas');
}

export function fetchModels(brandCode: string): Promise<FipeModel[]> {
  return getJSON<{ modelos: FipeModel[] }>(`/marcas/${brandCode}/modelos`).then((d) => d.modelos ?? []);
}

export function fetchYears(brandCode: string, modelCode: string | number): Promise<FipeYear[]> {
  return getJSON(`/marcas/${brandCode}/modelos/${modelCode}/anos`);
}

export function fetchValue(
  brandCode: string,
  modelCode: string | number,
  yearCode: string
): Promise<FipeResult> {
  return getJSON(`/marcas/${brandCode}/modelos/${modelCode}/anos/${yearCode}`);
}
