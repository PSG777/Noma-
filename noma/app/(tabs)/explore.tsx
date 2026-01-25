import { analyzeWithGemini, type CvResult, type GeminiAnalysisResult } from "@/ai/gemini-analysis";
import { useQuestions } from "@/contexts/questions-context";
import { useHuggingFace } from "@/tools/huggingface";
import { CameraType, CameraView, useCameraPermissions } from "expo-camera";
import { Image } from "expo-image";
import * as ImageManipulator from "expo-image-manipulator";
import { LinearGradient } from "expo-linear-gradient";
import * as MediaLibrary from "expo-media-library";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useRef, useState } from "react";
import {
	ActivityIndicator,
	Button,
	Dimensions,
	Platform,
	StyleSheet,
	Text,
	TouchableOpacity,
	View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useQuestions } from "@/contexts/questions-context";

const { width, height } = Dimensions.get("window");

// Layout constants
const HEADER_WIDTH_PERCENT = 0.35; // 35% of screen width for logo + text
const BOTTOM_SECTION_HEIGHT_PERCENT = 0.3; // 30% of screen height for text + icons
const ICON_SIZE = 96; // Fixed icon size in dp
const CAMERA_BORDER_RADIUS = 40;
const HORIZONTAL_PADDING = width * 0.05;

