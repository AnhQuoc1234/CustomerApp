import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { collection, getDocs } from 'firebase/firestore';
import { db } from '../../firebase';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen() {
  const [classes, setClasses] = useState<any[]>([]);

  // Fetch classes from Firestore
  useEffect(() => {
    const fetchClasses = async () => {
      try {
        const snapshot = await getDocs(collection(db, 'classes'));
        const yogaClasses = snapshot.docs.map((doc) => doc.data());
        setClasses(yogaClasses);
      } catch (error) {
        console.error('Error fetching classes:', error);
      }
    };

    fetchClasses();
  }, []);

  // Add class to cart
  const addToCart = async (item: any) => {
    try {
      const cartData = await AsyncStorage.getItem('cart');
      const cart = cartData ? JSON.parse(cartData) : [];
      cart.push(item);
      await AsyncStorage.setItem('cart', JSON.stringify(cart));
      Alert.alert('✅ Added to cart!');
    } catch (error) {
      console.error('Error adding to cart:', error);
    }
  };

  // Render  yoga class card
  const renderClassCard = ({ item }: { item: any }) => (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.type}>{item.type}</Text>
        <TouchableOpacity onPress={() => addToCart(item)}>
          <Text style={styles.plus}>➕</Text>
        </TouchableOpacity>
      </View>
      <Text>📅 {item.day} at {item.time}</Text>
      <Text>⏱ {item.duration}</Text>
      <Text>👥 Capacity: {item.capacity}</Text>
      <Text>💰 Price: {item.price}</Text>
      <Text>📝 {item.description}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Yoga Classes of Week</Text>
      <FlatList
        data={classes}
        keyExtractor={(item, index) => index.toString()}
        renderItem={renderClassCard}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: '#fff',
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#f1f1f1',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 6,
  },
  type: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  plus: {
    fontSize: 18,
  },
});

