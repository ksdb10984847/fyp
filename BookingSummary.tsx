import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
  ScrollView,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

interface BookingSummaryProps {
  route?: {
    params?: {
      busName?: string;
      price?: string;
      origin?: string;
      destination?: string;
      date?: string;
      seat?: string;
      departureTime?: string;
      arrivalTime?: string;
    };
  };
  navigation?: {
    goBack: () => void;
    navigate: (screen: string, params?: any) => void;
  };
}

export default function BookingSummary({ route, navigation }: BookingSummaryProps) {
  const params = route?.params || {};
  const {
    busName = 'Bus #BX-2047',
    price = '$45.00',
    origin = 'New York',
    destination = 'Boston',
    date = 'Dec 25',
    seat = '14A',
    departureTime = '08:30 AM',
    arrivalTime = '01:00 PM'
  } = params;

  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState('visa');

  const baseFare = 45.00;
  const seatSelection = 5.00;
  const serviceFee = 2.50;
  const total = baseFare + seatSelection + serviceFee;

  const handlePaymentMethodChange = () => {
    console.log('Change payment method');
    // Handle payment method change
  };

  const handleSeatChange = () => {
    navigation?.goBack();
  };

  const handleConfirmPayment = () => {
    if (navigation) {
      navigation.navigate('BookingStatus', {
        busName: busName.replace('Bus #', ''),
        price,
        origin,
        destination,
        date,
        seat,
        departureTime,
        total
      });
    }
  };

  const handleBack = () => {
    navigation?.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={handleBack}
        >
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Booking Summary</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Route Information */}
        <View style={styles.routeContainer}>
          <View style={styles.routePoint}>
            <View style={[styles.routeDot, { backgroundColor: '#4285F4' }]} />
            <View style={styles.routeInfo}>
              <Text style={styles.cityName}>{origin}</Text>
              <Text style={styles.stationName}>Port Authority</Text>
            </View>
          </View>

          <View style={styles.routeLine}>
            <View style={styles.dottedLine} />
            <View style={styles.durationContainer}>
              <Text style={styles.duration}>4h 30m</Text>
              <Text style={styles.direct}>Direct</Text>
            </View>
          </View>

          <View style={styles.routePoint}>
            <View style={[styles.routeDot, { backgroundColor: '#F44336' }]} />
            <View style={styles.routeInfo}>
              <Text style={styles.cityName}>{destination}</Text>
              <Text style={styles.stationName}>South Station</Text>
            </View>
          </View>
        </View>

        {/* Time Information */}
        <View style={styles.timeContainer}>
          <View style={styles.timeSection}>
            <Text style={styles.timeLabel}>Departure</Text>
            <Text style={styles.time}>{departureTime}</Text>
            <Text style={styles.timeDate}>Today, {date}</Text>
          </View>
          <View style={styles.timeSection}>
            <Text style={styles.timeLabel}>Arrival</Text>
            <Text style={styles.time}>{arrivalTime}</Text>
            <Text style={styles.timeDate}>Today, {date}</Text>
          </View>
        </View>

        {/* Bus Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Bus Details</Text>
          <View style={styles.busDetailsContainer}>
            <View style={styles.busIconContainer}>
              <Ionicons name="bus" size={24} color="#4285F4" />
            </View>
            <View style={styles.busInfo}>
              <Text style={styles.busNumber}>{busName}</Text>
              <Text style={styles.busType}>Luxury Coach • AC • WiFi</Text>
            </View>
            <View style={styles.statusContainer}>
              <View style={styles.statusDot} />
              <Text style={styles.statusText}>On Time</Text>
            </View>
          </View>
        </View>

        {/* Selected Seat */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Selected Seat</Text>
          <View style={styles.seatContainer}>
            <View style={styles.seatIcon}>
              <Text style={styles.seatNumber}>{seat}</Text>
            </View>
            <View style={styles.seatInfo}>
              <Text style={styles.seatType}>Window Seat</Text>
              <Text style={styles.seatPosition}>Row 14, Left Side</Text>
            </View>
            <TouchableOpacity onPress={handleSeatChange}>
              <Text style={styles.changeButton}>Change</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Price Details */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Price Details</Text>
          <View style={styles.priceContainer}>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Base Fare</Text>
              <Text style={styles.priceValue}>${baseFare.toFixed(2)}</Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Seat Selection</Text>
              <Text style={styles.priceValue}>${seatSelection.toFixed(2)}</Text>
            </View>
            <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Service Fee</Text>
              <Text style={styles.priceValue}>${serviceFee.toFixed(2)}</Text>
            </View>
            <View style={[styles.priceRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>${total.toFixed(2)}</Text>
            </View>
          </View>
        </View>

        {/* Payment Method */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Payment Method</Text>
          <View style={styles.paymentContainer}>
            <View style={styles.cardContainer}>
              <View style={styles.cardIcon}>
                <Ionicons name="card" size={20} color="#4285F4" />
              </View>
              <View style={styles.cardInfo}>
                <Text style={styles.cardNumber}>•••• 4242</Text>
                <Text style={styles.cardExpiry}>Expires 12/26</Text>
              </View>
            </View>
            <TouchableOpacity onPress={handlePaymentMethodChange}>
              <Text style={styles.changeButton}>Change</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Actions */}
      <View style={styles.bottomContainer}>
        <TouchableOpacity 
          style={styles.confirmButton}
          onPress={handleConfirmPayment}
        >
          <Text style={styles.confirmButtonText}>Confirm & Pay ${total.toFixed(2)}</Text>
        </TouchableOpacity>
        
        <TouchableOpacity 
          style={styles.backLinkButton}
          onPress={handleBack}
        >
          <Text style={styles.backLinkText}>Back</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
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
  headerTitle: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
  },
  routeContainer: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 20,
  },
  routePoint: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  routeDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  routeInfo: {
    flex: 1,
  },
  cityName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  stationName: {
    fontSize: 14,
    color: '#666',
    marginTop: 2,
  },
  routeLine: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingLeft: 6,
    marginVertical: 12,
  },
  dottedLine: {
    width: 2,
    height: 40,
    backgroundColor: '#E0E0E0',
    marginRight: 12,
  },
  durationContainer: {
    flex: 1,
    alignItems: 'flex-end',
  },
  duration: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  direct: {
    fontSize: 12,
    color: '#666',
    marginTop: 2,
  },
  timeContainer: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 20,
  },
  timeSection: {
    flex: 1,
  },
  timeLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  time: {
    fontSize: 18,
    fontWeight: '600',
    color: '#4285F4',
    marginBottom: 2,
  },
  timeDate: {
    fontSize: 12,
    color: '#666',
  },
  section: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  busDetailsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  busIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  busInfo: {
    flex: 1,
  },
  busNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  busType: {
    fontSize: 14,
    color: '#666',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4CAF50',
    marginRight: 6,
  },
  statusText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '500',
  },
  seatContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seatIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#4285F4',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  seatNumber: {
    fontSize: 14,
    fontWeight: '600',
    color: '#fff',
  },
  seatInfo: {
    flex: 1,
  },
  seatType: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  seatPosition: {
    fontSize: 14,
    color: '#666',
  },
  changeButton: {
    fontSize: 14,
    color: '#4285F4',
    fontWeight: '500',
  },
  priceContainer: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 16,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  priceLabel: {
    fontSize: 14,
    color: '#666',
  },
  priceValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
    paddingTop: 12,
    marginTop: 4,
    marginBottom: 0,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  totalValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4285F4',
  },
  paymentContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  cardContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  cardIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  cardInfo: {
    flex: 1,
  },
  cardNumber: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  cardExpiry: {
    fontSize: 14,
    color: '#666',
  },
  bottomContainer: {
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 20,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  confirmButton: {
    backgroundColor: '#4285F4',
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  backLinkButton: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  backLinkText: {
    fontSize: 16,
    color: '#666',
  },
});