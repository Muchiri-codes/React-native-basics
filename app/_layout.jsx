import { Component } from 'react'
import { StyleSheet, Text, View } from 'react-native'
import { Slot, Stack } from 'expo-router'

const RootLayout=() => {
    return (
      <Stack screenOptions={{
        //these options apply to all the screens
        headerStyle: {backgroundColor:'#ddd'},
        headerTintColor: '#333',
      }}>
        <Stack.Screen name="index" options={{title:"Home"}} />
        <Stack.Screen name="Contact" options={{title:"Contact me"}} />
        <Stack.Screen name="About" options={{title:"About me" , headerShown: false}} />
      </Stack>
    )
  }


export default RootLayout
const styles = StyleSheet.create({

})