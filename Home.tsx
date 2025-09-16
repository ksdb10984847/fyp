import React from 'react';
import {
  StyleSheet,
  Text,
  View,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import MapView from 'react-native-maps';

const { width, height } = Dimensions.get('window');

export default function Home() {
  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity>
          <Ionicons name="menu" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>SwiftTrack</Text>
        <View style={styles.notificationContainer}>
          <TouchableOpacity>
            <Ionicons name="notifications" size={24} color="#333" />
            <View style={styles.notificationDot} />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Map Section */}
        <View style={styles.mapContainer}>
          <MapView
            style={styles.map}
            initialRegion={{
              latitude: 37.78825,
              longitude: -122.4324,
              latitudeDelta: 0.0922,
              longitudeDelta: 0.0421,
            }}
          />
          {/* Location Button */}
          <TouchableOpacity style={styles.locationButton}>
            <Ionicons name="locate" size={24} color="#4A90E2" />
          </TouchableOpacity>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity style={[styles.actionCard, { backgroundColor: '#E3F2FD' }]}>
              <View style={[styles.actionIcon, { backgroundColor: '#4A90E2' }]}>
                <Ionicons name="car-sport" size={24} color="white" />
              </View>
              <Text style={styles.actionTitle}>Book a</Text>
              <Text style={styles.actionTitle}>Seat</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.actionCard, { backgroundColor: '#E8F5E8' }]}>
              <View style={[styles.actionIcon, { backgroundColor: '#4CAF50' }]}>
                <Ionicons name="bus" size={24} color="white" />
              </View>
              <Text style={styles.actionTitle}>Track a</Text>
              <Text style={styles.actionTitle}>Bus</Text>
            </TouchableOpacity>

            <TouchableOpacity style={[styles.actionCard, { backgroundColor: '#FFF3E0' }]}>
              <View style={[styles.actionIcon, { backgroundColor: '#FF9800' }]}>
                <Ionicons name="card" size={24} color="white" />
              </View>
              <Text style={styles.actionTitle}>Pay Fare</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Upcoming Trip */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Upcoming Trip</Text>
          <View style={styles.tripCard}>
            <View style={styles.tripHeader}>
              <View style={styles.tripIcon}>
                <Ionicons name="bus" size={24} color="#4A90E2" />
              </View>
              <View style={styles.tripInfo}>
                <Text style={styles.tripRoute}>Route 42 - Pokuase</Text>
                <Text style={styles.tripSeat}>Seat A12</Text>
              </View>
              <View style={styles.tripTime}>
                <Text style={styles.etaLabel}>ETA: 8 min</Text>
                <Text style={styles.time}>3:45 PM</Text>
              </View>
            </View>
            <View style={styles.tripActions}>
              <TouchableOpacity style={styles.cancelButton}>
                <Text style={styles.cancelText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.detailsButton}>
                <Text style={styles.detailsText}>View Details</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Suggested Destinations */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Suggested Destinations</Text>
          
          <TouchableOpacity style={styles.destinationCard}>
            <View style={styles.destinationIcon}>
              <Ionicons name="school" size={24} color="#666" />
            </View>
            <View style={styles.destinationInfo}>
              <Text style={styles.destinationTitle}>Back to Campus</Text>
              <Text style={styles.destinationSubtitle}>University District • Route 15, 42</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#ccc" />
          </TouchableOpacity>

          <TouchableOpacity style={styles.destinationCard}>
            <View style={styles.destinationIcon}>
              <Ionicons name="home" size={24} color="#666" />
            </View>
            <View style={styles.destinationInfo}>
              <Text style={styles.destinationTitle}>Home</Text>
              <Text style={styles.destinationSubtitle}>Residential Area • Route 23</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#ccc" />
          </TouchableOpacity>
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
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  notificationContainer: {
    position: 'relative',
  },
  notificationDot: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 8,
    height: 8,
    backgroundColor: '#ff4444',
    borderRadius: 4,
  },
  content: {
    flex: 1,
  },
  mapContainer: {
    height: 250,
    position: 'relative',
    marginBottom: 20,
  },
  map: {
    flex: 1,
  },
  locationButton: {
    position: 'absolute',
    bottom: 20,
    right: 20,
    width: 50,
    height: 50,
    backgroundColor: 'white',
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  section: {
    paddingHorizontal: 20,
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  actionCard: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 20,
    borderRadius: 15,
    marginHorizontal: 5,
  },
  actionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionTitle: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    textAlign: 'center',
  },
  tripCard: {
    backgroundColor: 'white',
    borderRadius: 15,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  tripHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  tripIcon: {
    width: 40,
    height: 40,
    backgroundColor: '#E3F2FD',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  tripInfo: {
    flex: 1,
  },
  tripRoute: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 2,
  },
  tripSeat: {
    fontSize: 14,
    color: '#666',
  },
  tripTime: {
    alignItems: 'flex-end',
  },
  etaLabel: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '500',
  },
  time: {
    fontSize: 14,
    color: '#333',
    fontWeight: '500',
  },
  tripActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 12,
    marginRight: 10,
    backgroundColor: '#FFE5E5',
    borderRadius: 8,
    alignItems: 'center',
  },
  cancelText: {
    color: '#d32f2f',
    fontWeight: '500',
  },
  detailsButton: {
    flex: 1,
    paddingVertical: 12,
    marginLeft: 10,
    backgroundColor: '#4A90E2',
    borderRadius: 8,
    alignItems: 'center',
  },
  detailsText: {
    color: 'white',
    fontWeight: '500',
  },
  destinationCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 1,
    elevation: 1,
  },
  destinationIcon: {
    width: 40,
    height: 40,
    backgroundColor: '#f5f5f5',
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  destinationInfo: {
    flex: 1,
  },
  destinationTitle: {
    fontSize: 16,
    fontWeight: '500',
    color: '#333',
    marginBottom: 2,
  },
  destinationSubtitle: {
    fontSize: 14,
    color: '#666',
  },
});