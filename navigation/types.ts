// navigation/types.ts
export type RootStackParamList = {
  Welcome1: undefined;
  Welcome2: undefined;
  Welcome3: undefined;
  Welcome4: undefined;
  Welcome5: undefined;
  Login: undefined;
  Register: undefined;
  Home: undefined;
  TransaksiModal: undefined;
  OrderScreen: { status: string }; // ✅
  KasirDashboardScreen: undefined;
  ProduksiScreen: undefined;
  KurirScreen: undefined;
  PelangganScreen: undefined;
  TambahOrderScreen: undefined;
  AntrianScreen: undefined;
  PembayaranScreen: undefined;
  TransaksiScreen: { type: 'baru' | 'lama' };
  BottomTabs: undefined; // ⬅️ Tambahkan ini
  TenantsScreen: undefined;
  CreateOutletsScreen: undefined;
  PemilikOutletsScreen: undefined;
};
