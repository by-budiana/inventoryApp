import React from "react";
 import { Platform } from "react-native"; // Tambahkan ini di bagian import
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  ScrollView,
} from "react-native";
import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { auth } from "@/config/firebase";
import { signOut } from "firebase/auth";

export default function Profile() {
  const router = useRouter();
  const user = auth?.currentUser;

 

  const handleLogout = () => {
    console.log("handleLogout dipanggil..."); // Ini akan muncul di Console Browser (F12)

    const performLogout = async () => {
      try {
        console.log("Proses SignOut...");
        await signOut(auth);
        router.replace("/Login");
      } catch (error) {
        console.error(error);
      }
    };

    if (Platform.OS === "web") {
      // Di Web, gunakan konfirmasi browser standar agar pasti muncul
      if (window.confirm("Apakah Anda yakin ingin keluar?")) {
        performLogout();
      }
    } else {
      // Di Mobile, gunakan Alert standar
      Alert.alert("Logout", "Yakin ingin keluar?", [
        { text: "Batal", style: "cancel" },
        { text: "Logout", style: "destructive", onPress: performLogout },
      ]);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {/* HEADER PROFILE */}
        <View style={styles.headerCard}>
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>
              {user?.email?.charAt(0).toUpperCase() || "U"}
            </Text>
          </View>
          <Text style={styles.name}>
            {user?.displayName || "Admin Inventory"}
          </Text>
          <Text style={styles.email}>{user?.email || "Tidak ada email"}</Text>
        </View>

        {/* MENU OPTIONS */}
        <View style={styles.menuContainer}>
          <Text style={styles.sectionTitle}>Account Settings</Text>
          <View style={styles.menuCard}>
            <ProfileItem
              icon="person-outline"
              label="Edit Profile"
              onPress={() => router.push("/edit-profile")}
            />
            <ProfileItem
              icon="lock-closed-outline"
              label="Change Password"
              onPress={() => router.push("/change-password")}
            />
          </View>

          <Text style={styles.sectionTitle}>Preferences</Text>
          <View style={styles.menuCard}>
            <ProfileItem
              icon="notifications-outline"
              label="Notifications"
              onPress={() => Alert.alert("Info", "Fitur dalam pengembangan")}
            />
            <ProfileItem
              icon="shield-checkmark-outline"
              label="Privacy & Security"
              onPress={() => Alert.alert("Info", "Fitur dalam pengembangan")}
            />
          </View>
        </View>

        {/* LOGOUT BUTTON */}
        <TouchableOpacity
          style={styles.logoutBtn}
          onPress={() => {
            console.log("Tombol diklik!");
            handleLogout();
          }}
          activeOpacity={0.8}
        >
          <MaterialCommunityIcons name="logout" size={22} color="#fff" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

// Komponen Item Menu (Diletakkan di luar fungsi utama agar bersih)
const ProfileItem = ({ icon, label, onPress }) => (
  <TouchableOpacity style={styles.menuItem} onPress={onPress}>
    <View style={styles.menuLeft}>
      <View style={styles.iconWrapper}>
        <Ionicons name={icon} size={20} color="#1d4ed8" />
      </View>
      <Text style={styles.menuLabel}>{label}</Text>
    </View>
    <Ionicons name="chevron-forward" size={18} color="#cbd5e1" />
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8fafc",
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 120,
  },
  headerCard: {
    backgroundColor: "#fff",
    borderRadius: 30,
    padding: 30,
    alignItems: "center",
    marginBottom: 25,
    borderWidth: 1,
    borderColor: "#f1f5f9",
    elevation: 2,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: "#1d4ed8",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
    elevation: 5,
    shadowColor: "#1d4ed8",
    shadowOpacity: 0.3,
  },
  avatarText: {
    fontSize: 36,
    fontWeight: "800",
    color: "#fff",
  },
  name: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1e293b",
  },
  email: {
    fontSize: 14,
    color: "#64748b",
    marginTop: 4,
  },
  menuContainer: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#94a3b8",
    marginBottom: 10,
    marginLeft: 5,
    textTransform: "uppercase",
    letterSpacing: 1,
  },
  menuCard: {
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: 5,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: "#f1f5f9",
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: 15,
    paddingHorizontal: 15,
  },
  menuLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconWrapper: {
    width: 36,
    height: 36,
    backgroundColor: "#eff6ff",
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 15,
  },
  menuLabel: {
    fontSize: 15,
    fontWeight: "600",
    color: "#334155",
  },
  logoutBtn: {
    backgroundColor: "#ef4444",
    height: 55,
    borderRadius: 18,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
    elevation: 4,
    shadowColor: "#ef4444",
    shadowOpacity: 0.2,
  },
  logoutText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
    marginLeft: 10,
  },
});
