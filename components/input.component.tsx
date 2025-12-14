import TextSize from "@/constants/TextSize";
import { StyleSheet, TextInput, TextInputProps, View } from "react-native";
import AppText from "./appText.component";
import Colors from "@/constants/Colors";
import { ActivityIndicator } from "react-native-paper";

export interface InputComponentProps extends TextInputProps {
  errorText?: string[];
  isLoading?: boolean;
  suffix?: string;
}

export default function InputComponent(props: InputComponentProps) {
  const { suffix, ...restProps } = props;

  const getErrorText = () => {
    const formatedText = props.errorText?.join("\n");
    if (!formatedText) {
      return "";
    }
    return formatedText;
  };

  return (
    <View>
      <View style={textInputStyles.inputContainer}>
        <TextInput
          autoCapitalize="none"
          style={[
            textInputStyles.styles,
            props.isLoading ? { paddingVertical: 3 } : {},
            suffix ? { paddingRight: 50 } : {},
          ]}
          {...restProps}
          value={props.isLoading ? "" : props.value}
          placeholder={props.isLoading ? "" : props.placeholder}
        />
        {suffix && (
          <View style={textInputStyles.suffixWrapper}>
            <View style={textInputStyles.suffixContent}>
              <AppText 
                content={suffix}
                textProps={{ 
                  style: { 
                    fontSize: 12, 
                    color: Colors.mainWhite 
                  } 
                }} 
              />
            </View>
          </View>
        )}
        {props.isLoading ? (
          <ActivityIndicator
            style={textInputStyles.inputLoading}
            color={Colors.darkerGray}
          />
        ) : null}
      </View>
      <AppText
        content={getErrorText()}
        textProps={{
          style:
            props.errorText?.length! > 0
              ? textInputStyles.errorText
              : { display: "none" },
        }}
      />
    </View>
  );
}

const textInputStyles = StyleSheet.create({
  inputContainer: {
    position: "relative",
  },
  styles: {
    fontFamily: "jomhuriaRegular",
    fontSize: TextSize.small,
    padding: 15,
    borderWidth: 1.5,
    paddingVertical: 7,
    lineHeight: 30,
    borderRadius: 12,
    color: Colors.mainBlack,
    borderColor: Colors.mainGray,
  },
  suffixWrapper: {
    position: "absolute",
    right: 0,
    top: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    paddingRight: 14,
  },
  suffixContent: {
    backgroundColor: Colors.mainBlack,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: Colors.mainBlack,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 3,
    elevation: 3,
  },
  errorText: {
    color: Colors.errorRed,
    fontSize: TextSize.verySmall,
    marginTop: -6,
    marginLeft: 5,
  },
  inputLoading: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 10,
  },
});