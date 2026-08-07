import { Tabs } from "expo-router"
import { useColorScheme } from "react-native"
import { Colors } from "../../constants/colors"

export default function DashboardLayout() {
  const colorScheme = useColorScheme()
  const theme = Colors[colorScheme] ?? Colors.light

  return (
    <Tabs
      screenOptions={{
        headerShown:false,
        tabBarStyle: { backgroundColor: theme.navBackground, paddingTop: 10, height: 90 },
        tabBarActiveTintColor: theme.iconColorFocused,
        tabBarInactiveTintColor: theme.iconColor,
      }}
    >
      <Tabs.Screen 
        name="Profile"
        options={{ title: "profile" }} 
      />
      <Tabs.Screen 
        name="Books"
        options={{ title: "books" }} 
      />
      <Tabs.Screen 
        name="Create"
        options={{ title: "create", }} 
      />
    </Tabs>
  )
}