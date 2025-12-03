import TextSize from "@/constants/TextSize";
import { StyleSheet, TextInput, TextInputProps, View } from "react-native";
import AppText from "./appText.component";
import Colors from "@/constants/Colors";

interface InputComponentProps extends TextInputProps {
  errorText?: string[];
}

export default function InputComponent(props: InputComponentProps) {
  const getErrorText = () => {
    const formatedText = props.errorText?.join('\n');
    if (!formatedText) {
      return '';
    }
    return formatedText;
  }

  return (
    <View>
      <TextInput autoCapitalize="none" style={textInputStyles.styles} {...props} />;
      <AppText
        content={getErrorText()}
        textProps={{
          style: props.errorText?.length! > 0 ? textInputStyles.errorText : { display: 'none' }
        }}
      />
    </View>
  );
}

const textInputStyles = StyleSheet.create({
  styles: {
    fontFamily: "jomhuriaRegular",
    fontSize: TextSize.small,
    padding: 15,
    borderWidth: 1,
    paddingVertical: 7,
    lineHeight: 30,
    borderRadius: 10,
  },
  errorText: {
    color: Colors.errorRed,
    fontSize: TextSize.verySmall,
    marginTop: -6,
    marginLeft: 5
  }
});
