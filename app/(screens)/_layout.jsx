import { Slot, usePathname, Redirect, useRouter } from "expo-router";
import { View, StyleSheet, ActivityIndicator } from "react-native";
import CustomBottomNav from "./components/CustomBottomNav";
import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../../config/firebase";

export default function ScreensLayout() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return unsub;
  }, []);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <ActivityIndicator size="large" color="#1d4ed8" />
      </View>
    );
  }

  // Pengecekan apakah user sedang di halaman Login atau SignUp
  const isAuthPage = pathname === "/Login" || pathname === "/SignUp";

  // LOGIKA PROTEKSI RUTE
  // 1. Jika belum login dan BUKAN di halaman Login/SignUp -> Lempar ke Login
  if (!user && !isAuthPage) {
    return <Redirect href="/Login" />;
  }

  // 2. Jika SUDAH login tapi malah buka halaman Login/SignUp -> Lempar ke Home
  if (user && isAuthPage) {
    return <Redirect href="/Home" />;
  }

  const shouldShowNavbar = user && !isAuthPage;

  return (
    <View style={styles.container}>
      <View style={{ flex: 1 }}>
        <Slot />
      </View>

      {shouldShowNavbar && (
        <View style={styles.navContainer}>
          <CustomBottomNav activeScreen={pathname} />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  navContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    zIndex: 9999,
    elevation: 10,
  },
});
