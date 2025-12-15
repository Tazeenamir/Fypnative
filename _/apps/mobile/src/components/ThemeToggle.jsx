import React, { useRef, useEffect } from 'react';
import { TouchableOpacity, Animated } from 'react-native';
import { Sun, Moon } from 'lucide-react-native';
import { useTheme } from '@/utils/theme';

export default function ThemeToggle({ size = 24, style }) {
  const { colors, isDark, toggleTheme } = useTheme();
  const animatedValue = useRef(new Animated.Value(isDark ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: isDark ? 1 : 0,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [isDark, animatedValue]);

  const backgroundColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.primary, colors.card],
  });

  const iconColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [colors.primaryForeground, colors.cardForeground],
  });

  const scale = animatedValue.interpolate({
    inputRange: [0, 0.5, 1],
    outputRange: [1, 0.8, 1],
  });

  return (
    <TouchableOpacity
      onPress={toggleTheme}
      style={[
        {
          width: size + 16,
          height: size + 16,
          borderRadius: (size + 16) / 2,
          alignItems: 'center',
          justifyContent: 'center',
          shadowColor: colors.shadowColor,
          shadowOffset: { width: 0, height: 4 },
          shadowOpacity: 0.15,
          shadowRadius: 8,
          elevation: 8,
        },
        style,
      ]}
    >
      <Animated.View
        style={{
          backgroundColor,
          width: size + 16,
          height: size + 16,
          borderRadius: (size + 16) / 2,
          alignItems: 'center',
          justifyContent: 'center',
          transform: [{ scale }],
        }}
      >
        <Animated.View style={{ opacity: animatedValue }}>
          <Moon size={size} color={colors.cardForeground} />
        </Animated.View>
        <Animated.View 
          style={{ 
            position: 'absolute',
            opacity: animatedValue.interpolate({
              inputRange: [0, 1],
              outputRange: [1, 0],
            }),
          }}
        >
          <Sun size={size} color={colors.primaryForeground} />
        </Animated.View>
      </Animated.View>
    </TouchableOpacity>
  );
}