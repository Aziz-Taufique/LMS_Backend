import express from "express"
import userController from "../../controllers/userContollers/user.controller.ts";

const router = express.Router();

router.route("/ping").get(userController.pingCheck);
router.route("/registerUser").post(userController.registerUser);
router.route("/signInUser").post(userController.sigInUser);
router.route("/getUserProfile").get(userController.getUserProfile);
router.route("/forgotPassword").post(userController.forgotPassword);
router.route("/resetPassword/:token").post(userController.resetPassword);

export default router;