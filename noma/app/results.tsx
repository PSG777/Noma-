/**
 * Results Screen
 *
 * Displays AI analysis results with an animated circular progress indicator.
 * This screen emphasizes that the analysis is NOT a medical diagnosis.
 */

import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState as useReactState } from "react";
import {
	Dimensions,
	Platform,
	ScrollView,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import Animated, {
	Easing,
	runOnJS,
	useAnimatedProps,
	useAnimatedReaction,
	useAnimatedStyle,
	useSharedValue,
	withDelay,
	withRepeat,
	withSequence,
	withTiming,
} from "react-native-reanimated";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Circle, Defs, Stop, LinearGradient as SvgGradient } from "react-native-svg";

const { width, height } = Dimensions.get("window");
const HORIZONTAL_PADDING = width * 0.05;

// Circle dimensions
const CIRCLE_SIZE = width * 0.55;
const STROKE_WIDTH = 14;
const RADIUS = (CIRCLE_SIZE - STROKE_WIDTH) / 2;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

// Inner gradient size - larger than circle so edges fade beyond the ring
const INNER_GRADIENT_SIZE = CIRCLE_SIZE + 40;

// Create animated circle component
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

// Gradient color definitions
const GRADIENT_COLORS = {
	blue: ["#A7BAEB", "#E8F4F8"] as [string, string],
	yellow: ["#F5D547", "#FFF9E6"] as [string, string],
	red: ["#E57373", "#FFEBEE"] as [string, string],
};

type GradientColorType = "blue" | "yellow" | "red";

/**
 * Determines the gradient color based on cancer type and accuracy
 */
function getGradientColor(cancerType: string, accuracy: number): GradientColorType {
	const lowerType = cancerType.toLowerCase();

	// Red conditions - serious types
	if (
		lowerType === "melanoma" ||
		lowerType === "basal cell carcinoma" ||
		lowerType === "basal_cell_carcinoma"
	) {
		return "red";
	}

	// Yellow conditions - precancerous or vascular
	if (lowerType === "actinic keratoses" || lowerType === "vascular lesions") {
		if (accuracy < 60) {
			return "blue";
		}
		return "yellow";
	}

	// For other types with low accuracy
	if (accuracy < 60) {
		return "yellow";
	}

	// Default
	return "blue";
}

// Default results for testing
const defaultResults = {
	accuracyPercentage: 79,
	cancerType: "Melanoma",
	summary:
		"The image analysis suggests patterns that may be consistent with certain skin conditions. This automated assessment is based on visual pattern recognition and should be verified by a healthcare professional. The analysis considers factors such as color variation, border characteristics, and overall appearance.",
	considerations: [
		"Image quality and lighting can affect automated analysis",
		"Many skin patterns can appear similar to the untrained eye",
		"Automated results are not a substitute for professional medical judgment",
	],
	nextSteps: [
		"Schedule an appointment with a dermatologist for a professional evaluation",
		"Monitor the area for changes in color, size, or texture",
	],
	trainingDataCount: 50075,
};

