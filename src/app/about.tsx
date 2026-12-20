import { Ionicons } from "@expo/vector-icons";
import { Link } from "expo-router";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type SkillItem = {
    id: string;
    label: string;
    icon: keyof typeof Ionicons.glyphMap;
};

const SKILLS_AND_INTERESTS: SkillItem[] = [
    { id: "1", label: "JavaScript та TypeScript", icon: "code-slash-outline" },
    { id: "2", label: "React Native та Expo Router", icon: "phone-portrait-outline" },
    { id: "3", label: "Верстка мобільних інтерфейсів (Flexbox)", icon: "layers-outline" },
    { id: "4", label: "Алгоритми та основи Git", icon: "git-branch-outline" },
    { id: "5", label: "Спорт та прогулянки містом", icon: "bicycle-outline" },
];

export default function About() {
    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.container}>
                <View style={styles.nav}>
                    <Link style={styles.link} href={"/"}>Домашня сторінка</Link>
                    <Link style={styles.link} href={"/images"}>Мої картинки</Link>
                    <Link style={styles.link} href={"/city"}>Моє місто</Link>
                    <Link style={[styles.link, styles.activeLink]} href={"/about"}>Про мене</Link>
                </View>

                <Text style={styles.title}>Євгеній Назаренко</Text>

                <Image
                    style={styles.avatar}
                    source={{
                        uri: "https://placehold.co/300x300/1E3A8A/FFFFFF?text=Avatar",
                    }}
                />

                <View style={styles.card}>
                    <View style={styles.cardHeader}>
                        <Ionicons name="person-outline" size={20} color="#1E3A8A" />
                        <Text style={styles.subtitle}>Про мене</Text>
                    </View>
                    <Text style={styles.bodyText}>
                        Привіт! Я живу у Вінниці, захоплююся технологіями та люблю створювати корисні цифрові продукти. У вільний час катаюся на велосипеді, читаю науково-популярні книжки та граю в настільні ігри з друзями. Вирішив вивчати React Native, тому що мені подобається бачити результат коду одразу на екрані смартфона. Ця технологія дозволяє писати мобільні застосунки для Android та iOS одночасно, використовуючи знайомий JavaScript.
                    </Text>
                </View>

                <Text style={styles.subtitle}>Навички та інтереси</Text>

                <View style={styles.skillsList}>
                    {SKILLS_AND_INTERESTS.map((item) => (
                        <View key={item.id} style={styles.skillCard}>
                            <View style={styles.iconBadge}>
                                <Ionicons name={item.icon} size={18} color="#1E3A8A" />
                            </View>
                            <Text style={styles.skillText}>{item.label}</Text>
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
        backgroundColor: "#F4F7FB",
    },
    container: {
        padding: 16,
        gap: 14,
        paddingBottom: 32,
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
        width: "100%",
        maxWidth: 700,
        alignSelf: "center",
    },
    avatar: {
        width: 156,
        height: 156,
        borderRadius: 78,
        alignSelf: "center",
        backgroundColor: "#CBD5E1",
        borderWidth: 3,
        borderColor: "#1E3A8A",
    },
    card: {
        backgroundColor: "#FFFFFF",
        padding: 14,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#CBD5E1",
        width: "100%",
        maxWidth: 700,
        alignSelf: "center",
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
        gap: 8,
    },
    bodyText: {
        fontSize: 15,
        lineHeight: 22,
        color: "#334155",
    },
    skillsList: {
        gap: 10,
        width: "100%",
        maxWidth: 700,
        alignSelf: "center",
    },
    skillCard: {
        flexDirection: "row",
        alignItems: "center",
        gap: 12,
        backgroundColor: "#FFFFFF",
        padding: 12,
        borderRadius: 14,
        borderWidth: 1,
        borderColor: "#CBD5E1",
        shadowColor: "#1E3A8A",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.06,
        shadowRadius: 4,
        elevation: 1,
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
    skillText: {
        flex: 1,
        fontSize: 15,
        fontWeight: "600",
        color: "#1E3A8A",
    },
});