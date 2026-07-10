import { Feather, Ionicons } from '@expo/vector-icons';
import { type Href, useRouter } from 'expo-router';
import { memo, useCallback, useMemo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { radii, spacing, typography } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

import { useToggleFavorite } from '../hooks/useToggleFavorite';
import { useFavorites } from '../store/useFavorites';
import type { EventItem } from '../types';
import { getAvailability } from '../utils/availability';
import { formatEventDate } from '../utils/format';
import { statusLabel } from '../utils/status';
import { eventImageUrl, eventLocation, eventTitle, getTypeVisual } from '../utils/visuals';

import { AvailabilityBar } from './AvailabilityBar';
import { EventImage } from './EventImage';
import { StatusBadge } from './StatusBadge';

interface EventCardProps {
  event: EventItem;
}

function EventCardComponent({ event }: EventCardProps) {
  const { colors, scheme } = useTheme();
  const router = useRouter();
  const isFavorite = useFavorites((s) => !!s.ids[event.id]);
  const { mutate: toggleFavorite } = useToggleFavorite();

  const visual = useMemo(() => getTypeVisual(event.type, scheme), [event.type, scheme]);
  const imageUrl = useMemo(() => eventImageUrl(event), [event]);
  const availability = useMemo(() => getAvailability(event), [event]);
  const title = useMemo(() => eventTitle(event), [event]);
  const location = useMemo(() => eventLocation(event), [event]);
  const date = useMemo(() => formatEventDate(event.date), [event.date]);

  const handlePress = useCallback(() => {
    // Cast: typed-routes types regenerate at runtime once app/event/[id] exists.
    router.push(`/event/${event.id}` as Href);
  }, [router, event.id]);

  const handleFavorite = useCallback(
    () => toggleFavorite({ id: event.id, favorite: !isFavorite }),
    [toggleFavorite, event.id, isFavorite],
  );

  return (
    <Pressable
      onPress={handlePress}
      accessibilityRole="button"
      accessibilityLabel={`${title}, ${statusLabel(event.status)}, ${availability.percent}% booked`}
      style={({ pressed }) => [
        styles.card,
        { backgroundColor: colors.card, borderColor: colors.border, opacity: pressed ? 0.85 : 1 },
      ]}
    >
      <EventImage
        uri={imageUrl}
        fallbackColor={visual.color}
        emoji={visual.emoji}
        style={styles.thumb}
        emojiSize={30}
      />

      <View style={styles.content}>
        <Text style={[styles.category, { color: visual.color }]} numberOfLines={1}>
          {visual.label}
        </Text>
        <Text style={[styles.title, { color: colors.text }]} numberOfLines={1}>
          {title} {visual.emoji}
        </Text>

        <View style={styles.metaRow}>
          <Feather name="map-pin" size={12} color={colors.textMuted} />
          <Text style={[styles.meta, { color: colors.textMuted }]} numberOfLines={1}>
            {location} · {date}
          </Text>
        </View>

        <View style={styles.availRow}>
          <Text style={[styles.booked, { color: colors.text }]}>
            {availability.booked}/{availability.capacity}
          </Text>
          <View style={styles.barWrap}>
            <AvailabilityBar
              ratio={availability.ratio}
              fillColor={availability.isFull ? colors.danger : colors.progressFill}
            />
          </View>
          <Text
            style={[
              styles.percent,
              { color: availability.isFull ? colors.danger : colors.textMuted },
            ]}
          >
            {availability.percent}%
          </Text>
        </View>
      </View>

      <View style={styles.rightCol}>
        <StatusBadge status={event.status} />
        <Pressable
          onPress={handleFavorite}
          hitSlop={spacing.sm}
          accessibilityRole="button"
          accessibilityLabel={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Ionicons
            name={isFavorite ? 'heart' : 'heart-outline'}
            size={22}
            color={isFavorite ? colors.primary : colors.textMuted}
          />
        </Pressable>
      </View>
    </Pressable>
  );
}

export const EventCard = memo(EventCardComponent);

const THUMB = 76;

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radii.lg,
    borderWidth: StyleSheet.hairlineWidth * 2,
  },
  thumb: {
    width: THUMB,
    height: THUMB,
    borderRadius: radii.md,
  },
  content: {
    flex: 1,
    gap: 3,
    justifyContent: 'center',
  },
  category: {
    ...typography.xs,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  title: {
    ...typography.md,
    fontWeight: '700',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  meta: {
    ...typography.xs,
    flexShrink: 1,
  },
  availRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  booked: {
    ...typography.xs,
    fontWeight: '600',
  },
  barWrap: {
    flex: 1,
  },
  percent: {
    ...typography.xs,
    fontWeight: '700',
    minWidth: 34,
    textAlign: 'right',
  },
  rightCol: {
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
});
