import { User } from "@/domain/user";
import { Api, ServiceResponse } from "./api";

export type LoginDTO = {
  email: string;
  password: string;
}

class AuthAPI extends Api {
  async login(loginDTO: LoginDTO): Promise<ServiceResponse<{ user: User, jwt: string }>> {
    return await this.post<ServiceResponse<{ user: User, jwt: string }>>('/user/login', loginDTO); 
  }
}

export default new AuthAPI();