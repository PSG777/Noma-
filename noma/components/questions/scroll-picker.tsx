import { useCallback, useRef, useEffect } from 'react';
import {
  Dimensions,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import { QuestionsColors } from '@/constants/theme';

const { height } = Dimensions.get('window');
const ITEM_HEIGHT = 56;
const VISIBLE_ITEMS = 5;
const PICKER_HEIGHT = ITEM_HEIGHT * VISIBLE_ITEMS;

interface PickerOption<T> {
  value: T;
  label: string;
}

interface ScrollPickerProps<T> {
  options: PickerOption<T>[];
  selectedValue: T | null;
  onValueChange: (value: T) => void;
}

export function ScrollPicker<T>({
  options,
  selectedValue,
  onValueChange,
}: ScrollPickerProps<T>) {
  const flatListRef = useRef<FlatList>(null);
  const hasInitializedRef = useRef(false);
  const isUserScrollingRef = useRef(false);

  // Find the index of the selected value
  const selectedIndex = options.findIndex(opt => opt.value === selectedValue);

  // Only scroll to selected item once on initial mount, not on subsequent changes
  useEffect(() => {
    if (!hasInitializedRef.current && selectedIndex >= 0 && flatListRef.current) {
      hasInitializedRef.current = true;
      setTimeout(() => {
        if (flatListRef.current && !isUserScrollingRef.current) {
          flatListRef.current.scrollToIndex({
            index: selectedIndex,
            animated: false,
          });
        }
      }, 100);
    }
  }, [selectedIndex]);

  const handleMomentumScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      isUserScrollingRef.current = false;
      const offsetY = event.nativeEvent.contentOffset.y;
      // Calculate index directly from scroll position
      // With snapToInterval, items snap to positions where the center aligns
      // offsetY represents scroll position, divide by ITEM_HEIGHT to get index
      const index = Math.round(offsetY / ITEM_HEIGHT);
      const clampedIndex = Math.max(0, Math.min(index, options.length - 1));
      
      if (options[clampedIndex] && options[clampedIndex].value !== selectedValue) {
        onValueChange(options[clampedIndex].value);
      }
    },
    [options, selectedValue, onValueChange]
  );

  const handleScrollBeginDrag = useCallback(() => {
    isUserScrollingRef.current = true;
  }, []);

  const getItemLayout = useCallback(
    (_: unknown, index: number) => ({
      length: ITEM_HEIGHT,
      offset: ITEM_HEIGHT * index,
      index,
    }),
    []
  );

  const renderItem = useCallback(
    ({ item, index }: { item: PickerOption<T>; index: number }) => {
      const isSelected = item.value === selectedValue;
      const distanceFromSelected = selectedIndex >= 0 ? Math.abs(index - selectedIndex) : 0;

      // Calculate opacity based on distance from selected item
      let opacity = 1;
      if (!isSelected) {
        opacity = Math.max(0.3, 1 - distanceFromSelected * 0.25);
      }

      return (
        <View style={styles.itemContainer}>
          <Text
            style={[
              styles.itemText,
              isSelected && styles.itemTextSelected,
              { opacity },
            ]}
          >
            {item.label}
          </Text>
        </View>
      );
    },
    [selectedValue, selectedIndex]
  );

  // Add padding items at top and bottom for proper scrolling
  const paddingItems = Math.floor(VISIBLE_ITEMS / 2);

  return (
    <View style={styles.container}>
      {/* Selection indicator */}
      <View style={styles.selectionIndicator} />

      <FlatList
        ref={flatListRef}
        data={options}
        keyExtractor={(item, index) => `${String(item.value)}-${index}`}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
        snapToInterval={ITEM_HEIGHT}
        decelerationRate="fast"
        getItemLayout={getItemLayout}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        onScrollBeginDrag={handleScrollBeginDrag}
        contentContainerStyle={{
          paddingTop: ITEM_HEIGHT * paddingItems,
          paddingBottom: ITEM_HEIGHT * paddingItems,
        }}
        initialScrollIndex={selectedIndex >= 0 ? selectedIndex : 0}
        onScrollToIndexFailed={(info) => {
          // Handle scroll to index failure gracefully - only if not user scrolling
          if (!isUserScrollingRef.current) {
            setTimeout(() => {
              flatListRef.current?.scrollToIndex({
                index: info.index,
                animated: false,
              });
            }, 100);
          }
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: PICKER_HEIGHT,
    overflow: 'hidden',
  },
  selectionIndicator: {
    position: 'absolute',
    top: ITEM_HEIGHT * Math.floor(VISIBLE_ITEMS / 2),
    left: 16,
    right: 16,
    height: ITEM_HEIGHT,
    backgroundColor: QuestionsColors.pillSelected,
    borderRadius: 16,
    opacity: 0.3,
    zIndex: -1,
  },
  itemContainer: {
    height: ITEM_HEIGHT,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  itemText: {
    fontFamily: 'Satoshi-Medium',
    fontSize: 18,
    color: QuestionsColors.pickerText,
    textAlign: 'center',
  },
  itemTextSelected: {
    fontFamily: 'Satoshi-Medium',
    fontSize: 20,
    color: QuestionsColors.pickerSelectedText,
    fontWeight: '600',
  },
});
