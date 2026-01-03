import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  KeyboardAvoidingView,
  Platform,
  Alert,
  StatusBar,
} from "react-native";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../config/firebase";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Silakan isi email dan password");
      return;
    }
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.replace("/Home");
    } catch (error) {
      Alert.alert("Login Gagal", "Email atau password salah.");
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={styles.content}
      >
        {/* Bagian Atas / Logo Area */}
        <View style={styles.headerArea}>
          <View style={styles.logoBox}>
            <Ionicons name="cube" size={50} color="white" />
          </View>
          <Text style={styles.appName}>Inventory Manager</Text>
          <Text style={styles.appTagline}>Kelola stok dengan mudah</Text>
        </View>

        {/* Form Card */}
        <View style={styles.formCard}>
          <Text style={styles.welcomeText}>Selamat Datang</Text>
          <Text style={styles.subWelcome}>Silakan login untuk melanjutkan</Text>

          {/* Input Email */}
          <Text style={styles.label}>Email</Text>
          <View style={styles.inputContainer}>
            <Ionicons
              name="mail-outline"
              size={20}
              color="#94a3b8"
              style={styles.inputIcon}
            />
            <TextInput
              placeholder="nama@email.com"
              value={email}
              onChangeText={setEmail}
              style={styles.input}
              autoCapitalize="none"
              keyboardType="email-address"
            />
          </View>

          {/* Input Password */}
          <Text style={styles.label}>Password</Text>
          <View style={styles.inputContainer}>
            <Ionicons
              name="lock-closed-outline"
              size={20}
              color="#94a3b8"
              style={styles.inputIcon}
            />
            <TextInput
              placeholder="Masukkan password"
              value={password}
              onChangeText={setPassword}
              secureTextEntry={!showPassword}
              style={styles.input}
            />
            <TouchableOpacity onPress={() => setShowPassword(!showPassword)}>
              <Ionicons
                name={showPassword ? "eye-off-outline" : "eye-outline"}
                size={20}
                color="#94a3b8"
              />
            </TouchableOpacity>
          </View>

          {/* Opsi Tambahan */}
          <View style={styles.forgotRow}>
            <TouchableOpacity>
              <Text style={styles.forgotText}>Lupa password?</Text>
            </TouchableOpacity>
          </View>

          {/* Tombol Masuk */}
          <TouchableOpacity style={styles.loginBtn} onPress={handleLogin}>
            <Text style={styles.loginBtnText}>Masuk</Text>
          </TouchableOpacity>

          {/* Footer Card */}
          <View style={styles.footerRow}>
            <Text style={styles.noAccountText}>Belum punya akun? </Text>
            <TouchableOpacity onPress={() => router.push("/SignUp")}>
              <Text style={styles.signUpLink}>Daftar Sekarang</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.copyright}>© 2025 Inventory Manager</Text>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1d4ed8", // Biru pekat sesuai dashboard
  },
  content: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 25,
  },
  headerArea: {
    alignItems: "center",
    marginBottom: 40,
  },
  logoBox: {
    width: 80,
    height: 80,
    backgroundColor: "rgba(255, 255, 255, 0.2)",
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 15,
  },
  appName: {
    fontSize: 24,
    fontWeight: "bold",
    color: "white",
  },
  appTagline: {
    fontSize: 14,
    color: "rgba(255, 255, 255, 0.8)",
    marginTop: 5,
  },
  formCard: {
    backgroundColor: "white",
    borderRadius: 30,
    padding: 25,
    elevation: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
  },
  welcomeText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#1e293b",
  },
  subWelcome: {
    fontSize: 14,
    color: "#64748b",
    marginBottom: 25,
    marginTop: 5,
  },
  label: {
    fontSize: 13,
    fontWeight: "600",
    color: "#1e293b",
    marginBottom: 8,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f8fafc",
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 55,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#f1f5f9",
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: "#1e293b",
  },
  forgotRow: {
    alignItems: "flex-end",
    marginBottom: 25,
  },
  forgotText: {
    color: "#3b82f6",
    fontSize: 13,
    fontWeight: "600",
  },
  loginBtn: {
    backgroundColor: "#1d4ed8",
    height: 55,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
    shadowColor: "#1d4ed8",
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  loginBtnText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
  footerRow: {
    flexDirection: "row",
    justifyContent: "center",
    marginTop: 25,
  },
  noAccountText: {
    color: "#64748b",
    fontSize: 13,
  },
  signUpLink: {
    color: "#3b82f6",
    fontSize: 13,
    fontWeight: "bold",
  },
  copyright: {
    textAlign: "center",
    color: "white",
    fontSize: 11,
    marginTop: 40,
    opacity: 0.7,
  },
});
