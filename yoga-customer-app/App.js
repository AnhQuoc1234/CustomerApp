import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';

// Import Firestore instance from firebase setup
import { db } from './firebase';
import { collection, getDocs } from 'firebase/firestore';

export default function App() {
  // Local state to store class data fetched from Firestore
  const [classes, setClasses] = useState([]);

  // Fetch class data once when the component mounts
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch all documents from the 'classes' collection
        const querySnapshot = await getDocs(collection(db, 'classes'));

        // Map each document into a JS object with its ID
        const data = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }));

        // Store the retrieved data in state
        setClasses(data);
      } catch (error) {
        console.error('Error fetching classes: ', error);
      }
    };

    fetchData();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Available Yoga Classes</Text>

      {/* Render the list of classes using FlatList for performance */}
      <FlatList
        data={classes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.name}>{item.type}</Text>
            <Text>🗓️ {item.day} at {item.time}</Text>
            <Text>⏱ {item.duration} mins</Text>
            <Text>👥 Capacity: {item.capacity}</Text>
            <Text>💰 Price: £{item.price}</Text>
            {/* 📝 Conditionally render description if available */}
            {item.description && <Text>📝 {item.description}</Text>}
          </View>
        )}
      />
    </View>
  );
}

// Styling for the component
const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  card: {
    marginBottom: 16,
    padding: 16,
    borderRadius: 10,
    backgroundColor: '#f3f3f3',
  },
  name: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 4,
  },
});