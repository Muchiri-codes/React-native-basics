import { Image, StyleSheet, Text, useColorScheme, View } from 'react-native'
import darkLogo from '../assets/images/darkLogo.png'
import lightLogo from '../assets/images/lightLogo.png'


const ThemedLogo= ({...props}) => {
  const colorScheme = useColorScheme()
  const Logo = useColorScheme == 'dark' ? darkLogo : lightLogo
  return (
    <Image source={Logo} {...props}/>
  )
}

export default ThemedLogo

const styles = StyleSheet.create({})