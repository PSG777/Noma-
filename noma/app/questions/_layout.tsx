import { Stack } from 'expo-router';

export default function QuestionsLayout() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        gestureEnabled: false, // Prevent back swipe to ensure linear flow
      }}
    >
      <Stack.Screen name="index" />
      <Stack.Screen name="question-1" />
      <Stack.Screen name="question-2" />
      <Stack.Screen name="question-3" />
    </Stack>
  );
}
