import { View, Text } from 'react-native';
import type { AllergenKey } from '@/src/lib/allergens';

export default function ResultCard({
  barcode,
  ingredients,
  findings,
}: {
  barcode: string;
  ingredients: string;
  findings: Record<AllergenKey, string[]>;
}) {
  const positives = Object.entries(findings).filter(([_, hits]) => hits.length > 0);
  const hasHits = positives.length > 0;

  return (
    <View style={{ padding: 12, borderRadius: 10, backgroundColor: '#f3f4f6', gap: 8 }}>
      <Text style={{ fontWeight: '700' }}>Barcode: {barcode}</Text>
      <Text style={{ fontWeight: '700', marginTop: 4 }}>Ingredients</Text>
      <Text>{ingredients}</Text>

      <Text style={{ fontWeight: '700', marginTop: 8 }}>Detected</Text>
      {hasHits ? (
        positives.map(([k, hits]) => (
          <Text key={k}>
            • {k.toUpperCase()}: {hits.join(', ')}
          </Text>
        ))
      ) : (
        <Text>None of the tracked allergens were found.</Text>
      )}

      <Text style={{ marginTop: 8, fontSize: 12, color: '#6b7280' }}>
        Note: “may contain” statements aren’t yet graded; treat results as guidance only.
      </Text>
    </View>
  );
}
