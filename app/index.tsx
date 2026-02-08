import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { Link } from 'expo-router';
import ThemedView from '../components/ThemedView';

export default function Index() {
  return (
    <ThemedView style={styles.container}>
      <Image source={{uri: 'https://picsum.photos/200/300'}} style={styles.image} />
      <Text style={styles.title}>Hello World</Text>
      <Link href="/about" style={styles.button}>About</Link>
      <Link href="/profile" style={styles.button}>Profile</Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title:{
    fontWeight: 'bold',
    fontSize: 20,
    color: 'black',
  },
  image: {
    width: 200,
    height: 200,
    borderRadius: 100,
  },
  button: {
    backgroundColor: 'blue',
    padding: 10,
    borderRadius: 5,
    color: 'white',
  }
});