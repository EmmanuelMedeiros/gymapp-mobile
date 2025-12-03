import { PropsWithChildren } from "react";
import { StyleProp, StyleSheet, TouchableOpacity, View, ViewStyle } from "react-native";

interface ButtonComponentProps extends PropsWithChildren {
  style?: StyleProp<ViewStyle>
  onPress?: () => void
}

export default function ButtonComponent({ children, style, onPress }: ButtonComponentProps) {
  return (
    <TouchableOpacity
      onPress={onPress}
    >
      <View style={[style, buttonStyles.styles]}>{children}</View>
    </TouchableOpacity>
  );
}

const buttonStyles = StyleSheet.create({
  styles: {
    borderWidth: 1,
    alignItems: 'center',
    borderRadius: 10,
  },
});
