import { Platform, StyleSheet, Text, View } from "react-native";

interface HRVChartCardProps {
  title?: string;
  value?: string;
  valueColor?: string;
}

export function HRVChartCard({
  title = "Heart Rate Variability",
  value = "82 ms",
  valueColor = "#4A9B9B",
}: HRVChartCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <Text style={[styles.value, { color: valueColor }]}>{value}</Text>
      </View>

      {/* Chart Placeholder */}
      <View style={styles.chartPlaceholder}>
        {/* TODO: Implement actual HRV chart visualization here */}
        {/* Suggested libraries: react-native-chart-kit, victory-native, or react-native-svg */}
        {/*
          Example integration with react-native-chart-kit:

          import { LineChart } from "react-native-chart-kit";

          <LineChart
            data={{
              labels: ["12am", "4am", "8am", "12pm", "4pm", "8pm"],
              datasets: [{ data: [65, 72, 78, 82, 75, 80] }]
            }}
            width={chartWidth}
            height={120}
            chartConfig={{
              backgroundColor: "#FFFFFF",
              backgroundGradientFrom: "#FFFFFF",
              backgroundGradientTo: "#FFFFFF",
              decimalPlaces: 0,
              color: (opacity = 1) => `rgba(74, 155, 155, ${opacity})`,
            }}
            bezier
            withDots={false}
          />
        */}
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
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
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
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  title: {
    fontFamily: "Satoshi-Medium",
    fontSize: 14,
    color: "#000000",
  },
  value: {
    fontFamily: "Satoshi-Medium",
    fontSize: 16,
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
});
