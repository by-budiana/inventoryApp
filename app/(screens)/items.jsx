import {
  View,
  Text,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  Alert,
  TextInput,
  Keyboard,
  Platform,
  SafeAreaView,
} from "react-native";
import { useEffect, useState } from "react";
import { collection, onSnapshot, deleteDoc, doc } from "firebase/firestore";
import { db } from "@/config/firebase";
import { useRouter } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function Items() {
  const [items, setItems] = useState([]);
  const [search, setSearch] = useState("");
  const router = useRouter();

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "items"), (snapshot) => {
      const data = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
      }));
      setItems(data);
    });
    return () => unsub();
  }, []);

  const handleDelete = async (id, nama) => {
    const performDelete = async () => {
      try {
        await deleteDoc(doc(db, "items", id));
        if (Platform.OS === "web") alert("Barang berhasil dihapus");
      } catch (err) {
        Alert.alert("Error", err.message);
      }
    };

    if (Platform.OS === "web") {
      if (window.confirm(`Yakin ingin menghapus "${nama}"?`)) performDelete();
    } else {
      Alert.alert("Hapus Barang", `Yakin ingin menghapus "${nama}"?`, [
        { text: "Batal", style: "cancel" },
        { text: "Hapus", style: "destructive", onPress: performDelete },
      ]);
    }
  };

  const filteredItems = items.filter((item) =>
    (item.nama || "").toLowerCase().includes(search.toLowerCase())
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER - Meniru gaya Dashboard Card */}
      <View style={styles.headerCard}>
        <View style={styles.headerInfo}>
          <Text style={styles.headerTitle}>Inventory</Text>
          <Text style={styles.headerSubtitle}>Manage your products</Text>
        </View>
        <View style={styles.profileBadge}>
          <Text style={styles.profileText}>JD</Text>
        </View>
      </View>

      {/* SEARCH BAR - Lebih Modern */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBox}>
          <Ionicons name="search-outline" size={20} color="#94A3B8" />
          <TextInput
            placeholder="Search items..."
            placeholderTextColor="#94A3B8"
            style={styles.searchInput}
            value={search}
            onChangeText={setSearch}
          />
          {search.length > 0 && (
            <TouchableOpacity onPress={() => setSearch("")}>
              <Ionicons name="close-circle" size={18} color="#94A3B8" />
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* LIST ITEMS */}
      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={<Text style={styles.empty}>No items found</Text>}
        renderItem={({ item }) => {
          const stok = Number(item.stok || 0);
          const isLow = stok < 10 && stok > 0;
          const isOut = stok === 0;

          return (
            <TouchableOpacity
              style={styles.card}
              onPress={() =>
                router.push({ pathname: "/edit-item", params: { id: item.id } })
              }
            >
              <View style={styles.cardContent}>
                <View style={{ flex: 1 }}>
                  <Text style={styles.itemName}>{item.nama}</Text>
                  <Text style={styles.itemMeta}>
                    {item.kategori} • {item.lokasi}
                  </Text>
                  <Text
                    style={[
                      styles.itemStok,
                      isOut
                        ? { color: "#EF4444" }
                        : isLow
                        ? { color: "#F59E0B" }
                        : { color: "#10B981" },
                    ]}
                  >
                    Stok: {stok}
                  </Text>
                </View>
                <View style={styles.cardActions}>
                  <TouchableOpacity
                    onPress={() => handleDelete(item.id, item.nama)}
                    style={styles.deleteBtn}
                  >
                    <Ionicons name="trash-outline" size={18} color="#EF4444" />
                  </TouchableOpacity>
                  <Ionicons name="chevron-forward" size={20} color="#CBD5E1" />
                </View>
              </View>
            </TouchableOpacity>
          );
        }}
      />

      {/* FAB - Rounded Circle */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() => router.push("add-item")}
      >
        <Ionicons name="add" size={30} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#F8FAFC", // Warna background abu muda konsisten
  },
  headerCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    marginTop: 20,
    padding: 24,
    borderRadius: 32, // Rounded besar konsisten dengan gambar
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#1E293B",
  },
  headerSubtitle: {
    fontSize: 14,
    color: "#64748B",
    marginTop: 2,
  },
  profileBadge: {
    width: 45,
    height: 45,
    borderRadius: 22.5,
    backgroundColor: "#3B82F6",
    alignItems: "center",
    justifyContent: "center",
  },
  profileText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 14,
  },
  searchContainer: {
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 10,
  },
  searchBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    height: 55,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#F1F5F9",
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 15,
    color: "#1E293B",
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 150,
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
  },
  itemName: {
    fontSize: 17,
    fontWeight: "700",
    color: "#1E293B",
  },
  itemMeta: {
    fontSize: 13,
    color: "#94A3B8",
    marginTop: 4,
  },
  itemStok: {
    fontSize: 14,
    fontWeight: "600",
    marginTop: 8,
  },
  cardActions: {
    flexDirection: "row",
    alignItems: "center",
  },
  deleteBtn: {
    padding: 10,
    marginRight: 5,
  },
  empty: {
    textAlign: "center",
    marginTop: 50,
    color: "#94A3B8",
    fontSize: 15,
  },
  fab: {
    position: "absolute",
    right: 25,
    bottom: 110, // Disesuaikan agar di atas Nav Bar
    backgroundColor: "#3B82F6",
    width: 65,
    height: 65,
    borderRadius: 32.5,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
    shadowColor: "#3B82F6",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
  },
});
