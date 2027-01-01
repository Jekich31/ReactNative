import { api } from "@/../convex/_generated/api";
import { useTheme } from "@/context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { useQuery } from "convex/react";
import { useEffect } from "react";
import {
  ActivityIndicator,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import Animated, {
  Easing,
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from "react-native-reanimated";
import { SafeAreaView } from "react-native-safe-area-context";

export default function StatsScreen() {
  const { colors } = useTheme();

  // Реактивна статистика з Convex
  const stats = useQuery(api.todos.getStats);

  const progress = useSharedValue(0);

  useEffect(() => {
    if (!stats) return;
    const clamped = Math.max(0, Math.min(100, stats.percentage ?? 0));
    progress.value = withTiming(clamped, {
      duration: 600,
      easing: Easing.out(Easing.cubic),
    });
  }, [stats, progress]);

  const animatedBarStyle = useAnimatedStyle(() => ({
    width: `${progress.value}%`,
  }));

  if (stats === undefined) {
    return (
      <SafeAreaView
        style={[styles.safeArea, { backgroundColor: colors.bg }]}
        edges={["top"]}
      >
        <View style={styles.centerContainer}>
          <ActivityIndicator size="large" color={colors.primary} />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      style={[styles.safeArea, { backgroundColor: colors.bg }]}
      edges={["top"]}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>
          📊 Статистика
        </Text>
        <Text style={[styles.subtitle, { color: colors.textMuted }]}>
          Аналітика завдань у реальному часі
        </Text>

        <View style={styles.grid}>
          {/* Картка 1: Всього */}
          <Animated.View
            entering={FadeInDown.delay(0).duration(350)}
            style={[
              styles.card,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Ionicons name="list" size={28} color={colors.primary} />
            <Text style={[styles.cardValue, { color: colors.text }]}>
              {stats.total}
            </Text>
            <Text style={[styles.cardLabel, { color: colors.textMuted }]}>
              Всього завдань
            </Text>
          </Animated.View>

          {/* Картка 2: Активні */}
          <Animated.View
            entering={FadeInDown.delay(90).duration(350)}
            style={[
              styles.card,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Ionicons name="time" size={28} color="#F59E0B" />
            <Text style={[styles.cardValue, { color: colors.text }]}>
              {stats.active}
            </Text>
            <Text style={[styles.cardLabel, { color: colors.textMuted }]}>
              В процесі
            </Text>
          </Animated.View>

          {/* Картка 3: Виконані */}
          <Animated.View
            entering={FadeInDown.delay(180).duration(350)}
            style={[
              styles.card,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Ionicons
              name="checkmark-done-circle"
              size={28}
              color={colors.success}
            />
            <Text style={[styles.cardValue, { color: colors.text }]}>
              {stats.completed}
            </Text>
            <Text style={[styles.cardLabel, { color: colors.textMuted }]}>
              Виконано
            </Text>
          </Animated.View>

          {/* Картка 4: Відсоток */}
          <Animated.View
            entering={FadeInDown.delay(270).duration(350)}
            style={[
              styles.card,
              { backgroundColor: colors.surface, borderColor: colors.border },
            ]}
          >
            <Ionicons name="trending-up" size={28} color="#8B5CF6" />
            <Text style={[styles.cardValue, { color: colors.text }]}>
              {stats.percentage}%
            </Text>
            <Text style={[styles.cardLabel, { color: colors.textMuted }]}>
              Прогрес
            </Text>
          </Animated.View>
        </View>

        {/* Анімований прогрес-бар виконання завдань */}
        <Animated.View
          entering={FadeInDown.delay(340).duration(350)}
          style={[
            styles.progressCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={styles.progressHeader}>
            <Text style={[styles.progressTitle, { color: colors.text }]}>
              Прогрес виконання
            </Text>
            <Text style={[styles.progressPercent, { color: colors.primary }]}>
              {stats.percentage}%
            </Text>
          </View>

          <View
            style={[styles.progressTrack, { backgroundColor: colors.border }]}
          >
            <Animated.View
              style={[
                styles.progressFill,
                { backgroundColor: colors.primary },
                animatedBarStyle,
              ]}
            />
          </View>
        </Animated.View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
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
  cardValue: {
    fontSize: 28,
    fontWeight: "700",
    marginTop: 8,
    marginBottom: 4,
  },
  cardLabel: {
    fontSize: 13,
    textAlign: "center",
  },
  progressCard: {
    marginTop: 18,
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  progressHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 12,
  },
  progressTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  progressPercent: {
    fontSize: 16,
    fontWeight: "700",
  },
  progressTrack: {
    height: 12,
    borderRadius: 999,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 999,
  },
  centerContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  content: {
    padding: 20,
  },
});