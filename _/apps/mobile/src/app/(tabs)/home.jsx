import React, { useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  ScrollView,
  Animated,
  Dimensions
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { 
  Leaf, 
  Plus, 
  TreePine, 
  Zap, 
  TrendingUp,
  ArrowRight
} from 'lucide-react-native';
import { useFonts, Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { useTheme } from '@/utils/theme';
import ThemeToggle from '@/components/ThemeToggle';

const { width } = Dimensions.get('window');

export default function HomeScreen() {
  const insets = useSafeAreaInsets();
  const { colors, isDark } = useTheme();
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const scaleAnim = useRef(new Animated.Value(0.95)).current;

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });

  useEffect(() => {
    if (fontsLoaded) {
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
      ]).start();
    }
  }, [fontsLoaded]);

  if (!fontsLoaded) {
    return null;
  }

  return (
    <View style={{ flex: 1, backgroundColor: colors.background }}>
      {/* Header */}
      <View style={{
        paddingTop: insets.top + 20,
        paddingHorizontal: 24,
        paddingBottom: 20,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <View style={{ flex: 1 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 4 }}>
            <Leaf size={20} color={colors.primary} style={{ marginRight: 8 }} />
            <Text style={{
              fontFamily: 'Inter_700Bold',
              fontSize: 18,
              color: colors.foreground,
            }}>
              Climavert
            </Text>
          </View>
          <Text style={{
            fontFamily: 'Inter_400Regular',
            fontSize: 14,
            color: colors.mutedForeground,
          }}>
            Welcome back, Tazeen 
          </Text>
        </View>
        
        <ThemeToggle />
      </View>

      <ScrollView 
        style={{ flex: 1 }}
        contentContainerStyle={{ 
          paddingBottom: insets.bottom + 100,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Section */}
        <Animated.View
          style={{
            marginHorizontal: 24,
            marginBottom: 32,
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
          }}
        >
          <View style={{
            backgroundColor: colors.card,
            borderRadius: 20,
            padding: 24,
            shadowColor: colors.shadowColor,
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.1,
            shadowRadius: 20,
            elevation: 8,
          }}>
            {/* Background Pattern */}
            <View style={{ position: 'absolute', top: 0, right: 0, width: 100, height: 100 }}>
              <View style={{
                position: 'absolute',
                top: 20,
                right: 20,
                width: 60,
                height: 60,
                borderRadius: 30,
                backgroundColor: colors.primary,
                opacity: 0.1,
              }} />
              <View style={{
                position: 'absolute',
                top: 40,
                right: 40,
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: colors.success,
                opacity: 0.08,
              }} />
            </View>

            <View style={{ marginBottom: 20 }}>
              <Text style={{
                fontFamily: 'Inter_600SemiBold',
                fontSize: 28,
                color: colors.cardForeground,
                marginBottom: 8,
                lineHeight: 34,
              }}>
                Your Carbon{'\n'}Impact
              </Text>
              <Text style={{
                fontFamily: 'Inter_400Regular',
                fontSize: 16,
                color: colors.mutedForeground,
                lineHeight: 22,
              }}>
                Making a difference, one credit at a time
              </Text>
            </View>

            {/* Stats */}
            <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <View style={{ alignItems: 'center' }}>
                <Text style={{
                  fontFamily: 'Inter_700Bold',
                  fontSize: 24,
                  color: colors.primary,
                  marginBottom: 4,
                }}>
                  12.5
                </Text>
                <Text style={{
                  fontFamily: 'Inter_500Medium',
                  fontSize: 12,
                  color: colors.mutedForeground,
                  textAlign: 'center',
                }}>
                  Tons CO₂{'\n'}Offset
                </Text>
              </View>
              
              <View style={{ alignItems: 'center' }}>
                <Text style={{
                  fontFamily: 'Inter_700Bold',
                  fontSize: 24,
                  color: colors.success,
                  marginBottom: 4,
                }}>
                  8
                </Text>
                <Text style={{
                  fontFamily: 'Inter_500Medium',
                  fontSize: 12,
                  color: colors.mutedForeground,
                  textAlign: 'center',
                }}>
                  Projects{'\n'}Completed
                </Text>
              </View>
              
              <View style={{ alignItems: 'center' }}>
                <Text style={{
                  fontFamily: 'Inter_700Bold',
                  fontSize: 24,
                  color: colors.warning,
                  marginBottom: 4,
                }}>
                  $342
                </Text>
                <Text style={{
                  fontFamily: 'Inter_500Medium',
                  fontSize: 12,
                  color: colors.mutedForeground,
                  textAlign: 'center',
                }}>
                  Credits{'\n'}Earned
                </Text>
              </View>
            </View>
          </View>
        </Animated.View>

        {/* Action Cards */}
        <View style={{ paddingHorizontal: 24 }}>
          {/* Project Registration Card */}
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
              marginBottom: 20,
              marginLeft: -12, // Offset left
            }}
          >
            <TouchableOpacity
              onPress={() => router.push('/(tabs)/upload/project')}
              style={{
                backgroundColor: colors.cardOffset1,
                borderRadius: 16,
                padding: 20,
                shadowColor: colors.shadowColor,
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.1,
                shadowRadius: 12,
                elevation: 6,
                borderLeftWidth: 4,
                borderLeftColor: colors.primary,
              }}
              activeOpacity={0.9}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <View style={{ flex: 1 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                    <View style={{
                      width: 40,
                      height: 40,
                      borderRadius: 20,
                      backgroundColor: colors.primary,
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: 12,
                    }}>
                      <TreePine size={20} color={colors.primaryForeground} />
                    </View>
                    <Text style={{
                      fontFamily: 'Inter_600SemiBold',
                      fontSize: 18,
                      color: colors.cardForeground,
                    }}>
                      Offset Project
                    </Text>
                  </View>
                  <Text style={{
                    fontFamily: 'Inter_400Regular',
                    fontSize: 14,
                    color: colors.mutedForeground,
                    lineHeight: 20,
                    marginBottom: 12,
                  }}>
                    Register your environmental project and earn carbon credits
                  </Text>
                  <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}>
                    <Text style={{
                      fontFamily: 'Inter_600SemiBold',
                      fontSize: 14,
                      color: colors.primary,
                      marginRight: 4,
                    }}>
                      Start Project
                    </Text>
                    <ArrowRight size={16} color={colors.primary} />
                  </View>
                </View>
                <View style={{
                  width: 60,
                  height: 60,
                  borderRadius: 30,
                  backgroundColor: colors.primary,
                  opacity: 0.1,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Plus size={24} color={colors.primary} />
                </View>
              </View>
            </TouchableOpacity>
          </Animated.View>

          {/* Electricity Bill Card */}
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
              marginRight: -12, // Offset right
            }}
          >
            <TouchableOpacity
              onPress={() => router.push('/(tabs)/upload/bill')}
              style={{
                backgroundColor: colors.cardOffset2,
                borderRadius: 16,
                padding: 20,
                shadowColor: colors.shadowColor,
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.1,
                shadowRadius: 12,
                elevation: 6,
                borderRightWidth: 4,
                borderRightColor: colors.success,
              }}
              activeOpacity={0.9}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <View style={{
                  width: 60,
                  height: 60,
                  borderRadius: 30,
                  backgroundColor: colors.success,
                  opacity: 0.1,
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  <Zap size={24} color={colors.success} />
                </View>
                <View style={{ flex: 1, marginLeft: 16 }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                    <View style={{
                      width: 40,
                      height: 40,
                      borderRadius: 20,
                      backgroundColor: colors.success,
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginRight: 12,
                    }}>
                      <Zap size={20} color={colors.primaryForeground} />
                    </View>
                    <Text style={{
                      fontFamily: 'Inter_600SemiBold',
                      fontSize: 18,
                      color: colors.cardForeground,
                    }}>
                      Electricity Bill
                    </Text>
                  </View>
                  <Text style={{
                    fontFamily: 'Inter_400Regular',
                    fontSize: 14,
                    color: colors.mutedForeground,
                    lineHeight: 20,
                    marginBottom: 12,
                  }}>
                    Upload your bill to track and offset your energy consumption
                  </Text>
                  <View style={{
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}>
                    <Text style={{
                      fontFamily: 'Inter_600SemiBold',
                      fontSize: 14,
                      color: colors.success,
                      marginRight: 4,
                    }}>
                      Upload Bill
                    </Text>
                    <ArrowRight size={16} color={colors.success} />
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          </Animated.View>
        </View>

        {/* Recent Activity Section */}
        <Animated.View
          style={{
            marginTop: 32,
            paddingHorizontal: 24,
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
        >
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 16,
          }}>
            <Text style={{
              fontFamily: 'Inter_600SemiBold',
              fontSize: 20,
              color: colors.foreground,
            }}>
              Recent Activity
            </Text>
            <TouchableOpacity 
              onPress={() => router.push('/(tabs)/marketplace')}
              style={{ flexDirection: 'row', alignItems: 'center' }}
            >
              <Text style={{
                fontFamily: 'Inter_500Medium',
                fontSize: 14,
                color: colors.primary,
                marginRight: 4,
              }}>
                View All
              </Text>
              <ArrowRight size={16} color={colors.primary} />
            </TouchableOpacity>
          </View>

          {/* Activity Items */}
          <View style={{
            backgroundColor: colors.card,
            borderRadius: 12,
            padding: 16,
          }}>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: 12,
              borderBottomWidth: 1,
              borderBottomColor: colors.border,
            }}>
              <View style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                backgroundColor: colors.success,
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 12,
              }}>
                <TrendingUp size={16} color={colors.primaryForeground} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontFamily: 'Inter_500Medium',
                  fontSize: 14,
                  color: colors.cardForeground,
                  marginBottom: 2,
                }}>
                  Solar Panel Project Verified
                </Text>
                <Text style={{
                  fontFamily: 'Inter_400Regular',
                  fontSize: 12,
                  color: colors.mutedForeground,
                }}>
                  Earned 2.5 tons CO₂ credits
                </Text>
              </View>
              <Text style={{
                fontFamily: 'Inter_500Medium',
                fontSize: 12,
                color: colors.mutedForeground,
              }}>
                2 days ago
              </Text>
            </View>

            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              paddingVertical: 12,
            }}>
              <View style={{
                width: 36,
                height: 36,
                borderRadius: 18,
                backgroundColor: colors.primary,
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 12,
              }}>
                <Zap size={16} color={colors.primaryForeground} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontFamily: 'Inter_500Medium',
                  fontSize: 14,
                  color: colors.cardForeground,
                  marginBottom: 2,
                }}>
                  Monthly Bill Processed
                </Text>
                <Text style={{
                  fontFamily: 'Inter_400Regular',
                  fontSize: 12,
                  color: colors.mutedForeground,
                }}>
                  1.2 tons CO₂ to offset
                </Text>
              </View>
              <Text style={{
                fontFamily: 'Inter_500Medium',
                fontSize: 12,
                color: colors.mutedForeground,
              }}>
                1 week ago
              </Text>
            </View>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}