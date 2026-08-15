import React, { useMemo, useState } from 'react';
import { ActivityIndicator, FlatList, Pressable, StyleSheet, Text, TextInput, View } from 'react-native';
import { colors, fonts, radius } from '../lib/theme';

type Item = { code: string | number; label: string };

type Props = {
  title: string;
  subtitle?: string;
  items: Item[];
  loading: boolean;
  error: string;
  onSelect: (item: Item) => void;
  onRetry: () => void;
  searchable?: boolean;
};

export function PickerList({ title, subtitle, items, loading, error, onSelect, onRetry, searchable = true }: Props) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    if (!query.trim()) return items;
    const q = query.trim().toLowerCase();
    return items.filter((i) => i.label.toLowerCase().includes(q));
  }, [items, query]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>
      {!!subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}

      {searchable && items.length > 8 && (
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Buscar…"
          placeholderTextColor={colors.textDim}
          style={styles.search}
        />
      )}

      {loading && (
        <View style={styles.centerBlock}>
          <ActivityIndicator color={colors.accent} />
          <Text style={styles.loadingText}>Consultando a tabela FIPE…</Text>
        </View>
      )}

      {!loading && !!error && (
        <View style={styles.centerBlock}>
          <Text style={styles.errorText}>{error}</Text>
          <Pressable onPress={onRetry} style={styles.retryBtn}>
            <Text style={styles.retryText}>Tentar novamente</Text>
          </Pressable>
        </View>
      )}

      {!loading && !error && (
        <FlatList
          data={filtered}
          keyExtractor={(item) => String(item.code)}
          contentContainerStyle={{ paddingBottom: 24, gap: 8 }}
          renderItem={({ item }) => (
            <Pressable
              onPress={() => onSelect(item)}
              style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
            >
              <Text style={styles.rowText}>{item.label}</Text>
              <Text style={styles.chevron}>›</Text>
            </Pressable>
          )}
          ListEmptyComponent={<Text style={styles.emptyText}>Nada encontrado.</Text>}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  title: { color: colors.text, fontFamily: fonts.extraBold, fontSize: 24, marginTop: 4 },
  subtitle: { color: colors.textMuted, fontFamily: fonts.regular, fontSize: 14.5, lineHeight: 21, marginTop: 8, marginBottom: 8 },
  search: {
    marginTop: 12,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: colors.borderStrong,
    borderRadius: radius.md,
    paddingVertical: 12,
    paddingHorizontal: 16,
    color: colors.text,
    fontFamily: fonts.regular,
    fontSize: 15,
    backgroundColor: colors.card,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.sm,
    paddingVertical: 15,
    paddingHorizontal: 16,
  },
  rowPressed: { borderColor: colors.borderStrong },
  rowText: { color: colors.text, fontFamily: fonts.medium, fontSize: 15.5, flex: 1 },
  chevron: { color: colors.textDim, fontSize: 20 },
  centerBlock: { alignItems: 'center', gap: 12, marginTop: 40 },
  loadingText: { color: colors.textMuted, fontFamily: fonts.regular, fontSize: 14 },
  errorText: { color: colors.warn, fontFamily: fonts.medium, fontSize: 14, textAlign: 'center', paddingHorizontal: 20 },
  retryBtn: { backgroundColor: colors.accent, paddingVertical: 12, paddingHorizontal: 22, borderRadius: radius.md },
  retryText: { color: colors.accentText, fontFamily: fonts.bold, fontSize: 14 },
  emptyText: { color: colors.textDim, fontFamily: fonts.regular, fontSize: 14, textAlign: 'center', marginTop: 30 },
});
