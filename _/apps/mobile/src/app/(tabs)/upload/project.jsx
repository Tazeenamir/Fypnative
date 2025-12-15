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
import { ArrowLeft, Camera, Image as ImageIcon, TreePine, Check, MapPin } from 'lucide-react-native';
import { useFonts, Inter_400Regular, Inter_500Medium, Inter_600SemiBold } from '@expo-google-fonts/inter';
import { Image } from 'expo-image';
import * as ImagePicker from 'expo-image-picker';
import * as Location from 'expo-location';
import { useTheme } from '@/utils/theme';
import ThemeToggle from '@/components/ThemeToggle';

export default function ProjectUploadScreen() {
  const insets = useSafeAreaInsets();
  const { colors, isDark } = useTheme();
  const [projectName, setProjectName] = useState('');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('');
  const [selectedImage, setSelectedImage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [detectionResults, setDetectionResults] = useState(null);
  const [userLocation, setUserLocation] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  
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

  // Request location on mount
  useEffect(() => {
    requestLocation();
  }, []);

  const requestLocation = async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Location permission is needed to verify plant location.');
        return;
      }

      const loc = await Location.getCurrentPositionAsync({});
      setUserLocation({
        latitude: loc.coords.latitude,
        longitude: loc.coords.longitude,
      });
    } catch (error) {
      console.log('Location error:', error);
    }
  };

  const pickImageFromCamera = async () => {
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Camera permission is needed to take photos.');
        return;
      }

      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled) {
        setSelectedImage(result.assets[0]);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to open camera');
    }
  };

  const pickImageFromGallery = async () => {
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Photo library permission is needed to select images.');
        return;
      }

      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        aspect: [4, 3],
        quality: 0.8,
      });

      if (!result.canceled) {
        setSelectedImage(result.assets[0]);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to open photo library');
    }
  };

  const showImageOptions = () => {
    Alert.alert(
      'Select Image',
      'Choose how you want to add a project image',
      [
        { text: 'Camera', onPress: pickImageFromCamera },
        { text: 'Photo Library', onPress: pickImageFromGallery },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  };

  const handleSubmit = () => {
    if (!selectedImage) {
      Alert.alert('Missing Information', 'Please upload a plant image first.');
      return;
    }

    if (!userLocation) {
      Alert.alert('Location Required', 'Please enable location to verify plant placement.', [
        { text: 'Enable', onPress: requestLocation },
        { text: 'Cancel', style: 'cancel' }
      ]);
      return;
    }
    
    setIsLoading(true);
    // Simulate AI plant detection with hardcoded results
    setTimeout(() => {
      const hardcodedResults = {
        plantSpecies: 'Neem Tree (Azadirachta indica)',
        location: 'NED CSIT Building',
        latitude: userLocation?.latitude || 24.9408,
        longitude: userLocation?.longitude || 67.1150,
        oxygenOffset: 260, // kg/year
        co2Absorption: 22, // kg/year
        confidence: 87.5, // percentage
        fraudScore: 12.3, // Low fraud score means more authentic
        isAuthentic: true,
        estimatedAge: '5-7 years',
        health: 'Excellent'
      };
      
      setDetectionResults(hardcodedResults);
      setLocation(hardcodedResults.location);
      setProjectName(hardcodedResults.plantSpecies);
      setDescription(`Verified ${hardcodedResults.plantSpecies} planted at ${hardcodedResults.location}. ` +
        `This tree absorbs approximately ${hardcodedResults.co2Absorption} kg of CO₂ annually and produces ` +
        `${hardcodedResults.oxygenOffset} kg of oxygen per year.`);
      setIsLoading(false);
      setShowConfirmation(true);
    }, 3000);
  };

  const saveToBlockchain = () => {
    setIsSaving(true);
    // Simulate blockchain transaction
    setTimeout(() => {
      setIsSaving(false);
      setShowConfirmation(false);
      Alert.alert(
        '✅ Success!',
        'Your plant has been verified and saved to the blockchain!\n\n' +
        'Transaction Hash: 0x7f3d...a2b9\n\n' +
        'You can now view your carbon credits in the marketplace.',
        [
          { text: 'View Marketplace', onPress: () => router.push('/(tabs)/marketplace') },
          { text: 'Done', onPress: () => router.back() }
        ]
      );
    }, 3000);
  };



  if (!fontsLoaded) {
    return null;
  }

  if (showConfirmation) {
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
          <TouchableOpacity
            onPress={() => setShowConfirmation(false)}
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

        <ScrollView style={{ flex: 1 }} contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: insets.bottom + 40 }}>
          <Text style={{
            fontFamily: 'Inter_600SemiBold',
            fontSize: 24,
            color: colors.foreground,
            marginBottom: 8,
            textAlign: 'center',
          }}>
            Plant Detection Results
          </Text>
          <Text style={{
            fontFamily: 'Inter_400Regular',
            fontSize: 14,
            color: colors.mutedForeground,
            marginBottom: 24,
            textAlign: 'center',
          }}>
            AI-powered plant identification and verification
          </Text>

          {/* Image Preview */}
          <View style={{
            backgroundColor: colors.card,
            borderRadius: 16,
            padding: 16,
            marginBottom: 16,
          }}>
            <Image
              source={{ uri: selectedImage.uri }}
              style={{
                width: '100%',
                height: 200,
                borderRadius: 12,
              }}
              contentFit="cover"
            />
          </View>

          {/* Detection Results Card */}
          {detectionResults && (
            <>
              {/* Plant Species */}
              <View style={{
                backgroundColor: colors.card,
                borderRadius: 16,
                padding: 16,
                marginBottom: 16,
              }}>
                <Text style={{
                  fontFamily: 'Inter_500Medium',
                  fontSize: 12,
                  color: colors.mutedForeground,
                  marginBottom: 4,
                  textTransform: 'uppercase',
                }}>
                  🌱 Identified Plant Species
                </Text>
                <Text style={{
                  fontFamily: 'Inter_600SemiBold',
                  fontSize: 18,
                  color: colors.success,
                  marginBottom: 8,
                }}>
                  {detectionResults.plantSpecies}
                </Text>
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{
                    fontFamily: 'Inter_400Regular',
                    fontSize: 12,
                    color: colors.mutedForeground,
                  }}>
                    Age: {detectionResults.estimatedAge} • Health: {detectionResults.health}
                  </Text>
                </View>
              </View>

              {/* Location Info */}
              <View style={{
                backgroundColor: colors.card,
                borderRadius: 16,
                padding: 16,
                marginBottom: 16,
              }}>
                <Text style={{
                  fontFamily: 'Inter_500Medium',
                  fontSize: 12,
                  color: colors.mutedForeground,
                  marginBottom: 8,
                  textTransform: 'uppercase',
                }}>
                  📍 Detected Location
                </Text>
                <Text style={{
                  fontFamily: 'Inter_600SemiBold',
                  fontSize: 16,
                  color: colors.cardForeground,
                  marginBottom: 8,
                }}>
                  {detectionResults.location}
                </Text>
                <View style={{
                  backgroundColor: colors.accent,
                  borderRadius: 8,
                  padding: 12,
                }}>
                  <Text style={{
                    fontFamily: 'Inter_500Medium',
                    fontSize: 13,
                    color: colors.accentForeground,
                  }}>
                    Latitude: {detectionResults.latitude}°
                  </Text>
                  <Text style={{
                    fontFamily: 'Inter_500Medium',
                    fontSize: 13,
                    color: colors.accentForeground,
                  }}>
                    Longitude: {detectionResults.longitude}°
                  </Text>
                </View>
              </View>

              {/* Environmental Impact */}
              <View style={{
                backgroundColor: colors.card,
                borderRadius: 16,
                padding: 16,
                marginBottom: 16,
              }}>
                <Text style={{
                  fontFamily: 'Inter_500Medium',
                  fontSize: 12,
                  color: colors.mutedForeground,
                  marginBottom: 12,
                  textTransform: 'uppercase',
                }}>
                  🌍 Environmental Impact (Annual)
                </Text>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
                  <View style={{
                    flex: 1,
                    backgroundColor: colors.success + '20',
                    borderRadius: 12,
                    padding: 12,
                    marginRight: 8,
                  }}>
                    <Text style={{
                      fontFamily: 'Inter_700Bold',
                      fontSize: 20,
                      color: colors.success,
                      marginBottom: 4,
                    }}>
                      {detectionResults.oxygenOffset} kg
                    </Text>
                    <Text style={{
                      fontFamily: 'Inter_400Regular',
                      fontSize: 11,
                      color: colors.mutedForeground,
                    }}>
                      Oxygen Produced
                    </Text>
                  </View>
                  <View style={{
                    flex: 1,
                    backgroundColor: colors.primary + '20',
                    borderRadius: 12,
                    padding: 12,
                    marginLeft: 8,
                  }}>
                    <Text style={{
                      fontFamily: 'Inter_700Bold',
                      fontSize: 20,
                      color: colors.primary,
                      marginBottom: 4,
                    }}>
                      {detectionResults.co2Absorption} kg
                    </Text>
                    <Text style={{
                      fontFamily: 'Inter_400Regular',
                      fontSize: 11,
                      color: colors.mutedForeground,
                    }}>
                      CO₂ Absorbed
                    </Text>
                  </View>
                </View>
              </View>

              {/* Verification Score */}
              <View style={{
                backgroundColor: detectionResults.isAuthentic ? colors.success + '20' : colors.destructive + '20',
                borderRadius: 16,
                padding: 16,
                marginBottom: 24,
                borderLeftWidth: 4,
                borderLeftColor: detectionResults.isAuthentic ? colors.success : colors.destructive,
              }}>
                <Text style={{
                  fontFamily: 'Inter_500Medium',
                  fontSize: 12,
                  color: colors.mutedForeground,
                  marginBottom: 8,
                  textTransform: 'uppercase',
                }}>
                  🔍 Verification Analysis
                </Text>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
                  <Text style={{
                    fontFamily: 'Inter_600SemiBold',
                    fontSize: 16,
                    color: colors.cardForeground,
                  }}>
                    Detection Confidence
                  </Text>
                  <Text style={{
                    fontFamily: 'Inter_700Bold',
                    fontSize: 16,
                    color: detectionResults.isAuthentic ? colors.success : colors.destructive,
                  }}>
                    {detectionResults.confidence}%
                  </Text>
                </View>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
                  <Text style={{
                    fontFamily: 'Inter_600SemiBold',
                    fontSize: 16,
                    color: colors.cardForeground,
                  }}>
                    Fraud Risk Score
                  </Text>
                  <Text style={{
                    fontFamily: 'Inter_700Bold',
                    fontSize: 16,
                    color: detectionResults.fraudScore < 30 ? colors.success : colors.warning,
                  }}>
                    {detectionResults.fraudScore}%
                  </Text>
                </View>
                <Text style={{
                  fontFamily: 'Inter_400Regular',
                  fontSize: 13,
                  color: colors.mutedForeground,
                  lineHeight: 18,
                }}>
                  {detectionResults.isAuthentic 
                    ? '✓ Verification successful! This plant appears to be authentic and properly located.' 
                    : '⚠️ Warning: This submission may require additional verification.'}
                </Text>
              </View>
            </>
          )}

          <TouchableOpacity
            onPress={saveToBlockchain}
            disabled={isSaving}
            style={{
              backgroundColor: colors.primary,
              borderRadius: 12,
              paddingVertical: 18,
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 16,
              opacity: isSaving ? 0.7 : 1,
            }}
          >
            {isSaving ? (
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <ActivityIndicator size="small" color={colors.primaryForeground} style={{ marginRight: 8 }} />
                <Text style={{
                  fontFamily: 'Inter_600SemiBold',
                  fontSize: 16,
                  color: colors.primaryForeground,
                }}>
                  Saving to Blockchain...
                </Text>
              </View>
            ) : (
              <Text style={{
                fontFamily: 'Inter_600SemiBold',
                fontSize: 16,
                color: colors.primaryForeground,
              }}>
                🔗 Save to Blockchain
              </Text>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            onPress={() => setShowConfirmation(false)}
            style={{
              backgroundColor: colors.card,
              borderRadius: 12,
              paddingVertical: 18,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{
              fontFamily: 'Inter_500Medium',
              fontSize: 16,
              color: colors.cardForeground,
            }}>
              Edit Details
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>
    );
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
                <TreePine size={24} color={colors.success} style={{ marginRight: 8 }} />
                <Text style={{
                  fontFamily: 'Inter_600SemiBold',
                  fontSize: 28,
                  color: colors.foreground,
                }}>
                  Plant Offset Detection
                </Text>
              </View>
              <Text style={{
                fontFamily: 'Inter_400Regular',
                fontSize: 16,
                color: colors.mutedForeground,
                lineHeight: 22,
              }}>
                Upload a plant photo for AI-powered identification and carbon offset calculation
              </Text>
            </View>

            {/* Location Status */}
            {userLocation && (
              <View style={{
                backgroundColor: colors.success + '20',
                borderRadius: 12,
                padding: 16,
                marginBottom: 24,
                flexDirection: 'row',
                alignItems: 'center',
              }}>
                <MapPin size={20} color={colors.success} style={{ marginRight: 12 }} />
                <View style={{ flex: 1 }}>
                  <Text style={{
                    fontFamily: 'Inter_600SemiBold',
                    fontSize: 14,
                    color: colors.success,
                    marginBottom: 4,
                  }}>
                    Location Verified ✓
                  </Text>
                  <Text style={{
                    fontFamily: 'Inter_400Regular',
                    fontSize: 12,
                    color: colors.mutedForeground,
                  }}>
                    {userLocation.latitude.toFixed(4)}°, {userLocation.longitude.toFixed(4)}°
                  </Text>
                </View>
              </View>
            )}

            {!userLocation && (
              <TouchableOpacity
                onPress={requestLocation}
                style={{
                  backgroundColor: colors.warning + '20',
                  borderRadius: 12,
                  padding: 16,
                  marginBottom: 24,
                  flexDirection: 'row',
                  alignItems: 'center',
                }}
              >
                <MapPin size={20} color={colors.warning} style={{ marginRight: 12 }} />
                <View style={{ flex: 1 }}>
                  <Text style={{
                    fontFamily: 'Inter_600SemiBold',
                    fontSize: 14,
                    color: colors.warning,
                    marginBottom: 4,
                  }}>
                    Location Required
                  </Text>
                  <Text style={{
                    fontFamily: 'Inter_400Regular',
                    fontSize: 12,
                    color: colors.mutedForeground,
                  }}>
                    Tap to enable location for plant verification
                  </Text>
                </View>
              </TouchableOpacity>
            )}

            {/* Image Upload Section */}
            <View style={{ marginBottom: 24 }}>
              <Text style={{
                fontFamily: 'Inter_500Medium',
                fontSize: 16,
                color: colors.foreground,
                marginBottom: 12,
              }}>
                Upload Plant Photo *
              </Text>
              
              {selectedImage ? (
                <View style={{
                  backgroundColor: colors.card,
                  borderRadius: 12,
                  padding: 12,
                  marginBottom: 12,
                }}>
                  <Image
                    source={{ uri: selectedImage.uri }}
                    style={{
                      width: '100%',
                      height: 200,
                      borderRadius: 8,
                      marginBottom: 12,
                    }}
                    contentFit="cover"
                  />
                  <TouchableOpacity
                    onPress={showImageOptions}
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
                      Change Image
                    </Text>
                  </TouchableOpacity>
                </View>
              ) : (
                <TouchableOpacity
                  onPress={showImageOptions}
                  style={{
                    backgroundColor: colors.card,
                    borderRadius: 12,
                    borderWidth: 2,
                    borderColor: colors.border,
                    borderStyle: 'dashed',
                    paddingVertical: 40,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <View style={{
                    width: 60,
                    height: 60,
                    borderRadius: 30,
                    backgroundColor: colors.primary,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginBottom: 12,
                  }}>
                    <ImageIcon size={24} color={colors.primaryForeground} />
                  </View>
                  <Text style={{
                    fontFamily: 'Inter_500Medium',
                    fontSize: 16,
                    color: colors.cardForeground,
                    marginBottom: 4,
                  }}>
                    Upload Plant Photo
                  </Text>
                  <Text style={{
                    fontFamily: 'Inter_400Regular',
                    fontSize: 14,
                    color: colors.mutedForeground,
                  }}>
                    AI will detect plant species & location
                  </Text>
                </TouchableOpacity>
              )}
            </View>



            {/* Submit Button */}
            <TouchableOpacity
              onPress={handleSubmit}
              disabled={!selectedImage || isLoading || !userLocation}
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
                opacity: (!selectedImage || isLoading || !userLocation) ? 0.5 : 1,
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
                    Detecting Plant with AI...
                  </Text>
                </View>
              ) : (
                <Text style={{
                  fontFamily: 'Inter_600SemiBold',
                  fontSize: 16,
                  color: colors.primaryForeground,
                }}>
                  🌱 Detect Plant & Calculate Offset
                </Text>
              )}
            </TouchableOpacity>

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
                Our AI analyzes your plant photo to identify the species, verify location using GPS metadata, calculate oxygen production and CO₂ absorption, and provide a fraud detection confidence score.
              </Text>
            </View>
          </Animated.View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}