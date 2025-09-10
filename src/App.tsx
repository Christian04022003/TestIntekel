import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native'; // Eliminamos Text, ya no se usa directamente aquí
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import 'react-native-screens';


import AppNavigator from '../src/navigation/AppNavigator'; 
function AppContent() {
  const insets = useSafeAreaInsets();
  const isDarkMode = useColorScheme() === 'dark';

  return (

    <View style={[styles.container, { paddingTop: insets.top, paddingBottom: insets.bottom }]}>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />

      <AppNavigator />
    </View>
  );
}

function App() {
  return (
    <SafeAreaProvider>
      <AppContent />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8F5E9',
  },
});

export default App;