export default function TabTwoScreen() {
	const [facing, setFacing] = useState<CameraType>("back");
	const [permission, requestPermission] = useCameraPermissions();
	const [permissionResponseLibrary, requestPermissionLibrary] =
		MediaLibrary.usePermissions({ granularPermissions: ["photo"] });
	const cameraRef = useRef<CameraView>(null);
	const { submitImageToModel } = useHuggingFace(
		process.env.EXPO_PUBLIC_HF_TOKEN!,
	);
	const insets = useSafeAreaInsets();
	const router = useRouter();
	const { answers, isQuestionsCompleted } = useQuestions();
	const [isAnalyzing, setIsAnalyzing] = useState(false);
	const [analysisError, setAnalysisError] = useState<string | null>(null);

	// Gate access: redirect to questions flow if not completed
	useFocusEffect(
		useCallback(() => {
			if (!isQuestionsCompleted) {
				router.replace("/questions" as RelativePathString);
			}
		}, [isQuestionsCompleted, router]),
	);

	// Calculate dynamic layout dimensions
	const headerHeight = Math.max(insets.top + 60, 80); // Minimum 80, or safe area + 60
	const bottomSectionHeight = height * BOTTOM_SECTION_HEIGHT_PERCENT;
	const cameraHeight = height - headerHeight - bottomSectionHeight;

	// Calculate header sizing (35% of screen width)
	const headerTotalWidth = width * HEADER_WIDTH_PERCENT;
	const logoSize = headerTotalWidth * 0.35; // Logo takes 35% of header width
	const titleFontSize = headerTotalWidth * 0.18; // Title scales with header width

	// Calculate text size to fit in bottom section (leaving room for icons)
	const textAreaHeight = bottomSectionHeight - ICON_SIZE - 40; // 40 for spacing
	const textFontSize = Math.min(Math.max(textAreaHeight * 0.15, 14), 24); // Between 14-24

	// Don't render camera until questions are completed
	if (!isQuestionsCompleted) {
		return <View style={styles.container} />;
	}

	if (!permission) {
		// Camera permissions are still loading.
		return <View style={styles.container} />;
	}

	if (!permission.granted) {
		// Camera permissions are not granted yet.
		return (
			<View style={styles.container}>
				<Text style={styles.message}>
					We need your permission to show the camera
				</Text>
				<Button onPress={requestPermission} title="grant permission" />
			</View>
		);
	}

	function toggleCameraFacing() {
		setFacing((current) => (current === "back" ? "front" : "back"));
	}

	async function capture() {
		// Prevent multiple captures while analyzing
		if (isAnalyzing) return;

		setIsAnalyzing(true);
		setAnalysisError(null);

		try {
			await requestPermissionLibrary();
			const photo = await cameraRef.current?.takePictureAsync({
				quality: 0.8,
				pictureRef: false,
				base64: false,
			});
			if (photo) {
				const imageAsset = await MediaLibrary.createAssetAsync(photo.uri);
				const manipResult = await ImageManipulator.manipulateAsync(
					imageAsset.uri,
					[
						{
							crop: {
								originX: imageAsset.width / 2,
								originY: imageAsset.height / 2,
								width: (imageAsset.height / 2) * 0.45,
								height: (imageAsset.width / 2) * 0.45,
							},
						},
					],
					{ compress: 1, format: ImageManipulator.SaveFormat.PNG },
				);

				// Step 1: Get image classification from Hugging Face
				const imageResults: CvResult[] = await submitImageToModel(manipResult.uri);

				// Step 2: Combine with questionnaire answers and send to Gemini
				const geminiResult: GeminiAnalysisResult = await analyzeWithGemini({
					imageResults,
					answers,
				});

				// Step 3: Navigate to results screen with the analysis
				// Extract top classification result for the analytics display
				const topResult = imageResults[0];
				router.push({
					pathname: "/results",
					params: {
						cancerType: topResult.label,
						accuracyPercentage: String(Math.round(topResult.score * 100)),
						summary: geminiResult.summary,
						considerations: JSON.stringify(geminiResult.considerations),
						nextSteps: JSON.stringify(geminiResult.nextSteps),
					},
				});
			}
		} catch (error) {
			console.error("Analysis failed:", error);
			setAnalysisError(
				error instanceof Error
					? error.message
					: "Analysis failed. Please try again."
			);
		} finally {
			setIsAnalyzing(false);
		}
	}

	function handleBackPress() {
		// Navigate back to previous screen or home if no history
		if (router.canGoBack()) {
			router.back();
		} else {
			router.push("/(tabs)");
		}
	}

	return (
		<View style={styles.container}>
			{/* Gradient Background */}
			<LinearGradient
				colors={["#A7BAEB", "#F6F3F1"]}
				style={styles.gradientBackground}
				start={{ x: 0, y: 0 }}
				end={{ x: 0, y: 1 }}
			/>

			{/* Header with Logo/Text on left and Back Button on right */}
			<View
				style={[
					styles.header,
					{
						height: headerHeight,
						paddingTop: insets.top + 10,
					},
				]}
			>
				{/* Left side: Logo and Text container */}
				<View style={styles.logoContainer}>
					<Image
						style={[
							styles.logoIcon,
							{
								width: logoSize,
								height: logoSize,
							},
						]}
						source={require("@/assets/images/logo-icon.png")}
						contentFit="contain"
					/>
					<Text
						style={[
							styles.titleText,
							{
								fontSize: titleFontSize,
								maxWidth: headerTotalWidth - logoSize - 8,
							},
						]}
						adjustsFontSizeToFit
						numberOfLines={1}
					>
						Noma
					</Text>
				</View>

				{/* Right side: Back Button aligned at same height */}
				<TouchableOpacity
					style={styles.backButton}
					onPress={handleBackPress}
					activeOpacity={0.7}
				>
					<Image
						style={[
							styles.backButtonIcon,
							{
								width: logoSize * 0.6,
								height: logoSize * 0.6,
							},
						]}
						source={require("@/assets/images/backbutton.png")}
						contentFit="contain"
					/>
				</TouchableOpacity>
			</View>

			{/* Camera View Container - Takes remaining space */}
			<View
				style={[
					styles.cameraContainer,
					{
						height: cameraHeight,
						marginTop: 10,
					},
				]}
			>
				<CameraView ref={cameraRef} style={styles.camera} facing={facing} />
				{/* Crosshair Overlay */}
				<View style={styles.crosshairContainer}>
					<Image
						style={styles.crosshair}
						source={require("@/assets/svg/crosshair.svg")}
						contentFit="contain"
					/>
				</View>
			</View>

			{/* Bottom Section - 30% of screen height */}
			<View
				style={[
					styles.bottomSection,
					{
						height: bottomSectionHeight,
						paddingBottom: Math.max(insets.bottom, 10),
					},
				]}
			>
				{/* Instructional Text - Flexible sizing */}
				<View style={styles.textContainer}>
					{isAnalyzing ? (
						<>
							<ActivityIndicator size="large" color="#A7BAEB" style={styles.loadingIndicator} />
							<Text
								style={[
									styles.instructionText,
									{
										fontSize: textFontSize,
										lineHeight: textFontSize * 1.3,
									},
								]}
							>
								Analyzing your image...{"\n"}This may take a moment.
							</Text>
						</>
					) : analysisError ? (
						<Text
							style={[
								styles.errorText,
								{
									fontSize: textFontSize,
									lineHeight: textFontSize * 1.3,
								},
							]}
							adjustsFontSizeToFit
							numberOfLines={4}
						>
							{analysisError}
						</Text>
					) : (
						<Text
							style={[
								styles.instructionText,
								{
									fontSize: textFontSize,
									lineHeight: textFontSize * 1.3,
								},
							]}
							adjustsFontSizeToFit
							numberOfLines={4}
						>
							Please take a close-up photo of the affected skin area. Ensure good
							lighting and the camera is in focus for the most accurate analysis.
						</Text>
					)}
				</View>

				{/* Button Container - Fixed 96x96 icons */}
				<View style={styles.buttonContainer}>
					<TouchableOpacity
						style={[styles.buttonWrapper, isAnalyzing && styles.buttonDisabled]}
						onPress={toggleCameraFacing}
						activeOpacity={0.7}
						disabled={isAnalyzing}
					>
						<Image
							style={[styles.buttonIcon, isAnalyzing && styles.iconDisabled]}
							source={require("@/assets/images/camera-flip.png")}
							contentFit="contain"
						/>
					</TouchableOpacity>
					<TouchableOpacity
						style={[styles.buttonWrapper, isAnalyzing && styles.buttonDisabled]}
						onPress={capture}
						activeOpacity={0.7}
						disabled={isAnalyzing}
					>
						<Image
							style={[styles.buttonIcon, isAnalyzing && styles.iconDisabled]}
							source={require("@/assets/images/camera-shutter.png")}
							contentFit="contain"
						/>
					</TouchableOpacity>
				</View>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		backgroundColor: "#F6F3F1",
	},
	gradientBackground: {
		position: "absolute",
		left: 0,
		right: 0,
		top: 0,
		height: height * 0.5,
	},
	header: {
		flexDirection: "row",
		alignItems: "center",
		justifyContent: "space-between",
		paddingHorizontal: HORIZONTAL_PADDING,
		zIndex: 10,
	},
	logoContainer: {
		flexDirection: "row",
		alignItems: "center",
		maxWidth: width * HEADER_WIDTH_PERCENT,
	},
	logoIcon: {
		// Size set dynamically
		aspectRatio: 1,
	},
	titleText: {
		fontFamily: "Clash Display",
		color: "#000000",
		marginLeft: 8,
		flexShrink: 1,
	},
	backButton: {
		justifyContent: "center",
		alignItems: "center",
	},
	backButtonIcon: {
		aspectRatio: 1,
	},
	cameraContainer: {
		marginHorizontal: HORIZONTAL_PADDING,
		borderRadius: CAMERA_BORDER_RADIUS,
		overflow: "hidden",
		backgroundColor: "#FFFFFF",
		...Platform.select({
			ios: {
				shadowColor: "#000",
				shadowOffset: { width: 0, height: 4 },
				shadowOpacity: 0.1,
				shadowRadius: 8,
			},
			android: {
				elevation: 4,
			},
		}),
	},
	camera: {
		flex: 1,
	},
	crosshairContainer: {
		position: "absolute",
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
		justifyContent: "center",
		alignItems: "center",
		pointerEvents: "none",
	},
	crosshair: {
		width: Math.min(width * 0.4, 200),
		height: Math.min(width * 0.4, 200),
	},
	bottomSection: {
		justifyContent: "space-between",
		paddingHorizontal: HORIZONTAL_PADDING,
		paddingTop: 15,
	},
	textContainer: {
		flex: 1,
		justifyContent: "center",
		paddingHorizontal: 10,
	},
	instructionText: {
		fontFamily: "Satoshi Medium",
		color: "#000000",
		textAlign: "center",
	},
	buttonContainer: {
		flexDirection: "row",
		justifyContent: "space-around",
		alignItems: "center",
		paddingHorizontal: width * 0.1,
		paddingBottom: 10,
	},
	buttonWrapper: {
		width: ICON_SIZE,
		height: ICON_SIZE,
		justifyContent: "center",
		alignItems: "center",
	},
	buttonIcon: {
		width: ICON_SIZE,
		height: ICON_SIZE,
	},
	message: {
		fontFamily: "Satoshi Medium",
		fontSize: 18,
		textAlign: "center",
		paddingBottom: 10,
		color: "#000000",
	},
	loadingIndicator: {
		marginBottom: 12,
	},
	errorText: {
		fontFamily: "Satoshi-Medium",
		color: "#CC4444",
		textAlign: "center",
	},
	buttonDisabled: {
		opacity: 0.5,
	},
	iconDisabled: {
		opacity: 0.5,
	},
});
