import { type NextFunction, type Request, type Response } from "express"
import { StatusCodes } from "http-status-codes"
import NotImplemented from "../../errors/notImplementedError.ts"
import { UserService } from "../../services/userServices/user.service.ts"
import { UserRepository } from "../../repository/userRepositories/user.repository.ts"
import ApiResponse from "../../utils/apiResponse.ts"

function pingCheck(req: Request, res: Response, next: NextFunction) {
    res.status(StatusCodes.OK).json({
        msg: "pong"
    })
}

const userService = new UserService(new UserRepository())

const registerUser = async (req: Request, res: Response, next: NextFunction) => {
    try {
        console.log("one", req.body)

        const user = await userService.registerUser(req.body);

        console.log("two", user)
        return res.status(StatusCodes.OK).json(new ApiResponse(StatusCodes.CREATED, user, "User registered successfully."))
    } catch (error) {
        next(error)
    }
}

const sigInUser = (req: Request, res: Response, next: NextFunction) => {
    try {
        throw new NotImplemented("SignInUser")
    } catch (error) {
        next(error)
    }
}

const getUserProfile = (req: Request, res: Response, next: NextFunction) => {
    try {
        throw new NotImplemented("getUserProfile")
    } catch (error) {
        next(error)
    }
}

const forgotPassword = (req: Request, res: Response, next: NextFunction) => {
    try {
        throw new NotImplemented("forgotPassword")
    } catch (error) {
        next(error)
    }
}

const resetPassword = (req: Request, res: Response, next: NextFunction) => {
    try {
        throw new NotImplemented("resetPssword")
    } catch (error) {
        next(error)
    }
}

const changePassword = (req: Request, res: Response, next: NextFunction) => {
    try {
        throw new NotImplemented("changePassword")
    } catch (error) {
        next(error)
    }
}

const updateUserProfile = (req: Request, res: Response, next: NextFunction) => {
    try {
        throw new NotImplemented("updateUserProfile")
    } catch (error) {
        next(error)
    }
}

const logOutUser = (req: Request, res: Response, next: NextFunction) => {
    try {
        throw new NotImplemented("logOutUser")
    } catch (error) {
        next(error)
    }
}


const deactivateUserAccount = (req: Request, res: Response, next: NextFunction) => {
    try {
        throw new NotImplemented("deactivateUserAccount")
    } catch (error) {
        next(error)
    }
}


const deleteUserAccount = (req: Request, res: Response, next: NextFunction) => {
    try {
        throw new NotImplemented("deleteUserAccount")
    } catch (error) {
        next(error)
    }
}

const userController = {
    pingCheck,
    registerUser,
    sigInUser,
    getUserProfile,
    forgotPassword,
    resetPassword,
    changePassword,
    updateUserProfile,
    logOutUser,
    deactivateUserAccount,
    deleteUserAccount

}

export default userController;