import { useState } from "react";
import { Text, TouchableOpacity } from "react-native";
import { Dialog, Portal } from "react-native-paper";

interface DialogComponentProps {
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>,
  isOpen: boolean;
}

export default function DialogComponent({
  isOpen,
  setIsOpen
}: DialogComponentProps) {

  const handleHideDialog = () => {
    setIsOpen(false);
  }

  return (
    <Portal>
      <Dialog visible={isOpen} onDismiss={handleHideDialog}>
        <Dialog.Title>Alert</Dialog.Title>
        <Dialog.Content>
          <Text>This is simple dialog</Text>
        </Dialog.Content>
        <Dialog.Actions>

          <TouchableOpacity onPress={handleHideDialog}>
            <Text>Close</Text>
          </TouchableOpacity>

          <TouchableOpacity onPress={handleHideDialog}>
            <Text>Yes</Text>
          </TouchableOpacity>

        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
}
