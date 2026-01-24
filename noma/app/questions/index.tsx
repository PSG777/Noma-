import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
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

export default function QuestionsIntroScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const handleContinue = () => {
    router.push('/questions/question-1');
  };

  return (
    <View style={styles.container}>
      {/* Gradient Background */}
      <LinearGradient
        colors={[QuestionsColors.gradientTop, QuestionsColors.gradientBottom]}
        style={styles.gradientBackground}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      />

      {/* Content */}
      <View style={[styles.content, { paddingTop: insets.top + 40 }]}>
        {/* Logo and Title */}
        <View style={styles.logoContainer}>
          <Image
            style={styles.logoIcon}
            source={require('@/assets/images/logo-icon.png')}
            contentFit="contain"
          />
          <Text style={styles.logoText}>Noma</Text>
        </View>

        {/* Main Card */}
        <View style={styles.card}>
          {/* Icon */}
          <View style={styles.iconContainer}>
            <Text style={styles.iconEmoji}>📋</Text>
          </View>

          {/* Title */}
          <Text style={styles.title}>A few quick questions</Text>

          {/* Description */}
          <Text style={styles.description}>
            Before we take a look, we'd like to know a bit more about what you've noticed.
          </Text>

          {/* Info points */}
          <View style={styles.infoList}>
            <View style={styles.infoItem}>
              <Text style={styles.infoIcon}>⏱️</Text>
              <Text style={styles.infoText}>Takes less than a minute</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoIcon}>🔒</Text>
              <Text style={styles.infoText}>Your answers stay private</Text>
            </View>
            <View style={styles.infoItem}>
              <Text style={styles.infoIcon}>💡</Text>
              <Text style={styles.infoText}>Helps us give better guidance</Text>
            </View>
          </View>
        </View>
      </View>

      {/* Bottom Button */}
      <View style={[styles.bottomContainer, { paddingBottom: insets.bottom + 20 }]}>
        <TouchableOpacity
          style={styles.continueButton}
          onPress={handleContinue}
          activeOpacity={0.7}
        >
          <Text style={styles.continueButtonText}>Continue</Text>
        </TouchableOpacity>
      </View>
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
    height: height * 0.6,
  },
  content: {
    flex: 1,
    paddingHorizontal: HORIZONTAL_PADDING,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 32,
  },
  logoIcon: {
    width: 36,
    height: 36,
  },
  logoText: {
    fontFamily: 'ClashDisplay-Semibold',
    fontSize: 24,
    color: QuestionsColors.titleText,
    marginLeft: 10,
  },
  card: {
    flex: 1,
    backgroundColor: QuestionsColors.cardBackground,
    borderRadius: 28,
    padding: 28,
    alignItems: 'center',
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
  iconContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: QuestionsColors.gradientTop + '30',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  iconEmoji: {
    fontSize: 36,
  },
  title: {
    fontFamily: 'ClashDisplay-Semibold',
    fontSize: 28,
    color: QuestionsColors.titleText,
    textAlign: 'center',
    marginBottom: 16,
  },
  description: {
    fontFamily: 'Satoshi-Medium',
    fontSize: 16,
    color: QuestionsColors.subtleText,
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 32,
    paddingHorizontal: 8,
  },
  infoList: {
    width: '100%',
    gap: 16,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    backgroundColor: QuestionsColors.gradientBottom,
    borderRadius: 16,
  },
  infoIcon: {
    fontSize: 20,
    marginRight: 12,
  },
  infoText: {
    fontFamily: 'Satoshi-Medium',
    fontSize: 15,
    color: QuestionsColors.bodyText,
    flex: 1,
  },
  bottomContainer: {
    paddingHorizontal: HORIZONTAL_PADDING,
    paddingTop: 16,
  },
  continueButton: {
    backgroundColor: QuestionsColors.primaryButton,
    borderRadius: 999,
    paddingVertical: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueButtonText: {
    fontFamily: 'Satoshi-Medium',
    fontSize: 18,
    color: QuestionsColors.primaryButtonText,
  },
});
