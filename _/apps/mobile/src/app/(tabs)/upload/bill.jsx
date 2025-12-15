import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  ScrollView,
  Animated,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { ArrowLeft, Zap, Upload, FileText, Calculator } from 'lucide-react-native';
import { useFonts, Inter_400Regular, Inter_500Medium, Inter_600SemiBold } from '@expo-google-fonts/inter';
import { Image } from 'expo-image';
import * as DocumentPicker from 'expo-document-picker';
import { useTheme } from '@/utils/theme';
import ThemeToggle from '@/components/ThemeToggle';

export default function BillUploadScreen() {
  const insets = useSafeAreaInsets();
  const { colors, isDark } = useTheme();
  const [billAmount, setBillAmount] = useState('');
  const [kwhUsed, setKwhUsed] = useState('');
  const [billPeriod, setBillPeriod] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [carbonFootprint, setCarbonFootprint] = useState(null);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  const [fontsLoaded] = useFonts({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  });

  useEffect(() => {
    if (fontsLoaded) {
      Animated.parallel([
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 600,
          useNativeDriver: true,
        }),
        Animated.timing(slideAnim, {
          toValue: 0,
          duration: 600,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [fontsLoaded]);

  // Calculate carbon footprint when kWh changes
  useEffect(() => {
    if (kwhUsed && parseFloat(kwhUsed) > 0) {
      // US average: 0.92 lbs CO2 per kWh = 0.42 kg CO2 per kWh
      const co2InKg = parseFloat(kwhUsed) * 0.42;
      setCarbonFootprint(co2InKg / 1000); // Convert to tons
    } else {
      setCarbonFootprint(null);
    }
  }, [kwhUsed]);

  const pickDocument = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ['image/*', 'application/pdf'],
        copyToCacheDirectory: true,
      });

      if (!result.canceled) {
        setSelectedFile(result.assets[0]);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to pick document');
    }
  };

  const analyzeBill = () => {
    if (!selectedFile) {
      Alert.alert('Missing Information', 'Please upload a bill file.');
      return;
    }

    setIsLoading(true);
    // Simulate AI processing with hardcoded results
    setTimeout(() => {
      // Update form with hardcoded extracted values
      setBillAmount('127.50');
      setKwhUsed('850');
      setBillPeriod('November 2024');
      setIsLoading(false);
    }, 2500);
  };

  const handleSubmit = () => {
    if (!billAmount || !kwhUsed || !billPeriod) {
      Alert.alert('Missing Information', 'Please analyze the bill first to extract data.');
      return;
    }

    Alert.alert(
      'Bill Processed Successfully!',
      `📊 Energy Usage: ${kwhUsed} kWh\n` +
      `💰 Total Amount: $${billAmount}\n` +
      `📅 Billing Period: ${billPeriod}\n\n` +
      `🌍 Carbon Footprint: ${carbonFootprint?.toFixed(2)} tons CO₂\n` +
      `🌱 Trees needed to offset: ${Math.ceil((carbonFootprint || 0) * 50)} trees\n\n` +
      `Recommendation: Purchase ${(carbonFootprint || 0).toFixed(1)} tons of carbon credits to offset your consumption.`,
      [
        { text: 'View Marketplace', onPress: () => router.push('/(tabs)/marketplace') },
        { text: 'Done', onPress: () => router.back() }
      ]
    );
  };

  if (!fontsLoaded) {
    return null;
  }

  return (
    <KeyboardAvoidingView 
      style={{ flex: 1 }} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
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
          <TouchableOpacity
            onPress={() => router.back()}
            style={{
              width: 40,
              height: 40,
              borderRadius: 20,
              backgroundColor: colors.card,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <ArrowLeft size={20} color={colors.cardForeground} />
          </TouchableOpacity>
          
          <ThemeToggle />
        </View>

        <ScrollView 
          style={{ flex: 1 }}
          contentContainerStyle={{ 
            paddingHorizontal: 24,
            paddingBottom: insets.bottom + 40,
          }}
          showsVerticalScrollIndicator={false}
        >
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            }}
          >
            {/* Title */}
            <View style={{ marginBottom: 32 }}>
              <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 8 }}>
                <Zap size={24} color={colors.success} style={{ marginRight: 8 }} />
                <Text style={{
                  fontFamily: 'Inter_600SemiBold',
                  fontSize: 28,
                  color: colors.foreground,
                }}>
                  Upload Bill
                </Text>
              </View>
              <Text style={{
                fontFamily: 'Inter_400Regular',
                fontSize: 16,
                color: colors.mutedForeground,
                lineHeight: 22,
              }}>
                Calculate and offset your electricity carbon footprint
              </Text>
            </View>

            {/* File Upload Section */}
            <View style={{ marginBottom: 24 }}>
              <Text style={{
                fontFamily: 'Inter_500Medium',
                fontSize: 16,
                color: colors.foreground,
                marginBottom: 12,
              }}>
                Electricity Bill (Optional)
              </Text>
              
              {selectedFile ? (
                <View style={{
                  backgroundColor: colors.card,
                  borderRadius: 12,
                  padding: 16,
                  marginBottom: 12,
                }}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                    <FileText size={20} color={colors.success} />
                    <Text style={{
                      fontFamily: 'Inter_500Medium',
                      fontSize: 14,
                      color: colors.cardForeground,
                      marginLeft: 8,
                      flex: 1,
                    }}>
                      {selectedFile.name}
                    </Text>
                  </View>
                  <TouchableOpacity
                    onPress={pickDocument}
                    style={{
                      backgroundColor: colors.secondary,
                      borderRadius: 8,
                      paddingVertical: 12,
                      alignItems: 'center',
                    }}
                  >
                    <Text style={{
                      fontFamily: 'Inter_500Medium',
                      fontSize: 14,
                      color: colors.secondaryForeground,
                    }}>
                      Change File
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <TouchableOpacity
                  onPress={pickDocument}
                  style={{
                    backgroundColor: colors.card,
                    borderRadius: 12,
                    borderWidth: 2,
                    borderColor: colors.border,
                    borderStyle: 'dashed',
                    paddingVertical: 32,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <View style={{
                    width: 60,
                    height: 60,
                    borderRadius: 30,
                    backgroundColor: colors.success + '20',
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 12,
                  }}>
                    <Upload size={24} color={colors.success} />
                  </View>
                  <Text style={{
                    fontFamily: 'Inter_500Medium',
                    fontSize: 16,
                    color: colors.cardForeground,
                    marginBottom: 4,
                  }}>
                    Upload Bill Document
                  </Text>
                  <Text style={{
                    fontFamily: 'Inter_400Regular',
                    fontSize: 14,
                    color: colors.mutedForeground,
                  }}>
                    PDF or image file
                  </Text>
                </TouchableOpacity>
              )}
            </View>

            {/* Form Fields */}
            <View style={{ marginBottom: 24 }}>
              {/* Analyze Button */}
              {selectedFile && !billAmount && (
                <TouchableOpacity
                  onPress={analyzeBill}
                  disabled={isLoading}
                  style={{
                    backgroundColor: colors.primary,
                    borderRadius: 12,
                    paddingVertical: 16,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 24,
                    opacity: isLoading ? 0.7 : 1,
                  }}
                >
                  {isLoading ? (
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <ActivityIndicator size="small" color={colors.primaryForeground} style={{ marginRight: 8 }} />
                      <Text style={{
                        fontFamily: 'Inter_600SemiBold',
                        fontSize: 16,
                        color: colors.primaryForeground,
                      }}>
                        Analyzing Bill with AI...
                      </Text>
                    </View>
                  ) : (
                    <Text style={{
                      fontFamily: 'Inter_600SemiBold',
                      fontSize: 16,
                      color: colors.primaryForeground,
                    }}>
                      Analyze Bill & Extract Data
                    </Text>
                  )}
                </TouchableOpacity>
              )}

              {/* Bill Amount */}
              <View style={{ marginBottom: 20 }}>
                <Text style={{
                  fontFamily: 'Inter_500Medium',
                  fontSize: 14,
                  color: colors.foreground,
                  marginBottom: 8,
                }}>
                  Bill Amount ($) {billAmount && '✓'}
                </Text>
                <TextInput
                  value={billAmount}
                  onChangeText={setBillAmount}
                  placeholder="Will be extracted from bill"
                  placeholderTextColor={colors.mutedForeground}
                  keyboardType="numeric"
                  style={{
                    backgroundColor: billAmount ? colors.success + '10' : colors.input,
                    borderRadius: 12,
                    paddingHorizontal: 16,
                    paddingVertical: 16,
                    borderWidth: 1,
                    borderColor: billAmount ? colors.success : colors.border,
                    fontFamily: 'Inter_400Regular',
                    fontSize: 16,
                    color: colors.foreground,
                  }}
                />
              </View>

              {/* kWh Used */}
              <View style={{ marginBottom: 20 }}>
                <Text style={{
                  fontFamily: 'Inter_500Medium',
                  fontSize: 14,
                  color: colors.foreground,
                  marginBottom: 8,
                }}>
                  Energy Usage (kWh) {kwhUsed && '✓'}
                </Text>
                <TextInput
                  value={kwhUsed}
                  onChangeText={setKwhUsed}
                  placeholder="Will be extracted from bill"
                  placeholderTextColor={colors.mutedForeground}
                  keyboardType="numeric"
                  style={{
                    backgroundColor: kwhUsed ? colors.success + '10' : colors.input,
                    borderRadius: 12,
                    paddingHorizontal: 16,
                    paddingVertical: 16,
                    borderWidth: 1,
                    borderColor: kwhUsed ? colors.success : colors.border,
                    fontFamily: 'Inter_400Regular',
                    fontSize: 16,
                    color: colors.foreground,
                  }}
                />
              </View>

              {/* Bill Period */}
              <View style={{ marginBottom: 20 }}>
                <Text style={{
                  fontFamily: 'Inter_500Medium',
                  fontSize: 14,
                  color: colors.foreground,
                  marginBottom: 8,
                }}>
                  Bill Period {billPeriod && '✓'}
                </Text>
                <TextInput
                  value={billPeriod}
                  onChangeText={setBillPeriod}
                  placeholder="Will be extracted from bill"
                  placeholderTextColor={colors.mutedForeground}
                  style={{
                    backgroundColor: billPeriod ? colors.success + '10' : colors.input,
                    borderRadius: 12,
                    paddingHorizontal: 16,
                    paddingVertical: 16,
                    borderWidth: 1,
                    borderColor: billPeriod ? colors.success : colors.border,
                    fontFamily: 'Inter_400Regular',
                    fontSize: 16,
                    color: colors.foreground,
                  }}
                />
              </View>
            </View>

            {/* Carbon Footprint Calculation */}
            {carbonFootprint && (
              <View style={{
                backgroundColor: colors.cardOffset2,
                borderRadius: 16,
                padding: 20,
                marginBottom: 24,
                borderLeftWidth: 4,
                borderLeftColor: colors.warning,
              }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 12 }}>
                  <Calculator size={20} color={colors.warning} />
                  <Text style={{
                    fontFamily: 'Inter_600SemiBold',
                    fontSize: 16,
                    color: colors.cardForeground,
                    marginLeft: 8,
                  }}>
                    Carbon Footprint Calculation
                  </Text>
                </View>
                <Text style={{
                  fontFamily: 'Inter_400Regular',
                  fontSize: 14,
                  color: colors.mutedForeground,
                  marginBottom: 8,
                }}>
                  Based on {kwhUsed} kWh usage:
                </Text>
                <Text style={{
                  fontFamily: 'Inter_700Bold',
                  fontSize: 20,
                  color: colors.warning,
                }}>
                  {carbonFootprint.toFixed(2)} tons CO₂
                </Text>
                <Text style={{
                  fontFamily: 'Inter_400Regular',
                  fontSize: 12,
                  color: colors.mutedForeground,
                  marginTop: 4,
                }}>
                  US average: 0.42 kg CO₂ per kWh
                </Text>
              </View>
            )}

            {/* Submit Button - Only show after data is extracted */}
            {billAmount && kwhUsed && billPeriod && (
              <TouchableOpacity
                onPress={handleSubmit}
                style={{
                  backgroundColor: colors.success,
                  borderRadius: 12,
                  paddingVertical: 18,
                  alignItems: 'center',
                  justifyContent: 'center',
                  shadowColor: colors.shadowColor,
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.2,
                  shadowRadius: 8,
                  elevation: 6,
                }}
              >
                <Text style={{
                  fontFamily: 'Inter_600SemiBold',
                  fontSize: 16,
                  color: colors.primaryForeground,
                }}>
                  Calculate CO₂ & View Offset Options
                </Text>
              </TouchableOpacity>
            )}

            {/* Info Box */}
            <View style={{
              backgroundColor: colors.accent,
              borderRadius: 12,
              padding: 16,
              marginTop: 20,
            }}>
              <Text style={{
                fontFamily: 'Inter_500Medium',
                fontSize: 14,
                color: colors.accentForeground,
                marginBottom: 8,
              }}>
                How it works:
              </Text>
              <Text style={{
                fontFamily: 'Inter_400Regular',
                fontSize: 13,
                color: colors.accentForeground,
                lineHeight: 18,
              }}>
                We calculate your carbon footprint based on your electricity usage and provide options to purchase carbon credits to offset your environmental impact.
              </Text>
            </View>
          </Animated.View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}