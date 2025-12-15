import React, { useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  ScrollView,
  Animated,
  Alert
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { 
  User, 
  Bell, 
  Shield, 
  HelpCircle, 
  LogOut,
  ChevronRight,
  Mail,
  Phone,
  MapPin,
  Calendar,
  Award,
  Leaf,
  Moon,
  Sun
} from 'lucide-react-native';
import { useTheme } from '@/utils/theme';
import ThemeToggle from '@/components/ThemeToggle';

export default function SettingsScreen() {
  const { colors, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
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
    ]).start();
  }, []);

  const handleLogout = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Sign Out', 
          style: 'destructive',
          onPress: () => router.replace('/auth/login')
        }
      ]
    );
  };

  const SettingsItem = ({ icon: Icon, title, subtitle, onPress, showChevron = true, rightComponent }) => (
    <TouchableOpacity
      onPress={onPress}
      style={{
        backgroundColor: colors.card,
        borderRadius: 12,
        padding: 16,
        marginBottom: 12,
        flexDirection: 'row',
        alignItems: 'center',
        shadowColor: colors.shadowColor,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.05,
        shadowRadius: 8,
        elevation: 3,
      }}
      activeOpacity={0.7}
    >
      <View style={{
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: colors.primary + '20',
        alignItems: 'center',
        justifyContent: 'center',
        marginRight: 16,
      }}>
        <Icon size={20} color={colors.primary} />
      </View>
      
      <View style={{ flex: 1 }}>
        <Text style={{
          fontSize: 16,
          fontWeight: '600',
          color: colors.cardForeground,
          marginBottom: subtitle ? 2 : 0,
        }}>
          {title}
        </Text>
        {subtitle && (
          <Text style={{
            fontSize: 14,
            color: colors.mutedForeground,
          }}>
            {subtitle}
          </Text>
        )}
      </View>
      
      {rightComponent || (showChevron && (
        <ChevronRight size={20} color={colors.mutedForeground} />
      ))}
    </TouchableOpacity>
  );

  const ProfileStat = ({ icon: Icon, label, value, color }) => (
    <View style={{
      backgroundColor: colors.card,
      borderRadius: 12,
      padding: 16,
      alignItems: 'center',
      flex: 1,
      marginHorizontal: 4,
    }}>
      <View style={{
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor: color + '20',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 8,
      }}>
        <Icon size={20} color={color} />
      </View>
      <Text style={{
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.cardForeground,
        marginBottom: 2,
      }}>
        {value}
      </Text>
      <Text style={{
        fontSize: 12,
        color: colors.mutedForeground,
        textAlign: 'center',
      }}>
        {label}
      </Text>
    </View>
  );

  return (
    <View style={{ 
      flex: 1, 
      backgroundColor: colors.background,
      paddingTop: insets.top 
    }}>
      <StatusBar style={isDark ? 'light' : 'dark'} />
      
      {/* Header */}
      <View style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: 20,
        paddingVertical: 20,
      }}>
        <View>
          <Text style={{
            fontSize: 28,
            fontWeight: 'bold',
            color: colors.foreground,
          }}>
            Settings
          </Text>
          <Text style={{
            fontSize: 14,
            color: colors.mutedForeground,
          }}>
            Manage your account
          </Text>
        </View>
        <ThemeToggle size={24} />
      </View>

      <ScrollView 
        style={{ flex: 1 }}
        contentContainerStyle={{ 
          paddingHorizontal: 20,
          paddingBottom: insets.bottom + 100,
        }}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View
          style={{
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
        >
          {/* Profile Section */}
          <View style={{
            backgroundColor: colors.card,
            borderRadius: 20,
            padding: 24,
            marginBottom: 24,
            shadowColor: colors.shadowColor,
            shadowOffset: { width: 0, height: 8 },
            shadowOpacity: 0.1,
            shadowRadius: 16,
            elevation: 8,
          }}>
            {/* Profile Header */}
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              marginBottom: 20,
            }}>
              <View style={{
                width: 60,
                height: 60,
                borderRadius: 30,
                backgroundColor: colors.primary,
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 16,
              }}>
                <User size={30} color={colors.primaryForeground} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontSize: 20,
                  fontWeight: 'bold',
                  color: colors.cardForeground,
                  marginBottom: 4,
                }}>
                Tazeen Amir
                </Text>
                <Text style={{
                  fontSize: 14,
                  color: colors.mutedForeground,
                }}>
                  Climate Action Enthusiast
                </Text>
              </View>
            </View>

            {/* Profile Stats */}
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              marginBottom: 20,
            }}>
              <ProfileStat
                icon={Leaf}
                label="CO₂ Offset"
                value="12.5t"
                color={colors.success}
              />
              <ProfileStat
                icon={Award}
                label="Projects"
                value="8"
                color={colors.primary}
              />
              <ProfileStat
                icon={Calendar}
                label="Member"
                value="6mo"
                color={colors.warning}
              />
            </View>

            {/* Contact Info */}
            <View style={{
              backgroundColor: colors.background + '50',
              borderRadius: 12,
              padding: 16,
            }}>
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginBottom: 8,
              }}>
                <Mail size={16} color={colors.mutedForeground} />
                <Text style={{
                  fontSize: 14,
                  color: colors.mutedForeground,
                  marginLeft: 8,
                }}>
                  tazeen@climavert.com
                </Text>
              </View>
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
                marginBottom: 8,
              }}>
                <Phone size={16} color={colors.mutedForeground} />
                <Text style={{
                  fontSize: 14,
                  color: colors.mutedForeground,
                  marginLeft: 8,
                }}>
                  +92 300 1234567
                </Text>
              </View>
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
                <MapPin size={16} color={colors.mutedForeground} />
                <Text style={{
                  fontSize: 14,
                  color: colors.mutedForeground,
                  marginLeft: 8,
                }}>
                  Pakistan,karachi
                </Text>
              </View>
            </View>
          </View>

          {/* Settings Sections */}
          <View style={{ marginBottom: 24 }}>
            <Text style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: colors.foreground,
              marginBottom: 16,
            }}>
              Account
            </Text>
            
            <SettingsItem
              icon={User}
              title="Edit Profile"
              subtitle="Update your personal information"
              onPress={() => Alert.alert('Coming Soon', 'Profile editing will be available soon')}
            />
            
            <SettingsItem
              icon={Bell}
              title="Notifications"
              subtitle="Manage your notification preferences"
              onPress={() => Alert.alert('Coming Soon', 'Notification settings will be available soon')}
            />
            
            <SettingsItem
              icon={Shield}
              title="Privacy & Security"
              subtitle="Control your privacy settings"
              onPress={() => Alert.alert('Coming Soon', 'Privacy settings will be available soon')}
            />
          </View>

          <View style={{ marginBottom: 24 }}>
            <Text style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: colors.foreground,
              marginBottom: 16,
            }}>
              Appearance
            </Text>
            
            <SettingsItem
              icon={isDark ? Moon : Sun}
              title="Theme"
              subtitle={`Currently using ${isDark ? 'dark' : 'light'} mode`}
              onPress={() => {}}
              showChevron={false}
              rightComponent={<ThemeToggle size={20} />}
            />
          </View>

          <View style={{ marginBottom: 32 }}>
            <Text style={{
              fontSize: 18,
              fontWeight: 'bold',
              color: colors.foreground,
              marginBottom: 16,
            }}>
              Support
            </Text>
            
            <SettingsItem
              icon={HelpCircle}
              title="Help & Support"
              subtitle="Get help with using Climavert"
              onPress={() => Alert.alert('Help & Support', 'Contact us at support@climavert.com')}
            />
            
            <SettingsItem
              icon={LogOut}
              title="Sign Out"
              subtitle="Sign out of your account"
              onPress={handleLogout}
              showChevron={false}
            />
          </View>

          {/* App Info */}
          <View style={{
            backgroundColor: colors.card,
            borderRadius: 12,
            padding: 16,
            alignItems: 'center',
          }}>
            <Text style={{
              fontSize: 14,
              color: colors.mutedForeground,
              marginBottom: 4,
            }}>
              Climavert v1.0.0
            </Text>
            <Text style={{
              fontSize: 12,
              color: colors.mutedForeground,
              textAlign: 'center',
            }}>
              Making climate action accessible to everyone
            </Text>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
}