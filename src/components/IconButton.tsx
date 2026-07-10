import { Feather } from '@expo/vector-icons';
import { memo } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { radii, spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

export interface IconButtonProps {
  icon: keyof typeof Feather.glyphMap;
  onPress?: () => void;
  size?: number;
  showDot?: boolean;
  variant?: 'surface' | 'plain';
  accessibilityLabel: string;
}

function IconButtonComponent({
  icon,
  onPress,
  size = 20,
  showDot = false,
  variant = 'surface',
  accessibilityLabel,
}: IconButtonProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      hitSlop={spacing.sm}
      style={({ pressed }) => [
        styles.button,
        variant === 'surface' && {
          backgroundColor: colors.card,
          borderColor: colors.border,
          borderWidth: StyleSheet.hairlineWidth * 2,
        },
        { opacity: pressed ? 0.6 : 1 },
      ]}
    >
      <Feather name={icon} size={size} color={colors.text} />
      {showDot ? (
        <View
          style={[styles.dot, { backgroundColor: colors.primary, borderColor: colors.headerBg }]}
        />
      ) : null}
    </Pressable>
  );
}

export const IconButton = memo(IconButtonComponent);

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    borderRadius: radii.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dot: {
    position: 'absolute',
    top: 9,
    right: 10,
    width: 9,
    height: 9,
    borderRadius: radii.pill,
    borderWidth: 1.5,
  },
});
