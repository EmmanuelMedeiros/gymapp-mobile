import { Api, ServiceResponse } from "./api";
import { UserNotificationFrequency } from "@/domain/userNotificationFrequency";

export type UpdateUserNotificationFrequencyDTO = {
  weekDays?: string;
  hour?: string;
}

export type CreateUserNotificationFrequencyDTO = {
  weekDays: string;
  hour: string;
}

class UserNotificationAPI extends Api {
  async getByUser(): Promise<ServiceResponse<UserNotificationFrequency>> {
    return this.get('/user-notification-frequency'); 
  }

  async update(updateUserNotificationFrequencyDTO: UpdateUserNotificationFrequencyDTO): Promise<ServiceResponse<UserNotificationFrequency>> {
    return this.patch('/user-notification-frequency', updateUserNotificationFrequencyDTO);
  }

  async create(createUserNotificationFrequencyDTO: CreateUserNotificationFrequencyDTO): Promise<ServiceResponse<UserNotificationFrequency>> {
    return this.post('/user-notification-frequency', createUserNotificationFrequencyDTO);
  }
}

export default new UserNotificationAPI();