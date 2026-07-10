import { Image, type ImageStyle } from 'expo-image';
import { memo, useState } from 'react';
import { type StyleProp, StyleSheet, Text, View, type ViewStyle } from 'react-native';

// Neutral blurhash shown while the photo loads (avoids an empty box).
const BLURHASH = 'LEHV6nWB2yk8pyo0adR*.7kCMdnj';

interface EventImageProps {
  uri: string;
  /** Category color + emoji used for the branded fallback if the photo fails. */
  fallbackColor: string;
  emoji: string;
  style?: StyleProp<ImageStyle>;
  emojiSize?: number;
  contentFit?: 'cover' | 'contain';
  transition?: number;
}

function EventImageComponent({
  uri,
  fallbackColor,
  emoji,
  style,
  emojiSize = 28,
  contentFit = 'cover',
  transition = 200,
}: EventImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    // `26` ≈ 15% alpha tile in the category color, with the emoji centered.
    return (
      <View
        style={[
          style as StyleProp<ViewStyle>,
          styles.fallback,
          { backgroundColor: `${fallbackColor}26` },
        ]}
      >
        <Text style={{ fontSize: emojiSize }} accessibilityElementsHidden>
          {emoji}
        </Text>
      </View>
    );
  }

  return (
    <Image
      source={{ uri }}
      style={style}
      contentFit={contentFit}
      transition={transition}
      placeholder={{ blurhash: BLURHASH }}
      cachePolicy="memory-disk"
      onError={() => setFailed(true)}
      accessibilityIgnoresInvertColors
    />
  );
}

export const EventImage = memo(EventImageComponent);

const styles = StyleSheet.create({
  fallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
