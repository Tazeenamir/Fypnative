import React, { useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  Animated, 
  Dimensions 
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { Leaf, ArrowRight } from 'lucide-react-native';
import { useFonts, Inter_400Regular, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '@/utils/theme';
import ThemeToggle from '@/components/ThemeToggle';

const { width, height } = Dimensions.get('window');

export default function AuthWelcome() {
  const insets = useSafeAreaInsets();
  const { colors, isDark } = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;
  const scaleAnim = useRef(new Animated.Value(0.8)).current;

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded) {
      Animated.sequence([
        Animated.parallel([
          Animated.timing(fadeAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(slideAnim, {
            toValue: 0,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
        ]),
      ]).start();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      
      {/* Theme Toggle */}
      <View style={{
        position: 'absolute',
        top: insets.top + 20,
        right: 20,
        zIndex: 10,
      }}>
        <ThemeToggle />
      </View>

      {/* Background Orbs */}
      <View style={{ position: 'absolute', width, height }}>
        <Animated.View
          style={{
            position: 'absolute',
            top: height * 0.1,
            left: width * 0.1,
            width: 200,
            height: 200,
            borderRadius: 100,
            backgroundColor: colors.primary,
            opacity: 0.1,
            transform: [{ scale: scaleAnim }],
          }}
        />
        <Animated.View
          style={{
            position: 'absolute',
            top: height * 0.6,
            right: width * 0.1,
            width: 150,
            height: 150,
            borderRadius: 75,
            backgroundColor: colors.success,
            opacity: 0.1,
            transform: [{ scale: scaleAnim }],
          }}
        />
        <Animated.View
          style={{
            position: 'absolute',
            top: height * 0.3,
            right: width * 0.3,
            width: 100,
            height: 100,
            borderRadius: 50,
            backgroundColor: colors.accent,
            opacity: 0.08,
            transform: [{ scale: scaleAnim }],
          }}
        />
      </View>

      <View style={{
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: insets.top + 80,
        paddingBottom: insets.bottom + 40,
        justifyContent: 'space-between',
      }}>
        {/* Logo and Brand */}
        <Animated.View
          style={{
            alignItems: 'center',
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
        >
          <View style={{
            width: 80,
            height: 80,
            borderRadius: 40,
            backgroundColor: colors.primary,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 24,
            shadowColor: colors.shadowColor,
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.3,
            shadowRadius: 20,
            elevation: 12,
          }}>
            <Leaf size={40} color={colors.primaryForeground} />
          </View>

          <Text style={{
            fontFamily: 'Inter_700Bold',
            fontSize: 36,
            color: colors.foreground,
            marginBottom: 8,
            textAlign: 'center',
          }}>
            Climavert
          </Text>

          <Text style={{
            fontFamily: 'Inter_400Regular',
            fontSize: 16,
            color: colors.mutedForeground,
            textAlign: 'center',
            lineHeight: 24,
            maxWidth: 280,
          }}>
            Transform your carbon footprint into verified credits and contribute to a sustainable future
          </Text>
        </Animated.View>

        {/* Action Buttons */}
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
        >
          <TouchableOpacity
            onPress={() => router.push('/auth/login')}
            style={{
              backgroundColor: colors.primary,
              borderRadius: 16,
              paddingVertical: 18,
              paddingHorizontal: 24,
              marginBottom: 16,
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'center',
              shadowColor: colors.shadowColor,
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.2,
              shadowRadius: 12,
              elevation: 8,
            }}
            activeOpacity={0.9}
          >
            <Text style={{
              fontFamily: 'Inter_600SemiBold',
              fontSize: 16,
              color: colors.primaryForeground,
              marginRight: 8,
            }}>
              Get Started
            </Text>
            <ArrowRight size={20} color={colors.primaryForeground} />
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => router.push('/auth/signup')}
            style={{
              borderRadius: 16,
              paddingVertical: 18,
              paddingHorizontal: 24,
              borderWidth: 2,
              borderColor: colors.border,
              backgroundColor: colors.card,
              alignItems: 'center',
              justifyContent: 'center',
            }}
            activeOpacity={0.9}
          >
            <Text style={{
              fontFamily: 'Inter_600SemiBold',
              fontSize: 16,
              color: colors.cardForeground,
            }}>
              Create Account
            </Text>
          </TouchableOpacity>

          <View style={{
            marginTop: 24,
            alignItems: 'center',
          }}>
            <Text style={{
              fontFamily: 'Inter_400Regular',
              fontSize: 14,
              color: colors.mutedForeground,
              textAlign: 'center',
              lineHeight: 20,
            }}>
              Join the movement towards carbon neutrality
            </Text>
          </View>
        </Animated.View>
      </View>
    </View>
  );
}