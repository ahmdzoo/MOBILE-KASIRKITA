import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Image,
  StyleSheet,
  ImageBackground,
  KeyboardAvoidingView,
  Platform,
  TouchableWithoutFeedback,
  Keyboard,
  Alert,
} from 'react-native';
import axios from 'axios';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { BASE_URL } from '../constants';


type RegisterScreenProp = NativeStackNavigationProp<
  RootStackParamList,
  'Register'
>;

export default function RegisterScreen() {
  const navigation = useNavigation<RegisterScreenProp>();
  const [passwordVisible, setPasswordVisible] = useState(false);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = async () => {
    if (!name || !email || !phone || !password) {
      Alert.alert('Peringatan', 'Semua field wajib diisi.');
      return;
    }

    try {
      await axios.post(
        `${BASE_URL}/register-owner`,
        {
          name,
          email,
          phone,
          password,
          password_confirmation: password,
          role: 'ownerr',
        },
      );

      Alert.alert('Sukses', 'Pendaftaran berhasil!');
      navigation.navigate('Login');
    } catch (error: any) {
      console.error(error.response?.data || error.message);
      Alert.alert('Gagal', error.response?.data?.message || 'Terjadi kesalahan saat daftar.');
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 40 : 0}
      >
        <ImageBackground
          source={require('../assets/images/BGLOGIN.png')}
          style={styles.container}
          resizeMode="cover"
        >
          <View style={styles.innerContainer}>
            <Text style={styles.note}>
              Pastikan nomor & email bisa{'\n'}digunakan dengan benar
            </Text>

            {/* Nama */}
            <View style={styles.inputWrapper}>
              <Image
                source={require('../assets/icons/user.png')}
                style={styles.icon}
              />
              <TextInput
                placeholder="Nama"
                style={styles.input}
                placeholderTextColor="#999"
                value={name}
                onChangeText={setName}
              />
            </View>

            {/* Email */}
            <View style={styles.inputWrapper}>
              <Image
                source={require('../assets/icons/google.png')}
                style={styles.icon}
              />
              <TextInput
                placeholder="Email"
                style={styles.input}
                placeholderTextColor="#999"
                keyboardType="email-address"
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
              />
            </View>

            {/* Telepon */}
            <View style={styles.inputWrapper}>
              <Image
                source={require('../assets/icons/phone.png')}
                style={styles.icon}
              />
              <TextInput
                placeholder="Telepon"
                style={styles.input}
                placeholderTextColor="#999"
                keyboardType="phone-pad"
                value={phone}
                onChangeText={setPhone}
              />
            </View>

            {/* Password */}
            <View style={styles.inputWrapper}>
              <Image
                source={require('../assets/icons/lock.png')}
                style={styles.icon}
              />
              <TextInput
                placeholder="Password"
                secureTextEntry={!passwordVisible}
                style={styles.input}
                placeholderTextColor="#999"
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity
                onPress={() => setPasswordVisible(!passwordVisible)}
              >
                <Image
                  source={
                    passwordVisible
                      ? require('../assets/icons/eye-open.png')
                      : require('../assets/icons/eye-close.png')
                  }
                  style={styles.eyeIcon}
                />
              </TouchableOpacity>
            </View>

            {/* Terms */}
            <View style={styles.termsContainer}>
              <TouchableOpacity style={styles.checkboxPlaceholder} />
              <Text style={styles.termsText}>
                Dengan mendaftar, saya menyetujui{'\n'}syarat & ketentuan yang
                berlaku
              </Text>
            </View>

            {/* Button */}
            <TouchableOpacity style={styles.registerButton} onPress={handleRegister}>
              <Text style={styles.registerButtonText}>DAFTAR</Text>
            </TouchableOpacity>

            {/* Sudah punya akun */}
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.loginText}>
                Sudah punya akun?{'\n'}
                <Text style={styles.loginLink}>MASUK SEKARANG</Text>
              </Text>
            </TouchableOpacity>
          </View>
        </ImageBackground>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  innerContainer: {
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 24,
    paddingBottom: 58,
  },
  note: {
    fontSize: 12,
    color: '#000',
    textAlign: 'center',
    marginBottom: 16,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 12,
    height: 46,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
  },
  icon: {
    width: 20,
    height: 20,
    marginRight: 8,
  },
  input: {
    flex: 1,
    color: '#000',
    paddingVertical: 0,
  },
  eyeIcon: {
    width: 20,
    height: 20,
    tintColor: '#999',
  },
  termsContainer: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  checkboxPlaceholder: {
    width: 18,
    height: 18,
    borderWidth: 1,
    borderColor: '#aaa',
    marginTop: 2,
    marginRight: 10,
    borderRadius: 4,
  },
  termsText: {
    fontSize: 12,
    color: '#000',
    flex: 1,
  },
  registerButton: {
    backgroundColor: '#2196F3',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
    fontWeight: 'bold',
  },
  registerButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  loginText: {
    textAlign: 'center',
    color: '#555',
    fontSize: 12,
  },
  loginLink: {
    textDecorationLine: 'underline',
    color: '#0066FF',
    fontWeight: 'bold',
  },
});
