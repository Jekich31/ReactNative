import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { FlatList, Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Landmark = {
    id: string;
    name: string;
    description: string;
    icon: keyof typeof Ionicons.glyphMap;
};

const LANDMARKS: Landmark[] = [
    {
        id: "1",
        name: "Світломузичний фонтан Roshen",
        description:
            "Один із найбільших плавучих фонтанів у Європі, встановлений на річці Південний Буг. У сезон роботи тішить відвідувачів лазерними та музичними шоу.",
        icon: "water-outline",
    },
    {
        id: "2",
        name: "Національний музей-садиба М. І. Пирогова",
        description:
            "Меморіальний комплекс видатного хірурга та анатома з красивим парком і музеєм-аптекою. Чудове місце для спокійної прогулянки.",
        icon: "business-outline",
    },
    {
        id: "3",
        name: "Вінницька водонапірна вежа (Вежа Артинова)",
        description:
            "Історичний символ міста початку XX століття у центральному сквері. Сьогодні в ній розташований музей пам'яті воїнів-вінничан.",
        icon: "flag-outline",
    },
    {
        id: "4",
        name: "Центральний міський парк ім. М. Леонтовича",
        description:
            "Найбільший зелений простір у центрі Вінниці з алеями, зонами відпочинку та атракціонами. Підходить як для ранкових пробіжок, так і для сімейних вихідних.",
        icon: "leaf-outline",
    },
];

export default function MyCity() {
    return (
        <SafeAreaView style={styles.safeArea}>
            <View style={styles.container}>
                <View style={styles.nav}>
                    <Link style={styles.link} href={"/"}>Домашня сторінка</Link>
                    <Link style={styles.link} href={"/images"}>Мої картинки</Link>
                    <Link style={[styles.link, styles.activeLink]} href={"/city"}>Моє місто</Link>
                    <Link style={styles.link} href={"/about"}>Про мене</Link>
                </View>

                <Text style={styles.title}>My City - Vinnytsia</Text>

                <Image
                    style={styles.image}
                    source={{
                        uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS27S_9r7yz2IOYnB6s00n7csHposkI2_ED-CTBOe-TTw&s=10",
                    }}
                />

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Ionicons name="location-outline" size={20} color="#1E3A8A" />
                        <Text style={styles.subtitle}>Коротко про місто</Text>
                    </View>
                    <Text style={styles.bodyText}>
                        Вінниця — місто в центральній Україні на берегах річки Південний Буг, адміністративний центр Вінницької області та історичний осередок східного Поділля. Місто часто відзначають за розвинену інфраструктуру, затишну атмосферу, парки та високий рівень комфорту для життя.
                    </Text>
                </View>

                <Text style={styles.subtitle}>Визначні місця</Text>

                <FlatList
                    data={LANDMARKS}
                    keyExtractor={(item) => item.id}
                    contentContainerStyle={styles.listContent}
                    renderItem={({ item }) => (
                        <View style={styles.card}>
                            <View style={styles.cardHeader}>
                                <View style={styles.iconBadge}>
                                    <Ionicons name={item.icon} size={20} color="#1E3A8A" />
                                </View>
                                <Text style={styles.cardTitle}>{item.name}</Text>
                            </View>
                            <Text style={styles.cardDescription}>{item.description}</Text>
                        </View>
                    )}
                />
            </View>
        </SafeAreaView>
    );
}

const styles = StyleSheet.create({
    safeArea: {
        flex: 1,
        backgroundColor: "#F4F7FB",
    },
    container: {
        flex: 1,
        padding: 16,
        gap: 14,
    },
    nav: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 12,
        paddingVertical: 8,
        paddingHorizontal: 12,
        backgroundColor: "#FFFFFF",
        borderRadius: 12,
        borderWidth: 1,
        borderColor: "#CBD5E1",
    },
    link: {
        fontSize: 14,
        fontFamily: "monospace",
        color: "#334155",
    },
    activeLink: {
        color: "#1E3A8A",
        fontWeight: "700",
    },
    title: {
        fontSize: 28,
        fontWeight: "700",
        textAlign: "center",
        color: "#1E3A8A",
    },
    subtitle: {
        fontSize: 20,
        fontWeight: "700",
        color: "#1E3A8A",
    },
    image: {
        backgroundColor: "#CBD5E1",
        width: "100%",
        maxWidth: 520,
        height: 220,
        alignSelf: "center",
        borderRadius: 20,
        borderWidth: 2,
        borderColor: "#1E3A8A",
    },
    bodyText: {
        fontSize: 15,
        lineHeight: 22,
        color: "#334155",
    },
    listContent: {
        gap: 12,
        paddingBottom: 24,
    },
    card: {
        backgroundColor: "#FFFFFF",
        padding: 14,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#CBD5E1",
        gap: 8,
        shadowColor: "#1E3A8A",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.08,
        shadowRadius: 6,
        elevation: 2,
    },
    cardHeader: {
        flexDirection: "row",
        alignItems: "center",
        gap: 10,
    },
    iconBadge: {
        width: 34,
        height: 34,
        borderRadius: 17,
        backgroundColor: "#F4F7FB",
        alignItems: "center",
        justifyContent: "center",
        borderWidth: 1,
        borderColor: "#CBD5E1",
    },
    cardTitle: {
        flex: 1,
        fontSize: 16,
        fontWeight: "700",
        color: "#1E3A8A",
    },
    cardDescription: {
        fontSize: 14,
        lineHeight: 20,
        color: "#334155",
    },
});