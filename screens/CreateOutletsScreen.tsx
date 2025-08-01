import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/types';
import { BASE_URL } from '../constants';




export default function CreateOutletScreen() {
const navigation = useNavigation<StackNavigationProp<RootStackParamList>>();
  const [namaLaundry, setNamaLaundry] = useState('');
  const [alamat, setAlamat] = useState('');
  const [noTelepon, setNoTelepon] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = async () => {
    if (!namaLaundry || !alamat || !noTelepon) {
      Alert.alert('Validasi', 'Isi semua data yang dibutuhkan.');
      return;
    }

    try {
      const token = await AsyncStorage.getItem('userToken');
      await axios.post(
        `${BASE_URL}/outlets`,
        {
          nama_laundry: namaLaundry,
          alamat,
          no_telepon: noTelepon,
          email,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: 'application/json',
          },
        },
      );

      Alert.alert('Sukses', 'Outlet berhasil dibuat!');
      navigation.replace('Home');
    } catch (error: any) {
      console.error(error.response?.data || error.message);
      Alert.alert(
        'Error',
        error.response?.data?.message || 'Terjadi kesalahan',
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Buat Outlet Laundry</Text>

      <TextInput
        style={styles.input}
        placeholder="Nama Laundry"
        value={namaLaundry}
        onChangeText={setNamaLaundry}
      />
      <TextInput
        style={styles.input}
        placeholder="Alamat"
        value={alamat}
        onChangeText={setAlamat}
      />
      <TextInput
        style={styles.input}
        placeholder="No Telepon"
        value={noTelepon}
        onChangeText={setNoTelepon}
      />
      <TextInput
        style={styles.input}
        placeholder="Email (Opsional)"
        value={email}
        onChangeText={setEmail}
      />

      <Button title="Simpan Outlet" onPress={handleSubmit} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  title: { fontSize: 20, marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: '#aaa',
    borderRadius: 5,
    marginBottom: 15,
    padding: 10,
  },
});
