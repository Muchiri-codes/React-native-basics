import { Link } from 'expo-router';
import Logo from '../assets/images/splash-icon.png'
import { StyleSheet, Text, View, Image, useColorScheme } from 'react-native';
import { Colors } from '../constants/colors';



const Home = () => {
  const colorScheme = useColorScheme()
  const theme = Colors[colorScheme] ?? colorScheme.light
  return (
    <View style={[styles.container, {backgroundColor:theme.background}]}>
      <Text style={styles.text}>Home</Text>
      <Text>This is my very first react native app </Text>
      <Image source={Logo} style= {styles.image}/>
      <Link href="/About" style={styles.link}>About Page</Link>
      <Link href="/Contact" style={styles.link}>Contact Page</Link>
    </View>
    
  );
};

export default Home;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  text: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  image:{
    height:100,
    width:100,
    marginTop:20,
    marginBottom:10,
    alignItems:'center',
    justifyContent:'center'
  },
  link:{
   marginVertical:10,
   borderBottomWidth:1
  }
});