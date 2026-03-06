import { type NextFunction, type Request, type Response } from "express"
import { StatusCodes } from "http-status-codes"
import NotImplemented from "../errors/notImplementedError.ts"
import { UserService } from "../services/user.service.ts"
import { UserRepository } from "../repository/user.repository.ts"

function pingCheck(req: Request, res: Response, next: NextFunction) {
    res.status(StatusCodes.OK).json({
        msg: "pong"
    })
}

const userService = new UserService(new UserRepository())

const registerUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const user = await userService.registerUser(req.body);

        res.status(StatusCodes.CREATED).json({
            success: true,
            data: user,
            message: "User created successfully"
        })
    } catch (error) {
        next(error)
    }
}

const userController = {
    pingCheck,
    registerUser
}

export default userController;