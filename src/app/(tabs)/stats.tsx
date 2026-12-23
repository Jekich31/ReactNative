import { Ionicons } from "@expo/vector-icons";
import { useMemo } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../../context/ThemeContext";
import { useTodos } from "../../context/TodoContext";

export default function StatsScreen() {
  const { colors } = useTheme();
  const { todos } = useTodos();

  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((t) => t.completed).length;
    const active = total - completed;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, active, percent };
  }, [todos]);

  const cards = [
    {
      label: "Всього завдань",
      value: stats.total,
      icon: "list-outline" as const,
      color: colors.primary,
    },
    {
      label: "В процесі",
      value: stats.active,
      icon: "hourglass-outline" as const,
      color: "#f59e0b",
    },
    {
      label: "Виконано",
      value: stats.completed,
      icon: "checkmark-circle-outline" as const,
      color: colors.success,
    },
    {
      label: "Прогрес",
      value: `${stats.percent}%`,
      icon: "trending-up-outline" as const,
      color: "#8b5cf6",
    },
  ];

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.bg }]}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={[styles.title, { color: colors.text }]}>Статистика</Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>
          Аналітика вашої продуктивності
        </Text>

        <View style={styles.grid}>
          {cards.map((card) => (
            <View
              key={card.label}
              style={[
                styles.card,
                { backgroundColor: colors.surface, borderColor: colors.border },
              ]}
            >
              <View
                style={[
                  styles.iconBadge,
                  { backgroundColor: `${card.color}20` },
                ]}
              >
                <Ionicons name={card.icon} size={26} color={card.color} />
              </View>
              <Text style={[styles.cardValue, { color: colors.text }]}>
                {card.value}
              </Text>
              <Text style={[styles.cardLabel, { color: colors.textMuted }]}>
                {card.label}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  container: {
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 15,
    marginBottom: 24,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 14,
  },
  card: {
    width: "47%",
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  iconBadge: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },
  cardValue: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 4,
  },
  cardLabel: {
    fontSize: 13,
    textAlign: "center",
  },
});