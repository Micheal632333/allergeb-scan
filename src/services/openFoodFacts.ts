export type OFFProduct = {
  product?: { ingredients_text?: string; ingredients_text_en?: string; product_name?: string };
  status: number;
};

export async function fetchIngredientsByBarcode(barcode: string): Promise<string | null> {
  const res = await fetch(`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(barcode)}.json`);
  if (!res.ok) return null;
  const data = (await res.json()) as OFFProduct;
  if (data.status !== 1 || !data.product) return null;
  return data.product.ingredients_text_en ?? data.product.ingredients_text ?? null;
}
