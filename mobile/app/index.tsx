import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Button } from '../components/Button';
import { Card } from '../components/Card';
import { Screen } from '../components/Screen';
import { countForDay, loadHistory } from '../lib/history';
import { colors, fonts, radius } from '../lib/theme';

const STEPS = [
  { n: '01', title: 'Aponte', desc: 'Abra a câmera do TAFIPE e mire na placa.' },
  { n: '02', title: 'Capture', desc: 'O TAFIPE identifica a placa automaticamente.' },
  { n: '03', title: 'Descubra', desc: 'Veja o veículo e seu valor de referência.' },
];

const FEATURES = [
  { icon: '⚡', title: 'Rápido', desc: 'Consulte um veículo sem ficar procurando marca, modelo e ano.' },
  { icon: '📸', title: 'Pela câmera', desc: 'Aponte para a placa e deixe o TAFIPE fazer o trabalho.' },
  { icon: '💰', title: 'Referência FIPE', desc: 'Veja o preço de referência associado ao veículo identificado.' },
  { icon: '📈', title: 'Histórico', desc: 'Acompanhe suas consultas anteriores neste dispositivo.' },
];

export default function Home() {
  const router = useRouter();
  const [todayCount, setTodayCount] = useState<number | null>(null);

  useFocusEffect(
    useCallback(() => {
      loadHistory().then((entries) => setTodayCount(countForDay(entries)));
    }, [])
  );

  return (
    <Screen contentStyle={{ paddingTop: 24 }}>
      <View style={styles.brandRow}>
        <View style={styles.logoDot}>
          <View style={styles.logoInner} />
        </View>
        <Text style={styles.brand}>TAFIPE</Text>
        <View style={{ flex: 1 }} />
        <Text style={styles.historyLink} onPress={() => router.push('/history')}>
          Histórico
        </Text>
      </View>

      {todayCount !== null && todayCount > 0 && (
        <View style={styles.countBadge}>
          <Text style={styles.countBadgeText}>
            📅 Hoje: {todayCount} {todayCount === 1 ? 'consulta' : 'consultas'}
          </Text>
        </View>
      )}

      <View style={styles.badge}>
        <View style={styles.pulseDot} />
        <Text style={styles.badgeText}>Consulta inteligente de veículos</Text>
      </View>

      <Text style={styles.h1}>
        Viu um carro?{'\n'}
        <Text style={{ color: colors.accent }}>Aponte.</Text>
      </Text>
      <Text style={styles.subtitle}>Descubra o valor FIPE em segundos usando a câmera do seu celular.</Text>

      <Button label="Consultar um carro" icon="📷" onPress={() => router.push('/scanner')} style={{ marginTop: 28 }} />
      <Button
        label="Digitar a placa manualmente"
        variant="secondary"
        onPress={() => router.push('/manual-plate')}
        style={{ marginTop: 12 }}
      />

      <Text style={styles.sectionTitle}>Do carro ao preço em poucos segundos.</Text>
      <View style={{ gap: 12 }}>
        {STEPS.map((s) => (
          <Card key={s.n} highlight={s.n === '03'}>
            <Text style={styles.stepNumber}>{s.n}</Text>
            <Text style={styles.stepTitle}>{s.title}</Text>
            <Text style={styles.stepDesc}>{s.desc}</Text>
          </Card>
        ))}
      </View>

      <Text style={styles.sectionTitle}>Menos pesquisa. Mais decisão.</Text>
      <View style={styles.featureGrid}>
        {FEATURES.map((f) => (
          <Card key={f.title} style={styles.featureCard}>
            <Text style={styles.featureIcon}>{f.icon}</Text>
            <Text style={styles.stepTitle}>{f.title}</Text>
            <Text style={styles.stepDesc}>{f.desc}</Text>
          </Card>
        ))}
      </View>

      <Card style={{ marginTop: 32, backgroundColor: colors.purpleTint, borderColor: colors.purpleBorder }}>
        <Text style={[styles.stepDesc, { color: colors.purpleText }]}>
          Valor de referência FIPE. O preço real varia conforme região, conservação, acessórios e oferta. TAFIPE não
          é vinculado à Fundação Instituto de Pesquisas Econômicas.
        </Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 20 },
  logoDot: {
    width: 32,
    height: 32,
    borderRadius: 11,
    backgroundColor: colors.purple,
    alignItems: 'center',
    justifyContent: 'center',
  },
  logoInner: { width: 12, height: 12, borderRadius: 6, backgroundColor: colors.accent, borderWidth: 2, borderColor: colors.bg },
  brand: { color: colors.text, fontFamily: fonts.extraBold, fontSize: 19, letterSpacing: -0.4 },
  historyLink: { color: colors.textMuted, fontFamily: fonts.semiBold, fontSize: 14 },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 8,
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.purpleBorder,
    backgroundColor: colors.purpleTint,
  },
  pulseDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.accent },
  badgeText: { color: colors.purpleText, fontFamily: fonts.semiBold, fontSize: 13 },
  countBadge: {
    alignSelf: 'flex-start',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: colors.accentBorder,
    backgroundColor: colors.accentTint,
    marginBottom: 12,
  },
  countBadgeText: { color: colors.accent, fontFamily: fonts.semiBold, fontSize: 12.5 },
  h1: { color: colors.text, fontFamily: fonts.extraBold, fontSize: 42, lineHeight: 44, marginTop: 20, letterSpacing: -1 },
  subtitle: { color: colors.textMuted, fontFamily: fonts.regular, fontSize: 17, lineHeight: 25, marginTop: 16 },
  sectionTitle: {
    color: colors.text,
    fontFamily: fonts.extraBold,
    fontSize: 24,
    lineHeight: 28,
    letterSpacing: -0.4,
    marginTop: 44,
    marginBottom: 18,
  },
  stepNumber: { color: 'rgba(168,85,247,0.6)', fontFamily: fonts.mono, fontSize: 30 },
  stepTitle: { color: colors.text, fontFamily: fonts.bold, fontSize: 18, marginTop: 10 },
  stepDesc: { color: colors.textMuted, fontFamily: fonts.regular, fontSize: 14.5, lineHeight: 21, marginTop: 6 },
  featureGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  featureCard: { width: '47%', padding: 16 },
  featureIcon: { fontSize: 20 },
});
