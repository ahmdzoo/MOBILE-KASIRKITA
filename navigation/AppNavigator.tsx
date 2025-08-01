// navigation/AppNavigator.tsx
import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { RootStackParamList } from './types';

import KasirDashboardScreen from '../screens/KasirDashboardScreen';
import ProduksiScreen from '../screens/ProduksiScreen';
import KurirScreen from '../screens/KurirScreen';
import PelangganScreen from '../screens/PelangganScreen';

import Welcome1 from '../screens/welcome/welcomescreen1';
import Welcome2 from '../screens/welcome/welcomescreen2';
import Welcome3 from '../screens/welcome/welcomescreen3';
import Welcome4 from '../screens/welcome/welcomescreen4';
import Welcome5 from '../screens/welcome/welcomescreen5';

import LoginScreen from '../screens/loginscreen';
import RegisterScreen from '../screens/registerscreen';
//import HomeScreen from '../screens/homescreen';
import BottomTabs from './BottomTabs'; // Tambahkan ini
import TransaksiScreen from '../screens/transaksiscreen';
import OrdersScreen from '../screens/orderscreen';
import CreateOutletsScreen from '../screens/CreateOutletsScreen';
import PemilikOutletsScreen from '../screens/PemilikOutletsScreen';


 // pastikan path-nya benar


// Stack dengan typing param list
const Stack = createNativeStackNavigator<RootStackParamList>();

export default function AppNavigator() {
  return (
    <Stack.Navigator initialRouteName="Welcome1">
      <Stack.Screen
        name="Welcome1"
        component={Welcome1}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Welcome2"
        component={Welcome2}
        options={{
          headerShown: false,
          animation: 'slide_from_right',
          animationTypeForReplace: 'pop',
          gestureEnabled: true,
        }}
      />

      <Stack.Screen
        name="Welcome3"
        component={Welcome3}
        options={{
          headerShown: false,
          animation: 'slide_from_right',
          animationTypeForReplace: 'pop',
          gestureEnabled: true,
        }}
      />
      <Stack.Screen
        name="Welcome4"
        component={Welcome4}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Welcome5"
        component={Welcome5}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Login"
        component={LoginScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Register"
        component={RegisterScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Home"
        component={BottomTabs}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="KasirDashboardScreen"
        component={KasirDashboardScreen}
      />
      <Stack.Screen name="ProduksiScreen" component={ProduksiScreen} />
      <Stack.Screen name="KurirScreen" component={KurirScreen} />
      <Stack.Screen name="PelangganScreen" component={PelangganScreen} />
      <Stack.Screen name="TransaksiScreen" component={TransaksiScreen} />
      <Stack.Screen name="CreateOutletsScreen" component={CreateOutletsScreen} />
      <Stack.Screen name="PemilikOutletsScreen" component={PemilikOutletsScreen} />
      <Stack.Screen
        name="OrderScreen"
        component={OrdersScreen}
        options={{ headerShown: false }}
      />
      <Stack.Screen name="BottomTabs" component={BottomTabs} />
    </Stack.Navigator>
  );
}
