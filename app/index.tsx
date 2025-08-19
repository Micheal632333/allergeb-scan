import { Link } from 'expo-router';
import { View, Text, Pressable } from 'react-native';

export default function Home() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 16, padding: 24 }}>
      <Text style={{ fontSize: 24, fontWeight: '700' }}>AVEVA Allergen Scanner</Text>
      <Text style={{ textAlign: 'center' }}>
        Scan a barcode to check for pea, bean, lentil, soya, and peanuts in ingredients.
      </Text>
      <Link asChild href="/scan">
        <Pressable style={{ padding: 12, backgroundColor: '#111827', borderRadius: 8 }}>
          <Text style={{ color: 'white', fontWeight: '600' }}>Open Scanner</Text>
        </Pressable>
      </Link>
    </View>
  );
}
