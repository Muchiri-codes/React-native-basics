import { StyleSheet, Pressable, Text, TextInput } from 'react-native'
import ThemedView from '../../components/ThemedView'
import ThemedText from '../../components/ThemedText'
import Spacer from '../../components/Spacer'
import { Link } from 'expo-router'
import { Colors } from '../../constants/colors'
import ThemedButton from '../../components/ThemedButton'
import ThemedTextInputs from '../../components/ThemedTextInputs'
import { useState } from 'react'
import { useUser } from '../../hooks/useUser'



const Login = () => {
const [email, setEmail] = useState('')
const [password, setPassword] = useState ('')


const {login} = useUser()
  const handleSubmit = async() => {
    try{
      await login (email, password)
    }catch(error){
      rconsole.log(error.message)
    }
  }
  return (
    <ThemedView style={styles.container}>

      <Spacer />
      <ThemedText title={true} style={styles.title}>
        Login to Your Account
      </ThemedText>


      <ThemedTextInputs
        style={{width: '80%', marginBottom:20, text:'#f2f2f2'}}
        placeholder='Email'
        keyboardType="email-address"
        onChangeText = {setEmail}
        value = {email}
      />

      <ThemedTextInputs 
        style={{width:'80%', marginBottom:20}}
        placeholder='Password'
        onChangeText= {setPassword}
        value={password}
        secureTextEntry //changes it to dots for security
      />


      <ThemedButton onPress={handleSubmit}>
        <Text style={{ color: '#f2f2f2' }}>Login</Text>
      </ThemedButton>

      <Spacer height={100} />

      <Link href="/Register" replace>
        <ThemedText style={{ textAlign: "center" }}>
          Register instead
        </ThemedText>
      </Link>

    </ThemedView>
  )
}

export default Login

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems:'center',
    justifyContent: 'center'
  },
  title: {
    textAlign: 'center',
    marginBottom: 30,
    fontSize: 18
  }
})