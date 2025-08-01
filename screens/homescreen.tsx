import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation//types'; // Pastikan file ini ada dan didefinisikan

type CarouselItem = {
  label: string;
  count: number;
  icon: any;
};

type Customer = {
  name: string;
  transaksi: number;
  icon: any;
};

const categories = ['Keuangan', 'Transaksi', 'Kepegawaian'] as const;
type CategoryType = (typeof categories)[number];

const carouselPerCategory: Record<CategoryType, CarouselItem[]> = {
  Keuangan: [
    { label: 'Masuk', count: 1, icon: require('../assets/icons/MASUK.png') },
    {
      label: 'Lunas',
      count: 3,
      icon: require('../assets/icons/HARUS-SELESAI.png'),
    },
    {
      label: 'Belum Bayar',
      count: 2,
      icon: require('../assets/icons/TERLAMBAT.png'),
    },
  ],
  Transaksi: [
    { label: 'Masuk', count: 1, icon: require('../assets/icons/MASUK.png') },
    {
      label: 'Harus Selesai',
      count: 1,
      icon: require('../assets/icons/HARUS-SELESAI.png'),
    },
    {
      label: 'Terlambat',
      count: 1,
      icon: require('../assets/icons/TERLAMBAT.png'),
    },
  ],
  Kepegawaian: [
    { label: 'Hadir', count: 5, icon: require('../assets/icons/pegawai1.png') },
    {
      label: 'Belum Hadir',
      count: 2,
      icon: require('../assets/icons/pegawai2.png'),
    },
    {
      label: 'Terlambat',
      count: 1,
      icon: require('../assets/icons/pegawai3.png'),
    },
  ],
};

const menuData = [
  {
    title: 'Konfirmasi',
    count: 9,
    icon: require('../assets/icons/KONFIRMASI.png'),
  },
  {
    title: 'Penjemputan',
    count: 5,
    icon: require('../assets/icons/PENJEMPUTAN.png'),
  },
  { title: 'Antrian', count: 9, icon: require('../assets/icons/ANTRIAN.png') },
  { title: 'Proses', count: 4, icon: require('../assets/icons/PROSES.png') },
  {
    title: 'Siap Ambil',
    count: 4,
    icon: require('../assets/icons/SIAP-AMBIL.png'),
  },
  {
    title: 'Siap Antar',
    count: 2,
    icon: require('../assets/icons/SIAP-ANTAR.png'),
  },
];

const topCustomers: Customer[] = [
  { name: 'zohari', transaksi: 13, icon: require('../assets/icons/top1.png') },
  { name: 'imam', transaksi: 11, icon: require('../assets/icons/top2.png') },
  { name: 'sifahul', transaksi: 5, icon: require('../assets/icons/top3.png') },
];

