import React from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  SafeAreaView, 
  ScrollView, 
  TouchableOpacity, 
  StatusBar 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface RoutesProps {
  navigation?: {
    navigate: (screen: string, params?: any) => void;
  };
}

interface BusRoute {
  id: string;
  name: string;
  serviceType: string;
  price: string;
  departureTime: string;
  availableSeats: number;
  duration: string;
  color: string;
  icon: string;
}

const busRoutes: BusRoute[] = [
  {
    id: '1',
    name: 'MetroBus 24',
    serviceType: 'Express Service',
    price: '₵100',
    departureTime: '08:30 AM',
    availableSeats: 18,
    duration: '4h 25 mins',
    color: '#4285F4',
    icon: 'bus'
  },
  {
    id: '2',
    name: 'CityLink 42',
    serviceType: 'Standard Service',
    price: '₵10.00',
    departureTime: '09:15 AM',
    availableSeats: 12,
    duration: '35 mins',
    color: '#34A853',
    icon: 'bus'
  },
  {
    id: '3',
    name: 'RapidTransit 18',
    serviceType: 'Premium Service',
    price: '₵15.00',
    departureTime: '10:00 AM',
    availableSeats: 5,
    duration: '20 mins',
    color: '#9C27B0',
    icon: 'bus'
  },
  {
    id: '4',
    name: 'SwiftBus 31',
    serviceType: 'Express Service',
    price: '₵13.75',
    departureTime: '11:30 AM',
    availableSeats: 22,
    duration: '28 mins',
    color: '#FF9800',
    icon: 'bus'
  }
];

export default function Routes({ navigation }: RoutesProps) {
  const handleSelectBus = (busId: string) => {
    const selectedBus = busRoutes.find(bus => bus.id === busId);
    if (selectedBus && navigation) {
      navigation.navigate('SeatSelection', {
        busName: selectedBus.name,
        price: selectedBus.price,
        origin: 'Accra Circle',
        destination: 'Asafo Station',
        date: 'Dec 25'
      });
    }
  };

  const handleLoadMore = () => {
    console.log('Loading more buses...');
    // Handle load more logic here
  };

  const renderBusCard = (bus: BusRoute) => (
    <View key={bus.id} style={styles.busCard}>
      <View style={styles.busHeader}>
        <View style={styles.busIconContainer}>
          <Ionicons 
            name={bus.icon as any} 
            size={24} 
            color={bus.color} 
          />
        </View>
        <View style={styles.busInfo}>
          <Text style={styles.busName}>{bus.name}</Text>
          <Text style={styles.serviceType}>{bus.serviceType}</Text>
        </View>
        <View style={styles.priceContainer}>
          <Text style={styles.price}>{bus.price}</Text>
          <Text style={styles.perSeat}>per seat</Text>
        </View>
      </View>

      <View style={styles.busDetails}>
        <View style={styles.detailItem}>
          <Ionicons name="time-outline" size={16} color="#666" />
          <View style={styles.detailText}>
            <Text style={styles.timeText}>{bus.departureTime}</Text>
            <Text style={styles.labelText}>Departure</Text>
          </View>
        </View>

        <View style={styles.detailItem}>
          <Ionicons name="people-outline" size={16} color="#666" />
          <View style={styles.detailText}>
            <Text style={[styles.seatsText, { color: bus.availableSeats <= 5 ? '#FF5722' : '#4CAF50' }]}>
              {bus.availableSeats} seats
            </Text>
            <Text style={styles.labelText}>Available</Text>
          </View>
        </View>

        <View style={styles.detailItem}>
          <Ionicons name="speedometer-outline" size={16} color="#666" />
          <View style={styles.detailText}>
            <Text style={styles.timeText}>{bus.duration}</Text>
            <Text style={styles.labelText}>Duration</Text>
          </View>
        </View>
      </View>

      <TouchableOpacity 
        style={styles.selectButton} 
        onPress={() => handleSelectBus(bus.id)}
      >
        <Text style={styles.selectButtonText}>Select Bus</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton}>
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <View style={styles.headerContent}>
          <Text style={styles.headerTitle}>Accra to Kumasi</Text>
          <Text style={styles.headerSubtitle}>Today, Dec 25</Text>
        </View>
        <TouchableOpacity style={styles.filterButton}>
          <Ionicons name="filter" size={24} color="#333" />
        </TouchableOpacity>
      </View>

      {/* Route Info */}
      <View style={styles.routeInfo}>
        <View style={styles.routePoint}>
          <View style={[styles.routeDot, { backgroundColor: '#4CAF50' }]} />
          <Text style={styles.routeText}>Accra Circle</Text>
        </View>
        <View style={styles.routeLine}>
          <Ionicons name="bus" size={20} color="#4285F4" />
        </View>
        <View style={styles.routePoint}>
          <View style={[styles.routeDot, { backgroundColor: '#F44336' }]} />
          <Text style={styles.routeText}>Asafo Station</Text>
        </View>
      </View>

      {/* Available Buses Section */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <Text style={styles.sectionTitle}>Available Buses</Text>
        
        {busRoutes.map(renderBusCard)}

        <TouchableOpacity style={styles.loadMoreButton} onPress={handleLoadMore}>
          <Text style={styles.loadMoreText}>Load More Buses</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  backButton: {
    padding: 8,
  },
  headerContent: {
    flex: 1,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  filterButton: {
    padding: 8,
  },
  routeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: '#fff',
    marginBottom: 8,
  },
  routePoint: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  routeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginRight: 8,
  },
  routeText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  routeLine: {
    paddingHorizontal: 16,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
    marginTop: 8,
  },
  busCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    elevation: 5,
  },
  busHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 16,
  },
  busIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#f0f0f0',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  busInfo: {
    flex: 1,
  },
  busName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 4,
  },
  serviceType: {
    fontSize: 14,
    color: '#666',
  },
  priceContainer: {
    alignItems: 'flex-end',
  },
  price: {
    fontSize: 18,
    fontWeight: '700',
    color: '#333',
  },
  perSeat: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  busDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  detailText: {
    marginLeft: 8,
  },
  timeText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  seatsText: {
    fontSize: 14,
    fontWeight: '600',
  },
  labelText: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  selectButton: {
    backgroundColor: '#4285F4',
    borderRadius: 8,
    paddingVertical: 12,
    alignItems: 'center',
  },
  selectButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  loadMoreButton: {
    alignItems: 'center',
    paddingVertical: 16,
    marginBottom: 20,
  },
  loadMoreText: {
    color: '#4285F4',
    fontSize: 16,
    fontWeight: '500',
  },
});