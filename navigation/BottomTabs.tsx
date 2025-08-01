import React, { useState } from 'react';
import {
  Image,
  TouchableOpacity,
  StyleSheet,
  Platform,
  View,
  Text,
} from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import HomeScreen from '../screens/homescreen';
import OrdersScreen from '../screens/orderscreen';
import ReportScreen from '../screens/reportscreen';
import AccountScreen from '../screens/accountscreen';
import { RootStackParamList } from './types';

// ---------- Tab & Type ----------
const Tab = createBottomTabNavigator();
const OrdersTabScreen = () => <OrdersScreen isFromTab />;

const CustomIcon =
  (icon: any) =>
  ({ color }: { color: string }) =>
    <Image source={icon} style={[styles.icon, { tintColor: color }]} />;

// ---------- Transaksi Button ----------
const TransaksiButton = ({ onPress }: { onPress: () => void }) => (
  <TouchableOpacity style={styles.centerButtonWrapper} onPress={onPress}>
    <Image
      source={require('../assets/icons/transaksi.png')}
      style={styles.fullIcon}
    />
  </TouchableOpacity>
);

// ---------- Popup Transaksi ----------
type PopupProps = { onClose: () => void };

const TransaksiPopup = ({ onClose }: PopupProps) => {
  const navigation =
    useNavigation<NativeStackNavigationProp<RootStackParamList>>();

  const handleSelect = (type: 'baru' | 'lama') => {
    onClose();
    navigation.navigate('TransaksiScreen', { type });
  };

  return (
    <TouchableOpacity
      style={styles.popupOverlay}
      activeOpacity={1}
      onPress={onClose}
    >
      <View style={styles.popup}>
        <Text style={styles.popupTitle}>Pilih Pelanggan</Text>
        <TouchableOpacity
          style={styles.popupItem}
          onPress={() => handleSelect('baru')}
        >
          <Text style={styles.popupText}>Pelanggan Baru</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={styles.popupItem}
          onPress={() => handleSelect('lama')}
        >
          <Text style={styles.popupText}>Pelanggan Lama</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

// ---------- Bottom Tabs ----------
export default function BottomTabs() {
  const [showPopup, setShowPopup] = useState(false);

  return (
    <>
      <Tab.Navigator
        screenOptions={{
          headerShown: false,
          tabBarStyle: styles.tabBar,
          tabBarLabelStyle: styles.tabLabel,
          tabBarActiveTintColor: '#3182CE',
          tabBarInactiveTintColor: '#9ca3af',
        }}
      >
        <Tab.Screen
          name="Beranda"
          component={HomeScreen}
          options={{
            tabBarIcon: CustomIcon(require('../assets/icons/Beranda.png')),
          }}
        />
        <Tab.Screen
          name="Pesanan"
          component={OrdersTabScreen}
          options={{
            tabBarIcon: CustomIcon(require('../assets/icons/Pesanan.png')),
          }}
        />
        <Tab.Screen
          name="Transaksi"
          component={() => <View />} // dummy, not used
          options={{
            tabBarButton: () => (
              <TransaksiButton onPress={() => setShowPopup(true)} />
            ),
          }}
        />
        <Tab.Screen
          name="Laporan"
          component={ReportScreen}
          options={{
            tabBarIcon: CustomIcon(require('../assets/icons/Laporan.png')),
          }}
        />
        <Tab.Screen
          name="Akun"
          component={AccountScreen}
          options={{
            tabBarIcon: CustomIcon(require('../assets/icons/Profil.png')),
          }}
        />
      </Tab.Navigator>

      {showPopup && <TransaksiPopup onClose={() => setShowPopup(false)} />}
    </>
  );
}

// ---------- Styles ----------
const styles = StyleSheet.create({
  tabBar: {
    height: Platform.OS === 'android' ? 61 : 100,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    position: 'absolute',
    paddingBottom: 0,
    paddingTop: 0,
  },
  tabLabel: {
    fontSize: 12,
    fontWeight: '600',
  },
  icon: {
    width: 24,
    height: 24,
  },
  centerButtonWrapper: {
    marginBottom: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fullIcon: {
    width: 65,
    height: 65,
    resizeMode: 'contain',
  },
  popupOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.1)',
    justifyContent: 'flex-end',
    alignItems: 'center',
    paddingBottom: 100,
  },
  popup: {
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 12,
    width: 220,
    elevation: 10,
    shadowColor: '#000',
    shadowOpacity: 0.2,
    shadowRadius: 10,
  },
  popupTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 10,
    textAlign: 'center',
  },
  popupItem: {
    paddingVertical: 8,
    alignItems: 'center',
  },
  popupText: {
    fontSize: 14,
    color: '#333',
  },
});
