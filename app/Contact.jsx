import { StyleSheet, Text, View } from "react-native";
import { Link } from "expo-router";


const About = () => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}> This is the CONTACT page</Text>

      <Text >The page shows you how to reach the proprietor</Text>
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