export default function HomeScreen() {
  const [selectedCategory, setSelectedCategory] =
    useState<CategoryType>('Transaksi');
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  return (
    <ScrollView
      contentContainerStyle={[styles.container, styles.scrollContent]}
    >
      {/* Logo & Notif */}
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
        <Text style={styles.greeting}>Hai, Ahmad Laundry</Text>
        <Text style={styles.subGreeting}>Selamat datang kembali!</Text>
      </View>

      {/* Tabs + Carousel */}
      <View style={styles.carouselWrapper}>
        <View style={styles.tabRowInside}>
          {categories.map(cat => (
            <TouchableOpacity
              key={cat}
              onPress={() => setSelectedCategory(cat)}
              style={[
                styles.tabItem,
                selectedCategory === cat && styles.tabItemActive,
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  selectedCategory === cat && styles.tabTextActive,
                ]}
              >
                {cat.toUpperCase()}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.carouselContent}>
          {carouselPerCategory[selectedCategory].map(
            (item: CarouselItem, idx: number) => (
              <View key={idx} style={styles.carouselItem}>
                <View style={styles.carouselIconCircle}>
                  <Image source={item.icon} style={styles.carouselIcon} />
                </View>
                <View style={styles.carouselTextGroup}>
                  <Text style={styles.carouselCount}>{item.count}</Text>
                  <Text style={styles.carouselLabel}>{item.label}</Text>
                </View>
              </View>
            ),
          )}
        </View>
      </View>

      {/* Menu Icons */}
      <View style={styles.menuGrid}>
        {menuData.map((item, idx) => ( 
          <TouchableOpacity
            key={idx}
            style={styles.menuItem}
            onPress={() =>
              navigation.navigate('OrderScreen', { status: item.title })
            }
          >
            <View style={styles.iconWrapper}>
              <Image source={item.icon} style={styles.menuIconFull} />
              {item.count > 0 && (
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>{item.count}</Text>
                </View>
              )}
            </View>
            <Text style={styles.menuLabel}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* Divider */}
      <View style={styles.divider} />

      {/* Top Customers */}
      <Text style={styles.sectionTitle}>Top 5 Pelanggan Bulan Ini</Text>
      {topCustomers.map((cust: Customer, idx: number) => (
        <View key={idx} style={styles.customerRow}>
          <View style={styles.customerInfo}>
            <Image source={cust.icon} style={styles.customerIcon} />
            <Text style={styles.customerText}>
              {cust.name} - {cust.transaksi} Transaksi
            </Text>
          </View>
          <TouchableOpacity style={styles.orderButton}>
            <Text style={styles.orderButtonText}>+ Order</Text>
          </TouchableOpacity>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#fff',
  },
  scrollContent: {
    paddingBottom: 80,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  logo: {
    width: 100,
    height: 40,
    resizeMode: 'contain',
    marginTop: 3,
  },
  notifIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    marginTop: 15,
  },
  header: {
    marginBottom: 2,
  },
  greeting: {
    fontSize: 16,
    fontFamily: 'Poppins-SemiBold',
    color: '#111827',
  },
  subGreeting: {
    fontSize: 13,
    color: '#6B7280',
    fontFamily: 'Poppins-Regular',
  },
  carouselWrapper: {
    backgroundColor: '#3182CE',
    borderRadius: 15,
    padding: 12,
    marginVertical: 14,
  },
  tabRowInside: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: 6,
  },
  tabItemActive: {
    backgroundColor: '#63B3ED',
    borderRadius: 8,
  },
  tabText: {
    color: '#E2E8F0',
    fontSize: 12,
    fontWeight: '500',
    fontFamily: 'Poppins-Medium',
  },
  tabTextActive: {
    color: '#fff',
  },
  carouselContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  carouselItem: {
    width: 90,
    alignItems: 'center',
  },
  carouselIconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#3182CE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  carouselIcon: {
    width: 50,
    height: 50,
    resizeMode: 'contain',
  },
  carouselTextGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  carouselCount: {
    fontSize: 11,
    color: '#E2E8F0',
    fontFamily: 'Poppins-Regular',
    marginRight: 4,
  },
  carouselLabel: {
    fontSize: 12,
    color: '#E2E8F0',
    textAlign: 'center',
    fontFamily: 'Poppins-Regular',
  },
  menuGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginVertical: 10,
  },
  menuItem: {
    width: '30%',
    aspectRatio: 1,
    marginVertical: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconWrapper: {
    position: 'relative',
    justifyContent: 'center',
    alignItems: 'center',
  },
  menuIconFull: {
    width: 45,
    height: 45,
    resizeMode: 'contain',
    marginBottom: 4,
  },
  badge: {
    position: 'absolute',
    top: -5,
    right: -10,
    backgroundColor: '#ffd900',
    borderRadius: 10,
    paddingHorizontal: 6,
    paddingVertical: 2,
    minWidth: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
    fontFamily: 'Poppins-Bold',
  },
  menuLabel: {
    fontSize: 12,
    textAlign: 'center',
    fontFamily: 'Poppins-Regular',
  },
  divider: {
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    marginTop: -10,
    marginBottom: 10,
  },
  sectionTitle: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: '600',
    fontFamily: 'Poppins-SemiBold',
  },
  customerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 6,
    alignItems: 'center',
  },
  customerInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  customerIcon: {
    width: 24,
    height: 24,
    resizeMode: 'contain',
    marginRight: 8,
  },
  customerText: {
    fontSize: 14,
    fontFamily: 'Poppins-Regular',
  },
  orderButton: {
    backgroundColor: '#007AFF',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  orderButtonText: {
    color: '#fff',
    fontSize: 12,
    fontFamily: 'Poppins-Medium',
  },
});
