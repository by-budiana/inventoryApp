import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Modal,
  TextInput,
  Alert,
  SafeAreaView,
  Platform,
} from "react-native";
import { useEffect, useState } from "react";
import {
  collection,
  onSnapshot,
  addDoc,
  doc,
  getDoc,
  updateDoc,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/config/firebase";
import { Ionicons } from "@expo/vector-icons";

export default function Transactions() {
  const [items, setItems] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [jumlah, setJumlah] = useState("");
  const [modalVisible, setModalVisible] = useState(false);
  const [type, setType] = useState("masuk");

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "items"), (snap) => {
      setItems(
        snap.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))
      );
    });
    return () => unsub();
  }, []);

  const prosesTransaksi = async () => {
    const qty = Number(jumlah);
    if (!qty || qty <= 0) {
      Alert.alert("Validasi", "Jumlah harus lebih dari 0");
      return;
    }

    try {
      const ref = doc(db, "items", selectedItem.id);
      const snap = await getDoc(ref);
      const stokSekarang = snap.data().stok;

      if (type === "keluar" && stokSekarang < qty) {
        Alert.alert("Gagal", "Stok tidak mencukupi");
        return;
      }

      const stokBaru =
        type === "masuk" ? stokSekarang + qty : stokSekarang - qty;

      await updateDoc(ref, { stok: stokBaru });

      await addDoc(collection(db, "transactions"), {
        itemId: selectedItem.id,
        namaBarang: selectedItem.nama,
        type,
        jumlah: qty,
        tanggal: serverTimestamp(),
      });

      setModalVisible(false);
      setJumlah("");
      setType("masuk");

      if (Platform.OS === "web") {
        alert("Transaksi berhasil dicatat");
      } else {
        Alert.alert("Berhasil", "Transaksi berhasil dicatat");
      }
    } catch (error) {
      Alert.alert("Error", error.message);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER - Konsisten dengan Dashboard/Inventory */}
      <View style={styles.headerCard}>
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>Transactions</Text>
          <Text style={styles.headerSubtitle}>Record stock movement</Text>
        </View>
        <View style={[styles.headerIconCircle, { backgroundColor: "#E8F5E9" }]}>
          <Ionicons name="swap-vertical-outline" size={24} color="#2E7D32" />
        </View>
      </View>

      <Text style={styles.sectionTitle}>SELECT ITEM</Text>

      {/* LIST ITEMS */}
      <FlatList
        data={items}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.7}
            onPress={() => {
              setSelectedItem(item);
              setModalVisible(true);
            }}
          >
            <View style={styles.cardContent}>
              <View style={styles.itemInfo}>
                <Text style={styles.itemName}>{item.nama}</Text>
                <Text style={styles.itemStock}>Current Stock: {item.stok}</Text>
              </View>
              <View style={styles.actionIcon}>
                <Ionicons name="add-circle" size={32} color="#3B82F6" />
              </View>
            </View>
          </TouchableOpacity>
        )}
      />

      {/* MODAL BOTTOM SHEET */}
      <Modal transparent visible={modalVisible} animationType="slide">
        <TouchableOpacity
          style={styles.sheetOverlay}
          activeOpacity={1}
          onPress={() => setModalVisible(false)}
        >
          <TouchableOpacity activeOpacity={1} style={styles.sheet}>
            <View style={styles.sheetHandle} />
            <Text style={styles.sheetTitle}>New Transaction</Text>
            <Text style={styles.selectedItemText}>{selectedItem?.nama}</Text>

            <View style={styles.toggleRow}>
              <TouchableOpacity
                style={[
                  styles.toggleBtn,
                  type === "masuk" && styles.toggleActiveIn,
                ]}
                onPress={() => setType("masuk")}
              >
                <Text
                  style={[
                    styles.toggleText,
                    type === "masuk" && styles.toggleTextActive,
                  ]}
                >
                  Stock In
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.toggleBtn,
                  type === "keluar" && styles.toggleActiveOut,
                ]}
                onPress={() => setType("keluar")}
              >
                <Text
                  style={[
                    styles.toggleText,
                    type === "keluar" && styles.toggleTextActive,
                  ]}
                >
                  Stock Out
                </Text>
              </TouchableOpacity>
            </View>

            <TextInput
              style={styles.input}
              placeholder="Enter Quantity"
              placeholderTextColor="#94A3B8"
              keyboardType="numeric"
              value={jumlah}
              onChangeText={setJumlah}
              autoFocus={true}
            />

            <TouchableOpacity
              style={[
                styles.submitBtn,
                type === "keluar"
                  ? { backgroundColor: "#EF4444" }
                  : { backgroundColor: "#10B981" },
              ]}
              onPress={prosesTransaksi}
            >
              <Text style={styles.submitText}>Confirm Transaction</Text>
            </TouchableOpacity>
          </TouchableOpacity>
        </TouchableOpacity>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    justifyContent: "space-between",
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
  headerTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1E293B",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 2,
  },
  headerIconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#94A3B8",
    marginTop: 30,
    marginBottom: 15,
    marginHorizontal: 25,
    letterSpacing: 1.2,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 120,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 24,
    padding: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#F1F5F9",
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  itemName: {
    fontSize: 18,
    fontWeight: "700",
    color: "#1E293B",
  },
  itemStock: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 4,
  },
  sheetOverlay: {
    flex: 1,
    backgroundColor: "rgba(15, 23, 42, 0.5)",
    justifyContent: "flex-end",
  },
  sheet: {
    backgroundColor: "#fff",
    padding: 24,
    borderTopLeftRadius: 32,
    borderTopRightRadius: 32,
    paddingBottom: Platform.OS === "ios" ? 40 : 24,
  },
  sheetHandle: {
    width: 40,
    height: 5,
    backgroundColor: "#E2E8F0",
    borderRadius: 10,
    alignSelf: "center",
    marginBottom: 20,
  },
  sheetTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: "#1E293B",
    textAlign: "center",
  },
  selectedItemText: {
    fontSize: 16,
    color: "#3B82F6",
    fontWeight: "600",
    textAlign: "center",
    marginTop: 5,
    marginBottom: 20,
  },
  toggleRow: {
    flexDirection: "row",
    backgroundColor: "#F1F5F9",
    borderRadius: 20,
    padding: 6,
    marginBottom: 20,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 16,
    alignItems: "center",
  },
  toggleActiveIn: {
    backgroundColor: "#10B981",
  },
  toggleActiveOut: {
    backgroundColor: "#EF4444",
  },
  toggleText: {
    fontWeight: "700",
    color: "#64748B",
  },
  toggleTextActive: {
    color: "#fff",
  },
  input: {
    backgroundColor: "#F8FAFC",
    padding: 18,
    borderRadius: 20,
    fontSize: 16,
    color: "#1E293B",
    borderWidth: 1,
    borderColor: "#F1F5F9",
    marginBottom: 20,
  },
  submitBtn: {
    padding: 18,
    borderRadius: 20,
    alignItems: "center",
    elevation: 2,
  },
  submitText: {
    color: "#fff",
    fontWeight: "800",
    fontSize: 16,
  },
});
