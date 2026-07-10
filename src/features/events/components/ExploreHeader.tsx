import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { IconButton } from '@/components';
import { radii, spacing, typography } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

import type { CityOption } from '../utils/filters';
import type { EventStats } from '../utils/stats';

import { FilterBar } from './FilterBar';
import { OfflineBanner } from './OfflineBanner';
import { SearchBar } from './SearchBar';
import { StatsBar } from './StatsBar';

interface ExploreHeaderProps {
  stats: EventStats;
  cities: CityOption[];
  resultCount: number;
  onPressCity: () => void;
  onPressType: () => void;
  onPressSort: () => void;
  onPressFilters: () => void;
}

function ExploreHeaderComponent({
  stats,
  cities,
  resultCount,
  onPressCity,
  onPressType,
  onPressSort,
  onPressFilters,
}: ExploreHeaderProps) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();

  return (
    <View>
      <View
        style={[
          styles.hero,
          { backgroundColor: colors.headerBg, paddingTop: insets.top + spacing.sm },
        ]}
      >
        <View style={styles.titleRow}>
          <View style={styles.titleText}>
            <Text style={[styles.title, { color: colors.text }]}>Explore events</Text>
            <Text style={[styles.subtitle, { color: colors.textMuted }]}>Moments made for you</Text>
          </View>
          <IconButton icon="bell" showDot accessibilityLabel="Notifications" />
        </View>

        <OfflineBanner />
        <SearchBar />
        <StatsBar stats={stats} />
        <FilterBar
          cities={cities}
          onPressCity={onPressCity}
          onPressType={onPressType}
          onPressSort={onPressSort}
          onPressFilters={onPressFilters}
        />
      </View>

      <Text style={[styles.count, { color: colors.textMuted }]}>
        {resultCount} {resultCount === 1 ? 'event' : 'events'}
      </Text>
    </View>
  );
}

export const ExploreHeader = memo(ExploreHeaderComponent);

const styles = StyleSheet.create({
  hero: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.lg,
    gap: spacing.md,
    borderBottomLeftRadius: radii.xl,
    borderBottomRightRadius: radii.xl,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  titleText: {
    flex: 1,
  },
  title: {
    fontSize: 28,
    lineHeight: 34,
    fontWeight: '800',
  },
  subtitle: {
    ...typography.sm,
    marginTop: 2,
  },
  count: {
    ...typography.sm,
    fontWeight: '600',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing.md,
  },
});
