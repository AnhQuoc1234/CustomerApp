import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
} from 'react-native';

// Firestore methods for querying bookings
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../../firebase'; 

export default function MyBookingsScreen() {
  // Local state to store user's bookings
  const [bookings, setBookings] = useState<any[]>([]);

  // Fetch user's bookings from Firestore on component mount
  useEffect(() => {
    const fetchBookings = async () => {
      try {
        // Query the "bookings" collection where userEmail matches
        const q = query(
          collection(db, 'bookings'),
          where('userEmail', '==', 'test@example.com') // 
        );

        const snapshot = await getDocs(q);

        // Convert query results into array of booking data
        const userBookings = snapshot.docs.map(doc => doc.data());

        setBookings(userBookings); // 🟨 Update state
      } catch (error) {
        console.error('Error fetching bookings:', error);
      }
    };

    fetchBookings();
  }, []);

  // Define how each booking item is displayed
  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <Text style={styles.title}>{item.type}</Text>
      <Text>{item.day} at {item.time}</Text>
      <Text>💰 {item.price}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>📋 My Bookings</Text>

      {/* Display all fetched bookings */}
      <FlatList
        data={bookings}
        keyExtractor={(item, index) => index.toString()} // 🔑 Use index as fallback key
        renderItem={renderItem}
      />
    </View>
  );
}

// Basic styles for layout and UI
const styles = StyleSheet.create({
  container: {
    padding: 20,
    flex: 1,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  card: {
    padding: 12,
    marginBottom: 10,
    backgroundColor: '#eee',
    borderRadius: 8,
  },
  title: {
    fontWeight: 'bold',
  },
});