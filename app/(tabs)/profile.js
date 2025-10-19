import { View, Text, StyleSheet, ScrollView } from "react-native";

export default function Profile() {
  const achievements = [
    { id: 1, icon: "🏆", title: "Primera meta", desc: "Completaste tu primer proyecto" },
    { id: 2, icon: "⭐", title: "Estrella ascendente", desc: "Alcanzaste 10 proyectos" },
    { id: 3, icon: "🎯", title: "Enfocado", desc: "Completaste 50 tareas" },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Encabezado del perfil */}
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Text style={styles.avatarText}>JP</Text>
        </View>
        <Text style={styles.name}>Juan Pérez</Text>
        <Text style={styles.email}>juan@ejemplo.com</Text>
        <Text style={styles.role}>Desarrollador</Text>
      </View>

      {/* Sección de estadísticas */}
      <View style={styles.infoSection}>
        <Text style={styles.sectionTitle}>Estadísticas</Text>
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>142</Text>
            <Text style={styles.statLabel}>Seguidores</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>89</Text>
            <Text style={styles.statLabel}>Siguiendo</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>24</Text>
            <Text style={styles.statLabel}>Posts</Text>
          </View>
        </View>
      </View>

      {/* Sección de logros */}
      <View style={styles.achievementsSection}>
        <Text style={styles.sectionTitle}>Logros</Text>
        {achievements.map((a) => (
          <View key={a.id} style={styles.achievementCard}>
            <Text style={styles.achievementIcon}>{a.icon}</Text>
            <View style={styles.achievementInfo}>
              <Text style={styles.achievementTitle}>{a.title}</Text>
              <Text style={styles.achievementDesc}>{a.desc}</Text>
            </View>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const ACCENT = "#4CAF50";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#25292e",
  },
  profileHeader: {
    alignItems: "center",
    padding: 30,
    backgroundColor: "#1a1a1a",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: ACCENT,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 15,
  },
  avatarText: {
    fontSize: 40,
    fontWeight: "bold",
    color: "#101010",
  },
  name: {
    fontSize: 24,
    color: "#fff",
    fontWeight: "bold",
  },
  email: {
    fontSize: 14,
    color: "#bbb",
    marginTop: 5,
  },
  role: {
    fontSize: 16,
    color: ACCENT,
    marginTop: 10,
    fontWeight: "600",
  },
  infoSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    color: "#fff",
    fontWeight: "bold",
    marginBottom: 15,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    backgroundColor: "#1a1a1a",
    borderRadius: 15,
    padding: 20,
  },
  stat: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 22,
    color: ACCENT,
    fontWeight: "bold",
  },
  statLabel: {
    fontSize: 12,
    color: "#888",
    marginTop: 4,
  },
  achievementsSection: {
    padding: 20,
    paddingTop: 0,
  },
  achievementCard: {
    flexDirection: "row",
    backgroundColor: "#1a1a1a",
    borderRadius: 15,
    padding: 15,
    marginBottom: 12,
    alignItems: "center",
  },
  achievementIcon: {
    fontSize: 40,
    marginRight: 15,
  },
  achievementInfo: {
    flex: 1,
  },
  achievementTitle: {
    fontSize: 16,
    color: "#fff",
    fontWeight: "bold",
  },
  achievementDesc: {
    fontSize: 14,
    color: "#aaa",
    marginTop: 3,
  },
});
