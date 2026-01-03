import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  ActivityIndicator,
  SafeAreaView,
  Platform,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { doc, getDoc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "@/config/firebase";
import { useEffect, useState } from "react";
import { Ionicons } from "@expo/vector-icons";

export default function EditItem() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const [nama, setNama] = useState("");
  const [kategori, setKategori] = useState("");
  const [stok, setStok] = useState("");
  const [lokasi, setLokasi] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const snap = await getDoc(doc(db, "items", id));
        if (snap.exists()) {
          const data = snap.data();
          setNama(data.nama || "");
          setKategori(data.kategori || "");
          setStok(String(data.stok ?? ""));
          setLokasi(data.lokasi || "");
        }
      } catch (err) {
        Alert.alert("Error", "Gagal memuat data");
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchItem();
  }, [id]);

  const handleUpdate = async () => {
    if (!nama || !kategori || !stok || !lokasi) {
      Alert.alert("Validasi", "Semua kolom wajib diisi");
      return;
    }

    setSaving(true);
    try {
      await updateDoc(doc(db, "items", id), {
        nama: nama.trim(),
        kategori: kategori.trim(),
        stok: Number(stok),
        lokasi: lokasi.trim(),
      });

      if (Platform.OS === "web") {
        alert("Barang berhasil diperbarui");
      } else {
        Alert.alert("Berhasil", "Barang berhasil diperbarui");
      }
      router.back();
    } catch (error) {
      Alert.alert("Error", error.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = () => {
    const performDelete = async () => {
      try {
        setDeleting(true);
        await deleteDoc(doc(db, "items", id));
        router.replace("/items");
      } catch (error) {
        Alert.alert("Error", error.message);
      } finally {
        setDeleting(false);
      }
    };

    if (Platform.OS === "web") {
      if (window.confirm("Data barang akan dihapus permanen. Lanjutkan?"))
        performDelete();
    } else {
      Alert.alert(
        "Hapus Barang",
        "Data barang akan dihapus permanen. Lanjutkan?",
        [
          { text: "Batal", style: "cancel" },
          { text: "Hapus", style: "destructive", onPress: performDelete },
        ]
      );
    }
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#3B82F6" />
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.headerCard}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={24} color="#1E293B" />
        </TouchableOpacity>
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>Edit Item</Text>
          <Text style={styles.headerSubtitle}>Update product details</Text>
        </View>
        <View style={[styles.headerIconCircle, { backgroundColor: "#E3F2FD" }]}>
          <Ionicons name="create-outline" size={22} color="#3B82F6" />
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.card}>
          {/* INPUT NAMA */}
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
              value={nama}
              onChangeText={setNama}
              placeholder="e.g. Kertas A4"
              placeholderTextColor="#94A3B8"
            />
          </View>

          {/* INPUT KATEGORI */}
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
              value={kategori}
              onChangeText={setKategori}
              placeholder="e.g. Alat Tulis"
              placeholderTextColor="#94A3B8"
            />
          </View>

          {/* INPUT STOK */}
          <Text style={styles.label}>Quantity</Text>
          <View style={styles.inputContainer}>
            <Ionicons
              name="layers-outline"
              size={20}
              color="#94A3B8"
              style={styles.inputIcon}
            />
            <TextInput
              style={styles.input}
              value={stok}
              keyboardType="numeric"
              onChangeText={setStok}
              placeholder="0"
              placeholderTextColor="#94A3B8"
            />
          </View>

          {/* INPUT LOKASI */}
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
              value={lokasi}
              onChangeText={setLokasi}
              placeholder="e.g. Rak A1"
              placeholderTextColor="#94A3B8"
            />
          </View>
        </View>

        {/* BUTTONS */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.saveButton, saving && { opacity: 0.7 }]}
            onPress={handleUpdate}
            disabled={saving}
          >
            {saving ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <>
                <Ionicons
                  name="save-outline"
                  size={20}
                  color="#fff"
                  style={{ marginRight: 8 }}
                />
                <Text style={styles.saveButtonText}>Save Changes</Text>
              </>
            )}
          </TouchableOpacity>

          {/* <TouchableOpacity
            style={[styles.deleteButton, deleting && { opacity: 0.7 }]}
            onPress={handleDelete}
            disabled={deleting}
          >
            {deleting ? (
              <ActivityIndicator color="#EF4444" />
            ) : (
              <>
                <Ionicons
                  name="trash-outline"
                  size={20}
                  color="#EF4444"
                  style={{ marginRight: 8 }}
                />
                <Text style={styles.deleteButtonText}>Delete Item</Text>
              </>
            )}
          </TouchableOpacity> */}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
  },
  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#F8FAFC",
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
  buttonContainer: {
    gap: 12,
  },
  saveButton: {
    backgroundColor: "#3B82F6",
    paddingVertical: 18,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    elevation: 2,
  },
  saveButtonText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 16,
  },
  deleteButton: {
    backgroundColor: "transparent",
    paddingVertical: 18,
    borderRadius: 20,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#FEE2E2",
    marginBottom: 20,
  },
  deleteButtonText: {
    color: "#EF4444",
    fontWeight: "800",
    fontSize: 16,
  },
});
