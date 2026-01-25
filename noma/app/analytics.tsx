import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  Dimensions,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  useWindowDimensions,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function AnalyticsScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();

  return (
    <View style={[styles.container, { width, height }]}>
      <LinearGradient
        colors={["#A7BAEB", "#F6F3F1"]}
        style={[styles.gradient, { height: height * 0.5 }]}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 0.5 }}
      />

      <View
        style={[
          styles.content,
          {
            paddingTop: insets.top + 24,
            paddingBottom: insets.bottom + 24,
            paddingHorizontal: Math.max(width * 0.05, 16),
          },
        ]}
      >
        <Text style={[styles.title, { fontSize: Math.max(24, width * 0.06) }]}>
          Analytics
        </Text>
        <Text
          style={[
            styles.subtitle,
            { fontSize: Math.max(14, width * 0.035), marginTop: 8 },
          ]}
        >
          Placeholder — your scan results will appear here.
        </Text>

        <TouchableOpacity
          style={[styles.backButton, { marginTop: 32 }]}
          onPress={() => router.back()}
          activeOpacity={0.8}
        >
          <Text style={styles.backButtonText}>Back</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F6F3F1",
  },
  gradient: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 0,
  },
  content: {
    flex: 1,
  },
  title: {
    fontFamily: "ClashDisplay-Semibold",
    color: "#000000",
  },
  subtitle: {
    fontFamily: "Satoshi-Medium",
    color: "#333333",
  },
  backButton: {
    alignSelf: "flex-start",
    paddingVertical: 12,
    paddingHorizontal: 24,
    backgroundColor: "#000000",
    borderRadius: 12,
  },
  backButtonText: {
    fontFamily: "Satoshi-Medium",
    color: "#FFFFFF",
    fontSize: 16,
  },
});
