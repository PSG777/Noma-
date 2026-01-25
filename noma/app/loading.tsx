import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import { Image, StyleSheet, View, useWindowDimensions } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from "react-native-reanimated";

export default function LoadingScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  // Shared values for animations
  const spin = useSharedValue(0);

  const hasNavigated = useRef(false);

  // Responsive sizes (percent of smaller dimension for consistency)
  const dim = Math.min(width, height);
  const centerSize = dim * 0.22; // ~22% of smaller dimension
  const orbitRadius = dim * 0.12;
  const textSize = Math.max(14, dim * 0.04);
  const subtitleSize = Math.max(12, dim * 0.032);

  useEffect(() => {
    // Ring: continuous rotation
    spin.value = withRepeat(
      withTiming(360, { duration: 3000, easing: Easing.linear }),
      -1,
      false
    );
  }, [spin]);
  useEffect(() => {
    const t = setTimeout(() => {
      if (!hasNavigated.current) {
        hasNavigated.current = true;
        router.replace("/analytics");
      }
    }, 3500);
    return () => clearTimeout(t);
  }, [router]);

  const centerAnimatedStyle = useAnimatedStyle(() => ({
    transform: [
      { rotate: `${spin.value}deg` },
    ],
  }));

  const r = orbitRadius;

  return (
    <View style={[styles.container, { width, height }]}>
      <LinearGradient
        colors={["#A7BAEB", "#F6F3F1"]}
        style={[styles.gradient, { height: height * 0.5 }]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 0.5 }}
      />

      {/* Center: spinning ring with static eyes */}
      <View style={[styles.centerWrap, { width: dim * 0.5, height: dim * 0.5 }]}>
        {/* Spinning ring */}
        <Animated.Image
          source={require("../assets/images/ring-ai.png")}
          style={[
            styles.ringImage,
            {
              width: dim * 0.4,
              height: dim * 0.4,
            },
            centerAnimatedStyle,
          ]}
        />
        {/* Static eyes in center */}
        <Image
          source={require("../assets/images/eyes.png")}
          style={[
            styles.eyesImage,
            {
              width: dim * 0.15,
              height: dim * 0.15,
            },
          ]}
        />
      </View>

      {/* Bottom: "Analyzing..." text */}
      <View style={[styles.bottomSection, { paddingBottom: Math.max(insets.bottom, 20) + 16 }]}>
        <Animated.Text
          style={[
            styles.analyzingText,
            { fontSize: textSize },
          ]}
        >
          Analyzing your scan
        </Animated.Text>
        <Animated.Text
          style={[
            styles.subText,
            { fontSize: subtitleSize },
          ]}
        >
          This may take a few seconds
        </Animated.Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F3F1",
    justifyContent: "center",
    alignItems: "center",
  },
  gradient: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
  },
  centerWrap: {
    justifyContent: "center",
    alignItems: "center",
  },
  ringImage: {
    resizeMode: "contain",
  },
  eyesImage: {
    position: "absolute",
    resizeMode: "contain",
  },
  bottomSection: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: "center",
  },
  analyzingText: {
    fontFamily: "ClashDisplay-Semibold",
    color: "#000000",
    marginBottom: 4,
  },
  subText: {
    fontFamily: "Satoshi-Medium",
    color: "#333333",
  },
});
