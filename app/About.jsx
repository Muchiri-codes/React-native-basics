import { StyleSheet, Text, View } from "react-native";
import { Link } from "expo-router";
import ThemedText from "../components/ThemedText";
import ThemedView from "../components/ThemedView";
import Spacer from "../components/Spacer";



const About = () => {
  return (
    <ThemedView style={styles.container}>
      <Text style={styles.title}> This is my About page</Text>

      <ThemedText >About page describes what a person does</ThemedText>
      <Spacer />
      <Link href="/" style={styles.link}>
       <ThemedText>Back to Home</ThemedText>
      </Link>
    </ThemedView>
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