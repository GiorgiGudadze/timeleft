import { Feather } from '@expo/vector-icons';
import { memo } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';

import { radii, spacing, typography } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

import { useEventFilters } from '../store/useEventFilters';

function SearchBarComponent() {
  const { colors } = useTheme();
  const search = useEventFilters((s) => s.search);
  const setSearch = useEventFilters((s) => s.setSearch);

  return (
    <View style={[styles.field, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Feather name="search" size={18} color={colors.textMuted} />
      <TextInput
        value={search}
        onChangeText={setSearch}
        placeholder="Search events, zones or cities…"
        placeholderTextColor={colors.textMuted}
        style={[styles.input, { color: colors.text }]}
        returnKeyType="search"
        autoCorrect={false}
        autoCapitalize="none"
      />
      {search.length > 0 ? (
        <Pressable
          onPress={() => setSearch('')}
          hitSlop={spacing.sm}
          accessibilityRole="button"
          accessibilityLabel="Clear search"
        >
          <Feather name="x" size={18} color={colors.textMuted} />
        </Pressable>
      ) : null}
    </View>
  );
}

export const SearchBar = memo(SearchBarComponent);

const styles = StyleSheet.create({
  field: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    height: 48,
    paddingHorizontal: spacing.md,
    borderRadius: radii.pill,
    borderWidth: StyleSheet.hairlineWidth * 2,
  },
  input: {
    flex: 1,
    ...typography.sm,
    paddingVertical: 0,
  },
});
