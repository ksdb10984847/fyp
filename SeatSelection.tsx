import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  SafeAreaView,
  TouchableOpacity,
  StatusBar,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const { width } = Dimensions.get('window');

interface Seat {
  id: string;
  row: string;
  number: string;
  status: 'available' | 'selected' | 'booked';
}

interface SeatSelectionProps {
  route?: {
    params?: {
      busName?: string;
      price?: string;
      origin?: string;
      destination?: string;
      date?: string;
    };
  };
  navigation?: {
    goBack: () => void;
    navigate: (screen: string, params?: any) => void;
  };
}

export default function SeatSelection({ route, navigation }: SeatSelectionProps) {
  const params = route?.params || {};
  const {
    busName = 'MetroBus 24',
    price = '₹1,200',
    origin = 'Mumbai',
    destination = 'Delhi',
    date = 'Dec 25'
  } = params;

  const [selectedSeat, setSelectedSeat] = useState<string | null>('A2');

  // Initialize seats data
  const [seats, setSeats] = useState<Seat[]>([
    // Left side seats
    { id: 'A1', row: 'A', number: '1', status: 'available' },
    { id: 'B1', row: 'B', number: '1', status: 'available' },
    { id: 'A2', row: 'A', number: '2', status: 'selected' },
    { id: 'B2', row: 'B', number: '2', status: 'available' },
    { id: 'A3', row: 'A', number: '3', status: 'available' },
    { id: 'B3', row: 'B', number: '3', status: 'booked' },
    { id: 'A4', row: 'A', number: '4', status: 'available' },
    { id: 'B4', row: 'B', number: '4', status: 'available' },
    { id: 'A5', row: 'A', number: '5', status: 'available' },
    { id: 'B5', row: 'B', number: '5', status: 'available' },
    { id: 'A6', row: 'A', number: '6', status: 'available' },
    { id: 'B6', row: 'B', number: '6', status: 'available' },
    
    // Right side seats
    { id: 'C1', row: 'C', number: '1', status: 'booked' },
    { id: 'D1', row: 'D', number: '1', status: 'available' },
    { id: 'C2', row: 'C', number: '2', status: 'available' },
    { id: 'D2', row: 'D', number: '2', status: 'booked' },
    { id: 'C3', row: 'C', number: '3', status: 'available' },
    { id: 'D3', row: 'D', number: '3', status: 'available' },
    { id: 'C4', row: 'C', number: '4', status: 'booked' },
    { id: 'D4', row: 'D', number: '4', status: 'available' },
    { id: 'C5', row: 'C', number: '5', status: 'available' },
    { id: 'D5', row: 'D', number: '5', status: 'available' },
    { id: 'C6', row: 'C', number: '6', status: 'booked' },
    { id: 'D6', row: 'D', number: '6', status: 'booked' },
  ]);

  const handleSeatPress = (seatId: string) => {
    const seat = seats.find(s => s.id === seatId);
    if (seat?.status === 'booked') return;

    setSeats(prevSeats =>
      prevSeats.map(s => {
        if (s.id === seatId) {
          const newStatus = s.status === 'selected' ? 'available' : 'selected';
          if (newStatus === 'selected') {
            setSelectedSeat(seatId);
          } else if (selectedSeat === seatId) {
            setSelectedSeat(null);
          }
          return { ...s, status: newStatus };
        } else if (s.status === 'selected') {
          return { ...s, status: 'available' };
        }
        return s;
      })
    );
  };

  const getSeatStyle = (status: string) => {
    switch (status) {
      case 'selected':
        return [styles.seat, styles.selectedSeat];
      case 'booked':
        return [styles.seat, styles.bookedSeat];
      default:
        return [styles.seat, styles.availableSeat];
    }
  };

  const getSeatTextStyle = (status: string) => {
    switch (status) {
      case 'selected':
        return styles.selectedSeatText;
      case 'booked':
        return styles.bookedSeatText;
      default:
        return styles.availableSeatText;
    }
  };

  const renderSeat = (seat: Seat, isLeftSide: boolean = true) => (
    <TouchableOpacity
      key={seat.id}
      style={getSeatStyle(seat.status)}
      onPress={() => handleSeatPress(seat.id)}
      disabled={seat.status === 'booked'}
    >
      <Text style={getSeatTextStyle(seat.status)}>{seat.id}</Text>
    </TouchableOpacity>
  );

  const renderSeatRow = (rowNumber: number) => {
    const leftSeats = seats.filter(seat => 
      ['A', 'B'].includes(seat.row) && seat.number === rowNumber.toString()
    );
    const rightSeats = seats.filter(seat => 
      ['C', 'D'].includes(seat.row) && seat.number === rowNumber.toString()
    );

    return (
      <View key={rowNumber} style={styles.seatRow}>
        <View style={styles.leftSeats}>
          {leftSeats.map(seat => renderSeat(seat, true))}
        </View>
        <View style={styles.aisle} />
        <View style={styles.rightSeats}>
          {rightSeats.map(seat => renderSeat(seat, false))}
        </View>
      </View>
    );
  };

  const handleConfirmSeat = () => {
    if (selectedSeat && navigation) {
      navigation.navigate('BookingSummary', {
        seat: selectedSeat,
        price,
        busName,
        origin,
        destination,
        date,
        departureTime: '08:30 AM',
        arrivalTime: '01:00 PM'
      });
    }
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
        <Text style={styles.headerTitle}>Select Seat</Text>
        <View style={styles.placeholder} />
      </View>

      {/* Trip Info */}
      <View style={styles.tripInfo}>
        <Text style={styles.route}>{origin} → {destination}</Text>
        <Text style={styles.date}>{date}</Text>
        <Text style={styles.tripPrice}>{price}</Text>
      </View>

      {/* Bus Layout */}
      <View style={styles.busContainer}>
        {/* Driver Section */}
        <View style={styles.driverSection}>
          <View style={styles.driverIcon}>
            <Ionicons name="person" size={20} color="#666" />
            <Text style={styles.driverText}>Driver</Text>
          </View>
        </View>

        {/* Seats */}
        <View style={styles.seatsContainer}>
          {[1, 2, 3, 4, 5, 6].map(rowNumber => renderSeatRow(rowNumber))}
        </View>
      </View>

      {/* Legend */}
      <View style={styles.legend}>
        <View style={styles.legendItem}>
          <View style={[styles.legendSeat, styles.availableSeat]} />
          <Text style={styles.legendText}>Available</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendSeat, styles.selectedSeat]} />
          <Text style={styles.legendText}>Selected</Text>
        </View>
        <View style={styles.legendItem}>
          <View style={[styles.legendSeat, styles.bookedSeat]} />
          <Text style={styles.legendText}>Booked</Text>
        </View>
      </View>

      {/* Selected Seat Info */}
      {selectedSeat && (
        <View style={styles.selectedSeatInfo}>
          <View style={styles.selectedSeatDetails}>
            <Text style={styles.selectedSeatLabel}>Selected Seat:</Text>
            <Text style={styles.selectedSeatNumber}>{selectedSeat}</Text>
          </View>
          <Text style={styles.selectedSeatPrice}>{price}</Text>
        </View>
      )}

      {/* Confirm Button */}
      <TouchableOpacity 
        style={[styles.confirmButton, !selectedSeat && styles.confirmButtonDisabled]}
        onPress={handleConfirmSeat}
        disabled={!selectedSeat}
      >
        <Text style={styles.confirmButtonText}>Confirm Seat</Text>
      </TouchableOpacity>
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
  tripInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: '#fff',
    marginBottom: 16,
  },
  route: {
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  date: {
    fontSize: 14,
    color: '#666',
    marginRight: 16,
  },
  tripPrice: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4285F4',
  },
  busContainer: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  driverSection: {
    alignItems: 'flex-end',
    marginBottom: 24,
    paddingRight: 20,
  },
  driverIcon: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
  },
  driverText: {
    marginLeft: 4,
    fontSize: 12,
    color: '#666',
  },
  seatsContainer: {
    alignItems: 'center',
  },
  seatRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  leftSeats: {
    flexDirection: 'row',
  },
  rightSeats: {
    flexDirection: 'row',
  },
  aisle: {
    width: 24,
  },
  seat: {
    width: 32,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginHorizontal: 2,
    borderWidth: 1,
  },
  availableSeat: {
    backgroundColor: '#E8F5E8',
    borderColor: '#4CAF50',
  },
  selectedSeat: {
    backgroundColor: '#4285F4',
    borderColor: '#4285F4',
  },
  bookedSeat: {
    backgroundColor: '#F5F5F5',
    borderColor: '#BDBDBD',
  },
  availableSeatText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#4CAF50',
  },
  selectedSeatText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#fff',
  },
  bookedSeatText: {
    fontSize: 10,
    fontWeight: '600',
    color: '#BDBDBD',
  },
  legend: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: 16,
    marginBottom: 16,
  },
  legendItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 12,
  },
  legendSeat: {
    width: 16,
    height: 16,
    borderRadius: 4,
    marginRight: 6,
    borderWidth: 1,
  },
  legendText: {
    fontSize: 12,
    color: '#666',
  },
  selectedSeatInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#E3F2FD',
    marginHorizontal: 16,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  selectedSeatDetails: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  selectedSeatLabel: {
    fontSize: 14,
    color: '#666',
    marginRight: 8,
  },
  selectedSeatNumber: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4285F4',
  },
  selectedSeatPrice: {
    fontSize: 16,
    fontWeight: '700',
    color: '#4285F4',
  },
  confirmButton: {
    backgroundColor: '#4285F4',
    marginHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 16,
  },
  confirmButtonDisabled: {
    backgroundColor: '#BDBDBD',
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});