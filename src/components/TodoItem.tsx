import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import Animated, {
  Easing,
  FadeInDown,
  FadeOutLeft,
  LinearTransition,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from "react-native-reanimated";
import { useTheme } from "../context/ThemeContext";
import type { Todo } from "../types";

interface TodoItemProps {
  todo: Todo;
  onToggle: (id: string, completed: boolean) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
  onEdit: (id: string, text: string) => Promise<void>;
}

export function TodoItem({ todo, onToggle, onDelete, onEdit }: TodoItemProps) {
  const { colors } = useTheme();
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(todo.text);
  const [isUpdating, setIsUpdating] = useState(false);

  const checkScale = useSharedValue(1);
  const itemOpacity = useSharedValue(todo.completed ? 0.55 : 1);

  useEffect(() => {
    setEditText(todo.text);
  }, [todo.text]);

  useEffect(() => {
    checkScale.value = withSequence(
      withSpring(1.25, { damping: 10, stiffness: 300 }),
      withSpring(1, { damping: 12, stiffness: 200 })
    );

    itemOpacity.value = withTiming(todo.completed ? 0.55 : 1, {
      duration: 220,
      easing: Easing.out(Easing.quad),
    });
  }, [todo.completed, checkScale, itemOpacity]);

  const animatedCheckStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkScale.value }],
  }));

  const animatedContentOpacityStyle = useAnimatedStyle(() => ({
    opacity: itemOpacity.value,
  }));

  const handleSave = async () => {
    const trimmed = editText.trim();
    if (!trimmed) {
      setEditText(todo.text);
      setIsEditing(false);
      return;
    }
    if (trimmed !== todo.text) {
      try {
        setIsUpdating(true);
        await onEdit(todo.id, trimmed);
      } finally {
        setIsUpdating(false);
        setIsEditing(false);
      }
    } else {
      setIsEditing(false);
    }
  };

  return (
    <Animated.View
      entering={FadeInDown.duration(300)}
      exiting={FadeOutLeft.duration(200)}
      layout={LinearTransition.springify()}
      style={[
        styles.item,
        {
          backgroundColor: colors.bg,
          borderColor: colors.border,
          opacity: isUpdating ? 0.6 : 1,
        },
      ]}
    >
      <Animated.View style={[styles.contentRow, animatedContentOpacityStyle]}>
        <TouchableOpacity
          onPress={() => onToggle(todo.id, !todo.completed)}
          disabled={isUpdating}
          hitSlop={8}
        >
          <Animated.View style={animatedCheckStyle}>
            <Ionicons
              name={todo.completed ? "checkmark-circle" : "ellipse-outline"}
              size={26}
              color={todo.completed ? colors.success : colors.primary}
            />
          </Animated.View>
        </TouchableOpacity>

        {isEditing ? (
          <TextInput
            style={[
              styles.editInput,
              { color: colors.text, borderBottomColor: colors.primary },
            ]}
            value={editText}
            onChangeText={setEditText}
            onBlur={handleSave}
            onSubmitEditing={handleSave}
            autoFocus
            maxLength={120}
            returnKeyType="done"
          />
        ) : (
          <TouchableOpacity
            style={styles.textWrapper}
            onLongPress={() => setIsEditing(true)}
          >
            <Text
              style={[
                styles.todoText,
                {
                  color: todo.completed ? colors.textMuted : colors.text,
                  textDecorationLine: todo.completed ? "line-through" : "none",
                },
              ]}
            >
              {todo.text}
            </Text>
          </TouchableOpacity>
        )}
      </Animated.View>

      <View style={styles.actions}>
        {!isEditing && (
          <TouchableOpacity
            style={styles.actionBtn}
            onPress={() => setIsEditing(true)}
            disabled={isUpdating}
          >
            <Ionicons name="create-outline" size={22} color={colors.textMuted} />
          </TouchableOpacity>
        )}
        <TouchableOpacity
          style={styles.actionBtn}
          onPress={() => onDelete(todo.id)}
          disabled={isUpdating}
        >
          <Ionicons name="trash-outline" size={22} color={colors.danger} />
        </TouchableOpacity>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  item: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 10,
    padding: 12,
    marginBottom: 10,
    gap: 10,
  },
  contentRow: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  textWrapper: {
    flex: 1,
  },
  todoText: {
    fontSize: 16,
  },
  editInput: {
    flex: 1,
    fontSize: 16,
    borderBottomWidth: 1,
    paddingVertical: 2,
  },
  actions: {
    flexDirection: "row",
    gap: 6,
  },
  actionBtn: {
    padding: 4,
  },
});