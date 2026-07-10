import { Fragment, memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { radii, spacing, typography } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

import { useEventFilters } from '../store/useEventFilters';
import type { KnownEventStatus } from '../types';
import type { EventStats } from '../utils/stats';

interface StatsBarProps {
  stats: EventStats;
}

type ColorKey = 'statusUpcoming' | 'statusLive' | 'statusPast';

const COLUMNS: { status: KnownEventStatus; label: string; colorKey: ColorKey }[] = [
  { status: 'upcoming', label: 'Upcoming', colorKey: 'statusUpcoming' },
  { status: 'live', label: 'Live', colorKey: 'statusLive' },
  { status: 'past', label: 'Past', colorKey: 'statusPast' },
];

function StatsBarComponent({ stats }: StatsBarProps) {
  const { colors } = useTheme();
  const activeStatuses = useEventFilters((s) => s.statuses);
  const toggleStatus = useEventFilters((s) => s.toggleStatus);

  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      {COLUMNS.map((col, index) => {
        const active = activeStatuses.includes(col.status);
        const dim = activeStatuses.length > 0 && !active;
        const accent = colors[col.colorKey];
        return (
          <Fragment key={col.status}>
            {index > 0 ? (
              <View style={[styles.divider, { backgroundColor: colors.border }]} />
            ) : null}
            <Pressable
              style={[styles.col, active ? { backgroundColor: `${accent}14` } : null]}
              onPress={() => toggleStatus(col.status)}
              accessibilityRole="button"
              accessibilityLabel={`${col.label}: ${stats.byStatus[col.status]} events${active ? ', filter on' : ''}`}
            >
              <View style={[styles.labelRow, { opacity: dim ? 0.5 : 1 }]}>
                <View style={[styles.dot, { backgroundColor: accent }]} />
                <Text style={[styles.label, { color: accent }]}>{col.label}</Text>
              </View>
              <Text style={[styles.value, { color: colors.text, opacity: dim ? 0.4 : 1 }]}>
                {stats.byStatus[col.status]}
              </Text>
              <Text style={[styles.events, { color: colors.textMuted, opacity: dim ? 0.5 : 1 }]}>
                events
              </Text>
            </Pressable>
          </Fragment>
        );
      })}
    </View>
  );
}

export const StatsBar = memo(StatsBarComponent);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: radii.lg,
    borderWidth: StyleSheet.hairlineWidth * 2,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xs,
  },
  col: {
    flex: 1,
    alignItems: 'center',
    gap: 2,
    paddingVertical: spacing.sm,
    borderRadius: radii.md,
  },
  divider: {
    width: StyleSheet.hairlineWidth * 2,
    height: 44,
  },
  labelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    marginBottom: spacing.xs,
  },
  dot: {
    width: 7,
    height: 7,
    borderRadius: radii.pill,
  },
  label: {
    ...typography.sm,
    fontWeight: '600',
  },
  value: {
    fontSize: 30,
    lineHeight: 34,
    fontWeight: '800',
  },
  events: {
    ...typography.xs,
  },
});
