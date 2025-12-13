import React from "react";
import {
  ScrollView,
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Dimensions,
} from "react-native";
import { router } from "expo-router";
import { Ionicons } from "@expo/vector-icons";
import { categories } from "./data/foodData";
// import { categories } from '../../data/foodData';

const { width } = Dimensions.get("window");

export default function HomePage() {
  const featuredItem = categories[0];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#FF6B35" />

      {/* Header with User Info */}
      <View style={styles.header}>
        <View style={styles.headerContent}>
          <View>
            <Text style={styles.greeting}>Good morning 👋</Text>
            <Text style={styles.userName}>Saurav Bhujel</Text>
          </View>
          <TouchableOpacity style={styles.cartButton}>
            <Ionicons name="cart-outline" size={24} color="#FF6B35" />
            <View style={styles.cartBadge}>
              <Text style={styles.cartBadgeText}>3</Text>
            </View>
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >
        {/* Hero Banner */}
        <View style={styles.heroContainer}>
          <Image
            source={require("../../assets/images/Pizza.jpg")}
            style={styles.heroImage}
          />
          <View style={styles.heroOverlay}>
            <Text style={styles.heroTitle}>Special Offer!</Text>
            <Text style={styles.heroSubtitle}>Get 20% off on all pizzas</Text>
            <TouchableOpacity style={styles.heroButton}>
              <Text style={styles.heroButtonText}>Order Now</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Quick Categories */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Categories</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.categoriesScroll}
          >
            {categories.map((item, index) => (
              <TouchableOpacity
                key={index}
                style={styles.categoryCard}
                onPress={() =>
                  router.push({
                    pathname: "/Order",
                    params: {
                      title: item.title,
                      image: Image.resolveAssetSource(item.image).uri,
                      category: item.title,
                    },
                  })
                }
              >
                <View
                  style={[
                    styles.categoryIcon,
                    { backgroundColor: item.color || "#FF6B35" },
                  ]}
                >
                  <Image source={item.image} style={styles.categoryImage} />
                </View>
                <Text style={styles.categoryTitle}>{item.title}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Popular Items */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Popular Items</Text>
            <TouchableOpacity>
              <Text style={styles.seeAll}>See all</Text>
            </TouchableOpacity>
          </View>

          {categories.slice(0, 3).map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.popularItem}
              onPress={() =>
                router.push({
                  pathname: "/Order",
                  params: {
                    title: item.title,
                    image: Image.resolveAssetSource(item.image).uri,
                    category: item.title,
                  },
                })
              }
            >
              <Image source={item.image} style={styles.popularImage} />
              <View style={styles.popularInfo}>
                <Text style={styles.popularTitle}>{item.title}</Text>
                <Text style={styles.popularDescription}>
                  Fresh ingredients, authentic taste
                </Text>
                <View style={styles.popularFooter}>
                  <Text style={styles.popularPrice}>Rs. 250</Text>
                  <View style={styles.rating}>
                    <Ionicons name="star" size={16} color="#FFD700" />
                    <Text style={styles.ratingText}>4.5</Text>
                  </View>
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        {/* Quick Order Button */}
        <TouchableOpacity
          style={styles.orderButton}
          onPress={() =>
            router.push({
              pathname: "/Order",
              params: {
                title: featuredItem.title,
                image: Image.resolveAssetSource(featuredItem.image).uri,
              },
            })
          }
        >
          <Ionicons name="fast-food-outline" size={24} color="#FFF" />
          <Text style={styles.orderButtonText}>Quick Order</Text>
        </TouchableOpacity>
      </ScrollView>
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
    backgroundColor: "#FFF",
    paddingHorizontal: 20,
    paddingTop: 10,
    paddingBottom: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    elevation: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
  },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  greeting: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  userName: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
  },
  cartButton: {
    padding: 10,
    borderRadius: 20,
    backgroundColor: "#FFF1EB",
    position: "relative",
  },
  cartBadge: {
    position: "absolute",
    top: -5,
    right: -5,
    backgroundColor: "#FF6B35",
    width: 20,
    height: 20,
    borderRadius: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  cartBadgeText: {
    color: "#FFF",
    fontSize: 12,
    fontWeight: "bold",
  },
  heroContainer: {
    margin: 20,
    borderRadius: 20,
    overflow: "hidden",
    height: 180,
  },
  heroImage: {
    width: "100%",
    height: "100%",
  },
  heroOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: "rgba(0,0,0,0.6)",
    padding: 20,
  },
  heroTitle: {
    color: "#FFF",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 5,
  },
  heroSubtitle: {
    color: "#FFF",
    fontSize: 14,
    marginBottom: 15,
  },
  heroButton: {
    backgroundColor: "#FF6B35",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 25,
    alignSelf: "flex-start",
  },
  heroButtonText: {
    color: "#FFF",
    fontWeight: "bold",
    fontSize: 14,
  },
  section: {
    marginHorizontal: 20,
    marginBottom: 25,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#333",
  },
  seeAll: {
    color: "#FF6B35",
    fontSize: 14,
    fontWeight: "600",
  },
  categoriesScroll: {
    marginLeft: -5,
  },
  categoryCard: {
    alignItems: "center",
    marginRight: 20,
    width: 80,
  },
  categoryIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
    overflow: "hidden",
  },
  categoryImage: {
    width: 35,
    height: 35,
    resizeMode: "contain",
  },
  categoryTitle: {
    fontSize: 13,
    color: "#666",
    textAlign: "center",
  },
  popularItem: {
    flexDirection: "row",
    backgroundColor: "#FFF",
    borderRadius: 15,
    padding: 15,
    marginBottom: 12,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  popularImage: {
    width: 80,
    height: 80,
    borderRadius: 10,
  },
  popularInfo: {
    flex: 1,
    marginLeft: 15,
    justifyContent: "space-between",
  },
  popularTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 5,
  },
  popularDescription: {
    fontSize: 13,
    color: "#666",
    marginBottom: 10,
  },
  popularFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  popularPrice: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#FF6B35",
  },
  rating: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#FFF9F2",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  ratingText: {
    marginLeft: 4,
    fontSize: 12,
    fontWeight: "600",
    color: "#666",
  },
  orderButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FF6B35",
    marginHorizontal: 20,
    marginVertical: 20,
    paddingVertical: 16,
    borderRadius: 25,
    elevation: 6,
    shadowColor: "#FF6B35",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  orderButtonText: {
    color: "#FFF",
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 10,
  },
});
