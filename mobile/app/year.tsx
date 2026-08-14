import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { PickerList } from '../components/PickerList';
import { Screen } from '../components/Screen';
import { useConsultation } from '../lib/consultation-context';
import { fetchValue, fetchYears } from '../lib/fipe';
import { addHistoryEntry } from '../lib/history';
import type { FipeYear } from '../lib/types';

export default function YearScreen() {
  const router = useRouter();
  const { plate, brandCode, brandName, modelCode, modelName, setResult } = useConsultation();
  const [years, setYears] = useState<FipeYear[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(() => {
    if (!brandCode || !modelCode) return;
    setLoading(true);
    setError('');
    fetchYears(brandCode, modelCode)
      .then(setYears)
      .catch(() => setError('Não foi possível carregar os anos. Tente novamente.'))
      .finally(() => setLoading(false));
  }, [brandCode, modelCode]);

  useEffect(() => {
    if (!brandCode || !modelCode) {
      router.replace(brandCode ? '/model' : '/brand');
      return;
    }
    load();
  }, [brandCode, modelCode, load, router]);

  const selectYear = useCallback(
    async (yearCode: string) => {
      if (!brandCode || !modelCode) return;
      setLoading(true);
      setError('');
      try {
        const result = await fetchValue(brandCode, modelCode, yearCode);
        setResult(result);
        await addHistoryEntry({
          id: `${Date.now()}`,
          plate,
          brand: result.Marca,
          model: result.Modelo,
          yearLabel: `${result.AnoModelo} · ${result.Combustivel}`,
          value: result.Valor,
          fipeCode: result.CodigoFipe,
          reference: result.MesReferencia,
          consultedAt: new Date().toISOString(),
        });
        router.replace('/result');
      } catch {
        setLoading(false);
        setError('Não foi possível consultar o valor FIPE agora. Tente novamente.');
      }
    },
    [brandCode, modelCode, plate, router, setResult]
  );

  if (!brandCode || !modelCode) return null;

  return (
    <Screen scroll={false}>
      <PickerList
        title="Escolha o ano / combustível"
        subtitle={brandName && modelName ? `${brandName} · ${modelName}` : undefined}
        items={years.map((y) => ({ code: y.codigo, label: y.nome }))}
        loading={loading}
        error={error}
        onRetry={load}
        searchable={false}
        onSelect={(item) => selectYear(String(item.code))}
      />
    </Screen>
  );
}
