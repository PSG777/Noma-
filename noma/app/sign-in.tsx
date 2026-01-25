/**
 * Sign-in screen — colors aligned with Figma (Noma Inc. node 52-9).
 * Replace the SignInColors hex values below with your Figma design tokens if needed.
 */

import { Image } from "expo-image";
import { router } from "expo-router";
import { useCallback, useState } from "react";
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
import Svg, { Defs, LinearGradient, Rect, Stop } from "react-native-svg";
import { useSafeAreaInsets } from "react-native-safe-area-context";

// Palette from Figma (Noma Inc. sign-in) — gradient + UI colors
const SignInColors = {
  gradient: {
    top: "#A1CEDC",
    mid: "#6BA3B0",
    bottom: "#1D3D47",
  },
  inputBg: "#FFFFFF",
  label: "#2C3E50",
  placeholder: "#95A5A6",
  buttonBg: "#1D3D47",
  buttonText: "#FFFFFF",
};

function formatDOB(value: string): string {
  const digits = value.replace(/\D/g, "").slice(0, 8);
  if (digits.length <= 2) return digits;
  if (digits.length <= 4) return `${digits.slice(0, 2)}/${digits.slice(2)}`;
  return `${digits.slice(0, 2)}/${digits.slice(2, 4)}/${digits.slice(4)}`;
}

function GradientBackground() {
  const { width, height } = useWindowDimensions();
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">
      <Svg width={width} height={height} style={StyleSheet.absoluteFill}>
        <Defs>
          <LinearGradient id="signin-grad" x1="0%" y1="0%" x2="0%" y2="100%">
            <Stop offset="0%" stopColor={SignInColors.gradient.top} stopOpacity={1} />
            <Stop offset="50%" stopColor={SignInColors.gradient.mid} stopOpacity={1} />
            <Stop offset="100%" stopColor={SignInColors.gradient.bottom} stopOpacity={1} />
          </LinearGradient>
        </Defs>
        <Rect x={0} y={0} width={width} height={height} fill="url(#signin-grad)" />
      </Svg>
    </View>
  );
}

export default function SignInScreen() {
  const [fullName, setFullName] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const isCompact = width < 400 || height < 600;
  const isTablet = width >= 768;

  const handleDOBChange = useCallback((text: string) => {
    setDateOfBirth(formatDOB(text));
  }, []);

  const handleContinue = useCallback(() => {
    router.replace("/(tabs)");
  }, []);

  const paddingH = isTablet ? Math.min(48, width * 0.08) : 24;
  const logoSize = isCompact ? Math.min(120, width * 0.35) : Math.min(160, width * 0.4);
  const formMaxWidth = isTablet ? 400 : width - paddingH * 2;

  return (
    <View style={styles.container}>
      <GradientBackground />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.keyboard}
      >
        <ScrollView
          contentContainerStyle={[
            styles.scrollContent,
            {
              paddingTop: insets.top + (isCompact ? 16 : 32),
              paddingBottom: insets.bottom + 24,
              paddingHorizontal: paddingH,
            },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.logoWrap}>
            <Image
              source={require("@/assets/images/icon.png")}
              style={{ width: logoSize, height: logoSize }}
              contentFit="contain"
            />
          </View>

          <View style={[styles.form, { maxWidth: formMaxWidth, alignSelf: "center", width: "100%" }]}>
            <Text style={[styles.label, { color: SignInColors.label }]}>First & Last Name</Text>
            <TextInput
              value={fullName}
              onChangeText={setFullName}
              placeholder="Enter your first and last name"
              placeholderTextColor={SignInColors.placeholder}
              style={[
                styles.input,
                {
                  backgroundColor: SignInColors.inputBg,
                  color: SignInColors.label,
                  paddingVertical: isCompact ? 12 : 16,
                  fontSize: isCompact ? 15 : 16,
                },
              ]}
              autoCapitalize="words"
              autoCorrect={false}
              returnKeyType="next"
            />

            <Text style={[styles.label, { color: SignInColors.label, marginTop: 16 }]}>
              Date of Birth
            </Text>
            <TextInput
              value={dateOfBirth}
              onChangeText={handleDOBChange}
              placeholder="MM/DD/YYYY"
              placeholderTextColor={SignInColors.placeholder}
              style={[
                styles.input,
                {
                  backgroundColor: SignInColors.inputBg,
                  color: SignInColors.label,
                  paddingVertical: isCompact ? 12 : 16,
                  fontSize: isCompact ? 15 : 16,
                },
              ]}
              keyboardType="numeric"
              maxLength={10}
              returnKeyType="done"
            />

            <Pressable
              onPress={handleContinue}
              style={({ pressed }) => [
                styles.continueBtn,
                {
                  backgroundColor: SignInColors.buttonBg,
                  marginTop: isCompact ? 20 : 28,
                  paddingVertical: isCompact ? 14 : 18,
                },
                pressed && styles.continueBtnPressed,
              ]}
            >
              <Text style={[styles.continueText, { color: SignInColors.buttonText }]}>Continue</Text>
            </Pressable>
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
    justifyContent: "flex-start",
  },
  logoWrap: {
    alignItems: "center",
    marginBottom: 32,
  },
  form: {
    paddingHorizontal: 4,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 6,
  },
  input: {
    borderRadius: 12,
    paddingHorizontal: 16,
    borderWidth: 0,
  },
  continueBtn: {
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
  },
  continueBtnPressed: {
    opacity: 0.85,
  },
  continueText: {
    fontSize: 17,
    fontWeight: "600",
  },
});
