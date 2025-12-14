import AppText from "@/components/appText.component";
import ButtonComponent from "@/components/button.component";
import Container from "@/components/container.component";
import { FlatList, StyleSheet, View } from "react-native";
import { AntDesign } from "@expo/vector-icons";
import TextSize from "@/constants/TextSize";
import { useContext, useEffect, useState } from "react";
import { UserExercise } from "@/domain/userExercise";
import userExerciseApi from "@/services/userExercise";
import { AppContext } from "@/context/appContext";
import { NotificationType } from "@/components/animatedNotification.component";
import { useLocalSearchParams } from "expo-router";
import dayjs from "dayjs";
import Colors from "@/constants/Colors";
import { useRouter } from "expo-router";
import { useWindowDimensions } from "react-native";

export default function UserExercisesScreen() {
  const [userExercises, setUserExercises] = useState<UserExercise[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const { height } = useWindowDimensions();
  const router = useRouter();
  const appContext = useContext(AppContext);
  const { muscularGroupId, muscularGroupTitle } = useLocalSearchParams();

  const isHeightScreen = height >= 768;
  
  useEffect(() => {
    loadUserExercisesByMuscularGroup();
  }, []);

  async function loadUserExercisesByMuscularGroup(): Promise<void> {
    try {
      setIsLoading(true);
      const loadedUserExercises = await userExerciseApi.findByMuscularGroup(
        Number(muscularGroupId)
      );
      setUserExercises(loadedUserExercises.data);
    } catch (error: any) {
      console.log(error);
      appContext.handleSetNotification(
        NotificationType.Error,
        error?.response?.data?.error
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Container>
      <View style={userExercisesStyle.topSection}>
        <ButtonComponent
          onPress={() => router.back()}
          style={userExercisesStyle.backButton}
        >
          <AntDesign name="caret-left" />
        </ButtonComponent>

        <AppText
          textProps={{ style: userExercisesStyle.screenTitle }}
          content={`Exercícios de ${muscularGroupTitle}`}
        />
      </View>

      <View
        style={[
          { marginTop: isHeightScreen ? 150 : 200 },
          { height: isHeightScreen ? 400 : 350 }
        ]}
      >
        <FlatList
          showsVerticalScrollIndicator={false}
          data={userExercises}
          renderItem={({ item }) => (
            <View style={userExercisesStyle.listInnerView}>
              <ButtonComponent>
                <AppText content={item.title} />

                <View style={userExercisesStyle.detailsView}>
                  <View
                    style={{
                      alignItems: "center",
                    }}
                  >
                    <AppText
                      content="Current Weight"
                      textProps={{
                        style: userExercisesStyle.detailsTitleText,
                      }}
                    />
                    <AppText
                      textProps={{
                        style: userExercisesStyle.detailsText,
                      }}
                      content={item.userExerciseDetails[0].weight
                        .toString()
                        .concat("kg")}
                    />
                  </View>

                  <View style={{ alignItems: "center" }}>
                    <AppText
                      content="Last Update"
                      textProps={{
                        style: userExercisesStyle.detailsTitleText,
                      }}
                    />
                    <AppText
                      textProps={{
                        style: userExercisesStyle.detailsText,
                      }}
                      content={dayjs(
                        item.userExerciseDetails[0].createdAt
                      ).format("DD/MM/YYYY")}
                    />
                  </View>
                </View>
              </ButtonComponent>
            </View>
          )}
        />
      </View>
    </Container>
  );
}

const userExercisesStyle = StyleSheet.create({
  topSection: {
    flexDirection: "row",
    position: "absolute",
    left: 0,
    right: 0,
    top: 50,
    justifyContent: "space-around",
    alignItems: "center",
  },
  backButton: {
    height: 90,
    width: 50,
    justifyContent: "center",
  },
  screenTitle: {
    fontSize: TextSize.big,
    width: 200,
  },
  listInnerView: {
    marginBlock: 10,
  },
  detailsView: {
    flexDirection: "row",
    gap: 100,
    marginTop: -10,
  },
  detailsTitleText: {
    fontSize: TextSize.small,
  },
  detailsText: {
    fontSize: TextSize.small,
    color: Colors.darkerGray,
  },
});
