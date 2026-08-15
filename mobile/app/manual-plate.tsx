import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { Button } from '../components/Button';
import { Screen } from '../components/Screen';
import { useConsultation } from '../lib/consultation-context';
import { isValidPlate } from '../lib/plate';
import { colors, fonts, radius } from '../lib/theme';

export default function ManualPlate() {
  const router = useRouter();
  const { setPlate } = useConsultation();
  const [value, setValue] = useState('');

  const clean = value.toUpperCase().replace(/[^A-Z0-9]/g, '');
  const valid = clean.length === 0 || isValidPlate(clean);

  const submit = () => {
    if (clean && isValidPlate(clean)) {
      setPlate(clean);
    } else {
      setPlate(null);
    }
    router.replace('/brand');
  };

  return (
    <Screen scroll={false}>
      <View style={{ flex: 1 }}>
        <Text style={styles.title}>Digite a placa (opcional)</Text>
        <Text style={styles.subtitle}>
          Não existe base pública que ligue placa a modelo — depois escolha marca, modelo e ano para buscarmos o
          valor real na tabela FIPE.
        </Text>

        <TextInput
          value={value}
          onChangeText={setValue}
          placeholder="ABC1D23"
          placeholderTextColor={colors.textDim}
          autoCapitalize="characters"
          autoCorrect={false}
          maxLength={8}
          style={[styles.input, !valid && styles.inputError]}
        />
        {!valid && <Text style={styles.errorText}>Formato de placa inválido.</Text>}

        <View style={{ flex: 1 }} />
        <Button label="Continuar" onPress={submit} disabled={!valid} />
        <Button label="Pular, sem placa" variant="ghost" onPress={() => { setPlate(null); router.replace('/brand'); }} />
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { color: colors.text, fontFamily: fonts.extraBold, fontSize: 26, marginTop: 8 },
  subtitle: { color: colors.textMuted, fontFamily: fonts.regular, fontSize: 15, lineHeight: 22, marginTop: 12, marginBottom: 28 },
  input: {
    borderWidth: 1,
    borderColor: colors.borderStrong,
    borderRadius: radius.md,
    paddingVertical: 16,
    paddingHorizontal: 18,
    fontSize: 22,
    letterSpacing: 3,
    color: colors.text,
    fontFamily: fonts.mono,
    backgroundColor: colors.card,
  },
  inputError: { borderColor: colors.warn },
  errorText: { color: colors.warn, fontFamily: fonts.medium, fontSize: 13, marginTop: 8 },
});
