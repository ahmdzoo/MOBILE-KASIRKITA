import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Modal,
  StyleSheet,
} from 'react-native';
import axios from 'axios';
import { BASE_URL } from '../constants';
import AsyncStorage from '@react-native-async-storage/async-storage';
interface Outlet {
  id: number;
  nama_laundry: string;
  alamat: string;
  no_telepon: string;
  email: string;
  logo: string | null;
}

export default function PemilikOutletsScreen() {
  const [outlets, setOutlets] = useState<Outlet[]>([]);
  const [selectedOutlet, setSelectedOutlet] = useState<Outlet | null>(null);
  const [modalVisible, setModalVisible] = useState(false);

  useEffect(() => {
    fetchOutlets();
  }, []);

const fetchOutlets = async () => {
  try {
    const token = await AsyncStorage.getItem('userToken');
    if (!token) {
      console.error('Token tidak ditemukan');
      return;
    }

    const res = await axios.get(`${BASE_URL}/outlet/owned`, {
      headers: {
        Authorization: `Bearer ${token}`,
        Accept: 'application/json',
      },
    });

    setOutlets(res.data.data);
  } catch (err) {
    if (err instanceof Error) {
      console.error('Gagal mengambil data outlet:', err.message);
    } else {
      console.error('Terjadi error yang tidak diketahui:', err);
    }
  }
};


  const openModal = (outlet: Outlet) => {
    setSelectedOutlet(outlet);
    setModalVisible(true);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Daftar Outlet Anda</Text>
      <FlatList
        data={outlets}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity style={styles.card} onPress={() => openModal(item)}>
            <Text style={styles.nama}>{item.nama_laundry}</Text>
            <Text style={styles.alamat}>{item.alamat}</Text>
          </TouchableOpacity>
        )}
      />

      {/* Modal Detail Outlet */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            {selectedOutlet && (
              <>
                <Text style={styles.modalTitle}>
                  {selectedOutlet.nama_laundry}
                </Text>
                <Text>Alamat: {selectedOutlet.alamat}</Text>
                <Text>No Telepon: {selectedOutlet.no_telepon}</Text>
                <Text>Email: {selectedOutlet.email || '-'}</Text>
                <TouchableOpacity
                  onPress={() => setModalVisible(false)}
                  style={styles.closeButton}
                >
                  <Text style={{ color: '#fff' }}>Tutup</Text>
                </TouchableOpacity>
              </>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, flex: 1 },
  header: { fontSize: 20, fontWeight: 'bold', marginBottom: 10 },
  card: {
    backgroundColor: '#e6f2ff',
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
  },
  nama: { fontSize: 16, fontWeight: 'bold' },
  alamat: { fontSize: 14, color: '#666' },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContainer: {
    backgroundColor: '#fff',
    width: '80%',
    borderRadius: 12,
    padding: 20,
  },
  modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10 },
  closeButton: {
    marginTop: 20,
    backgroundColor: '#007AFF',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
  },
});
