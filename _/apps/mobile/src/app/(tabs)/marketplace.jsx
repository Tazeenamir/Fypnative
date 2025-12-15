import React, { useRef, useEffect, useState } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  ScrollView,
  Animated,
  FlatList,
  Alert
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { 
  TrendingUp, 
  DollarSign, 
  Leaf, 
  Clock,
  MapPin,
  Star,
  Plus,
  Filter
} from 'lucide-react-native';
import { useTheme } from '@/utils/theme';
import ThemeToggle from '@/components/ThemeToggle';

// Mock data for carbon credits - Focus on selling (listings from individuals)
const mockCarbonCredits = [
  {
    id: 1,
    projectName: 'My Rooftop Solar Array',
    location: 'Karachi, Pakistan',
    credits: 1.8,
    price: 55,
    rating: 4.8,
    status: 'listed',
    type: 'personal',
    verified: true,
    seller: 'You',
    description: 'Residential solar panels generating clean energy and offsetting 1.8 tons CO₂ annually'
  },
  {
    id: 2,
    projectName: 'Community Garden Plants',
    location: 'NED CSIT Building',
    credits: 0.5,
    price: 25,
    rating: 4.9,
    status: 'listed',
    type: 'forestry',
    verified: true,
    seller: 'Ahmad Khan',
    description: 'Native tree plantation project in university campus'
  },
  {
    id: 3,
    projectName: 'Home Energy Efficiency',
    location: 'Lahore, Pakistan',
    credits: 2.2,
    price: 48,
    rating: 4.7,
    status: 'sold',
    type: 'personal',
    verified: true,
    seller: 'Sara Ahmed',
    description: 'LED lighting and insulation improvements reducing household emissions'
  },
  {
    id: 4,
    projectName: 'Neem Tree Plantation',
    location: 'Islamabad, Pakistan',
    credits: 0.8,
    price: 30,
    rating: 4.6,
    status: 'pending',
    type: 'forestry',
    verified: false,
    seller: 'Ali Hassan',
    description: 'Recently planted neem trees - awaiting verification'
  },
  {
    id: 5,
    projectName: 'Urban Rooftop Garden',
    location: 'Clifton, Karachi',
    credits: 1.2,
    price: 40,
    rating: 4.8,
    status: 'listed',
    type: 'forestry',
    verified: true,
    seller: 'Fatima Malik',
    description: 'Green roof initiative with native plants reducing urban heat'
  }
];

