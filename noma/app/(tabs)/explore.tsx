import { CameraType, CameraView, useCameraPermissions } from "expo-camera";
import { Image } from "expo-image";
import { useState } from "react";
import { Button, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function TabTwoScreen() {
	const [facing, setFacing] = useState<CameraType>("back");
	const [permission, requestPermission] = useCameraPermissions();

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

	return (
		<View style={styles.container}>
			<CameraView style={styles.camera} facing={facing} />
			<View style={styles.crosshair_container}>
				<Image
					style={styles.crosshair}
					source={require("@/assets/svg/crosshair.svg")}
				/>
			</View>
			<View style={styles.buttonContainer}>
				<TouchableOpacity style={styles.button} onPress={toggleCameraFacing}>
					<Text style={styles.text}>Flip Camera</Text>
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
		position: "absolute",
	},
	crosshair: {
		display: "flex",
		color: "#FFFFF",
		width: 20,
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
	button: {
		flex: 1,
		alignItems: "center",
	},
	text: {
		fontSize: 24,
		fontWeight: "bold",
		color: "white",
	},
});
