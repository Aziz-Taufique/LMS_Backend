import express from "express"
import userController from "../../controllers/user.controller.ts";

const router = express.Router();

router.route("/ping").get(userController.pingCheck);
router.route("/registerUser").post(userController.registerUser);

export default router;