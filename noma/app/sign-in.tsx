/**
 * Sign-in screen — updated design matching Figma specifications.
 * Features:
 * - Full screen (no header)
 * - Cream to blue-lavender gradient background
 * - Animated radial blue gradient behind form elements
 * - Logo with dotted circle icon + "Noma" text
 * - Large greeting with waving hand emoji
 * - Black pill-shaped input fields (Name, Email)
 * - Blue "Enter" button
 */

import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useCallback, useEffect, useState } from "react";
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from "react-native";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Defs, Ellipse, RadialGradient, Stop } from "react-native-svg";

// Design system colors from Figma specifications
const SignInColors = {
  // Gradient background
  gradientTop: "#F5F5F0", // cream/off-white
  gradientBottom: "#E8EBF5", // light blue-lavender

  // Radial gradient
  radialBlue: "#A7BAEB", // soft blue for radial gradient

  // Input fields
  inputBg: "#000000", // black
  inputText: "#FFFFFF", // white
  inputPlaceholder: "#AAAAAA", // light gray

  // Button
  buttonBg: "#B8C4E3", // soft blue
  buttonText: "#5A6A8A", // darker blue-gray
  buttonPressed: "#A3B0D6", // slightly darker for pressed state

  // Text
  headingText: "#1A1A1A", // near black
  logoText: "#000000", // black
};

// Animated radial gradient component
function AnimatedRadialGlow() {
  const { width, height } = useWindowDimensions();
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);

  useEffect(() => {
    // Slow horizontal movement
    translateX.value = withRepeat(
      withTiming(40, { duration: 8000, easing: Easing.inOut(Easing.ease) }),
      -1, // infinite
      true // reverse
    );
    // Slow vertical movement (slightly different timing for organic feel)
    translateY.value = withRepeat(
      withTiming(30, { duration: 6000, easing: Easing.inOut(Easing.ease) }),
      -1,
      true
    );
  }, [translateX, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
    ],
  }));

  const glowSize = Math.min(width, height) * 0.9;

  return (
    <Animated.View
      style={[
        {
          position: "absolute",
          width: glowSize,
          height: glowSize,
          top: height * 0.35,
          left: (width - glowSize) / 2 - 20,
        },
        animatedStyle,
      ]}
      pointerEvents="none"
    >
      <Svg width={glowSize} height={glowSize}>
        <Defs>
          <RadialGradient
            id="radialGlow"
            cx="50%"
            cy="50%"
            rx="50%"
            ry="50%"
            fx="50%"
            fy="50%"
          >
            <Stop offset="0%" stopColor={SignInColors.radialBlue} stopOpacity={0.7} />
            <Stop offset="50%" stopColor={SignInColors.radialBlue} stopOpacity={0.35} />
            <Stop offset="100%" stopColor={SignInColors.radialBlue} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Ellipse
          cx={glowSize / 2}
          cy={glowSize / 2}
          rx={glowSize / 2}
          ry={glowSize / 2}
          fill="url(#radialGlow)"
        />
      </Svg>
    </Animated.View>
  );
}

export default function SignInScreen() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const isCompact = width < 400 || height < 600;
  const isTablet = width >= 768;

  const handleEnter = useCallback(() => {
    // Handle form submission/navigation
    router.replace("/(tabs)");
  }, []);

  const paddingH = isTablet ? Math.min(48, width * 0.08) : 28;
  const formMaxWidth = isTablet ? 400 : width - paddingH * 2;

  return (
    <View style={styles.container}>
      {/* Gradient Background */}
      <LinearGradient
        colors={[SignInColors.gradientTop, SignInColors.gradientBottom]}
        style={StyleSheet.absoluteFill}
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 1 }}
      />

      {/* Animated Radial Glow */}
      <AnimatedRadialGlow />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboard}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingTop: insets.top + (isCompact ? 16 : 24),
              paddingBottom: insets.bottom + 24,
              paddingHorizontal: paddingH,
            },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Logo Header */}
          <View style={styles.logoContainer}>
            <Image
              style={styles.logoIcon}
              source={require("@/assets/images/logo-icon.png")}
              contentFit="contain"
            />
            <Text style={styles.logoText}>Noma</Text>
          </View>

          {/* Main Content */}
          <View
            style={[
              styles.mainContent,
              { maxWidth: formMaxWidth, alignSelf: "center", width: "100%" },
            ]}
          >
            {/* Greeting Section */}
            <View style={styles.greetingSection}>
              <Text style={[styles.greeting, isCompact && styles.greetingCompact]}>
                Hey 👋
              </Text>
              <Text style={[styles.subtitle, isCompact && styles.subtitleCompact]}>
                Let's get you logged in.
              </Text>
            </View>

            {/* Form Fields */}
            <View style={styles.formSection}>
              {/* Name Input */}
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Name"
                placeholderTextColor={SignInColors.inputPlaceholder}
                style={[
                  styles.input,
                  isCompact && styles.inputCompact,
                ]}
                autoCapitalize="words"
                autoCorrect={false}
                returnKeyType="next"
              />

              {/* Email Input */}
              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="Email"
                placeholderTextColor={SignInColors.inputPlaceholder}
                style={[
                  styles.input,
                  styles.inputSpacing,
                  isCompact && styles.inputCompact,
                ]}
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                returnKeyType="done"
              />

              {/* Enter Button */}
              <Pressable
                onPress={handleEnter}
                style={({ pressed }) => [
                  styles.enterButton,
                  isCompact && styles.enterButtonCompact,
                  pressed && styles.enterButtonPressed,
                ]}
              >
                <Text style={styles.enterButtonText}>Enter</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  keyboard: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },

  // Logo
  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 48,
  },
  logoIcon: {
    width: 32,
    height: 32,
  },
  logoText: {
    fontFamily: "Clash Display",
    fontSize: 22,
    fontWeight: "700",
    color: SignInColors.logoText,
    marginLeft: 8,
  },

  // Main content
  mainContent: {
    flex: 1,
    justifyContent: "center",
  },

  // Greeting section
  greetingSection: {
    marginBottom: 40,
  },
  greeting: {
    fontFamily: "Clash Display",
    fontSize: 52,
    fontWeight: "800",
    color: SignInColors.headingText,
    marginBottom: 12,
  },
  greetingCompact: {
    fontSize: 44,
  },
  subtitle: {
    fontFamily: "Satoshi Medium",
    fontSize: 26,
    color: SignInColors.headingText,
  },
  subtitleCompact: {
    fontSize: 22,
  },

  // Form section
  formSection: {
    width: "100%",
  },

  // Input fields
  input: {
    backgroundColor: SignInColors.inputBg,
    color: SignInColors.inputText,
    borderRadius: 50,
    paddingVertical: 18,
    paddingHorizontal: 24,
    fontSize: 16,
    fontFamily: "Satoshi Medium",
    height: 58,
  },
  inputCompact: {
    paddingVertical: 14,
    height: 52,
  },
  inputSpacing: {
    marginTop: 16,
  },

  // Enter button
  enterButton: {
    backgroundColor: SignInColors.buttonBg,
    borderRadius: 50,
    paddingVertical: 18,
    height: 58,
    alignItems: "center",
    justifyContent: "center",
    marginTop: 28,
  },
  enterButtonCompact: {
    paddingVertical: 14,
    height: 52,
    marginTop: 20,
  },
  enterButtonPressed: {
    backgroundColor: SignInColors.buttonPressed,
  },
  enterButtonText: {
    fontFamily: "Satoshi Medium",
    fontSize: 16,
    fontWeight: "500",
    color: SignInColors.buttonText,
  },
});
