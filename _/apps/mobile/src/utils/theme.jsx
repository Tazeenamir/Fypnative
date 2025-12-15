import { useColorScheme } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useState, useEffect, createContext, useContext } from "react";

// Theme Context
const ThemeContext = createContext();

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

// Convert HSL to hex for React Native
const hslToHex = (h, s, l) => {
  l /= 100;
  const a = (s * Math.min(l, 1 - l)) / 100;
  const f = (n) => {
    const k = (n + h / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, "0");
  };
  return `#${f(0)}${f(8)}${f(4)}`;
};

const colors = {
  light: {
    // Light Theme - #c1dbb0 background with #2b6777 for text/buttons
    background: hslToHex(96, 33, 78), // #c1dbb0
    foreground: hslToHex(195, 48, 32), // #2b6777
    card: hslToHex(96, 33, 83),
    cardForeground: hslToHex(195, 48, 32),
    primary: hslToHex(195, 48, 32), // #2b6777
    primaryForeground: hslToHex(96, 33, 78),
    secondary: hslToHex(96, 28, 70),
    secondaryForeground: hslToHex(195, 48, 32),
    muted: hslToHex(96, 25, 75),
    mutedForeground: hslToHex(195, 30, 45),
    accent: hslToHex(96, 30, 75),
    accentForeground: hslToHex(195, 48, 32),
    border: hslToHex(96, 25, 70),
    input: hslToHex(96, 30, 75),

    // Portal specific colors
    portalIndividual: hslToHex(195, 65, 28),
    success: hslToHex(140, 55, 40),
    warning: hslToHex(45, 93, 47),
    destructive: hslToHex(0, 84, 60),

    // Card variations for offset designs
    cardOffset1: hslToHex(96, 35, 85),
    cardOffset2: hslToHex(195, 35, 85),
    cardOffset3: hslToHex(140, 35, 85),

    // Gradients (simplified for React Native)
    gradientStart: hslToHex(96, 33, 78),
    gradientEnd: hslToHex(96, 30, 80),

    // Shadow colors
    shadowColor: hslToHex(195, 48, 32),
  },
  dark: {
    // Dark mode - #c1dbb0 for text/buttons on dark background
    background: hslToHex(195, 48, 12),
    foreground: hslToHex(96, 33, 78), // #c1dbb0
    card: hslToHex(195, 40, 15),
    cardForeground: hslToHex(96, 33, 78),
    primary: hslToHex(96, 33, 78), // #c1dbb0
    primaryForeground: hslToHex(195, 48, 12),
    secondary: hslToHex(195, 35, 25),
    secondaryForeground: hslToHex(96, 33, 78),
    muted: hslToHex(195, 30, 20),
    mutedForeground: hslToHex(96, 28, 70),
    accent: hslToHex(195, 35, 22),
    accentForeground: hslToHex(96, 33, 78),
    border: hslToHex(195, 30, 25),
    input: hslToHex(195, 35, 22),

    // Portal specific colors
    portalIndividual: hslToHex(195, 65, 40),
    success: hslToHex(140, 55, 50),
    warning: hslToHex(45, 93, 57),
    destructive: hslToHex(0, 62, 30),

    // Card variations for offset designs
    cardOffset1: hslToHex(195, 35, 18),
    cardOffset2: hslToHex(96, 35, 18),
    cardOffset3: hslToHex(140, 35, 18),

    // Gradients (simplified for React Native)
    gradientStart: hslToHex(195, 48, 12),
    gradientEnd: hslToHex(195, 40, 15),

    // Shadow colors
    shadowColor: hslToHex(96, 33, 78),
  },
};

export const ThemeProvider = ({ children }) => {
  const systemColorScheme = useColorScheme();
  const [isDark, setIsDark] = useState(systemColorScheme === "dark");
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadThemePreference();
  }, []);

  const loadThemePreference = async () => {
    try {
      const savedTheme = await AsyncStorage.getItem("theme-preference");
      if (savedTheme !== null) {
        setIsDark(savedTheme === "dark");
      }
    } catch (error) {
      console.error("Error loading theme preference:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleTheme = async () => {
    const newTheme = !isDark;
    setIsDark(newTheme);
    try {
      await AsyncStorage.setItem(
        "theme-preference",
        newTheme ? "dark" : "light",
      );
    } catch (error) {
      console.error("Error saving theme preference:", error);
    }
  };

  const theme = {
    colors: colors[isDark ? "dark" : "light"],
    isDark,
    toggleTheme,
    isLoading,
  };

  return (
    <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
  );
};
