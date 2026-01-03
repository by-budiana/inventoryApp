import React, { useState, useEffect } from "react";
import { useRouter } from "expo-router";
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  ActivityIndicator,
  RefreshControl,
} from "react-native";
import {
  Package,
  TrendingUp,
  AlertCircle,
  ChevronRight,
  LayoutDashboard,
} from "lucide-react-native";

import { db, auth } from "../../config/firebase";
import {
  collection,
  onSnapshot,
  query,
  orderBy,
  limit,
} from "firebase/firestore";

export default function Home() {
  const router = useRouter();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const user = auth.currentUser;

  // Mendapatkan data user (Inisial)
  const userInitial = user?.email
    ? user.email.substring(0, 1).toUpperCase()
    : "AD";

  const fetchData = () => {
    // Kita ambil semua untuk perhitungan statistik, tapi nanti di list kita batasi
    const q = query(collection(db, "items"), orderBy("createdAt", "desc"));

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const itemsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setItems(itemsData);
      setLoading(false);
      setRefreshing(false);
    });

    return unsubscribe;
  };

  useEffect(() => {
    const unsub = fetchData();
    return () => unsub();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    fetchData();
  };

  // Statistik
  const totalItems = items.length;
  const totalStokBarang = items.reduce(
    (acc, curr) => acc + (Number(curr.stok) || 0),
    0
  );
  const lowStockCount = items.filter(
    (item) => (Number(item.stok) || 0) < 10
  ).length;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {/* ✅ HEADER CARD PREMIUM */}
        <View style={styles.headerCard}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.headerTitle}>Dashboard</Text>
              <Text style={styles.headerSubtitle}>Quick stock overview</Text>
            </View>

            {/* Avatar bisa diklik ke Profile */}
            <TouchableOpacity
              style={styles.avatar}
              onPress={() => router.push("/Profile")}
            >
              <Text style={styles.avatarText}>{userInitial}</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.statsGrid}>
            <StatCard
              title="Total SKU"
              value={totalItems}
              icon={<Package size={18} color="#3b82f6" />}
              bgColor="#eff6ff"
            />
            <StatCard
              title="Total Stok"
              value={totalStokBarang}
              icon={<TrendingUp size={18} color="#10b981" />}
              bgColor="#ecfdf5"
            />
            <StatCard
              title="Low Stock"
              value={lowStockCount}
              icon={<AlertCircle size={18} color="#ef4444" />}
              bgColor="#fef2f2"
            />
          </View>
        </View>

        {/* CONTENT */}
        <View style={styles.contentSection}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Items</Text>
            <TouchableOpacity onPress={() => router.push("/Inventory")}>
              <Text style={styles.viewAllText}>View All</Text>
            </TouchableOpacity>
          </View>

          {loading ? (
            <ActivityIndicator
              size="large"
              color="#3b82f6"
              style={{ marginTop: 20 }}
            />
          ) : items.length === 0 ? (
            <View style={styles.emptyContainer}>
              <LayoutDashboard size={48} color="#cbd5e1" />
              <Text style={styles.emptyText}>Belum ada data barang</Text>
            </View>
          ) : (
            // Hanya tampilkan 5 item terbaru di dashboard agar tidak kepanjangan
            items
              .slice(0, 5)
              .map((item) => (
                <InventoryItem
                  key={item.id}
                  item={item}
                  onPress={() =>
                    router.push({
                      pathname: "/edit-item",
                      params: { id: item.id },
                    })
                  }
                />
              ))
          )}
        </View>

        {/* Tambahan padding bawah agar tidak tertutup navbar */}
        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

/* ================= COMPONENTS ================= */

const StatCard = ({ title, value, icon, bgColor }) => (
  <View style={styles.statCard}>
    <View style={[styles.iconBox, { backgroundColor: bgColor }]}>{icon}</View>
    <Text style={styles.statLabel}>{title}</Text>
    <Text style={styles.statValue}>{value}</Text>
  </View>
);

const InventoryItem = ({ item, onPress }) => {
  const stockNum = Number(item.stok) || 0;
  const isLow = stockNum < 10;
  const isOut = stockNum === 0;

  return (
    <TouchableOpacity style={styles.itemCard} onPress={onPress}>
      <View style={styles.itemInfo}>
        <View style={styles.itemTextContainer}>
          <Text style={styles.itemName} numberOfLines={1}>
            {item.nama}
          </Text>
          <Text style={styles.itemCode}>
            {item.kategori} • {item.lokasi}
          </Text>

          <View style={styles.stockBadgeContainer}>
            <Text
              style={[
                styles.stockText,
                { color: isOut ? "#ef4444" : isLow ? "#f59e0b" : "#10b981" },
              ]}
            >
              Stok: {stockNum}
            </Text>
          </View>
        </View>
      </View>
      <ChevronRight size={20} color="#cbd5e1" />
    </TouchableOpacity>
  );
};

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#F8FAFC" },

  /* HEADER */
  headerCard: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    borderRadius: 32,
    marginTop: 20,
    padding: 24,
    elevation: 2,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 12,
  },

  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  headerTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#1e293b",
  },

  headerSubtitle: {
    fontSize: 14,
    color: "#64748b",
  },

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: "#3b82f6",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 4,
    borderColor: "#eff6ff",
  },

  avatarText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },

  statsGrid: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  statCard: {
    width: "31%",
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 12,
    borderWidth: 1,
    borderColor: "#f1f5f9",
  },

  iconBox: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
  },

  statLabel: {
    fontSize: 10,
    fontWeight: "600",
    color: "#94a3b8",
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },

  statValue: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1e293b",
    marginTop: 2,
  },

  /* CONTENT */
  contentSection: {
    paddingHorizontal: 20,
    marginTop: 25,
  },

  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 15,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: "800",
    color: "#1e293b",
  },

  viewAllText: {
    color: "#3b82f6",
    fontWeight: "700",
    fontSize: 14,
  },

  itemCard: {
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 24,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    borderWidth: 1,
    borderColor: "#f1f5f9",
  },

  itemInfo: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
  },

  itemTextContainer: {
    flex: 1,
  },

  itemName: {
    fontWeight: "700",
    fontSize: 16,
    color: "#1e293b",
  },

  itemCode: {
    fontSize: 13,
    color: "#94a3b8",
    marginTop: 2,
  },

  stockBadgeContainer: {
    marginTop: 8,
  },

  stockText: {
    fontSize: 13,
    fontWeight: "700",
  },

  emptyContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 40,
  },

  emptyText: {
    marginTop: 10,
    color: "#94a3b8",
    fontSize: 14,
    fontWeight: "500",
  },
});
