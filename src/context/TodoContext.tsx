import {
    addTodo as apiAddTodo,
    deleteTodo as apiDeleteTodo,
    toggleTodo as apiToggleTodo,
    updateTodoText as apiUpdateTodoText,
    getTodos,
} from "@/services/api";
import type { Todo } from "@/types";
import React, { createContext, useContext, useEffect, useState } from "react";
import { Alert } from "react-native";

interface TodoContextType {
  todos: Todo[];
  loading: boolean;
  refreshing: boolean;
  error: string | null;
  fetchTodos: (isRefresh?: boolean) => Promise<void>;
  addTodo: (text: string) => Promise<void>;
  toggleTodo: (id: string, completed: boolean) => Promise<void>;
  editTodo: (id: string, text: string) => Promise<void>;
  deleteTodo: (id: string) => Promise<void>;
  clearCompleted: () => Promise<void>;
  clearAll: () => Promise<void>;
}

const TodoContext = createContext<TodoContextType | undefined>(undefined);

export function TodoProvider({ children }: { children: React.ReactNode }) {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchTodos = async (isRefresh = false) => {
    try {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);
      setError(null);
      const data = await getTodos();
      setTodos(data);
    } catch (err) {
      setError(
        "Не вдалося з'єднатися з сервером. Переконайтеся, що json-server запущено (порт 3000).",
      );
      console.error(err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async (text: string) => {
    try {
      const newTodo = await apiAddTodo(text);
      setTodos((prev) => [...prev, newTodo]);
    } catch (err) {
      Alert.alert("Помилка", "Не вдалося створити завдання.");
      console.error(err);
    }
  };

  const toggleTodo = async (id: string, completed: boolean) => {
    try {
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, completed } : t)),
      );
      await apiToggleTodo(id, completed);
    } catch (err) {
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, completed: !completed } : t)),
      );
      Alert.alert("Помилка", "Не вдалося оновити статус завдання.");
      console.error(err);
    }
  };

  const editTodo = async (id: string, text: string) => {
    try {
      setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, text } : t)));
      await apiUpdateTodoText(id, text);
    } catch (err) {
      fetchTodos();
      Alert.alert("Помилка", "Не вдалося оновити текст завдання.");
      console.error(err);
    }
  };

  const deleteTodo = async (id: string) => {
    try {
      setTodos((prev) => prev.filter((t) => t.id !== id));
      await apiDeleteTodo(id);
    } catch (err) {
      fetchTodos();
      Alert.alert("Помилка", "Не вдалося видалити завдання.");
      console.error(err);
    }
  };

  const clearCompleted = async () => {
    const completedTodos = todos.filter((t) => t.completed);
    if (completedTodos.length === 0) return;

    try {
      setTodos((prev) => prev.filter((t) => !t.completed));
      await Promise.all(completedTodos.map((t) => apiDeleteTodo(t.id)));
    } catch (err) {
      fetchTodos();
      Alert.alert("Помилка", "Не вдалося очистити виконані завдання.");
      console.error(err);
    }
  };

  const clearAll = async () => {
    if (todos.length === 0) return;

    try {
      const toDelete = [...todos];
      setTodos([]);
      await Promise.all(toDelete.map((t) => apiDeleteTodo(t.id)));
    } catch (err) {
      fetchTodos();
      Alert.alert("Помилка", "Не вдалося видалити всі завдання.");
      console.error(err);
    }
  };

  return (
    <TodoContext.Provider
      value={{
        todos,
        loading,
        refreshing,
        error,
        fetchTodos,
        addTodo,
        toggleTodo,
        editTodo,
        deleteTodo,
        clearCompleted,
        clearAll,
      }}
    >
      {children}
    </TodoContext.Provider>
  );
}

export function useTodos(): TodoContextType {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodos має використовуватися всередині TodoProvider");
  }
  return context;
}