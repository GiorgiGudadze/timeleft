import { Feather } from '@expo/vector-icons';
import {
  BottomSheetBackdrop,
  type BottomSheetBackdropProps,
  BottomSheetModal,
  BottomSheetScrollView,
  BottomSheetView,
} from '@gorhom/bottom-sheet';
import { forwardRef, type ReactNode, useCallback, useImperativeHandle, useRef } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { spacing, typography } from '@/constants/theme';
import { useTheme } from '@/hooks/useTheme';

/** Imperative handle so parents present/dismiss without racing a `visible` prop. */
export interface SheetHandle {
  present: () => void;
  dismiss: () => void;
}

interface SheetModalProps {
  title: string;
  children: ReactNode;
  /** Use a scrollable body (for long lists like the city picker). */
  scrollable?: boolean;
}

const SCROLL_SNAP_POINTS = ['65%'];

/**
 * Bottom sheet built on @gorhom/bottom-sheet: gesture drag-to-dismiss, spring
 * physics, tap-to-close backdrop. Controlled imperatively via a ref
 * (`ref.current.present()`), which avoids the state/animation races that a
 * declarative `visible` prop hits when a sheet is reopened mid-dismiss.
 */
export const SheetModal = forwardRef<SheetHandle, SheetModalProps>(function SheetModal(
  { title, children, scrollable = false },
  ref,
) {
  const { colors } = useTheme();
  const insets = useSafeAreaInsets();
  const modalRef = useRef<BottomSheetModal>(null);

  useImperativeHandle(
    ref,
    () => ({
      present: () => modalRef.current?.present(),
      dismiss: () => modalRef.current?.dismiss(),
    }),
    [],
  );

  const close = useCallback(() => modalRef.current?.dismiss(), []);

  const renderBackdrop = useCallback(
    (props: BottomSheetBackdropProps) => (
      <BottomSheetBackdrop
        {...props}
        appearsOnIndex={0}
        disappearsOnIndex={-1}
        pressBehavior="close"
      />
    ),
    [],
  );

  const header = (
    <View style={styles.header}>
      <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
      <Pressable
        onPress={close}
        accessibilityRole="button"
        accessibilityLabel="Close"
        hitSlop={spacing.sm}
      >
        <Feather name="x" size={22} color={colors.textMuted} />
      </Pressable>
    </View>
  );

  const bottomPadding = insets.bottom + spacing.lg;

  return (
    <BottomSheetModal
      ref={modalRef}
      enableDynamicSizing={!scrollable}
      snapPoints={scrollable ? SCROLL_SNAP_POINTS : undefined}
      backdropComponent={renderBackdrop}
      handleIndicatorStyle={{ backgroundColor: colors.border }}
      backgroundStyle={{ backgroundColor: colors.card }}
    >
      {scrollable ? (
        <>
          <View style={styles.padH}>{header}</View>
          <BottomSheetScrollView
            contentContainerStyle={[styles.padH, { paddingBottom: bottomPadding }]}
            showsVerticalScrollIndicator={false}
          >
            {children}
          </BottomSheetScrollView>
        </>
      ) : (
        <BottomSheetView style={[styles.padH, { paddingBottom: bottomPadding }]}>
          {header}
          {children}
        </BottomSheetView>
      )}
    </BottomSheetModal>
  );
});

const styles = StyleSheet.create({
  padH: {
    paddingHorizontal: spacing.lg,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing.xs,
    marginBottom: spacing.md,
  },
  title: {
    ...typography.lg,
    fontWeight: '700',
  },
});
