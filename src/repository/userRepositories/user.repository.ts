import type { Types } from "mongoose";
import type { CreateUserDto } from "../../dtos/userDtos/index.ts";
import User from "../../models/userModels/index.ts";

export class UserRepository {
    async findByEmail(email: string) {
        return await User.findOne({ email: email.toLocaleLowerCase() })
    }

    async createUser(data: CreateUserDto) {
        return await User.create(data)
    }

    async findUserById(userId: Types.ObjectId) {
        return await User.findById(userId).select("-password");
    }
}

