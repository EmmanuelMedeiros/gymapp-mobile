import { Api, ServiceResponse } from "./api";
import { UserExercise } from "@/domain/userExercise";

export type UpdateUserNotificationFrequencyDTO = {
  weekDays?: string;
  hour?: string;
}

export type CreateUserNotificationFrequencyDTO = {
  weekDays: string;
  hour: string;
}

export type CreateUserExerciseDTO = {
  title: string;
  muscularGroupId: number;
  weight: number;
}

class UserExerciseAPI extends Api {
  async getByUser(): Promise<ServiceResponse<UserExercise[]>> {
    return this.get('/user-exercise/by/user'); 
  }

  async findByMuscularGroup(muscularGroupId: number): Promise<ServiceResponse<UserExercise[]>> {
    return this.get(`/user-exercise/by/muscular-group/${muscularGroupId}`)
  }

  async create(createUserExerciseDTO: CreateUserExerciseDTO): Promise<ServiceResponse<UserExercise>> {
    return this.post('/user-exercise', createUserExerciseDTO);
  }
}

export default new UserExerciseAPI();