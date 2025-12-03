import signupImage from "@/assets/images/signup_image.png";
import AppText from "@/components/appText.component";
import ButtonComponent from "@/components/button.component";
import Container from "@/components/container.component";
import InputComponent from "@/components/input.component";
import Colors from "@/constants/Colors";
import TextSize from "@/constants/TextSize";
import { KeyboardAvoidingView, Image, StyleSheet, View } from "react-native";

export default function SignupScreen() {
  return (
    <Container>
      <KeyboardAvoidingView behavior="position">
        <AppText
          content="Signup"
          textProps={{
            style: signupScreenStyles.signupText,
          }}
        />

        <View style={signupScreenStyles.signupForm}>
          <InputComponent placeholder="Email" />

          <InputComponent placeholder="Name" />

          <InputComponent placeholder="Password" />

          <InputComponent placeholder="Password Confirmation" />

          <ButtonComponent style={signupScreenStyles.submitButton}>
            <AppText
              content="Submit"
              textProps={{
                style: signupScreenStyles.submitButtonText,
              }}
            />
          </ButtonComponent>
        </View>
      </KeyboardAvoidingView>
    </Container>
  );
}

const signupScreenStyles = StyleSheet.create({
  signupForm: {
    gap: 10,
    marginTop: -30,
  },
  signupText: {
    fontSize: TextSize.superBig,
  },
  submitButtonText: {
    fontSize: TextSize.regular,
    color: Colors.mainWhite,
  },
  submitButton: {
    backgroundColor: Colors.mainBlack,
  },
  signupTextDecoration: {
    textDecorationLine: "underline",
  },
});
