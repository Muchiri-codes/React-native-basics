import { StyleSheet, Text, View } from "react-native";
import { Link } from "expo-router";


const About = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}> This is my About page</Text>

      <Text >About page describes what a person does</Text>
      <Link href="/" style={styles.link}>Back to Home</Link>
    </View>
  )
}

export default About
const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
  title: {
    font: 'bold',
    fontSize: 12,
    padding:20,
  },
  link:{
   marginVertical:10,
   borderBottomWidth:1
  }
},
)