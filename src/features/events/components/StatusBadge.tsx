import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import type { ThemeColors } from '@/constants/theme';
import { radii, spacing, typography } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

import type { EventStatus } from '../types';
import { statusLabel } from '../utils/status';

function badgeColors(status: EventStatus, colors: ThemeColors) {
  switch (status) {
    case 'upcoming':
      return { bg: colors.statusUpcomingBg, fg: colors.statusUpcoming };
    case 'live':
      return { bg: colors.statusLiveBg, fg: colors.statusLive };
    default:
      return { bg: colors.statusPastBg, fg: colors.statusPast };
  }
}

function StatusBadgeComponent({ status }: { status: EventStatus }) {
  const { colors } = useTheme();
  const { bg, fg } = badgeColors(status, colors);

  return (
    <View style={[styles.badge, { backgroundColor: bg }]}>
      {status === 'live' ? <View style={[styles.dot, { backgroundColor: fg }]} /> : null}
      <Text style={[styles.label, { color: fg }]}>{statusLabel(status)}</Text>
    </View>
  );
}

export const StatusBadge = memo(StatusBadgeComponent);

const styles = StyleSheet.create({
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.sm + 2,
    paddingVertical: spacing.xs - 1,
    borderRadius: radii.pill,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: radii.pill,
  },
  label: {
    ...typography.xs,
    fontWeight: '600',
  },
});
