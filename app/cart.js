import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useCart } from '../contexts/CartContext';
import { themes } from '../theme/theme';

export default function CartScreen() {
  const router = useRouter();
  const { cart, addToCart, decreaseQuantity, removeFromCart, theme, totalPrice } = useCart();
  const colors = themes[theme];

  const renderCartItem = ({ item }) => (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
<Image source={{ uri: item.image }} style={styles.productImage} />
      <View style={styles.cardDetails}>
        <Text style={[styles.productName, { color: colors.text }]} numberOfLines={1}>{item.name}</Text>
        <Text style={[styles.productPrice, { color: colors.accent }]}>${(item.price * item.quantity).toFixed(2)}</Text>
        
        <View style={styles.quantityContainer}>
          <TouchableOpacity onPress={() => decreaseQuantity(item.id)} style={[styles.qtyButton, {backgroundColor: colors.background}]}>
            <Ionicons name="remove" size={16} color={colors.text} />
          </TouchableOpacity>
          <Text style={[styles.quantityText, { color: colors.text }]}>{item.quantity}</Text>
          <TouchableOpacity onPress={() => addToCart(item)} style={[styles.qtyButton, {backgroundColor: colors.background}]}>
            <Ionicons name="add" size={16} color={colors.text} />
          </TouchableOpacity>
          
          <TouchableOpacity onPress={() => removeFromCart(item.id)} style={styles.removeButton}>
            <Ionicons name="trash-outline" size={18} color="red" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <FlatList
        data={cart}
        keyExtractor={(item) => item.id}
        renderItem={renderCartItem}
        contentContainerStyle={styles.listContent}
      />
      
      {cart.length > 0 ? (
        <View style={[styles.footer, { backgroundColor: colors.card, borderTopColor: colors.border }]}>
          <View style={styles.totalContainer}>
            <Text style={[styles.totalLabel, { color: colors.secondary }]}>Total Amount</Text>
            <Text style={[styles.totalText, { color: colors.text }]}>${totalPrice.toFixed(2)}</Text>
          </View>
          <TouchableOpacity 
            style={[styles.checkoutButton, { backgroundColor: colors.primary }]}
            onPress={() => router.push('/checkout')}
          >
            <Text style={styles.checkoutButtonText}>Proceed to Checkout</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons name="cart-outline" size={80} color={colors.border} />
          <Text style={[styles.emptyText, { color: colors.secondary }]}>Your cart is empty</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  listContent: { padding: 15 },
  card: { flexDirection: 'row', padding: 10, marginBottom: 15, borderRadius: 12, borderWidth: 1, elevation: 1 },
  productImage: { width: 80, height: 80, borderRadius: 8 },
  cardDetails: { flex: 1, paddingLeft: 15 },
  productName: { fontSize: 16, fontWeight: '600' },
  productPrice: { fontSize: 16, fontWeight: 'bold', marginVertical: 5 },
  quantityContainer: { flexDirection: 'row', alignItems: 'center', marginTop: 5 },
  qtyButton: { padding: 6, borderRadius: 8, marginHorizontal: 5 },
  quantityText: { fontSize: 16, fontWeight: 'bold', marginHorizontal: 10 },
  removeButton: { marginLeft: 'auto', padding: 5 },
  footer: { padding: 20, borderTopWidth: 1, elevation: 5 },
  totalContainer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 15 },
  totalLabel: { fontSize: 16 },
  totalText: { fontSize: 22, fontWeight: 'bold' },
  checkoutButton: { padding: 15, borderRadius: 8, alignItems: 'center' },
  checkoutButtonText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
  emptyContainer: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  emptyText: { marginTop: 20, fontSize: 18 }
});