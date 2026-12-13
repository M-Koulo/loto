import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { C } from './src/ui';
import Principal from './src/Principal';

export default function App() {
  return (<SafeAreaProvider><SafeAreaView style={{ flex:1, backgroundColor:C.fond }}>
    <StatusBar style="light" />
    <Principal />
  </SafeAreaView></SafeAreaProvider>);
}
