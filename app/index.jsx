import { Image, StyleSheet, Text, View } from 'react-native'
import { Link } from 'expo-router'
import ThemedLogo from '../components/ThemedLogo'
import ThemedView from '../components/ThemedView'
import Spacer from '../components/Spacer'
import ThemedText from '../components/ThemedText'

const Home = () => {

  return (
    <ThemedView style={styles.container}>
      <ThemedLogo />
      <Spacer height={20} />
      <ThemedText style={styles.title} title={true}>The Number 1</ThemedText>

      <Spacer height={10} />
      <ThemedText> Reading List App</ThemedText>
      <Spacer />
      <Link href="/About" style={styles.link}>
        <ThemedText>About Page</ThemedText>
      </Link>
      <Link href="/Contact" style={styles.link}>
        <ThemedText>Contact Page</ThemedText>
      </Link>
    </ThemedView >
  )
}

export default Home

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e0dfe8'
  },
  img: {
    marginVertical: 20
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