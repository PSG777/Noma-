import { useRouter } from 'expo-router';
import { ScrollView, StyleSheet, View } from 'react-native';

import { PillButton } from '@/components/questions/pill-button';
import { QuestionScreen } from '@/components/questions/question-screen';
import { useQuestions, BodyLocation } from '@/contexts/questions-context';

const BODY_LOCATION_OPTIONS: { value: BodyLocation; label: string }[] = [
  { value: 'face-neck', label: 'Face / Neck' },
  { value: 'torso', label: 'Torso' },
  { value: 'arms-hands', label: 'Arms / Hands' },
  { value: 'legs-feet', label: 'Legs / Feet' },
  { value: 'other', label: 'Other' },
];

export default function Question1Screen() {
  const router = useRouter();
  const { answers, setBodyLocation } = useQuestions();

  const handleSelect = (value: BodyLocation) => {
    setBodyLocation(value);
  };

  const handleNext = () => {
    router.push('/questions/question-2');
  };

  return (
    <QuestionScreen
      step={1}
      totalSteps={3}
      question="Where on your body is this located?"
      onNext={handleNext}
      nextDisabled={answers.bodyLocation === null}
    >
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {BODY_LOCATION_OPTIONS.map(option => (
          <PillButton
            key={option.value}
            label={option.label}
            selected={answers.bodyLocation === option.value}
            onPress={() => handleSelect(option.value)}
          />
        ))}
      </ScrollView>
    </QuestionScreen>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingVertical: 8,
  },
});
