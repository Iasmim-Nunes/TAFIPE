import React from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import { colors, radius } from '../lib/theme';

type Props = {
  children: React.ReactNode;
  style?: ViewStyle;
  highlight?: boolean;
};

export function Card({ children, style, highlight }: Props) {
  return <View style={[styles.card, highlight && styles.highlight, style]}>{children}</View>;
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: radius.lg,
    borderWidth: 1,
    borderColor: colors.border,
    padding: 20,
  },
  highlight: {
    borderColor: colors.accentBorder,
  },
});
