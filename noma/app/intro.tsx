import { Image } from "expo-image";
import { useRouter } from 'expo-router';
import { Dimensions, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Get screen dimensions for responsive layout
const { width, height } = Dimensions.get('window');

// Responsive layout constants - everything is percentage-based
const TOP_SECTION_HEIGHT_PERCENT = 0.485; // ~48.5% for image section
const BOTTOM_SECTION_HEIGHT_PERCENT = 0.434; // ~43.4% for dark section
const BORDER_RADIUS_PERCENT = 0.332; // ~33.2% of screen width for rounded corner

export default function IntroScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  // Dynamic calculations based on screen dimensions
  const topSectionHeight = height * TOP_SECTION_HEIGHT_PERCENT;
  const bottomSectionHeight = height * BOTTOM_SECTION_HEIGHT_PERCENT;
  const borderRadius = width * BORDER_RADIUS_PERCENT;
  
  // Dynamic font sizes - scale with screen width
  const logoIconSize = width * 0.117; // ~11.7% of screen width
  const titleFontSize = width * 0.08; // ~8% of screen width
  const subtitleFontSize = width * 0.04; // ~4% of screen width
  const buttonFontSize = width * 0.04; // ~4% of screen width
  
  // Dynamic spacing
  const logoTopOffset = height * 0.047; // Distance from top of dark section
  const titleTopOffset = height * 0.128; // Distance from top of dark section to title
  const subtitleTopOffset = height * 0.166; // Distance from top of dark section to subtitle
  const buttonTopOffset = height * 0.327; // Distance from top of dark section to button
  
  // Button dimensions - scale with screen
  const buttonWidth = width * 0.354; // ~35.4% of screen width
  const buttonHeight = height * 0.033; // ~3.3% of screen height
  const buttonBorderRadius = height * 0.024; // ~2.4% of screen height

  const handleSignIn = () => {
    // Navigate to the main tabs
    router.push('/(tabs)');
  };

  return (
    <View style={styles.container}>
      {/* Top Section - Light background with image */}
      <View style={[styles.topSection, { 
        height: topSectionHeight,
        paddingTop: Math.max(insets.top, 20), 
      }]}>
        <View style={styles.imageContainer}>
          <Image
            style={styles.illustrationImage}
            source={require("@/assets/images/nomagradient.png")}
            contentFit="contain"
          />
        </View>
      </View>

      {/* Bottom Section - Dark background with rounded top-left corner */}
      <View style={[styles.bottomSection, { 
        height: bottomSectionHeight,
        borderTopLeftRadius: borderRadius,
        paddingBottom: Math.max(insets.bottom, 20),
      }]}>
        {/* Logo Icon */}
        <View style={[styles.logoContainer, { top: logoTopOffset }]}>
          <View style={[styles.logoIconWrapper, { 
            width: logoIconSize, 
            height: logoIconSize,
            borderRadius: logoIconSize / 2,
          }]}>
            <Image
              style={[styles.logoIcon, { 
                width: logoIconSize * 0.6, 
                height: logoIconSize * 0.6,
              }]}
              source={require("@/assets/images/logo-icon.png")}
              contentFit="contain"
            />
          </View>
        </View>

        {/* Title */}
        <View style={[styles.titleContainer, { top: titleTopOffset }]}>
          <Text 
            style={[styles.titleText, { fontSize: titleFontSize }]}
            adjustsFontSizeToFit
            numberOfLines={1}
          >
            Noma
          </Text>
        </View>

        {/* Subtitle */}
        <View style={[styles.subtitleContainer, { top: subtitleTopOffset }]}>
          <Text 
            style={[styles.subtitleText, { fontSize: subtitleFontSize }]}
            adjustsFontSizeToFit
            numberOfLines={1}
          >
            A skin cancer detection app.
          </Text>
        </View>

        {/* Sign In Button */}
        <View style={[styles.buttonContainer, { top: buttonTopOffset }]}>
          <TouchableOpacity
            style={[styles.signInButton, {
              width: buttonWidth,
              height: buttonHeight,
              borderRadius: buttonBorderRadius,
            }]}
            onPress={handleSignIn}
            activeOpacity={0.8}
          >
            <Text 
              style={[styles.buttonText, { fontSize: buttonFontSize }]}
              adjustsFontSizeToFit
              numberOfLines={1}
            >
              Sign In
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F6F3F1',
  },
  topSection: {
    width: '100%',
    backgroundColor: '#F6F3F1',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageContainer: {
    flex: 1,
    width: '100%',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: width * 0.05,
  },
  illustrationImage: {
    width: '100%',
    height: '100%',
    maxWidth: width * 0.9,
    maxHeight: height * 0.4,
  },
  bottomSection: {
    width: '100%',
    backgroundColor: '#212121',
    position: 'relative',
  },
  logoContainer: {
    position: 'absolute',
    left: width * 0.127, // ~12.7% from left
    alignItems: 'center',
  },
  logoIconWrapper: {
    backgroundColor: '#F6F3F1',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  logoIcon: {
    // Size set dynamically
  },
  titleContainer: {
    position: 'absolute',
    left: width * 0.259, // ~25.9% from left
    width: width * 0.248, // ~24.8% of screen width
  },
  titleText: {
    fontFamily: 'ClashDisplay-Semibold',
    color: '#F6F3F1',
    textAlign: 'left',
  },
  subtitleContainer: {
    position: 'absolute',
    left: width * 0.127, // ~12.7% from left
    width: width * 0.614, // ~61.4% of screen width
  },
  subtitleText: {
    fontFamily: 'Satoshi-Medium',
    color: '#F6F3F1',
    textAlign: 'left',
  },
  buttonContainer: {
    position: 'absolute',
    width: '100%',
    alignItems: 'center',
  },
  signInButton: {
    backgroundColor: '#F6F3F1',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  buttonText: {
    fontFamily: 'Satoshi-Medium',
    color: '#000000',
    textAlign: 'center',
  },
});

