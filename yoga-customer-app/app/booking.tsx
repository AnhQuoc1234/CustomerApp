import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import { useLocalSearchParams } from 'expo-router'; // 🔍 To get params from route
import { db, addDoc, collection } from '../firebase'; // 🔗 Firebase setup

export default function BookingScreen() {
  // Retrieve className and time passed via URL or navigation
  const { className, time } = useLocalSearchParams();

  // Local state to capture user's email
  const [email, setEmail] = useState('');

  // Booking submission handler
  const handleBooking = async () => {
    // Ensure email is entered before submitting
    if (!email) return Alert.alert("Enter email to book");

    try {
      // Add booking to the "bookings" collection in Firestore
      await addDoc(collection(db, "bookings"), {
        email,
        className,
        time,
        timestamp: new Date().toISOString(), 
      });

      Alert.alert("Booking successful!");
    } catch (err) {
      console.error(err);
      Alert.alert("Booking failed.");
    }
  };

  //  booking form UI
  return (
    <View style={{ padding: 20 }}>
      <Text>Class: {className}</Text>
      <Text>Time: {time}</Text>

      <TextInput
        placeholder="Your email"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, marginVertical: 10, padding: 8 }}
      />

      <Button title="Confirm Booking" onPress={handleBooking} />
    </View>
  );
}