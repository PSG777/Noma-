import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import {
  Dimensions,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const { width, height } = Dimensions.get("window");
const HORIZONTAL_PADDING = width * 0.05;

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  const handleScanPress = () => {
    router.push("/questions");
  };

  return (
    <View style={styles.container}>
      {/* Gradient Background */}
      <LinearGradient
        colors={["#A7BAEB", "#F6F3F1"]}
        style={styles.gradient}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 0.5 }}
      />

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingTop: insets.top + 20 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        {/* Header with Logo */}
        <View style={styles.header}>
          <Image
            source={require("@/assets/images/logo-icon.png")}
            style={styles.logoIcon}
            contentFit="contain"
          />
          <Text style={styles.logoText}>Noma</Text>
        </View>

        {/* AI Greeting */}
        <View style={styles.greetingSection}>
          <View style={styles.aiIconContainer}>
            {/* Placeholder for aimodelicon.png - using a simple atom-like design */}
            <View style={styles.aiIconPlaceholder}>
              <View style={styles.aiIconCore} />
              <View style={[styles.aiIconOrbit, styles.aiIconOrbit1]} />
              <View style={[styles.aiIconOrbit, styles.aiIconOrbit2]} />
            </View>
          </View>
          <Text style={styles.greetingName}>Hi Emma.</Text>
          <Text style={styles.greetingSummary}>Here's your weekly summary.</Text>
        </View>

        {/* Health Score */}
        <View style={styles.healthScoreSection}>
          <Text style={styles.healthScore}>78</Text>
        </View>

        {/* HRV Card */}
        <View style={styles.hrvCard}>
          <View style={styles.hrvHeader}>
            <Text style={styles.hrvTitle}>Heart Rate Variability</Text>
            <Text style={styles.hrvValue}>82 ms</Text>
          </View>

          {/* Chart Placeholder */}
          <View style={styles.chartPlaceholder}>
            {/* TODO: Implement actual HRV chart visualization here */}
            {/* Suggested libraries: react-native-chart-kit, victory-native, or react-native-svg */}
          </View>

          {/* X-axis labels */}
          <View style={styles.xAxisLabels}>
            <Text style={styles.xAxisLabel}>12am</Text>
            <Text style={styles.xAxisLabel}>4am</Text>
            <Text style={styles.xAxisLabel}>8am</Text>
            <Text style={styles.xAxisLabel}>12pm</Text>
            <Text style={styles.xAxisLabel}>4pm</Text>
            <Text style={styles.xAxisLabel}>8pm</Text>
          </View>
        </View>

        {/* Recent Scans Section */}
        <View style={styles.recentScansSection}>
          <View style={styles.sectionHeader}>
            {/* Analytics icon placeholder - using lines with arrow design */}
            <View style={styles.analyticsIcon}>
              <View style={styles.analyticsLine} />
              <View style={[styles.analyticsLine, styles.analyticsLineMedium]} />
              <View style={[styles.analyticsLine, styles.analyticsLineShort]} />
            </View>
            <Text style={styles.sectionTitle}>Your Recent Scans</Text>
          </View>

          {/* Horizontal scroll view for scan cards */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.scansScrollContent}
          >
            {/* Scan cards will be added here */}
            {/* Placeholder cards for demonstration */}
            <TouchableOpacity style={styles.scanCard} activeOpacity={0.7}>
              <Image
                source={require("@/assets/images/logo-icon.png")}
                style={styles.scanCardIcon}
                contentFit="contain"
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.scanCard} activeOpacity={0.7}>
              <Image
                source={require("@/assets/images/logo-icon.png")}
                style={styles.scanCardIcon}
                contentFit="contain"
              />
            </TouchableOpacity>
          </ScrollView>
        </View>

        {/* Bottom spacing to account for FAB */}
        <View style={{ height: 100 }} />
      </ScrollView>

      {/* FAB - Fixed Position */}
      <TouchableOpacity
        style={[styles.fab, { bottom: insets.bottom + 30 }]}
        onPress={handleScanPress}
        activeOpacity={0.8}
      >
        <Text style={styles.fabIcon}>+</Text>
      </TouchableOpacity>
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
    height: height * 0.5,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: HORIZONTAL_PADDING,
  },

  // Header
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 40,
  },
  logoIcon: {
    width: 34,
    height: 34,
  },
  logoText: {
    fontFamily: "ClashDisplay-Semibold",
    fontSize: 24,
    color: "#000000",
    marginLeft: 8,
  },

  // AI Greeting
  greetingSection: {
    marginBottom: 20,
  },
  aiIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "rgba(167, 186, 235, 0.3)",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 16,
  },
  aiIconPlaceholder: {
    width: 24,
    height: 24,
    justifyContent: "center",
    alignItems: "center",
  },
  aiIconCore: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#5B6B9E",
  },
  aiIconOrbit: {
    position: "absolute",
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 1.5,
    borderColor: "#5B6B9E",
    borderStyle: "dashed",
  },
  aiIconOrbit1: {
    transform: [{ rotate: "45deg" }],
  },
  aiIconOrbit2: {
    transform: [{ rotate: "-45deg" }],
  },
  greetingName: {
    fontFamily: "ClashDisplay-Semibold",
    fontSize: 24,
    color: "#000000",
    marginBottom: 4,
  },
  greetingSummary: {
    fontFamily: "Satoshi-Medium",
    fontSize: 18,
    color: "#000000",
  },

  // Health Score
  healthScoreSection: {
    marginBottom: 30,
  },
  healthScore: {
    fontFamily: "ClashDisplay-Semibold",
    fontSize: 90,
    color: "#000000",
    lineHeight: 100,
  },

  // HRV Card
  hrvCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    marginBottom: 30,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  hrvHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  hrvTitle: {
    fontFamily: "Satoshi-Medium",
    fontSize: 14,
    color: "#000000",
  },
  hrvValue: {
    fontFamily: "Satoshi-Medium",
    fontSize: 16,
    color: "#4A9B9B",
  },
  chartPlaceholder: {
    height: 120,
    backgroundColor: "#F8F9FA",
    borderRadius: 12,
    marginBottom: 12,
  },
  xAxisLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  xAxisLabel: {
    fontFamily: "Satoshi-Medium",
    fontSize: 12,
    color: "#999999",
  },

  // Recent Scans
  recentScansSection: {
    marginBottom: 20,
  },
  sectionHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  analyticsIcon: {
    width: 20,
    height: 16,
    justifyContent: "space-between",
    marginRight: 8,
  },
  analyticsLine: {
    height: 2,
    backgroundColor: "#000000",
    borderRadius: 1,
    width: "100%",
  },
  analyticsLineMedium: {
    width: "75%",
  },
  analyticsLineShort: {
    width: "50%",
  },
  sectionTitle: {
    fontFamily: "Satoshi-Medium",
    fontSize: 16,
    color: "#000000",
  },
  scansScrollContent: {
    gap: 12,
  },
  scanCard: {
    width: (width - HORIZONTAL_PADDING * 2 - 12) / 2,
    height: 120,
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 8,
      },
      android: {
        elevation: 3,
      },
    }),
  },
  scanCardIcon: {
    width: 40,
    height: 40,
  },

  // FAB
  fab: {
    position: "absolute",
    right: 20,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#000000",
    justifyContent: "center",
    alignItems: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.3,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
    }),
  },
  fabIcon: {
    color: "#FFFFFF",
    fontSize: 32,
    fontWeight: "300",
    marginTop: -2,
  },
});
