export type FipeBrand = { codigo: string; nome: string };
export type FipeModel = { codigo: number; nome: string };
export type FipeYear = { codigo: string; nome: string };

export type FipeResult = {
  Valor: string;
  Marca: string;
  Modelo: string;
  AnoModelo: number;
  Combustivel: string;
  CodigoFipe: string;
  MesReferencia: string;
  TipoVeiculo: number;
  SiglaCombustivel: string;
};

export type HistoryEntry = {
  id: string;
  plate: string | null;
  brand: string;
  model: string;
  yearLabel: string;
  value: string;
  fipeCode: string;
  reference: string;
  consultedAt: string; // ISO date
};
