import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { PickerList } from '../components/PickerList';
import { Screen } from '../components/Screen';
import { useConsultation } from '../lib/consultation-context';
import { fetchModels } from '../lib/fipe';
import type { FipeModel } from '../lib/types';

export default function ModelScreen() {
  const router = useRouter();
  const { brandCode, brandName, setModel } = useConsultation();
  const [models, setModels] = useState<FipeModel[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(() => {
    if (!brandCode) return;
    setLoading(true);
    setError('');
    fetchModels(brandCode)
      .then(setModels)
      .catch(() => setError('Não foi possível carregar os modelos. Tente novamente.'))
      .finally(() => setLoading(false));
  }, [brandCode]);

  useEffect(() => {
    if (!brandCode) {
      router.replace('/brand');
      return;
    }
    load();
  }, [brandCode, load, router]);

  if (!brandCode) return null;

  return (
    <Screen scroll={false}>
      <PickerList
        title="Escolha o modelo"
        subtitle={brandName ?? undefined}
        items={models.map((m) => ({ code: m.codigo, label: m.nome }))}
        loading={loading}
        error={error}
        onRetry={load}
        onSelect={(item) => {
          setModel(Number(item.code), item.label);
          router.push('/year');
        }}
      />
    </Screen>
  );
}
