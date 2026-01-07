import { StatusBar } from 'expo-status-bar';
import { StyleSheet, View, Platform } from 'react-native';
import GameScreen from './components/GameScreen';

export default function App() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />
      <GameScreen />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    // alignItems: 'center', // REMOVED to allow full screen fit
    // justifyContent: 'center', // REMOVED to allow full screen fit
    ...Platform.select({
      web: {
        touchAction: 'none',
        height: '100vh',
        overflow: 'hidden'
      }
    })
  },
});
