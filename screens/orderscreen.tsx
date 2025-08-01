import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
  Dimensions,
} from 'react-native';
import { useNavigation, useRoute } from '@react-navigation/native';
import type { RouteProp } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';

type OrdersScreenProps = {
  isFromTab?: boolean;
};

const categories = [
  'Konfirmasi',
  'Penjemputan',
  'Validasi',
  'Antrian',
  'Proses',
  'Siap Ambil',
  'Siap Antar',
] as const;

type Category = (typeof categories)[number];

type OrderItem = {
  id: string;
  nama: string;
  layanan: string;
  waktu: string;
};

type OrdersByStatus = {
  [key in Category]: OrderItem[];
};

const dummyOrders: OrdersByStatus = {
  Konfirmasi: [
    { id: 'K001', nama: 'Budi', layanan: 'Cuci Kering', waktu: '10:00' },
  ],
  Penjemputan: [
    { id: 'P001', nama: 'Siti', layanan: 'Setrika', waktu: '11:00' },
  ],
  Validasi: [
    { id: 'V001', nama: 'Agus', layanan: 'Cuci Basah', waktu: '12:00' },
  ],
  Antrian: [
    { id: 'A001', nama: 'Dina', layanan: 'Cuci Kering', waktu: '13:00' },
    { id: 'A002', nama: 'Rina', layanan: 'Setrika', waktu: '13:15' },
  ],
  Proses: [
    { id: 'PR001', nama: 'Eko', layanan: 'Cuci Kering', waktu: '14:00' },
  ],
  'Siap Ambil': [
    { id: 'SA001', nama: 'Fajar', layanan: 'Setrika', waktu: '15:00' },
  ],
  'Siap Antar': [
    { id: 'SANT001', nama: 'Lina', layanan: 'Cuci Basah', waktu: '16:00' },
  ],
};

const { width } = Dimensions.get('window');
const tabWidth = 90;

const OrdersScreen: React.FC<OrdersScreenProps> = ({ isFromTab = false }) => {
  const route = useRoute<RouteProp<RootStackParamList, 'OrderScreen'>>();
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const statusParam = route.params?.status ?? 'Antrian';
  const initialTab: Category = categories.includes(statusParam as Category)
    ? (statusParam as Category)
    : 'Antrian';

  const [activeTab, setActiveTab] = useState<Category>(initialTab);
  const orders = dummyOrders[activeTab];
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    setActiveTab(initialTab);
    const index = categories.findIndex(cat => cat === initialTab);
    if (index !== -1 && scrollViewRef.current) {
      scrollViewRef.current.scrollTo({ x: index * tabWidth, animated: true });
    }
  }, [initialTab]);

  const handleBack = () => {
    if (isFromTab) {
      navigation.reset({
        index: 0,
        routes: [{ name: 'BottomTabs' }],
      });
    } else {
      navigation.goBack();
    }
  };

  return (
    <View style={styles.container}>
      {/* Top Bar */}
      <View style={styles.topBar}>
        <Image
          source={require('../assets/icons/LOGODASHBOARD.png')}
          style={styles.logo}
        />
        <TouchableOpacity>
          <Image
            source={require('../assets/icons/NOTIF.png')}
            style={styles.notifIcon}
          />
        </TouchableOpacity>
      </View>

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Hai, Ahmad Laundry</Text>
        <Text style={styles.subtitle}>Ini status orderan kamu</Text>
      </View>

      {/* Content Box */}
      <View style={styles.contentBox}>
        <View style={styles.tabsWrapper}>
          <View style={styles.tabsRow}>
            <TouchableOpacity onPress={handleBack} style={styles.backButton}>
              <Image
                source={require('../assets/icons/BACK.png')}
                style={styles.backIcon}
              />
            </TouchableOpacity>
            <ScrollView
              ref={scrollViewRef}
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.tabContainer}
            >
              {categories.map(item => (
                <TouchableOpacity
                  key={item}
                  style={styles.tabItem}
                  onPress={() => setActiveTab(item)}
                >
                  <Text
                    style={[
                      styles.tabText,
                      activeTab === item && styles.activeTabText,
                    ]}
                  >
                    {item}
                  </Text>
                  {activeTab === item && (
                    <View style={styles.activeIndicator} />
                  )}
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>
          <View style={styles.divider} />
        </View>

        <View style={styles.content}>
          {orders.length === 0 ? (
            <>
              <Image
                source={require('../assets/icons/belumadadata.png')}
                style={styles.image}
              />
              <Text style={styles.emptyText}>Belum ada data</Text>
            </>
          ) : (
            orders.map(order => (
              <View key={order.id} style={styles.card}>
                <Text style={styles.cardTitle}>{order.nama}</Text>
                <Text style={styles.cardText}>{order.layanan}</Text>
                <Text style={styles.cardTime}>{order.waktu}</Text>
              </View>
            ))
          )}
        </View>
      </View>
    </View>
  );
};

export default OrdersScreen;

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F3F4F6' },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 20,
    paddingTop: 16,
  },
  logo: { width: 100, height: 40, resizeMode: 'contain', marginTop: 3 },
  notifIcon: { width: 24, height: 24, resizeMode: 'contain' },
  header: { paddingHorizontal: 16, marginBottom: 8 },
  title: { fontSize: 16, fontFamily: 'Poppins-SemiBold', color: '#111827' },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    fontFamily: 'Poppins-Regular',
  },
  contentBox: {
    flex: 1,
    backgroundColor: '#fff',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingTop: 8,
    shadowColor: '#0d00ff',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 8,
  },
  tabsWrapper: {
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E7EB',
    marginBottom: 8,
  },
  tabsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  backButton: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    marginRight: 4,
  },
  backIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
  },
  tabContainer: {
    paddingVertical: 8,
  },
  tabItem: {
    marginRight: 16,
    alignItems: 'center',
    minWidth: tabWidth,
  },
  tabText: {
    fontSize: 13,
    color: '#6B7280',
    fontFamily: 'Poppins-Medium',
  },
  activeTabText: {
    color: '#3182CE',
    fontWeight: '600',
  },
  activeIndicator: {
    height: 3,
    width: '100%',
    backgroundColor: '#3182CE',
    marginTop: 4,
    borderRadius: 2,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#E5E7EB',
    marginHorizontal: 16,
    marginTop: 4,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  image: {
    width: width * 0.6,
    height: width * 0.6,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginTop: 48,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 12,
    fontSize: 14,
    color: '#9CA3AF',
    fontFamily: 'Poppins-Regular',
  },
  card: {
    backgroundColor: '#F9FAFB',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 1,
  },
  cardTitle: {
    fontSize: 15,
    fontFamily: 'Poppins-SemiBold',
    color: '#111827',
  },
  cardText: {
    fontSize: 13,
    color: '#6B7280',
    marginTop: 4,
    fontFamily: 'Poppins-Regular',
  },
  cardTime: {
    fontSize: 12,
    color: '#9CA3AF',
    marginTop: 2,
    fontFamily: 'Poppins-Light',
  },
});
