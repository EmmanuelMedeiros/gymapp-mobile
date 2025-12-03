import React, { ReactElement } from "react";
import { StyleSheet, View } from "react-native";

export default function Container({ children }: React.PropsWithChildren) {
  return(
    <View
      style={containerStyle.container}
    >
      { children }
    </View>
  )
}

const containerStyle = StyleSheet.create({
  container: {
    padding: 30,
    flex: 1,
    justifyContent: 'center',
    marginBottom: 100,
  },
})