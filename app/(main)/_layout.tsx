import { Tabs } from "expo-router";

export default function MainLayout() {
  return (
    <Tabs initialRouteName="home" screenOptions={{ headerShown: false }}>
      <Tabs.Screen
        name="routineConfig"
      />
      <Tabs.Screen
        name="home"
      />
      <Tabs.Screen
        name="(muscularGroups)"
        options={{
          tabBarLabel: "muscularGroups"
        }}
      />
    </Tabs>
  )
}