import { Tabs } from "expo-router";
import { Ionicons } from "@expo/vector-icons";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: "#4CAF50", // Color de ícono activo
        tabBarInactiveTintColor: "#999", // Color de ícono inactivo
        tabBarStyle: {
          backgroundColor: "#1a1a1a", // Fondo de la barra
          borderTopColor: "#333", // Borde superior
        },
        headerStyle: {
          backgroundColor: "#1a1a1a", // Fondo del header
        },
        headerTintColor: "#fff", // Color del texto en el header
      }}
    >
      {/* --- Pestaña Inicio --- */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Inicio",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />

      {/* --- Pestaña Explorar --- */}
      <Tabs.Screen
        name="explore"
        options={{
          title: "Explorar",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="compass" size={size} color={color} />
          ),
        }}
      />

      {/* --- Pestaña Perfil --- */}
      <Tabs.Screen
        name="profile"
        options={{
          title: "Perfil",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="person" size={size} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
