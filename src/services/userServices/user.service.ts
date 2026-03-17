import { StatusCodes } from "http-status-codes";
import type { CreateUserDto } from "../../dtos/userDtos/index.ts";
import { BadRequest } from "../../errors/badRequest.error.ts";
import InterServerError from "../../errors/internalServer.error.ts";
import NotImplemented from "../../errors/notImplementedError.ts";
import RequiredError from "../../errors/validation.error.ts";
import type { UserRepository } from "../../repository/userRepositories/user.repository.ts"
import ApiResponse from "../../utils/apiResponse.ts";

export class UserService {
    private userRepository: UserRepository
    constructor(userRepository: UserRepository) {
        this.userRepository = userRepository;
    }

    async registerUser(data: CreateUserDto) {

        const { name, email, password } = data;

        if (!name || !email || !password) {
            throw new RequiredError("All fields are arequired", "registerUser")
        }

        const isUserExistWithThisEmail = await this.userRepository.findByEmail(data.email)

        if (isUserExistWithThisEmail) {
            throw new BadRequest("User already exist with this email.")
        }

        const user = (await this.userRepository.createUser({
            name,
            email,
            password
        }))

        console.log("three", user)

        const registerdUser = await this.userRepository.findUserById(user._id);

        console.log("four", registerdUser);

        if (!registerdUser) {
            throw new InterServerError("Something wents wrong while registering the user.")
        }

        return registerdUser;

    }
}