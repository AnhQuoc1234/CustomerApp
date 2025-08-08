import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Button,
  FlatList,
  Alert,
  StyleSheet,
} from 'react-native';

// AsyncStorage for storing cart locally
import AsyncStorage from '@react-native-async-storage/async-storage';

// Firestore methods to save bookings
import { collection, addDoc } from 'firebase/firestore';
import { db } from '../../firebase';

export default function CartScreen() {
  // State to hold cart items
  const [cart, setCart] = useState<any[]>([]);

  // Load cart from local storage when the component mounts
  useEffect(() => {
    const fetchCart = async () => {
      const data = await AsyncStorage.getItem('cart');
      if (data) setCart(JSON.parse(data)); 
    };
    fetchCart();
  }, []);

  //  Submit cart items to Firestore 'bookings' collection
  const submitBookings = async () => {
    try {
      // Loop through all items in cart and upload them to Firestore
      await Promise.all(
        cart.map((yogaClass) =>
          addDoc(collection(db, 'bookings'), {
            ...yogaClass,                     
            userEmail: 'test@example.com',  
          })
        )
      );

      // Clear local cart storage and state
      await AsyncStorage.removeItem('cart');
      setCart([]);
      Alert.alert('🎉 All bookings submitted!');
    } catch (e) {
      console.error('Error submitting bookings:', e);
      Alert.alert('Failed to submit bookings');
    }
  };

  // UI for each class in the cart
  const renderItem = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <Text style={styles.title}>{item.type}</Text>
      <Text>{item.day} at {item.time}</Text>
      <Text>💰 {item.price}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Your Cart</Text>

      {/* Show all cart items */}
      <FlatList
        data={cart}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderItem}
      />

      {/* Submit cart button */}
      <Button title="Submit Booking" onPress={submitBookings} />
    </View>
  );
}

// Styling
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