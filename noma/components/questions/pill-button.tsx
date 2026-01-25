import { Platform, StyleSheet, Text, TouchableOpacity } from 'react-native';

import { QuestionsColors } from '@/constants/theme';

interface PillButtonProps {
  label: string;
  selected: boolean;
  onPress: () => void;
}

export function PillButton({ label, selected, onPress }: PillButtonProps) {
  return (
    <TouchableOpacity
      style={[styles.pill, selected && styles.pillSelected]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <Text style={[styles.pillText, selected && styles.pillTextSelected]}>
        {label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  pill: {
    backgroundColor: QuestionsColors.pillDefault,
    borderRadius: 999,
    paddingVertical: 16,
    paddingHorizontal: 24,
    marginVertical: 6,
    borderWidth: 2,
    borderColor: QuestionsColors.pillBorder,
    alignItems: 'center',
    justifyContent: 'center',
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 4,
      },
      android: {
        elevation: 2,
      },
    }),
  },
  pillSelected: {
    backgroundColor: QuestionsColors.pillSelected,
    borderColor: QuestionsColors.pillSelected,
  },
  pillText: {
    fontFamily: 'Satoshi-Medium',
    fontSize: 16,
    color: QuestionsColors.pillDefaultText,
  },
  pillTextSelected: {
    color: QuestionsColors.pillSelectedText,
    fontWeight: '600',
  },
});
