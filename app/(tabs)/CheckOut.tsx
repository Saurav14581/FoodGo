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
  TextInput,
  Animated,
  Dimensions,
  ActivityIndicator,
} from "react-native";
import { useLocalSearchParams, router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

// Firebase imports
import { initializeApp } from "firebase/app";
import { getDatabase, ref, push, set } from "firebase/database";

const { width } = Dimensions.get("window");

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyA8_QOdkWzspQGrqLMprndVrmx-g3ll3yw",
  authDomain: "foodgo-6e9ed.firebaseapp.com",
  projectId: "foodgo-6e9ed",
  databaseURL: "https://foodgo-6e9ed-default-rtdb.firebaseio.com",
  storageBucket: "foodgo-6e9ed.firebasestorage.app",
  messagingSenderId: "1062627607906",
  appId: "1:1062627607906:web:0a1d86a194836da3fa583b",
  measurementId: "G-R14S6NCGFE",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getDatabase(app);

// Define Addon type
type Addon = {
  name: string;
  price: number;
  selected?: boolean;
};

export default function Checkout() {
  const params = useLocalSearchParams<{
    title: string;
    image: string;
    quantity: string;
    addons?: string;
    total?: string;
  }>();

  const [loading, setLoading] = useState(false);
  const [customerName, setCustomerName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [address, setAddress] = useState("");
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [fadeAnim] = useState(new Animated.Value(0));
  const [slideAnim] = useState(new Animated.Value(50));

  const quantity = Number(params.quantity) || 1;

  // Parse addons safely
  let addons: Addon[] = [];
  try {
    if (params.addons && params.addons !== "undefined") {
      addons = JSON.parse(params.addons);
    }
  } catch (error) {
    console.log("Addons parsing error:", error);
  }

  const total = params.total ? parseFloat(params.total) : 250 * quantity;
  const basePrice = 250;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  const validateForm = () => {
    if (!customerName.trim()) {
      Alert.alert("Error", "Please enter your name");
      return false;
    }
    if (!phoneNumber.trim() || phoneNumber.length < 10) {
      Alert.alert("Error", "Please enter a valid phone number (10 digits)");
      return false;
    }
    if (!address.trim()) {
      Alert.alert("Error", "Please enter your delivery address");
      return false;
    }
    return true;
  };

  // Test Firebase connection
  const testFirebase = async () => {
    try {
      console.log("Testing Firebase connection...");
      const testRef = ref(db, "test");
      await push(testRef, {
        test: "connection",
        timestamp: Date.now(),
      });
      console.log("Firebase connection successful!");
      return true;
    } catch (error: any) {
      console.log("Firebase connection error:", error.message);
      return false;
    }
  };

  const placeOrder = async () => {
    console.log("Order button clicked");

    if (!validateForm()) return;

    setLoading(true);

    try {
      // Test connection first
      const isConnected = await testFirebase();
      if (!isConnected) {
        Alert.alert(
          "Connection Error",
          "Cannot connect to database. Please check your internet."
        );
        return;
      }

      const orderId = `ORD${Date.now()}${Math.floor(Math.random() * 1000)}`;
      const timestamp = Date.now();

      // Prepare order data
      const orderData = {
        id: orderId,
        title: params.title || "Unknown Item",
        image: params.image || "",
        quantity: quantity,
        basePrice: basePrice,
        addons: addons,
        subtotal: basePrice * quantity,
        addonsTotal: addons.reduce((sum, addon) => sum + addon.price, 0),
        total: total,
        customerName: customerName.trim(),
        phone: phoneNumber.trim(),
        address: address.trim(),
        instructions: specialInstructions.trim(),
        status: "pending",
        date: new Date().toISOString(),
        timestamp: timestamp,
        paymentMethod: "Cash on Delivery",
      };

      console.log("Saving order data:", orderData);

      // Save to Firebase - Method 1: Using push for auto ID
      const ordersRef = ref(db, "orders");
      const newOrderRef = push(ordersRef);

      // Save the data
      await set(newOrderRef, orderData);

      console.log("Order saved with ID:", newOrderRef.key);

      // Clear form
      setCustomerName("");
      setPhoneNumber("");
      setAddress("");
      setSpecialInstructions("");

      // Simple alert as requested
      Alert.alert(
        "✅ Order Placed!",
        "Your order has been confirmed successfully.",
        [
          {
            text: "OK",
            onPress: () => {
              // Navigate back to home
              router.replace("/(tabs)");
            },
          },
        ]
      );
    } catch (error: any) {
      console.log("Order error details:", {
        message: error.message,
        code: error.code,
        fullError: error,
      });

      // Show specific error messages
      if (error.code === "PERMISSION_DENIED") {
        Alert.alert(
          "Database Error",
          "Permission denied. Please check Firebase database rules and make sure they allow writes."
        );
      } else if (error.message.includes("network")) {
        Alert.alert("Network Error", "Please check your internet connection.");
      } else {
        Alert.alert("Error", "Failed to place order. Please try again.");
      }
    } finally {
      setLoading(false);
    }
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
        <Text style={styles.headerTitle}>Checkout</Text>
        <View style={styles.headerRight} />
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <Animated.View
          style={[
            styles.content,
            {
              opacity: fadeAnim,
              transform: [{ translateY: slideAnim }],
            },
          ]}
        >
          {/* Order Summary Card */}
          <View style={styles.summaryCard}>
            <View style={styles.cardHeader}>
              <Ionicons name="receipt-outline" size={24} color="#FF6B35" />
              <Text style={styles.cardTitle}>Order Summary</Text>
            </View>

            <View style={styles.itemRow}>
              <Image
                source={{
                  uri: params.image || "https://via.placeholder.com/150",
                }}
                style={styles.itemImage}
              />
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{params.title || "Item"}</Text>
                <Text style={styles.itemDetails}>
                  Quantity: {quantity} × Rs. {basePrice}
                </Text>
                {addons.length > 0 && (
                  <Text style={styles.itemAddons}>
                    {addons.length} addon{addons.length > 1 ? "s" : ""} selected
                  </Text>
                )}
              </View>
              <Text style={styles.itemPrice}>Rs. {basePrice * quantity}</Text>
            </View>

            {/* Addons List */}
            {addons.length > 0 && (
              <View style={styles.addonsSection}>
                <Text style={styles.addonsTitle}>Add-ons:</Text>
                {addons.map((addon, index) => (
                  <View key={index} style={styles.addonRow}>
                    <Text style={styles.addonName}>• {addon.name}</Text>
                    <Text style={styles.addonPrice}>+ Rs. {addon.price}</Text>
                  </View>
                ))}
              </View>
            )}

            {/* Price Breakdown */}
            <View style={styles.priceBreakdown}>
              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>Subtotal</Text>
                <Text style={styles.priceValue}>
                  Rs. {basePrice * quantity}
                </Text>
              </View>
              {addons.length > 0 && (
                <View style={styles.priceRow}>
                  <Text style={styles.priceLabel}>Addons</Text>
                  <Text style={styles.priceValue}>
                    Rs. {addons.reduce((sum, addon) => sum + addon.price, 0)}
                  </Text>
                </View>
              )}
              <View style={styles.priceRow}>
                <Text style={styles.priceLabel}>Delivery Fee</Text>
                <Text style={styles.priceValue}>Rs. 0</Text>
              </View>
              <View style={styles.separator} />
              <View style={[styles.priceRow, styles.totalRow]}>
                <Text style={styles.totalLabel}>Total Amount</Text>
                <Text style={styles.totalValue}>Rs. {total}</Text>
              </View>
            </View>
          </View>

          {/* Customer Information */}
          <View style={styles.formCard}>
            <View style={styles.cardHeader}>
              <Ionicons name="person-outline" size={24} color="#FF6B35" />
              <Text style={styles.cardTitle}>Delivery Details</Text>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Full Name *</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your full name"
                value={customerName}
                onChangeText={setCustomerName}
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Phone Number *</Text>
              <TextInput
                style={styles.input}
                placeholder="Enter your phone number"
                value={phoneNumber}
                onChangeText={setPhoneNumber}
                keyboardType="phone-pad"
                placeholderTextColor="#999"
                maxLength={10}
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>Delivery Address *</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Enter complete delivery address"
                value={address}
                onChangeText={setAddress}
                multiline
                numberOfLines={3}
                placeholderTextColor="#999"
              />
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.inputLabel}>
                Special Instructions (Optional)
              </Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Any special instructions for delivery"
                value={specialInstructions}
                onChangeText={setSpecialInstructions}
                multiline
                numberOfLines={2}
                placeholderTextColor="#999"
              />
            </View>
          </View>

          {/* Payment Method */}
          <View style={styles.paymentCard}>
            <View style={styles.cardHeader}>
              <Ionicons name="card-outline" size={24} color="#FF6B35" />
              <Text style={styles.cardTitle}>Payment Method</Text>
            </View>

            <TouchableOpacity style={styles.paymentOption}>
              <View style={styles.paymentIcon}>
                <Ionicons name="cash-outline" size={20} color="#FF6B35" />
              </View>
              <Text style={styles.paymentText}>Cash on Delivery</Text>
              <View style={styles.radioSelected} />
            </TouchableOpacity>
          </View>

          {/* Estimated Delivery */}
          <View style={styles.deliveryCard}>
            <View style={styles.deliveryInfo}>
              <Ionicons name="time-outline" size={24} color="#4CAF50" />
              <View style={styles.deliveryText}>
                <Text style={styles.deliveryTitle}>Estimated Delivery</Text>
                <Text style={styles.deliveryTime}>20-30 minutes</Text>
              </View>
            </View>
          </View>
        </Animated.View>
      </ScrollView>

      {/* Sticky Order Button */}
      <View style={styles.stickyFooter}>
        <View style={styles.totalContainer}>
          <Text style={styles.footerTotal}>Rs. {total}</Text>
          <Text style={styles.footerSummary}>
            {quantity} item{quantity > 1 ? "s" : ""}
          </Text>
        </View>
        <TouchableOpacity
          style={[styles.confirmButton, loading && styles.disabledButton]}
          onPress={placeOrder}
          disabled={loading}
          activeOpacity={0.9}
        >
          {loading ? (
            <ActivityIndicator color="#FFF" size="small" />
          ) : (
            <>
              <Text style={styles.confirmButtonText}>Confirm Order</Text>
              <Ionicons
                name="checkmark-circle"
                size={20}
                color="#FFF"
                style={styles.buttonIcon}
              />
            </>
          )}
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
  scrollContent: {
    paddingBottom: 100,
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
  content: {
    padding: 20,
  },
  summaryCard: {
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  formCard: {
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  paymentCard: {
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  deliveryCard: {
    backgroundColor: "#FFF",
    borderRadius: 20,
    padding: 20,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginLeft: 12,
  },
  itemRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 10,
    marginRight: 15,
  },
  itemInfo: {
    flex: 1,
  },
  itemName: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  itemDetails: {
    fontSize: 13,
    color: "#666",
    marginBottom: 2,
  },
  itemAddons: {
    fontSize: 12,
    color: "#FF6B35",
  },
  itemPrice: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  addonsSection: {
    backgroundColor: "#F9F9F9",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
  },
  addonsTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  addonRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  addonName: {
    fontSize: 13,
    color: "#666",
  },
  addonPrice: {
    fontSize: 13,
    fontWeight: "600",
    color: "#666",
  },
  priceBreakdown: {
    borderTopWidth: 1,
    borderTopColor: "#EEE",
    paddingTop: 15,
  },
  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 10,
  },
  priceLabel: {
    fontSize: 14,
    color: "#666",
  },
  priceValue: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  separator: {
    height: 1,
    backgroundColor: "#EEE",
    marginVertical: 10,
  },
  totalRow: {
    marginTop: 5,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
  },
  totalValue: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FF6B35",
  },
  inputGroup: {
    marginBottom: 20,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  input: {
    backgroundColor: "#F8F9FA",
    borderWidth: 1,
    borderColor: "#E0E0E0",
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 15,
    color: "#333",
  },
  textArea: {
    minHeight: 60,
    textAlignVertical: "top",
  },
  paymentOption: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8F9FA",
    borderRadius: 12,
    padding: 16,
    borderWidth: 2,
    borderColor: "#FF6B35",
  },
  paymentIcon: {
    backgroundColor: "#FFF1EB",
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  paymentText: {
    flex: 1,
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  radioSelected: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: "#FF6B35",
    borderWidth: 5,
    borderColor: "#FFF",
  },
  deliveryInfo: {
    flexDirection: "row",
    alignItems: "center",
  },
  deliveryText: {
    marginLeft: 15,
  },
  deliveryTitle: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  deliveryTime: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#4CAF50",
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
  totalContainer: {
    flex: 1,
  },
  footerTotal: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#FF6B35",
    marginBottom: 2,
  },
  footerSummary: {
    fontSize: 12,
    color: "#666",
  },
  confirmButton: {
    backgroundColor: "#FF6B35",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30,
    paddingVertical: 16,
    borderRadius: 25,
    flex: 1.5,
  },
  disabledButton: {
    backgroundColor: "#CCCCCC",
  },
  confirmButtonText: {
    color: "#FFF",
    fontSize: 16,
    fontWeight: "bold",
    marginRight: 8,
  },
  buttonIcon: {
    marginLeft: 4,
  },
});
