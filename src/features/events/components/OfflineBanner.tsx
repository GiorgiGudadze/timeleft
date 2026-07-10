import { Feather } from '@expo/vector-icons';
import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';

import { radii, spacing, typography } from '@/constants/theme';
import { useOnlineStatus } from '@/hooks/useOnlineStatus';
import { useTheme } from '@/hooks/useTheme';

function OfflineBannerComponent() {
  const { colors } = useTheme();
  const online = useOnlineStatus();

  if (online) return null;

  return (
    <View style={[styles.banner, { backgroundColor: colors.statusLiveBg }]}>
      <Feather name="wifi-off" size={14} color={colors.warning} />
      <Text style={[styles.text, { color: colors.warning }]}>
        You&apos;re offline · showing saved events
      </Text>
    </View>
  );
}

export const OfflineBanner = memo(OfflineBannerComponent);

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    borderRadius: radii.md,
  },
  text: {
    ...typography.xs,
    fontWeight: '600',
  },
});
