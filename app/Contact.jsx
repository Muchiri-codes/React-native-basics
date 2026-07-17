import { Link } from 'expo-router'
import { View, Text, StyleSheet } from 'react-native'
import ThemedText from "../components/ThemedText";
import ThemedView from "../components/ThemedView";
import Spacer from "../components/Spacer";

const Contact = () => {
  return (
    <ThemedView style={styles.container}>
      <ThemedText title={true}>Contact Page</ThemedText>

      <Link href="/" style={styles.link}>
        <ThemedText> This is the Contact page</ThemedText>
      </Link>
    </ThemedView>
  )
}

export default Contact

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#e0dfe8',
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  title: {
    fontWeight: 'bold',
    fontSize: 18,
  },
  link: {
    marginVertical: 10,
    borderBottomWidth: 1
  }
})