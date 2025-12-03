import TextSize from "@/constants/TextSize";
import { PropsWithChildren } from "react";
import { Text, TextProps } from "react-native";

interface AppTextProps extends PropsWithChildren {
  textProps?: TextProps,
  content: string,
}

export default function AppText({ textProps, content }: AppTextProps) {
  return(
    <Text
      style={[{ fontFamily: 'jomhuriaRegular', fontSize: TextSize.regular }, textProps?.style]}
    >
      { content }
    </Text>
  )
}