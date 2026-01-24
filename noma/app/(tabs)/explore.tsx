import { CameraType, CameraView, useCameraPermissions } from "expo-camera";
import { Image } from "expo-image";
import { useRef, useState } from "react";
import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function TabTwoScreen() {
	const [facing, setFacing] = useState<CameraType>("back");
	const [permission, requestPermission] = useCameraPermissions();
	const cameraRef = useRef<CameraView>(null);

	if (!permission) {
		// Camera permissions are still loading.
		return <View />;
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
		const image = await cameraRef.current?.takePictureAsync();
		console.log(image?.uri);
	}

	return (
		<View style={styles.container}>
			<CameraView ref={cameraRef} style={styles.camera} facing={facing} />
			<View style={styles.crosshair_container}>
				<Image
					style={styles.crosshair}
					source={require("@/assets/svg/crosshair.svg")}
				/>
			</View>
			<View style={styles.buttonContainer}>
				<TouchableOpacity style={styles.button_capture} onPress={capture}>
					<Text style={styles.text_capture}>Capture</Text>
				</TouchableOpacity>
				<TouchableOpacity
					style={styles.button_flip}
					onPress={toggleCameraFacing}
				>
					<Text style={styles.text_flip}>Flip Camera</Text>
				</TouchableOpacity>
			</View>
		</View>
	);
}

const styles = StyleSheet.create({
	container: {
		flex: 1,
		justifyContent: "center",
	},
	message: {
		textAlign: "center",
		paddingBottom: 10,
	},
	camera: {
		flex: 1,
	},
	crosshair_container: {
		flex: 1,
		flexDirection: "row",
		justifyContent: "center",
		alignItems: "center",
		position: "absolute",
		top: 0,
		left: 0,
		right: 0,
		bottom: 0,
		objectFit: "fill",
	},
	crosshair: {
		display: "flex",
		color: "#FFFFF",
		width: 100,
		height: 100,
	},
	buttonContainer: {
		position: "absolute",
		bottom: 64,
		flexDirection: "row",
		backgroundColor: "transparent",
		width: "100%",
		paddingHorizontal: 64,
	},
	button_flip: {
		flex: 1,
		alignItems: "center",
	},
	button_capture: {
		flex: 1,
		alignItems: "center",
	},
	text_capture: {
		fontSize: 24,
		fontWeight: "bold",
		color: "#0096FF",
	},
	text_flip: {
		fontSize: 24,
		fontWeight: "bold",
		color: "white",
	},
});