export default function MarketplaceScreen() {
  const { colors, isDark } = useTheme();
  const insets = useSafeAreaInsets();
  const router = useRouter();
  
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [credits, setCredits] = useState(mockCarbonCredits);
  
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

  const getStatusColor = (status) => {
    switch (status) {
      case 'listed': return colors.success;
      case 'sold': return colors.mutedForeground;
      case 'pending': return colors.warning;
      default: return colors.mutedForeground;
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'renewable': return TrendingUp;
      case 'forestry': return Leaf;
      case 'personal': return Star;
      default: return Leaf;
    }
  };

  const filteredCredits = credits.filter(credit => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'my-listings') return credit.seller === 'You';
    if (selectedFilter === 'listed') return credit.status === 'listed';
    return credit.type === selectedFilter;
  });

  const CreditCard = ({ item, index }) => {
    const Icon = getTypeIcon(item.type);
    const cardAnim = useRef(new Animated.Value(0)).current;

    useEffect(() => {
      Animated.timing(cardAnim, {
        toValue: 1,
        duration: 600,
        delay: index * 100,
        useNativeDriver: true,
      }).start();
    }, []);

    return (
      <Animated.View
        style={{
          opacity: cardAnim,
          transform: [{
            translateY: cardAnim.interpolate({
              inputRange: [0, 1],
              outputRange: [20, 0],
            })
          }],
          marginBottom: 16,
        }}
      >
        <TouchableOpacity
          style={{
            backgroundColor: colors.card,
            borderRadius: 16,
            padding: 20,
            shadowColor: colors.shadowColor,
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.1,
            shadowRadius: 12,
            elevation: 6,
            borderWidth: 1,
            borderColor: colors.border + '30',
          }}
          activeOpacity={0.9}
        >
          {/* Header */}
          <View style={{
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 12,
          }}>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
              flex: 1,
            }}>
              <View style={{
                width: 40,
                height: 40,
                borderRadius: 20,
                backgroundColor: getStatusColor(item.status) + '20',
                alignItems: 'center',
                justifyContent: 'center',
                marginRight: 12,
              }}>
                <Icon size={20} color={getStatusColor(item.status)} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={{
                  fontSize: 16,
                  fontWeight: 'bold',
                  color: colors.cardForeground,
                  marginBottom: 2,
                }}>
                  {item.projectName}
                </Text>
                <View style={{
                  flexDirection: 'row',
                  alignItems: 'center',
                  marginBottom: 2,
                }}>
                  <MapPin size={12} color={colors.mutedForeground} />
                  <Text style={{
                    fontSize: 12,
                    color: colors.mutedForeground,
                    marginLeft: 4,
                  }}>
                    {item.location}
                  </Text>
                </View>
                <Text style={{
                  fontSize: 11,
                  color: colors.primary,
                  fontWeight: '600',
                }}>
                  Seller: {item.seller}
                </Text>
              </View>
            </View>
            
            <View style={{
              backgroundColor: getStatusColor(item.status) + '20',
              paddingHorizontal: 8,
              paddingVertical: 4,
              borderRadius: 12,
            }}>
              <Text style={{
                fontSize: 10,
                fontWeight: '600',
                color: getStatusColor(item.status),
                textTransform: 'uppercase',
              }}>
                {item.status}
              </Text>
            </View>
          </View>

          {/* Description */}
          <Text style={{
            fontSize: 14,
            color: colors.mutedForeground,
            lineHeight: 20,
            marginBottom: 16,
          }}>
            {item.description}
          </Text>

          {/* Stats */}
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}>
              <View style={{
                backgroundColor: colors.primary + '20',
                paddingHorizontal: 12,
                paddingVertical: 6,
                borderRadius: 20,
                marginRight: 12,
              }}>
                <Text style={{
                  fontSize: 14,
                  fontWeight: 'bold',
                  color: colors.primary,
                }}>
                  {item.credits}t CO₂
                </Text>
              </View>
              
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
                <Star size={14} color={colors.warning} />
                <Text style={{
                  fontSize: 12,
                  color: colors.mutedForeground,
                  marginLeft: 4,
                }}>
                  {item.rating}
                </Text>
              </View>
            </View>

            <View style={{
              flexDirection: 'row',
              alignItems: 'center',
            }}>
              <DollarSign size={16} color={colors.success} />
              <Text style={{
                fontSize: 18,
                fontWeight: 'bold',
                color: colors.success,
                marginLeft: 2,
              }}>
                {item.price}
              </Text>
              <Text style={{
                fontSize: 12,
                color: colors.mutedForeground,
                marginLeft: 2,
              }}>
                /ton
              </Text>
            </View>
          </View>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const FilterButton = ({ title, value, icon: Icon }) => (
    <TouchableOpacity
      onPress={() => setSelectedFilter(value)}
      style={{
        backgroundColor: selectedFilter === value ? colors.primary : colors.card,
        paddingHorizontal: 16,
        paddingVertical: 10,
        borderRadius: 20,
        marginRight: 12,
        flexDirection: 'row',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: selectedFilter === value ? colors.primary : colors.border,
      }}
    >
      {Icon && (
        <Icon 
          size={16} 
          color={selectedFilter === value ? colors.primaryForeground : colors.cardForeground} 
          style={{ marginRight: 6 }}
        />
      )}
      <Text style={{
        fontSize: 14,
        fontWeight: '600',
        color: selectedFilter === value ? colors.primaryForeground : colors.cardForeground,
      }}>
        {title}
      </Text>
    </TouchableOpacity>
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
            Marketplace
          </Text>
          <Text style={{
            fontSize: 14,
            color: colors.mutedForeground,
          }}>
            Sell your carbon credits
          </Text>
        </View>
        <ThemeToggle size={24} />
      </View>

      {/* Stats Overview */}
      <Animated.View
        style={{
          marginHorizontal: 20,
          marginBottom: 24,
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        }}
      >
        <View style={{
          backgroundColor: colors.card,
          borderRadius: 16,
          padding: 20,
          shadowColor: colors.shadowColor,
          shadowOffset: { width: 0, height: 6 },
          shadowOpacity: 0.1,
          shadowRadius: 16,
          elevation: 8,
        }}>
          <Text style={{
            fontSize: 16,
            fontWeight: 'bold',
            color: colors.cardForeground,
            marginBottom: 16,
          }}>
            Your Sales Dashboard
          </Text>
          
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
            <View style={{ alignItems: 'center' }}>
              <Text style={{
                fontSize: 20,
                fontWeight: 'bold',
                color: colors.primary,
                marginBottom: 4,
              }}>
                3
              </Text>
              <Text style={{
                fontSize: 12,
                color: colors.mutedForeground,
                textAlign: 'center',
              }}>
                Active{'\n'}Listings
              </Text>
            </View>
            
            <View style={{ alignItems: 'center' }}>
              <Text style={{
                fontSize: 20,
                fontWeight: 'bold',
                color: colors.success,
                marginBottom: 4,
              }}>
                $285
              </Text>
              <Text style={{
                fontSize: 12,
                color: colors.mutedForeground,
                textAlign: 'center',
              }}>
                Total{'\n'}Earned
              </Text>
            </View>
            
            <View style={{ alignItems: 'center' }}>
              <Text style={{
                fontSize: 20,
                fontWeight: 'bold',
                color: colors.warning,
                marginBottom: 4,
              }}>
                1.8t
              </Text>
              <Text style={{
                fontSize: 12,
                color: colors.mutedForeground,
                textAlign: 'center',
              }}>
                Credits{'\n'}For Sale
              </Text>
            </View>
          </View>
        </View>
      </Animated.View>

      {/* Filters */}
      <View style={{ marginBottom: 20 }}>
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 20 }}
        >
          <FilterButton title="All Listings" value="all" />
          <FilterButton title="My Listings" value="my-listings" icon={Star} />
          <FilterButton title="For Sale" value="listed" icon={TrendingUp} />
          <FilterButton title="Renewable" value="renewable" icon={TrendingUp} />
          <FilterButton title="Forestry" value="forestry" icon={Leaf} />
        </ScrollView>
      </View>

      {/* Credits List */}
      <FlatList
        data={filteredCredits}
        renderItem={({ item, index }) => <CreditCard item={item} index={index} />}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={{ 
          paddingHorizontal: 20,
          paddingBottom: insets.bottom + 100,
        }}
        showsVerticalScrollIndicator={false}
      />

      {/* Floating Action Button - Create New Listing */}
      <TouchableOpacity
        onPress={() => {
          Alert.alert(
            'Create New Listing',
            'Choose how you want to create carbon credits to sell:',
            [
              { 
                text: 'Upload Bill', 
                onPress: () => router.push('/(tabs)/upload/bill')
              },
              { 
                text: 'Plant Offset', 
                onPress: () => router.push('/(tabs)/upload/project')
              },
              { text: 'Cancel', style: 'cancel' }
            ]
          );
        }}
        style={{
          position: 'absolute',
          bottom: insets.bottom + 20,
          right: 20,
          width: 56,
          height: 56,
          borderRadius: 28,
          backgroundColor: colors.success,
          alignItems: 'center',
          justifyContent: 'center',
          shadowColor: colors.shadowColor,
          shadowOffset: { width: 0, height: 8 },
          shadowOpacity: 0.3,
          shadowRadius: 16,
          elevation: 12,
        }}
      >
        <Plus size={24} color={colors.primaryForeground} />
      </TouchableOpacity>
    </View>
  );
}