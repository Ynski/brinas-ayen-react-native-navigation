import React from 'react';
import { View, Text, StyleSheet, Alert, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { useCart } from '../contexts/CartContext';
import { themes } from '../theme/theme';

export default function CheckoutScreen() {
  const router = useRouter();
  const { cart, totalPrice, theme, setCart } = useCart();
  const colors = themes[theme];

  const handleCheckout = () => {
    if (cart.length === 0) {
      Alert.alert('Empty Cart', 'Please add items before checking out.');
      return;
    }
    Alert.alert('🎉 Success', 'Order placed successfully!', [
      { text: 'OK', onPress: () => {
        setCart([]);
        router.replace('/');
      } },
    ]);
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={[styles.summaryCard, { backgroundColor: colors.card, borderColor: colors.border }]}>
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Order Summary</Text>
        {cart.map(item => (
          <View key={item.id} style={styles.summaryItem}>
            <Text style={{ color: colors.text, flex: 1 }} numberOfLines={1}>{item.name} x{item.quantity}</Text>
            <Text style={{ color: colors.text, fontWeight: '600' }}>${(item.price * item.quantity).toFixed(2)}</Text>
          </View>
        ))}
        <View style={[styles.divider, { borderColor: colors.border }]} />
        <View style={styles.summaryItem}>
          <Text style={[styles.totalLabel, { color: colors.text }]}>Total</Text>
          <Text style={[styles.totalAmount, { color: colors.primary }]}>${totalPrice.toFixed(2)}</Text>
        </View>
      </View>

      <TouchableOpacity 
        style={[styles.checkoutButton, { backgroundColor: colors.accent }]}
        onPress={handleCheckout}
      >
        <Text style={styles.checkoutButtonText}>Place Order</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 15 },
  summaryCard: { padding: 20, borderRadius: 12, borderWidth: 1, elevation: 2, marginBottom: 20 },
  sectionTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  summaryItem: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  divider: { borderBottomWidth: 1, marginVertical: 10 },
  totalLabel: { fontSize: 18, fontWeight: 'bold' },
  totalAmount: { fontSize: 22, fontWeight: 'bold' },
  checkoutButton: { padding: 15, borderRadius: 8, alignItems: 'center', marginTop: 10 },
  checkoutButtonText: { color: 'white', fontSize: 18, fontWeight: 'bold' }
});