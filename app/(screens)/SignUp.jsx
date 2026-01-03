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
  ScrollView,
} from "react-native";
import { createUserWithEmailAndPassword, signOut } from "firebase/auth";
import { auth } from "../../config/firebase";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";


export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  // app/(screens)/SignUp.jsx

  const handleSignUp = async () => {
    if (!email || !password || !confirmPassword) {
      Alert.alert("Error", "Semua kolom harus diisi");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Password dan Konfirmasi Password tidak cocok");
      return;
    }

    try {
      // 1. Buat User
      await createUserWithEmailAndPassword(auth, email, password);

      // 2. PAKSA LOGOUT seketika agar tidak terdeteksi Login oleh _layout
      await signOut(auth);

      // 3. Tampilkan Pesan Sukses
      Alert.alert(
        "Pendaftaran Berhasil",
        "Akun Anda telah terdaftar. Silakan login untuk melanjutkan.",
        [
          {
            text: "Ke Halaman Login",
            onPress: () => router.replace("/Login"),
          },
        ]
      );
    } catch (error) {
      let errorMessage = "Terjadi kesalahan saat mendaftar.";
      if (error.code === "auth/email-already-in-use") {
        errorMessage = "Email sudah terdaftar. Silakan gunakan email lain.";
      } else if (error.code === "auth/weak-password") {
        errorMessage = "Password terlalu lemah (minimal 6 karakter).";
      }
      Alert.alert("Pendaftaran Gagal", errorMessage);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={{ flex: 1 }}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.content}
        >
          {/* Header Area */}
          <View style={styles.headerArea}>
            <View style={styles.logoBox}>
              <Ionicons name="person-add" size={45} color="white" />
            </View>
            <Text style={styles.appName}>Daftar Akun Baru</Text>
            <Text style={styles.appTagline}>
              Mulai kelola inventaris Anda sekarang
            </Text>
          </View>

          {/* Form Card */}
          <View style={styles.formCard}>
            <Text style={styles.welcomeText}>Registrasi</Text>
            <Text style={styles.subWelcome}>Lengkapi data di bawah ini</Text>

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
                placeholder="Buat password"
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

            {/* Confirm Password */}
            <Text style={styles.label}>Konfirmasi Password</Text>
            <View style={styles.inputContainer}>
              <Ionicons
                name="shield-checkmark-outline"
                size={20}
                color="#94a3b8"
                style={styles.inputIcon}
              />
              <TextInput
                placeholder="Ulangi password"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry={!showPassword}
                style={styles.input}
              />
            </View>

            {/* Button Daftar */}
            <TouchableOpacity style={styles.signUpBtn} onPress={handleSignUp}>
              <Text style={styles.signUpBtnText}>Daftar Sekarang</Text>
            </TouchableOpacity>

            {/* Footer */}
            <View style={styles.footerRow}>
              <Text style={styles.noAccountText}>Sudah punya akun? </Text>
              <TouchableOpacity onPress={() => router.push("/Login")}>
                <Text style={styles.loginLink}>Masuk di sini</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.copyright}>© 2025 Inventory Manager</Text>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#1d4ed8",
  },
  content: {
    paddingHorizontal: 25,
    paddingTop: 60,
    paddingBottom: 40,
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
    textAlign: "center",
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
  signUpBtn: {
    backgroundColor: "#1d4ed8",
    height: 55,
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    marginTop: 10,
    elevation: 4,
    shadowColor: "#1d4ed8",
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
  signUpBtnText: {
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
  loginLink: {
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
