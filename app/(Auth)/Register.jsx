import { StyleSheet, View, Text } from 'react-native'
import ThemedView from '../../components/ThemedView'
import ThemedText from '../../components/ThemedText'
import Spacer from '../../components/Spacer'
import { Link } from 'expo-router'
import ThemedButton from '../../components/ThemedButton'


const Register = () => {
  const handleSubmit =()=>{
    console.log('Register form submitted...')
  }
  return (
    <ThemedView styles={styles.container}>
      <Spacer />
      <ThemedText title={true} style={styles.title}>
        Register for ancaccount
      </ThemedText>

      <ThemedButton onPress={handleSubmit}>
        <Text style={{ color: '#f2f2f2' }}>Login</Text>
      </ThemedButton>

      <Spacer height={100} />

      <Link href='/login' replace>
        <ThemedText style={{ textAlign: 'center' }}>
          Login instead
        </ThemedText>

      </Link>
    </ThemedView>
  )
}

export default Register

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems:'center',
    justifyContent: 'center'
  },
  title: {
    textAlign: 'center',
    marginBottom: 30,
    fontSize: 18,
  }
})

