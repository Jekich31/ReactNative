import { api } from "@/../convex/_generated/api";
import { useTheme } from "@/context/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { useMutation } from "convex/react";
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

const showMessage = (title: string, message: string) => {
  if (Platform.OS === "web") {
    window.alert(`${title}\n\n${message}`);
  } else {
    Alert.alert(title, message);
  }
};
const confirmAction = (
  title: string,
  message: string,
  confirmText: string,
  onConfirm: () => Promise<void>,
) => {
  if (Platform.OS === "web") {
    if (window.confirm(`${title}\n\n${message}`)) {
      onConfirm();
    }
  } else {
    Alert.alert(title, message, [
      { text: "Скасувати", style: "cancel" },
      { text: confirmText, style: "destructive", onPress: onConfirm },
    ]);
  }
};

export default function SettingsScreen() {
  const { isDark, toggleTheme, colors } = useTheme();

  const clearCompleted = useMutation(api.todos.clearCompleted);
  const clearAll = useMutation(api.todos.clearAll);

  const handleClearCompleted = () => {
    confirmAction(
      "Очистити виконані",
      "Ви впевнені, що хочете видалити всі виконані завдання?",
      "Видалити",
      async () => {
        try {
          const res = await clearCompleted();
          showMessage(
            "Успішно",
            `Видалено ${res?.deletedCount ?? 0} завдань`,
          );
        } catch (error) {
          console.error("Помилка очищення виконаних:", error);
          showMessage("Помилка", "Не вдалося видалити виконані завдання");
        }
      },
    );
  };

  const handleClearAll = () => {
    confirmAction(
      "Видалити ВСІ завдання",
      "Цю дію неможливо буде скасувати. Видалити всі завдання з хмари?",
      "Видалити все",
      async () => {
        try {
          const res = await clearAll();
          showMessage(
            "Успішно",
            `Базу очищено. Видалено ${res?.deletedCount ?? 0} завдань`,
          );
        } catch (error) {
          console.error("Помилка очищення:", error);
          showMessage("Помилка", "Не вдалося очистити базу");
        }
      },
    );
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.bg }]}
      edges={["top"]}
    >
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>
          ⚙️ Налаштування
        </Text>

        {/* Секція теми */}
        <Text style={[styles.sectionHeader, { color: colors.textMuted }]}>
          ОФОРМЛЕННЯ
        </Text>
        <View
          style={[
            styles.rowCard,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
        >
          <View style={styles.rowLeft}>
            <Ionicons
              name={isDark ? "moon" : "sunny"}
              size={22}
              color={isDark ? "#A78BFA" : "#F59E0B"}
            />
            <Text style={[styles.rowText, { color: colors.text }]}>
              Темна тема
            </Text>
          </View>
          <Switch value={isDark} onValueChange={toggleTheme} />
        </View>

        {/* Секція керування даними Convex */}
        <Text style={[styles.sectionHeader, { color: colors.textMuted }]}>
          КЕРУВАННЯ ХМАРОЮ CONVEX
        </Text>

        <TouchableOpacity
          style={[
            styles.actionButton,
            { backgroundColor: colors.surface, borderColor: colors.border },
          ]}
          onPress={handleClearCompleted}
        >
          <Ionicons name="checkmark-done" size={20} color="#F59E0B" />
          <Text style={[styles.actionButtonText, { color: colors.text }]}>
            Видалити виконані завдання
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.actionButton,
            styles.dangerButton,
            { backgroundColor: colors.surface, borderColor: colors.danger },
          ]}
          onPress={handleClearAll}
        >
          <Ionicons name="trash" size={20} color={colors.danger} />
          <Text style={[styles.actionButtonText, { color: colors.danger }]}>
            Видалити абсолютно всі завдання
          </Text>
        </TouchableOpacity>

        {/* Інфо */}
        <Text style={[styles.versionText, { color: colors.textMuted }]}>
          Todo App v3.0 (Convex Cloud Edition)
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  content: { padding: 20 },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 20 },
  sectionHeader: {
    fontSize: 12,
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 8,
    letterSpacing: 0.5,
  },
  rowCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  rowLeft: { flexDirection: "row", alignItems: "center", gap: 12 },
  rowText: { fontSize: 16, fontWeight: "500" },
  actionButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    marginBottom: 10,
  },
  dangerButton: {},
  actionButtonText: { fontSize: 15, fontWeight: "500" },
  versionText: { textAlign: "center", marginTop: 32, fontSize: 12 },
});
