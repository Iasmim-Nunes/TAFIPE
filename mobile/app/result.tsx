import { useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Screen } from '../components/Screen';
import { useConsultation } from '../lib/consultation-context';
import { colors, fonts } from '../lib/theme';

export default function ResultScreen() {
  const router = useRouter();
  const { plate, result, reset } = useConsultation();

  useEffect(() => {
    if (!result) router.replace('/');
  }, [result, router]);

  if (!result) return null;

  return (
    <Screen scroll={false} contentStyle={{ flex: 1, justifyContent: 'center' }}>
      <View>
        {!!plate && (
          <View style={styles.plateBadge}>
            <Text style={styles.plateBadgeText}>✓ PLACA {plate}</Text>
          </View>
        )}

        <Text style={styles.label}>Valor de referência FIPE</Text>
        <Text style={styles.vehicleTitle}>
          {result.Marca} {result.Modelo}
        </Text>
        <Text style={styles.vehicleSubtitle}>
          {result.AnoModelo} · {result.Combustivel}
        </Text>

        <Card style={{ marginTop: 22 }}>
          <View style={styles.priceRow}>
            <Text style={styles.priceLabel}>Valor FIPE</Text>
            <Text style={styles.priceValue}>{result.Valor}</Text>
          </View>
        </Card>

        <Text style={styles.meta}>
          Código FIPE {result.CodigoFipe} · referência {result.MesReferencia}. Valor de referência — o preço real
          varia conforme região, conservação e oferta.
        </Text>

        <View style={{ marginTop: 28, gap: 12 }}>
          <Button
            label="Consultar outro carro"
            onPress={() => {
              reset();
              router.replace('/scanner');
            }}
          />
          <Button
            label="Fechar"
            variant="secondary"
            onPress={() => {
              reset();
              router.replace('/');
            }}
          />
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  plateBadge: {
    alignSelf: 'flex-start',
    backgroundColor: colors.accentTint,
    borderWidth: 1,
    borderColor: colors.accentBorder,
    borderRadius: 999,
    paddingVertical: 7,
    paddingHorizontal: 13,
    marginBottom: 16,
  },
  plateBadgeText: { color: colors.accent, fontFamily: fonts.mono, fontSize: 13, letterSpacing: 1 },
  label: { color: colors.textDim, fontFamily: fonts.bold, fontSize: 13 },
  vehicleTitle: { color: colors.text, fontFamily: fonts.extraBold, fontSize: 26, marginTop: 8, letterSpacing: -0.4 },
  vehicleSubtitle: { color: colors.textMuted, fontFamily: fonts.regular, fontSize: 15, marginTop: 4 },
  priceRow: { flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between' },
  priceLabel: { color: colors.textMuted, fontFamily: fonts.bold, fontSize: 14 },
  priceValue: { color: colors.accent, fontFamily: fonts.extraBold, fontSize: 34, letterSpacing: -1 },
  meta: { color: colors.textDim, fontFamily: fonts.regular, fontSize: 13, lineHeight: 19, marginTop: 14 },
});
