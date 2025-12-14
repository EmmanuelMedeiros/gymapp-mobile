import { MuscularGroup } from "@/domain/muscularGroup";
import { Api, ServiceResponse } from "./api";

export type UpdateUserNotificationFrequencyDTO = {
  weekDays?: string;
  hour?: string;
}

export type CreateUserNotificationFrequencyDTO = {
  weekDays: string;
  hour: string;
}

class MuscularGroupAPI extends Api {
  async getAll(): Promise<ServiceResponse<MuscularGroup[]>> {
    return this.get('/muscular-group'); 
  }
}

export default new MuscularGroupAPI();