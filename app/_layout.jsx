import { Component } from 'react'
import { useColorScheme } from 'react-native'
import { Slot, Stack } from 'expo-router'
import { Colors } from '../constants/colors'
import { StatusBar } from 'expo-status-bar'

const RootLayout = () => {
  const colorScheme = useColorScheme()
  const theme = Colors[colorScheme] ?? Colors.light
  return (
    <>
      <StatusBar value='auto' />
      <Stack screenOptions={{
        //these options apply to all the screens
        headerStyle: { backgroundColor: theme.navBackground },
        headerTintColor: theme.title,
      }}>
        <Stack.Screen name="(Auth)" options={{ headerShown: false }} />
        <Stack.screen name="index" options={{ title: 'Home' }} />
      </Stack>
    </>
  )
}


export default RootLayout
