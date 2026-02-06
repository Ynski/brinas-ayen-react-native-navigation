import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { CartProvider, useCart } from '../contexts/CartContext';
import { themes } from '../theme/theme';

function AppNavigator() {
  const { theme, cart } = useCart();
  const colors = themes[theme];

  // Calculate total items
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Tabs screenOptions={{
      tabBarActiveTintColor: colors.primary,
      tabBarInactiveTintColor: colors.tabInactive,
      tabBarStyle: { backgroundColor: colors.card, borderTopColor: colors.border },
      headerStyle: { backgroundColor: colors.primary }, // Orange Header
      headerTintColor: '#FFFFFF', // White title text
      headerTitleStyle: { fontWeight: 'bold' },
    }}>
      <Tabs.Screen 
        name="index" 
        options={{ 
          title: 'Shop',
          tabBarIcon: ({ color, size }) => <Ionicons name="home" size={size} color={color} />
        }} 
      />
      <Tabs.Screen 
        name="cart" 
        options={{ 
          title: 'Cart',
          tabBarIcon: ({ color, size }) => <Ionicons name="cart" size={size} color={color} />,
          tabBarBadge: totalItems > 0 ? totalItems : null, // Badge implementation
        }} 
      />
      <Tabs.Screen 
        name="checkout" 
        options={{ 
          title: 'Checkout',
          tabBarIcon: ({ color, size }) => <Ionicons name="card" size={size} color={color} />
        }} 
      />
    </Tabs>
  );
}

export default function RootLayout() {
  return (
    <CartProvider>
      <AppNavigator />
    </CartProvider>
  );
}