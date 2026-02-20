import React from 'react';
import { View, Text, FlatList, StyleSheet, Image, SafeAreaView, Pressable } from 'react-native';
import { useCart } from '../context/CartContext';

export default function CartScreen() {
  const { cart, totalPrice, incrementQuantity, decrementQuantity } = useCart();

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <Text style={styles.title}>Your Cart</Text>

        <FlatList
          data={cart}
          keyExtractor={item => item.id.toString()}
          contentContainerStyle={styles.listContent}
          ListEmptyComponent={
            <View style={styles.emptyState}>
              <Text style={styles.emptyTitle}>Cart is empty</Text>
              <Text style={styles.emptySubtitle}>Add items to get started.</Text>
            </View>
          }
          renderItem={({ item }) => (
            <View style={styles.item}>
              <View style={styles.imageWrap}>
                <Image source={{ uri: item.image }} style={styles.image} />
              </View>
              <View style={styles.itemInfo}>
                <Text style={styles.itemTitle} numberOfLines={2}>
                  {item.title}
                </Text>
                <Text style={styles.itemMeta} numberOfLines={1}>
                  {item.category}
                </Text>
                <View style={styles.itemRow}>
                  <View style={styles.qtyControls}>
                    <Pressable
                      style={styles.qtyButton}
                      onPress={() => decrementQuantity(item.id)}
                    >
                      <Text style={styles.qtyButtonText}>-</Text>
                    </Pressable>
                    <Text style={styles.qtyValue}>{item.quantity}</Text>
                    <Pressable
                      style={styles.qtyButton}
                      onPress={() => incrementQuantity(item.id)}
                    >
                      <Text style={styles.qtyButtonText}>+</Text>
                    </Pressable>
                  </View>
                  <Text style={styles.itemPrice}>
                    ${(item.price * item.quantity).toFixed(2)}
                  </Text>
                </View>
              </View>
            </View>
          )}
        />

        <View style={styles.totalRow}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>${totalPrice.toFixed(2)}</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#F6F7FB' },
  container: { flex: 1, paddingHorizontal: 16, paddingBottom: 16 },
  title: { fontSize: 24, fontWeight: '700', color: '#111827', marginVertical: 12 },
  listContent: { paddingBottom: 16, gap: 12 },
  item: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 12,
    shadowColor: '#111827',
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 14,
    elevation: 2,
  },
  imageWrap: {
    height: 72,
    width: 72,
    borderRadius: 12,
    backgroundColor: '#F3F4F6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  image: { height: 56, width: 56, resizeMode: 'contain' },
  itemInfo: { flex: 1, justifyContent: 'space-between' },
  itemTitle: { fontWeight: '700', color: '#111827', marginBottom: 4 },
  itemMeta: { color: '#6B7280', fontSize: 12, marginBottom: 6 },
  itemRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  qty: { color: '#6B7280', fontSize: 12 },
  itemPrice: { fontWeight: '700', color: '#111827' },
  qtyControls: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F3F4F6',
    borderRadius: 12,
    paddingHorizontal: 6,
    paddingVertical: 4,
    gap: 6,
  },
  qtyButton: {
    height: 26,
    width: 26,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#111827',
  },
  qtyButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '700' },
  qtyValue: { minWidth: 18, textAlign: 'center', color: '#111827', fontWeight: '600' },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#111827',
    borderRadius: 16,
    marginTop: 8,
  },
  totalLabel: { color: '#9CA3AF', fontSize: 12, textTransform: 'uppercase' },
  totalValue: { color: '#FFFFFF', fontSize: 18, fontWeight: '700' },
  emptyState: { alignItems: 'center', paddingVertical: 40 },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: '#111827' },
  emptySubtitle: { fontSize: 12, color: '#6B7280', marginTop: 4 },
});
