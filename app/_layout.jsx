import { Component } from 'react'
import { StyleSheet, Text, useColorScheme, View } from 'react-native'
import { Slot, Stack } from 'expo-router'
import { Colors } from '../constants/colors'
import { StatusBar } from 'expo-status-bar'

const RootLayout=() => {
  const colorScheme = useColorScheme()
const theme = Colors[colorScheme] ?? Colors.light
    return (
      <>
      <StatusBar value= 'auto' />
        <Stack screenOptions={{
          //these options apply to all the screens
          headerStyle: {backgroundColor: theme.navBackground},
          headerTintColor: theme.title,
        }}>
          <Stack.Screen name="index" options={{title:"Home"}} />
          <Stack.Screen name="Contact" options={{title:"Contact me"}} />
          <Stack.Screen name="About" options={{title:"About me" , headerShown: false}} />
        </Stack>
      </>
    )
  }


export default RootLayout
const styles = StyleSheet.create({

})