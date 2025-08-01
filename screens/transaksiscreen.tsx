import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const TransaksiScreen = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Transaksi Baru</Text>
      <Text style={styles.subtitle}>
        Silakan pilih atau masukkan detail transaksi pelanggan.
      </Text>

      {/* TODO: Tambahkan form input pelanggan / layanan di sini */}
    </View>
  );
};

export default TransaksiScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
    padding: 20,
    justifyContent: 'flex-start',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#1A202C',
    fontFamily: 'Poppins-SemiBold',
  },
  subtitle: {
    fontSize: 14,
    color: '#4A5568',
    fontFamily: 'Poppins-Regular',
  },
});
