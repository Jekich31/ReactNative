import { Color } from "expo-router";
import { Text, View, StyleSheet, Button, TouchableOpacity } from "react-native";

export default function Index() {
  const handlePress=()=>{
    console.log("Натиснуто стандартну кнопку")
  }
  return (
    <View style={styles.container}>
      <View style={styles.cardProfile} >
        <Text style={styles.title}>Yevhenii Nazarenko</Text>
        <Text style={styles.subTitle}>Vinnytsia City, ITSTEP Student</Text>
        <Text style={styles.text}>I live in Ukrainian city, Vinnytsia. 
          I'm fond of creating new applications with JS, C# and React.
          I like to study React because It's one of the most understandable languages of programing
          that I've ever studied.
          In my free time I prefer to read books and go for walks outside.
        </Text>
        <Button title="Кнопка" color="lightgreen" onPress={handlePress}></Button>
        <TouchableOpacity style={styles.touchableopacity}onPress={() => console.log("Привіт від TouchableOpacity!")}>
          <Text style={{color:"blue"}}>Зв'язатися</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    color:"#fff",
    width:"70%",
    alignSelf:"center"
  },
  cardProfile:{
    backgroundColor:"lightgray",
    padding:30,
    width:"90%",
    borderRadius:50,
    borderWidth:10,
    borderColor:"blue",
    gap:30
  },
  title:{
    fontSize:30,
    fontWeight:"900",
    alignSelf:"center",    
  },
  subTitle:{
    fontSize:20,
    fontWeight:"700",
    alignSelf:"center"
  },
  text:{
    fontSize:15,
    fontWeight:"500"
  },
  touchableopacity:{
    backgroundColor:"#23663C",
    paddingHorizontal:25,
    paddingVertical:15,
    borderRadius:25,
    alignItems:"center",
    
  }
});
