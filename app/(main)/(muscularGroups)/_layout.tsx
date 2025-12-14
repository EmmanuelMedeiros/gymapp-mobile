import { Stack } from "expo-router";

export default function MuscularGroupsLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="home"/>
      <Stack.Screen name="userExercises"/>
    </Stack>
  )
}