export default function ResultsScreen() {
	const router = useRouter();
	const insets = useSafeAreaInsets();
	const params = useLocalSearchParams<{
		cancerType: string;
		accuracyPercentage: string;
		summary: string;
		considerations: string;
		nextSteps: string;
	}>();

	// Parse params with fallbacks to default values
	const cancerType = params.cancerType || defaultResults.cancerType;
	const accuracyPercentage = params.accuracyPercentage
		? parseInt(params.accuracyPercentage, 10)
		: defaultResults.accuracyPercentage;
	const summary = params.summary || defaultResults.summary;
	const considerations: string[] = params.considerations
		? JSON.parse(params.considerations)
		: defaultResults.considerations;
	const nextSteps: string[] = params.nextSteps
		? JSON.parse(params.nextSteps)
		: defaultResults.nextSteps;

	// Determine the final gradient color based on cancer type and accuracy
	const finalGradientColor = getGradientColor(cancerType, accuracyPercentage);

	// Animation shared values
	const animatedPercentage = useSharedValue(0);
	const strokeProgress = useSharedValue(0);
	const [displayPercentage, setDisplayPercentage] = useReactState(0);

	// Gradient pulse animation values
	// 0 = blue, 1 = final color (could be blue, yellow, or red)
	const gradientPhase = useSharedValue(0);
	const pulseOpacity = useSharedValue(0);

	// Track if first pulse (always blue) is complete
	const [showFinalColor, setShowFinalColor] = useReactState(false);

	// Update display percentage from animated value
	useAnimatedReaction(
		() => Math.round(animatedPercentage.value),
		(currentValue) => {
			runOnJS(setDisplayPercentage)(currentValue);
		},
		[animatedPercentage]
	);

	// Start animations on mount
	useEffect(() => {
		// Animate percentage counter from 0 to target
		animatedPercentage.value = withTiming(accuracyPercentage, {
			duration: 2000,
			easing: Easing.out(Easing.cubic),
		});

		// Animate stroke progress synced with percentage
		strokeProgress.value = withTiming(accuracyPercentage / 100, {
			duration: 2000,
			easing: Easing.out(Easing.cubic),
		});

		// Gradient pulse animation sequence:
		// Initial delay: 1 second
		// Fade in: 1 second
		// Hold: 1.5 seconds
		// Fade out: 1 second
		// Pause: 0.5 seconds
		// Total cycle: 4 seconds

		// First pulse (always blue) - starts after 1 second delay
		pulseOpacity.value = withDelay(
			1000,
			withSequence(
				// First fade in (blue)
				withTiming(1, { duration: 1000, easing: Easing.out(Easing.ease) }),
				// Hold
				withTiming(1, { duration: 1500 }),
				// Fade out
				withTiming(0, { duration: 1000, easing: Easing.in(Easing.ease) }),
				// Pause, then switch to final color and repeat
				withTiming(0, { duration: 500 })
			)
		);

		// After first pulse completes (1000 + 1000 + 1500 + 1000 + 500 = 5000ms), switch to final color
		const switchToFinalColorTimeout = setTimeout(() => {
			setShowFinalColor(true);
			// Start repeating animation with final color
			pulseOpacity.value = withRepeat(
				withSequence(
					// Fade in
					withTiming(1, { duration: 1000, easing: Easing.out(Easing.ease) }),
					// Hold
					withTiming(1, { duration: 1500 }),
					// Fade out
					withTiming(0, { duration: 1000, easing: Easing.in(Easing.ease) }),
					// Pause
					withTiming(0, { duration: 500 })
				),
				-1, // Repeat indefinitely
				false // Don't reverse
			);
		}, 5000);

		return () => {
			clearTimeout(switchToFinalColorTimeout);
		};
	}, [accuracyPercentage]);

	// Animated props for the progress circle
	const animatedCircleProps = useAnimatedProps(() => {
		const strokeDashoffset = CIRCUMFERENCE * (1 - strokeProgress.value);
		return {
			strokeDashoffset,
		};
	});

	// Animated style for pulse opacity
	const animatedPulseStyle = useAnimatedStyle(() => {
		return {
			opacity: pulseOpacity.value,
		};
	});

	function handleDone() {
		router.replace("/(tabs)");
	}

	// Combine summary with considerations and next steps for the card
	const fullSummaryText = [
		summary,
		"",
		"Things to Consider:",
		...considerations.map((c) => `• ${c}`),
		"",
		"Suggested Next Steps:",
		...nextSteps.map((s, i) => `${i + 1}. ${s}`),
	].join("\n");

	// Get current gradient colors
	const currentGradientColors = showFinalColor
		? GRADIENT_COLORS[finalGradientColor]
		: GRADIENT_COLORS.blue;

	return (
		<View style={styles.container}>
			{/* Header */}
			<View style={[styles.header, { paddingTop: insets.top + 12 }]}>
				{/* Left: Logo and Title */}
				<View style={styles.logoContainer}>
					<Image
						style={styles.logoIcon}
						source={require("@/assets/images/logo-icon.png")}
						contentFit="contain"
					/>
					<Text style={styles.logoText}>Noma</Text>
				</View>

				{/* Right: Checkmark button */}
				<TouchableOpacity
					style={styles.checkButton}
					onPress={handleDone}
					activeOpacity={0.7}
				>
					<Text style={styles.checkIcon}>✓</Text>
				</TouchableOpacity>
			</View>

			{/* Main Content Area */}
			<View style={styles.mainContent}>
				{/* Circular Progress Indicator */}
				<View style={styles.circleContainer}>
					{/* Inner gradient pulse - larger than circle so edges fade beyond ring */}
					<Animated.View style={[styles.innerGradientContainer, animatedPulseStyle]}>
						<LinearGradient
							colors={currentGradientColors}
							style={styles.innerGradient}
							start={{ x: 0.5, y: 0 }}
							end={{ x: 0.5, y: 1 }}
						/>
					</Animated.View>

					{/* SVG Circle */}
					<Svg width={CIRCLE_SIZE} height={CIRCLE_SIZE} style={styles.svgCircle}>
						<Defs>
							<SvgGradient id="ringGradient" x1="0%" y1="0%" x2="100%" y2="0%">
								<Stop offset="0%" stopColor="#212121" />
								<Stop offset="100%" stopColor="#212121" />
							</SvgGradient>
						</Defs>

						{/* Background circle (track) */}
						<Circle
							cx={CIRCLE_SIZE / 2}
							cy={CIRCLE_SIZE / 2}
							r={RADIUS}
							stroke="#E5E5E5"
							strokeWidth={STROKE_WIDTH}
							fill="transparent"
						/>

						{/* Animated progress circle */}
						<AnimatedCircle
							cx={CIRCLE_SIZE / 2}
							cy={CIRCLE_SIZE / 2}
							r={RADIUS}
							stroke="#212121"
							strokeWidth={STROKE_WIDTH}
							fill="transparent"
							strokeDasharray={CIRCUMFERENCE}
							animatedProps={animatedCircleProps}
							strokeLinecap="round"
							rotation="-90"
							origin={`${CIRCLE_SIZE / 2}, ${CIRCLE_SIZE / 2}`}
						/>
					</Svg>

					{/* Percentage text in center */}
					<View style={styles.percentageContainer}>
						<Text style={styles.percentageText}>{displayPercentage}%</Text>
					</View>
				</View>

				{/* Results Label Text */}
				<Text style={styles.resultsLabel}>
					{cancerType} detected at a {accuracyPercentage}% confidence rate. Please
					consult a healthcare professional for proper evaluation.
				</Text>

				{/* AI Attribution */}
				<View style={styles.aiAttribution}>
					<Image
						style={styles.aiIcon}
						source={require("@/assets/images/aimodelicon.png")}
						contentFit="contain"
					/>
					<Text style={styles.aiText}>Insights powered by gemini</Text>
				</View>

				{/* Summary Card */}
				<View style={styles.cardContainer}>
					<View style={styles.card}>
						<ScrollView
							style={styles.scrollView}
							contentContainerStyle={styles.scrollContent}
							showsVerticalScrollIndicator={true}
						>
							<Text style={styles.summaryText}>{fullSummaryText}</Text>
						</ScrollView>
					</View>
				</View>
			</View>

			{/* Footer Disclaimer */}
			<View style={[styles.footer, { paddingBottom: insets.bottom + 16 }]}>
				<Text style={styles.disclaimerText}>
					Insights are generated by a trained AI model, trained on{" "}
					{defaultResults.trainingDataCount.toLocaleString()} medical instances. This
					is not a medical diagnostic, AI can make mistakes.
				</Text>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#F6F3F1",
	},
	header: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		paddingHorizontal: HORIZONTAL_PADDING,
		paddingBottom: 8,
	},
	logoContainer: {
		flexDirection: "row",
		alignItems: "center",
	},
	logoIcon: {
		width: 32,
		height: 32,
	},
	logoText: {
		fontFamily: "ClashDisplay-Semibold",
		fontSize: 20,
		color: "#212121",
		marginLeft: 8,
	},
	checkButton: {
		width: 44,
		height: 44,
		borderRadius: 22,
		backgroundColor: "#212121",
		alignItems: "center",
		justifyContent: "center",
	},
	checkIcon: {
		color: "#FFFFFF",
		fontSize: 20,
		fontWeight: "bold",
	},
	mainContent: {
		flex: 1,
		alignItems: "center",
		paddingHorizontal: HORIZONTAL_PADDING,
	},
	circleContainer: {
		width: CIRCLE_SIZE,
		height: CIRCLE_SIZE,
		alignItems: "center",
		justifyContent: "center",
		marginTop: 16,
	},
	innerGradientContainer: {
		position: "absolute",
		// Make gradient larger than circle so edges fade beyond the ring
		width: INNER_GRADIENT_SIZE,
		height: INNER_GRADIENT_SIZE,
		borderRadius: INNER_GRADIENT_SIZE / 2,
		overflow: "hidden",
	},
	innerGradient: {
		flex: 1,
	},
	svgCircle: {
		position: "absolute",
	},
	percentageContainer: {
		position: "absolute",
		alignItems: "center",
		justifyContent: "center",
	},
	percentageText: {
		fontFamily: "ClashDisplay-Semibold",
		fontSize: 48,
		color: "#212121",
	},
	resultsLabel: {
		fontFamily: "Satoshi-Medium",
		fontSize: 16,
		color: "#212121",
		textAlign: "center",
		marginTop: 20,
		marginBottom: 12,
		paddingHorizontal: 16,
		lineHeight: 24,
	},
	aiAttribution: {
		flexDirection: "row",
		alignItems: "center",
		marginBottom: 20,
	},
	aiIcon: {
		width: 16,
		height: 16,
		marginRight: 6,
	},
	aiText: {
		fontFamily: "Satoshi-Medium",
		fontSize: 12,
		color: "#888888",
	},
	cardContainer: {
		flex: 1,
		width: "100%",
		maxHeight: height * 0.28,
	},
	card: {
		flex: 1,
		backgroundColor: "#FFFFFF",
		borderRadius: 20,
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
	scrollView: {
		flex: 1,
	},
	scrollContent: {
		padding: 16,
	},
	summaryText: {
		fontFamily: "Satoshi-Medium",
		fontSize: 14,
		color: "#333333",
		lineHeight: 22,
	},
	footer: {
		paddingHorizontal: HORIZONTAL_PADDING + 8,
		paddingTop: 12,
	},
	disclaimerText: {
		fontFamily: "Satoshi-Medium",
		fontSize: 11,
		color: "#999999",
		textAlign: "center",
		lineHeight: 16,
	},
});
