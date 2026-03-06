import type { CreateUserDto } from "../dtos/userDtos/index.ts";
import { BadRequest } from "../errors/badRequest.error.ts";
import NotImplemented from "../errors/notImplementedError.ts";
import type { UserRepository } from "../repository/user.repository.ts"

export class UserService {
    private userRepository: UserRepository
    constructor(userRepository: UserRepository) {
        this.userRepository = userRepository;
    }

    async registerUser(data: CreateUserDto) {

        const isUserExistWithThisEmail = await this.userRepository.findByEmail(data.email)

        if (isUserExistWithThisEmail) {
            throw new BadRequest("User already exist with this email.")
        }

        const user = (await this.userRepository.createUser(data))

        return user;
    }
}