import { View, Image, StyleSheet, TouchableOpacity } from "react-native";
import Container from "@/components/container.component";
import { KeyboardAvoidingView } from "react-native";
import loginImage from "../../assets/images/login_image.png";
import AppText from "@/components/appText.component";
import InputComponent from "@/components/input.component";
import ButtonComponent from "@/components/button.component";
import TextSize from "@/constants/TextSize";
import Colors from "@/constants/Colors";
import { useFocusEffect, useRouter } from "expo-router";
import { useCallback, useContext, useState } from "react";
import authApi, { LoginDTO } from "@/services/auth";
import { getStoreData, storeData } from "@/utils/asyncStorage";
import { AppContext } from "@/context/appContext";
import { NotificationType } from "@/components/animatedNotification.component";
import { defaultFormStyle } from "@/constants/FormStyle";

export default function LoginScreen() {
  const [email, setEmail] = useState<string>();
  const [password, setPassword] = useState<string>();
  const [emailError, setEmailError] = useState<string[]>([]);
  const [passwordError, setPasswordError] = useState<string[]>([]);

  const appContext = useContext(AppContext);
  const router = useRouter();

  useFocusEffect(
    useCallback(() => {
      checkUserToken();
    }, [])
  )

  const handleGoToSignupScreen = () => {
    router.push("/(auth)/signup");
  };

  const validateLoginFields = (): LoginDTO | null => {
    if (!email || !password) {
      return null;
    }
    return {
      email,
      password,
    };
  };

  async function checkUserToken() {
    const jwtToken = await getStoreData<string>("userJWT");
    if (!jwtToken) {
      return;
    }
    router.replace("/(main)/routineConfig");
  }

  const handleLogin = async () => {
    try {
      const validateLogin = validateLoginFields();
      if (!validateLogin) {
        return;
      }
      const user = await authApi.login(validateLogin);
      storeData("userJWT", user.data.jwt);
      appContext.handleSetNotification(
        NotificationType.Success,
        user.message || "Successfully logged in"
      );
      router.replace("/(main)/home");
    } catch (err: any) {
      setEmailError(err?.response?.data?.errors?.email);
      setPasswordError(err?.response?.data?.errors?.password);
      appContext.handleSetNotification(
        NotificationType.Error,
        err?.response?.data?.error
      );
    }
  };

  return (
    <Container>
      <KeyboardAvoidingView behavior="position">
        <Image
          source={loginImage}
          style={{
            width: 300,
            height: 320,
            marginTop: -10,
          }}
        />

        <AppText
          content="Login"
          textProps={{
            style: loginScreenStyles.loginText,
          }}
        />

        <View style={loginScreenStyles.loginForm}>
          <InputComponent
            onChangeText={setEmail}
            placeholder="Email"
            errorText={emailError}
          />

          <InputComponent
            onChangeText={setPassword}
            placeholder="Password"
            errorText={passwordError}
          />

          <ButtonComponent
            onPress={handleLogin}
            style={loginScreenStyles.submitButton}
          >
            <AppText
              content="Submit"
              textProps={{
                style: loginScreenStyles.submitButtonText,
              }}
            />
          </ButtonComponent>
        </View>
      </KeyboardAvoidingView>

      <View
        style={{
          flexDirection: "row",
        }}
      >
        <AppText
          content="Does not have an account yet? Then, "
          textProps={{
            style: loginScreenStyles.signupText,
          }}
        />

        <TouchableOpacity onPress={handleGoToSignupScreen}>
          <AppText
            content="Sign UP here"
            textProps={{
              style: [
                loginScreenStyles.signupText,
                loginScreenStyles.signupTextDecoration,
              ],
            }}
          />
        </TouchableOpacity>
      </View>
    </Container>
  );
}

const loginScreenStyles = StyleSheet.create({
  loginForm: {
    ...defaultFormStyle,
  },
  loginText: {
    fontSize: TextSize.superBig,
    marginTop: -90,
  },
  submitButtonText: {
    fontSize: TextSize.regular,
    color: Colors.mainWhite,
  },
  submitButton: {
    backgroundColor: Colors.mainBlack,
  },
  signupText: {
    fontSize: TextSize.small,
  },
  signupTextDecoration: {
    textDecorationLine: "underline",
  },
});
