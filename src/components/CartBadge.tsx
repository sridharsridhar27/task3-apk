import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useCart } from '../context/CartContext';
import { useNavigation } from '@react-navigation/native';

export default function CartBadge() {
  const { cart } = useCart();
  const navigation = useNavigation<any>();

  const totalItems = cart.reduce(
    (sum, item) => sum + item.quantity,
    0
  );

  return (
    <TouchableOpacity onPress={() => navigation.navigate('Cart')}>
      <View style={styles.container}>
        <Text style={styles.icon}>🛒</Text>
        {totalItems > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{totalItems}</Text>
          </View>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { position: 'relative' },
  icon: { fontSize: 22 },
  badge: {
    position: 'absolute',
    top: -5,
    right: -10,
    backgroundColor: 'red',
    borderRadius: 10,
    paddingHorizontal: 6,
  },
  badgeText: { color: '#fff', fontSize: 12 },
});
