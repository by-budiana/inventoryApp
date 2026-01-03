import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Dimensions,
} from "react-native";
import { Home, Package, ReceiptText, User } from "lucide-react-native";
import { useRouter } from "expo-router";

const { width } = Dimensions.get("window");

export default function CustomBottomNav({ activeScreen }) {
  const router = useRouter();
  const isActive = (path) => activeScreen === path;

  return (
    <View style={styles.navBar}>
      <TouchableOpacity
        style={styles.navItem}
        onPress={() => router.push("/Home")}
      >
        <Home size={24} color={isActive("/Home") ? "#1d4ed8" : "#94a3b8"} />
        <Text style={[styles.navText, isActive("/Home") && styles.activeText]}>
          Home
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.navItem}
        onPress={() => router.push("/items")}
      >
        <Package size={24} color={isActive("/items") ? "#1d4ed8" : "#94a3b8"} />
        <Text style={[styles.navText, isActive("/items") && styles.activeText]}>
          Inventory
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.navItem}
        onPress={() => router.push("/transactions")}
      >
        <ReceiptText
          size={24}
          color={isActive("/transactions") ? "#1d4ed8" : "#94a3b8"}
        />
        <Text
          style={[
            styles.navText,
            isActive("/transactions") && styles.activeText,
          ]}
        >
          History
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.navItem}
        onPress={() => router.push("/Profile")}
      >
        <User size={24} color={isActive("/Profile") ? "#1d4ed8" : "#94a3b8"} />
        <Text
          style={[styles.navText, isActive("/Profile") && styles.activeText]}
        >
          Profile
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  navBar: {
    flexDirection: "row",
    backgroundColor: "white",
    height: 75,
    marginHorizontal: 15,
    marginBottom: 20, // Mengangkat navbar sedikit ke atas layar
    borderRadius: 25,
    justifyContent: "space-around",
    alignItems: "center",
    elevation: 20, // Bayangan untuk Android
    shadowColor: "#000", // Bayangan untuk iOS
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    borderWidth: 1,
    borderColor: "#f1f5f9",
  },
  navItem: { alignItems: "center", justifyContent: "center", flex: 1 },
  navText: { fontSize: 10, color: "#94a3b8", marginTop: 4, fontWeight: "600" },
  activeText: { color: "#1d4ed8" },
});
