import { Feather } from '@expo/vector-icons';
import { forwardRef, useImperativeHandle, useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { type SheetHandle, SheetModal } from '@/components';
import { radii, spacing, typography } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

import { useEventFilters } from '../store/useEventFilters';
import { EVENT_STATUSES } from '../types';
import type { CityOption } from '../utils/filters';
import { SORT_OPTIONS } from '../utils/sort';
import { STATUS_LABELS } from '../utils/status';
import { getTypeVisual } from '../utils/visuals';

interface OptionRowProps {
  label: string;
  subtitle?: string;
  emoji?: string;
  selected: boolean;
  multi?: boolean;
  onPress: () => void;
}

function OptionRow({ label, subtitle, emoji, selected, multi = false, onPress }: OptionRowProps) {
  const { colors } = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole={multi ? 'checkbox' : 'radio'}
      accessibilityState={{ checked: selected, selected }}
      style={({ pressed }) => [styles.row, { opacity: pressed ? 0.6 : 1 }]}
    >
      {emoji ? <Text style={styles.emoji}>{emoji}</Text> : null}
      <View style={styles.rowText}>
        <Text style={[styles.rowLabel, { color: colors.text }]}>{label}</Text>
        {subtitle ? (
          <Text style={[styles.rowSub, { color: colors.textMuted }]}>{subtitle}</Text>
        ) : null}
      </View>
      {multi ? (
        <Feather
          name={selected ? 'check-square' : 'square'}
          size={20}
          color={selected ? colors.primary : colors.textMuted}
        />
      ) : selected ? (
        <Feather name="check" size={20} color={colors.primary} />
      ) : null}
    </Pressable>
  );
}

function useForwardedSheet(ref: React.Ref<SheetHandle>) {
  const sheetRef = useRef<SheetHandle>(null);
  useImperativeHandle(
    ref,
    () => ({
      present: () => sheetRef.current?.present(),
      dismiss: () => sheetRef.current?.dismiss(),
    }),
    [],
  );
  return sheetRef;
}

export const CitySheet = forwardRef<SheetHandle, { cities: CityOption[] }>(function CitySheet(
  { cities },
  ref,
) {
  const sheetRef = useForwardedSheet(ref);
  const cityId = useEventFilters((s) => s.cityId);
  const setCity = useEventFilters((s) => s.setCity);
  const select = (id: number | null) => {
    setCity(id);
    sheetRef.current?.dismiss();
  };

  return (
    <SheetModal ref={sheetRef} title="City" scrollable>
      <OptionRow label="All Cities" selected={cityId == null} onPress={() => select(null)} />
      {cities.map((c) => (
        <OptionRow
          key={c.id}
          label={c.name}
          subtitle={c.country}
          selected={cityId === c.id}
          onPress={() => select(c.id)}
        />
      ))}
    </SheetModal>
  );
});

export const TypeSheet = forwardRef<SheetHandle, { types: string[] }>(function TypeSheet(
  { types },
  ref,
) {
  const { scheme } = useTheme();
  const sheetRef = useForwardedSheet(ref);
  const typeName = useEventFilters((s) => s.typeName);
  const setType = useEventFilters((s) => s.setType);
  const select = (value: string | null) => {
    setType(value);
    sheetRef.current?.dismiss();
  };

  return (
    <SheetModal ref={sheetRef} title="Type" scrollable>
      <OptionRow label="All Types" selected={typeName == null} onPress={() => select(null)} />
      {types.map((type) => (
        <OptionRow
          key={type}
          label={getTypeVisual(type, scheme).label}
          emoji={getTypeVisual(type, scheme).emoji}
          selected={typeName === type}
          onPress={() => select(type)}
        />
      ))}
    </SheetModal>
  );
});

export const SortSheet = forwardRef<SheetHandle>(function SortSheet(_props, ref) {
  const sheetRef = useForwardedSheet(ref);
  const sort = useEventFilters((s) => s.sort);
  const setSort = useEventFilters((s) => s.setSort);

  return (
    <SheetModal ref={sheetRef} title="Sort by">
      {SORT_OPTIONS.map((o) => (
        <OptionRow
          key={o.key}
          label={o.label}
          selected={sort === o.key}
          onPress={() => {
            setSort(o.key);
            sheetRef.current?.dismiss();
          }}
        />
      ))}
    </SheetModal>
  );
});

export const FiltersSheet = forwardRef<SheetHandle>(function FiltersSheet(_props, ref) {
  const { colors } = useTheme();
  const sheetRef = useForwardedSheet(ref);
  const statuses = useEventFilters((s) => s.statuses);
  const toggleStatus = useEventFilters((s) => s.toggleStatus);
  const clearStatuses = useEventFilters((s) => s.clearStatuses);

  return (
    <SheetModal ref={sheetRef} title="Filter by status">
      {EVENT_STATUSES.map((st) => (
        <OptionRow
          key={st}
          label={STATUS_LABELS[st]}
          selected={statuses.includes(st)}
          multi
          onPress={() => toggleStatus(st)}
        />
      ))}
      <View style={styles.actions}>
        <Pressable
          onPress={clearStatuses}
          accessibilityRole="button"
          style={({ pressed }) => [styles.clearBtn, { opacity: pressed ? 0.6 : 1 }]}
        >
          <Text style={[styles.clearText, { color: colors.textMuted }]}>Clear all</Text>
        </Pressable>
        <Pressable
          onPress={() => sheetRef.current?.dismiss()}
          accessibilityRole="button"
          style={({ pressed }) => [
            styles.primaryBtn,
            { backgroundColor: colors.primary, opacity: pressed ? 0.85 : 1 },
          ]}
        >
          <Text style={[styles.primaryText, { color: colors.onPrimary }]}>Show results</Text>
        </Pressable>
      </View>
    </SheetModal>
  );
});

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    paddingVertical: spacing.md,
  },
  emoji: {
    fontSize: 20,
  },
  rowText: {
    flex: 1,
  },
  rowLabel: {
    ...typography.md,
    fontWeight: '500',
  },
  rowSub: {
    ...typography.xs,
    marginTop: 2,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginTop: spacing.lg,
  },
  clearBtn: {
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.sm,
  },
  clearText: {
    ...typography.sm,
    fontWeight: '600',
  },
  primaryBtn: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderRadius: radii.pill,
  },
  primaryText: {
    ...typography.md,
    fontWeight: '700',
  },
});
