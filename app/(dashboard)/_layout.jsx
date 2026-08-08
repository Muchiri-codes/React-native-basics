import { Tabs } from "expo-router"
import { useColorScheme } from "react-native"
import { Colors } from "../../constants/colors"
import { Ionicons } from "@expo/vector-icons"

export default function DashboardLayout() {
  const colorScheme = useColorScheme()
  const theme = Colors[colorScheme] ?? Colors.light

  return (
    //will apply to all the tabs
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: { backgroundColor: theme.navBackground, paddingTop: 10, height: 90 },
        tabBarActiveTintColor: theme.iconColorFocused,
        tabBarInactiveTintColor: theme.iconColor,
      }}
    >
      {/* tabs.screen only applys to a specific tab screen */}
      <Tabs.Screen
        name="Profile"
        options={{
          title: "profile",
          tabBarIcon: ({ focused }) => (
            <Ionicons
              size={24}
              name={focused ? 'person' : 'person-outline'}
              color={focused ? theme.iconColorFocused : theme.iconColor} />
          )
        }}
      />
      <Tabs.Screen
        name="Books"
        options={{
          title: "books",
          tabBarIcon: ({ focused }) => (
            <Ionicons
              size={24}
              color={focused ? theme.iconColorFocused : theme.iconColor}
              name={focused ? 'book' : 'book-outline'} />
          )
        }}
      />
      <Tabs.Screen
        name="Create"
        options={{
          title: "create",
          tabBarIcon: ({ focused }) => (
            <Ionicons size={24}
              name={focused ? 'create' : 'create-outline'}
              color={focused ? theme.iconColorFocused : theme.iconColor} />
          )
        }}
      />
    </Tabs>
  )
}