import { View, Text, StyleSheet } from "react-native";

export default function Home() {
  return (
    <View style={styles.container}>
      {/* Tarjeta de bienvenida */}
      <View style={styles.card}>
        <Text style={styles.emoji}>🚀</Text>
        <Text style={styles.title}>¡Bienvenido!</Text>
        <Text style={styles.subtitle}>Esta es tu página de inicio</Text>
      </View>

      {/* Estadísticas */}
      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Text style={styles.statNumber}>24</Text>
          <Text style={styles.statLabel}>Proyectos</Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.statNumber}>152</Text>
          <Text style={styles.statLabel}>Tareas</Text>
        </View>

        <View style={styles.statBox}>
          <Text style={styles.statNumber}>8</Text>
          <Text style={styles.statLabel}>Equipos</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#121212", // fondo más oscuro para contraste
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  card: {
    backgroundColor: "#1e1e1e",
    borderRadius: 20,
    paddingVertical: 40,
    paddingHorizontal: 30,
    alignItems: "center",
    marginBottom: 40,
    width: "100%",
    maxWidth: 400,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
    elevation: 8, // sombra en Android
  },
  emoji: {
    fontSize: 60,
    marginBottom: 15,
  },
  title: {
    fontSize: 30,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: "#bbb",
    textAlign: "center",
  },
  statsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
    maxWidth: 400,
  },
  statBox: {
    backgroundColor: "#1e1e1e",
    borderRadius: 15,
    paddingVertical: 20,
    alignItems: "center",
    flex: 1,
    marginHorizontal: 5,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  statNumber: {
    fontSize: 26,
    color: "#4CAF50",
    fontWeight: "bold",
  },
  statLabel: {
    fontSize: 14,
    color: "#aaa",
    marginTop: 5,
  },
});
