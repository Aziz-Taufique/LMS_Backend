import type { CreateUserDto } from "../dtos/userDtos/index.ts";
import User from "../models/userModels/index.ts";

export class UserRepository {
    async findByEmail(email: string) {
        return await User.findOne({ email: email })
    }

    async createUser(data: CreateUserDto) {
        return await User.create(data)
    }
}

