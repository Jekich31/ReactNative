import { Link } from "expo-router";
import { Image, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
export default function Images() {
    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: "lightyellow" }}>
            <View style={styles.container}>
               <View style={styles.nav}>
                         <Link style={styles.link} href={"/about"}>Про мене</Link>
                         <Link style={styles.link} href={"/"}>Домашня сторінка</Link>
                         <Link style={styles.link} href={"/images"}>Мої картинки</Link>
                         <Link style={styles.link} href={"/city"}>Моє місто</Link>
                       </View>
                <Text style={styles.title}>Images</Text>
                <View style={styles.images}>
                    <Image resizeMode="cover" style={styles.image} source={require("@/assets/images/icon.png")} />
                    <Image resizeMode="cover" style={styles.image} source={require("@/assets/images/icon.png")} />
                    <Image resizeMode="center" style={styles.image} source={{ uri: "https://reactnative.dev/img/tiny_logo.png" }} />
                    <Image resizeMode="stretch" style={styles.image} source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ62mZn-g_FDVhNAYwqwPoESQG3SPPdwb3tqGphpeBmbQ&s=10" }} />
                    <Image resizeMode="stretch" style={styles.image} source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ62mZn-g_FDVhNAYwqwPoESQG3SPPdwb3tqGphpeBmbQ&s=10" }} />
                    <Image resizeMode="stretch" style={styles.image} source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ62mZn-g_FDVhNAYwqwPoESQG3SPPdwb3tqGphpeBmbQ&s=10" }} />
                    <Image resizeMode="stretch" style={styles.image} source={{ uri: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ62mZn-g_FDVhNAYwqwPoESQG3SPPdwb3tqGphpeBmbQ&s=10" }} />
                    <Image resizeMode="cover" style={styles.image} source={require("@/assets/images/android-icon-foreground.png")} />
                </View>
            </View>
        </SafeAreaView>
    )
}

const styles = StyleSheet.create({
   container: {
    paddingHorizontal: 16,
    flex: 1,
    alignItems: "center",
    },
    title: {
        fontSize: 24,
        fontWeight: "bold",
        textAlign: "center",
    },
    images: {
        flexDirection: "row",
        padding: 8,
        gap: 8,
        flexWrap: "wrap"
    },
    image: {
        backgroundColor: "gray",
        width: 80,
        height: 80,
        borderRadius: 8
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

})
