import { onlineManager } from '@tanstack/react-query';
import { useCallback, useMemo, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { SheetHandle } from '@/components';
import { spacing } from '@/constants/theme';
import {
  CitySheet,
  EventList,
  ExploreHeader,
  FiltersSheet,
  SearchBar,
  SortSheet,
  TypeSheet,
  useFilteredEvents,
} from '@/features/events';
import { useTheme } from '@/hooks/useTheme';

const MIN_REFRESH_SPINNER_MS = 650;

export default function ExploreScreen() {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const { events, cities, types, stats, isLoading, isError, isFetching, refetch } =
    useFilteredEvents();

  const cityRef = useRef<SheetHandle>(null);
  const typeRef = useRef<SheetHandle>(null);
  const sortRef = useRef<SheetHandle>(null);
  const filtersRef = useRef<SheetHandle>(null);

  const openCity = useCallback(() => cityRef.current?.present(), []);
  const openType = useCallback(() => typeRef.current?.present(), []);
  const openSort = useCallback(() => sortRef.current?.present(), []);
  const openFilters = useCallback(() => filtersRef.current?.present(), []);

  // The events JSON refetches in ~150ms, too fast for the spinner to be seen —
  // hold it for a minimum duration so the pull gives feedback.
  const [refreshing, setRefreshing] = useState(false);
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    const startedAt = Date.now();
    try {
      // Offline, refetch pauses until reconnect — don't hang the spinner.
      if (onlineManager.isOnline()) await refetch();
    } finally {
      const elapsed = Date.now() - startedAt;
      const remaining = MIN_REFRESH_SPINNER_MS - elapsed;
      if (remaining > 0) await new Promise((resolve) => setTimeout(resolve, remaining));
      setRefreshing(false);
    }
  }, [refetch]);
  const onRetry = useCallback(() => {
    void refetch();
  }, [refetch]);

  // Scroll position lives on the UI thread (Reanimated), never touching JS.
  const scrollY = useSharedValue(0);
  const scrollHandler = useAnimatedScrollHandler((event) => {
    scrollY.value = event.contentOffset.y;
  });

  const topBarHeight = insets.top + 64;
  const stickyStyle = useAnimatedStyle(() => {
    const progress = interpolate(scrollY.value, [110, 180], [0, 1], Extrapolation.CLAMP);
    return {
      opacity: progress,
      transform: [{ translateY: interpolate(progress, [0, 1], [-topBarHeight, 0]) }],
    };
  });

  const header = useMemo(
    () => (
      <ExploreHeader
        stats={stats}
        cities={cities}
        resultCount={events.length}
        onPressCity={openCity}
        onPressType={openType}
        onPressSort={openSort}
        onPressFilters={openFilters}
      />
    ),
    [stats, cities, events.length, openCity, openType, openSort, openFilters],
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.surface }]}>
      <EventList
        events={events}
        isLoading={isLoading}
        isError={isError}
        isFetching={isFetching}
        refreshing={refreshing}
        onRefresh={onRefresh}
        onRetry={onRetry}
        header={header}
        onScroll={scrollHandler}
      />

      {refreshing ? (
        <View
          style={[styles.refreshIndicator, { top: insets.top + spacing.sm }]}
          pointerEvents="none"
        >
          <View
            style={[
              styles.refreshBadge,
              { backgroundColor: colors.card, borderColor: colors.border },
            ]}
          >
            <ActivityIndicator color={colors.primary} size="small" />
          </View>
        </View>
      ) : null}

      <Animated.View
        style={[
          styles.stickySearch,
          {
            backgroundColor: colors.surface,
            borderBottomColor: colors.border,
            paddingTop: insets.top + spacing.sm,
          },
          stickyStyle,
        ]}
      >
        <SearchBar />
      </Animated.View>

      <CitySheet ref={cityRef} cities={cities} />
      <TypeSheet ref={typeRef} types={types} />
      <SortSheet ref={sortRef} />
      <FiltersSheet ref={filtersRef} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  refreshIndicator: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 5,
  },
  refreshBadge: {
    width: 38,
    height: 38,
    borderRadius: 19,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: StyleSheet.hairlineWidth * 2,
  },
  stickySearch: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.sm,
    borderBottomWidth: StyleSheet.hairlineWidth * 2,
    zIndex: 10,
  },
});
