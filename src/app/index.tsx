import { Link } from "expo-router";
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const arrUsers = [
  { id: "wer1", name: "Yevhenii", age: 30, email: "yevhenii@example.com" },
  { id: "wer2", name: "Oksana", age: 28, email: "oksanа@example.com" },
  { id: "wer3", name: "Dmytro", age: 35, email: "dmytro@example.com" },
  { id: "wer4", name: "Olena", age: 25, email: "olena@example.com" },
  { id: "wer5", name: "Andrii", age: 32, email: "andrii@example.com" },
]

export default function HomePage() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "lightyellow" }}>
      <View style={styles.container}>
        <View style={styles.nav}>
              <Link style={styles.link} href={"/"}>Домашня сторінка</Link>
          <Link style={styles.link} href={"/about"}>Про мене</Link>
      
          <Link style={styles.link} href={"/images"}>Мої картинки</Link>
          <Link style={styles.link} href={"/city"}>Моє місто</Link>
        </View>
        <Text style={styles.title}>Список користувачів</Text>
        <FlatList
          data={arrUsers} 
          keyExtractor={(item) => item.id}
          ItemSeparatorComponent={() => <View style={{ borderWidth: 2, marginBlock: 6 }} />}
          ListHeaderComponent={() => <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10 }}>Користувачі:</Text>}
          ListFooterComponent={() => <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 10 }}>Кінець списку користувачів</Text>}
          ListEmptyComponent={() => <Text style={{ fontSize: 16, color: "red" }}>Список користувачів порожній</Text>}
          renderItem={({ item }) => (
            <View style={styles.usercard}>
              <Text style={styles.subtitle}>Name: {item.name}</Text>
              <Text style={styles.subtitle}>Age: {item.age}</Text>
              <Text style={styles.subtitle}>Email: {item.email}</Text>
            </View>
          )}
        />
        <TouchableOpacity style={styles.button}>
          <Text style={styles.buttonText}>Я кнопка TouchableOpacity</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}


const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    flex: 1,
    alignItems: "center",
  },
  title: {
    color: "red",
    fontSize: 24,
    textAlign: "center",
    marginBlock: 20,
  },
  subtitle: {
    color: "black",
    fontSize: 18,
    textAlign: "right",
    textDecorationLine: "none",
    fontStyle: "italic",
    fontFamily: "monospace",
  },
  button: {
    paddingInline: 10,
    paddingBlock: 5,
    backgroundColor: "blue",
    borderRadius: 5,
    marginTop: 20,
    width: 200,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
    backgroundColor: "transparent",
    fontFamily: "monospace",

  },
  link: {
    fontSize: 16,
    fontFamily: "monospace",
    marginTop: 30,
    marginRight: 100,
    color: "black",

  },
  nav: {
   flexDirection: "column",
    paddingVertical: 16,

  },
  usercard: {
    backgroundColor: "lightgray",
    padding: 10,
    marginVertical: 5,
    borderRadius: 5,
    width: "100%",
  }
});
