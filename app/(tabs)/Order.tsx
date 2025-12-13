import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  SafeAreaView,
  StatusBar,
  Alert,
  Dimensions,
  Animated,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { Addon } from "./types";
// import { Addon } from '../types/index';

const { width } = Dimensions.get("window");

const ADDONS: Addon[] = [
  { name: "Extra Cheese", price: 40, selected: false },
  { name: "French Fries", price: 80, selected: false },
  { name: "Soft Drink", price: 50, selected: false },
  { name: "Garlic Bread", price: 60, selected: false },
  { name: "Spicy Sauce", price: 20, selected: false },
  { name: "Extra Dip", price: 30, selected: false },
];

export default function Order() {
  const params = useLocalSearchParams<{
    title: string;
    image: string;
    category?: string;
  }>();

  const [quantity, setQuantity] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState<Addon[]>(ADDONS);
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(50));

  const BASE_PRICE = 250;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 500,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const toggleAddon = (index: number) => {
    const updatedAddons = [...selectedAddons];
    updatedAddons[index].selected = !updatedAddons[index].selected;
    setSelectedAddons(updatedAddons);
  };

  const calculateTotal = () => {
    const addonsTotal = selectedAddons
      .filter((addon) => addon.selected)
      .reduce((sum, addon) => sum + addon.price, 0);

    return BASE_PRICE * quantity + addonsTotal;
  };

  // In Order.tsx, in the handleOrder function:
  const handleOrder = () => {
    const selectedItems = selectedAddons.filter((addon) => addon.selected);

    router.push({
      pathname: "/(tabs)/CheckOut",
      params: {
        title: params.title,
        image: params.image,
        quantity: String(quantity),
        addons: JSON.stringify(selectedItems), // Make sure this is stringified
        total: String(calculateTotal()),
      },
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF" />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => router.back()}
        >
          <Ionicons name="arrow-back" size={24} color="#333" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>{params.title}</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Food Image with Overlay */}
        <View style={styles.imageContainer}>
          <Image source={{ uri: params.image }} style={styles.mainImage} />
          <View style={styles.imageOverlay}>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryText}>
                {params.category || "Food"}
              </Text>
            </View>
            <View style={styles.ratingBadge}>
              <Ionicons name="star" size={16} color="#FFF" />
              <Text style={styles.ratingText}>4.5</Text>
            </View>
          </View>
        </View>

        <Animated.View
          style={[
            styles.contentBox,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          {/* Title & Price */}
          <View style={styles.titleRow}>
            <View>
              <Text style={styles.foodTitle}>{params.title}</Text>
              <Text style={styles.preparationTime}>⏱️ 20-30 min</Text>
            </View>
            <Text style={styles.price}>Rs. {BASE_PRICE}</Text>
          </View>

          {/* Description */}
          <Text style={styles.description}>
            Delicious {params.title} made with fresh ingredients, authentic
            spices, and cooked to perfection. Our chefs use only the finest
            ingredients to ensure the best taste.
          </Text>

          {/* Quantity Selector */}
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Quantity</Text>
            <View style={styles.qtyContainer}>
              <TouchableOpacity
                style={[styles.qtyBtn, quantity === 1 && styles.disabledBtn]}
                onPress={() => setQuantity((prev) => Math.max(1, prev - 1))}
                disabled={quantity === 1}
              >
                <Text style={styles.qtyText}>-</Text>
              </TouchableOpacity>

              <View style={styles.qtyDisplay}>
                <Text style={styles.qtyCount}>{quantity}</Text>
              </View>

              <TouchableOpacity
                style={styles.qtyBtn}
                onPress={() => setQuantity((prev) => prev + 1)}
              >
                <Text style={styles.qtyText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>

          {/* Addons Section */}
          <View style={styles.section}>
            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>Customize Your Order</Text>
              <Text style={styles.optionalText}>Optional</Text>
            </View>

            <View style={styles.addonsGrid}>
              {selectedAddons.map((addon, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.addonCard,
                    addon.selected && styles.selectedAddon,
                  ]}
                  onPress={() => toggleAddon(index)}
                >
                  <View style={styles.addonHeader}>
                    <Ionicons
                      name={
                        addon.selected
                          ? "checkmark-circle"
                          : "add-circle-outline"
                      }
                      size={24}
                      color={addon.selected ? "#FF6B35" : "#666"}
                    />
                    <Text
                      style={[
                        styles.addonName,
                        addon.selected && styles.selectedAddonName,
                      ]}
                    >
                      {addon.name}
                    </Text>
                  </View>
                  <Text style={styles.addonPrice}>+ Rs. {addon.price}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>

          {/* Order Summary Preview */}
          <View style={styles.summaryPreview}>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Item Total</Text>
              <Text style={styles.summaryValue}>
                Rs. {BASE_PRICE * quantity}
              </Text>
            </View>
            <View style={styles.summaryRow}>
              <Text style={styles.summaryLabel}>Addons</Text>
              <Text style={styles.summaryValue}>
                Rs.{" "}
                {selectedAddons
                  .filter((a) => a.selected)
                  .reduce((sum, a) => sum + a.price, 0)}
              </Text>
            </View>
            <View style={[styles.summaryRow, styles.totalRow]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>Rs. {calculateTotal()}</Text>
            </View>
          </View>
        </Animated.View>
      </ScrollView>

      {/* Sticky Order Button */}
      <View style={styles.stickyFooter}>
        <View style={styles.priceContainer}>
          <Text style={styles.footerPrice}>Rs. {calculateTotal()}</Text>
          <Text style={styles.footerItems}>
            {quantity} item{quantity > 1 ? "s" : ""}
          </Text>
        </View>
        <TouchableOpacity
          style={styles.orderButton}
          onPress={handleOrder}
          activeOpacity={0.9}
        >
          <Text style={styles.orderButtonText}>Proceed to Checkout</Text>
          <Ionicons name="arrow-forward" size={20} color="#FFF" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8F9FA",
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: "#FFF",
    borderBottomWidth: 1,
    borderBottomColor: "#EEE",
  },
  backButton: {
    padding: 5,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  headerRight: {
    width: 34,
  },
  imageContainer: {
    position: "relative",
  },
  mainImage: {
    width: "100%",
    height: 280,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  imageOverlay: {
    position: "absolute",
    top: 20,
    left: 20,
    right: 20,
    flexDirection: "row",
    justifyContent: "space-between",
  },
  categoryBadge: {
    backgroundColor: "rgba(255, 107, 53, 0.9)",
    paddingHorizontal: 15,
    paddingVertical: 6,
    borderRadius: 20,
  },
  categoryText: {
    color: "#FFF",
    fontSize: 12,
    fontWeight: "600",
  },
  ratingBadge: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(0, 0, 0, 0.7)",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  ratingText: {
    color: "#FFF",
    fontSize: 12,
    fontWeight: "600",
    marginLeft: 4,
  },
  contentBox: {
    paddingHorizontal: 20,
    paddingTop: 25,
    paddingBottom: 100,
  },
  titleRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 15,
  },
  foodTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
  },
  preparationTime: {
    fontSize: 14,
    color: "#666",
  },
  price: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#FF6B35",
  },
  description: {
    fontSize: 15,
    lineHeight: 22,
    color: "#666",
    marginBottom: 30,
  },
  section: {
    marginBottom: 25,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  optionalText: {
    fontSize: 12,
    color: "#999",
  },
  qtyContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#FFF",
    borderRadius: 15,
    padding: 10,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  qtyBtn: {
    backgroundColor: "#FF6B35",
    width: 45,
    height: 45,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
  },
  disabledBtn: {
    backgroundColor: "#CCC",
  },
  qtyDisplay: {
    flex: 1,
    alignItems: "center",
  },
  qtyCount: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
  },
  qtyText: {
    color: "#FFF",
    fontSize: 24,
    fontWeight: "bold",
  },
  addonsGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  addonCard: {
    width: "48%",
    backgroundColor: "#FFF",
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    borderWidth: 2,
    borderColor: "#EEE",
  },
  selectedAddon: {
    borderColor: "#FF6B35",
    backgroundColor: "#FFF9F5",
  },
  addonHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  addonName: {
    fontSize: 14,
    fontWeight: "600",
    color: "#666",
    marginLeft: 8,
    flex: 1,
  },
  selectedAddonName: {
    color: "#333",
  },
  addonPrice: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#FF6B35",
    textAlign: "right",
  },
  summaryPreview: {
    backgroundColor: "#FFF",
    borderRadius: 15,
    padding: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  summaryLabel: {
    fontSize: 15,
    color: "#666",
  },
  summaryValue: {
    fontSize: 15,
    fontWeight: "600",
    color: "#333",
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: "#EEE",
    paddingTop: 12,
    marginTop: 5,
  },
  totalLabel: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
  },
  totalValue: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FF6B35",
  },
  stickyFooter: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "#FFF",
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 15,
    borderTopWidth: 1,
    borderTopColor: "#EEE",
    elevation: 8,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  priceContainer: {
    flex: 1,
  },
  footerPrice: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FF6B35",
    marginBottom: 2,
  },
  footerItems: {
    fontSize: 12,
    color: "#666",
  },
  orderButton: {
    backgroundColor: "#FF6B35",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 25,
    paddingVertical: 16,
    borderRadius: 25,
    flex: 1.5,
    elevation: 4,
    shadowColor: "#FF6B35",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  orderButtonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
    marginRight: 8,
  },
});
