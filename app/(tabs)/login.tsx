// // FoodGoLogin.tsx
// import React, { useState } from "react";
// import {
//   SafeAreaView,
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   StyleSheet,
//   Alert,
//   KeyboardAvoidingView,
//   Platform,
// } from "react-native";
// import { Ionicons } from "@expo/vector-icons";

// const FoodGoLogin: React.FC = () => {
//   const [email, setEmail] = useState<string>("");
//   const [password, setPassword] = useState<string>("");

//   const handleLogin = (): void => {
//     if (!email || !password) {
//       Alert.alert("Error", "Please enter email and password");
//     } else {
//       Alert.alert("Success", `Logged in as ${email}`);
//       // TODO: Call your backend API or Firebase auth here
//     }
//   };

//   return (
//     <SafeAreaView style={styles.safe}>
//       <KeyboardAvoidingView
//         behavior={Platform.OS === "ios" ? "padding" : undefined}
//         style={styles.container}
//       >
//         {/* Logo / Branding */}
//         <View style={styles.logoContainer}>
//           <Ionicons name="fast-food" size={60} color="#FF6A00" />
//           <Text style={styles.logoText}>FoodGo</Text>
//         </View>

//         {/* Title */}
//         <Text style={styles.title}>Welcome Back!</Text>
//         <Text style={styles.subtitle}>
//           Login to continue ordering your favorite meals
//         </Text>

//         {/* Input Fields */}
//         <View style={styles.inputContainer}>
//           <TextInput
//             placeholder="Email"
//             placeholderTextColor="#aaa"
//             style={styles.input}
//             keyboardType="email-address"
//             autoCapitalize="none"
//             value={email}
//             onChangeText={setEmail}
//           />
//           <TextInput
//             placeholder="Password"
//             placeholderTextColor="#aaa"
//             style={styles.input}
//             secureTextEntry
//             value={password}
//             onChangeText={setPassword}
//           />
//         </View>

//         {/* Forgot Password */}
//         <TouchableOpacity
//           onPress={() => Alert.alert("Forgot Password", "Reset your password")}
//         >
//           <Text style={styles.forgot}>Forgot Password?</Text>
//         </TouchableOpacity>

//         {/* Login Button */}
//         <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
//           <Text style={styles.loginText}>Login</Text>
//         </TouchableOpacity>

//         {/* Sign Up */}
//         <View style={styles.signupRow}>
//           <Text style={styles.signupText}>Don't have an account? </Text>
//           <TouchableOpacity
//             onPress={() => Alert.alert("Sign Up", "Go to Sign Up screen")}
//           >
//             <Text style={styles.signupLink}>Sign Up</Text>
//           </TouchableOpacity>
//         </View>
//       </KeyboardAvoidingView>
//     </SafeAreaView>
//   );
// };

// export default FoodGoLogin;

// const styles = StyleSheet.create({
//   safe: { flex: 1, backgroundColor: "#111" },
//   container: {
//     flex: 1,
//     padding: 20,
//     justifyContent: "center",
//   },
//   logoContainer: {
//     alignItems: "center",
//     marginBottom: 30,
//   },
//   logoText: {
//     color: "#FF6A00",
//     fontSize: 32,
//     fontWeight: "bold",
//     marginTop: 10,
//   },
//   title: {
//     color: "#fff",
//     fontSize: 26,
//     fontWeight: "bold",
//     textAlign: "center",
//     marginBottom: 6,
//   },
//   subtitle: {
//     color: "#aaa",
//     fontSize: 16,
//     textAlign: "center",
//     marginBottom: 20,
//   },
//   inputContainer: {
//     marginBottom: 15,
//   },
//   input: {
//     backgroundColor: "#222",
//     color: "#fff",
//     paddingHorizontal: 15,
//     paddingVertical: 12,
//     borderRadius: 10,
//     marginBottom: 12,
//     fontSize: 16,
//   },
//   forgot: {
//     color: "#FF6A00",
//     textAlign: "right",
//     marginBottom: 20,
//     fontWeight: "500",
//   },
//   loginBtn: {
//     backgroundColor: "#FF6A00",
//     paddingVertical: 14,
//     borderRadius: 10,
//     marginBottom: 20,
//   },
//   loginText: {
//     color: "#fff",
//     fontSize: 18,
//     fontWeight: "bold",
//     textAlign: "center",
//   },
//   signupRow: {
//     flexDirection: "row",
//     justifyContent: "center",
//   },
//   signupText: {
//     color: "#aaa",
//     fontSize: 16,
//   },
//   signupLink: {
//     color: "#FF6A00",
//     fontSize: 16,
//     fontWeight: "bold",
//   },
// });
