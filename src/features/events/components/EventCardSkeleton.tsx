import { memo } from 'react';
import { StyleSheet, View } from 'react-native';

import { Skeleton } from '@/components';
import { radii, spacing } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

function EventCardSkeletonComponent() {
  const { colors } = useTheme();
  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Skeleton width={76} height={76} radius={radii.md} />
      <View style={styles.content}>
        <Skeleton width={56} height={10} />
        <Skeleton width="75%" height={16} />
        <Skeleton width="55%" height={10} />
        <Skeleton width="100%" height={6} />
      </View>
    </View>
  );
}

export const EventCardSkeleton = memo(EventCardSkeletonComponent);

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    gap: spacing.md,
    padding: spacing.md,
    borderRadius: radii.lg,
    borderWidth: StyleSheet.hairlineWidth * 2,
  },
  content: {
    flex: 1,
    gap: spacing.sm,
    justifyContent: 'center',
  },
});
