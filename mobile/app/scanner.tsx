import { CameraView, useCameraPermissions } from 'expo-camera';
import { useRouter } from 'expo-router';
import React, { useCallback, useRef, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, Text, View } from 'react-native';
import { useConsultation } from '../lib/consultation-context';
import { extractPlateFromText } from '../lib/plate';
import { colors, fonts, radius } from '../lib/theme';

// TextRecognition é um módulo nativo (Google ML Kit) e não funciona no app Expo
// Go — precisa de `expo prebuild` + dev client (ver mobile/README.md).
import TextRecognition from '@react-native-ml-kit/text-recognition';

type FlowState = 'scan' | 'analyzing' | 'error';

export default function Scanner() {
  const router = useRouter();
  const { setPlate } = useConsultation();
  const [permission, requestPermission] = useCameraPermissions();
  const [flow, setFlow] = useState<FlowState>('scan');
  const [errorMsg, setErrorMsg] = useState('');
  const cameraRef = useRef<CameraView>(null);

  const goManual = useCallback(() => {
    setPlate(null);
    router.replace('/manual-plate');
  }, [router, setPlate]);

  const capture = useCallback(async () => {
    if (!cameraRef.current || flow === 'analyzing') return;
    setFlow('analyzing');
    setErrorMsg('');
    try {
      const photo = await cameraRef.current.takePictureAsync({ quality: 0.7, skipProcessing: true });
      if (!photo?.uri) throw new Error('no-uri');
      const result = await TextRecognition.recognize(photo.uri);
      const plate = extractPlateFromText(result.text);
      if (plate) {
        setPlate(plate);
        router.replace('/brand');
      } else {
        setFlow('scan');
        setErrorMsg('Não conseguimos ler a placa. Aproxime e tente novamente.');
      }
    } catch (err) {
      setFlow('scan');
      setErrorMsg('Não foi possível processar a imagem agora. Tente novamente.');
    }
  }, [flow, router, setPlate]);

  if (!permission) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={colors.accent} />
      </View>
    );
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text style={styles.permIcon}>📷</Text>
        <Text style={styles.permText}>
          {permission.canAskAgain
            ? 'O TAFIPE precisa da câmera para ler a placa do veículo.'
            : 'Permissão da câmera negada. Habilite o acesso à câmera nas configurações do sistema para consultar pela placa.'}
        </Text>
        {permission.canAskAgain && (
          <Pressable style={styles.primaryBtn} onPress={requestPermission}>
            <Text style={styles.primaryBtnText}>Permitir câmera</Text>
          </Pressable>
        )}
        <Pressable onPress={goManual} style={{ marginTop: 16 }}>
          <Text style={styles.linkText}>Digitar a placa manualmente</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={StyleSheet.absoluteFill} facing="back" />

      <View style={styles.topBar}>
        <Pressable onPress={() => router.back()} style={styles.closeBtn} hitSlop={10}>
          <Text style={styles.closeBtnText}>✕</Text>
        </Pressable>
        <View style={styles.statusPill}>
          <View style={styles.statusDot} />
          <Text style={styles.statusText}>{flow === 'analyzing' ? 'ANALISANDO PLACA…' : 'APONTE PARA A PLACA'}</Text>
        </View>
        <View style={styles.closeBtnSpacer} />
      </View>

      {flow === 'scan' && (
        <View style={styles.frameWrap} pointerEvents="none">
          <View style={styles.frame} />
        </View>
      )}

      {flow === 'analyzing' ? (
        <View style={styles.bottomBar}>
          <ActivityIndicator color={colors.accent} size="large" />
          <Text style={styles.hintText}>Lendo os caracteres da placa…</Text>
        </View>
      ) : (
        <View style={styles.bottomBar}>
          {!!errorMsg && <Text style={styles.errorText}>{errorMsg}</Text>}
          <Text style={styles.hintText}>Aponte a câmera para a placa do veículo</Text>
          <Pressable onPress={capture} style={styles.shutter}>
            <View style={styles.shutterInner} />
          </Pressable>
          <Pressable onPress={goManual} style={{ marginTop: 16 }}>
            <Text style={styles.linkText}>Digitar a placa manualmente</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#000' },
  center: {
    flex: 1,
    backgroundColor: colors.bg,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    gap: 8,
  },
  permIcon: { fontSize: 40, marginBottom: 8 },
  permText: { color: colors.text, fontFamily: fonts.regular, fontSize: 16, textAlign: 'center', lineHeight: 23 },
  primaryBtn: { marginTop: 20, backgroundColor: colors.accent, paddingVertical: 14, paddingHorizontal: 26, borderRadius: radius.md },
  primaryBtnText: { color: colors.accentText, fontFamily: fonts.bold, fontSize: 15 },
  linkText: { color: colors.textMuted, fontFamily: fonts.semiBold, fontSize: 14, textDecorationLine: 'underline' },
  topBar: {
    position: 'absolute',
    top: 56,
    left: 0,
    right: 0,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
  },
  closeBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(11,11,15,0.55)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeBtnText: { color: colors.text, fontSize: 18 },
  closeBtnSpacer: { width: 40 },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(11,11,15,0.55)',
  },
  statusDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.accent },
  statusText: { color: colors.accent, fontFamily: fonts.mono, fontSize: 12, letterSpacing: 1 },
  frameWrap: { flex: 1, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 30 },
  frame: {
    width: '85%',
    aspectRatio: 2.4,
    borderRadius: 18,
    borderWidth: 3,
    borderColor: colors.accent,
  },
  bottomBar: { paddingHorizontal: 24, paddingBottom: 40, alignItems: 'center', gap: 14 },
  hintText: { color: colors.text, fontFamily: fonts.regular, fontSize: 15, textAlign: 'center' },
  errorText: { color: colors.warn, fontFamily: fonts.medium, fontSize: 14, textAlign: 'center' },
  shutter: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 4,
    borderColor: 'rgba(255,255,255,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  shutterInner: { width: 56, height: 56, borderRadius: 28, backgroundColor: colors.accent },
});
