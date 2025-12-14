import Container from "@/components/container.component";
import {
  FlatList,
  Image,
  KeyboardAvoidingView,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import manProfileImage from "@/assets/images/man-profile-account-picture.png";
import AppText from "@/components/appText.component";
import TextSize from "@/constants/TextSize";
import { useContext, useEffect, useState } from "react";
import { MuscularGroup } from "@/domain/muscularGroup";
import { AppContext } from "@/context/appContext";
import { NotificationType } from "@/components/animatedNotification.component";
import muscularGroupApi from "@/services/muscularGroup";
import Colors from "@/constants/Colors";
import { UserExercise } from "@/domain/userExercise";
import userExerciseApi, {
  CreateUserExerciseDTO,
} from "@/services/userExercise";
import { useRouter } from "expo-router";
import { AntDesign } from "@expo/vector-icons";
import DialogComponent from "@/components/dialog.component";
import ModalComponent from "@/components/modal.component";
import { defaultFormStyle } from "@/constants/FormStyle";
import InputComponent from "@/components/input.component";
import ButtonComponent from "@/components/button.component";

export default function MuscularGroupsHome() {
  const [muscularGroups, setMuscularGroups] = useState<MuscularGroup[]>([]);
  const [userExercises, setUserExercises] = useState<UserExercise[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isAddExerciseModalVisible, setIsAddExerciseModalVisible] =
    useState<boolean>(false);
  const [exerciseName, setExerciseName] = useState<string>();
  const [exerciseWeight, setExerciseWeight] = useState<number>();

  const [selectedMuscularGroup, setSelectedMuscularGroup] = useState<number>();
  const [exerciseNameError, setExerciseNameError] = useState<string[]>([]);
  const [exerciseWeightError, setExerciseWeightError] = useState<string[]>([]);

  const router = useRouter();
  const appContext = useContext(AppContext);

  useEffect(() => {
    loadAllMuscularGroups();
  }, []);

  useEffect(() => {
    if (!isAddExerciseModalVisible) {
      setSelectedMuscularGroup(undefined);
      setExerciseName('');
      setExerciseWeight(undefined);
      setExerciseNameError([])
      setExerciseWeightError([])
    }
  }, [isAddExerciseModalVisible])

  async function loadAllMuscularGroups(): Promise<void> {
    try {
      setIsLoading(true);
      const loadedMuscularGroups = await muscularGroupApi.getAll();
      loadUserExercises(loadedMuscularGroups.data);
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

  async function loadUserExercises(
    muscularGroups: MuscularGroup[]
  ): Promise<void> {
    try {
      setIsLoading(true);
      const userExercises = await userExerciseApi.getByUser();
      const exerciseCountMap = new Map<number, number>();

      userExercises.data.forEach((exercise) => {
        const groupId = exercise.muscularGroup.id;
        exerciseCountMap.set(groupId, (exerciseCountMap.get(groupId) || 0) + 1);
      });

      const sortedMuscularGroups = muscularGroups.sort((a, b) => {
        const countA = exerciseCountMap.get(a.id) || 0;
        const countB = exerciseCountMap.get(b.id) || 0;
        return countB - countA;
      });

      setMuscularGroups(sortedMuscularGroups);
      setUserExercises(userExercises.data);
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

  const exerciseCountByMuscularGroup = (muscularGroupId: number): number => {
    const filteredUserExercises = userExercises.filter(
      (u) => u.muscularGroup.id === muscularGroupId
    );
    return filteredUserExercises.length;
  };

  const handleGoToMuscularGroupExercises = (
    muscularGroupId: number,
    muscularGroupTitle: string
  ): void => {
    router.navigate({
      pathname: "/(main)/(muscularGroups)/userExercises",
      params: {
        muscularGroupId,
        muscularGroupTitle,
      },
    });
  };

  const handleRegisterNewExercise = async (): Promise<void> => {
    try {
      setIsLoading(true);
      await userExerciseApi.create({
        title: exerciseName!,
        weight: exerciseWeight!,
        muscularGroupId: selectedMuscularGroup || 0,
      });
      loadAllMuscularGroups();
      setIsAddExerciseModalVisible(false);
      appContext.handleSetNotification(
        NotificationType.Success,
        "New exercise registered successfully!"
      );
    } catch (err: any) {
      console.log(err);
      appContext.handleSetNotification(
        NotificationType.Error,
        err?.response?.data?.error
      );
      setExerciseNameError(err?.response?.data?.errors?.title);
      setExerciseWeightError(err?.response?.data?.errors?.weight);
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpenCreateExerciseModal = (muscularGroupId: number) => {
    setIsAddExerciseModalVisible(true);
    setSelectedMuscularGroup(muscularGroupId);
  };

  return (
    <Container>
      <ModalComponent
        visible={isAddExerciseModalVisible}
        setVisible={setIsAddExerciseModalVisible}
        children={
          <View>
            <AppText
              textProps={{ style: { textAlign: "center" } }}
              content="New Exercise"
            />
            <View style={[defaultFormStyle, { marginTop: 10 }]}>
              <InputComponent
                autoCapitalize="words"
                onChangeText={setExerciseName}
                placeholder="Exercise Name"
                errorText={exerciseNameError}
              />
              <InputComponent
                suffix="kg"
                onChangeText={(text) => setExerciseWeight(Number(text))}
                inputMode="numeric"
                placeholder="Exercise Weight (kg)"
                errorText={exerciseWeightError}
              />
              <ButtonComponent
                onPress={handleRegisterNewExercise}
                style={{ backgroundColor: Colors.mainBlack }}
              >
                <AppText
                  content="Submit"
                  textProps={{
                    style: { color: Colors.mainWhite },
                  }}
                />
              </ButtonComponent>
            </View>
          </View>
        }
      />

      <View style={muscularGroupsHomeStyles.profileImageContainer}>
        <Image
          source={manProfileImage}
          style={{
            width: 200,
            height: 200,
            margin: "auto",
          }}
        />

        <AppText
          textProps={{ style: muscularGroupsHomeStyles.profileImageText }}
          content="Muscular Groups"
        />
      </View>

      <View style={muscularGroupsHomeStyles.listStyle}>
        <FlatList
          data={muscularGroups}
          renderItem={({ item }) => (
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                gap: 20,
              }}
            >
              <TouchableOpacity
                onPress={() => handleOpenCreateExerciseModal(item.id)}
                style={muscularGroupsHomeStyles.addExerciseButton}
              >
                <AntDesign name="plus" size={20} style={{ margin: "auto" }} />
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() =>
                  handleGoToMuscularGroupExercises(item.id, item.title)
                }
              >
                <AppText
                  content={item.title}
                  textProps={{
                    style: muscularGroupsHomeStyles.muscularGroupTitle,
                  }}
                />

                <AppText
                  content={`${exerciseCountByMuscularGroup(item.id)} Exercises`}
                  textProps={{
                    style: muscularGroupsHomeStyles.muscularGroupDetailsText,
                  }}
                />
              </TouchableOpacity>
            </View>
          )}
        />
      </View>
    </Container>
  );
}

const muscularGroupsHomeStyles = StyleSheet.create({
  profileImageContainer: {
    position: "absolute",
    left: 0,
    right: 0,
    top: 20,
  },
  profileImageText: {
    textAlign: "center",
    marginTop: -30,
    fontSize: TextSize.regular,
  },
  muscularGroupTitle: {
    fontSize: TextSize.small,
  },
  muscularGroupDetailsText: {
    fontSize: TextSize.small,
    color: Colors.darkerGray,
  },
  listStyle: {
    top: 110,
    height: 250,
  },
  addExerciseButton: {
    borderColor: "black",
    borderWidth: 1,
    width: 50,
    height: 50,
    borderRadius: 10,
  },
});
