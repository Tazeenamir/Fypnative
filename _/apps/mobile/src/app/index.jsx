import React, { useEffect, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  Dimensions,
} from "react-native";
import { StatusBar } from "expo-status-bar";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { Leaf, ArrowRight } from "lucide-react-native";
import { useTheme } from "@/utils/theme";
import ThemeToggle from "@/components/ThemeToggle";

const { width, height } = Dimensions.get("window");

export default function WelcomeScreen() {
  const { colors, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();

  // Floating orb animations
  const orb1 = useRef(new Animated.Value(0)).current;
  const orb2 = useRef(new Animated.Value(0)).current;
  const orb3 = useRef(new Animated.Value(0)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    // Start floating orb animations
    const createFloatingAnimation = (animValue) => {
      return Animated.loop(
        Animated.sequence([
          Animated.timing(animValue, {
            toValue: 1,
            duration: 3000,
            useNativeDriver: true,
          }),
          Animated.timing(animValue, {
            toValue: 0,
            duration: 3000,
            useNativeDriver: true,
          }),
        ]),
      );
    };

    createFloatingAnimation(orb1).start();
    setTimeout(() => createFloatingAnimation(orb2).start(), 1000);
    setTimeout(() => createFloatingAnimation(orb3).start(), 2000);

    // Fade in content
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 1000,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 1000,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const orb1Transform = orb1.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 30],
  });

  const orb2Transform = orb2.interpolate({
    inputRange: [0, 1],
    outputRange: [0, -25],
  });

  const orb3Transform = orb3.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 20],
  });

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        paddingTop: insets.top,
      }}
    >
      <StatusBar style={isDark ? "light" : "dark"} />

      {/* Floating Orbs */}
      <Animated.View
        style={{
          position: "absolute",
          top: height * 0.2,
          left: width * 0.1,
          width: 100,
          height: 100,
          borderRadius: 50,
          backgroundColor: colors.primary + "20",
          transform: [{ translateY: orb1Transform }],
        }}
      />
      <Animated.View
        style={{
          position: "absolute",
          top: height * 0.4,
          right: width * 0.15,
          width: 80,
          height: 80,
          borderRadius: 40,
          backgroundColor: colors.accent + "30",
          transform: [{ translateY: orb2Transform }],
        }}
      />
      <Animated.View
        style={{
          position: "absolute",
          top: height * 0.6,
          left: width * 0.2,
          width: 60,
          height: 60,
          borderRadius: 30,
          backgroundColor: colors.secondary + "25",
          transform: [{ translateY: orb3Transform }],
        }}
      />

      {/* Theme Toggle */}
      <View
        style={{
          position: "absolute",
          top: insets.top + 20,
          right: 20,
          zIndex: 10,
        }}
      >
        <ThemeToggle size={24} />
      </View>

      {/* Main Content */}
      <Animated.View
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
          paddingHorizontal: 40,
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        }}
      >
        {/* Logo */}
        <View
          style={{
            width: 120,
            height: 120,
            borderRadius: 60,
            backgroundColor: colors.primary,
            justifyContent: "center",
            alignItems: "center",
            marginBottom: 40,
            shadowColor: colors.shadowColor,
            shadowOffset: { width: 0, height: 10 },
            shadowOpacity: 0.3,
            shadowRadius: 20,
            elevation: 15,
          }}
        >
          <Leaf size={60} color={colors.primaryForeground} />
        </View>

        {/* App Name */}
        <Text
          style={{
            fontSize: 42,
            fontWeight: "bold",
            color: colors.foreground,
            marginBottom: 16,
            textAlign: "center",
          }}
        >
          Climavert
        </Text>

        {/* Tagline */}
        <Text
          style={{
            fontSize: 18,
            color: colors.mutedForeground,
            textAlign: "center",
            marginBottom: 60,
            lineHeight: 26,
          }}
        >
          Transform your carbon footprint into{"\n"}climate action
        </Text>

        {/* Get Started Button */}
        <TouchableOpacity
          onPress={() => router.push("/auth")}
          style={{
            backgroundColor: colors.primary,
            paddingHorizontal: 40,
            paddingVertical: 16,
            borderRadius: 30,
            flexDirection: "row",
            alignItems: "center",
            shadowColor: colors.shadowColor,
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.25,
            shadowRadius: 15,
            elevation: 10,
          }}
        >
          <Text
            style={{
              color: colors.primaryForeground,
              fontSize: 18,
              fontWeight: "600",
              marginRight: 12,
            }}
          >
            Get Started
          </Text>
          <ArrowRight size={20} color={colors.primaryForeground} />
        </TouchableOpacity>
      </Animated.View>

      {/* Bottom Decoration */}
      <View
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: 100,
          backgroundColor: colors.card + "40",
          borderTopLeftRadius: 30,
          borderTopRightRadius: 30,
        }}
      />
    </View>
  );
}
