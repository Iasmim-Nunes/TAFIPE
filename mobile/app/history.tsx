import { useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { Pressable, SectionList, StyleSheet, Text, View } from 'react-native';
import { Card } from '../components/Card';
import { Screen } from '../components/Screen';
import { clearHistory, groupByDay, loadHistory } from '../lib/history';
import { colors, fonts } from '../lib/theme';
import type { HistoryEntry } from '../lib/types';

function formatTime(iso: string) {
  return new Date(iso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

function formatDayHeader(date: Date) {
  const today = new Date();
  const isToday = date.toDateString() === today.toDateString();
  const yesterday = new Date(today);
  yesterday.setDate(today.getDate() - 1);
  const isYesterday = date.toDateString() === yesterday.toDateString();

  const label = isToday
    ? 'Hoje'
    : isYesterday
    ? 'Ontem'
    : date.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit', year: 'numeric' });

  return label;
}

export default function History() {
  const [entries, setEntries] = useState<HistoryEntry[]>([]);
  const [loaded, setLoaded] = useState(false);

  useFocusEffect(
    useCallback(() => {
      loadHistory().then((h) => {
        setEntries(h);
        setLoaded(true);
      });
    }, [])
  );

  const sections = groupByDay(entries).map((g) => ({
    key: g.key,
    title: formatDayHeader(g.date),
    count: g.count,
    data: g.entries,
  }));

  return (
    <Screen scroll={false}>
      {loaded && entries.length === 0 ? (
        <View style={styles.empty}>
          <Text style={styles.emptyIcon}>🕓</Text>
          <Text style={styles.emptyText}>Nenhuma consulta ainda. As consultas que você fizer aparecem aqui.</Text>
        </View>
      ) : (
        <SectionList
          sections={sections}
          keyExtractor={(item) => item.id}
          stickySectionHeadersEnabled={false}
          contentContainerStyle={{ paddingBottom: 24 }}
          ListHeaderComponent={
            entries.length > 0 ? (
              <Pressable
                onPress={async () => {
                  await clearHistory();
                  setEntries([]);
                }}
                style={styles.clearBtn}
              >
                <Text style={styles.clearText}>Limpar histórico</Text>
              </Pressable>
            ) : null
          }
          renderSectionHeader={({ section }) => (
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>{section.title}</Text>
              <Text style={styles.sectionCount}>
                {section.count} {section.count === 1 ? 'consulta' : 'consultas'}
              </Text>
            </View>
          )}
          renderItem={({ item }) => (
            <Card style={{ marginBottom: 10 }}>
              <View style={styles.row}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.vehicle}>
                    {item.brand} {item.model}
                  </Text>
                  <Text style={styles.sub}>{item.yearLabel}</Text>
                  {!!item.plate && <Text style={styles.plate}>PLACA {item.plate}</Text>}
                  <Text style={styles.date}>{formatTime(item.consultedAt)}</Text>
                </View>
                <Text style={styles.value}>{item.value}</Text>
              </View>
            </Card>
          )}
        />
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  empty: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, paddingHorizontal: 30 },
  emptyIcon: { fontSize: 34 },
  emptyText: { color: colors.textMuted, fontFamily: fonts.regular, fontSize: 15, textAlign: 'center', lineHeight: 22 },
  clearBtn: { alignSelf: 'flex-end', marginBottom: 8 },
  clearText: { color: colors.warn, fontFamily: fonts.semiBold, fontSize: 13 },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'baseline',
    justifyContent: 'space-between',
    marginTop: 14,
    marginBottom: 10,
  },
  sectionTitle: { color: colors.text, fontFamily: fonts.extraBold, fontSize: 15 },
  sectionCount: { color: colors.textDim, fontFamily: fonts.regular, fontSize: 12.5 },
  row: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  vehicle: { color: colors.text, fontFamily: fonts.bold, fontSize: 16 },
  sub: { color: colors.textMuted, fontFamily: fonts.regular, fontSize: 13.5, marginTop: 2 },
  plate: { color: colors.accent, fontFamily: fonts.mono, fontSize: 12, marginTop: 6, letterSpacing: 1 },
  date: { color: colors.textDim, fontFamily: fonts.regular, fontSize: 12, marginTop: 6 },
  value: { color: colors.accent, fontFamily: fonts.extraBold, fontSize: 18 },
});
