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
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../navigation/types';
import { BASE_URL } from '../constants';

type LoginScreenProp = NativeStackNavigationProp<RootStackParamList, 'Login'>;
export default function LoginScreen() {
  const navigation = useNavigation<LoginScreenProp>();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [passwordVisible, setPasswordVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Validasi', 'Email dan kata sandi harus diisi.');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(`${BASE_URL}/auth/login`, {
        email,
        password,
      });

      const { access_token, user } = response.data;

      await AsyncStorage.setItem('userToken', access_token);

      await AsyncStorage.setItem('userData', JSON.stringify(user));

      Alert.alert('Sukses', 'Login berhasil!');
      // Setelah login berhasil
      Alert.alert('Sukses', 'Login berhasil!');

      if (user.role === 'owner') {
        axios
          .get(`http://192.168.1.24:8000/api/outlet/owned`, {
            headers: {
              Authorization: `Bearer ${access_token}`,
            },
          })
          .then(response => {
            const outlets = response.data.data;

            if (outlets.length > 0) {
              navigation.replace('PemilikOutletsScreen');
            } else {
              navigation.replace('CreateOutletsScreen');
            }
          })
          .catch(error => {
            console.log('=== ERROR AMBIL OUTLET ===');
            console.log('Status:', error.response?.status);
            console.log('Data:', error.response?.data);
            console.log('Message:', error.message);

            Alert.alert('Error', 'Gagal cek data outlet.');
          });
      } else if (user.role === 'admin') {
        navigation.replace('Home');
      }
    } catch (error: any) {
      console.error('Login error:', error.response?.data || error.message);
      Alert.alert(
        'Gagal Login',
        error.response?.data?.message || 'Terjadi kesalahan.',
      );
    } finally {
      setLoading(false);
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
            <Text style={styles.loginAs}>Login sebagai :</Text>
            <View style={styles.roleSelector}>
              <TouchableOpacity>
                <Text style={[styles.roleText, styles.activeRole]}>
                  PEMILIK
                </Text>
              </TouchableOpacity>
              <Text style={styles.separator}>|</Text>
              <TouchableOpacity>
                <Text style={styles.roleText}>PEGAWAI</Text>
              </TouchableOpacity>
            </View>

            <TextInput
              placeholder="Email"
              style={styles.input}
              placeholderTextColor="#999"
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
              keyboardType="email-address"
            />

            <View style={styles.passwordInputWrapper}>
              <TextInput
                placeholder="Kata Sandi"
                secureTextEntry={!passwordVisible}
                style={styles.passwordInput}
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

            <TouchableOpacity style={styles.forgotPasswordContainer}>
              <Text style={styles.forgotPassword}>Lupa Password ?</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.loginButton}
              onPress={handleLogin}
              disabled={loading}
            >
              <Text style={styles.loginButtonText}>
                {loading ? 'Loading...' : 'MASUK'}
              </Text>
            </TouchableOpacity>

            <View style={styles.orContainer}>
              <View style={styles.line} />
              <Text style={styles.orText}>atau</Text>
              <View style={styles.line} />
            </View>

            <View style={styles.authOptions}>
              <TouchableOpacity style={styles.authButton}>
                <Image
                  source={require('../assets/icons/google.png')}
                  style={styles.authIcon}
                />
                <Text style={styles.authText}>GOOGLE</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.authButton}>
                <Image
                  source={require('../assets/icons/phone.png')}
                  style={styles.authIcon}
                />
                <Text style={styles.authText}>NOMOR HP</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity onPress={() => navigation.navigate('Register')}>
              <Text style={styles.registerText}>
                Belum punya akun?{'\n'}
                <Text style={styles.registerLink}>DAFTAR SEKARANG</Text>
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
    paddingBottom: 70,
  },
  loginAs: {
    alignSelf: 'center',
    fontSize: 14,
    color: '#000',
    marginBottom: 4,
  },
  roleSelector: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 20,
  },
  roleText: {
    fontWeight: '600',
    color: '#000',
  },
  activeRole: {
    color: '#0066FF',
  },
  separator: {
    marginHorizontal: 8,
    color: '#999',
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
    color: '#000',
  },
  passwordInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: 'rgba(0,0,0,0.1)',
    marginBottom: 12,
  },
  passwordInput: {
    flex: 1,
    paddingVertical: 12,
    color: '#000',
  },
  eyeIcon: {
    width: 20,
    height: 20,
    tintColor: '#999',
  },
  forgotPasswordContainer: {
    alignSelf: 'flex-end',
    marginBottom: 20,
  },
  forgotPassword: {
    color: '#0066FF',
    fontSize: 12,
  },
  loginButton: {
    backgroundColor: '#2196F3',
    paddingVertical: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 20,
  },
  loginButtonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  orContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#ccc',
  },
  orText: {
    marginHorizontal: 8,
    color: '#888',
  },
  authOptions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    marginBottom: 20,
  },
  authButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    elevation: 2,
  },
  authIcon: {
    width: 20,
    height: 20,
    marginRight: 6,
  },
  authText: {
    fontWeight: '600',
  },
  registerText: {
    textAlign: 'center',
    color: '#555',
    fontSize: 12,
  },
  registerLink: {
    textDecorationLine: 'underline',
    color: '#0066FF',
    fontWeight: 'bold',
  },
});
