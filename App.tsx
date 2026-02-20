import React from 'react';
import { CartProvider } from './src/context/CartContext';
import ShopNavigator from './src/navigation/ShopNavigator';

export default function App() {
  return (
    <CartProvider>
      <ShopNavigator />
    </CartProvider>
  );
}
