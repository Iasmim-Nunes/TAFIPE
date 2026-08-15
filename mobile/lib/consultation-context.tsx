import React, { createContext, useContext, useMemo, useState } from 'react';
import type { FipeResult } from './types';

// Guarda o estado do fluxo de consulta (placa detectada -> marca -> modelo ->
// ano -> resultado) enquanto o usuário navega entre as telas do expo-router.
type ConsultationState = {
  plate: string | null;
  brandCode: string | null;
  brandName: string | null;
  modelCode: number | null;
  modelName: string | null;
  result: FipeResult | null;
};

type ConsultationContextValue = ConsultationState & {
  setPlate: (plate: string | null) => void;
  setBrand: (code: string, name: string) => void;
  setModel: (code: number, name: string) => void;
  setResult: (result: FipeResult) => void;
  reset: () => void;
};

const initialState: ConsultationState = {
  plate: null,
  brandCode: null,
  brandName: null,
  modelCode: null,
  modelName: null,
  result: null,
};

const ConsultationContext = createContext<ConsultationContextValue | null>(null);

export function ConsultationProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ConsultationState>(initialState);

  const value = useMemo<ConsultationContextValue>(
    () => ({
      ...state,
      setPlate: (plate) => setState((s) => ({ ...s, plate })),
      setBrand: (brandCode, brandName) =>
        setState((s) => ({ ...s, brandCode, brandName, modelCode: null, modelName: null, result: null })),
      setModel: (modelCode, modelName) => setState((s) => ({ ...s, modelCode, modelName, result: null })),
      setResult: (result) => setState((s) => ({ ...s, result })),
      reset: () => setState(initialState),
    }),
    [state]
  );

  return <ConsultationContext.Provider value={value}>{children}</ConsultationContext.Provider>;
}

export function useConsultation(): ConsultationContextValue {
  const ctx = useContext(ConsultationContext);
  if (!ctx) throw new Error('useConsultation must be used within ConsultationProvider');
  return ctx;
}
