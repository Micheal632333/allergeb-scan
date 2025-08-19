import { useEffect, useState } from 'react';
import { View, Text, ActivityIndicator, ScrollView, Alert } from 'react-native';
import { BarCodeScanner } from 'expo-barcode-scanner';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { fetchIngredientsByBarcode } from '@/src/services/openFoodFacts';
import { detectAllergens } from '@/src/lib/allergens';
import ResultCard from '@/src/components/ResultCard';

type ScanResult =
  | { status: 'idle' }
  | { status: 'scanning' }
  | { status: 'no_ingredients'; barcode: string }
  | {
      status: 'ok';
      barcode: string;
      ingredients: string;
      findings: ReturnType<typeof detectAllergens>;
    };

export default function ScanScreen() {
  const [permission, setPermission] = useState<'unknown' | 'granted' | 'denied'>('unknown');
  const [result, setResult] = useState<ScanResult>({ status: 'idle' });
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    BarCodeScanner.requestPermissionsAsync().then(({ status }) =>
      setPermission(status === 'granted' ? 'granted' : 'denied'),
    );
  }, []);

  const onBarCodeScanned = async ({ data }: { data: string }) => {
    if (busy) return;
    setBusy(true);
    setResult({ status: 'scanning' });
    try {
      const cacheKey = `product:${data}`;
      const cached = await AsyncStorage.getItem(cacheKey);
      let ingredients: string | null = cached ? JSON.parse(cached).ingredients : null;

      if (!ingredients) {
        ingredients = await fetchIngredientsByBarcode(data);
        if (ingredients) {
          await AsyncStorage.setItem(cacheKey, JSON.stringify({ ingredients, ts: Date.now() }));
        }
      }

      if (!ingredients) {
        setResult({ status: 'no_ingredients', barcode: data });
      } else {
        const findings = detectAllergens(ingredients);
        setResult({ status: 'ok', barcode: data, ingredients, findings });
      }
    } catch (e: any) {
      Alert.alert('Error', e?.message ?? 'Unknown error');
      setResult({ status: 'idle' });
    } finally {
      setBusy(false);
    }
  };

  if (permission === 'unknown') {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
        <ActivityIndicator />
        <Text style={{ marginTop: 8 }}>Requesting camera permission…</Text>
      </View>
    );
  }
  if (permission === 'denied') {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24 }}>
        <Text style={{ fontWeight: '700', fontSize: 18, marginBottom: 6 }}>Camera denied</Text>
        <Text>Enable camera access in Settings to scan barcodes.</Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <BarCodeScanner
        onBarCodeScanned={onBarCodeScanned}
        style={{ flex: 1, minHeight: 280 }}
      />
      <ScrollView contentContainerStyle={{ padding: 12 }}>
        {result.status === 'scanning' && <Text>Scanning…</Text>}
        {result.status === 'no_ingredients' && (
          <Text>No ingredients found for {result.barcode}. Try manual search later.</Text>
        )}
        {result.status === 'ok' && (
          <ResultCard barcode={result.barcode} ingredients={result.ingredients} findings={result.findings} />
        )}
        {result.status === 'idle' && <Text>Point camera at a barcode to begin.</Text>}
      </ScrollView>
    </View>
  );
}
