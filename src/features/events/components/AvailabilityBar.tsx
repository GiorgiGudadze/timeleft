import { memo } from 'react';
import type { DimensionValue } from 'react-native';
import { StyleSheet, View } from 'react-native';

import { useTheme } from '@/hooks/useTheme';

interface AvailabilityBarProps {
  /** 0..1 fill fraction. */
  ratio: number;
  fillColor?: string;
  height?: number;
}

function AvailabilityBarComponent({ ratio, fillColor, height = 6 }: AvailabilityBarProps) {
  const { colors } = useTheme();
  const pct = Math.max(0, Math.min(1, ratio)) * 100;
  const width = `${pct}%` as DimensionValue;

  return (
    <View
      style={[
        styles.track,
        { height, borderRadius: height / 2, backgroundColor: colors.progressTrack },
      ]}
    >
      <View
        style={{
          width,
          height,
          borderRadius: height / 2,
          backgroundColor: fillColor ?? colors.progressFill,
        }}
      />
    </View>
  );
}

export const AvailabilityBar = memo(AvailabilityBarComponent);

const styles = StyleSheet.create({
  track: {
    width: '100%',
    overflow: 'hidden',
  },
});
