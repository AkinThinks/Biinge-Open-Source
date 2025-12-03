import { RegisterTempDto } from 'src/infrastructure';
import { TempAuthM } from '../model/users';

export interface RegisterDTO {
  email: string;
}

export interface UserRepository {
  createTempUser(data: RegisterTempDto): Promise<TempAuthM>;
  getTempUserByEmail(email: string): Promise<TempAuthM | null>;
  deleteTempUser(id: string): Promise<void>;
  toModel(data: any): TempAuthM;
}
