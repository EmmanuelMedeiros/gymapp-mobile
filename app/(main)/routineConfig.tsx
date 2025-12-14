import Container from "@/components/container.component";
import womanWaitingImage from "@/assets/images/woman_waiting.png";
import { Image, StyleSheet, TouchableOpacity, View } from "react-native";
import { defaultFormInputLabel, defaultFormStyle } from "@/constants/FormStyle";
import InputComponent from "@/components/input.component";
import AppText from "@/components/appText.component";
import userNotificationApi from "@/services/userNotification";
import { useContext, useEffect, useState } from "react";
import Colors from "@/constants/Colors";
import { showTimePicker } from "@/utils/showTimePicker";
import { UserNotificationFrequency } from "@/domain/userNotificationFrequency";
import { AppContext } from "@/context/appContext";
import { NotificationType } from "@/components/animatedNotification.component";
import { englishWeekDayList } from "@/utils/weekDaysList";
import dayjs from "dayjs";
import DropdownComponent from "@/components/dropdown.component";
import TextSize from "@/constants/TextSize";

export default function RoutineNotificationScreen() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [selectedTime, setSelectedTime] = useState<Date>();
  const [userNotificationFrequency, setUserNotificationFrequency] =
    useState<UserNotificationFrequency>();
  const [selectedWeekdays, setSelectedWeekdays] = useState<number[]>([]);
  const [confirmWeekdaysSelection, setConfirmWeekdaysSelection] =
    useState<boolean>(false);
  const [weekdaysError, setWeekdaysError] = useState<string[]>([]);
  const [hourError, setHourError] = useState<string[]>([]);

  const appContext = useContext(AppContext);

  useEffect(() => {
    getLoggedUserNotification();
  }, []);

  useEffect(() => {
    if (userNotificationFrequency && (selectedTime || (selectedWeekdays.length > 0 && confirmWeekdaysSelection))) {
      setConfirmWeekdaysSelection(false);
      updateRoutineConfiguration();
    }
  }, [selectedTime, confirmWeekdaysSelection]);

  useEffect(() => {
    if (selectedTime && selectedWeekdays.length > 0 && confirmWeekdaysSelection) {
      setConfirmWeekdaysSelection(false);
      createNewRoutineConfiguration();
    }
  }, [selectedTime, confirmWeekdaysSelection])

  function refreshErrorMessages() {
    setWeekdaysError([]);
    setHourError([]);
  }

  const getNormalizedSelectedTime = (): string | null => {
    if (!selectedTime) {
      return null;
    }
    const hour = selectedTime.getHours();
    const minute = selectedTime.getMinutes();
    return `${hour}:${minute}h`;
  };

  const getNormalizedUserNotificationWeekdays = () => {
    const weekDays = userNotificationFrequency?.weekDays.split(",");
    const translatedWeekdays = weekDays?.reduce((acc, current) => {
      const correspondentWeekDay = englishWeekDayList.find(
        (w) => w.value === Number(current)
      );
      acc += `${correspondentWeekDay?.label.substring(0, 3)}. | `;
      return acc;
    }, "");

    return translatedWeekdays?.substring(0, translatedWeekdays.length - 2);
  };

  async function createNewRoutineConfiguration() {
    try {
      setIsLoading(true);
      refreshErrorMessages();
      const hour = dayjs(selectedTime).format("HH:mm");
      const notificationFrequency = await userNotificationApi.create({
        hour,
        weekDays: selectedWeekdays.join(","),
      });
      setUserNotificationFrequency(notificationFrequency.data);
      appContext.handleSetNotification(
        NotificationType.Success,
        "Routine created successfully!"
      );
    } catch (err: any) {
      appContext.handleSetNotification(
        NotificationType.Error,
        err?.response?.data?.error
      );
      setWeekdaysError(err?.response?.data?.errors?.weekDays);
      setHourError(err?.response?.data?.errors?.hour)
    } finally {
      setIsLoading(false);
    }
  }

  async function updateRoutineConfiguration() {
    try {
      setIsLoading(true);
      const hour = dayjs(selectedTime).format("HH:mm");
      const notificationFrequency = await userNotificationApi.update({
        hour,
        weekDays: selectedWeekdays.length > 0 ? selectedWeekdays.join(",") : undefined,
      });
      setUserNotificationFrequency(notificationFrequency.data);
      appContext.handleSetNotification(
        NotificationType.Success,
        "Routine changed successfully!"
      );
    } catch (error: any) {
      appContext.handleSetNotification(
        NotificationType.Error,
        error?.response?.data?.error
      );
    } finally {
      setIsLoading(false);
    }
  }

  async function getLoggedUserNotification(): Promise<void> {
    try {
      setIsLoading(true);
      const notificationFrequency = await userNotificationApi.getByUser();
      if (!notificationFrequency) {
        return;
      }
      setUserNotificationFrequency(notificationFrequency.data);
      setSelectedWeekdays(
        notificationFrequency.data.weekDays.split(",").map((el) => Number(el))
      );
    } catch (error: any) {
      appContext.handleSetNotification(
        NotificationType.Error,
        error?.response?.data?.error
      );
      setHourError(error?.response?.data?.errors?.hour);
      setWeekdaysError(error?.response?.data?.errors?.weekDays);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Container>
      <Image
        source={womanWaitingImage}
        style={{
          width: 300,
          height: 320,
          marginTop: -10,
        }}
      />

      <View style={routineConfigStyles.routineConfigForm}>
        <View>
          <AppText
            content="Weekly workout frequency"
            textProps={{
              style: routineConfigStyles.formInputLabel,
            }}
          />

          <DropdownComponent
            isLoading={isLoading}
            placeholder="E.g.: mon. tue. wed. thu."
            value={getNormalizedUserNotificationWeekdays() || undefined}
            listItems={englishWeekDayList}
            selectedItems={selectedWeekdays}
            setSelectedItems={setSelectedWeekdays}
            hasSubmitButton={true}
            errorText={weekdaysError}
            onSubmit={() => setConfirmWeekdaysSelection(true)}
          />
        </View>

        <View>
          <AppText
            content="Notification Time"
            textProps={{
              style: routineConfigStyles.formInputLabel,
            }}
          />
          <TouchableOpacity onPress={() => showTimePicker(setSelectedTime)}>
            <InputComponent
              isLoading={isLoading}
              editable={false}
              errorText={hourError}
              placeholder={getNormalizedSelectedTime() || "E.g.: 05:50h"}
              value={
                userNotificationFrequency?.hour
                  ? `${userNotificationFrequency.hour}h`
                  : undefined
              }
            />
          </TouchableOpacity>
        </View>
      </View>
    </Container>
  );
}

const routineConfigStyles = StyleSheet.create({
  routineConfigForm: {
    ...defaultFormStyle,
  },
  formInputLabel: {
    ...defaultFormInputLabel,
  },
  frequencyButton: {
    height: 40,
  },
  frequencyLabel: {
    color: Colors.darkerGray,
  },
  confirmWeekdaySelectionButton: {
    width: "50%",
    margin: "auto",
  },
  confirmWeekdaySelectionButtonText: {
    fontSize: TextSize.verySmall,
  },
});
