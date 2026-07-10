import { Feather, Ionicons } from '@expo/vector-icons';
import { memo } from 'react';
import { ScrollView, StyleSheet, Text } from 'react-native';

import { Chip } from '@/components';
import { spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

import { useEventFilters } from '../store/useEventFilters';
import type { CityOption } from '../utils/filters';
import { SORT_OPTIONS } from '../utils/sort';
import { getTypeVisual } from '../utils/visuals';

interface FilterBarProps {
  cities: CityOption[];
  onPressCity: () => void;
  onPressType: () => void;
  onPressSort: () => void;
  onPressFilters: () => void;
}

function FilterBarComponent({
  cities,
  onPressCity,
  onPressType,
  onPressSort,
  onPressFilters,
}: FilterBarProps) {
  const { scheme } = useTheme();
  const cityId = useEventFilters((s) => s.cityId);
  const typeName = useEventFilters((s) => s.typeName);
  const statuses = useEventFilters((s) => s.statuses);
  const sort = useEventFilters((s) => s.sort);

  const cityLabel =
    cityId == null ? 'All Cities' : (cities.find((c) => c.id === cityId)?.name ?? 'City');
  const typeLabel = typeName == null ? 'All Types' : getTypeVisual(typeName, scheme).label;
  const typeEmoji = typeName == null ? null : getTypeVisual(typeName, scheme).emoji;
  const sortLabel = SORT_OPTIONS.find((o) => o.key === sort)?.label ?? 'Soonest';

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.row}
    >
      <Chip
        variant="solid"
        label={cityLabel}
        onPress={onPressCity}
        renderLeft={(color, size) => <Feather name="globe" color={color} size={size} />}
        renderRight={(color, size) => <Feather name="chevron-down" color={color} size={size} />}
      />
      <Chip
        label="Filters"
        active={statuses.length > 0}
        badgeCount={statuses.length || undefined}
        onPress={onPressFilters}
        renderLeft={(color, size) => <Feather name="filter" color={color} size={size} />}
      />
      <Chip
        label={`Sort: ${sortLabel}`}
        active={sort !== 'soonest'}
        onPress={onPressSort}
        renderLeft={(color, size) => <Ionicons name="swap-vertical" color={color} size={size} />}
        renderRight={(color, size) => <Feather name="chevron-down" color={color} size={size} />}
      />
      <Chip
        label={typeLabel}
        active={typeName != null}
        onPress={onPressType}
        renderLeft={(color, size) =>
          typeEmoji ? (
            <Text style={{ fontSize: size }}>{typeEmoji}</Text>
          ) : (
            <Feather name="coffee" color={color} size={size} />
          )
        }
        renderRight={(color, size) => <Feather name="chevron-down" color={color} size={size} />}
      />
    </ScrollView>
  );
}

export const FilterBar = memo(FilterBarComponent);

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingRight: spacing.lg,
  },
});
