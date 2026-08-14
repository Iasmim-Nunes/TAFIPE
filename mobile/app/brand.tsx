import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { PickerList } from '../components/PickerList';
import { Screen } from '../components/Screen';
import { useConsultation } from '../lib/consultation-context';
import { fetchBrands } from '../lib/fipe';
import type { FipeBrand } from '../lib/types';

export default function BrandScreen() {
  const router = useRouter();
  const { plate, setBrand } = useConsultation();
  const [brands, setBrands] = useState<FipeBrand[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const load = useCallback(() => {
    setLoading(true);
    setError('');
    fetchBrands()
      .then(setBrands)
      .catch(() => setError('Não foi possível carregar as marcas. Verifique sua conexão e tente novamente.'))
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return (
    <Screen scroll={false}>
      <PickerList
        title="Escolha a marca"
        subtitle={plate ? `Placa detectada: ${plate}` : undefined}
        items={brands.map((b) => ({ code: b.codigo, label: b.nome }))}
        loading={loading}
        error={error}
        onRetry={load}
        onSelect={(item) => {
          setBrand(String(item.code), item.label);
          router.push('/model');
        }}
      />
    </Screen>
  );
}
