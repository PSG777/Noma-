import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { PillButton } from '@/components/questions/pill-button';
import { QuestionScreen } from '@/components/questions/question-screen';
import { useQuestions, RecentChanges } from '@/contexts/questions-context';

const RECENT_CHANGES_OPTIONS: { value: RecentChanges; label: string }[] = [
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' },
  { value: 'not-sure', label: 'Not sure' },
];

export default function Question3Screen() {
  const router = useRouter();
  const { answers, setRecentChanges } = useQuestions();

  const handleSelect = (value: RecentChanges) => {
    setRecentChanges(value);
  };

  const handleNext = () => {
    // Navigate to camera screen after completing questions
    router.replace('/(tabs)/explore');
  };

  return (
    <QuestionScreen
      step={3}
      totalSteps={3}
      question="Have you noticed any changes recently?"
      onNext={handleNext}
      nextDisabled={answers.recentChanges === null}
    >
      <View style={styles.optionsContainer}>
        {RECENT_CHANGES_OPTIONS.map(option => (
          <PillButton
            key={option.value}
            label={option.label}
            selected={answers.recentChanges === option.value}
            onPress={() => handleSelect(option.value)}
          />
        ))}
      </View>
    </QuestionScreen>
  );
}

const styles = StyleSheet.create({
  optionsContainer: {
    flex: 1,
    justifyContent: 'center',
    paddingVertical: 8,
  },
});
