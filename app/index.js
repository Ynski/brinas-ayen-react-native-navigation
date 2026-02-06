import React from 'react';
import { View, Text, FlatList, StyleSheet, TouchableOpacity, Image, Switch } from 'react-native';
import { useCart } from '../contexts/CartContext';
import { themes } from '../theme/theme';

const PRODUCTS = [
  { id: '1', name: 'Wireless Headphones', price: 149.99, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=400' },
  { id: '2', name: 'Smart Watch Series 7', price: 399.00, image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?q=80&w=400' },
  { id: '3', name: 'Mechanical Keyboard', price: 120.50, image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?q=80&w=400' }, // Updated Link
{ id: '4', name: 'Portable Speaker', price: 89.00, image: 'https://images.unsplash.com/photo-1589256193395-d2279155f8eb?q=80&w=400' },
  { id: '5', name: 'Gaming Mouse', price: 55.00, image: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?q=80&w=400' },
];

export default function HomeScreen() {
  const { addToCart, theme, toggleTheme } = useCart();
  const colors = themes[theme];

  const renderProduct = ({ item }) => (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <Image source={{ uri: item.image }} style={styles.productImage} />
      <View style={styles.cardDetails}>
        <Text style={[styles.productName, { color: colors.text }]} numberOfLines={1}>{item.name}</Text>
        <Text style={[styles.productPrice, { color: colors.accent }]}>${item.price.toFixed(2)}</Text>
        <TouchableOpacity 
          style={[styles.addButton, { backgroundColor: colors.primary }]}
          onPress={() => addToCart(item)}
        >
          <Text style={styles.addButtonText}>Add to Cart</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.subHeader}>
        <Text style={[styles.welcomeText, { color: colors.text }]}>Featured Products</Text>
        <View style={styles.themeToggle}>
          <Text style={{color: colors.text, marginRight: 5}}>Dark</Text>
          <Switch value={theme === 'dark'} onValueChange={toggleTheme} trackColor={{false: '#767577', true: colors.primary}} />
        </View>
      </View>

      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        renderItem={renderProduct}
        contentContainerStyle={styles.listContent}
        numColumns={2} // Grid layout
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  subHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 15 },
  welcomeText: { fontSize: 18, fontWeight: 'bold' },
  themeToggle: { flexDirection: 'row', alignItems: 'center' },
  listContent: { padding: 10, paddingBottom: 30 },
  card: { flex: 0.5, margin: 5, padding: 10, borderRadius: 12, borderWidth: 1, alignItems: 'center', elevation: 2, shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4 },
  productImage: { width: 100, height: 100, borderRadius: 8, marginBottom: 10 },
  cardDetails: { width: '100%', alignItems: 'center' },
  productName: { fontSize: 14, fontWeight: '600', marginBottom: 5, textAlign: 'center' },
  productPrice: { fontSize: 16, fontWeight: 'bold', marginBottom: 10 },
  addButton: { width: '100%', paddingVertical: 8, borderRadius: 8, alignItems: 'center' },
  addButtonText: { color: 'white', fontWeight: '600' },
});