import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Text,
  Pressable,
  ScrollView,
  SafeAreaView,
  useWindowDimensions,
} from 'react-native';
import { fetchProducts } from '../services/productApi';
import { Product } from '../types/product';
import ProductCard from '../components/ProductCard';
import CartBadge from '../components/CartBadge';

export default function ShopScreen() {
  const [products, setProducts] = useState<Product[]>([]);
  const [category, setCategory] = useState('all');
  const [sortOrder, setSortOrder] = useState<'asc' | 'desc'>('asc');

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const data = await fetchProducts();
    setProducts(data);
  };

  const { width } = useWindowDimensions();

  const categories = useMemo(
    () => ['all', ...new Set(products.map(p => p.category))],
    [products]
  );

  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (category !== 'all') {
      result = result.filter(p => p.category === category);
    }

    result.sort((a, b) =>
      sortOrder === 'asc'
        ? a.price - b.price
        : b.price - a.price
    );

    return result;
  }, [products, category, sortOrder]);

  const numColumns = useMemo(() => {
    if (width >= 900) return 3;
    if (width >= 600) return 2;
    return 1;
  }, [width]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <View style={styles.header}>
          <View>
            <Text style={styles.title}>Discover</Text>
            <Text style={styles.subtitle}>Curated picks for you</Text>
          </View>
          <CartBadge />
        </View>

        <View style={styles.toolbar}>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {categories.map(cat => (
              <Pressable
                key={cat}
                style={[
                  styles.chip,
                  category === cat && styles.chipActive,
                ]}
                onPress={() => setCategory(cat)}
              >
                <Text
                  style={[
                    styles.chipText,
                    category === cat && styles.chipTextActive,
                  ]}
                >
                  {cat}
                </Text>
              </Pressable>
            ))}
          </ScrollView>

          <View style={styles.sortGroup}>
            <Text style={styles.sortLabel}>Price</Text>
            <View style={styles.sortButtons}>
              <Pressable
                style={[
                  styles.sortButton,
                  sortOrder === 'asc' && styles.sortButtonActive,
                ]}
                onPress={() => setSortOrder('asc')}
              >
                <Text
                  style={[
                    styles.sortButtonText,
                    sortOrder === 'asc' && styles.sortButtonTextActive,
                  ]}
                >
                  Asc
                </Text>
              </Pressable>
              <Pressable
                style={[
                  styles.sortButton,
                  sortOrder === 'desc' && styles.sortButtonActive,
                ]}
                onPress={() => setSortOrder('desc')}
              >
                <Text
                  style={[
                    styles.sortButtonText,
                    sortOrder === 'desc' && styles.sortButtonTextActive,
                  ]}
                >
                  Desc
                </Text>
              </Pressable>
            </View>
          </View>
        </View>

        <FlatList
          data={filteredProducts}
          keyExtractor={item => item.id.toString()}
          renderItem={({ item }) => (
            <ProductCard product={item} />
          )}
          numColumns={numColumns}
          key={numColumns}
          columnWrapperStyle={numColumns > 1 ? styles.columnWrapper : undefined}
          contentContainerStyle={styles.listContent}
          showsVerticalScrollIndicator={false}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F6F7FB' },
  container: { flex: 1, paddingHorizontal: 16, paddingBottom: 8 },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 8,
    marginBottom: 16,
  },
  title: { fontSize: 28, fontWeight: '700', color: '#111827' },
  subtitle: { fontSize: 14, color: '#6B7280', marginTop: 4 },
  toolbar: { gap: 12, marginBottom: 12 },
  chip: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    marginRight: 8,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  chipActive: { backgroundColor: '#111827', borderColor: '#111827' },
  chipText: { color: '#374151', fontSize: 12, textTransform: 'capitalize' },
  chipTextActive: { color: '#FFFFFF' },
  sortGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sortLabel: { color: '#6B7280', fontSize: 12 },
  sortButtons: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 4,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  sortButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
  },
  sortButtonActive: { backgroundColor: '#111827' },
  sortButtonText: { color: '#6B7280', fontSize: 12 },
  sortButtonTextActive: { color: '#FFFFFF' },
  listContent: { paddingBottom: 20 },
  columnWrapper: { gap: 12, marginBottom: 12 },
});
