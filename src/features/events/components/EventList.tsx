import { Feather } from '@expo/vector-icons';
import { FlashList } from '@shopify/flash-list';
import { memo, type ReactElement, useCallback } from 'react';
import {
  ActivityIndicator,
  Keyboard,
  type NativeScrollEvent,
  type NativeSyntheticEvent,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated from 'react-native-reanimated';

import { radii, spacing, typography } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

import type { EventItem } from '../types';

import { EventCard } from './EventCard';
import { EventCardSkeleton } from './EventCardSkeleton';

// Reanimated-wrapped list so a UI-thread scroll handler can drive the sticky bar.
const AnimatedFlashList = Animated.createAnimatedComponent(
  FlashList,
) as unknown as typeof FlashList;

const SKELETON_KEYS = ['s1', 's2', 's3', 's4', 's5', 's6'];

interface EventListProps {
  events: EventItem[];
  isLoading: boolean;
  isError: boolean;
  isFetching: boolean;
  /** True while the pull-to-refresh spinner should be visible. */
  refreshing: boolean;
  onRefresh: () => void;
  onRetry: () => void;
  header: ReactElement;
  /** Reanimated worklet scroll handler (UI thread) driving the sticky search. */
  onScroll?: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
}

const keyExtractor = (item: EventItem) => item.id;
const Separator = () => <View style={styles.separator} />;
// keyboardDismissMode isn't reliably forwarded by FlashList v2, so dismiss explicitly.
const dismissKeyboard = () => Keyboard.dismiss();

function EventListComponent({
  events,
  isLoading,
  isError,
  isFetching,
  refreshing,
  onRefresh,
  onRetry,
  header,
  onScroll,
}: EventListProps) {
  const { colors } = useTheme();

  const renderItem = useCallback(
    ({ item }: { item: EventItem }) => (
      <View style={styles.rowWrap}>
        <EventCard event={item} />
      </View>
    ),
    [],
  );

  const renderEmpty = useCallback(() => {
    if (isLoading) {
      return (
        <View style={styles.skeletonWrap}>
          {SKELETON_KEYS.map((key) => (
            <EventCardSkeleton key={key} />
          ))}
        </View>
      );
    }
    if (isError) {
      return (
        <View style={styles.state}>
          <Feather name="wifi-off" size={28} color={colors.textMuted} />
          <Text style={[styles.stateTitle, { color: colors.text }]}>Couldn&apos;t load events</Text>
          <Text style={[styles.stateBody, { color: colors.textMuted }]}>
            Check your connection and try again.
          </Text>
          <Pressable
            onPress={onRetry}
            accessibilityRole="button"
            style={({ pressed }) => [
              styles.retry,
              { backgroundColor: colors.primary, opacity: pressed ? 0.85 : 1 },
            ]}
          >
            <Text style={[styles.retryText, { color: colors.onPrimary }]}>Retry</Text>
          </Pressable>
        </View>
      );
    }
    return (
      <View style={styles.state}>
        <Feather name="search" size={28} color={colors.textMuted} />
        <Text style={[styles.stateTitle, { color: colors.text }]}>No events found</Text>
        <Text style={[styles.stateBody, { color: colors.textMuted }]}>
          Try adjusting your search or filters.
        </Text>
      </View>
    );
  }, [isLoading, isError, onRetry, colors]);

  const renderFooter = useCallback(() => {
    // Background refetch loader (pull-to-refresh uses the top RefreshControl).
    if (!isFetching || refreshing || events.length === 0) return null;
    return (
      <View style={styles.footer}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }, [isFetching, refreshing, events.length, colors.primary]);

  return (
    <AnimatedFlashList
      data={isLoading ? [] : events}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      ListHeaderComponent={header}
      ListEmptyComponent={renderEmpty}
      ListFooterComponent={renderFooter}
      ItemSeparatorComponent={Separator}
      // FlashList reserves space + fires onRefresh, but its spinner doesn't render
      // visibly here — the screen shows its own indicator (see ExploreScreen).
      refreshing={refreshing}
      onRefresh={onRefresh}
      onScroll={onScroll}
      scrollEventThrottle={16}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
      keyboardDismissMode="on-drag"
      keyboardShouldPersistTaps="handled"
      onScrollBeginDrag={dismissKeyboard}
      // Default is ON (for chat UIs); it anchors to the previously-visible item,
      // which makes the list auto-scroll when filters change the dataset.
      maintainVisibleContentPosition={{ disabled: true }}
    />
  );
}

export const EventList = memo(EventListComponent);

const styles = StyleSheet.create({
  content: {
    paddingBottom: spacing.xxxl,
  },
  rowWrap: {
    paddingHorizontal: spacing.lg,
  },
  separator: {
    height: spacing.md,
  },
  skeletonWrap: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    gap: spacing.md,
  },
  state: {
    alignItems: 'center',
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.xxxl,
  },
  stateTitle: {
    ...typography.md,
    fontWeight: '700',
    marginTop: spacing.sm,
  },
  stateBody: {
    ...typography.sm,
    textAlign: 'center',
  },
  retry: {
    marginTop: spacing.md,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm + 2,
    borderRadius: radii.pill,
  },
  retryText: {
    ...typography.sm,
    fontWeight: '700',
  },
  footer: {
    paddingVertical: spacing.lg,
  },
});
