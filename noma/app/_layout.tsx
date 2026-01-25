import {
	DarkTheme,
	DefaultTheme,
	ThemeProvider,
} from "@react-navigation/native";
import { SplashScreen, Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import "react-native-reanimated";

import { useFonts } from "expo-font";
import { useEffect } from "react";

import { useColorScheme } from "@/hooks/use-color-scheme";
import { QuestionsProvider } from "@/contexts/questions-context";

export const unstable_settings = {
	anchor: "sign-in",
};

export default function RootLayout() {
	const colorScheme = useColorScheme();
	const [loaded, error] = useFonts({
		"Clash Display": require("@/assets/fonts/ClashDisplay-Semibold.otf"),
		"Satoshi Medium": require("@/assets/fonts/Satoshi-Medium.otf"),
	});

	useEffect(() => {
		if (loaded || error) {
			SplashScreen.hideAsync();
		}
	}, [loaded, error]);

	if (!loaded && !error) {
		return null;
	}

	return (
		<QuestionsProvider>
			<ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
				<Stack>
					<Stack.Screen name="intro" options={{ headerShown: false }} />
					<Stack.Screen name="sign-in" options={{ headerShown: false, gestureEnabled: false }} />
					<Stack.Screen name="(tabs)" options={{ headerShown: false }} />
					<Stack.Screen name="questions" options={{ headerShown: false }} />

					<Stack.Screen
						name="modal"
						options={{ presentation: "modal", title: "Modal" }}
					/>
				</Stack>
				<StatusBar style="auto" />
			</ThemeProvider>
		</QuestionsProvider>
	);
}
