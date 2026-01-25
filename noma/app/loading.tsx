import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import { useEffect, useRef } from "react";
import {
  StyleSheet,
  View,
  useWindowDimensions,
  Text,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Video } from "expo-av";

export default function LoadingScreen() {
  const router = useRouter();
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const hasNavigated = useRef(false);

  // Responsive sizing
  const dim = Math.min(width, height);
  const textSize = Math.max(14, dim * 0.04);
  const subtitleSize = Math.max(12, dim * 0.032);

  useEffect(() => {
    const t = setTimeout(() => {
      if (!hasNavigated.current) {
        hasNavigated.current = true;
        router.replace("/analytics");
      }
    }, 3500);

    return () => clearTimeout(t);
  }, [router]);

  return (
    <View style={[styles.container, { width, height }]}>
      <LinearGradient
        colors={["#A7BAEB", "#F6F3F1"]}
        style={[styles.gradient, { height: height * 0.5 }]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 0.5 }}
      />

      {/* Center loading animation */}
      <View style={[styles.centerWrap, { width: dim * 0.5, height: dim * 0.5 }]}>
        <Video
          source={require("@/assets/images/loading-animation.mp4")}
          style={{
            width: dim * 0.45,
            height: dim * 0.45,
          }}
          isLooping
          shouldPlay
          useNativeControls={false}
        />
      </View>

      {/* Bottom text */}
      <View
        style={[
          styles.bottomSection,
          { paddingBottom: Math.max(insets.bottom, 20) + 16 },
        ]}
      >
        <Text style={[styles.analyzingText, { fontSize: textSize }]}>
          Analyzing your scan
        </Text>
        <Text style={[styles.subText, { fontSize: subtitleSize }]}>
          This may take a few seconds
        </Text>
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

