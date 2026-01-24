import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { ReactNode } from 'react';
import {
  Dimensions,
  Platform,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { QuestionsColors } from '@/constants/theme';

const { width, height } = Dimensions.get('window');
const HORIZONTAL_PADDING = width * 0.05;

interface QuestionScreenProps {
  step: number;
  totalSteps: number;
  question: string;
  children: ReactNode;
  onNext?: () => void;
  nextDisabled?: boolean;
  showNextButton?: boolean;
}

export function QuestionScreen({
  step,
  totalSteps,
  question,
  children,
  onNext,
  nextDisabled = false,
  showNextButton = true,
}: QuestionScreenProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.container}>
      {/* Gradient Background */}
      <LinearGradient
        colors={[QuestionsColors.gradientTop, QuestionsColors.gradientBottom]}
        style={styles.gradientBackground}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      />

      {/* Header */}
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        {/* Logo and Title */}
        <View style={styles.logoContainer}>
          <Image
            style={styles.logoIcon}
            source={require('@/assets/images/logo-icon.png')}
            contentFit="contain"
          />
          <Text style={styles.logoText}>Noma</Text>
        </View>

        {/* Step Indicator */}
        <Text style={styles.stepIndicator}>
          Step {step} of {totalSteps}
        </Text>

        {/* Main Title */}
        <Text style={styles.mainTitle}>A few quick questions</Text>

        {/* Subtext */}
        <Text style={styles.subtext}>
          This helps us understand your situation better
        </Text>
      </View>

      {/* Main Content Card */}
      <View style={styles.cardContainer}>
        <View style={styles.card}>
          {/* Question */}
          <Text style={styles.question}>{question}</Text>

          {/* Answer Content */}
          <View style={styles.answerContent}>{children}</View>
        </View>
      </View>

      {/* Bottom Button */}
      {showNextButton && (
        <View style={[styles.bottomContainer, { paddingBottom: insets.bottom + 20 }]}>
          <TouchableOpacity
            style={[
              styles.nextButton,
              nextDisabled && styles.nextButtonDisabled,
            ]}
            onPress={onNext}
            disabled={nextDisabled}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.nextButtonText,
                nextDisabled && styles.nextButtonTextDisabled,
              ]}
            >
              Next
            </Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: QuestionsColors.gradientBottom,
  },
  gradientBackground: {
    position: 'absolute',
    left: 0,
    right: 0,
    top: 0,
    height: height * 0.5,
  },
  header: {
    paddingHorizontal: HORIZONTAL_PADDING,
    alignItems: 'center',
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  logoIcon: {
    width: 32,
    height: 32,
  },
  logoText: {
    fontFamily: 'ClashDisplay-Semibold',
    fontSize: 20,
    color: QuestionsColors.titleText,
    marginLeft: 8,
  },
  stepIndicator: {
    fontFamily: 'Satoshi-Medium',
    fontSize: 14,
    color: QuestionsColors.stepIndicator,
    marginBottom: 8,
  },
  mainTitle: {
    fontFamily: 'ClashDisplay-Semibold',
    fontSize: 28,
    color: QuestionsColors.titleText,
    textAlign: 'center',
    marginBottom: 8,
  },
  subtext: {
    fontFamily: 'Satoshi-Medium',
    fontSize: 16,
    color: QuestionsColors.subtleText,
    textAlign: 'center',
    marginBottom: 24,
  },
  cardContainer: {
    flex: 1,
    paddingHorizontal: HORIZONTAL_PADDING,
  },
  card: {
    flex: 1,
    backgroundColor: QuestionsColors.cardBackground,
    borderRadius: 28,
    padding: 24,
    ...Platform.select({
      ios: {
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 12,
      },
      android: {
        elevation: 4,
      },
    }),
  },
  question: {
    fontFamily: 'ClashDisplay-Semibold',
    fontSize: 22,
    color: QuestionsColors.titleText,
    textAlign: 'center',
    marginBottom: 24,
  },
  answerContent: {
    flex: 1,
  },
  bottomContainer: {
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingTop: 16,
  },
  nextButton: {
    backgroundColor: QuestionsColors.primaryButton,
    borderRadius: 999,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  nextButtonDisabled: {
    backgroundColor: '#E0E0E0',
  },
  nextButtonText: {
    fontFamily: 'Satoshi-Medium',
    fontSize: 18,
    color: QuestionsColors.primaryButtonText,
  },
  nextButtonTextDisabled: {
    color: '#999999',
  },
});
