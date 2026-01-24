import { useRouter } from 'expo-router';
import { StyleSheet, View } from 'react-native';

import { QuestionScreen } from '@/components/questions/question-screen';
import { ScrollPicker } from '@/components/questions/scroll-picker';
import { useQuestions, Duration } from '@/contexts/questions-context';

const DURATION_OPTIONS: { value: Duration; label: string }[] = [
  { value: 'less-than-1-day', label: 'Less than 1 day' },
  { value: '1-2-days', label: '1–2 days' },
  { value: '3-5-days', label: '3–5 days' },
  { value: '1-week', label: '1 week' },
  { value: '2-weeks', label: '2 weeks' },
  { value: '1-month', label: '1 month' },
  { value: '2-3-months', label: '2–3 months' },
  { value: '6-months', label: '6 months' },
  { value: 'more-than-6-months', label: 'More than 6 months' },
  { value: 'not-sure', label: 'Not sure' },
];

export default function Question2Screen() {
  const router = useRouter();
  const { answers, setDuration } = useQuestions();

  const handleValueChange = (value: Duration) => {
    setDuration(value);
  };

  const handleNext = () => {
    router.push('/questions/question-3');
  };

  return (
    <QuestionScreen
      step={2}
      totalSteps={3}
      question="How long have you noticed this?"
      onNext={handleNext}
      nextDisabled={answers.duration === null}
    >
      <View style={styles.pickerContainer}>
        <ScrollPicker
          options={DURATION_OPTIONS}
          selectedValue={answers.duration}
          onValueChange={handleValueChange}
        />
      </View>
    </QuestionScreen>
  );
}

const styles = StyleSheet.create({
  pickerContainer: {
    flex: 1,
    justifyContent: 'center',
  },
});
