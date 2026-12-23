import { Ionicons } from "@expo/vector-icons";
import {
    Alert,
    Platform,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useTheme } from "../../context/ThemeContext";
import { useTodos } from "../../context/TodoContext";

export default function SettingsScreen() {
  const { colors, isDark, toggleTheme } = useTheme();
  const { todos, clearCompleted, clearAll } = useTodos();

  const completedCount = todos.filter((t) => t.completed).length;

  const confirmClearCompleted = () => {
    if (completedCount === 0) {
      if (Platform.OS === "web") {
        window.alert("Немає виконаних завдань для очищення.");
      } else {
        Alert.alert("Інфо", "Немає виконаних завдань для очищення.");
      }
      return;
    }

    if (Platform.OS === "web") {
      if (window.confirm(`Буде видалено ${completedCount} виконаних завдань. Продовжити?`)) {
        clearCompleted();
      }
      return;
    }

    Alert.alert(
      "Очистити виконані?",
      `Буде видалено ${completedCount} виконаних завдань.`,
      [
        { text: "Скасувати", style: "cancel" },
        {
          text: "Очистити",
          style: "destructive",
          onPress: () => clearCompleted(),
        },
      ],
    );
  };

  const confirmClearAll = () => {
    if (todos.length === 0) {
      if (Platform.OS === "web") {
        window.alert("Список завдань уже порожній.");
      } else {
        Alert.alert("Інфо", "Список завдань уже порожній.");
      }
      return;
    }

    if (Platform.OS === "web") {
      if (window.confirm("Видалити всі завдання? Цю дію неможливо скасувати.")) {
        clearAll();
      }
      return;
    }

    Alert.alert(
      "Видалити всі завдання?",
      "Цю дію неможливо скасувати. Усі завдання будуть видалені.",
      [
        { text: "Скасувати", style: "cancel" },
        {
          text: "Видалити все",
          style: "destructive",
          onPress: () => clearAll(),
        },
      ],
    );
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: colors.bg }]}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={[styles.title, { color: colors.text }]}>Налаштування</Text>

        <View
          style={[
            styles.section,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>
            Зовнішній вигляд
          </Text>
          <View style={styles.row}>
            <View style={styles.rowLeft}>
              <Ionicons
                name={isDark ? "moon" : "sunny"}
                size={24}
                color={colors.primary}
              />
              <Text style={[styles.rowText, { color: colors.text }]}>
                {isDark ? "Темна тема" : "Світла тема"}
              </Text>
            </View>
            <Switch
              value={isDark}
              onValueChange={toggleTheme}
              trackColor={{ false: colors.border, true: colors.primary }}
              thumbColor="#ffffff"
            />
          </View>
        </View>

        <View
          style={[
            styles.section,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>
            Керування завданнями
          </Text>
          <TouchableOpacity
            style={[styles.actionRow, { borderBottomColor: colors.border }]}
            onPress={confirmClearCompleted}
          >
            <Ionicons
              name="checkmark-done-outline"
              size={22}
              color={colors.primary}
            />
            <Text style={[styles.rowText, { color: colors.text }]}>
              Очистити виконані завдання ({completedCount})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionRow} onPress={confirmClearAll}>
            <Ionicons name="trash-outline" size={22} color={colors.danger} />
            <Text style={[styles.rowText, { color: colors.danger }]}>
              Видалити всі завдання ({todos.length})
            </Text>
          </TouchableOpacity>
        </View>

        <View
          style={[
            styles.section,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <Text style={[styles.sectionTitle, { color: colors.textMuted }]}>
            Про додаток
          </Text>
          <View style={styles.row}>
            <Text style={[styles.rowText, { color: colors.text }]}>
              Todo App (React Native)
            </Text>
            <Text style={[styles.version, { color: colors.textMuted }]}>
              v2.0.0
            </Text>
          </View>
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
    gap: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "700",
    marginBottom: 4,
  },
  section: {
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "600",
    textTransform: "uppercase",
    marginBottom: 12,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  rowLeft: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  rowText: {
    fontSize: 16,
    fontWeight: "500",
  },
  actionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 12,
  },
  version: {
    fontSize: 15,
  },
});