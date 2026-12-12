import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Drawer } from "expo-router/drawer";
import { signOut } from "firebase/auth";
import { TouchableOpacity } from "react-native";
import { auth } from "../firebase/firebase";

export default function Layout() {
  const cerrarSesion = async () => {
    try {
      await signOut(auth);
      alert("Sesión cerrada correctamente");
      router.replace("/login");
    } catch (error) {
      alert("Error al cerrar sesión");
    }
  };

  return (
    <Drawer
      screenOptions={{
        headerStyle: {
          backgroundColor: "#E899B4",
        },
        headerTintColor: "#FFFFFF",
        headerTitleStyle: {
          fontWeight: "bold",
        },
        drawerStyle: {
          backgroundColor: "#FFF9FB",
        },
        drawerActiveTintColor: "#B85C7E",
        drawerInactiveTintColor: "#6B5B63",
        headerRight: () => (
          <TouchableOpacity onPress={cerrarSesion} style={{ marginRight: 15 }}>
            <Ionicons name="log-out-outline" size={28} color="#FFFFFF" />
          </TouchableOpacity>
        ),
      }}
    >
      <Drawer.Screen
        name="index"
        options={{
          headerShown: false,
          swipeEnabled: false,
          drawerItemStyle: { display: "none" },
        }}
      />

      <Drawer.Screen
        name="splash"
        options={{
          headerShown: false,
          swipeEnabled: false,
          drawerItemStyle: { display: "none" },
        }}
      />

      <Drawer.Screen
        name="login"
        options={{
          headerShown: false,
          swipeEnabled: false,
          drawerLabel: "Login",
          title: "Login",
          drawerItemStyle: { display: "none" },
        }}
      />

      <Drawer.Screen
        name="signup"
        options={{
          headerShown: false,
          swipeEnabled: false,
          drawerItemStyle: { display: "none" },
        }}
      />

      <Drawer.Screen
        name="inicio"
        options={{
          drawerLabel: "Inicio",
          title: "Inicio - JASHFLOWER",
          drawerIcon: ({ size }) => (
            <Ionicons name="home" size={size} color="#7CB388" />
          ),
        }}
      />

      <Drawer.Screen
        name="explore"
        options={{
          drawerLabel: "Nosotros",
          title: "Sobre JASHFLOWER",
          drawerIcon: ({ size }) => (
            <Ionicons name="flower" size={size} color="#E899B4" />
          ),
        }}
      />

      <Drawer.Screen
        name="crud"
        options={{
          drawerLabel: "Productos",
          title: "Catálogo y Stock",
          drawerIcon: ({ size }) => (
            <Ionicons name="bag-handle" size={size} color="#A688C4" />
          ),
        }}
      />

      <Drawer.Screen
        name="contactos"
        options={{
          drawerLabel: "Contactos",
          title: "Contáctanos",
          drawerIcon: ({ size }) => (
            <Ionicons name="call" size={size} color="#6BA8C9" />
          ),
        }}
      />
    </Drawer>
  );
}
