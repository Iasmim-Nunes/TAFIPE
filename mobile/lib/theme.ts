// Paleta reaproveitada da landing page do TAFIPE (index.html) para manter a
// identidade visual entre o site e o app nativo.
export const colors = {
  bg: '#0B0B0F',
  bgAlt: '#0e0e13',
  card: '#141419',
  text: '#F8F8FA',
  textMuted: '#A1A1AA',
  textDim: '#71717A',
  accent: '#B8FF3D',
  accentText: '#0B0B0F',
  purple: '#7C3AED',
  purple2: '#A855F7',
  purpleTint: 'rgba(124,58,237,0.14)',
  purpleBorder: 'rgba(168,85,247,0.35)',
  purpleText: '#d8c8ff',
  warn: '#FDBA74',
  warnTint: 'rgba(253,186,116,0.12)',
  border: 'rgba(255,255,255,0.08)',
  borderStrong: 'rgba(255,255,255,0.16)',
  accentTint: 'rgba(184,255,61,0.12)',
  accentBorder: 'rgba(184,255,61,0.3)',
} as const;

export const radius = {
  sm: 12,
  md: 16,
  lg: 22,
  pill: 999,
} as const;

export const spacing = (n: number) => n * 4;

export const fonts = {
  regular: 'Manrope_400Regular',
  medium: 'Manrope_500Medium',
  semiBold: 'Manrope_600SemiBold',
  bold: 'Manrope_700Bold',
  extraBold: 'Manrope_800ExtraBold',
  mono: 'JetBrainsMono_400Regular',
  monoMedium: 'JetBrainsMono_500Medium',
} as const;
