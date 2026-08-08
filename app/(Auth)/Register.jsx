import { StyleSheet, View, Text, TouchableNativeFeedback, Keyboard } from 'react-native'
import ThemedView from '../../components/ThemedView'
import ThemedText from '../../components/ThemedText'
import Spacer from '../../components/Spacer'
import { Link } from 'expo-router'
import ThemedButton from '../../components/ThemedButton'
import ThemedTextInputs from '../../components/ThemedTextInputs'
import { useState } from 'react'
import { useUser } from '../../hooks/useUser'


const Register = () => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const {user} = useUser

  const handleSubmit = () => {
    console.log('Register form submitted...', email, password)
  }
  return (
    //dismiss the keybaord when you press anywhere else on the screen
    <TouchableNativeFeedback onPress={Keyboard.dismiss}>
      <ThemedView style={styles.container}>
        <Spacer />
        <ThemedText title={true} style={styles.title}>
          Register for an account
        </ThemedText>

        <ThemedTextInputs
          style={{ width: '80%', marginBottom: 20 }}
          placeholder='Email'
          onChangeText={setEmail}
          value={email}
          keyboardType='email-address'
        />

        <ThemedTextInputs
          style={{ width: '80%', marginBottom: 20 }}
          value={password}
          placeholder='password'
          onChangeText={setPassword}
          secureTextEntry
        />
        <ThemedButton onPress={handleSubmit}>
          <Text style={{ color: '#f2f2f2' }}>Register</Text>
        </ThemedButton>

        <Spacer height={100} />

        <Link href='/Login' replace>
          <ThemedText style={{ textAlign: 'center' }}>
            Login instead
          </ThemedText>

        </Link>
      </ThemedView>
    </TouchableNativeFeedback>
  )
}

export default Register

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center'
  },
  title: {
    textAlign: 'center',
    marginBottom: 30,
    fontSize: 18,
  }
})

