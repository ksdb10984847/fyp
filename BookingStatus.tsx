import React from 'react';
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

interface BookingStatusProps {
  route?: {
    params?: {
      busName?: string;
      price?: string;
      origin?: string;
      destination?: string;
      date?: string;
      seat?: string;
      departureTime?: string;
      total?: number;
    };
  };
  navigation?: {
    goBack: () => void;
    navigate: (screen: string, params?: any) => void;
    reset: (options: any) => void;
  };
}

export default function BookingStatus({ route, navigation }: BookingStatusProps) {
  const params = route?.params || {};
  const {
    busName = 'Express AC',
    price = '$45.00',
    origin = 'New York',
    destination = 'Boston',
    date = 'Dec 25, 2024',
    seat = 'A12',
    departureTime = '09:30 AM',
    total = 45.00
  } = params;

  const bookingReference = 'BUS2024-001234';

  const handleTrackBus = () => {
    console.log('Track bus functionality');
    // Navigate to bus tracking screen
    // navigation?.navigate('BusTracking', { bookingReference });
  };

  const handleBackToDashboard = () => {
    // Reset navigation to main app and go to home
    navigation?.reset({
      index: 0,
      routes: [{ name: 'MainApp' }],
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#fff" />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity 
          style={styles.backButton}
          onPress={() => navigation?.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Booking Status</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Success Icon */}
        <View style={styles.successContainer}>
          <View style={styles.successIcon}>
            <Ionicons name="checkmark" size={48} color="#fff" />
          </View>
          <Text style={styles.successTitle}>Booking Confirmed!</Text>
          <Text style={styles.successSubtitle}>
            Your bus ticket has been successfully booked
          </Text>
        </View>

        {/* Ticket Section */}
        <View style={styles.ticketContainer}>
          <View style={styles.ticketHeader}>
            <Text style={styles.ticketTitle}>Your Ticket</Text>
          </View>
          
          <View style={styles.ticketContent}>
            {/* QR Code Placeholder */}
            <View style={styles.qrCodeContainer}>
              <View style={styles.qrCodePlaceholder}>
                <View style={styles.qrCodeGrid}>
                  {Array.from({ length: 64 }).map((_, index) => (
                    <View 
                      key={index} 
                      style={[
                        styles.qrCodeDot,
                        Math.random() > 0.5 ? styles.qrCodeDotFilled : styles.qrCodeDotEmpty
                      ]} 
                    />
                  ))}
                </View>
              </View>
              <Text style={styles.bookingId}>Booking ID</Text>
              <Text style={styles.bookingReference}>{bookingReference}</Text>
            </View>
          </View>
        </View>

        {/* Trip Details */}
        <View style={styles.detailsContainer}>
          <Text style={styles.detailsTitle}>Trip Details</Text>
          
          <View style={styles.detailItem}>
            <View style={styles.detailIcon}>
              <Ionicons name="location" size={16} color="#4285F4" />
            </View>
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Route</Text>
              <Text style={styles.detailValue}>{origin} → {destination}</Text>
            </View>
          </View>

          <View style={styles.detailItem}>
            <View style={styles.detailIcon}>
              <Ionicons name="calendar" size={16} color="#4285F4" />
            </View>
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Date & Time</Text>
              <Text style={styles.detailValue}>{date} - {departureTime}</Text>
            </View>
          </View>

          <View style={styles.detailItem}>
            <View style={styles.detailIcon}>
              <Ionicons name="airplane" size={16} color="#4285F4" />
            </View>
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Seat</Text>
              <Text style={styles.detailValue}>{seat}</Text>
            </View>
          </View>

          <View style={styles.detailItem}>
            <View style={styles.detailIcon}>
              <Ionicons name="bus" size={16} color="#4285F4" />
            </View>
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Bus Type</Text>
              <Text style={styles.detailValue}>{busName}</Text>
            </View>
          </View>

          <View style={styles.detailItem}>
            <View style={styles.detailIcon}>
              <Ionicons name="card" size={16} color="#4CAF50" />
            </View>
            <View style={styles.detailContent}>
              <Text style={styles.detailLabel}>Total Paid</Text>
              <Text style={[styles.detailValue, styles.totalPaid]}>${total.toFixed(2)}</Text>
            </View>
          </View>
        </View>

        {/* Action Buttons */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity 
            style={styles.trackButton}
            onPress={handleTrackBus}
          >
            <Ionicons name="location" size={20} color="#fff" />
            <Text style={styles.trackButtonText}>Track My Bus</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.dashboardButton}
            onPress={handleBackToDashboard}
          >
            <Ionicons name="home" size={20} color="#333" />
            <Text style={styles.dashboardButtonText}>Back to Dashboard</Text>
          </TouchableOpacity>
        </View>

        {/* Important Notes */}
        <View style={styles.notesContainer}>
          <View style={styles.notesHeader}>
            <Ionicons name="information-circle" size={20} color="#4285F4" />
            <Text style={styles.notesTitle}>Important Notes</Text>
          </View>
          
          <View style={styles.notesList}>
            <View style={styles.noteItem}>
              <Text style={styles.noteBullet}>•</Text>
              <Text style={styles.noteText}>
                Please arrive 15 minutes before departure
              </Text>
            </View>
            
            <View style={styles.noteItem}>
              <Text style={styles.noteBullet}>•</Text>
              <Text style={styles.noteText}>
                Show this QR code to the driver
              </Text>
            </View>
            
            <View style={styles.noteItem}>
              <Text style={styles.noteBullet}>•</Text>
              <Text style={styles.noteText}>
                Keep your ID ready for verification
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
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
  successContainer: {
    alignItems: 'center',
    paddingVertical: 40,
    backgroundColor: '#fff',
    marginBottom: 20,
  },
  successIcon: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#4CAF50',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
  },
  successTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#333',
    marginBottom: 8,
  },
  successSubtitle: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    paddingHorizontal: 40,
  },
  ticketContainer: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 12,
    marginBottom: 20,
    overflow: 'hidden',
  },
  ticketHeader: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  ticketTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#666',
    textAlign: 'center',
  },
  ticketContent: {
    padding: 20,
    alignItems: 'center',
  },
  qrCodeContainer: {
    alignItems: 'center',
  },
  qrCodePlaceholder: {
    width: 120,
    height: 120,
    backgroundColor: '#f8f9fa',
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  qrCodeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    width: 80,
    height: 80,
  },
  qrCodeDot: {
    width: 10,
    height: 10,
    margin: 0,
  },
  qrCodeDotFilled: {
    backgroundColor: '#333',
  },
  qrCodeDotEmpty: {
    backgroundColor: 'transparent',
  },
  bookingId: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  bookingReference: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    letterSpacing: 1,
  },
  detailsContainer: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  detailsTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    marginBottom: 20,
  },
  detailItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  detailIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#E3F2FD',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  detailContent: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
  },
  totalPaid: {
    color: '#4CAF50',
    fontWeight: '600',
  },
  actionsContainer: {
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  trackButton: {
    backgroundColor: '#4285F4',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 8,
    marginBottom: 12,
  },
  trackButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginLeft: 8,
  },
  dashboardButton: {
    backgroundColor: '#f8f9fa',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 16,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  dashboardButtonText: {
    color: '#333',
    fontSize: 16,
    fontWeight: '500',
    marginLeft: 8,
  },
  notesContainer: {
    backgroundColor: '#E3F2FD',
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  notesHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  notesTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginLeft: 8,
  },
  notesList: {
    paddingLeft: 8,
  },
  noteItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  noteBullet: {
    fontSize: 16,
    color: '#666',
    marginRight: 8,
    marginTop: 2,
  },
  noteText: {
    fontSize: 14,
    color: '#666',
    flex: 1,
    lineHeight: 20,
  },
});