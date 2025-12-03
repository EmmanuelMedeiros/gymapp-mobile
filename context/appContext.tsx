import { createContext, PropsWithChildren, useState } from "react";
import AnimatedNotification, { NotificationType } from "../components/animatedNotification.component";



type AppNotification = {
  type: NotificationType;
  message: string;
};

interface IAppContext {
  handleSetNotification: (
    notificationType: NotificationType,
    message: string
  ) => void;
}

const defaultAppContext: IAppContext = {
  handleSetNotification: () => null,
};

export const AppContext = createContext(defaultAppContext);

export default function AppContextProvider({ children }: PropsWithChildren) {
  const [notification, setNofication] = useState<AppNotification>();
  const [isNotificationOpen, setIsNotificationOpen] = useState<boolean>(false);

  const handleSetNotification = (notificationType: NotificationType, message: string) => {
    if (message) {
      setNofication({
        type: notificationType,
        message,
      });
      setIsNotificationOpen(true);
    }
  };

  const context: IAppContext = {
    handleSetNotification,
  };

  return (
    <AppContext.Provider value={context}>
      <AnimatedNotification
        notification={notification}
        isOpen={isNotificationOpen}
        onClose={() => setIsNotificationOpen(false)}
        notificationType={notification?.type}
      />

      {children}
    </AppContext.Provider>
  );
}