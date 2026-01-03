import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  ActivityIndicator,
} from "react-native";
import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db } from "@/config/firebase";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function AddItem() {
  const router = useRouter();

  const [nama, setNama] = useState("");
  const [kategori, setKategori] = useState("");
  const [stok, setStok] = useState("");
  const [lokasi, setLokasi] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSave = async () => {
    if (!nama || !kategori || !stok || !lokasi) {
      Alert.alert("Validasi", "Semua field wajib diisi");
      return;
    }

    if (isNaN(stok) || Number(stok) < 0) {
      Alert.alert("Validasi", "Stok harus berupa angka valid");
      return;
    }

    try {
      setLoading(true);

      await addDoc(collection(db, "items"), {
        nama: nama.trim(),
        kategori: kategori.trim(),
        stok: Number(stok),
        lokasi: lokasi.trim(),
        createdAt: serverTimestamp(),
      });

      if (Platform.OS === "web") {
        alert("Barang berhasil ditambahkan");
      } else {
        Alert.alert("Berhasil", "Barang berhasil ditambahkan");
      }
      router.back();
    } catch (error) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER - Konsisten dengan Dashboard & Edit Item */}
      <View style={styles.headerCard}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color="#1E293B" />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>Add Item</Text>
          <Text style={styles.headerSubtitle}>Create new product entry</Text>
        </View>
        <View style={[styles.headerIconCircle, { backgroundColor: "#E0F2FE" }]}>
          <Ionicons name="add-circle-outline" size={24} color="#0EA5E9" />
        </View>
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.scrollContent}
          keyboardDismissMode="on-drag"
        >
          {/* FORM CARD */}
          <View style={styles.card}>
            <Text style={styles.label}>Product Name</Text>
            <View style={styles.inputContainer}>
              <Ionicons
                name="cube-outline"
                size={20}
                color="#94A3B8"
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                placeholder="e.g. Meja Kantor"
                placeholderTextColor="#94A3B8"
                value={nama}
                onChangeText={setNama}
              />
            </View>

            <Text style={styles.label}>Category</Text>
            <View style={styles.inputContainer}>
              <Ionicons
                name="pricetag-outline"
                size={20}
                color="#94A3B8"
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                placeholder="e.g. Furniture"
                placeholderTextColor="#94A3B8"
                value={kategori}
                onChangeText={setKategori}
              />
            </View>

            <Text style={styles.label}>Initial Stock</Text>
            <View style={styles.inputContainer}>
              <Ionicons
                name="layers-outline"
                size={20}
                color="#94A3B8"
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                placeholder="0"
                placeholderTextColor="#94A3B8"
                keyboardType="numeric"
                value={stok}
                onChangeText={setStok}
              />
            </View>

            <Text style={styles.label}>Warehouse Location</Text>
            <View style={styles.inputContainer}>
              <Ionicons
                name="location-outline"
                size={20}
                color="#94A3B8"
                style={styles.inputIcon}
              />
              <TextInput
                style={styles.input}
                placeholder="e.g. Gudang A, Rak 2"
                placeholderTextColor="#94A3B8"
                value={lokasi}
                onChangeText={setLokasi}
              />
            </View>
          </View>

          {/* SAVE BUTTON */}
          <TouchableOpacity
            style={[styles.saveButton, loading && { opacity: 0.7 }]}
            onPress={handleSave}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <Ionicons
                  name="checkmark-circle-outline"
                  size={22}
                  color="#fff"
                  style={{ marginRight: 8 }}
                />
                <Text style={styles.saveButtonText}>Save Product</Text>
              </>
            )}
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC", // Background Slate yang bersih
  },
  headerCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 20,
    padding: 24,
    borderRadius: 32,
    flexDirection: "row",
    alignItems: "center",
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.05,
        shadowRadius: 10,
      },
      android: { elevation: 3 },
      web: { boxShadow: "0px 4px 12px rgba(0, 0, 0, 0.05)" },
    }),
  },
  backButton: {
    marginRight: 16,
    padding: 4,
  },
  headerInfo: {
    flex: 1,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: "#1E293B",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 2,
  },
  headerIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 150,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: "#F1F5F9",
    marginBottom: 20,
  },
  label: {
    fontSize: 13,
    fontWeight: "700",
    color: "#94A3B8",
    marginBottom: 8,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#F1F5F9",
    paddingHorizontal: 16,
    marginBottom: 20,
  },
  inputIcon: {
    marginRight: 12,
  },
  input: {
    flex: 1,
    paddingVertical: 14,
    fontSize: 15,
    color: "#1E293B",
  },
  saveButton: {
    backgroundColor: "#3B82F6",
    paddingVertical: 18,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    marginBottom: 20,
  },
  saveButtonText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 16,
  },
});
