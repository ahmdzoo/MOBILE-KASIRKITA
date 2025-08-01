import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Image,
  Dimensions,
  TouchableOpacity,
} from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/types';
import GestureRecognizer from 'react-native-swipe-gestures';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Welcome3'>;
};

const WelcomeScreen2: React.FC<Props> = ({ navigation }) => {
  return (
    <GestureRecognizer
    style={styles.container}
    onSwipeLeft={() => navigation.navigate('Welcome4')}
    onSwipeRight={() => navigation.navigate('Welcome2')}
  >

      <Text style={styles.header}>Kenapa Kamu Harus Pakai KasirKita?</Text>

      <Image
        source={require('../../assets/images/SCREEN2.png')} // Gambar Welcome2
        style={styles.image}
        resizeMode="contain"
      />

      <Text style={styles.title}>Minim Resiko</Text>
      <Text style={styles.subtitle}>
        Meminimalisir resiko kehilangan baju{'\n'}pelanggan, dan memastikan
        urutan{'\n'}antrian pemesanan
      </Text>

      {/* Indicator */}
      <View style={styles.indicatorWrapper}>
        <View style={styles.indicator} />
        <View style={[styles.indicator, styles.active]} />
        <View style={styles.indicator} />
        <View style={styles.indicator} />
      </View>

      {/* Tombol lanjut */}
      <TouchableOpacity onPress={() => navigation.navigate('Welcome4')}>
        <Text style={styles.next}>Lanjut</Text>
      </TouchableOpacity>
      </GestureRecognizer>
  );
};

export default WelcomeScreen2;

const { width } = Dimensions.get('window');

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0057FF',
    alignItems: 'center',
    paddingTop: 80,
    paddingHorizontal: 20,
    justifyContent: 'space-between',
    paddingBottom: 40,
  },
  header: {
    fontFamily: 'Poppins-SemiBold',
    fontSize: 18,
    color: 'white',
    textAlign: 'center',
  },
  brand: {
    fontFamily: 'Poppins-Bold',
    fontSize: 22,
    color: 'white',
    textAlign: 'center',
    marginBottom: 20,
  },
  image: {
    width: width * 0.7,
    height: width * 0.7,
  },
  title: {
    fontFamily: 'Poppins-Bold',
    fontSize: 18,
    color: 'white',
    textAlign: 'center',
    marginTop: 10,
  },
  subtitle: {
    fontFamily: 'Poppins-Regular',
    fontSize: 13,
    color: 'white',
    textAlign: 'center',
    marginTop: 4,
  },
  indicatorWrapper: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 30,
  },
  indicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ffffff99',
  },
  active: {
    backgroundColor: '#fff',
  },
  next: {
    fontFamily: 'Poppins-SemiBold',
    color: 'white',
    fontSize: 14,
    marginTop: 15,
  },
});
