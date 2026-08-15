import AsyncStorage from '@react-native-async-storage/async-storage';
import type { HistoryEntry } from './types';

const STORAGE_KEY = 'tafipe:history';
const MAX_ENTRIES = 100;

export async function loadHistory(): Promise<HistoryEntry[]> {
  try {
    const raw = await AsyncStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function addHistoryEntry(entry: HistoryEntry): Promise<HistoryEntry[]> {
  const current = await loadHistory();
  const next = [entry, ...current].slice(0, MAX_ENTRIES);
  await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  return next;
}

export async function clearHistory(): Promise<void> {
  await AsyncStorage.removeItem(STORAGE_KEY);
}

// Chave local (ano-mês-dia) usada para agrupar/contar consultas por dia,
// sempre no fuso horário do aparelho.
function dayKey(iso: string): string {
  const d = new Date(iso);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

export function countForDay(entries: HistoryEntry[], date: Date = new Date()): number {
  const key = dayKey(date.toISOString());
  return entries.filter((e) => dayKey(e.consultedAt) === key).length;
}

export type HistoryDayGroup = {
  key: string; // yyyy-mm-dd
  date: Date;
  count: number;
  entries: HistoryEntry[];
};

// Agrupa o histórico por dia (mais recente primeiro), assumindo que `entries`
// já vem ordenado do mais novo para o mais antigo (como retorna loadHistory).
export function groupByDay(entries: HistoryEntry[]): HistoryDayGroup[] {
  const groups: HistoryDayGroup[] = [];
  const byKey = new Map<string, HistoryDayGroup>();

  for (const entry of entries) {
    const key = dayKey(entry.consultedAt);
    let group = byKey.get(key);
    if (!group) {
      group = { key, date: new Date(entry.consultedAt), count: 0, entries: [] };
      byKey.set(key, group);
      groups.push(group);
    }
    group.entries.push(entry);
    group.count += 1;
  }

  return groups;
}
