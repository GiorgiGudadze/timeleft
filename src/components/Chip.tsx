import { memo, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { radii, spacing, typography } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

export interface ChipProps {
  /** Optional — omit for an icon-only chip (pass `accessibilityLabel` then). */
  label?: string;
  renderLeft?: (color: string, size: number) => ReactNode;
  renderRight?: (color: string, size: number) => ReactNode;
  active?: boolean;
  variant?: 'solid' | 'outline';
  badgeCount?: number;
  onPress?: () => void;
  accessibilityLabel?: string;
}

const ICON_SIZE = 15;

function ChipComponent({
  label,
  renderLeft,
  renderRight,
  active = false,
  variant = 'outline',
  badgeCount,
  onPress,
  accessibilityLabel,
}: ChipProps) {
  const { colors } = useTheme();
  const solid = variant === 'solid';

  const backgroundColor = solid ? colors.text : active ? colors.primaryMuted : colors.card;
  const foreground = solid ? colors.textInverse : active ? colors.primary : colors.text;
  const borderColor = solid ? colors.text : active ? colors.primary : colors.border;

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      style={({ pressed }) => [
        styles.chip,
        { backgroundColor, borderColor, opacity: pressed ? 0.7 : 1 },
      ]}
    >
      {renderLeft?.(foreground, ICON_SIZE)}
      {label ? (
        <Text style={[styles.label, { color: foreground }]} numberOfLines={1}>
          {label}
        </Text>
      ) : null}
      {badgeCount ? (
        <View
          style={[styles.badge, { backgroundColor: solid ? colors.textInverse : colors.primary }]}
        >
          <Text style={[styles.badgeText, { color: solid ? colors.text : colors.onPrimary }]}>
            {badgeCount}
          </Text>
        </View>
      ) : null}
      {renderRight?.(foreground, ICON_SIZE)}
    </Pressable>
  );
}

export const Chip = memo(ChipComponent);

const styles = StyleSheet.create({
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs + 2,
    paddingHorizontal: spacing.md + 2,
    paddingVertical: spacing.sm + 1,
    borderRadius: radii.pill,
    borderWidth: StyleSheet.hairlineWidth * 2,
  },
  label: {
    ...typography.sm,
    fontWeight: '600',
  },
  badge: {
    minWidth: 18,
    height: 18,
    borderRadius: radii.pill,
    paddingHorizontal: spacing.xs,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    ...typography.xs,
    fontSize: 11,
    fontWeight: '700',
  },
});
