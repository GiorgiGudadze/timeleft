import { Feather, Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { radii, spacing, typography } from '@/constants/theme';
import {
  AvailabilityBar,
  EventImage,
  eventImageUrl,
  eventLocation,
  eventTitle,
  formatEventDateLong,
  getAvailability,
  getTypeVisual,
  StatusBadge,
  useEventById,
  useFavorites,
  useToggleFavorite,
} from '@/features/events';
import { useTheme } from '@/hooks/useTheme';

const HERO_HEIGHT = 300;

export default function EventDetailScreen() {
  const { colors, scheme } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { event, isLoading } = useEventById(id);

  const isFavorite = useFavorites((s) => (id ? !!s.ids[id] : false));
  const { mutate: toggleFavorite } = useToggleFavorite();

  if (isLoading && !event) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background }]}>
        <ActivityIndicator color={colors.primary} />
      </View>
    );
  }

  if (!event) {
    return (
      <View style={[styles.center, { backgroundColor: colors.background, paddingTop: insets.top }]}>
        <Feather name="calendar" size={28} color={colors.textMuted} />
        <Text style={[styles.notFoundTitle, { color: colors.text }]}>Event not found</Text>
        <Pressable
          onPress={() => router.back()}
          style={({ pressed }) => [
            styles.primaryBtn,
            { backgroundColor: colors.primary, opacity: pressed ? 0.85 : 1 },
          ]}
        >
          <Text style={[styles.primaryText, { color: colors.onPrimary }]}>Go back</Text>
        </Pressable>
      </View>
    );
  }

  const visual = getTypeVisual(event.type, scheme);
  const availability = getAvailability(event);
  const isBookable = event.status !== 'past' && !availability.isFull;
  const ctaLabel =
    event.status === 'past' ? 'Event ended' : availability.isFull ? 'Fully booked' : 'Book a seat';

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar style="light" />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: spacing.xxxl }}
      >
        <View>
          <EventImage
            uri={eventImageUrl(event, 640)}
            fallbackColor={visual.color}
            emoji={visual.emoji}
            style={styles.hero}
            emojiSize={72}
          />
          <View style={[styles.heroTint, { backgroundColor: colors.overlay }]} />

          <View style={[styles.heroButtons, { top: insets.top + spacing.sm }]}>
            <Pressable
              onPress={() => router.back()}
              accessibilityRole="button"
              accessibilityLabel="Go back"
              style={styles.circleBtn}
            >
              <Feather name="chevron-left" size={24} color="#FFFFFF" />
            </Pressable>
            <Pressable
              onPress={() => id && toggleFavorite({ id, favorite: !isFavorite })}
              accessibilityRole="button"
              accessibilityLabel={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
              style={styles.circleBtn}
            >
              <Ionicons name={isFavorite ? 'heart' : 'heart-outline'} size={22} color="#FFFFFF" />
            </Pressable>
          </View>
        </View>

        <View style={[styles.sheet, { backgroundColor: colors.background }]}>
          <View style={styles.titleRow}>
            <Text style={[styles.category, { color: visual.color }]}>{visual.label}</Text>
            <StatusBadge status={event.status} />
          </View>
          <Text style={[styles.title, { color: colors.text }]}>
            {eventTitle(event)} {visual.emoji}
          </Text>

          <View style={styles.metaRow}>
            <Feather name="map-pin" size={16} color={colors.textMuted} />
            <Text style={[styles.meta, { color: colors.textMuted }]}>{eventLocation(event)}</Text>
          </View>
          <View style={styles.metaRow}>
            <Feather name="clock" size={16} color={colors.textMuted} />
            <Text style={[styles.meta, { color: colors.textMuted }]}>
              {formatEventDateLong(event.date)}
            </Text>
          </View>

          <View
            style={[
              styles.availCard,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <View style={styles.availTop}>
              <View style={styles.availLeft}>
                <Feather name="users" size={16} color={colors.text} />
                <Text style={[styles.availLabel, { color: colors.text }]}>Availability</Text>
              </View>
              <Text
                style={[
                  styles.availPct,
                  { color: availability.isFull ? colors.danger : colors.success },
                ]}
              >
                {availability.percent}%
              </Text>
            </View>
            <AvailabilityBar
              ratio={availability.ratio}
              height={8}
              fillColor={availability.isFull ? colors.danger : colors.progressFill}
            />
            <Text style={[styles.availDetail, { color: colors.textMuted }]}>
              {availability.booked} of {availability.capacity} booked
              {availability.isFull
                ? ' · Fully booked'
                : ` · ${availability.spotsLeft} ${availability.spotsLeft === 1 ? 'spot' : 'spots'} left`}
            </Text>
          </View>

          <Text style={[styles.aboutTitle, { color: colors.text }]}>About this table</Text>
          <Text style={[styles.aboutBody, { color: colors.textMuted }]}>
            Join {visual.label.toLowerCase()} lovers in {event.zone.name}, {event.zone.city.name}{' '}
            for a memorable evening. Meet new people over great food and conversation — that&apos;s
            what Timeleft is all about.
          </Text>
        </View>
      </ScrollView>

      <View
        style={[
          styles.ctaBar,
          {
            backgroundColor: colors.background,
            borderTopColor: colors.border,
            paddingBottom: insets.bottom + spacing.sm,
          },
        ]}
      >
        <Pressable
          disabled={!isBookable}
          accessibilityRole="button"
          accessibilityState={{ disabled: !isBookable }}
          style={({ pressed }) => [
            styles.cta,
            {
              backgroundColor: isBookable ? colors.primary : colors.border,
              opacity: pressed && isBookable ? 0.85 : 1,
            },
          ]}
        >
          <Text
            style={[styles.ctaText, { color: isBookable ? colors.onPrimary : colors.textMuted }]}
          >
            {ctaLabel}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.sm,
  },
  notFoundTitle: {
    ...typography.lg,
    fontWeight: '700',
  },
  primaryBtn: {
    marginTop: spacing.md,
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.sm + 2,
    borderRadius: radii.pill,
  },
  primaryText: {
    ...typography.sm,
    fontWeight: '700',
  },
  hero: {
    width: '100%',
    height: HERO_HEIGHT,
  },
  heroTint: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 120,
  },
  heroButtons: {
    position: 'absolute',
    left: spacing.lg,
    right: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  circleBtn: {
    width: 40,
    height: 40,
    borderRadius: radii.pill,
    backgroundColor: 'rgba(0,0,0,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sheet: {
    marginTop: -spacing.xl,
    borderTopLeftRadius: radii.xl,
    borderTopRightRadius: radii.xl,
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    gap: spacing.sm,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  category: {
    ...typography.sm,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  title: {
    ...typography.xl,
    fontWeight: '800',
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginTop: spacing.xs,
  },
  meta: {
    ...typography.sm,
  },
  availCard: {
    marginTop: spacing.lg,
    padding: spacing.md,
    borderRadius: radii.lg,
    borderWidth: StyleSheet.hairlineWidth * 2,
    gap: spacing.sm,
  },
  availTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  availLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  availLabel: {
    ...typography.md,
    fontWeight: '700',
  },
  availPct: {
    ...typography.md,
    fontWeight: '800',
  },
  availDetail: {
    ...typography.sm,
  },
  aboutTitle: {
    ...typography.md,
    fontWeight: '700',
    marginTop: spacing.lg,
  },
  aboutBody: {
    ...typography.sm,
    lineHeight: 21,
  },
  ctaBar: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.sm,
    borderTopWidth: StyleSheet.hairlineWidth * 2,
  },
  cta: {
    alignItems: 'center',
    paddingVertical: spacing.md + 2,
    borderRadius: radii.pill,
  },
  ctaText: {
    ...typography.md,
    fontWeight: '700',
  },
});
