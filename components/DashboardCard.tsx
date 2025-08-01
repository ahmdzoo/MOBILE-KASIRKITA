// src/components/DashboardCard.tsx
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

interface Props {
  title: string;
  count: number;
}

export default function DashboardCard({ title, count }: Props) {
  return (
    <View style={styles.card}>
      <Text style={styles.count}>{count}</Text>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 100,
    height: 80,
    backgroundColor: '#E5F3FF',
    borderRadius: 10,
    marginRight: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  count: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#007AFF',
  },
  title: {
    fontSize: 12,
    color: '#555',
  },
});
