import { Text, View } from 'react-native';

export function App() {
  return (
    <View style={{ flex: 1, backgroundColor: '#131016', padding: 24 }}>
      <Text style={{ color: '#fdfcfe', fontSize: 24 }}>Nome do evento</Text>
      <Text style={{ color: '#6b6b6b', fontSize: 16 }}>Sábado, 03 de maio de 2025.</Text>
    </View>
  );
}
